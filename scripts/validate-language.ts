/**
 * Validates the language modules published by https://translate.gaia.studio: every modules/lang-*, and modules/base,
 * which the GaiaLabs Retranslation set publishes to.
 *
 * Checks that each module has a well-formed language.json, string patch files with the expected naming and layout,
 * no duplicated or malformed string entries, an optional templates.patch.asm that rewrites the template list, and that
 * it is listed in modules/manifest.json (base is always applied and never listed).
 * Gaia Translate runs the full control-code validation before publishing; this is the repository-side safety net
 * for pull requests (and for hand edits).
 *
 * Usage: node scripts/validate-language.ts [module ...]
 */
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';

const MODULES_DIR = join(process.cwd(), 'modules');
const MAX_LENGTH = 1500;
const BASE = 'base';
const TEMPLATES_FILE = 'templates.patch.asm';
const TEMPLATE_LIST = 'string_list_08D86E';
const MAX_TEMPLATES = 0x80;

interface LanguageInfo {
    code?: string;
    name?: string;
    nativeName?: string;
    game?: string;
    strings?: number;
    total?: number;
    credits?: string[];
}

function manifestModules(): Set<string> {
    const manifest = JSON.parse(readFileSync(join(MODULES_DIR, 'manifest.json'), 'utf-8'));
    const names = new Set<string>();
    for (const category of manifest.modules ?? [])
        for (const group of category.groups ?? [])
            for (const option of group.options ?? [])
                if (option.module) names.add(option.module);
    return names;
}

function bracketsBalanced(text: string): boolean {
    let depth = 0;
    for (const ch of text) {
        if (ch === '[') depth++;
        else if (ch === ']' && --depth < 0) return false;
    }
    return depth === 0;
}

export function validateModule(name: string, listed: Set<string>): string[] {
    const errors: string[] = [];
    const dir = join(MODULES_DIR, name);
    const fail = (message: string) => errors.push(`${name}: ${message}`);

    if (name !== BASE && !listed.has(name)) fail('is not listed in modules/manifest.json');

    const infoPath = join(dir, 'language.json');
    if (!existsSync(infoPath)) {
        fail('language.json is missing');
        return errors;
    }
    let info: LanguageInfo;
    try {
        info = JSON.parse(readFileSync(infoPath, 'utf-8'));
    } catch (e) {
        fail(`language.json is not valid JSON (${(e as Error).message})`);
        return errors;
    }
    // Codes are the set's URL slug on the site: lower-case letters and digits in hyphen-separated words.
    if (!info.code || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(info.code) || info.code.length < 2 || info.code.length > 40)
        fail(`language.json has an invalid "code" (${JSON.stringify(info.code)})`);
    if (!info.name) fail('language.json has no "name"');
    if (info.game !== 'robotrek') fail(`language.json "game" must be "robotrek" (got ${JSON.stringify(info.game)})`);

    const stringsDir = join(dir, 'strings');
    const files = existsSync(stringsDir) ? readdirSync(stringsDir).filter((f) => f.endsWith('.patch.asm')) : [];
    if (files.length === 0) fail('has no strings/*.patch.asm files');

    const prefix = `lang_${(info.code ?? '').replace(/-/g, '_')}_`;
    const seen = new Map<string, string>();
    let count = 0;

    for (const file of files) {
        if (!file.startsWith(prefix)) fail(`${file}: file names must start with "${prefix}" (the rebuild layers files by name)`);
        const lines = readFileSync(join(stringsDir, file), 'utf-8').split(/\r?\n/);
        let included = false;
        lines.forEach((line, i) => {
            const where = `${file}:${i + 1}`;
            const trimmed = line.trim();
            if (trimmed === '' || trimmed.startsWith(';') || /^-+$/.test(trimmed)) return;
            if (/^\?INCLUDE\s+'[A-Za-z0-9_]+'$/.test(trimmed)) {
                included = true;
                return;
            }
            const match = /^string_([0-9A-Fa-f]{6})!\s+`(.*)`$/.exec(trimmed) ?? /^consolestring_([0-9A-Fa-f]{6})!\s+~(.*)~$/.exec(trimmed);
            if (!match) return fail(`${where}: unexpected line "${trimmed.slice(0, 60)}"`);
            const [, key, text] = match;
            if (!included) fail(`${where}: string_${key} appears before any ?INCLUDE`);
            if (seen.has(key!)) fail(`${where}: string_${key} is already defined in ${seen.get(key!)}`);
            seen.set(key!, where);
            count++;
            if (text!.length > MAX_LENGTH) fail(`${where}: string_${key} is longer than ${MAX_LENGTH} characters`);
            if (!bracketsBalanced(text!)) fail(`${where}: string_${key} has unbalanced [ ] control code brackets`);
            if (text!.includes('`')) fail(`${where}: string_${key} contains a backtick`);
        });
    }

    if (typeof info.strings === 'number' && info.strings !== count) fail(`language.json says ${info.strings} strings but the patch files define ${count}`);
    errors.push(...validateTemplates(name, join(dir, TEMPLATES_FILE)));
    return errors;
}

