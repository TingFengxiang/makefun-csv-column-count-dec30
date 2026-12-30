import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

function fieldCount(line: string): number {
  let commas = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        i++; // literal quote inside a quoted section
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      commas++;
    }
  }
  return commas + 1;
}

function countLines(input: string): string {
  const counts: string[] = [];
  let start = 0;
  for (let end = input.indexOf("\n"); end !== -1; end = input.indexOf("\n", start)) {
    counts.push(`${fieldCount(input.slice(start, end))}\n`);
    start = end + 1;
  }
  return counts.join("");
}

const suffix = ".in";
const file = readdirSync("/input", { withFileTypes: true })
  .find(entry => entry.isFile() && entry.name.endsWith(suffix));
if (!file) throw new Error("Missing .in file in /input");
const id = file.name.slice(0, -suffix.length);
const input = readFileSync(`/input/${file.name}`, "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${id}.out`, countLines(input));
