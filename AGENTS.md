# YouTube video blocker userscript

A single-file userscript that hides YouTube videos by channel (name, @handle,
channel ID or URL), title keyword or `/regex/flags`, and video ID or URL. It
runs on `www.youtube.com` and `m.youtube.com` in ScriptCat, Tampermonkey or
Violentmonkey. License: MIT.

This repo is a child of the `chirag127/userscripts` collection
(`scripts/youtube-video-blocker/` there). The tests and the catalog build
live in the collection, not here.

## Layout

- `youtube-video-blocker.user.js`: the whole userscript (metadata block plus one IIFE).
- `okf/`: knowledge bundle. Start at `okf/index.md`.
- `README.md`, `LICENSE`.

There is no `package.json`, build step or CI in this repo.

## Commands

Syntax check, run in this repo:

```sh
node --check youtube-video-blocker.user.js && echo OK
```

Healthy output:

```text
OK
```

Tests, run from the collection root (`chirag127/userscripts`):

```sh
node --test tests/youtube-video-blocker.test.mjs
```

Healthy output (tail):

```text
ℹ tests 16
ℹ pass 16
ℹ fail 0
```

The collection also has `pnpm run validate` (metadata), `pnpm test`,
`pnpm run build` (catalog) and `pnpm run lint`.

## Constraints

- No floating launchers or unsolicited panels on YouTube pages. Settings open
  only from the userscript manager menu (`Video blocker: open settings`).
- The settings view is full-page. Close or Escape must restore the page,
  focus and scroll.
- Keep every feature free. No paid service or API key.
- Bump `@version` when behavior changes. `@updateURL` and `@downloadURL`
  point at the raw file on `main`.
- Commit and push here first, then update the gitlink in the collection.
- Public repo: no private paths, work emails or internal hosts in commits.

## Knowledge

Read `okf/index.md` for architecture, commands and design decisions.
