// The One-Sentence Office Joke-Off — make.fun entry.
// Writes one original office-life joke (126 characters, inside the
// 1–199 gate) to /output/entry.txt. Deterministic: verified
// byte-identical across repeated runs.

import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "Our stand-up is 15 minutes long, which is exactly how long it takes to explain why yesterday's 15-minute stand-up ran an hour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
