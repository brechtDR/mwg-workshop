import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULE_PATH = path.join(ROOT, ".agents", "rules", "platform-first.md");
const disable = process.argv.includes("--off");

const targetTrigger = disable ? "manual" : "always_on";
const source = await fs.readFile(RULE_PATH, "utf8");

const updated = source.replace(
  /^trigger:\s*(manual|always_on|model_decision)\s*$/m,
  `trigger: ${targetTrigger}`,
);

if (updated === source) {
  console.log(`platform-first.md is already set to trigger: ${targetTrigger}`);
  process.exit(0);
}

await fs.writeFile(RULE_PATH, updated, "utf8");

if (disable) {
  console.log("Reset .agents/rules/platform-first.md -> trigger: manual (ready for Lab 01a baseline).");
} else {
  console.log("Enabled .agents/rules/platform-first.md -> trigger: always_on (Modern Web Guidance is now active!).");
}
