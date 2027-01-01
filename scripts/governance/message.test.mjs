// @vitest-environment node
import { describe, expect, it } from "vitest";

import { checkMessage } from "./message.mjs";

describe("checkMessage", () => {
  it.each([
    "feat(auth): add the sign-in page",
    "fix!: correct the address\n\nBecause it was wrong.",
    "Merge branch 'main' of the repository.",
    "docs: update the guide\n\nCo-Authored-By: Alex Rivera <visitor@example.com>",
    "ci: run the tests\n# A comment of Git, with the name of Claude.",
  ])("accepts %j", message => {
    expect(checkMessage(message, [])).toEqual([]);
  });

  it.each([
    ["Updated some stuff.", "without a final period"],
    [`feat: ${"a".repeat(100)}`, "more than 100 characters"],
    ["feat: add a page\nwithout a blank line", "missing blank line"],
  ])("refuses %j", (message, problem) => {
    expect(checkMessage(message, [])).toEqual([
      expect.stringContaining(problem),
    ]);
  });

  it.each([
    "Co-Authored-By: Claude <noreply@example.com>",
    "co-authored-by: gemini-cli <noreply@example.com>",
    "Claude-Session: https://example.com",
    "Generated with Claude Code",
    "🤖",
  ])("refuses the signature %j", signature => {
    expect(checkMessage(`feat: add a page\n\n${signature}`, [])).toEqual([
      "remove the signature of the AI",
    ]);
  });

  it("requires the tag in a governance change", () => {
    const staged = ["src/proxy.ts", ".agents/rules/08_commit_rules.md"];

    expect(checkMessage("docs: update a rule", staged)).toHaveLength(1);
    expect(checkMessage("docs: update a rule\n\n#EVOLUTION", staged)).toEqual(
      []
    );
  });
});
