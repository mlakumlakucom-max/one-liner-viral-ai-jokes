// Viral AI One-Line Jokes — make.fun entry.
// Writes a single original one-line joke about AI to /output/entry.txt
// (one line, at most 280 characters, plain UTF-8 text).
import { mkdirSync, writeFileSync } from "node:fs";

// REVISED — sharper AI specificity: "large language model" names the thing
// being joked about instead of the generic "chatbot", and "with total
// confidence" sells the hallucination premise harder.
const JOKE =
  "I asked the AI for a joke, and it replied with total confidence: 'A priest, a rabbi, and a large language model walk into a bar — the priest and the rabbi are hallucinations, but the bar tab is real.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
