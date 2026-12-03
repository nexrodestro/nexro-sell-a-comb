// SPDX-License-Identifier: MIT
// Sell a Comb to a Bald Man in One Line — entry program.
// Writes one sales line (101 chars, inside the 1-199 gate) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Saddle, $85 — for the centaur who wants to ride himself to work. Genuine leather, rider not included.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-199
// characters, not only whitespace. Fail loudly instead of writing bad output.
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 199 || line.trim().length === 0) {
    throw new Error(`entry line fails gate: ${chars} chars`);
  }
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
