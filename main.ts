// The One-Liner Room: Funniest Programmer Joke
// A zero-dependency Node 22 program that writes a single one-line
// programmer joke to /output/entry.txt. Deterministic: the same
// bytes on every run. No network, no environment secrets, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I spent all day debugging my code, then found the bug in the test I wrote to prove there was no bug.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate scores /output/entry.txt as valid only when it holds UTF-8
// text of 1 to 140 characters and is not only white space, so refuse
// to write anything that would fail it instead of writing it anyway.
if (JOKE.length < 1 || JOKE.length > 140 || JOKE.trim().length === 0) {
  console.error(
    `refusing to write entry: joke is ${JOKE.length} characters, must be 1-140 and not only white space`,
  );
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
// No trailing newline: the gate counts the file's characters (1-140),
// so the file holds exactly the joke, byte for byte.
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