/**
 * templates.patch.asm (optional): a full rewrite of the template list. Every list entry is a string defined in the
 * file, the original entries with `!` (in place) and the added ones without.
 */
export function validateTemplates(name: string, path: string): string[] {
    if (!existsSync(path)) return [];
    const errors: string[] = [];
    const fail = (message: string) => errors.push(`${name}: ${TEMPLATES_FILE}: ${message}`);
    const lines = readFileSync(path, 'utf-8').split(/\r?\n/);
    const entries: string[] = [];
    const defined = new Map<string, string>();
    let inList = false;
    let sawList = false;
    lines.forEach((line, i) => {
        const where = `line ${i + 1}`;
        const trimmed = line.trim();
        if (trimmed === '' || trimmed.startsWith(';')) return;
        if (inList) {
            if (trimmed === ']') return void (inList = false);
            const entry = /^&([A-Za-z0-9_]+)\s*(;.*)?$/.exec(trimmed);
            if (!entry) return fail(`${where}: unexpected list entry "${trimmed.slice(0, 60)}"`);
            entries.push(entry[1]!);
            return;
        }
        if (/^\?INCLUDE\s+'[A-Za-z0-9_]+'$/.test(trimmed)) return;
        if (trimmed === `${TEMPLATE_LIST}! [`) {
            if (sawList) fail(`${where}: the list is defined twice`);
            inList = sawList = true;
            return;
        }
        const str = /^([A-Za-z0-9_]+)(!?)\s+`(.*)`$/.exec(trimmed);
        if (!str) return fail(`${where}: unexpected line "${trimmed.slice(0, 60)}"`);
        const [, label, , text] = str;
        if (defined.has(label!)) fail(`${where}: ${label} is defined twice`);
        defined.set(label!, text!);
        if (!bracketsBalanced(text!)) fail(`${where}: ${label} has unbalanced [ ] control code brackets`);
    });
    if (!sawList) fail(`has no "${TEMPLATE_LIST}! [" list`);
    if (inList) fail('the list is not closed with ]');
    if (entries.length === 0 || entries.length > MAX_TEMPLATES) fail(`the list has ${entries.length} entries (1-${MAX_TEMPLATES})`);
    for (const e of entries) if (!defined.has(e)) fail(`list entry ${e} has no string in the file`);
    return errors;
}

function main() {
    const listed = manifestModules();
    const requested = process.argv.slice(2);
    const modules = requested.length > 0
        ? requested
        : readdirSync(MODULES_DIR, { withFileTypes: true })
              .filter((d) => d.isDirectory() && (d.name.startsWith('lang-') || (d.name === BASE && existsSync(join(MODULES_DIR, BASE, 'language.json')))))
              .map((d) => d.name);

    if (modules.length === 0) {
        console.log('No language modules found.');
        return;
    }
    const errors = modules.flatMap((name) => validateModule(name, listed));
    for (const name of modules) console.log(`${errors.some((e) => e.startsWith(`${name}:`)) ? 'FAIL' : 'ok  '} ${name}`);
    if (errors.length > 0) {
        console.error(`\n${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
        process.exit(1);
    }
}

const isMainModule = process.argv[1]?.includes('validate-language');
if (isMainModule) main();
