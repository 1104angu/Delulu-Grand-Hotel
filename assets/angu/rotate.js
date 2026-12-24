// Portrait notice: helps guests who arrive inside an app's own browser,
// where the page often cannot turn sideways, move to a real browser.
const box = document.getElementById('rotate');
const ua = navigator.userAgent;
const android = /Android/i.test(ua);
const apple = /iPhone|iPad|iPod/i.test(ua);
const line = /\bLine\//i.test(ua);
const inApp = line || /Barcelona|Threads|Instagram|FBAN|FBAV|FB_IAB|MicroMessenger|Twitter|TikTok|musical_ly|BytedanceWebview|Snapchat|Discord/i.test(ua)
  || /(^|\/\/|\.)caveduck\./i.test(document.referrer) || document.referrer.startsWith('android-app://') || window.top !== window
  || (android && /; wv\)/.test(ua)) || (apple && !/Safari\//.test(ua));

function address() {
  const url = new URL(location.href);
  url.searchParams.set('lang', document.documentElement.lang);
  url.searchParams.delete('openExternalBrowser');
  return url;
}
function open() {
  // Some apps ignore the request. Leave the guest with the address instead.
  setTimeout(() => { if (document.visibilityState === 'visible' && document.hasFocus()) copy(true); }, 1600);
  const url = address();
  if (line) {
    url.searchParams.set('openExternalBrowser', '1');
    location.href = url.href;
  } else if (android) {
    location.href = 'intent://' + url.href.replace(/^https?:\/\//, '').replace(/#.*$/, '')
      + '#Intent;scheme=' + url.protocol.slice(0, -1) + ';action=android.intent.action.VIEW;package=com.android.chrome;end';
  } else if (apple) location.href = 'x-safari-' + url.href;
  else window.open(url.href, '_blank', 'noopener');
}
async function copy(quiet) {
  const text = address().href;
  let done = false;
  try { await navigator.clipboard.writeText(text); done = true; } catch {}
  if (!done) {
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
    box.append(field);
    field.select();
    field.setSelectionRange(0, text.length);
    try { done = document.execCommand('copy'); } catch {}
    field.remove();
  }
  if (!done) {
    if (quiet !== true) window.prompt('', text);
    return;
  }
  const [idle, copied] = box.querySelectorAll('#rotate-copy b');
  idle.hidden = true;
  copied.hidden = false;
  setTimeout(() => { idle.hidden = false; copied.hidden = true; }, 4000);
}
// Chrome on Android may turn the page itself, even with rotation locked.
async function turn() {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
    await screen.orientation.lock('landscape');
  } catch {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.getElementById('rotate-lock').hidden = true;
  }
}
function stayed() {
  try { return Object.keys(localStorage).some(k => k.startsWith('delulu.register.') && !k.endsWith('.fused')); } catch { return false; }
}

if (box) {
  box.classList.toggle('in-app', inApp);
  box.querySelector('.rotate-save').hidden = !stayed();
  document.getElementById('rotate-lock').hidden = !(android && document.fullscreenEnabled && screen.orientation?.lock);
  document.getElementById('rotate-open').onclick = open;
  document.getElementById('rotate-copy').onclick = copy;
  document.getElementById('rotate-lock').onclick = turn;
}
