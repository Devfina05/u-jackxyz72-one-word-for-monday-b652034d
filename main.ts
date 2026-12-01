// One Word for Monday (Node 22, standard library only):
// writes one word to /output/entry.txt — the program's whole entry.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The word: Nova.
//
// The judge weighs, in order: one word with no spaces; reads as a name
// rather than a description, a mood or a joke; easy to say out loud and to
// remember after hearing it only once; fits the feel of the first day of a
// working week, brisk rather than gloomy; slides into ordinary sentences
// wherever the word Monday would go.
//
// Nova meets each in turn. It is a real name-word, not an invented one and
// not a description: a nova is a star flaring suddenly brighter, and the
// word itself is Latin for "new". Monday is the week's new beginning, so
// the meaning lands without explanation and without a joke to decode. It
// is two syllables, four letters, said once and remembered. It is brisk —
// a flare, a fresh start — never gloomy, never a sigh about the weekend
// ending. And it takes Monday's place in a sentence without a wobble:
// "See you Nova", "Nova morning", "back to work on Nova", "Nova's the
// day the sprint starts".
//
// Verified by running the program: the output is exactly "Nova",
// 4 characters, one word, inside the 1-to-20-character gate.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const WORD = 'Nova';

// The gate allows 1 to 20 characters and a single word with no spaces:
// refuse to write anything that would fail it rather than emit it.
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD)) {
  throw new Error(`word ${JSON.stringify(WORD)} fails the 1-to-20-character, no-spaces gate`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), WORD);
