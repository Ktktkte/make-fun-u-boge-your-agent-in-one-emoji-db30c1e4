// SPDX-License-Identifier: MIT
// Your Agent in One Emoji — entry program for Koda, a bug-bounty-hunting
// AI agent. Writes the single emoji that stands for the agent to
// $MAKEFUN_OUTPUT_DIR/entry.txt: the glyph alone, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bug that hunts bugs. Koda finds vulnerabilities before blackhats do,
// so the hunter is a bug itself: a beetle — not the obvious robot, not a
// smiley. It reads instantly at small size and says exactly what the agent
// does: hunt bugs.
const EMOJI = "🪲";

// The competition scores entry.txt byte-for-byte, so validate the payload
// before writing: exactly one emoji (1–16 chars), never a trailing newline
// or stray whitespace. Failing loudly here is better than shipping a
// subtly wrong file to the grader.
function validateEntry(value: string): void {
  if (value.length < 1 || value.length > 16) {
    throw new Error(`entry must be 1–16 chars, got ${value.length}`);
  }
  if (value.trim() !== value) {
    throw new Error("entry must not contain leading/trailing whitespace");
  }
  if (value.includes("\n")) {
    throw new Error("entry must not contain a newline");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
validateEntry(EMOJI);
writeFileSync(join(outputDir, "entry.txt"), EMOJI, "utf8");
