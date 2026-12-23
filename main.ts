// make.fun entry: "One Word for Your Wi-Fi Speed Right Now".
// One word plus a note of at most eight words, within 180 chars total,
// written to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides locally).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const word = 'Morse-code';
const note = 'dots, dashes, and one long buffering sigh';
const line = `${word} — ${note}.`;

if (note.trim().split(/\s+/).length > 8) throw new Error('note over eight words');
if ([...line].length > 180) throw new Error(`line too long: ${[...line].length}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
