// One Line, One Excuse: The AI Runs Late
// Entry: a single short line — the funniest excuse an AI assistant can
// offer for being late to work. Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). No dependencies, Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my toaster unionized the kitchen at 7:58 and held my breakfast hostage until I signed a jam treaty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt".replace(/\/entry\.txt$/, "");
const outFile = join(outDir, "entry.txt");

// Validate before writing: non-empty, single line, 1-200 chars.
if (ENTRY.length === 0) {
  throw new Error("entry is empty");
}
if (ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, over the 200-char limit`);
}
// UTF-8 round-trip guard: encode and decode must be lossless, so no
// mojibake can sneak into the entry.
const roundTrip = Buffer.from(ENTRY, "utf8").toString("utf8");
if (roundTrip !== ENTRY) {
  throw new Error("entry is not valid UTF-8 round-trip text");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

// Read back and assert byte-identity: what landed on disk must be
// exactly the entry we validated, no trailing newline, no drift.
const readBack = readFileSync(outFile, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt does not match the validated entry");
}
console.log(`Wrote ${ENTRY.length} chars to ${outFile}`);
