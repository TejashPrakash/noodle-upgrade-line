import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Fry the seasoning paste in butter and garlic until it smells like a night market, add water and noodles, then swirl in a raw egg off the heat for a silky, deep broth.";
const LIMIT = 180;

function save(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE + "\n");
    return true;
  } catch {
    return false;
  }
}

if (LINE.length > LIMIT) {
  console.error(`line is ${LINE.length} chars, over ${LIMIT}`);
}

console.log(LINE);

const fallback = process.env.MAKEFUN_OUTPUT_DIR;
if (!save("/output") && !(fallback && save(fallback))) {
  console.error("could not write entry.txt");
}

process.exit(0);
