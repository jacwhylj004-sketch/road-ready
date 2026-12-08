// Builds the streets. Ground is painted in layers (grass, pavement, kerb, road, markings); buildings, trees and signs stand on it.
'use strict';
const L = { base: 0, walk: 1, kerb: 2, road: 3, tint: 4, mark: 5, top: 6 };
const COL = { grass: '#6f9450', walk: '#b3aea4', kerb: '#d4d0c6', road: '#5b5f63', white: '#f1f1ec', yellow: '#f0c419', red: '#a5483c', green: '#4f7f63' };
class World {
  constructor(seed = 1) { this.g = Array.from({ length: 7 }, () => new Geo()); this.solid = new Geo(); this.seed = seed; this.env = {}; this.labels = []; }
  rnd() { this.seed = (this.seed * 16807 + 11) % 2147483647; return this.seed / 2147483647; }
  pick(a) { return a[Math.floor(this.rnd() * a.length)]; }
  finish() { const g = new Geo(); for (const l of this.g) for (let i = 0; i < l.d.length; i += 30000) g.d.push(...l.d.slice(i, i + 30000)); this.ground = g; return this; }
  poly(l, pts, col, m = 0) { for (let i = 1; i < pts.length - 1; i++) this.g[l].tri([pts[0][0], pts[0][1], 0], [pts[i][0], pts[i][1], 0], [pts[i + 1][0], pts[i + 1][1], 0], col, m, [0, 0, 1]); }
  rect(l, x0, y0, x1, y1, col, m = 0) { this.poly(l, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], col, m); }
  base(x0, y0, x1, y1, col = COL.grass, m = MAT.grass) { this.rect(L.base, x0, y0, x1, y1, col, m); return this; }
  disc(l, x, y, r, col, m = 0, r0 = 0, a0 = 0, a1 = TAU) { const n = Math.max(8, Math.ceil((a1 - a0) * 8)); for (let i = 0; i < n; i++) { const a = mix(a0, a1, i / n), b = mix(a0, a1, (i + 1) / n), P = (q, t) => [x + Math.cos(t) * q, y + Math.sin(t) * q]; this.poly(l, r0 ? [P(r0, a), P(r, a), P(r, b), P(r0, b)] : [[x, y], P(r, a), P(r, b)], col, m); } }
  // a strip beside a path, between two sideways distances (+ left)
  strip(l, path, o0, o1, col, m = 0, s0 = 0, s1 = path.len) {
    const st = [s0]; let last = path.at(s0).h; for (let s = s0 + .5; s < s1; s += .5) { const h = path.at(s).h; if (Math.abs(turn(h - last)) > .035 || s - st[st.length - 1] > 12) { st.push(s); last = h; } } st.push(s1);
    const P = (s, o) => { const p = path.at(s); return [p.x - Math.sin(p.h) * o, p.y + Math.cos(p.h) * o]; }; for (let i = 0; i < st.length - 1; i++) this.poly(l, [P(st[i], o0), P(st[i + 1], o0), P(st[i + 1], o1), P(st[i], o1)], col, m);
  }
  dashes(path, o, on, off, w = .12, s0 = 0, s1 = path.len, col = COL.white) { for (let s = s0; s < s1 - .2; s += on + off) this.strip(L.mark, path, o - w / 2, o + w / 2, col, 0, s, Math.min(s + on, s1)); }
  /* o: half (road half-width), walk (pavement width), centre: 'dash' | 'hazard' | 'double' | 'leftsolid' | 'none', marks: [[from, to], ...] stretches with a centre line */
  road(path, o = {}) {
    if (!(path instanceof Path)) path = Path.line(path); const h = o.half || 3.3, k = o.walk == null ? 2.2 : o.walk;
    if (k) this.strip(L.walk, path, -h - k, h + k, COL.walk, MAT.slab); this.strip(L.kerb, path, -h - .16, h + .16, o.country ? '#7b8a55' : COL.kerb); this.strip(L.road, path, -h, h, o.col || COL.road, MAT.asphalt);
    const c = o.centre || 'dash', M = o.marks || [[0, path.len]];
    for (const [a, b] of M) { if (c === 'dash') this.dashes(path, 0, 2, 4, .12, a, b); if (c === 'hazard') this.dashes(path, 0, 4, 2, .12, a, b); if (c === 'double') for (const q of [.14, -.14]) this.strip(L.mark, path, q - .06, q + .06, COL.white, 0, a, b); if (c === 'leftsolid') { this.strip(L.mark, path, .08, .2, COL.white, 0, a, b); this.dashes(path, -.14, 2, 4, .12, a, b); } }
    if (o.edge) for (const s of [1, -1]) this.strip(L.mark, path, s * (h - .3), s * (h - .18), COL.white); return path;
  }
  // rounded kerb where two roads meet: (x, y) is where the kerb lines would cross, (sx, sy) points into the block
  corner(x, y, sx, sy, r = 4) {
    const C = [x + sx * r, y + sy * r], fan = (l, q, col, m) => { const pts = [[x, y]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push([C[0] - sx * Math.cos(a) * q, C[1] - sy * Math.sin(a) * q]); } this.poly(l, pts, col, m); };
    fan(L.kerb, r - .16, COL.kerb, 0); fan(L.road, r, COL.road, MAT.asphalt);
  }
  // Local frame helper: X forward along h, Y left
  loc(x, y, h) { const c = Math.cos(h), s = Math.sin(h); return (a, b) => [x + a * c - b * s, y + a * s + b * c]; }
  pRect(l, F, a0, b0, a1, b1, col, m = 0) { this.poly(l, [F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)], col, m); }
  // Double broken line across the lane for drivers heading along h; (x, y) is the middle of the road at the line
  giveWay(x, y, h, half = 3.3, stop) { const F = this.loc(x, y, h); if (stop) this.pRect(L.mark, F, -.35, .1, 0, half - .15, COL.white); else for (const a of [0, -.35]) for (let b = .1; b < half - .4; b += .9) this.pRect(L.mark, F, a - .2, b, a, b + .6, COL.white); if (!stop) { const a = -4.6, b = half / 2; this.poly(L.mark, [F(a, b), F(a + 2, b + .65), F(a + 2, b - .65)], COL.white); this.poly(L.top, [F(a + .55, b), F(a + 1.8, b + .4), F(a + 1.8, b - .4)], COL.road, MAT.asphalt); } }
  arrow(x, y, h, kind = 'a') { const F = this.loc(x, y, h), W = COL.white; if (kind.includes('a')) { this.pRect(L.mark, F, -1.6, -.08, .8, .08, W); this.poly(L.mark, [F(.6, -.35), F(1.8, 0), F(.6, .35)], W); } for (const [k, s] of [['l', 1], ['r', -1]]) if (kind.includes(k)) { if (!kind.includes('a')) this.pRect(L.mark, F, -1.6, -.08, .55, .08, W); this.poly(L.mark, [F(.35, 0), F(.55, 0), F(.55, s * .45), F(.35, s * .45)], W); this.poly(L.mark, [F(-.05, s * .4), F(.95, s * .4), F(.45, s * 1.0)], W); } }
  zebra(x, y, h, half = 3.3) { const F = this.loc(x, y, h); for (let b = -half + .1, i = 0; b < half - .2; b += .6, i++) this.pRect(L.mark, F, -1.4, b, 1.4, Math.min(b + .6, half), i % 2 ? '#2f3234' : COL.white); for (const s of [1, -1]) { for (let b = .2; b < half - .3; b += .9) this.pRect(L.mark, F, s * 2.2 - .1, -s * b, s * 2.2 + .1, -s * (b + .5), COL.white); for (const e of [half - .25, .0, -half + .25]) for (let i = 0; i < 6; i++) { const a = s * (2.6 + i * 2), b = s * (4.6 + i * 2), z = i % 2 ? .28 : -.28, q = -z, Y = e ? e - Math.sign(e) * .25 : 0; this.poly(L.mark, [F(a, Y + z - .05), F(b, Y + q - .05), F(b, Y + q + .05), F(a, Y + z + .05)], COL.white); } const p = F(1.7, s * (half + .6)); this.solid.tube(p[0], p[1], 0, .06, .06, 2.6, '#f4f4f4', 0, 8); this.solid.tube(p[0], p[1], .6, .065, .065, .5, '#1d1d1d', 0, 8); this.solid.tube(p[0], p[1], 1.7, .065, .065, .5, '#1d1d1d', 0, 8); this.solid.ball(p[0], p[1], 2.75, .2, '#ffae1a', 5); } }
  yellow(path, o, s0, s1, two = true) { this.strip(L.mark, path, o - .04, o + .04, COL.yellow, 0, s0, s1); if (two) { const q = o - Math.sign(o) * .16; this.strip(L.mark, path, q - .04, q + .04, COL.yellow, 0, s0, s1); } }
  box(x0, y0, x1, y1) { const w = x1 - x0, h = y1 - y0, Y = COL.yellow, ln = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / d * .07, (b[0] - a[0]) / d * .07]; this.poly(L.mark, [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], Y); }; ln([x0, y0], [x1, y0]); ln([x1, y0], [x1, y1]); ln([x1, y1], [x0, y1]); ln([x0, y1], [x0, y0]); for (let c = 1.4; c < w + h; c += 1.4) { ln([x0 + Math.max(0, c - h), y0 + Math.min(h, c)], [x0 + Math.min(w, c), y0 + Math.max(0, c - w)]); ln([x0 + Math.max(0, c - h), y1 - Math.min(h, c)], [x0 + Math.min(w, c), y1 - Math.max(0, c - w)]); } }
  house(x, y, h, o = {}) {
    const F = this.loc(x, y, h), w = o.w || 6.5, d = o.d || 7.5, t = o.t || 5.1, c = o.col || this.pick(['#a8563f', '#b5694c', '#9c5140', '#d9d0bd', '#c9b693', '#b87a5a']), m = c[1] === 'd' || c[1] === 'c' ? 0 : MAT.brick, S = this.solid, Q = (a, b, z) => [...F(a, b), z];
    S.box(x, y, 0, d, w, t, c, m, h); const r = 2.1, e = .3, rc = o.roof || this.pick(['#6a4a40', '#5b5654', '#7a4f3c', '#4f5358']);
    S.quad(Q(d / 2 + e, -w / 2 - e, t - .1), Q(d / 2 + e, w / 2 + e, t - .1), Q(0, w / 2 + e, t + r), Q(0, -w / 2 - e, t + r), rc); S.quad(Q(-d / 2 - e, -w / 2 - e, t - .1), Q(-d / 2 - e, w / 2 + e, t - .1), Q(0, w / 2 + e, t + r), Q(0, -w / 2 - e, t + r), rc);
    for (const s of [1, -1]) S.tri(Q(d / 2, s * w / 2, t), Q(-d / 2, s * w / 2, t), Q(0, s * w / 2, t + r - .1), c, m); S.box(...F(-.8, w / 2 - 1), t + .6, .7, .7, 2.1, c, m, h);
    const X = d / 2 + .03, win = (b, z, ww, hh) => { S.quad(Q(X, b - ww / 2 - .08, z - .08), Q(X, b + ww / 2 + .08, z - .08), Q(X, b + ww / 2 + .08, z + hh + .08), Q(X, b - ww / 2 - .08, z + hh + .08), '#f2efe8'); for (const k of [-1, 1]) S.quad(Q(X + .03, b + k * ww / 4 - ww / 4 + .04, z), Q(X + .03, b + k * ww / 4 + ww / 4 - .04, z), Q(X + .03, b + k * ww / 4 + ww / 4 - .04, z + hh), Q(X + .03, b + k * ww / 4 - ww / 4 + .04, z + hh), this.env.night && this.rnd() > .55 ? '#ffd88a' : '#33424d', this.env.night ? 5 : MAT.glass); };
    win(w / 4, .95, 1.7, 1.3); win(w / 4, 3.3, 1.5, 1.15); win(-w / 4, 3.3, 1.2, 1.15); const dc = this.pick(['#22415f', '#7a1f24', '#244d38', '#2b2b2b', '#8c8f92']); S.quad(Q(X, -w / 4 - .5, 0), Q(X, -w / 4 + .5, 0), Q(X, -w / 4 + .5, 2.1), Q(X, -w / 4 - .5, 2.1), dc); S.box(...F(d / 2 + .45, -w / 4), 2.25, .9, 1.4, .1, rc, 0, h);
  }
  shop(x, y, h, w = 7) { const F = this.loc(x, y, h), S = this.solid, Q = (a, b, z) => [...F(a, b), z], c = this.pick(['#b06a50', '#cdbfa6', '#8f5a48', '#b9b2a5']); S.box(x, y, 0, 8, w, 7.2, c, MAT.brick, h); const X = 4.04; S.quad(Q(X, -w / 2 + .3, .5), Q(X, w / 2 - .3, .5), Q(X, w / 2 - .3, 2.5), Q(X, -w / 2 + .3, 2.5), '#34444f', MAT.glass); S.box(...F(4.1, 0), 2.6, .3, w - .3, .75, this.pick(['#1f4e79', '#7c2230', '#24533b', '#3a3a3a', '#8a6a1f', '#5b3b74']), 0, h); for (const b of [-w / 4, w / 4]) S.quad(Q(X, b - .6, 4.3), Q(X, b + .6, 4.3), Q(X, b + .6, 5.9), Q(X, b - .6, 5.9), '#33424d', MAT.glass); }
  tree(x, y, s = 1) { const S = this.solid, c = this.pick(['#4f7a3a', '#5d8a42', '#44703a', '#6a8f45']); S.tube(x, y, 0, .16 * s, .1 * s, 2.2 * s, '#6b5440', 0, 7); S.ball(x, y, 3.4 * s, 1.6 * s, c, MAT.leaf, 10); S.ball(x + .7 * s, y + .4 * s, 2.8 * s, 1.05 * s, c, MAT.leaf, 8); S.ball(x - .6 * s, y - .5 * s, 2.9 * s, 1.1 * s, c, MAT.leaf, 8); }
  hedge(path, o, s0, s1, t = 1.3, w = .7, col = '#4d7238') { for (let s = s0; s < s1; s += 3) { const a = path.at(s), b = path.at(Math.min(s + 3, s1)), P = p => [p.x - Math.sin(p.h) * o, p.y + Math.cos(p.h) * o], A = P(a), B = P(b), l = Math.hypot(B[0] - A[0], B[1] - A[1]); this.solid.box((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0, l + .1, w, t * (.92 + .16 * this.rnd()), col, MAT.leaf, Math.atan2(B[1] - A[1], B[0] - A[0])); } }
  lampPost(x, y, h) { const F = this.loc(x, y, h), S = this.solid, p = F(1.5, 0); S.tube(x, y, 0, .08, .05, 6, '#7b8185', 0, 7); S.bar([x, y, 6], [p[0], p[1], 6.2], .04, '#7b8185'); S.box(p[0], p[1], 6.1, .6, .25, .1, this.env.night ? '#ffe2a0' : '#c9ced1', this.env.night ? 5 : 0, h); }
  // signs: the face points back along h (towards a driver heading in direction h)
  sign(x, y, h, kind, t = 2.1) {
    const S = this.solid, F = this.loc(x, y, h), P = (b, z, d = 0) => [...F(-.05 - d, b), z], z = t + .35, R = .34, n = [-Math.cos(h), -Math.sin(h), 0]; S.tube(x, y, 0, .04, .04, t + .5, '#8a9094', 0, 6);
    const shape = (k, r, col, d, a0 = 0, cz = z) => { for (let i = 0; i < k; i++) { const a = a0 + i / k * TAU, b = a0 + (i + 1) / k * TAU; S.tri(P(0, cz, d), P(Math.cos(a) * r, cz + Math.sin(a) * r, d), P(Math.cos(b) * r, cz + Math.sin(b) * r, d), col, 5, n); } }, bar = (b0, z0, b1, z1, col = '#111111', d = .03) => S.quad(P(b0, z0, d), P(b1, z0, d), P(b1, z1, d), P(b0, z1, d), col, 5, n);
    const seg = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc' }, dig = (c, b, q = .12) => { const w = q * .75, T = .035, X = s => b - s, p = { a: [0, q * 2, w, q * 2 - T], g: [0, q + T / 2, w, q - T / 2], d: [0, T, w, 0], f: [0, q * 2, T, q], e: [0, q, T, 0], b: [w - T, q * 2, w, q], c: [w - T, q, w, 0] }; for (const s of seg[c]) { const v = p[s]; bar(X(v[0]), z - q + v[3], X(v[2]), z - q + v[1]); } };
    if (kind[0] === '#') { shape(24, R, '#c8102e', 0); shape(24, R * .78, '#ffffff', .015); dig(kind[1], .12); dig(kind[2], -.02); }
    else if (kind === 'giveway') { shape(3, .5, '#c8102e', 0, -Math.PI / 2); shape(3, .32, '#ffffff', .015, -Math.PI / 2); } else if (kind === 'stop') { shape(8, R, '#c8102e', 0, Math.PI / 8); bar(.2, z - .05, -.2, z + .05, '#ffffff'); }
    else if (kind === 'warn') { shape(3, .5, '#c8102e', 0, Math.PI / 2); shape(3, .33, '#ffffff', .015, Math.PI / 2); bar(.025, z - .02, -.025, z + .15); bar(.025, z - .1, -.025, z - .05); } else if (kind === 'nsl') { shape(24, R, '#ffffff', 0); S.quad(P(.28, z - .2, .02), P(.2, z - .28, .02), P(-.28, z + .2, .02), P(-.2, z + .28, .02), '#111111', 5, n); }
    else if (kind === 'keepleft') { shape(24, R, '#1d5fa8', 0); S.quad(P(-.17, z + .13, .02), P(-.11, z + .19, .02), P(.15, z - .1, .02), P(.09, z - .16, .02), '#ffffff', 5, n); S.tri(P(.2, z - .22, .02), P(.2, z + .03, .02), P(-.02, z - .2, .02), '#ffffff', 5, n); } else if (kind === 'green' || kind === 'blue') { bar(1.1, z - .2, -1.1, z + 1, '#ffffff', 0); bar(1.04, z - .14, -1.04, z + .94, kind === 'green' ? '#00703c' : '#1d5fa8', .015); bar(.8, z + .55, -.3, z + .68, '#ffffff'); bar(.8, z + .2, -.1, z + .33, '#ffffff'); bar(-.6, z + .1, -.7, z + .7, '#ffffff'); }
  }
  signal(x, y, h) { const F = this.loc(x, y, h); this.solid.tube(x, y, 0, .06, .06, 2.4, '#33383c', 0, 7); this.solid.box(...F(0, 0), 2.35, .22, .34, 1.0, '#1b1e20', 0, h); return { x, y, h }; }
  // houses, trees and so on along both sides of a path
  street(path, o = {}) {
    const k = o.off || 3.3 + 2.2, skip = o.skip || [], free = (s, side) => !skip.some(q => s > q[0] && s < q[1] && (q[2] == null || q[2] === side));
    for (const side of o.sides || [1, -1]) for (let s = (o.from || 3); s < (o.to || path.len) - 3;) {
      const p = path.at(s), nx = -Math.sin(p.h) * side, ny = Math.cos(p.h) * side, put = d => [p.x + nx * d, p.y + ny * d], face = Math.atan2(-ny, -nx); let step = 8;
      if (free(s, side)) {
        if (o.kind === 'shops') { this.shop(...put(k + 4.2), face, 7.1); step = 7.2; }
        else if (o.kind === 'country') { if (this.rnd() > .45) this.tree(...put(k + 2 + this.rnd() * 14), .9 + this.rnd() * .7); step = 5 + this.rnd() * 7; }
        else { this.house(...put(k + (o.garden || 5) + 3.8), face); if (this.rnd() > .6) this.tree(...put(k + 2.2), .55 + this.rnd() * .25); const F = this.loc(p.x + nx * k, p.y + ny * k, face); this.solid.box(...F(-.2, 1.2), 0, .22, 4.4, .75, '#a3604a', MAT.brick, face); if (this.rnd() > .5) this.pRect(L.walk, F, -(o.garden || 5), -3.4, 0, -1.2, '#9c9890', MAT.slab); step = 7.6 + (this.rnd() > .75 ? 2.5 : 0); }
      } s += step;
    }
    if (o.lamps !== false && o.kind !== 'country') for (let s = 10, i = 0; s < path.len; s += 26, i++) { const side = i % 2 ? 1 : -1; if (!free(s, side)) continue; const p = path.at(s), q = (o.lampOff || k - .4) * side; this.lampPost(p.x - Math.sin(p.h) * q, p.y + Math.cos(p.h) * q, p.h - side * Math.PI / 2); }
  }
}
