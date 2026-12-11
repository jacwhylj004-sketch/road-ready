// Plain films without controls: hazard clips, the video questions, and the preview of the course.
'use strict';
// Plays one clip on the shared 3D canvas. opt: onend, ontime, start, rate. Returns { el, play, stop, seek, t, len, clip, leave }.
function Film(def, opt = {}) {
  const clip = new Clip(def), R = renderer(), over = h('canvas', { class: 'over' }), el = h('div', { class: 'stage film' }, R.failed ? h('p', { class: 'nogl' }, 'This device could not start the 3D view, so this clip cannot be shown.') : R.canvas, over); let t = opt.start || 0, on = false, last = 0, alive = true, dirty = true, marks = null;
  const drops = Array.from({ length: 90 }, (_, i) => ({ x: (i * 73 % 97) / 97, y: (i * 41 % 89) / 89, v: .9 + (i % 7) * .12 }));
  function paint() { const w = el.clientWidth, hh = el.clientHeight; if (!w || !hh) return; const dpr = Math.min(window.devicePixelRatio || 1, 2); R.size(w, hh, dpr); clip.draw(t, opt.mode || 'driver', opt.orb, false); const W = R.canvas.width, H = R.canvas.height; if (over.width !== W || over.height !== H) { over.width = W; over.height = H; } const g = over.getContext('2d'); g.clearRect(0, 0, W, H);
    if (def.rain) { g.strokeStyle = 'rgba(225,235,242,.42)'; g.lineWidth = 1.2 * dpr; g.beginPath(); for (const d of drops) { const y = (d.y + t * d.v * 1.7) % 1.1 * H, x = ((d.x + t * .05) % 1) * W, l = H * .045 * d.v, k = (x / W - .5) * .5; g.moveTo(x, y); g.lineTo(x + k * l, y + l); } g.stroke(); const a = Math.abs((t * .8) % 2 - 1) * 1.9 + .62; g.strokeStyle = 'rgba(15,18,20,.8)'; g.lineWidth = 5 * dpr; for (const x of [.22, .62]) { g.beginPath(); g.moveTo(W * x, H * 1.04); g.lineTo(W * x + Math.cos(a) * H * .86, H * 1.04 - Math.sin(a) * H * .86); g.stroke(); } }
    if (marks) marks(g, W, H, dpr, t, clip); }
  function loop(now) { if (!alive) return; requestAnimationFrame(loop); const dt = Math.min(.1, (now - last) / 1000); last = now; if (on && !document.hidden) { t += dt * (opt.rate || 1); dirty = true; if (opt.ontime) opt.ontime(t); if (t >= (opt.end || clip.len)) { t = (opt.end || clip.len) - .02; on = false; if (opt.onend) opt.onend(); } } if (dirty || R.lost) { dirty = false; paint(); } }
  const ro = new ResizeObserver(() => { dirty = true; }); ro.observe(el); requestAnimationFrame(loop);
  return { el, clip, get t() { return t; }, get len() { return clip.len; }, get on() { return on; }, play() { on = true; }, stop() { on = false; }, seek(v) { t = clamp(v, 0, clip.len - .02); dirty = true; }, mark(f) { marks = f; dirty = true; }, leave() { if (!alive) return; alive = false; ro.disconnect(); clip.free(); } };
}

// "What you'll learn": short pieces of many videos, one after another.
const REEL = [['moveoff', .45, 'orbit', 'Moving off'], ['rightturn', .55, 'top', 'Turning at junctions'], ['rbright', .5, 'orbit', 'Roundabouts'], ['meeting', .4, 'driver', 'Meeting traffic'], ['zebra', .45, 'orbit', 'Pedestrian crossings'], ['cyclist', .5, 'orbit', 'Passing cyclists safely'], ['parallel', .55, 'top', 'Parallel parking'], ['bayreverse', .6, 'orbit', 'Bay parking'], ['estop', .5, 'driver', 'Emergency stops'], ['dual', .35, 'orbit', 'Dual carriageways'], ['motorway', .5, 'driver', 'Motorways'], ['h21', .4, 'driver', 'Night driving'], ['h14', .74, 'driver', 'Hazard perception']];
function Reel() {
  const box = h('div', { class: 'reel' }), cap = h('div', { class: 'reelcap', hidden: true }), dots = h('div', { class: 'reeldots', 'aria-hidden': 'true' }, REEL.map(() => h('i')));
  let i = 0, film = null, alive = true, started = false; const big = h('button', { class: 'reelplay', onclick: () => start() }, icon('play'), h('span', {}, h('b', {}, 'See what you’ll learn'), h('small', {}, 'One-minute preview')));
  const make = n => { if (film) film.leave(); const [id, at, mode, name] = REEL[n], def = Clips[id] || Haz[id]; film = Film(def, { mode, orb: { yaw: .75, tilt: .4, r: def.park ? 10 : 14 }, onend: () => next() }); const a = film.len * at; film.seek(a); film.until = a + 4.6; box.replaceChildren(film.el, cap, dots, big); cap.textContent = name; cap.hidden = !started; dots.childNodes.forEach((d, k) => d.classList.toggle('on', k === n && started)); };
  const tick = setInterval(() => { if (film && film.on && film.t >= film.until) next(); }, 120);
  function next() { if (!alive) return; i++; if (i >= REEL.length) { i = 0; started = false; big.hidden = false; make(0); return; } make(i); film.play(); }
  function start() { if (started) { film.on ? film.stop() : film.play(); return; } started = true; big.hidden = true; make(i); film.play(); }
  make(0); box.addEventListener('click', e => { if (started && !big.contains(e.target)) film.on ? film.stop() : film.play(); });
  return { el: box, leave() { alive = false; clearInterval(tick); if (film) film.leave(); } };
}

// Small pictures for lists, drawn one at a time when there is nothing else to do.
const Thumbs = { done: {}, q: [], busy: false,
  get(id, mode, at) { const key = id + mode, img = h('img', { alt: '', class: 'thumb', decoding: 'async' }); if (this.done[key]) { img.src = this.done[key]; return img; } this.q.push({ key, id, mode, at, img }); if (!this.busy) { this.busy = true; setTimeout(() => this.step(), 60); } return img; },
  step() { let j = this.q.shift(); while (j && !j.img.isConnected) j = this.q.shift(); if (!j) { this.busy = false; return; } if (!this.done[j.key]) { try { const c = new Clip(Clips[j.id] || Haz[j.id]); this.done[j.key] = c.still(typeof j.at === 'number' && j.at > 1 ? j.at : c.len * (j.at || .55), 320, 200, j.mode); c.free(); } catch (e) { this.done[j.key] = ''; } } if (this.done[j.key]) j.img.src = this.done[j.key]; setTimeout(() => this.step(), 25); },
  clear() { this.q = []; }
};
