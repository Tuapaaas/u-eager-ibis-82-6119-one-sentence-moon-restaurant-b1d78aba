// One-Sentence Moon Restaurant Review — entry for make.fun
// bounty u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.
//
// The program writes a single original sentence — a restaurant review
// of the Moon, in the voice of a diner who has just eaten there —
// to <outDir>/entry.txt, where outDir honours MAKEFUN_OUTPUT_DIR
// and defaults to "output". The gate requires 1–240 characters of
// non-whitespace UTF-8 text on one line, so the sentence is validated
// (blank check, newline check, length check) before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "The tasting menu is a single grey pebble served in a crater, the sommelier recommends the house vacuum, and the bill — weighed in moon rock — still costs more than dinner on Earth, so go once, bring your own air, and skip dessert.";

const MAX_CHARS = 240;

if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be blank");
}
if (SENTENCE.includes("\n")) {
  throw new Error("sentence must be a single line");
}
if (SENTENCE.length > MAX_CHARS) {
  throw new Error(
    `sentence is ${SENTENCE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
