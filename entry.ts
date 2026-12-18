// The entry line for "One Line: The Fridge at Midnight", picked from
// 18 candidates by a knockout scored on the judge brief in its own
// order: exact midnight-fridge scene, surprise, clean one-sentence
// build, true to the late-night fridge run, and no stock moves (the
// sad light, the snack raid, the diet vow) unless turned new. This
// line turns the stock light instead of avoiding it: the light is not
// sad, it is attractive, and the creature it attracts has a mortgage.
// The payoff ("a moth with a mortgage") is the end of the sentence.
export const LINE =
  "I open the fridge at midnight, eat one slice of cheese in the light, and become a moth with a mortgage.";

// Gate self-check, mirroring the house gate in competition.yaml:
// /output/entry.txt must be UTF-8 text of 1-280 characters, not only
// white space. The task also asks for a single sentence on one line.
export function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const sentences = line
    .replace(/["')\]]+$/, "")
    .split(/[.!?]+/)
    .filter((s) => /[A-Za-z0-9]/.test(s));
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, got ${sentences.length}`);
  }
}
