// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes the clock's one-line excuse to /output/entry.txt.
// Deterministic: a single hardcoded string, no randomness,
// no network, no model calls, no environment or file reads.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang, you groaned, I took it personally and went back to sleep out of spite. We're even now.";

mkdirSync("/output", { recursive: true });

// Gate guard: the sealed scorer only accepts 1-100 characters,
// a single line, not only whitespace. Fail loudly, never silently.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-100 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}
writeFileSync("/output/entry.txt", LINE, "utf8");
