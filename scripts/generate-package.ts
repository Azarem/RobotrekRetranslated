/**
 * Static ROM package generator
 *
 * Reads engine metadata and base ROM files from @gaialabs/robotrek-baserom,
 * project module files from ./modules/ and the manifest from
 * ./modules/manifest.json. Outputs two static JSON files to site/public/data/
 * for the robotrek.ing ROM builder site.
 *
 * Usage: node scripts/generate-package.ts
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'fs';
import { join } from 'path';
import { createHash } from 'crypto';
import { db } from '@gaialabs/robotrek-baserom';
import { listDirectory, readFileAsText, readFileAsBinary, encodeBase64 } from '@gaialabs/core';
import type { DbFileType } from '@gaialabs/core';
import type { PackageSummary, PackageFileEntry } from '@gaialabs/core';

// CRC32 of the unheadered Robotrek (USA) ROM (1,572,864 bytes)
const RELEASE_ROM_CRC = 0x7AD4AADC;
const PROJECT_NAME = 'Robotrek: Retranslated';
const ROM_NAME = 'Robotrek - Retranslated';

const BASEROM_PATH = join(process.cwd(), 'node_modules/@gaialabs/robotrek-baserom/baserom');
const MODULES_PATH = join(process.cwd(), 'modules');
const MANIFEST_PATH = join(MODULES_PATH, 'manifest.json');
const OUTPUT_DIR = join(process.cwd(), 'site/public/data');
const IMAGES_DIR = join(process.cwd(), 'site/public/images');

const fileTypes = db.fileTypes as Record<string, Partial<DbFileType>>;

async function toEntry(file: { name: string; path: string; extension: string | null }, module?: string): Promise<PackageFileEntry | null> {
  if (!file.extension) return null;

  const typeEntry = Object.entries(fileTypes).find(([, v]) => v.extension === file.extension);
  if (!typeEntry) return null;

  const [typeName, typeDef] = typeEntry;
  const entry: PackageFileEntry = { name: file.name, type: typeName };

  if (typeDef.isBlock || typeDef.isPatch || typeDef.struct) {
    entry.text = await readFileAsText(file.path);
  } else {
    entry.data = encodeBase64(await readFileAsBinary(file.path));
  }

  if (module) entry.module = module;
  return entry;
}

async function collectBaseRomFiles(): Promise<PackageFileEntry[]> {
  const entries: PackageFileEntry[] = [];
  const items = await listDirectory(BASEROM_PATH, { recursive: true });

  for (const item of items) {
    if (!item.isFile) continue;
    const entry = await toEntry(item);
    if (entry) entries.push(entry);
  }

  return entries;
}

async function collectProjectFiles(): Promise<PackageFileEntry[]> {
  const entries: PackageFileEntry[] = [];
  const modules = (await listDirectory(MODULES_PATH)).filter(item => item.isDirectory);

  for (const mod of modules) {
    const moduleFiles = (await listDirectory(mod.path, { recursive: true })).filter(item => item.isFile);

    for (const file of moduleFiles) {
      const entry = await toEntry(file, mod.name);
      if (entry) entries.push(entry);
    }
  }

  return entries;
}

/** Collect every module name and image referenced by the manifest. */
function collectManifestReferences(modules: any[]): { images: string[]; moduleNames: string[] } {
  const images: string[] = [];
  const moduleNames: string[] = [];

  for (const category of modules) {
    for (const group of category.groups ?? []) {
      for (const option of group.options ?? []) {
        if (option.image) images.push(option.image);
        if (option.module) moduleNames.push(option.module);
      }
    }
  }

  return { images, moduleNames };
}

