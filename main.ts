import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Nobody actually reads the terms and conditions; we all just scroll, click agree, and hope the app doesn't own our soul yet.";

if (ENTRY.length > 200) {
  throw new Error(`Entry too long: ${ENTRY.length} chars (max 200)`);
}

const SENTENCES = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
if (SENTENCES !== 1) {
  throw new Error(`Entry must be exactly 1 sentence, got ${SENTENCES}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
