'use strict';
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const root = document.documentElement;

/* ---------- data ---------- */
const ICONS = {
  google: `<svg viewBox="0 0 24 24" fill="none" stroke-width="3.2"><path stroke="#ea4335" d="M16.95 7.05A7 7 0 0 0 7.05 7.05"/><path stroke="#fbbc04" d="M7.05 7.05A7 7 0 0 0 7.05 16.95"/><path stroke="#34a853" d="M7.05 16.95A7 7 0 0 0 16.95 16.95"/><path stroke="#4285f4" d="M16.95 16.95A7 7 0 0 0 19 12H12"/></svg>`,
  ai: `<svg viewBox="0 0 24 24"><defs><linearGradient id="gai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4285f4"/><stop offset=".6" stop-color="#9b72f2"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><path fill="url(#gai)" d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10C7.4 11.4 11.4 7.4 12 2z"/></svg>`,
  yt: `<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="#f00"/><path fill="#fff" d="M10 9l5.2 3-5.2 3z"/></svg>`,
  ddg: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#de5833"/><circle cx="12" cy="12" r="6.6" fill="#fff"/><circle cx="10" cy="10.6" r="1.2" fill="#222"/><circle cx="14" cy="10.6" r="1.2" fill="#222"/><path fill="#fdd20a" d="M9.8 13.4h4.4L12 16.4z"/></svg>`,
  brave: `<svg viewBox="0 0 24 24"><path fill="#fb542b" d="M12 2l5 1.7 3 .6-.6 3.6.9 3.3-1.2 3.7L12 22l-7.1-7.1-1.2-3.7.9-3.3L4 4.3l3-.6z"/><path fill="#fff" d="M12 8l2.6 1.7-.7 1.7L12 12.3l-1.9-.9-.7-1.7z"/></svg>`,
  bing: `<svg viewBox="0 0 24 24"><path fill="#0c8484" d="M7 3l3.6 1.3v10.2l4.3-2.5-2.2-1L11 7.3l8 2.8v4.6L10.2 20 7 18.2z"/></svg>`,
  pplx: `<svg viewBox="0 0 24 24" fill="none" stroke="#20b8cd" stroke-width="1.7" stroke-linejoin="round"><path d="M12 2.5l7 5v9l-7 5-7-5v-9z"/><path d="M5 7.5l7 5 7-5M12 12.5v9M5 16.5l7-4 7 4"/></svg>`,
  gh: `<svg viewBox="0 0 16 16"><path fill="#24292f" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
  wiki: `<svg viewBox="0 0 24 24"><text x="12" y="17.5" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#222">W</text></svg>`,
  maps: `<svg viewBox="0 0 24 24"><path fill="#ea4335" d="M12 2a6.5 6.5 0 0 0-6.5 6.5C5.5 13.6 12 22 12 22s6.5-8.4 6.5-13.5A6.5 6.5 0 0 0 12 2z"/><circle cx="12" cy="8.6" r="2.5" fill="#fff"/></svg>`,
  gmail: `<svg viewBox="0 0 24 24"><path fill="#ea4335" d="M3 6.5v11A1.5 1.5 0 0 0 4.5 19H7v-8.8L12 14l5-3.8V19h2.5a1.5 1.5 0 0 0 1.5-1.5v-11c0-1.6-1.8-2.4-3.1-1.5L12 9.6 6.100 5C4.800 4.100 3 4.900 3 6.500z"/><path fill="#c5221f" d="M17 10.2V19h2.5a1.5 1.5 0 0 0 1.5-1.5V7.800z"/><path fill="#4285f4" d="M7 10.2V19H4.500A1.500 1.500 0 0 1 3 17.500V7.800z"/></svg>`,
  drive: `<svg viewBox="0 0 24 24"><path fill="#fbbc04" d="M8.500 3h7l6.500 11h-7z"/><path fill="#0f9d58" d="M8.500 3L2 14l3.500 6 6.500-11z"/><path fill="#4285f4" d="M5.500 20H19l3-6H8.500z"/></svg>`,
  docs: `<svg viewBox="0 0 24 24"><path fill="#4285f4" d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#a1c2fa" d="M14 2l5 5h-5z"/><path stroke="#fff" stroke-width="1.6" d="M8 12h8M8 15h8M8 18h5"/></svg>`,
  sheets: `<svg viewBox="0 0 24 24"><path fill="#0f9d58" d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#87ceac" d="M14 2l5 5h-5z"/><g fill="none" stroke="#fff" stroke-width="1.4"><rect x="8" y="11" width="8" height="7"/><path d="M8 14.500h8M12 11v7"/></g></svg>`,
  slides: `<svg viewBox="0 0 24 24"><path fill="#f4b400" d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path fill="#fce8b2" d="M14 2l5 5h-5z"/><rect x="8" y="11" width="8" height="6" rx="1" fill="none" stroke="#fff" stroke-width="1.5"/></svg>`,
  cal: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2.500" fill="#fff" stroke="#4285f4" stroke-width="1.500"/><path fill="#4285f4" d="M3 6.500A2.500 2.500 0 0 1 5.500 4h13A2.500 2.500 0 0 1 21 6.500V9H3z"/><text x="12" y="18.300" text-anchor="middle" font-size="8.500" font-weight="700" fill="#4285f4" font-family="system-ui,sans-serif">31</text></svg>`,
  photos: `<svg viewBox="0 0 24 24"><g opacity=".92"><ellipse cx="12" cy="7.500" rx="3" ry="4.500" fill="#ea4335"/><ellipse cx="12" cy="7.500" rx="3" ry="4.500" fill="#4285f4" transform="rotate(90 12 12)"/><ellipse cx="12" cy="7.500" rx="3" ry="4.500" fill="#34a853" transform="rotate(180 12 12)"/><ellipse cx="12" cy="7.500" rx="3" ry="4.500" fill="#fbbc04" transform="rotate(270 12 12)"/></g></svg>`,
  meet: `<svg viewBox="0 0 24 24"><rect x="2.500" y="6.500" width="12.500" height="11" rx="2.200" fill="#00ac47"/><path fill="#00832d" d="M15 10.500l5.500-3.700v10.400L15 13.500z"/></svg>`,
  translate: `<svg viewBox="0 0 24 24"><rect x="2.500" y="2.500" width="19" height="19" rx="3.500" fill="#4285f4"/><text x="12" y="16.500" text-anchor="middle" font-size="11" font-weight="600" fill="#fff" font-family="system-ui,sans-serif">文A</text></svg>`,
  keep: `<svg viewBox="0 0 24 24"><path fill="#fbbc04" d="M6 2.500h12a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2z"/><path fill="#fff" d="M12 6.500a3.600 3.600 0 0 0-1.900 6.700V15h3.800v-1.800A3.600 3.600 0 0 0 12 6.500zM10.400 16h3.200v1.300h-3.200z"/></svg>`,
};
const ENGINES = [
  { id: 'google', n: 'Google', c: '#4285f4', i: 'google', u: 'https://www.google.com/search?q=%s' },
  { id: 'ai', n: 'Google AI Mode', c: '#a142f4', i: 'ai', u: 'https://www.google.com/search?udm=50&q=%s' },
  { id: 'yt', n: 'YouTube', c: '#ff2d2d', i: 'yt', u: 'https://www.youtube.com/results?search_query=%s' },
  { id: 'ddg', n: 'DuckDuckGo', c: '#de5833', i: 'ddg', u: 'https://duckduckgo.com/?q=%s' },
  { id: 'brave', n: 'Brave', c: '#fb542b', i: 'brave', u: 'https://search.brave.com/search?q=%s' },
  { id: 'bing', n: 'Bing', c: '#0c8484', i: 'bing', u: 'https://www.bing.com/search?q=%s' },
  { id: 'pplx', n: 'Perplexity', c: '#20b8cd', i: 'pplx', u: 'https://www.perplexity.ai/search?q=%s' },
  { id: 'gh', n: 'GitHub', c: '#8b6fd6', i: 'gh', u: 'https://github.com/search?q=%s' },
  { id: 'wiki', n: 'Wikipedia', c: '#9a9a9a', i: 'wiki', u: 'https://en.wikipedia.org/w/index.php?search=%s' },
  { id: 'maps', n: 'Google Maps', c: '#34a853', i: 'maps', u: 'https://www.google.com/maps/search/%s' },
];
const APPS = [['Gmail','gmail','https://mail.google.com'],['Drive','drive','https://drive.google.com'],['Docs','docs','https://docs.google.com'],
  ['Sheets','sheets','https://sheets.google.com'],['Slides','slides','https://slides.google.com'],['Calendar','cal','https://calendar.google.com'],
  ['Maps','maps','https://maps.google.com'],['Photos','photos','https://photos.google.com'],['Meet','meet','https://meet.google.com'],
  ['YouTube','yt','https://youtube.com'],['Translate','translate','https://translate.google.com'],['Keep','keep','https://keep.google.com']];
