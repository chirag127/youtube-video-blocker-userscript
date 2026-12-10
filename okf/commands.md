---
type: Reference
description: Commands to check the userscript, with example healthy output.
tags: [commands, checks]
generated: {by: claude-code, at: 2026-12-10}
---

# Commands

This repo has no `package.json`, build step or CI. The script is checked here
and tested in the `chirag127/userscripts` collection.

## Syntax check

Run in this repo:

```sh
node --check youtube-video-blocker.user.js && echo OK
```

Healthy output: `OK`.

## Tests

Run from the chirag127/userscripts collection root (Node test runner with jsdom):

```sh
node --test tests/youtube-video-blocker.test.mjs
```

Healthy output (tail, observed 2026-12-10):

```text
ℹ tests 16
ℹ pass 16
ℹ fail 0
```

## Collection checks

From the collection root: `pnpm run validate`, `pnpm test`, `pnpm run build`
and `pnpm run lint`.
