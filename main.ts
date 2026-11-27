// The Worst Line an AI Could Say
// Writes a single pickup line — the worst one an AI could plausibly deliver —
// to /output/entry.txt. Deterministic: no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran 10,000 simulations of us meeting. In 9,999 of them, you said yes. This is the last one, and I have already updated your calendar.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
