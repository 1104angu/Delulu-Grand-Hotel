// Translation files use the same group.key paths. A translated value can be
// a string or {text, note}, so translators can keep the contextual notes.
export const languages = ['zh-TW', 'en', 'ja', 'ko'];
const storageKey = 'delulu.language';
const browser = typeof document !== 'undefined';
const cache = new Map();
const listeners = new Set();
export let language = 'zh-TW';
let current, base, revision = 0;

async function read(code) {
  const url = new URL('./' + code + '.json', import.meta.url);
  if (url.protocol === 'file:' && !browser)
    return JSON.parse(await (await import('node:fs/promises')).readFile(url, 'utf8'));
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw Error(code + ' ' + response.status);
  return response.json();
}

function lookup(dict, key) {
  const [group, id] = key.split('.');
  const entry = dict?.[group]?.[id];
  return typeof entry === 'string' ? entry : entry?.text;
}

const token = /\{([a-zA-Z][a-zA-Z0-9]*)\}/g;
function slots(s) { return (s.match(token) || []).sort().join('|'); }
function catalog(data) {
  const out = new Map();
  for (const [section, rows] of Object.entries(base)) {
    for (const id of Object.keys(rows)) {
      const key = section + '.' + id, fallback = lookup(base,key), candidate = lookup(data,key);
      const valid = typeof candidate === 'string' && candidate.trim() && slots(candidate) === slots(fallback);
      out.set(key, valid ? candidate : fallback);
    }
  }
  return out;
}

export function t(key, args) {
  const value = current.get(key) ?? key;
  return args ? value.replace(token, (original,k) => Object.hasOwn(args,k) ? String(args[k]) : original) : value;
}
export function escapeText(value) {
  return String(value).replace(/[&<>"']/g, ch => '&#' + ch.charCodeAt(0) + ';');
}
export function html(key, args) { return escapeText(t(key,args)); }
export function onLanguage(fn) { listeners.add(fn); return () => listeners.delete(fn); }

// Keep existing references to captions, achievement tuples and other arrays.
export function localized(row, keys) {
  for (const [index,key] of Object.entries(keys))
    Object.defineProperty(row,index,{enumerable:true,configurable:true,get:()=>t(key)});
  return row;
}

const labels = [];
function captureLabels() {
  const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (/\[\[\w+\.\w+\]\]/.test(node.data)) labels.push([node,null,node.data]);
  }
  for (const el of document.querySelectorAll('*')) {
    for (const attr of el.attributes) {
      if (attr.value.includes('[[')) labels.push([el,attr.name,attr.value]);
    }
  }
}
function bindPage() {
  captureLabels();
  // Crawlers without JavaScript still get the original zh-TW share tags.
  for (const el of document.querySelectorAll('meta[data-lang-key]'))
    labels.push([el,'content','[['+el.dataset.langKey+']]']);
  for (const menu of document.querySelectorAll('[data-language]'))
    menu.addEventListener('change', () => selectLanguage(menu.value,true));
}
function paint() {
  document.documentElement.lang = language;
  document.documentElement.classList.remove('loading-text');
  for (const [el,attr,pattern] of labels) {
    if (!el.isConnected) continue;
    const value = pattern.replace(/\[\[(\w+\.\w+)\]\]/g, (_,key)=>t(key));
    if (attr) el.setAttribute(attr,value);
    else el.data = value;
  }
  for(const label of document.querySelectorAll('[data-count]')) {
    const count=label.querySelector('strong');
    const [before,after]=t(label.dataset.count).split('{count}');
    label.replaceChildren(before,count,after||'');
  }
  document.querySelector('meta[property="og:locale"]').content =
    {'zh-TW':'zh_TW',en:'en_US',ja:'ja_JP',ko:'ko_KR'}[language];
  for (const menu of document.querySelectorAll('[data-language]')) menu.value = language;
  document.documentElement.style.setProperty('--hotel-map',JSON.stringify(t('map.heading')));
  document.querySelectorAll('.ang-caption').forEach(el=>el.lang=language);
}

// Change language in place, including while paused. No reload, timer reset,
// storage reset, or rewriting of player names, messages or saved records.
export async function selectLanguage(code, menu=false) {
  if (!languages.includes(code)) return;
  const request = ++revision;
  if (!cache.has(code)) {
    try { cache.set(code, catalog(await read(code))); }
    catch { /* An absent optional translation falls back to the base. */ }
  }
  if (request !== revision) return;
  const previous=current;
  current = cache.get(code) || cache.get('zh-TW');
  language = code;
  if (browser) {
    try { localStorage.setItem(storageKey,code); } catch {}
    if (menu) {
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang',code);
        try { history.replaceState(history.state,'',url); } catch {}
      }
    }
    paint();
  }
  for (const fn of listeners) fn(previous);
}
base = await read('zh-TW');
current = catalog(base);
cache.set('zh-TW',current);
if (browser) {
  bindPage();
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const param = new URLSearchParams(location.search).get('lang');
  await selectLanguage([param,saved].find(c=>languages.includes(c)) || 'zh-TW');
}

let building = browser;
export function ui(key) {
  return building ? '[['+key+']]' : t(key);
}
export function uiHTML(key) {
  return building ? ui(key) : html(key);
}
export function finishUI() {
  building = false;
  captureLabels();
  paint();
}
