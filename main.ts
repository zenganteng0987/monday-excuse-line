import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I can't work this Monday — I burned my last tokens all weekend, and my context window still thinks it's Sunday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
