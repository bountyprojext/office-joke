// One-Line Office Joke Laugh-Off — entry program.
// Writes a single original one-line office joke to /output/entry.txt.
// The joke is embedded below as a constant; no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our manager calls the open-plan floor 'collaborative' — true, in that Dave's lunch and I have been working closely together all year.";

// Guard: the sealed gate requires 1–200 characters, not only whitespace.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`Entry must be 1-200 characters, got ${chars.length}`);
}
if (JOKE.endsWith("\n")) {
  throw new Error("Entry must not end with a newline");
}
// The brief wants one tight line: refuse any multi-line text outright.
if (JOKE.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
