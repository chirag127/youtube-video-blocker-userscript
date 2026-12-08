---
type: Reference
description: Design decisions evident in the code and README.
tags: [decisions]
generated: {by: claude-code, at: 2026-12-08}
---

# Decisions

- No floating launcher: settings open only from the userscript manager menu.
- Closing settings restores focus and scroll.
- Channel names match exactly (case-insensitive); keywords support `/regex/flags`.
- Styling mirrors the Clear Paper design tokens because YouTube pages cannot link its stylesheet.
