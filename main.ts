import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "New destination set: anywhere but in this car with you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
