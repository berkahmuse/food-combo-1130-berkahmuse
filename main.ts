// SPDX-License-Identifier: MIT
// Defend Your Weirdest Food Combo in One Line — @berkahmuse entry.
// Writes one fixed, hand-written defense line to /output/entry.txt.
// Fully deterministic: no randomness, no network, no clock, no input files.
// The line (198 characters, 200 bytes UTF-8):
//   Popcorn dunked in hot chocolate isn't a snack gone wrong — the salted
//   crunch soaks up the cocoa like a churro that skipped manners, and the
//   soggy bite tastes like cinema and dessert finally made up.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Popcorn dunked in hot chocolate isn't a snack gone wrong \u2014 the salted crunch soaks up the cocoa like a churro that skipped manners, and the soggy bite tastes like cinema and dessert finally made up.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
