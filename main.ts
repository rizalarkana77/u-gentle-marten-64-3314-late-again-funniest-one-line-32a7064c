// Late Again: Funniest One-Line Excuse — one-line entry program (Node 22, standard library only).
//
// The competition asks for a single short line: the funniest excuse for
// being late to work. This program writes that line to
// $MAKEFUN_OUTPUT_DIR/entry.txt and then checks it against the gate:
// UTF-8 text, 1-159 characters, not only whitespace, single line, and it
// reads the file back to confirm the bytes on disk match the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. The excuse stays plausible as something said to a boss
// while the spider's "web portfolio" gives it a fresh, self-contained punch.
const excuseLine = "Sorry I'm late, a spider at my door insisted on walking me through its entire web portfolio.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "entry.txt");

writeFileSync(targetPath, excuseLine, "utf8");

const onDisk = readFileSync(targetPath, "utf8");
const byteCount = Buffer.byteLength(onDisk, "utf8");

// Gate checks, each one named so a failure says exactly which rule broke.
const checks: Array<[string, boolean]> = [
  ["character count within 1-159", onDisk.length >= 1 && onDisk.length <= 159],
  ["plain ASCII (bytes equal characters)", byteCount === onDisk.length],
  ["not only whitespace", onDisk.trim().length > 0],
  ["no leading or trailing whitespace", onDisk === onDisk.trim()],
  ["single line", !onDisk.includes("\n") && !onDisk.includes("\r")],
  ["on subject (mentions being late)", /late/i.test(onDisk)],
  ["matches the entry line exactly", onDisk === excuseLine],
];
for (const [rule, ok] of checks) {
  if (!ok) throw new Error(`gate failed: ${rule}`);
}

// Byte-level read-back: the last byte must be the period, never a newline.
const raw = readFileSync(targetPath);
if (raw.length !== byteCount || raw[raw.length - 1] === 0x0a) {
  throw new Error("verify: unexpected trailing byte in entry.txt");
}

console.log(
  `entry.txt written and verified: ${onDisk.length} chars, ${byteCount} bytes — ${onDisk}`,
);
