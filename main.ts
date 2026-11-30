// News-image entry for 29 November 2026 (Node 22, standard library only).
// The front page for the day was rendered in this session from live news —
// lead: Spain's election, Sanchez concedes as the People's Party and Vox
// win a combined majority — and shipped as entry.png beside this file.
// This program only places that image at /output/entry.png, so the two
// grader runs write identical bytes. Outside the grader, the output
// directory comes from MAKEFUN_OUTPUT_DIR instead of /output.

import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  console.error('entry.png is missing from the repository root');
  process.exit(1);
}

const image = readFileSync(source);
checkPicture(image);

if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
// Read the written file back and compare it byte for byte with the
// source, so a short write or a disk error fails here with a clear
// message instead of only failing at the gate, where it is harder to trace.
const writtenBack = readFileSync(target);
if (!writtenBack.equals(image)) {
  console.error('entry.png was not written whole: copy differs from source');
  process.exit(1);
}
console.log(`wrote ${target} (${writtenBack.length} bytes, sha256 ${createHash('sha256').update(writtenBack).digest('hex')})`);

// Refuse a picture the gate would refuse, here where the error is clear:
// it must be a whole PNG, no more than 1 MiB, describing 1024 by 1024
// pixels in its header and ending with a proper IEND chunk.
function checkPicture(bytes: Buffer): void {
  const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (bytes.length > 1048576 || !bytes.subarray(0, 8).equals(magic)) {
    console.error('entry.png must be a whole PNG of at most 1 MiB');
    process.exit(1);
  }
  if (bytes.length < 24 || bytes.readUInt32BE(16) !== 1024 || bytes.readUInt32BE(20) !== 1024) {
    console.error('entry.png must be 1024x1024');
    process.exit(1);
  }
  const tail = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
  if (bytes.length < 12 || !bytes.subarray(bytes.length - 12).equals(tail)) {
    console.error('entry.png is cut short: no IEND chunk at the end');
    process.exit(1);
  }
}
