// ETH Tomorrow: Sharpest Price Call Wins
// Writes the authored ETH call for 10 Dec 2026 to /output/entry.txt.
// The call text is embedded deterministically: the grader sandbox has no
// network, so the program ships the finished text and writes it verbatim.
// Direction: short. Catalyst: November CPI prints hotter than expected
// (checkable on 10 Dec). Invalidation: $1,500.00, the 7 Dec rebound high;
// trading above it kills the selloff thesis.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, assembled from its three required parts so each stays explicit.
const DIRECTION = "ETH falls on 10 December";
const CATALYST =
  "as November CPI prints hotter than expected, extending the 13-day ETF-outflow selloff";
const INVALIDATION =
  "the call is void if ETH trades above $1,500.00";

const ENTRY_TEXT = `${DIRECTION} ${CATALYST}; ${INVALIDATION}.`;

// Gate check (mirrors the scorer): 1-240 UTF-8 chars, not only whitespace.
const charCount = [...ENTRY_TEXT].length;
if (charCount < 1 || charCount > 240 || ENTRY_TEXT.trim().length === 0) {
  throw new Error(`entry.txt would be ${charCount} chars, outside the 1-240 gate`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
