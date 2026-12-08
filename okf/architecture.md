---
type: Architecture
description: Structure and runtime flow of youtube-video-blocker.user.js.
tags: [userscript, youtube, dom]
generated: {by: claude-code, at: 2026-12-08}
---

# Architecture

- One IIFE. Lists (`channels`, `keywords`, `videoIds`) are stored under `ytvb-lists` via GM storage, with a `localStorage` fallback.
- `scanNow(doc)` walks video cards (`CARD_SELECTOR`), skips nested renderers, and calls `extractInfo(card)` for video ID, title and channel.
- Channel links are tried in priority order (`CHANNEL_LINK_SELECTORS`) and the first link with text wins. The avatar link comes first in DOM order but has no text, so a plain `querySelector` would return an empty name.
- A per-card signature skips unchanged cards; recycled renderers are re-evaluated when their video changes.
- Matches get `data-ytvb-hidden`. A MutationObserver and `yt-navigate-finish` / `yt-page-data-updated` trigger rescans.
- The settings view is a shadow-DOM full-page panel opened only from the manager menu.
