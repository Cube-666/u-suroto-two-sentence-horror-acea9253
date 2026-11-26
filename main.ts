// Two-Sentence Horror — make.fun entry (program/v1).
// Writes one two-sentence horror story to /output/entry.txt.
// The story: a nightly piano ritual, and the night the ritual answers back.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const STORY =
  "Every evening at seven, the tenant upstairs plays the same piano song, and I have learned to hum along. " +
  "Tonight the music stopped mid-phrase, and from the ceiling came the sound of someone humming it back — in my voice.";

function main(): void {
  // Gate: exactly two sentences, 1-400 UTF-8 characters, not only whitespace.
  const text = STORY.trim();
  if (text.length < 1 || text.length > 400) {
    throw new Error(`entry must be 1-400 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  console.log(`wrote ${outPath} (${text.length} characters, 2 sentences)`);
}

main();
