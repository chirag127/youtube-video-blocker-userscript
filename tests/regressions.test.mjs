import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const source = readFileSync(new URL('../youtube-video-blocker.user.js', import.meta.url), 'utf8');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
function boot(t, html, lists) {
  const dom = new JSDOM(html, { url: 'https://www.youtube.com/', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  dom.window.GM_getValue = () => JSON.stringify(lists);
  dom.window.GM_setValue = () => {};
  dom.window.eval(source);
  return dom.window.document;
}

test('video ID rules cover reordered watch links without selecting unrelated card links', async t => {
  const doc = boot(t, `
    <ytd-video-renderer id="reordered"><a href="/watch?feature=share&amp;v=abcdefghijk">video</a></ytd-video-renderer>
    <ytd-video-renderer id="ordinary"><a href="/watch?v=abcdefghijk">video</a></ytd-video-renderer>
    <ytd-reel-item-renderer id="shorts"><a href="/shorts/abcdefghijk">video</a></ytd-reel-item-renderer>
    <ytd-video-renderer id="noise"><a href="https://example.invalid/watch?v=abcdefghijk">external</a><a href="/other/watch?v=abcdefghijk">other path</a><a href="/watch?feature=share">no ID</a><a href="/watch?feature=share&amp;v=lmnopqrstuv">video</a></ytd-video-renderer>
  `, { videoIds: ['abcdefghijk'], keywords: [], channels: [] });
  await pause(280);
  for (const id of ['reordered', 'ordinary', 'shorts']) assert.equal(doc.getElementById(id).getAttribute('data-ytvb-hidden'), 'video', id);
  assert.equal(doc.getElementById('noise').hasAttribute('data-ytvb-hidden'), false);
});

test('existing title text-node changes hide and unhide without manual rescans', async t => {
  const doc = boot(t, '<ytd-video-renderer><a href="/watch?v=abcdefghijk"></a><a id="video-title">ordinary</a></ytd-video-renderer>', { videoIds: [], keywords: ['blocked'], channels: [] });
  await pause(280);
  const card = doc.querySelector('ytd-video-renderer');
  const text = doc.querySelector('#video-title').firstChild;
  text.data = 'blocked title';
  await pause(280);
  assert.equal(card.getAttribute('data-ytvb-hidden'), 'keyword');
  text.data = 'ordinary again';
  await pause(280);
  assert.equal(card.hasAttribute('data-ytvb-hidden'), false);
});
