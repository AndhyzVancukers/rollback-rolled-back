// A three-word outage alert, then the parenthetical that makes it
// worse: the rollback rolled back so far that the team is no longer
// fixing the present — they have landed in 2019 and must deploy
// their way home. The revision trades explaining the bug for the
// time-travel punchline, which is the part people paste in chat.

import { mkdirSync, writeFileSync } from "node:fs";

const alert = "Rollback Rolled Back (see you in 2019)";

const beforeParen = alert.split(" (")[0].trim().split(/\s+/);
if (beforeParen.length !== 3) {
  throw new Error(`alert must open with three words, got ${beforeParen.length}`);
}
if (alert.length < 1 || alert.length > 140 || alert.includes("\n")) {
  throw new Error(`alert breaks the gate: ${alert.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alert + "\n", "utf8");
console.log(alert);
