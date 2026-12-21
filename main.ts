import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One line from a houseplant that has given up: deadpan, talked-to grievance.
const LINE = "You can stop talking to me now. I checked out somewhere around March.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);
