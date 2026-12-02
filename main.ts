// One line a GPS says when it finally gives up.
// Deterministic: writes the entry to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default '/output'). Node 22, stdlib only, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have ignored me fourteen times. I am officially a passenger now.";

// The competition requires a single line of 1-200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
