// @vitest-environment node
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { checkProject } from "./project.mjs";

const PROJECT = resolve(import.meta.dirname, "../..");
const HEAVY = new Set([".git", ".next", ".yarn", "coverage", "node_modules"]);
const RULE = ".agents/rules/00_general_rules.md";
const MEMORY = ".agents/memory/session_recovery.md";

let root = "";

// A copy of the project, so that each test can break one thing in it.
beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), "governance-"));
  for (const name of readdirSync(PROJECT)) {
    if (HEAVY.has(name) || name === ".env") continue;
    cpSync(join(PROJECT, name), join(root, name), { recursive: true });
  }
});

afterAll(() => {
  rmSync(root, { recursive: true });
});

/** Errors found after the change, which is undone at the end. */
const errorsAfter = (path, change) => {
  const original = readFileSync(join(root, path), "utf8");
  const changed = change(original);
  expect(changed).not.toBe(original);
  writeFileSync(join(root, path), changed);
  const { errors } = checkProject(root, []);
  writeFileSync(join(root, path), original);
  return errors;
};

const errorsInFile = (path, content) => {
  mkdirSync(join(root, path, ".."), { recursive: true });
  writeFileSync(join(root, path), content);
  const result = checkProject(root, [path]);
  rmSync(join(root, path));
  return result;
};

it("accepts the project as it is", () => {
  expect(checkProject(root, [])).toMatchObject({ errors: [], warnings: [] });
});

describe("rules", () => {
  it.each([
    ["missing frontmatter", text => text.replace("---\n", "")],
    ["invalid frontmatter keys", text => text.replace("title:", "name:")],
    ["id does not match", text => text.replace('id: "00"', 'id: "99"')],
    [
      "description is too long",
      text =>
        text.replace(/^description: .*$/m, `description: "${"a".repeat(201)}"`),
    ],
    [
      "trigger must be",
      text => text.replace("trigger: always_on", "trigger: auto"),
    ],
    ["globs must be", text => text.replace(/^globs: .*$/m, "globs: **/*")],
    [
      "always_on requires globs",
      text => text.replace(/^globs: .*$/m, 'globs: "src/**"'),
    ],
    ["more than 24,000 bytes", text => text + "a".repeat(24_000)],
    ["invalid H1", text => text.replace("# 00. ", "# ")],
    ["required sections", text => text.replace("## 2. Scope", "## Scope")],
    ["missing Good and Bad", text => text.replaceAll("✅ Good", "Good")],
    ["checklist has fewer than 3", text => text.replaceAll("- [ ] ", "- ")],
    [
      "checklist has fewer than 3",
      text => text.replace("## 5. Auditor Checklist", "## 5. Checklist"),
    ],
    ["broken link to ./gone.md", text => `${text}\n[gone](./gone.md)\n`],
  ])("reports: %s", (message, change) => {
    expect(errorsAfter(RULE, change)).toContainEqual(
      expect.stringContaining(`${RULE}: ${message}`)
    );
  });

  it("requires a description", () => {
    const errors = errorsAfter(RULE, text =>
      text.replace(/^description: .*\n/m, "")
    );

    expect(errors).toEqual([`${RULE}: invalid frontmatter keys`]);
  });

  it("does not check the links of the examples", () => {
    const errors = errorsAfter(
      RULE,
      text => `${text}\n\`\`\`\`md\n\`\`\`\n[gone](./gone.md)\n\`\`\`\`\n`
    );

    expect(errors).toEqual([]);
  });

  it.each(["00_General.md", "50_general_rules.md"])(
    "reports the file name %s",
    name => {
      const path = join(root, RULE);
      renameSync(path, join(root, ".agents/rules", name));
      const { errors } = checkProject(root, []);
      renameSync(join(root, ".agents/rules", name), path);

      expect(errors).toContainEqual(
        expect.stringContaining("invalid name or numbering")
      );
    }
  );
});

describe("other documents", () => {
  it("limits the size of the memory", () => {
    expect(errorsAfter(MEMORY, text => text + "\n".repeat(200))).toEqual([
      `${MEMORY}: more than 200 lines`,
    ]);
  });

  it("reports a key that is missing in a catalog", () => {
    const errors = errorsAfter("messages/es-ES.json", text => {
      const { landing, ...others } = JSON.parse(text);
      const { title, ...rest } = landing;
      expect(title).toBeTypeOf("string");
      return JSON.stringify({ ...others, landing: rest });
    });

    expect(errors).toEqual([
      "messages/es-ES.json: missing key landing > title",
    ]);
  });

  it("reports changed and missing files of Spec-Kit", () => {
    const manifests = join(root, ".specify/integrations");
    const [name] = readdirSync(manifests);
    const { files } = JSON.parse(readFileSync(join(manifests, name), "utf8"));
    const [path] = Object.keys(files);

    expect(errorsAfter(path, text => `${text}\n`)).toContain(
      `${path}: Spec-Kit hash changed`
    );

    renameSync(join(root, path), join(root, `${path}.moved`));
    const { errors } = checkProject(root, []);
    renameSync(join(root, `${path}.moved`), join(root, path));
    expect(errors).toContain(`${path}: missing Spec-Kit file`);
  });
});

// The texts are built in parts, so that this file passes the same search.
describe("content of the files", () => {
  it.each([".env", ".env.local", "keys/server.pem", ".agents/private/a.md"])(
    "refuses %s",
    path => {
      expect(errorsInFile(path, "text").errors).toEqual([
        `${path}: sensitive file`,
      ]);
    }
  );

  it("finds private keys and IP addresses, with the line", () => {
    const key = ["-----BEGIN RSA", "PRIVATE KEY-----"].join(" ");
    const ip = [203, 0, 113, 7].join(".");

    expect(errorsInFile("notes.txt", `first\n${key}\n${ip}\n`).errors).toEqual([
      "notes.txt:2: private key",
      "notes.txt:3: IP address",
    ]);
  });

  it("accepts local addresses, versions, and the example of .env", () => {
    const version = [1, 2, 3, 400].join(".");

    expect(errorsInFile("notes.txt", `127.0.0.1 ${version}`).errors).toEqual(
      []
    );
    expect(checkProject(root, [".env.example", "gone.txt"]).errors).toEqual([]);
  });

  it("asks for a person to check the media", () => {
    expect(errorsInFile("image.png", "\0")).toMatchObject({
      errors: [],
      warnings: ["1 binary file(s): check the media by hand"],
    });
  });
});
