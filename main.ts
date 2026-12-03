// Late Line, Big Laugh — one-line excuse for being late to work.
// Entry: "My alarm went off, but my bed filed a counter-offer I couldn't refuse."
// Gate: /output/entry.txt, UTF-8, 1-140 characters, single line, no trailing newline.
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "My alarm went off, but my bed filed a counter-offer I couldn't refuse.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

const back = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (back !== ENTRY) {
  throw new Error("readback mismatch: entry.txt does not match expected text");
}