const THEMES = [['Violet',255,.95,.74],['Ember',18,.9,.6],['Tide',200,.85,.58],['Moss',150,.55,.5],['Rose',340,.85,.66],['Gold',42,.95,.55],
  ['Coral',6,.85,.64],['Aqua',176,.7,.5],['Indigo',230,.8,.66],['Lime',85,.6,.5],['Orchid',295,.65,.62],['Slate',215,.2,.62]];
const WALLS = [
  ['none', 'linear-gradient(135deg,#0d0e12,#0d0e12)'],
  ['dusk', 'radial-gradient(90% 70% at 15% 10%,#5b3df5 0,transparent 60%),radial-gradient(80% 70% at 90% 90%,#f5487f 0,transparent 55%),#14102b'],
  ['ocean', 'radial-gradient(80% 80% at 80% 10%,#16c1d6 0,transparent 55%),radial-gradient(90% 70% at 10% 95%,#1d4ed8 0,transparent 60%),#06121f'],
  ['forest', 'radial-gradient(80% 70% at 20% 20%,#22a06b 0,transparent 55%),radial-gradient(70% 70% at 90% 90%,#a3c93a 0,transparent 55%),#07140f'],
  ['ember', 'radial-gradient(80% 70% at 85% 15%,#ff7a18 0,transparent 55%),radial-gradient(80% 70% at 10% 90%,#c1121f 0,transparent 55%),#1a0b0b'],
  ['mist', 'radial-gradient(80% 70% at 20% 20%,#cfd8ff 0,transparent 60%),radial-gradient(80% 70% at 90% 90%,#ffd6e8 0,transparent 55%),#e9ecf5'],
  ['graphite', 'linear-gradient(160deg,#2a2d36,#0c0d11)'],
];
const FONTS = { Thin: 'system-ui', Mono: 'ui-monospace,"Cascadia Mono",Consolas,monospace', Serif: 'Georgia,"Times New Roman",serif', Rounded: '"Segoe UI Variable Display","Trebuchet MS",system-ui', Condensed: '"Arial Narrow","Roboto Condensed",Impact,sans-serif' };
const DEF = { mode: 'dark', theme: 0, hue: null, wall: 'dusk', wallImg: '', blur: 0, dim: 35, engine: 'google',
  font: 'Thin', size: 84, weight: 200, spacing: -2, h24: false, secs: false, date: true, ckColor: 'text', ckCustom: '#ffffff', ckH: 0, ckS: 0, ckL: 100, glow: 0, bmImported: '' };
