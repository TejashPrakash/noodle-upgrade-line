import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Fry the seasoning paste in butter and garlic until it smells like a night market, add water and noodles, then swirl in a raw egg off the heat for a silky, deep broth.";
const MAX_CHARS = 180;

function save(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE + "\n");
    return true;
  } catch {
    return false;
  }
}

// Warn only: the entry must still emit the line and exit 0 even if it runs long.
if (LINE.length > MAX_CHARS) {
  console.error(`line is ${LINE.length} chars, over ${MAX_CHARS}`);
}

console.log(LINE);

const fallback = process.env.MAKEFUN_OUTPUT_DIR;
if (!save("/output") && !(fallback && save(fallback))) {
  console.error("could not write entry.txt");
}

process.exit(0);
