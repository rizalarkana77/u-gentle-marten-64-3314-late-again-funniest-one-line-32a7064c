// "Late Again" one-liner — Node 22, standard library only.
//
// What this program does, in order:
//   1. Takes the single excuse line below (the whole entry).
//   2. Writes it to entry.txt inside $MAKEFUN_OUTPUT_DIR (or ./output).
//   3. Reads the file back and proves it still obeys every gate rule
//      for this competition before reporting success.
//
// The gate for this bounty: UTF-8 text on one line, between 1 and 159
// characters long, with real words in it (never just spaces).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. It opens like something an employee would really
// say to a boss, then lands its punch on the spider's "web portfolio" —
// a fresh premise that needs no setup and no second sentence.
const myExcuse = "Sorry I'm late, a spider at my door insisted on walking me through its entire web portfolio.";

// The destination: $MAKEFUN_OUTPUT_DIR when set, otherwise ./output.
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputFolder, { recursive: true });
const filePath = join(outputFolder, "entry.txt");

// Write the line exactly as it stands — no trailing newline added.
writeFileSync(filePath, myExcuse, "utf8");

// Read it back from disk so the checks judge the file, not the variable.
const savedText = readFileSync(filePath, "utf8");
const savedBytes = Buffer.byteLength(savedText, "utf8");

// Every rule gets a name, so a failure points at the broken rule itself.
const rules: Array<[string, boolean]> = [
  ["length between 1 and 159 characters", savedText.length >= 1 && savedText.length <= 159],
  ["ASCII only, so bytes and characters agree", savedBytes === savedText.length],
  ["contains actual words, not only spaces", savedText.trim().length > 0],
  ["nothing blank hanging off either end", savedText === savedText.trim()],
  ["stays on a single line", !savedText.includes("\n") && !savedText.includes("\r")],
  ["talks about being late, as the topic asks", /late/i.test(savedText)],
  ["file content equals the excuse word for word", savedText === myExcuse],
];
for (const [ruleName, holds] of rules) {
  if (!holds) throw new Error(`entry.txt breaks this rule: ${ruleName}`);
}

// Final byte-level proof: the file ends on the excuse's last period,
// never on a stray newline.
const rawBytes = readFileSync(filePath);
const lastByte = rawBytes[rawBytes.length - 1];
if (rawBytes.length !== savedBytes || lastByte === 0x0a) {
  throw new Error("entry.txt ends with an unexpected byte");
}

console.log(
  `finished — entry.txt contains ${savedText.length} characters (${savedBytes} bytes): ${savedText}`,
);
