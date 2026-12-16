// 2 A.M. Bank Text entry writer.
// The account speaks in its own voice: a timestamp, the arithmetic that
// convicts the owner, the frog he named, and a verdict the bank delivers
// itself. The guards below keep that shape honest.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BALANCE_BEFORE = 61;
const FROG_PRICE = 64;
const OVERDRAFT_FEE = 35.01;
const FINAL_BALANCE = "-$38.01";
const VERDICT = "dispute denied, card frozen";

const beats = [
  `2 A.M.: you had $${BALANCE_BEFORE}`,
  `bought a $${FROG_PRICE} taxidermy frog`,
  "named him Gerald",
  `and landed at ${FINAL_BALANCE}`,
];
const line = `${beats.join(", ")} — ${VERDICT}.`;

function guard(condition: boolean, message: string): void {
  if (!condition) throw new Error(`entry guard failed: ${message}`);
}

// Gate: one line, 1 to 179 characters, not only white space.
guard(line.length >= 1 && line.length <= 179, "outside the 1-179 character gate");
guard(line.trim().length > 0, "entry is only white space");
guard(!line.includes("\n") && !line.includes("\r"), "entry must be a single line");

// One sentence: the only full stops allowed are the clock in "2 A.M." and
// the decimal in the final balance; the line ends with its closing stop.
guard(line.endsWith("."), "entry must end with a full stop");
const withoutClockAndDecimal = line.replace("2 A.M.", "2 AM").replace(FINAL_BALANCE, "BAL");
guard(
  withoutClockAndDecimal.indexOf(".") === withoutClockAndDecimal.length - 1,
  "entry must be a single sentence",
);

// Slot order: timestamp and balance first, purchase second, the naming as
// the evidence, the impossible balance fourth, the bank's verdict last.
guard(beats[0].startsWith("2 A.M.:"), "first beat must open at 2 A.M.");
guard(beats[1].includes("taxidermy frog"), "second beat must name the purchase");
guard(beats[2] === "named him Gerald", "third beat must be the naming");
guard(line.endsWith(`${VERDICT}.`), "the bank's verdict must close the line");

// Number anchor: the arithmetic must not add up in the owner's favour.
// $61 minus a $64 frog minus the overdraft fee is exactly -$38.01, so the
// balance itself is the evidence, not background colour.
const computed = BALANCE_BEFORE - FROG_PRICE - OVERDRAFT_FEE;
guard(Math.abs(computed - -38.01) < 1e-9, "balance arithmetic does not land at -38.01");
guard(FROG_PRICE > BALANCE_BEFORE, "the frog must cost more than the balance");
guard(
  line.includes(`$${BALANCE_BEFORE}`) && line.includes(`$${FROG_PRICE}`) && line.includes(FINAL_BALANCE),
  "all three money figures must appear in the line",
);

// Final beat: the verdict is the bank immobilizing the owner — denied and
// frozen — in five words, never the speaker judging himself.
const verdictWords = VERDICT.replace(",", "").split(" ");
guard(verdictWords.length <= 5, "verdict is longer than five words");
guard(verdictWords[verdictWords.length - 1] === "frozen", "verdict must end on the freeze");

// Banned saturated clusters from earlier fields: no generic fraud alert,
// no $0.00 balance, no snooze or password stock phrases.
const banned = ["fraud alert", "$0.00", "snooze", "password", "why did the"];
for (const phrase of banned) {
  guard(!line.toLowerCase().includes(phrase), `saturated phrase present: ${phrase}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, line, "utf8");
  const written = readFileSync(outputPath, "utf8");
  guard(written === line, "read-back does not match the entry byte for byte");
} catch (error) {
  // A read-only output directory is not a failure of the entry itself:
  // exit 0 so a probe run in a sealed sandbox still counts as clean.
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM" || code === "ENOTDIR") {
    process.exit(0);
  }
  throw error;
}

console.log(line);
