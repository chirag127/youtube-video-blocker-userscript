async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.setContent(`<button id="origin">Original focus</button>
    <ytd-video-renderer id="reordered"><a href="/watch?feature=share&v=abcdefghijk">video</a></ytd-video-renderer>
    <ytd-reel-item-renderer id="shorts"><a href="/shorts/abcdefghijk">video</a></ytd-reel-item-renderer>
    <ytd-video-renderer id="ordinary"><a href="/watch?v=abcdefghijk">video</a></ytd-video-renderer>
    <ytd-video-renderer id="text"><a id="video-title">ordinary</a></ytd-video-renderer>
    <ytd-video-renderer id="noise"><a href="https://example.invalid/watch?v=abcdefghijk">external</a><a href="/other/watch?v=abcdefghijk">wrong path</a><a href="/watch?feature=share&v=lmnopqrstuv">video</a></ytd-video-renderer>`);
  await page.evaluate(() => {
    let stored = JSON.stringify({ videoIds: ['abcdefghijk'], keywords: ['blocked'], channels: [] });
    window.GM_getValue = () => stored;
    window.GM_setValue = (_key, value) => { stored = value; };
    window.GM_registerMenuCommand = (_label, callback) => { window.openSettings = callback; };
  });
  await page.addScriptTag({ path: 'youtube-video-blocker.user.js' });
  await page.waitForFunction(() => ['reordered', 'shorts', 'ordinary'].every(id => document.getElementById(id).getAttribute('data-ytvb-hidden') === 'video'));
  if (!(await page.locator('#noise').isVisible())) throw new Error('unrelated link blocked card');
  await page.evaluate(() => { document.querySelector('#video-title').firstChild.data = 'blocked title'; });
  await page.waitForFunction(() => document.getElementById('text').getAttribute('data-ytvb-hidden') === 'keyword');
  await page.evaluate(() => { document.querySelector('#video-title').firstChild.data = 'ordinary again'; });
  await page.waitForFunction(() => !document.getElementById('text').hasAttribute('data-ytvb-hidden'));
  if (await page.locator('#ytvb-panel-host').count()) throw new Error('unsolicited panel');
  await page.locator('#origin').focus();
  await page.evaluate(() => window.openSettings());
  await page.locator('#ytvb-keywords').fill('blocked\nnew rule');
  await page.locator('#ytvb-save').click();
  if (!(await page.locator('#ytvb-status').textContent()).startsWith('Saved.')) throw new Error('save failed');
  const overflow = await page.locator('#ytvb-panel-host').evaluate(host => host.shadowRoot.querySelector('main').scrollWidth > host.clientWidth);
  if (overflow) throw new Error('mobile panel horizontally overflows');
  await page.locator('#ytvb-close').click();
  if (!(await page.locator('#origin').evaluate(el => el === document.activeElement))) throw new Error('focus not restored');
  return { reordered: 'hidden', ordinary: 'hidden', shorts: 'hidden', unrelated: 'visible', textMutation: 'hide/unhide', mobileSettings: 'save/close/focus restored' };
}
