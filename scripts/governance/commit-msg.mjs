// Validates the commit message (Rule 08). The standard input has the message and
// the names of the staged files, separated by NUL, as in .husky/commit-msg.
import { readFileSync } from "node:fs";

import { checkMessage } from "./message.mjs";

const [message, ...staged] = readFileSync(0, "utf8").split("\0");
const errors = checkMessage(message, staged);

errors.forEach(error => console.error(`ERROR commit: ${error}`));
process.exitCode = errors.length > 0 ? 1 : 0;
