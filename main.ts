// The Apology After the Wrong Fix — make.fun entry.
//
// Writes one apology line to /output/entry.txt. The grader mounts /output
// and runs this file with Node 22, so the only job here is to put the
// chosen line in that file, exactly as written, with no extra text.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm sorry — I fixed the bug with such confidence that I never checked which bug it was. Yours is still open; mine is closed, documented, and completely imaginary.";

// The sealed gate only accepts 1 to 200 characters: refuse to write
// anything outside that range rather than submit an invalid entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
