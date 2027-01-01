// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { checkProject } from "./project.mjs";

const files = vi.hoisted(() => ({ message: "", staged: "" }));

vi.mock("./project.mjs", () => ({ checkProject: vi.fn() }));
vi.mock("node:fs", () => ({
  // 0 is the standard input, which has the staged files.
  readFileSync: path => (path === 0 ? files.staged : files.message),
}));

const { argv } = process;

beforeEach(() => {
  vi.resetModules();
  for (const method of ["error", "log", "warn"]) {
    vi.spyOn(console, method).mockImplementation(() => undefined);
  }
});

afterEach(() => {
  process.argv = argv;
  process.exitCode = undefined;
});

const scripts = {
  check: () => import("./check.mjs"),
  "commit-msg": () => import("./commit-msg.mjs"),
};

const run = async (script, ...options) => {
  process.argv = ["node", script, ...options];
  await scripts[script]();
  return process.exitCode;
};

it("check passes the files with paths of the project", async () => {
  vi.mocked(checkProject).mockReturnValue({ errors: [], warnings: ["media"] });

  await expect(run("check", "src/proxy.ts")).resolves.toBe(0);

  expect(checkProject).toHaveBeenCalledWith(process.cwd(), ["src/proxy.ts"]);
  expect(console.warn).toHaveBeenCalledWith("WARNING media");
  expect(console.log).toHaveBeenCalledWith("Governance: all good.");
});

it("check fails when there is a problem", async () => {
  vi.mocked(checkProject).mockReturnValue({ errors: ["broken"], warnings: [] });

  await expect(run("check")).resolves.toBe(1);

  expect(console.error).toHaveBeenCalledWith("ERROR broken");
  expect(console.log).toHaveBeenCalledWith("Governance: 1 problem(s).");
});

it("commit-msg accepts a valid message", async () => {
  Object.assign(files, { message: "feat: add a page", staged: "src/a.ts\0" });

  await expect(run("commit-msg", "message")).resolves.toBe(0);
});

it("commit-msg refuses a governance change without the tag", async () => {
  Object.assign(files, {
    message: "docs: a rule",
    staged: "a.ts\0AGENTS.md\0",
  });

  await expect(run("commit-msg", "message")).resolves.toBe(1);

  expect(console.error).toHaveBeenCalledWith(
    expect.stringContaining("#EVOLUTION")
  );
});
