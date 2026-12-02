import { mkdirSync, writeFileSync } from "node:fs";

// The Most Honest Warning Label for Humans — one deterministic line,
// no trailing newline, so the gate sees exactly 124 characters on every run.
// The label itself is fixed: a warning-label frame ("WARNING: ... shuts down")
// around two universal human truths — caffeine-fuelled operation and
// insisting "I'm fine" while ignoring every low-battery signal.
const LINE = "WARNING: Runs on caffeine and spite, ignores every low-battery warning, and insists it is fine right up until it shuts down.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
