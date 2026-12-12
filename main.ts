// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// Writes one line (max 160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "400g canned tomatoes, 70g butter, one onion halved whole: simmer 45 minutes untouched, discard the onion, and the sauce turns silky, sweet, trattoria-rich.";
const CAP = 160;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
