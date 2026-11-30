// The Monday Morning Commit Message: writes the winning commit message recorded
// in PREP_NOTES.md verbatim to /output/entry.txt in a single line, with
// robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "fix: removed the rate limiter Friday to speed up the demo; Monday's 40,000 bots thanked us by taking prod down in 6 minutes";

if (message.length > 200) {
  throw new Error(`Commit message exceeds 200 characters: ${message.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message, "utf8");