let S = { ...DEF };

/* ---------- storage ---------- */
const store = {
  async get() { try { if (chrome?.storage?.local) return (await chrome.storage.local.get('s')).s || {}; } catch {} try { return JSON.parse(localStorage.s || '{}'); } catch { return {}; } },
  set(v) { try { if (chrome?.storage?.local) return chrome.storage.local.set({ s: v }); } catch {} localStorage.s = JSON.stringify(v); },
};
let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => store.set(S), 250); };

/* ---------- wasm core ---------- */
let X; const enc = new TextEncoder(), dec = new TextDecoder();
async function loadWasm() { const r = await fetch('core.wasm'); X = (await WebAssembly.instantiate(await r.arrayBuffer(), {})).instance.exports; }
const put = s => { const b = enc.encode(s), n = Math.min(b.length, X.buf_size()); new Uint8Array(X.memory.buffer, X.inp_ptr(), n).set(b.subarray(0, n)); return n; };
const take = n => dec.decode(new Uint8Array(X.memory.buffer, X.out_ptr(), n));
const hsl = (h, s, l) => { X.hsl_hex(h, s, l); return take(7); };

/* ---------- appearance ---------- */
function accent() { if (S.hue != null) return hsl(S.hue, .85, .64); const t = THEMES[S.theme] || THEMES[0]; return hsl(t[1], t[2], t[3]); }
function apply() {
  root.dataset.mode = S.mode;
  root.style.setProperty('--ac', accent());
  const w = WALLS.find(w => w[0] === S.wall) || WALLS[1];
  const bg = $('#bg').style; bg.background = S.wallImg ? `url(${S.wallImg})` : w[1]; bg.backgroundSize = 'cover'; bg.backgroundPosition = 'center';
  root.style.setProperty('--blur', S.blur + 'px'); root.style.setProperty('--dim', S.dim / 100);
  const st = root.style;
  st.setProperty('--ck-font', FONTS[S.font]); st.setProperty('--ck-size', S.size + 'px'); st.setProperty('--ck-w', S.weight);
  st.setProperty('--ck-sp', S.spacing + 'px'); st.setProperty('--ck-glow', S.glow);
  st.setProperty('--ck-col', S.ckColor === 'accent' ? 'var(--ac)' : S.ckColor === 'custom' ? S.ckCustom : 'var(--fg)');
  $('#date').hidden = !S.date; tick(true);
}

