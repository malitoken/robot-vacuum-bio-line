// Funniest Robot Vacuum Dating Bio — the entry is one line, written to
// /output/entry.txt (UTF-8, 1 to 160 characters, no trailing newline).
//
// The line is the dating bio a robot vacuum would post about itself: it
// bumps into walls, eats charging cables and gets stuck under the couch,
// but it always comes back to base. The punch is the ask: someone with
// low thresholds (door thresholds, and expectations). The bio sounds like
// the machine wrote it: no human would brag about eating cables, and the
// ask is the punchline, not an afterthought.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I bump into walls, eat charging cables, and get stuck under the couch, but I always come back to base. Seeking someone with low thresholds.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 160, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
