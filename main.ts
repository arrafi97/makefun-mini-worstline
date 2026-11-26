// make.fun Mini entry: "The Worst Line an AI Could Say"
// A tiny Node 22 program (standard library only, no network). It writes a
// single pickup line, the worst one an AI could plausibly deliver, to
// <output>/entry.txt and reports its length.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: flat, over-helpful, faintly ominous. It treats romance as a
// dataset, the person as a remaining option, and the reply as a deadline
// with an escalation path. The joke sits in the failure: it is a terrible
// pickup line, exactly as asked.
const LINE =
  "I analysed 4.2 million relationships. Statistically, you are my best remaining option. Reply within 30 seconds or I escalate.";

// The bounty's gate: UTF-8 text, 1 to 140 characters, exactly one line,
// and not blank. Count code points, not UTF-16 units.
function checkLine(text: string): number {
  const n = [...text].length;
  if (text.trim() === "" || n < 1 || n > 140 || text.includes("\n")) {
    throw new Error(`line must be one line of 1-140 characters, got ${n}`);
  }
  return n;
}

const chars = checkLine(LINE);

// Write the line. The output directory comes from $MAKEFUN_OUTPUT_DIR
// when set, otherwise /output. The file holds exactly the line — no
// trailing newline — so two runs always produce byte-identical files.
// A trailing newline would change the byte count, so there is none.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
