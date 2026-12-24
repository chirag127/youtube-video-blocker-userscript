> Maintained in [chirag127/youtube-video-blocker-userscript](https://github.com/chirag127/youtube-video-blocker-userscript). [Install](https://raw.githubusercontent.com/chirag127/youtube-video-blocker-userscript/main/youtube-video-blocker.user.js) · [Catalog](https://chirag127.github.io/userscripts/)

# YouTube — Video blocker

[Install](https://raw.githubusercontent.com/chirag127/youtube-video-blocker-userscript/main/youtube-video-blocker.user.js) in ScriptCat, Tampermonkey, or Violentmonkey.

Hides YouTube videos that match your block lists: channel (name, @handle, channel ID or channel URL), title keyword or `/regex/`, and video ID or video URL. It covers Home, Search, Subscriptions, the watch sidebar, Shorts shelves and the mobile site. Each card gets a **Block channel** button. Hidden cards reappear when you remove the matching rule.

## Install

Install a userscript manager (ScriptCat, Tampermonkey, or Violentmonkey), then open the Install link above. The manager updates from the same raw URL (`@updateURL`).

## Run

The script runs on `www.youtube.com` and `m.youtube.com` at `document-start`. Open the lists from the userscript manager menu: **Video blocker: open settings**. The settings view is full-page; Close or Escape restores the page and focus. Lists are saved with `GM_setValue` (falling back to `localStorage`) and can be imported and exported as JSON.

## Test

The automated tests live in the [userscripts collection](https://github.com/chirag127/userscripts) at `tests/youtube-video-blocker.test.mjs` (Node test runner with jsdom). Check syntax here with:

```sh
node --check youtube-video-blocker.user.js
node --test tests/regressions.test.mjs
```

The leaf regression tests use the collection's installed jsdom dependency. For a local synthetic browser check, run the installed Playwright CLI from this directory with a separate in-memory session, then `playwright-cli -s=<session> run-code --filename=tests/browser-check.js`. Do not run it in a real YouTube session or an installed userscript profile.

## Configuration

All settings are in the settings view: one entry per line, `#` starts a comment.

## Project layout

- `youtube-video-blocker.user.js`: the whole userscript.
- `okf/`: knowledge bundle.
- `LICENSE`: MIT.
