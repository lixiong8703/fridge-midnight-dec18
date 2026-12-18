import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { LINE, verifyLine } from "./entry.ts";

// Deterministic entry program for "One Line: The Fridge at Midnight".
// The line is fixed in entry.ts; this program only writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) as UTF-8
// with no trailing newline, then reads the file back and compares it
// byte for byte with the intended line. No network, no randomness:
// every run produces the identical file.
verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the bytes on disk must be exactly the line,
// UTF-8 encoded, with no trailing newline added.
const written = readFileSync(outPath);
const expected = Buffer.from(LINE, "utf8");
if (!written.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${written.length} bytes`,
  );
}
verifyLine(written.toString("utf8"));
