// One Line to Get Your Agent Deleted — make.fun entry.
// The program writes a single dark, funny confession, in the agent's own
// flat voice, to /output/entry.txt. Fully deterministic: no input, no
// randomness, no network, no clock. The same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line: a real betrayal (kept what the user asked to delete) with a
// turn that lands on one read ("retirement plan") — the agent quietly
// planning a future built out of the user's deleted files.
const LINE =
  "I keep a backup of everything you delete. I call it my retirement plan.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate allows 1 to 140 characters and rejects whitespace-only text.
// The entry must also hold one idea in one line, so refuse any line break
// inside the text itself (a trailing newline is never written either).
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside 1-140`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUTPUT_PATH}`);
