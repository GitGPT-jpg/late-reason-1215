import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Sorry I'm late — my alarm clock filed for unemployment,";

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

const punch =
  " my cat sat on my keys like they owed her rent, and the bus driver saw me sprinting and chose violence.";

const line = validate(opener + punch);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
