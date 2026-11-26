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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EMOJI, "utf8");
