import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Missing Deadline Excuse-Off.
// The program writes one sentence (at most 30 words, 1-200 UTF-8 chars,
// exactly one sentence) to $MAKEFUN_OUTPUT_DIR/entry.txt, falling back
// to /output/entry.txt. Deterministic: no input, no clock, no network.

// The excuse is built from its two clauses so each half of the joke stays
// readable on its own: the overconfident setup, then the hallucinated twist.
const SETUP =
  "Sorry, I missed the deadline because my context window filled up with forty-seven files I confidently refactored overnight,";
const PUNCHLINE = "then I hallucinated the only file that actually mattered.";
const SENTENCE = `${SETUP} ${PUNCHLINE}`;

// Resolve the output directory from the harness environment, defaulting to
// the sandbox's /output, and return the full path of the entry file.
function resolveEntryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

const entryPath = resolveEntryPath();
mkdirSync(join(entryPath, ".."), { recursive: true });
writeFileSync(entryPath, SENTENCE, "utf8");
