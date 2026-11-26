// Two-Sentence Horror — revised version.
// Writes exactly one two-sentence horror story to /output/entry.txt.
// Deterministic: Node 22 stdlib only, no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "I kept the voicemail my mother left the night she died because I liked falling asleep to her saying goodnight. Yesterday the recording changed, and now she says good morning.";

// Gate: exactly two sentences, 1-400 characters, not only whitespace.
const sentences = STORY.split(/(?<=[.!?])\s+/).filter((s) => s.trim() !== "");
if (sentences.length !== 2) {
  throw new Error(`story must be exactly 2 sentences, got ${sentences.length}`);
}
if (STORY.length < 1 || STORY.length > 400 || STORY.trim() === "") {
  throw new Error(`story must be 1-400 non-whitespace chars, got ${STORY.length}`);
}

// Blank env value must fall back to /output, never write into the cwd.
const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir && rawDir.trim() !== "" ? rawDir : "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
