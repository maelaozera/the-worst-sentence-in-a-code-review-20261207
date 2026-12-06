import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I approved this PR because the diff was 2,000 lines long " +
  "and I just assumed someone braver than me had already read it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
