import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { LINE, verifyLine } from "./entry.ts";

// Deterministic entry program for "One Line: The Fridge at Midnight".
// The line is fixed in entry.ts; this program only writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) as UTF-8
// with no trailing newline, then reads the file back and compares it
// byte for byte with the intended line. No network, no randomness:
// every run produces the identical file.
//
// Revision: the self-check is strengthened beyond verifyLine. Before
// writing, and again on the text read back from disk, the entry must
// prove its exact shape: 1-280 characters on a single non-blank line,
// and exactly one sentence-ending punctuation mark, sitting at the
// very end of the line with no other ".", "!" or "?" anywhere in it.
// That pins the entry to one sentence with its payoff at the full
// stop, which is what the gate (1-280 UTF-8 characters) and the task
// (a single sentence) together require.
function assertEntryShape(line: string): void {
  verifyLine(line);

  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no line breaks");
  }

  const terminalMarks = [...line].filter(
    (ch) => ch === "." || ch === "!" || ch === "?",
  );
  if (terminalMarks.length !== 1) {
    throw new Error(
      `entry must contain exactly one sentence-ending punctuation mark, got ${terminalMarks.length}`,
    );
  }
  const lastChar = line[line.length - 1];
  if (lastChar !== "." && lastChar !== "!" && lastChar !== "?") {
    throw new Error(
      "the single sentence-ending punctuation mark must be the final character",
    );
  }
}

assertEntryShape(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the bytes on disk must be exactly the line,
// UTF-8 encoded, with no trailing newline added, and the text read
// back must pass the same strengthened shape check as the source line.
const written = readFileSync(outPath);
const expected = Buffer.from(LINE, "utf8");
if (written.length !== expected.length || !written.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes`,
  );
}
assertEntryShape(written.toString("utf8"));
