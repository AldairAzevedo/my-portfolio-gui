// Governance checker: node scripts/governance/check.mjs [files...]
// With files, it also looks for secrets and IP addresses inside them.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const RULES_DIR = ".agents/rules";
const MEMORY = ".agents/memory/session_recovery.md";
const MANIFESTS = ".specify/integrations";
const CATALOGS = ["pt-BR", "en-US", "es-ES"];
const RULE_KEYS = "id,title,description,trigger,globs,applies_to".split(",");
const RULE_SECTIONS = [
  "1. Purpose",
  "2. Scope",
  "3. Normative Guidelines",
  "4. Positive Examples (Good) vs Anti-patterns (Bad)",
  "5. Auditor Checklist",
];
const AI_DOCS = [
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  ".agents/plans/COMMANDS.md",
  "docs/agent/spec_kit_guide.md",
  "docs/architecture/core_concepts.md",
  "docs/design/brand_identity.md",
  "README.md",
];
const SENSITIVE_PATH =
  /(^|\/)(\.env(?!\.example$)[^/]*|[^/]+\.(pem|key|p12|pfx))$|^\.agents\/private\//;
const PRIVATE_KEY = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const IPV4 = /(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])/g;
const ALLOWED_IPS = new Set(["127.0.0.1", "0.0.0.0"]);

const errors = [];
const warnings = [];

const read = path => readFileSync(join(ROOT, path), "utf8");
/** Without the code blocks, whose examples are not checked. */
const withoutCode = text => {
  let fence = null;
  const isText = line => {
    const mark = /^`{3,}/.exec(line)?.[0];
    if (fence !== null) {
      if (line.trimEnd() === fence) fence = null;
      return false;
    }
    fence = mark ?? null;
    return fence === null;
  };
  return text.split("\n").filter(isText).join("\n");
};

const checkLinks = path => {
  for (const [, target] of withoutCode(read(path)).matchAll(
    /\]\(([^()#\s]+)/g
  )) {
    const isLocal = !/^[a-z]+:/.test(target);
    if (isLocal && !existsSync(join(ROOT, dirname(path), target))) {
      errors.push(`${path}: broken link to ${target}`);
    }
  }
};

const checkRule = (file, index) => {
  const path = `${RULES_DIR}/${file}`;
  const fail = message => errors.push(`${path}: ${message}`);
  const text = read(path).replaceAll("\r\n", "\n");
  const number = String(index).padStart(2, "0");

  if (!/^\d{2}_[a-z0-9_]+\.md$/.test(file) || !file.startsWith(number)) {
    fail(`invalid name or numbering, expected ${number}_<slug>.md`);
  }
  const front = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1];
  if (!front) {
    fail("missing frontmatter");
    return;
  }
  const keys = [...front.matchAll(/^([a-z_]+):/gm)].map(match => match[1]);
  if (keys.join() !== RULE_KEYS.join()) fail("invalid frontmatter keys");

  const field = name => front.match(new RegExp(`^${name}: "(.*)"$`, "m"))?.[1];
  if (field("id") !== number) fail("id does not match the file name");
  if ((field("description") ?? "").length > 200)
    fail("description is too long");
  // Antigravity silently drops rules with an invalid trigger and truncates long ones.
  const trigger = front.match(/^trigger: (always_on|glob)$/m)?.[1];
  if (!trigger) fail("trigger must be always_on or glob");
  if (!field("globs")) fail("globs must be a quoted string");
  if (trigger === "always_on" && field("globs") !== "**/*") {
    fail('always_on requires globs equal to "**/*"');
  }
  if (Buffer.byteLength(text) > 24_000) fail("more than 24,000 bytes");

  const body = withoutCode(text);
  const titles = [...body.matchAll(/^# (.+)$/gm)].map(match => match[1]);
  if (titles.join() !== `${number}. ${field("title")}`) fail("invalid H1");
  const sections = [...body.matchAll(/^## (.+)$/gm)].map(match => match[1]);
  if (sections.slice(0, 5).join() !== RULE_SECTIONS.join()) {
    fail("required sections missing or out of order");
  }
  if (!text.includes("✅ Good") || !text.includes("🚫 Bad")) {
    fail("missing Good and Bad examples");
  }
  const checklist = body.split("## 5. Auditor Checklist")[1] ?? "";
  if ((checklist.match(/^- \[ \] /gm) ?? []).length < 3) {
    fail("checklist has fewer than 3 items");
  }
  checkLinks(path);
};

const checkManifests = () => {
  for (const name of readdirSync(join(ROOT, MANIFESTS))) {
    if (!name.endsWith(".manifest.json")) continue;
    const { files } = JSON.parse(read(`${MANIFESTS}/${name}`));
    for (const [path, expected] of Object.entries(files)) {
      if (path.startsWith(".specify/memory/")) continue;
      if (!existsSync(join(ROOT, path))) {
        errors.push(`${path}: missing Spec-Kit file`);
        continue;
      }
      const hash = createHash("sha256")
        .update(readFileSync(join(ROOT, path)))
        .digest("hex");
      if (hash !== expected) errors.push(`${path}: Spec-Kit hash changed`);
    }
  }
};

const flatten = (value, prefix = "") =>
  Object.entries(value).flatMap(([key, item]) =>
    item && typeof item === "object"
      ? flatten(item, `${prefix}${key} > `)
      : [`${prefix}${key}`]
  );

const checkCatalogs = () => {
  const keys = CATALOGS.map(
    locale => new Set(flatten(JSON.parse(read(`messages/${locale}.json`))))
  );
  const all = new Set(keys.flatMap(set => [...set]));
  CATALOGS.forEach((locale, index) => {
    for (const key of all) {
      if (!keys[index].has(key)) {
        errors.push(`messages/${locale}.json: missing key ${key}`);
      }
    }
  });
};

const findProblem = line => {
  if (PRIVATE_KEY.test(line)) return "private key";
  const ips = (line.match(IPV4) ?? []).filter(
    ip => !ALLOWED_IPS.has(ip) && ip.split(".").every(part => part <= 255)
  );
  return ips.length > 0 ? "IP address" : null;
};

const checkContent = paths => {
  let media = 0;
  for (const path of paths) {
    if (SENSITIVE_PATH.test(path)) errors.push(`${path}: sensitive file`);
    const buffer = readFileSync(join(ROOT, path));
    if (buffer.includes(0)) {
      media += 1;
      continue;
    }
    buffer
      .toString("utf8")
      .split("\n")
      .forEach((line, index) => {
        const problem = findProblem(line);
        if (problem) errors.push(`${path}:${index + 1}: ${problem}`);
      });
  }
  if (media > 0) {
    warnings.push(`${media} binary file(s): check the media by hand`);
  }
};

readdirSync(join(ROOT, RULES_DIR)).sort().forEach(checkRule);
checkManifests();
checkCatalogs();
AI_DOCS.forEach(checkLinks);
if (read(MEMORY).split("\n").length > 201) {
  errors.push(`${MEMORY}: more than 200 lines`);
}

// lint-staged sends absolute paths, and Git sends relative ones.
checkContent(
  process.argv
    .slice(2)
    .map(path => relative(ROOT, resolve(path)).replaceAll("\\", "/"))
    .filter(path => existsSync(join(ROOT, path)))
);

warnings.forEach(message => console.warn(`WARNING ${message}`));
errors.forEach(message => console.error(`ERROR ${message}`));
console.log(
  errors.length > 0
    ? `Governance: ${errors.length} problem(s).`
    : "Governance: all good."
);
process.exitCode = errors.length > 0 ? 1 : 0;
