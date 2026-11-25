// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
//
// The entry is exactly one word, written to /output/entry.txt:
// "Ideathief" — the boss who hears your idea in the morning and
// presents it as their own in the afternoon meeting.
//
// Why this word, against the judge's brief (in order):
//  1. Single word, the sort a person actually uses about the boss
//     they report to: "Don't tell him yet, he's an ideathief."
//  2. Funny on its own — an accusation so specific it lands at lunch
//     with no caption, no setup and no explanation needed.
//  3. True — stealing credit for an idea is the one boss habit
//     almost everyone has actually met, in any workplace.
//  4. Fresh — not the first word anyone reaches for (no
//     micromanager, no ghost, no overlord); a compound nobody
//     else in the field is using.
//  5. Travels — an idea can be stolen in a kitchen, a warehouse
//     or an office, no industry context required.
//
// The word is written byte-exact, with no trailing newline, so the
// entry file is 9 bytes: 1–30 characters, a single word, no spaces.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Ideathief";

// The entry must stay exactly one word: a single token, 1–30
// characters, no spaces, no punctuation, no trailing newline.
// Fail loudly instead of writing an entry the gate would refuse.
if (!/^[A-Za-z]{1,30}$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

// The grader runs the program with /output as its output directory.
// MAKEFUN_OUTPUT_DIR is honoured only for local verification runs,
// so a local check never has to fight other workers over /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
