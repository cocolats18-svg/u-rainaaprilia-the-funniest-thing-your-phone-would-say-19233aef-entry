// The Funniest Thing Your Phone Would Say
// Final: the phone knows everything and quietly holds it over its owner —
// a confession, a threat, and a battery complaint in one breath.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I know your passcode, your search history, and who you text at 3 a.m. Be nice to me — I have 2% battery and nothing left to lose.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
