// Governance checker: node scripts/governance/check.mjs [files...]
// With files, it also looks for secrets and IP addresses inside them.
import { relative, resolve } from "node:path";

import { checkProject } from "./project.mjs";

const ROOT = resolve(import.meta.dirname, "../..");

// lint-staged sends absolute paths, and Git sends relative ones.
const files = process.argv
  .slice(2)
  .map(path => relative(ROOT, resolve(path)).replaceAll("\\", "/"));
const { errors, warnings } = checkProject(ROOT, files);

warnings.forEach(message => console.warn(`WARNING ${message}`));
errors.forEach(message => console.error(`ERROR ${message}`));
console.log(
  errors.length > 0
    ? `Governance: ${errors.length} problem(s).`
    : "Governance: all good."
);
process.exitCode = errors.length > 0 ? 1 : 0;