/* ---------- clock (updates once per second; only changed digits animate) ---------- */
let prev = '', prevAp = '', prevLen = -1;
function tick(force) {
  const d = new Date(); let h = d.getHours(); const ap = h < 12 ? 'AM' : 'PM';
  if (!S.h24) h = h % 12 || 12;
  const t = String(h).padStart(S.h24 ? 2 : 1, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + (S.secs ? ':' + String(d.getSeconds()).padStart(2, '0') : '');
  const box = $('#time');
  if (force || t.length !== prevLen) { box.textContent = ''; for (const ch of t) box.append(el('span', '', ch)); if (!S.h24) box.append(el('span', 'ap', ap)); prev = ''; prevLen = t.length; }
  [...box.children].forEach((s, i) => {
    if (s.classList.contains('ap')) { s.textContent = ap; return; }
    if (t[i] === prev[i]) return; s.textContent = t[i];
    if (prev && !force) s.animate([{ transform: 'translateY(.35em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
  prev = t; $('#date').textContent = d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
}
(function loop() { tick(); setTimeout(loop, 1000 - (Date.now() % 1000) + 5); })();

/* ---------- popovers ---------- */
function popover(btn, menu, onOpen) {
  const set = o => { menu.hidden = false; menu.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); if (o && onOpen) onOpen(); };
  btn.addEventListener('click', e => { e.stopPropagation(); closeAll(menu); set(!menu.classList.contains('open')); });
  menu.close = () => set(false); menu.addEventListener('click', e => e.stopPropagation()); return menu;
}
const pops = []; const closeAll = except => pops.forEach(m => m !== except && m.classList.contains('open') && m.close());
document.addEventListener('click', () => { closeAll(); closePanel(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closePanel(); } });

/* apps */
for (const [n, k, u] of APPS) { const a = el('a', 'app'); a.href = u; const b = el('span', 'badge'); b.innerHTML = ICONS[k]; a.append(b, el('span', '', n)); $('#appsMenu').append(a); }
pops.push(popover($('#appsBtn'), $('#appsMenu')));

/* ---------- search ---------- */
let eng = ENGINES[0];
function setEngine(e, animate = true) {
  const dir = ENGINES.indexOf(e) >= ENGINES.indexOf(eng) ? 1 : -1; eng = e; S.engine = e.id; save();
  $('#searchForm').style.setProperty('--eng', e.c);
  const b = $('#engBadge'), ph = $('#ph');
  if (animate) {
    b.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 140, easing: 'ease-in' }).onfinish = () => {
      b.innerHTML = ICONS[e.i]; b.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' }); };
    ph.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-dir * 14}px)`, opacity: 0 }], { duration: 140, easing: 'ease-in' }).onfinish = () => {
      ph.textContent = 'Search ' + e.n; ph.animate([{ transform: `translateY(${dir * 14}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }); };
  } else { b.innerHTML = ICONS[e.i]; ph.textContent = 'Search ' + e.n; }
  $$('.eng').forEach(x => x.classList.toggle('on', x.dataset.id === e.id));
}
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
for (const e of ENGINES) {
  const b = el('button', 'eng'); b.type = 'button'; b.dataset.id = e.id; const bd = el('span', 'badge'); bd.innerHTML = ICONS[e.i];
  b.append(bd, el('span', '', e.n), el('span', 'chk', '✓')); b.onclick = () => { setEngine(e); $('#engMenu').close(); $('#q').focus(); }; $('#engMenu').append(b);
}
pops.push(popover($('#engBtn'), $('#engMenu')));
$('#q').addEventListener('keydown', e => {
  if (e.key === 'Tab') { e.preventDefault(); const i = ENGINES.indexOf(eng); setEngine(ENGINES[(i + (e.shiftKey ? -1 : 1) + ENGINES.length) % ENGINES.length]); }
});
let wT = 0;
$('#searchWrap').addEventListener('wheel', e => {
  if (e.target.closest('#engMenu')) return; e.preventDefault(); const n = performance.now(); if (n - wT < 240 || Math.abs(e.deltaY) < 4) return; wT = n;
  setEngine(ENGINES[(ENGINES.indexOf(eng) + (e.deltaY > 0 ? 1 : -1) + ENGINES.length) % ENGINES.length]);
}, { passive: false });
$('#searchForm').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#q').value.trim(); if (!v) return;
  const isUrl = /^(https?:\/\/|[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$)/i.test(v) && !/\s/.test(v);
  location.href = isUrl ? (/^https?:/i.test(v) ? v : 'https://' + v) : eng.u.replace('%s', encodeURIComponent(v));
});

