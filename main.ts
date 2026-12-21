import * as fs from "node:fs";
import * as path from "node:path";

// Deadpan grievance from a houseplant that has given up on being talked to.
const LINE = "You can stop talking to me now. I checked out somewhere around March.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const entryFile = path.join(outDir, "entry.txt");
fs.writeFileSync(entryFile, LINE + "\n", "utf8");
// Mode 644 so the grader can read the entry file.
fs.chmodSync(entryFile, 0o644);
