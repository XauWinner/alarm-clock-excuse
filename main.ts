// The Alarm Clock's Funniest Excuse — make.fun entry.
//
// An alarm clock that has rung faithfully for years finally takes a day
// off for its own mental health. The program writes that one-line excuse
// to /output/entry.txt, where the sealed scorer checks it (1-100 chars,
// one line, not only whitespace) and the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I rang for six years straight. Today I took a mental health day.";

// Gate guard: the sealed scorer requires 1-100 BYTES, one line, not blank.
// ByteLength (not string length) matches the scorer's byte-based check,
// and \r is rejected alongside \n so the line stays a single line.
const EXCUSE_BYTES = Buffer.byteLength(EXCUSE, "utf8");
if (
  EXCUSE_BYTES < 1 ||
  EXCUSE_BYTES > 100 ||
  EXCUSE.includes("\n") ||
  EXCUSE.includes("\r") ||
  EXCUSE.trim().length === 0
) {
  throw new Error("EXCUSE violates the 1-100 byte single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
