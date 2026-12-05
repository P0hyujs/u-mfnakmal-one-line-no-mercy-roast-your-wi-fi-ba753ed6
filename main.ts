import * as fs from "node:fs";
import * as path from "node:path";

// One line, no mercy: roast your Wi-Fi.
// The burn: full bars, zero shame — it drops the call, blames the walls,
// and reconnects just in time to say goodbye.
// Gate: /output/entry.txt must be 1-180 UTF-8 characters, one line.
const roast =
  "My Wi-Fi has full bars and zero shame — it drops the call, blames the walls, and reconnects just in time to say goodbye.";

if (roast.length < 1 || roast.length > 180 || roast.trim().length === 0) {
  throw new Error(`roast length ${roast.length} outside gate 1-180`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), roast, "utf8");
