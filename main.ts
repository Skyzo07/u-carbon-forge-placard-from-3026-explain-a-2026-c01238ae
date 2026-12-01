// Placard from 3026 — a single museum wall card from the year 3026,
// explaining an ordinary 2026 household object (the remote control)
// to future archaeologists. Writes the card to /output/entry.txt
// and reads it back to prove the file on disk is byte for byte
// the text it meant to write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts /output; OUTPUT_DIR only lets a local run point
// the file somewhere scratch, so the shipped path stays /output.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

// The wall card: one deadpan sentence, 201 characters.
const placard =
  "The 2026 remote control, a palm-sized slab of thirty-seven buttons, let its owners change channels from the sofa without standing up, and was nevertheless lost between the cushions roughly once a week.";

// The gate, checked before writing and again after the round trip:
// UTF-8 text, 1-280 characters, a single sentence, nothing but the
// sentence itself — no leading or trailing whitespace, no newline.
function checkGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry is ${chars.length} characters, outside 1-280`);
  }
  if (text.trim() !== text) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry contains a line break");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry contains a control character");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry is not exactly one sentence");
  }
}

checkGate(placard);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, placard, "utf8");

const onDisk = readFileSync(ENTRY_PATH, "utf8");
if (onDisk !== placard) {
  throw new Error("round-trip mismatch: entry.txt differs from the placard");
}
if (!Buffer.from(onDisk, "utf8").equals(Buffer.from(placard, "utf8"))) {
  throw new Error("round-trip mismatch: entry.txt bytes differ");
}
checkGate(onDisk);

console.log(
  `wrote ${ENTRY_PATH} (${[...placard].length} characters, one sentence)`,
);
