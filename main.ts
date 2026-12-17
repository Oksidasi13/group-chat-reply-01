import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Next to type hosts, pays, and reads this whole thread aloud to Grandma.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
