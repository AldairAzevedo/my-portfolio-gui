---
id: "11"
title: "Content and Provenance Shielding"
description: "Prevents confidential, third-party, or personal content from entering the repository."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 11. Content and Provenance Shielding

## 1. Purpose

The project will be public. This rule keeps secrets, personal data, and content without a clear license out of the repository.

## 2. Scope

- **Paths:** the entire repository, including images, metadata, tests, lockfile, and commit messages.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** rights over the code, which depend on the developer's confirmation.

## 3. Normative Guidelines

### 3.1 What stays out

- Names, brands, logos, photos, and texts of companies.
- Confidential information of any person or organization.
- IPs, servers, network users, certificates, keys, and credentials.
- Data of real people in screens, tests, or examples.

### 3.2 Automatic check

`scripts/governance/check.mjs` looks for private keys, certificates, `.env` files, and IPs.

- The commit hook checks the staged files and blocks the commit when it finds something.
- The report shows file, line, and type, without repeating the content.

### 3.3 Human check

The checker does not read images nor recognize names. Every image, font, icon, and animation MUST be checked, with its source and license recorded in `docs/architecture/core_concepts.md`.

### 3.4 Before publishing

The repository only becomes public with a clean `yarn governance:all`, the images checked, the license defined, and Aldair's explicit confirmation.

### 3.5 History and upload to GitHub

Rule defined by Aldair: **nothing goes up to GitHub while there is any prohibited content in the project**, even in a private repository.

- A push sends all previous commits. For this reason, prohibited content must not enter any commit, not even to be removed later.
- The first commit only happens with a clean `yarn governance:all` and the media checked.
- Using `--no-verify` to get around the block is PROHIBITED.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** an example with fictitious data, such as "Alex Rivera" and `visitor@example.com`.
- **🚫 Bad:** a screenshot with the name of a real customer, or an image without a known license.

## 5. Auditor Checklist

- [ ] `yarn governance:all` passed.
- [ ] No commit, current or previous, contains prohibited content.
- [ ] Images and other media were checked by a person.
- [ ] Third-party code keeps its license.
- [ ] No example uses data of real people.

## 6. Cross-References

- [`00_general_rules.md`](./00_general_rules.md)
- [`06_client_security_shielding.md`](./06_client_security_shielding.md)
- [`08_commit_rules.md`](./08_commit_rules.md)
