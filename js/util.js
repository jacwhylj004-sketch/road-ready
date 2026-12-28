// Small helpers, icons, saved progress and optional sync between devices.
'use strict';
function h(tag, attrs = {}, ...kids) { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (v == null || v === false) continue; if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (k === 'value') el.value = v; else if (v === true) el.setAttribute(k, ''); else el.setAttribute(k, v); } el.append(...kids.flat(9).filter(k => k != null && k !== false)); return el; }
function svgEl(s) { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; }
const fill = (el, ...kids) => el.replaceChildren(...kids.flat(9).filter(k => k != null && k !== false));
const $ = (s, r = document) => r.querySelector(s);
const ICONS = {
  search: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5.500 5.500"/>',
  play: '<path d="M7 4.500v15l12.500-7.500z" fill="currentColor" stroke="none"/>', pause: '<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" fill="currentColor" stroke="none"/>', prev: '<path d="M18 5.500v13L8.500 12z" fill="currentColor" stroke="none"/><path d="M6 5.500v13"/>', next: '<path d="M6 5.500v13L15.500 12z" fill="currentColor" stroke="none"/><path d="M18 5.500v13"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5.500v-6h-5v6H4z"/>', car: '<path d="M4 17v-5l2.200-5.500h11.600L20 12v5zM4 12h16M6 17v2.500M18 17v2.500M7 14.500h2M15 14.500h2"/>', book: '<path d="M12 6.500C10 5 7 4.500 4 5v13.500c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V20"/>', chart: '<path d="M4 20h16M7 20v-7M12 20V5M17 20v-10"/>', gear: '<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200"/>',
  eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', smile: '<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14c1.500 2.500 5.500 2.500 7 0M9 9.500v.5M15 9.500v.5"/>', spanner: '<path d="M14.500 6.500a4.200 4.200 0 0 1 5-2l-2.500 2.700 1.800 1.800L21 6.500a4.500 4.500 0 0 1-6 5.500l-8 8-3-3 8-8a4.500 4.500 0 0 1 2.500-2.500z"/>', ruler: '<path d="M3 8.500h18v7H3zM7 8.500v3M11 8.500v4M15 8.500v3M19 8.500v3"/>', alert: '<path d="M12 4 21.500 20h-19zM12 10v4.500M12 17v.5"/>', walk: '<circle cx="13" cy="4.500" r="1.700"/><path d="M12.500 8 11 14l-3 6M11 14l4 2 1 4.500M12.500 8 8 10.500V14M12.500 8l3 3.500 3 .5"/>', lorry: '<path d="M2.500 6h11v11h-11zM13.500 10H18l3.500 3.500V17h-8z"/><circle cx="7" cy="18" r="1.800"/><circle cx="17" cy="18" r="1.800"/>', wheel: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="2.200"/><path d="M3.500 12H9.800M14.200 12h6.300M12 14.200v6.300"/>', motorway: '<path d="M5 20 9 5M19 20 15 5M12 6v2.500M12 11.500V14M12 17v3M4 5h16"/>', rules: '<path d="M6 4h12v16H6zM9 8.500h6M9 12h6M9 15.500h3.500"/>', sign: '<path d="M12 3.500 17.500 9 12 14.500 6.500 9zM12 14.500V21"/>', doc: '<path d="M3 6h18v12H3zM6.500 10h4v4h-4zM13.500 10.500H18M13.500 13.500H17"/>', firstaid: '<path d="M3.500 8h17v11h-17zM9 8V5h6v3M12 10.500v6M9 13.500h6"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  flag: '<path d="M6 21V4h11l-2 3.500L17 11H6"/>', check: '<path d="m4.500 12.500 5 5L19.500 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', back: '<path d="M14.500 5 7.500 12l7 7"/>', fwd: '<path d="m9.500 5 7 7-7 7"/>', star: '<path d="m12 3.500 2.600 5.600 6 .7-4.500 4.100 1.200 6L12 17l-5.300 2.900 1.200-6L3.400 9.800l6-.7z"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', refresh: '<path d="M19.500 8A8.300 8.300 0 1 0 20.500 13M20 3.500V8h-4.500"/>', plus: '<path d="M12 5v14M5 12h14"/>', clip: '<path d="M8 5h8v3H8zM8 6H5.500v14h13V6H16M8.500 12h7M8.500 15.500h5"/>'
};
const icon = n => svgEl(`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.alert}</svg>`);
const shuffle = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hash = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { a = (a * 33 ^ s.charCodeAt(i)) >>> 0; b = (b * 31 + s.charCodeAt(i)) >>> 0; } return a.toString(36) + (b % 1296).toString(36); };
const mmss = s => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const niceDate = k => new Date(k.length > 10 ? +k : k + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// Saved progress. Every entry has a time t, so two devices can be merged by keeping the newest of each. A removed entry stays as { gone }.
const MAPS = ['q', 'l', 'm', 'hz', 'log', 'sm', 'chk', 'days', 'dates', 'bm'];
const Store = {
  KEY: 'roadready', PKEY: 'roadready-prefs', data: null, prefs: null,
  read(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } },
  write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  fix(d) { d = d && typeof d === 'object' ? d : {}; for (const m of MAPS) if (!d[m] || typeof d[m] !== 'object') d[m] = {}; d.reset = +d.reset || 0; return d; },
  load() { this.data = this.fix(this.read(this.KEY)); this.prefs = Object.assign({ voice: true, auto: false, theme: 'auto', tcv: true }, this.read(this.PKEY)); },
  pref(k, v) { this.prefs[k] = v; this.write(this.PKEY, this.prefs); },
  save() { clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 250); },
  flush() { clearTimeout(this.timer); this.write(this.KEY, this.data); },
  put(map, id, v) { this.data[map][id] = { ...v, t: Date.now() }; this.save(); }, get(map, id) { const e = this.data[map][id]; return e && !e.gone ? e : null; }, del(map, id) { this.put(map, id, { gone: 1 }); },
  all(map) { return Object.entries(this.data[map]).filter(([, e]) => !e.gone).map(([id, e]) => ({ id, ...e })); },
  answer(id, right) { const e = this.data.q[id] || { r: 0, w: 0 }; this.put('q', id, { r: e.r + (right ? 1 : 0), w: e.w + (right ? 0 : 1), ok: right ? 1 : 0 }); this.active(); },
  active(n = 1) { const k = dayKey(), e = this.data.days[k] || { n: 0 }; this.put('days', k, { n: e.n + n }); },
  reset() { this.data = this.fix({ reset: Date.now() }); this.flush(); },
  merge(a, b) { a = this.fix(a); b = this.fix(b); const reset = Math.max(a.reset, b.reset), out = this.fix({ reset }); for (const m of MAPS) for (const src of [a, b]) for (const [k, e] of Object.entries(src[m])) { if (!e || !(e.t > reset)) continue; const o = out[m][k]; if (!o) out[m][k] = e; else if (m === 'days') out[m][k] = { n: Math.max(o.n, e.n), t: Math.max(o.t, e.t) }; else if (e.t > o.t) out[m][k] = e; } return out; }
};
Store.load();
addEventListener('pagehide', () => Store.flush()); document.addEventListener('visibilitychange', () => { if (document.hidden) Store.flush(); });

