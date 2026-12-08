// Routes through a scene, and the timing of a clip.
'use strict';
const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const turn = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
class Path {
  // p: [{x, y, h, k, s, d}]: place, heading, bend (1/radius, + is left), distance so far and direction (-1 when reversing)
  constructor(p) { this.p = p; this.len = p[p.length - 1].s; }
  at(s) {
    const p = this.p; s = clamp(s, 0, this.len); let a = 0, b = p.length - 1; while (b - a > 1) { const m = (a + b) >> 1; p[m].s <= s ? a = m : b = m; }
    const A = p[a], B = p[b], t = B.s > A.s ? (s - A.s) / (B.s - A.s) : 0; return { x: mix(A.x, B.x, t), y: mix(A.y, B.y, t), h: A.h + turn(B.h - A.h) * t, k: mix(A.k, B.k, t), d: B.d, s };
  }
  // Car-like path: parts are [bend -1..1 of full lock (+ left), metres, direction]. The steering winds on over about half a metre.
  static arcs(x, y, h, parts, wind = .45) {
    const p = [], K = Math.tan(CAR.lock) / CAR.base, ds = .02; let k = 0, s = 0; p.push({ x, y, h, k: 0, s, d: parts[0][2] || 1 });
    for (const [b, len, d = 1] of parts) { const want = b * K; if (p[p.length - 1].d !== d) k = want; for (let i = 0, n = Math.round(len / ds); i < n; i++) { k += clamp(want - k, -K * ds / wind, K * ds / wind); h += k * ds * d; x += Math.cos(h) * ds * d; y += Math.sin(h) * ds * d; s += ds; p.push({ x, y, h, k, s, d }); } }
    return new Path(p);
  }
  // Straight lines joined by curves: points are [x, y, radius]
  static line(pts) {
    const out = [], put = (x, y) => { const l = out[out.length - 1]; if (!l || Math.hypot(l[0] - x, l[1] - y) > .01) out.push([x, y]); }, seg = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / .5)); for (let i = 0; i <= n; i++) put(mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)); };
    let prev = pts[0];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), ang = Math.acos(clamp((u[0] * v[0] + u[1] * v[1]) / lu / lv, -1, 1));
      if (ang > 3.12) { seg(prev, p); prev = p; continue; }
      const r = p[2] || 6, q = Math.min(r / Math.tan(ang / 2), lu * .98, lv * .98), A = [p[0] + u[0] / lu * q, p[1] + u[1] / lu * q], B = [p[0] + v[0] / lv * q, p[1] + v[1] / lv * q]; seg(prev, A);
      const n = Math.max(6, Math.ceil(q * 2 / .4)), R = q * Math.tan(ang / 2), cx = p[0] + (u[0] / lu + v[0] / lv) / Math.hypot(u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv) * R / Math.sin(ang / 2), cy = p[1] + (u[1] / lu + v[1] / lv) / Math.hypot(u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv) * R / Math.sin(ang / 2);
      const a0 = Math.atan2(A[1] - cy, A[0] - cx), da = turn(Math.atan2(B[1] - cy, B[0] - cx) - a0); for (let j = 1; j <= n; j++) put(cx + Math.cos(a0 + da * j / n) * R, cy + Math.sin(a0 + da * j / n) * R); prev = B;
    }
    seg(prev, pts[pts.length - 1]); return Path.through(out);
  }
  // A smooth curve through points
  static curve(pts) { const out = [], g = i => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], n = Math.max(4, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / .6)); for (let j = 0; j < n; j++) { const t = j / n; out.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t))); } } out.push(pts[pts.length - 1].slice(0, 2)); return Path.through(out); }
  static through(q) {
    const p = []; let s = 0; for (let i = 0; i < q.length; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)]; if (i) s += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); p.push({ x: q[i][0], y: q[i][1], h: Math.atan2(b[1] - a[1], b[0] - a[0]), k: 0, s, d: 1 }); }
    for (let i = 0; i < p.length; i++) { const a = p[Math.max(0, i - 2)], b = p[Math.min(p.length - 1, i + 2)]; p[i].k = b.s > a.s ? turn(b.h - a.h) / (b.s - a.s) : 0; } return new Path(p);
  }
  // the same route moved sideways (+ left)
  side(o, rev) { const q = this.p.filter((_, i) => i % 2 === 0 || i === this.p.length - 1).map(p => [p.x - Math.sin(p.h) * o, p.y + Math.cos(p.h) * o]); return Path.through(rev ? q.reverse() : q); }
}
// Smooth progress through [[time, distance], ...] that never overshoots
function keyed(keys) {
  const n = keys.length, m = []; for (let i = 0; i < n - 1; i++) m.push((keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0] || 1e-6));
  const g = keys.map((_, i) => i === 0 ? m[0] || 0 : i === n - 1 ? m[n - 2] || 0 : m[i - 1] * m[i] <= 0 ? 0 : 2 * m[i - 1] * m[i] / (m[i - 1] + m[i]));
  return t => { if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1]; let i = 0; while (keys[i + 1][0] < t) i++; const h = keys[i + 1][0] - keys[i][0], u = (t - keys[i][0]) / h, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * keys[i][1] + (b - 2 * a + u) * h * g[i] + (-2 * b + 3 * a) * keys[i + 1][1] + (b - a) * h * g[i + 1]; };
}
/* Turns steps into a frame-by-frame plan. Step: { to: distance to drive to, v: speed (m/s), end: speed at the end, hold: seconds to
   wait afterwards, look, sig, ... }. A step without "to" only waits. */
function plan(steps, accel = 1.5) {
  const dt = 1 / 30, f = []; let s = 0, v = steps[0].v0 || 0; const at = [];
  steps.forEach((p, i) => {
    at.push(f.length * dt); const acc = p.a || accel, dec = p.b || 2.2;
    if (p.to != null) { const end = p.end != null ? p.end : 0; let guard = 0; while (s < p.to - .003 && guard++ < 6000) { const lim = Math.sqrt(end * end + 2 * dec * (p.to - s)); let w = Math.min(v + acc * dt, p.v, lim); w = Math.max(w, v - 9 * dt, Math.min(.12, p.v)); const ds = Math.min(w * dt, p.to - s); s += ds; const slow = w < v - .4 * dt; v = w; f.push({ s, v, i, brake: slow || lim < p.v && w >= lim - .01 }); } if (end === 0) v = 0; }
    for (let n = Math.round((p.hold || (p.to == null ? 2.5 : 0)) / dt); n > 0; n--) f.push({ s, v: 0, i, brake: true });
  });
  return { f, at: [...at, f.length * dt], len: f.length * dt, dt };
}
// Along a straight road: knots are [x, y], with a smooth sideways drift between them. Works in either direction.
Path.weave = pts => { const q = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(2, Math.ceil(Math.abs(b[0] - a[0]) / .5)); for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n; q.push([mix(a[0], b[0], t), mix(a[1], b[1], t * t * t * (t * (t * 6 - 15) + 10))]); } } return Path.through(q); };
Path.back = (x, y, h, len) => Path.arcs(x, y, h, [[0, len, -1]]);
Path.join = list => { const p = []; let s = 0; for (const q of list) { for (const e of q.p) p.push({ ...e, s: e.s + s }); s += q.len; } return new Path(p); };
// Finds the value between a and b where f changes sign
const root = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 40; i++) { const m = (a + b) / 2; Math.sign(f(m)) === s ? a = m : b = m; } return (a + b) / 2; };
