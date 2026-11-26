import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Fortune Cookie Wisdom for Developers: one original fortune-cookie line
// for a software developer, at most 120 characters, a single line.
// 91 characters, written in the voice of a tired senior engineer.
const ENTRY =
  "Beware the code that works on the first try; it is only saving its surprise for production.";

// The bounty caps the entry at 120 characters and one line. A fortune
// cookie is read aloud in one breath, so a second line would break the form.
const MAX_LENGTH = 120;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(`entry must be 1-${MAX_LENGTH} characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
}

const HERE = dirname(fileURLToPath(import.meta.url));

// entry.txt is the human-readable copy of the same entry. If it exists it
// must agree with the entry embedded here, so the two can never drift apart.
const entryPath = join(HERE, "entry.txt");
if (existsSync(entryPath)) {
  const fromFile = readFileSync(entryPath, "utf8").trim();
  if (fromFile.length > 0 && fromFile !== ENTRY) {
    throw new Error("entry.txt does not match the entry embedded in main.ts");
  }
}

validateEntry(ENTRY);

// The output is the entry and nothing else: the line plus a trailing
// newline, exactly matching entry.txt, so what the judge reads is the
// one-line entry byte for byte.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(
  `wrote entry "${ENTRY}" (${ENTRY.length} characters) to ${join(outDir, "entry.txt")}`,
);
