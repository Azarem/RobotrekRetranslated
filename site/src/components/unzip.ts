/**
 * Minimal ZIP reader for language packs (Gaia Translate exports) and zipped mod folders: stored and deflated entries,
 * read with the browser's own DecompressionStream, so no extra dependency is needed. ZIP64 and encryption are not
 * supported.
 */

export interface ZipEntry {
  /** Path inside the archive, with forward slashes. */
  path: string;
  /** File name without folders. */
  name: string;
  size: number;
  bytes(): Promise<Uint8Array>;
  text(): Promise<string>;
}

const EOCD = 0x06054b50;
const CENTRAL = 0x02014b50;
const LOCAL = 0x04034b50;

async function inflateRaw(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

export async function readZip(file: Blob): Promise<ZipEntry[]> {
  const buf = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

  // The end-of-central-directory record sits in the last 22 bytes plus an optional comment (at most 64 KiB).
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 0xffff); i--) {
    if (view.getUint32(i, true) === EOCD) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error('This file is not a valid .zip archive.');

  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const utf8 = new TextDecoder('utf-8');
  const latin = new TextDecoder('latin1');
  const entries: ZipEntry[] = [];

  for (let i = 0; i < count; i++) {
    if (view.getUint32(at, true) !== CENTRAL) throw new Error('The .zip archive is damaged (central directory).');
    const flags = view.getUint16(at + 8, true);
    const method = view.getUint16(at + 10, true);
    const compressedSize = view.getUint32(at + 20, true);
    const size = view.getUint32(at + 24, true);
    const nameLen = view.getUint16(at + 28, true);
    const extraLen = view.getUint16(at + 30, true);
    const commentLen = view.getUint16(at + 32, true);
    const localOffset = view.getUint32(at + 42, true);
    const rawName = buf.subarray(at + 46, at + 46 + nameLen);
    const path = (flags & 0x0800 ? utf8 : latin).decode(rawName).replace(/\\/g, '/');
    at += 46 + nameLen + extraLen + commentLen;

    if (path.endsWith('/')) continue; // folder entry
    if (flags & 0x0001) throw new Error(`"${path}" is encrypted; encrypted archives are not supported.`);
    if (method !== 0 && method !== 8) throw new Error(`"${path}" uses an unsupported compression method (${method}).`);
    if (view.getUint32(localOffset, true) !== LOCAL) throw new Error('The .zip archive is damaged (local header).');
    const dataStart = localOffset + 30 + view.getUint16(localOffset + 26, true) + view.getUint16(localOffset + 28, true);
    const raw = buf.subarray(dataStart, dataStart + compressedSize);

    let cached: Promise<Uint8Array> | null = null;
    const bytes = () => (cached ??= method === 0 ? Promise.resolve(raw) : inflateRaw(raw));
    entries.push({
      path,
      name: path.slice(path.lastIndexOf('/') + 1),
      size,
      bytes,
      text: async () => utf8.decode(await bytes()),
    });
  }
  return entries;
}
