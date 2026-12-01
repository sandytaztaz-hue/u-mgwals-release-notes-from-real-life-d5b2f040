// Release Notes From Real Life — one-liner entry.
// Reads output/entry.txt (next to this script) and prints it to stdout.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "output", "entry.txt"), "utf8");
process.stdout.write(entry.endsWith("\n") ? entry : entry + "\n");
