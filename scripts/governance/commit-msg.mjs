// Validates the commit message (Rule 08). The names of the staged files arrive
// separated by NUL: git diff --cached --name-only -z | node commit-msg.mjs <file>
import { readFileSync } from "node:fs";

import { checkMessage } from "./message.mjs";

const message = readFileSync(process.argv[2], "utf8");
const staged = readFileSync(0, "utf8").split("\0");
const errors = checkMessage(message, staged);

errors.forEach(error => console.error(`ERROR commit: ${error}`));
process.exitCode = errors.length > 0 ? 1 : 0;