/* ---------- bookmarks ---------- */
const nice = (t, u) => { t = (t || '').trim(); if (t && t !== u && !/^https?:\/\//i.test(t)) return t; try { const p = new URL(u).hostname.replace(/^www\./, '').split('.'); const n = p.length > 1 ? p[p.length - 2] : p[0]; return n[0].toUpperCase() + n.slice(1); } catch { return u; } };
let items = []; // [{t,u}] — indexes mirror the WASM index
const favicon = u => { try { return chrome.runtime.getURL('/_favicon/') + '?pageUrl=' + encodeURIComponent(u) + '&size=32'; } catch { return ''; } };
function flatten(nodes, out = []) { for (const n of nodes) { if (n.url && /^https?:/i.test(n.url)) out.push({ t: n.title || n.url, u: n.url }); if (n.children) flatten(n.children, out); } return out.filter(Boolean); }
async function loadBookmarks() {
  let text = '';
  if (S.bmImported) { put(S.bmImported); const n = X.parse_bookmarks(Math.min(enc.encode(S.bmImported).length, X.buf_size())); text = take(n); }
  else { try { const tree = await chrome.bookmarks.getTree(); text = flatten(tree).map(b => b.t.replace(/[\t\n]/g, ' ') + '\t' + b.u + '\n').join(''); } catch {} }
  items = text.split('\n').filter(Boolean).map(l => { const i = l.lastIndexOf('\t'); const u = l.slice(i + 1); return { t: nice(l.slice(0, i), u), u }; });
  X.set_items(put(items.map(b => b.t + '\t' + b.u + '\n').join(''))); renderBm(items.slice(0, 300)); $('#bmCount') && ($('#bmCount').textContent = items.length + ' bookmarks loaded');
}
function renderBm(list) {
  const rail = $('#rail'); rail.textContent = ''; const f = document.createDocumentFragment();
  for (const b of list) {
    const a = el('button', 'bm'); a.type = 'button'; a.dataset.u = b.u; a.title = b.t; const ic = el('span', 'ic'); const img = new Image(); img.alt = ''; img.draggable = false; img.src = favicon(b.u);
    img.onerror = () => { img.remove(); ic.textContent = (b.t[0] || '?').toUpperCase(); }; if (!img.src) img.onerror(); ic.append(img);
    a.append(ic, el('span', 'nm', b.t)); f.append(a);
  }
  rail.append(f); $('#empty').hidden = list.length > 0; target = 0; pos = 0; X.spring_reset(0); rail.style.transform = ''; updThumb(0);
}
const openUrl = (u, tab) => tab ? window.open(u, '_blank', 'noopener') : (location.href = u);
$('#rail').addEventListener('click', e => { if (dragged) return; const b = e.target.closest('.bm'); if (b) openUrl(b.dataset.u, e.ctrlKey || e.metaKey); });
$('#rail').addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
$('#rail').addEventListener('auxclick', e => { const b = e.target.closest('.bm'); if (b && e.button === 1) { e.preventDefault(); openUrl(b.dataset.u, true); } });
$('#bq').addEventListener('input', () => {
  const q = $('#bq').value.trim();
  if (!q) return renderBm(items.slice(0, 300));
  const n = X.search(put(q)), idx = new Uint32Array(X.memory.buffer.slice(X.out_ptr(), X.out_ptr() + n * 4)); renderBm([...idx].map(i => items[i]));
});
$('#bq').addEventListener('keydown', e => { if (e.key === 'Enter') $('#rail .bm')?.click(); if (e.key === 'Escape') { $('#bq').value = ''; $('#bq').dispatchEvent(new Event('input')); $('#bq').blur(); } });

/* spring-driven horizontal scroll: wheel over the strip moves bookmarks right→left */
let pos = 0, target = 0, last = 0, raf = 0;
const maxScroll = () => Math.max(0, $('#rail').scrollWidth - $('#strip').clientWidth);
function updThumb(p) { const m = maxScroll(), tw = $('#track').clientWidth, r = m ? $('#strip').clientWidth / ($('#rail').scrollWidth) : 1; const w = Math.max(.1, r) * tw; $('#thumb').style.width = w + 'px'; $('#thumb').style.transform = `translate3d(${m ? (p / m) * (tw - w) : 0}px,0,0)`; }
function frame(t) {
  const dt = (t - last) / 1000; last = t; const p = X.spring_step(target, dt);
  $('#rail').style.transform = `translate3d(${-p}px,0,0)`; updThumb(p);
  if (Math.abs(target - p) < .05 && Math.abs(p - pos) < .01) { raf = 0; return; } pos = p; raf = requestAnimationFrame(frame);
}
$('#strip').addEventListener('wheel', e => {
  if (!maxScroll()) return; e.preventDefault();
  target = Math.min(maxScroll(), Math.max(0, target + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.4));
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}, { passive: false });
let dragged = false, dx0 = 0, t0 = 0, down = false;
$('#strip').addEventListener('pointerdown', e => { if (e.button !== 0) return; down = true; dragged = false; dx0 = e.clientX; t0 = target; });
addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - dx0; if (!dragged && Math.abs(d) < 6) return; dragged = true;
  target = Math.min(maxScroll(), Math.max(0, t0 - d)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } });
