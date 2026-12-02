import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "New destination set: anywhere but in this car with you.";

// The gate: /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace, on a single line. Validate before writing so
// a bad entry fails loudly here instead of at the sealed scorer.
function validateEntry(text: string, where: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`${where}: entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: entry must not be only whitespace`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: entry must be a single line`);
  }
}

validateEntry(line, "entry");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Re-read what was actually written and re-validate it, so a bad
// write (or a future edit to the line) fails loudly instead of
// silently shipping an entry the gate would reject.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt mismatch: wrote ${JSON.stringify(line)} but read back ${JSON.stringify(written)}`,
  );
}
validateEntry(written, "entry.txt");