// Optional sync, the same idea as Lab Book: a secret gist in the user's own GitHub account. Download, merge, save, upload.
const Sync = {
  KEY: 'roadready-sync', FILE: 'roadready-sync.json', busy: false, conf() { return Store.read(this.KEY) || {}; }, set(c) { if (c) Store.write(this.KEY, c); else localStorage.removeItem(this.KEY); },
  async api(path, token, opt = {}) { let r; try { r = await fetch('https://api.github.com' + path, { ...opt, cache: 'no-store', headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' } }); } catch (e) { throw new Error('Could not reach GitHub. Check your internet connection.'); } if (r.status === 401) throw new Error('GitHub did not accept that token. It may have expired.'); if (r.status === 403 || r.status === 404 && opt.method) throw new Error('GitHub refused. The token needs the “gist” permission.'); if (!r.ok) throw new Error('GitHub answered with error ' + r.status + '.'); return r.json(); },
  async run(token) {
    if (this.busy) return; this.busy = true; try {
      const c = this.conf(); token = token || c.token; if (!token) throw new Error('Paste a token first.'); let id = c.id;
      if (!id || token !== c.token) { id = null; for (let p = 1; p < 11 && !id; p++) { const l = await this.api('/gists?per_page=100&page=' + p, token); const g = l.find(x => x.files && x.files[this.FILE]); if (g) id = g.id; if (l.length < 100) break; } }
      if (id) { const g = await this.api('/gists/' + id, token), f = g.files[this.FILE]; if (!f) throw new Error('The sync file is missing from your GitHub account. Turn sync off and on again.'); let text = f.content; if (f.truncated) { const r = await fetch(f.raw_url, { cache: 'no-store' }); if (!r.ok) throw new Error('Could not download your progress.'); text = await r.text(); } let other; try { other = JSON.parse(text); } catch (e) { throw new Error('The copy on GitHub could not be read, so nothing was changed.'); } Store.data = Store.merge(Store.data, other); Store.flush(); }
      const files = { [this.FILE]: { content: JSON.stringify(Store.data) } }; const g = await this.api(id ? '/gists/' + id : '/gists', token, { method: id ? 'PATCH' : 'POST', body: JSON.stringify(id ? { files } : { description: 'Road Ready sync (do not delete)', public: false, files }) });
      this.set({ token, id: g.id, last: Date.now() });
    } finally { this.busy = false; }
  }
};
