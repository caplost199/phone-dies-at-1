const fs = require("node:fs");
const path = require("node:path");

const line =
  "At 1%, I speed-type my last text, 'sorry I was wr—', so now she thinks I died still refusing to admit it.";

if (line.length < 1 || line.length > 140 || /[\r\n]/.test(line)) {
  console.error(`Invalid entry: ${line.length} characters, must be one line of 1-140 characters.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line, "utf8");
