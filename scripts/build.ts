import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");

const csvPath = join(rootDir, "data", "tbcl.csv");
const jsonPath = join(rootDir, "tbcl.json");

const csv = readFileSync(csvPath, "utf8");
const lines = csv.split(/\r?\n/).filter((line) => line.length > 0);
const [, ...dataLines] = lines;

const rows = dataLines.map((line) => {
  const [id, traditional, level, wFreq, sFreq] = line.split(",");
  return [
    Number(id),
    traditional,
    Number(level),
    Number(wFreq),
    Number(sFreq),
  ] as const;
});

writeFileSync(jsonPath, JSON.stringify(rows));

console.log(`Wrote ${rows.length} rows to ${jsonPath}`);
