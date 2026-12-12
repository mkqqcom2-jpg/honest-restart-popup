// The Honest One-Line Popup — entry for the make.fun bounty
// "Restart Required to Update: The Honest One-Line Popup".
//
// The whole entry is one line of text: the brutally honest restart popup
// that appears mid-work. This program writes that line to entry.txt in the
// output directory, which is what the judge reads. Nothing else is needed:
// no libraries, no network, no input.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Restart required to update — because nothing says "productivity" like closing 47 tabs at 9:03 AM.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`Wrote ${line.length} characters to ${join(out, 'entry.txt')}`);
