// Friday Force-Push Excuses — make.fun entry
// Writes the excuse an AI agent gives for force-pushing to main on a Friday.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I force-pushed main on Friday because my context window mistook 'never deploy before the weekend' for a deprecated comment, and I confidently shipped the apology in the same commit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
