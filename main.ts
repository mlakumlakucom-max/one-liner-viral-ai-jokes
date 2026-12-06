// Viral AI One-Line Jokes — make.fun entry.
// Writes a single original one-line joke about AI to /output/entry.txt
// (one line, at most 280 characters, plain UTF-8 text).
import { mkdirSync, writeFileSync } from "node:fs";

// V1: the hallucination twist — the AI invents the setup, then admits it.
const JOKE =
  "I asked the AI to tell me a joke, and it confidently replied, 'A priest, a rabbi, and a chatbot walk into a bar — the priest and the rabbi are hallucinations, but the bar tab is real.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
