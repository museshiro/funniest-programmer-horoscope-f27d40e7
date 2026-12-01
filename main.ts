import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your patience is tested today by a code review comment thread with its own weather system; answer only the original question and let it achieve sentience.";

// Write exactly one line to the grader's output path. No trailing newline:
// the gate counts every character, so the file must hold the line and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
