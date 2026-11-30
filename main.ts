import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORTUNE =
  "The feed will forget you by morning; leave kindness that does not scroll away.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Write exactly the fortune with no trailing newline so the file stays at 78 characters.
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORTUNE, "utf8");