addEventListener('pointerup', () => { down = false; setTimeout(() => dragged = false, 0); });
addEventListener('resize', () => { target = Math.min(target, maxScroll()); updThumb(pos); });

/* ---------- settings panel ---------- */
const panel = $('#panel');
function openPanel() { closeAll(); panel.removeAttribute('inert'); panel.classList.add('open'); $('#setBtn').setAttribute('aria-expanded', true); }
function closePanel() { panel.classList.remove('open'); panel.setAttribute('inert', ''); $('#setBtn').setAttribute('aria-expanded', false); }
$('#setBtn').addEventListener('click', e => { e.stopPropagation(); panel.classList.contains('open') ? closePanel() : openPanel(); });
panel.addEventListener('click', e => e.stopPropagation());

const upd = (k, v, redraw = true) => { S[k] = v; save(); if (redraw) apply(); };
function row(label, ctl) { const r = el('div', 'row'); const l = el('label', '', label); r.append(l, ctl); return r; }
function seg(opts, key, after) { const s = el('div', 'seg'); opts.forEach(([v, n]) => { const b = el('button', S[key] === v ? 'on' : '', n); b.type = 'button'; b.dataset.v = v; b.onclick = () => { upd(key, v); [...s.children].forEach(x => x.classList.toggle('on', x === b)); after?.(); }; s.append(b); }); s.set = v => [...s.children].forEach(x => x.classList.toggle('on', x.dataset.v === String(v))); return s; }
function range(key, min, max, step = 1) { const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = S[key]; i.oninput = () => upd(key, +i.value); return i; }
function toggle(key) { const b = el('button', 'tg' + (S[key] ? ' on' : '')); b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', S[key]); b.onclick = () => { upd(key, !S[key]); b.classList.toggle('on', S[key]); b.setAttribute('aria-checked', S[key]); }; return b; }
function select(key, opts) { const s = el('select'); opts.forEach(([v, n]) => { const o = el('option', '', n); o.value = v; s.append(o); }); s.value = S[key]; s.onchange = () => upd(key, s.value); return s; }
let segCk;
const CP = [[0,0,100],[40,60,90],[200,90,70],[150,60,65],[335,85,75],[40,95,60],[265,80,78],[8,85,68],[85,70,60],[215,25,60]];
function colorPicker() {
  const box = el('div', 'cp'), head = el('button', 'cp-head'); head.type = 'button'; head.setAttribute('aria-expanded', 'false');
  const dot = el('span', 'cp-dot'), hx = el('span', 'cp-hex', S.ckCustom), body = el('div', 'cp-body'), inner = el('div', 'cp-in'); dot.style.background = S.ckCustom;
  head.append(el('span', '', 'Custom colour'), hx, dot); body.append(inner); box.append(head, body);
  const sl = (max, key, label) => { const i = el('input', 'cp-r'); i.type = 'range'; i.min = 0; i.max = max; i.value = S[key]; i.setAttribute('aria-label', label); i.oninput = () => set(+hr.value, +sr.value, +lr.value); return i; };
  const hr = sl(359, 'ckH', 'Hue'), sr = sl(100, 'ckS', 'Saturation'), lr = sl(100, 'ckL', 'Lightness'); hr.classList.add('hue');
  const paint = () => { sr.style.background = `linear-gradient(90deg,${hsl(hr.value, 0, lr.value / 100)},${hsl(hr.value, 1, lr.value / 100)})`; lr.style.background = `linear-gradient(90deg,#000,${hsl(hr.value, sr.value / 100, .5)},#fff)`; };
  function set(h, sa, l) { hr.value = h; sr.value = sa; lr.value = l; S.ckH = h; S.ckS = sa; S.ckL = l; S.ckCustom = hsl(h, sa / 100, l / 100); dot.style.background = S.ckCustom; hx.textContent = S.ckCustom; paint(); upd('ckColor', 'custom'); segCk?.set('custom'); }
  const pr = el('div', 'sw'); CP.forEach(c => { const b = el('button'); b.type = 'button'; b.style.background = hsl(c[0], c[1] / 100, c[2] / 100); b.onclick = () => set(...c); pr.append(b); });
  inner.append(pr, hr, sr, lr); paint();
  head.onclick = () => { const o = !box.classList.contains('open'); box.classList.toggle('open', o); head.setAttribute('aria-expanded', o); };
  return box;
}
function buildPanel() {
  panel.textContent = ''; const h = (t) => panel.append(el('h3', '', t));
  panel.append(el('h2', '', 'Settings'));
  h('Appearance'); panel.append(row('Mode', seg([['dark', 'Dark'], ['light', 'Light']], 'mode')));
  const sw = el('div', 'sw'); THEMES.forEach((t, i) => { const b = el('button', S.theme === i && S.hue == null ? 'on' : ''); b.type = 'button'; b.title = t[0]; b.style.background = hsl(t[1], t[2], t[3]);
    b.onclick = () => { S.hue = null; upd('theme', i); [...sw.children].forEach(x => x.classList.toggle('on', x === b)); }; sw.append(b); }); panel.append(sw);
  const hue = el('input'); hue.type = 'range'; hue.min = 0; hue.max = 359; hue.value = S.hue ?? THEMES[S.theme][1]; hue.oninput = () => { upd('hue', +hue.value); [...sw.children].forEach(x => x.classList.remove('on')); }; panel.append(row('Custom hue', hue)); hue.style.width = '160px';
  h('Wallpaper'); const ws = el('div', 'sw wall'); WALLS.forEach(w => { const b = el('button', !S.wallImg && S.wall === w[0] ? 'on' : ''); b.type = 'button'; b.title = w[0]; b.style.background = w[1];
    b.onclick = () => { S.wallImg = ''; upd('wall', w[0]); [...ws.children].forEach(x => x.classList.toggle('on', x === b)); }; ws.append(b); }); panel.append(ws);
  const bt = el('div', 'btns'); const up = el('button', 'btn', 'Upload image'); up.onclick = () => $('#fileWall').click(); const rm = el('button', 'btn', 'Remove image'); rm.onclick = () => { upd('wallImg', ''); buildPanel(); }; bt.append(up, rm); panel.append(bt);
  panel.append(row('Blur', range('blur', 0, 30)), row('Dim', range('dim', 0, 80)));
  h('Clock'); panel.append(row('Font', select('font', Object.keys(FONTS).map(k => [k, k]))), row('Size', range('size', 36, 200)), row('Weight', range('weight', 100, 900, 100)), row('Letter spacing', range('spacing', -8, 12)),
    row('24-hour', toggle('h24')), row('Show seconds', toggle('secs')), row('Show date', toggle('date')), row('Glow', range('glow', 0, 40)),
    row('Colour', (segCk = seg([['text', 'Text'], ['accent', 'Accent'], ['custom', 'Custom']], 'ckColor'))));
  panel.append(colorPicker());
  h('Search'); panel.append(row('Default engine', (() => { const s = el('select'); ENGINES.forEach(e => { const o = el('option', '', e.n); o.value = e.id; s.append(o); }); s.value = S.engine; s.onchange = () => setEngine(ENGINES.find(e => e.id === s.value)); return s; })()));
  h('Bookmarks'); const b2 = el('div', 'btns'); const im = el('button', 'btn', 'Import bookmarks.html'); im.onclick = () => $('#fileBm').click();
  const ch = el('button', 'btn', 'Use Chrome bookmarks'); ch.onclick = async () => { S.bmImported = ''; save(); await loadBookmarks(); }; b2.append(im, ch); panel.append(b2);
  const cnt = el('p', 'note'); cnt.id = 'bmCount'; cnt.textContent = items.length + ' bookmarks loaded'; panel.append(cnt);
  panel.append(el('p', 'note', 'Export from Chrome: Bookmark Manager → ⋮ → Export bookmarks.'));
}
$('#fileBm').onchange = async e => { const f = e.target.files[0]; if (!f) return; S.bmImported = (await f.text()).slice(0, 1_000_000); save(); await loadBookmarks(); e.target.value = ''; };
$('#fileWall').onchange = e => {
  const f = e.target.files[0]; if (!f) return; const img = new Image(); img.onload = () => {
    const sc = Math.min(1, 2200 / img.width), c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    upd('wallImg', c.toDataURL('image/jpeg', .85)); URL.revokeObjectURL(img.src); buildPanel(); }; img.src = URL.createObjectURL(f); e.target.value = '';
};

/* ---------- boot ---------- */
(async () => {
  Object.assign(S, DEF, await store.get()); await loadWasm(); apply();
  setEngine(ENGINES.find(e => e.id === S.engine) || ENGINES[0], false); await loadBookmarks(); buildPanel(); $('#q').focus();
  // one orchestrated entrance: the clock digits rise in together
  $('#time').animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.22,1,.36,1)' });
})();
