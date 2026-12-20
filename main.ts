// Funniest One-Line Alarm Clock Review
// One line, at most 140 characters: a five-star review of this exact
// alarm clock — its bedside glow, its 6:30 shriek, and a snooze button
// that sells nine minutes of Stockholm syndrome. Specific, sharp, and
// readable in one bleary breath, per the published judge brief.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
// and validates it against the gate before writing.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Five stars: it glows all night, shrieks at 6:30 like a hostage taker, and snooze buys nine minutes of Stockholm syndrome.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  const chars = [...line].length;
  if (chars > 140) {
    throw new Error(`entry is ${chars} chars, over the 140-char cap`);
  }
  if (chars < 1) {
    throw new Error("entry must be at least 1 character");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
console.log(LINE);
