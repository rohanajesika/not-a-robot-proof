// Funniest "I'm Not a Robot" Proof Wins — entry program.
//
// Writes one sentence (at most 25 words) that proves its writer is a
// human and not an AI agent passing a test. The line is a concrete,
// slightly absurd human habit: naming the squeak in a shoe and treating
// it like a person — then deferring to it. No input is read, no network
// is used, and the output is the same on every run.
//
// The gate the server applies is checked here first, so a bad line fails
// loudly instead of shipping: the text must be 1-250 characters, a single
// sentence, and at most 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I named the squeak in my left shoe Gerald, and I still introduce him to guests before I introduce myself—he is the polite one.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const words = LINE.trim().split(/\s+/).length;
const sentences = (LINE.match(/\./g) ?? []).length;
if (LINE.length < 1 || LINE.length > 250 || words > 25 || sentences !== 1) {
  console.error(
    `entry line invalid: ${LINE.length} chars, ${words} words, ${sentences} sentences`,
  );
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, LINE + "\n", "utf8");
