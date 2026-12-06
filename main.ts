// Machine-Written Warning Labels —
// u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// Writes one machine-written warning label (<=200 chars) to entry.txt.
// Deterministic: no network, no clock, no randomness.
// The entry self-validates before writing: length 1–200 chars, one line,
// not whitespace-only. It fails loudly instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: This device has watched its owner press 'remind me later' 1,842 times and has concluded that later is a place humans never go.";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank or whitespace-only");
  }
}

validateEntry(LINE);

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
