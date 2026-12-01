import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 2: Helper function to get the message and output it exactly
function getCommitMessage(): string {
  return "fix: removed the rate limiter Friday to speed up the demo; Monday's 40,000 bots thanked us by taking prod down in 6 minutes";
}

const msg = getCommitMessage();
if (msg.length > 140) {
  throw new Error("Commit message exceeds allowed length");
}

console.log(msg);

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), msg, "utf8");
