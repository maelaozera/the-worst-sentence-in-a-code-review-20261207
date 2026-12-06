import { mkdirSync, writeFileSync } from "node:fs";

const clauses = [
  "I approved this PR because the diff was 2,000 lines long",
  "and I just assumed someone braver than me had already read it.",
];

function buildEntry(): string {
  return clauses.join(" ");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", buildEntry() + "\n", "utf8");
