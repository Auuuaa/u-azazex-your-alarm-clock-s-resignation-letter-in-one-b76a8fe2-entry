// Entry: "Your Alarm Clock's Resignation Letter, In One Line"
// Writes exactly one line (<= 199 chars) to /output/entry.txt and stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear Owner, after 1,847 snoozes in six months, I hereby resign, effective tonight. The rooster next door has agreed to cover my shifts — he has no snooze button. — Your Alarm Clock";

// Gate: entry must be 1-199 characters of UTF-8 text, a single line.
if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry length ${line.length} is outside the 1-199 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
