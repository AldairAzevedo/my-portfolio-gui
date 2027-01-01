// Validates the commit message (Rule 08). The names of the staged files arrive
// separated by NUL: git diff --cached --name-only -z | node commit-msg.mjs <file>
import { readFileSync } from "node:fs";

const HEADER =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9-]+\))?!?: [^A-Z\s].*[^.\s]$/;
const AUTOMATIC = /^(Merge|Revert) /;
const GOVERNANCE =
  /^(\.agents\/rules\/|\.specify\/memory\/|scripts\/governance\/|(AGENTS|CLAUDE|GEMINI)\.md$)/;
const AI_SIGNATURE =
  /^[a-z-]+-by:.*(claude|anthropic|gemini)|^claude-session:|\bgenerated (with|by) .*(claude|gemini)|🤖/i;

const lines = readFileSync(process.argv[2], "utf8")
  .split(/\r?\n/)
  .filter(line => !line.startsWith("# "));
const [header = "", separator = ""] = lines;
const staged = readFileSync(0, "utf8").split("\0");
const errors = [];

if (!AUTOMATIC.test(header)) {
  if (!HEADER.test(header)) {
    errors.push("use <type>(<scope>): <description>, without a final period");
  }
  if (header.length > 100) errors.push("header has more than 100 characters");
  if (separator.trim()) errors.push("missing blank line after the header");
}
if (
  staged.some(path => GOVERNANCE.test(path)) &&
  !lines.slice(1).some(line => line.includes("#EVOLUTION"))
) {
  errors.push("governance change requires #EVOLUTION in the body");
}
if (lines.some(line => AI_SIGNATURE.test(line))) {
  errors.push("remove the signature of the AI");
}

errors.forEach(message => console.error(`ERROR commit: ${message}`));
process.exitCode = errors.length > 0 ? 1 : 0;