/** Every module in the manifest must exist as a directory in modules/, and `base` must not be listed. */
function validateModules(moduleNames: string[]): void {
  const errors: string[] = [];

  for (const name of new Set(moduleNames)) {
    if (name === 'base') errors.push(`"base" is always applied and must not be listed in the manifest`);
    else if (!existsSync(join(MODULES_PATH, name))) errors.push(`Manifest module "${name}" has no folder in modules/`);
  }

  if (!existsSync(join(MODULES_PATH, 'base'))) errors.push('modules/base is missing');

  if (errors.length > 0) {
    throw new Error(`Invalid manifest:\n  ${errors.join('\n  ')}`);
  }
}

/** Validate that every image referenced in the manifest exists on disk. Returns false if any are missing. */
function validateImages(images: string[]): boolean {
  const unique = [...new Set(images)];

  if (unique.length === 0) {
    console.log('  No image references found in manifest');
    return true;
  }

  const missing = unique.filter(image => !existsSync(join(IMAGES_DIR, image)));
  console.log(`  Referenced images: ${unique.length}`);
  for (const image of unique) {
    if (missing.includes(image)) console.warn(`    MISSING ${image}`);
    else console.log(`    ok      ${image} (${(statSync(join(IMAGES_DIR, image)).size / 1024).toFixed(1)} KB)`);
  }

  if (existsSync(IMAGES_DIR)) {
    const unreferenced = readdirSync(IMAGES_DIR).filter(f => /\.(png|jpe?g|gif|webp)$/i.test(f) && !unique.includes(f));
    for (const u of unreferenced) console.log(`    unreferenced ${u}`);
  }

  return missing.length === 0;
}

async function main() {
  console.log('Generating static ROM package...');

  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf-8'));
  const references = collectManifestReferences(manifest.modules);
  validateModules(references.moduleNames);

  console.log('Collecting base ROM files...');
  const baseRomFiles = await collectBaseRomFiles();
  console.log(`  Found ${baseRomFiles.length} base ROM files`);

  console.log('Collecting project module files...');
  const projectFiles = await collectProjectFiles();
  console.log(`  Found ${projectFiles.length} project files`);

  console.log('Validating manifest images...');
  if (!validateImages(references.images)) {
    console.warn('Some referenced images are missing; the site will show broken thumbnails for those options');
  }

  // summary.json (packageHash is set after rom-package.json is written)
  const summary: PackageSummary = {
    projectName: PROJECT_NAME,
    romName: ROM_NAME,
    version: manifest.name,
    notes: manifest.notes,
    modules: manifest.modules,
    crc: RELEASE_ROM_CRC,
    fileTypes: db.fileTypes,
    packageHash: '',
  };

  // rom-package.json (DbGameRomModule-compatible)
  const romPackage = {
    baseRomFiles,
    projectFiles,
    mnemonics: db.mnemonics,
    overrides: db.overrides,
    rewrites: db.rewrites,
    blocks: db.blocks,
    files: db.files,
    config: db.config,
    labels: db.labels,
    structs: db.structs,
    copdef: db.copdef,
    strings: db.strings,
    transforms: db.transforms,
    groups: db.groups,
    fileTypes: db.fileTypes,
    addrModes: db.addrModes,
    headers: db.headers,
    names: db.names,
    types: db.types,
  };

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Write rom-package.json first so it can be hashed
  const packagePath = join(OUTPUT_DIR, 'rom-package.json');
  const packageContent = JSON.stringify(romPackage);
  writeFileSync(packagePath, packageContent);

  const packageHash = createHash('sha256').update(packageContent).digest('hex').slice(0, 12);
  summary.packageHash = packageHash;

  const summaryPath = join(OUTPUT_DIR, 'summary.json');
  writeFileSync(summaryPath, JSON.stringify(summary));

  console.log(`Wrote ${summaryPath} (${(statSync(summaryPath).size / 1024).toFixed(1)} KB)`);
  console.log(`Wrote ${packagePath} (${(statSync(packagePath).size / 1024).toFixed(1)} KB, hash: ${packageHash})`);
  console.log('Static ROM package generation complete.');
}

main().catch((e) => {
  console.error('Package generation failed:', e);
  process.exit(1);
});
