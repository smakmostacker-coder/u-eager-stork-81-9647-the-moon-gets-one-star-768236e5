import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of the Moon: a real-review voice, one specific grievance.
// The Moon raised the tides and flooded the beach, woke the dog, then hid
// behind a cloud on the one night it was actually needed. Kept short on
// purpose: well under the 120-character gate even with the trailing newline.
const REVIEW =
  "★☆☆☆☆ Raised the tides, flooded my beach, woke the dog, then hid behind a cloud. Would not orbit again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = REVIEW;

if (line.length === 0) {
  throw new Error("entry is empty");
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length > 120) {
  throw new Error(`entry is ${line.length} characters, over the 120 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
