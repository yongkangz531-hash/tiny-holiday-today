// Name a Tiny Holiday for Today — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft idea: celebrate the nearly-finished things, not just the done ones.
const entry: string =
  "National Almost Day: celebrate what you nearly finished—send the draft, take the first bite, and applaud the almost.";

// Gate: 1-140 characters, one unpadded line, name plus a way to celebrate.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-140`);
}
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
if (!entry.includes("Day:") || !entry.includes("celebrate")) {
  throw new Error("entry needs a holiday name and a celebration");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
