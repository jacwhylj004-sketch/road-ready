// The shapes used in the clips. Every vehicle points along +x with its origin on the ground under the rear axle, so a path for that
// point is exactly the path a real car's rear wheels take.
'use strict';
const CAR = { base: 2.5, rear: .75, front: .82, half: .89, len: 4.07, lock: .60 };
const Models = {
  cache: {}, get(n) { return this.cache[n] || (this.cache[n] = n.endsWith('_s') ? this.wheels(this[n.slice(0, -2)]()) : this[n]()); },
  // a car that stands still: the body and its wheels in one piece
  wheels(g) { for (const x of [0, CAR.base]) for (const s of [1, -1]) g.wheel(x, s * .80, .31, .31, .2); return g; },
  // A rounded body. S: stations from back to front [x, underside, waist, top, half width at the waist, half width of the top].
  // kind(i, j) says what each panel is: j 0-2 lower side, 3 waist to roof, 4-5 top; leave out for paint.
  loft(g, S, kind = () => 0) {
    const P = S.map(([x, b, z, t, w, r]) => [[x, w * .86, b], [x, w * .98, b + .09], [x, w, mix(b, z, .62)], [x, w * .965, z], [x, r, Math.max(z + .004, t - .06)], [x, r * .68, t], [x, 0, t + .014]]), n = S.length, GL = rgb('#1c252c'), PT = rgb('#888888');
    const at = (i, j) => j > 6 ? [P[i][5][0], -P[i][5][1], P[i][5][2]] : P[i][j], d = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nor = (i, j, s) => { const v = norm(cross(d(at(i, j + 1), at(i, Math.max(0, j - 1))), d(at(Math.min(n - 1, i + 1), j), at(Math.max(0, i - 1), j)))); return [v[0], v[1] * s, v[2]]; };
    for (const s of [1, -1]) for (let i = 0; i < n - 1; i++) for (let j = 0; j < 6; j++) { const gl = kind(i, j), q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; for (const k of [0, 1, 2, 0, 2, 3]) { const [a, b] = q[k], p = at(a, b); g.v([p[0], p[1] * s, p[2]], nor(a, b, s), gl ? GL : PT, gl ? MAT.glass : MAT.paint); } }
    for (const [i, x] of [[0, -1], [n - 1, 1]]) { const ring = [...P[i], ...P[i].slice(0, 6).reverse().map(p => [p[0], -p[1], p[2]])]; for (let k = 1; k < ring.length - 1; k++) g.tri(ring[0], ring[k], ring[k + 1], '#888888', MAT.paint, [x, 0, 0]); }
    return g;
  },
  // a car body without wheels: rear is how far it goes behind the back axle, roof where the roof ends, up raises it
  body(rear = .77, roof = -.2, up = 1, wide = 1) {
    const g = new Geo(), k = rear - .77, Z = z => .31 + (z - .31) * up, S = [[-.77 - k, .36, .66, .68, .72, .5], [-.74 - k, .26, .86, .90, .82, .6], [-.67 - k, .22, .95, 1.02, .86, .64], [roof, .20, .96, 1.43, .885, .64], [.45, .19, .96, 1.485, .89, .66], [1.08, .19, .95, 1.46, .89, .65], [1.98, .19, .92, .975, .885, .68], [2.65, .20, .85, .915, .87, .62], [3.08, .23, .75, .80, .82, .55], [3.27, .28, .62, .66, .72, .45], [3.34, .36, .52, .54, .62, .38]].map(q => [q[0], Z(q[1]), Z(q[2]), Z(q[3]), q[4] * wide, q[5] * wide]);
    this.loft(g, S, (i, j) => j > 3 ? i === 2 || i === 5 : j === 3 && (i === 3 || i === 4 || i === 5)); const K = '#15181a', P = MAT.paint, X = -.785 - k;
    for (const s of [1, -1]) {
      const W = s * .885 * wide, pil = (x0, x1, w) => g.quad([x0, W * .968, Z(.955)], [x0 + w, W * .968, Z(.955)], [x1 + w, s * .668 * wide, Z(1.425)], [x1, s * .668 * wide, Z(1.425)], '#888888', P);
      pil(.5, .5, .09); g.bar([1.98, s * .72 * wide, Z(.93)], [1.08, s * .655 * wide, Z(1.41)], .03, '#888888', P); g.bar([roof, s * .645 * wide, Z(1.38)], [1.1, s * .655 * wide, Z(1.415)], .025, K);
      for (const x of [0, CAR.base]) for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI, b = (i + 1) / 12 * Math.PI, y = W * 1.004, pt = (t, r) => [x + Math.cos(t) * r, y, .31 + Math.sin(t) * r]; g.quad(pt(a, 0), pt(a, .385), pt(b, .385), pt(b, 0), K, 0, [0, s, 0]); }
      g.box(1.25, W * 1.0, Z(.30), 1.6, .02, .07, K); g.box(1.8, s * .98 * wide, Z(.94), .13, .2, .14, '#888888', P); g.box(.95, W * .995, Z(.8), .16, .02, .03, K); g.box(1.25, W * .99, Z(.50), 1.9, .012, .02, '#33383c');
      this.lamp(g, X, s * .68 * wide, Z(.64), .2, .22, MAT.brake, '#8f1414'); this.lamp(g, X, s * .53 * wide, Z(.70), .09, .12, s > 0 ? MAT.left : MAT.right, '#b86a12'); this.lamp(g, X, s * .44 * wide, Z(.70), .08, .1, MAT.rev, '#d5d5d5');
      g.quad([3.15, s * .81 * wide, Z(.60)], [3.355, s * .50 * wide, Z(.56)], [3.315, s * .48 * wide, Z(.68)], [3.12, s * .79 * wide, Z(.745)], '#dfe6ea', MAT.head); g.quad([2.92, s * .875 * wide, Z(.64)], [3.14, s * .825 * wide, Z(.61)], [3.1, s * .81 * wide, Z(.71)], [2.92, s * .86 * wide, Z(.72)], '#c9781a', s > 0 ? MAT.left : MAT.right);
      g.box(1.8, s * 1.085 * wide, Z(.98), .1, .012, .05, '#c9781a', s > 0 ? MAT.left : MAT.right);
    }
    this.lamp(g, X - .004, 0, Z(.50), .52, .12, 0, '#f2c81a'); g.box(X + .02, 0, Z(.34), .05, 1.4 * wide, .1, K); this.lamp(g, X, 0, Z(.62), .5, .05, 0, '#2a2e31'); this.lamp(g, 3.36, 0, Z(.36), .52, .11, 0, '#f3f3f0'); this.lamp(g, 3.352, 0, Z(.28), 1.0, .07, 0, K); this.lamp(g, 3.352, 0, Z(.49), .78, .07, 0, K); g.bar([-.5 - k, -.45, Z(1.2)], [-.6 - k, .1, Z(1.09)], .012, K);
    return g;
  },
  estate() { return this.body(.95, -.62); }, suv() { return this.body(.80, -.42, 1.13, 1.03); },
  // body sections: [x, bottom, top, half width]; joined along x
  hull(g, S, m = MAT.paint, col = '#888888') {
    for (let i = 0; i < S.length - 1; i++) { const [a, b, c, d] = S[i], [e, f, h, k] = S[i + 1]; for (const s of [1, -1]) { g.quad([a, s * d, b], [e, s * k, f], [e, s * k, (f + h) / 2], [a, s * d, (b + c) / 2], col, m); g.quad([a, s * d, (b + c) / 2], [e, s * k, (f + h) / 2], [e, s * k * .95, h], [a, s * d * .95, c], col, m); } g.quad([a, -d * .95, c], [e, -k * .95, h], [e, k * .95, h], [a, d * .95, c], col, m); }
    for (const [q, n] of [[S[0], -1], [S[S.length - 1], 1]]) g.quad([q[0], -q[3], q[1]], [q[0], q[3], q[1]], [q[0], q[3] * .95, q[2]], [q[0], -q[3] * .95, q[2]], col, m, [n, 0, 0]);
  },
  lamp(g, x, y, z, w, h, m, col) { const s = x < 1 ? -1 : 1; g.quad([x, y - w / 2, z], [x, y + w / 2, z], [x, y + w / 2, z + h], [x, y - w / 2, z + h], col, m, [s, 0, 0]); },
  car() { return this.body(); },
  lplate() { const g = new Geo(); for (const [x, s, z] of [[-.78, -1, .72], [3.0, 1, .80]]) { const Y = s < 0 ? -.12 : .45; if (s < 0) { g.quad([x, Y - .12, z], [x, Y + .12, z], [x, Y + .12, z + .2], [x, Y - .12, z + .2], '#ffffff', 5, [s, 0, 0]); g.box(x - .004, Y + .04, z + .03, .006, .035, .14, '#d4121a', 5); g.box(x - .004, Y - .015, z + .03, .006, .11, .035, '#d4121a', 5); } else { g.quad([x - .1, Y - .12, z + .03], [x + .1, Y - .12, z], [x + .1, Y + .12, z], [x - .1, Y + .12, z + .03], '#ffffff', 5, [0, 0, 1]); g.quad([x - .08, Y + .02, z + .04], [x + .08, Y + .02, z + .01], [x + .08, Y + .06, z + .01], [x - .08, Y + .06, z + .04], '#d4121a', 5, [0, 0, 1]); g.quad([x - .08, Y - .07, z + .04], [x - .045, Y - .07, z + .035], [x - .045, Y + .06, z + .035], [x - .08, Y + .06, z + .04], '#d4121a', 5, [0, 0, 1]); } } return g; },
  fwheel() { return new Geo().wheel(0, 0, 0, .31, .2); },
  // What the driver sees of their own car. Driver's eye is near (1.0, -0.36, 1.16).
  cabin() {
    const g = new Geo(), k = '#23272b', d = '#2d3236';
    g.quad([2.12, -.8, .93], [2.12, .8, .93], [1.62, .8, .93], [1.62, -.8, .93], k, 0, [0, 0, 1]); g.quad([1.62, -.8, .93], [1.62, .8, .93], [1.55, .8, .55], [1.55, -.8, .55], d, 0, [-1, 0, .3]);
    g.box(1.66, -.36, .93, .2, .42, .06, '#1a1d20'); g.box(1.6, 0, .72, .03, .3, .17, '#0f2733', 5);
    for (const s of [1, -1]) {
      g.bar([2.12, s * .79, .93], [1.22, s * .61, 1.47], .035, k); g.bar([.66, s * .79, .9], [.66, s * .61, 1.47], .05, k); g.bar([-.6, s * .78, .93], [-.26, s * .6, 1.45], .08, k);
      g.quad([2.1, s * .8, .93], [-.6, s * .8, .93], [-.6, s * .8, .3], [2.1, s * .8, .3], d, 0, [0, -s, 0]); g.bar([2.1, s * .8, .93], [-.6, s * .8, .93], .03, k);
      g.box(.52, s * .36, .95, .1, .28, .2, '#3a3f44'); g.box(.45, s * .36, .4, .14, .46, .55, '#3a3f44');
      g.box(1.83, s * .97, .86, .10, .2, .16, '#888888', MAT.paint); g.quad([1.775, s * .875, .87], [1.775, s * 1.065, .87], [1.775, s * 1.065, 1.01], [1.775, s * .875, 1.01], '#8fa3b2', MAT.glass, [-1, 0, 0]);
    }
    g.quad([1.25, -.62, 1.46], [1.25, .62, 1.46], [-.28, .62, 1.44], [-.28, -.62, 1.44], '#55595c', 0, [0, 0, -1]); g.box(1.23, 0, 1.43, .08, 1.24, .05, k); g.box(-.28, 0, 1.40, .1, 1.2, .06, k); g.quad([-.62, -.78, .92], [-.62, .78, .92], [.0, .78, .92], [.0, -.78, .92], k, 0, [0, 0, 1]);
    return g;
  },
  bonnet() { const g = new Geo(); this.hull(g, [[2.1, .2, .93, .87], [2.85, .22, .83, .84], [3.2, .26, .72, .78], [3.32, .34, .58, .70]]); return g; },
  // ring in the y-z plane, turned by the renderer
  steer() {
    const g = new Geo(), R = .185, r = .016, n = 28, m = 6, P = (i, j) => { const a = i / n * 6.2832, b = j / m * 6.2832, q = R + r * Math.cos(b); return [r * Math.sin(b), q * Math.cos(a), q * Math.sin(a)]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) g.quad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), i === 6 || i === 7 ? '#ffd200' : '#14171a', i === 6 || i === 7 ? 5 : 0);
    for (const a of [0, 3.1416, 4.712]) g.bar([0, 0, 0], [0, Math.cos(a) * R, Math.sin(a) * R], .016, '#2c3135'); g.box(0, 0, -.045, .03, .11, .09, '#2c3135'); return g;
  },
  van() {
    const g = new Geo(), K = '#15181a'; this.loft(g, [[-.97, .34, 1.15, 2.1, .95, .86], [-.9, .3, 1.16, 2.2, .99, .9], [1.85, .28, 1.16, 2.24, 1.0, .9], [2.4, .28, 1.15, 2.08, 1.0, .86], [3.0, .28, 1.08, 1.17, .98, .78], [3.5, .3, .92, .99, .92, .64], [3.74, .36, .68, .72, .8, .5]], (i, j) => i === 3 && j > 2 || i === 2 && j === 3);
    for (const s of [1, -1]) { for (const x of [0, 2.95]) { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI, b = (i + 1) / 12 * Math.PI, pt = (t, r) => [x + Math.cos(t) * r, s * 1.005, .34 + Math.sin(t) * r]; g.quad(pt(a, 0), pt(a, .42), pt(b, .42), pt(b, 0), K, 0, [0, s, 0]); } g.wheel(x, s * .92, .34, .34, .22); } g.box(1.45, s * 1.003, .34, 2.0, .02, .09, K); g.bar([3.0, s * .9, 1.12], [2.4, s * .86, 2.03], .04, '#888888', MAT.paint); g.box(2.75, s * 1.1, 1.2, .14, .2, .26, K); this.lamp(g, -.985, s * .85, .9, .16, .36, MAT.brake, '#8f1414'); this.lamp(g, -.985, s * .85, .7, .16, .16, s > 0 ? MAT.left : MAT.right, '#b86a12'); g.quad([3.5, s * .88, .66], [3.76, s * .5, .60], [3.72, s * .5, .74], [3.45, s * .88, .88], '#dfe6ea', MAT.head); g.box(3.4, s * .93, .72, .2, .06, .1, '#c9781a', s > 0 ? MAT.left : MAT.right); g.quad([-.982, s * .12, 1.3], [-.982, s * .72, 1.3], [-.95, s * .7, 1.95], [-.95, s * .12, 1.95], '#1c252c', MAT.glass); }
    this.lamp(g, -.99, 0, .5, .52, .12, 0, '#f2c81a'); g.box(-.985, 0, .66, .012, .03, 1.35, '#3a3f43'); g.box(-.95, 0, .3, .1, 1.7, .12, K); this.lamp(g, 3.76, 0, .42, .52, .11, 0, '#f3f3f0'); this.lamp(g, 3.755, 0, .56, .8, .09, 0, K); return g;
  },
  bus() {
    const g = new Geo(); this.hull(g, [[-2.6, .35, 2.95, 1.22], [7.4, .3, 2.95, 1.22], [7.65, .35, 2.8, 1.18]]);
    for (const s of [1, -1]) { for (let x = -2.2; x < 6.8; x += 1.5) g.quad([x, s * 1.235, 1.35], [x + 1.35, s * 1.235, 1.35], [x + 1.35, s * 1.185, 2.45], [x, s * 1.185, 2.45], '#26323b', MAT.glass); g.wheel(0, s * 1.12, .48, .48, .28); g.wheel(5.6, s * 1.12, .48, .48, .28); this.lamp(g, -2.61, s * 1.0, .9, .22, .3, MAT.brake, '#a01515'); this.lamp(g, -2.61, s * 1.0, 1.25, .22, .2, s > 0 ? MAT.left : MAT.right, '#b86a12'); this.lamp(g, 7.66, s * .9, .6, .3, .2, MAT.head, '#dfe6ea'); }
    g.quad([7.665, -1.05, 1.2], [7.665, 1.05, 1.2], [7.66, 1.05, 2.4], [7.66, -1.05, 2.4], '#26323b', MAT.glass); this.lamp(g, 7.67, 0, 2.5, 1.5, .28, 5, '#ffb52e'); this.lamp(g, -2.61, 0, 1.6, 1.8, .9, MAT.glass, '#26323b'); return g;
  },
  lorry() {
    const g = new Geo(); g.box(1.6, 0, .95, 7.0, 2.45, 2.7, '#e6e8e8'); g.box(2.6, 0, .6, 8.6, .9, .35, '#33373a'); this.hull(g, [[5.4, .45, 3.0, 1.2], [7.2, .45, 2.9, 1.2]]);
    g.quad([7.21, -1.05, 1.6], [7.21, 1.05, 1.6], [7.2, 1.02, 2.6], [7.2, -1.02, 2.6], '#26323b', MAT.glass);
    for (const s of [1, -1]) { for (const x of [-.6, .5, 6.2]) g.wheel(x, s * 1.08, .5, .5, .3); g.quad([6.1, s * 1.215, 1.6], [7.0, s * 1.215, 1.6], [7.0, s * 1.17, 2.5], [6.1, s * 1.17, 2.5], '#26323b', MAT.glass); this.lamp(g, -1.92, s * 1.0, 1.0, .3, .2, MAT.brake, '#a01515'); this.lamp(g, -1.92, s * .7, 1.0, .2, .2, s > 0 ? MAT.left : MAT.right, '#b86a12'); this.lamp(g, -1.92, s * .5, 1.0, .14, .18, MAT.rev, '#d5d5d5'); this.lamp(g, 7.22, s * .9, .7, .3, .2, MAT.head, '#dfe6ea'); } return g;
  },
  tractor() { const g = new Geo(); g.box(1.5, 0, .7, 2.0, .8, .75, '#888888', MAT.paint); g.box(.3, 0, 1.0, 1.2, 1.2, .5, '#888888', MAT.paint); g.box(.3, 0, 1.5, 1.15, 1.15, 1.0, '#26323b', MAT.glass); g.box(.3, 0, 2.5, 1.3, 1.3, .1, '#888888', MAT.paint); for (const s of [1, -1]) { g.wheel(0, s * .85, .8, .8, .45, '#17191b', '#d9b23a'); g.wheel(2.0, s * .7, .48, .48, .3, '#17191b', '#d9b23a'); this.lamp(g, -.35, s * .5, 1.3, .15, .12, MAT.brake, '#a01515'); } g.tube(.3, 0, 2.6, .09, .08, .16, '#ffa41c', 5); return g; },
  person() { const g = new Geo(), t = g.d; g.tube(0, 0, .78, .17, .185, .16, '#2c3138', 0, 10).tube(0, 0, .9, .185, .225, .36, '#888888', MAT.skin2, 10).tube(0, 0, 1.26, .225, .11, .18, '#888888', MAT.skin2, 10); for (let i = 0; i < t.length; i += 10) t[i] *= .66; g.tube(0, 0, 1.4, .055, .055, .1, '#c99373', 0, 8); g.ball(.015, 0, 1.585, .105, '#c99373', 0, 10, 1.2); g.ball(-.02, 0, 1.63, .112, '#33241b', 0, 10, 1.0); return g; },
  leg() { return new Geo().tube(0, 0, -.44, .062, .085, .46, '#888888', MAT.skin2, 8).tube(.005, 0, -.82, .045, .062, .40, '#888888', MAT.skin2, 8).box(.05, 0, -.86, .26, .09, .07, '#1b1b1b'); },
  arm() { return new Geo().tube(0, 0, -.3, .045, .06, .32, '#888888', MAT.skin2, 7).tube(.02, 0, -.54, .035, .045, .26, '#888888', MAT.skin2, 7).ball(.03, 0, -.57, .045, '#c99373', 0, 6); },
  // one leg of an animal, a metre long, and one half of a cyclist's leg
  hoof() { return new Geo().bar([0, 0, 0], [.03, 0, -.5], .055, '#888888', MAT.skin2).bar([.03, 0, -.5], [0, 0, -1], .038, '#888888', MAT.skin2); }, shin() { return new Geo().tube(0, 0, -.45, .05, .07, .46, '#888888', MAT.skin2, 7); },
  rider(g, x, z, legs = true) { g.bar([x, 0, z], [x + .32, 0, z + .5], .13, '#888888', MAT.paint); g.ball(x + .42, 0, z + .68, .12, '#c99373', 0, 8, 1.1); g.ball(x + .41, 0, z + .74, .14, '#f4f4f4', 0, 8, .8); for (const s of [1, -1]) { g.bar([x + .3, s * .17, z + .45], [x + .62, s * .22, z + .16], .04, '#888888', MAT.paint); if (!legs) continue; g.bar([x, s * .1, z], [x + .34, s * .12, z - .18], .065, '#222831'); g.bar([x + .34, s * .12, z - .18], [x + .2, s * .12, z - .6], .05, '#222831'); } },
  cyclist() { const g = new Geo(), c = '#d23b2a'; g.wheel(0, 0, .34, .34, .035, '#17191b', '#c9ced1', 18); g.wheel(1.02, 0, .34, .34, .035, '#17191b', '#c9ced1', 18); g.bar([0, 0, .34], [.42, 0, .3], .02, c); g.bar([.42, 0, .3], [.25, 0, .88], .02, c); g.bar([.42, 0, .3], [.88, 0, .82], .02, c); g.bar([.3, 0, .78], [.88, 0, .82], .02, c); g.bar([1.02, 0, .34], [.86, 0, .98], .02, c); g.bar([.9, -.24, .98], [.9, .24, .98], .018, '#222222'); g.box(.24, 0, .88, .25, .13, .05, '#222222'); this.rider(g, .26, .95, false); this.lamp(g, -.05, 0, .75, .06, .06, 5, '#ff2a1a'); return g; },
  motorbike() { const g = new Geo(); g.wheel(0, 0, .32, .32, .15); g.wheel(1.42, 0, .32, .32, .13); g.box(.7, 0, .35, .75, .26, .35, '#33383c'); g.box(.85, 0, .7, .5, .3, .2, '#888888', MAT.paint); g.box(.2, 0, .72, .7, .24, .1, '#1c1f22'); g.bar([1.42, 0, .32], [1.15, 0, .98], .04, '#9aa0a5'); g.bar([1.12, -.34, 1], [1.12, .34, 1], .02, '#222222'); g.ball(1.3, 0, .86, .1, '#fff6d8', 5); this.rider(g, .32, .8); this.lamp(g, -.2, 0, .72, .16, .08, MAT.brake, '#a01515'); return g; },
  horse() { const g = new Geo(), c = '#6b4426'; g.bar([0, 0, 1.2], [1.35, 0, 1.22], .27, c); g.bar([1.35, 0, 1.3], [1.8, 0, 1.85], .14, c); g.bar([1.75, 0, 1.88], [2.15, 0, 1.68], .1, c); g.bar([1.3, 0, 1.5], [1.72, 0, 2.0], .05, '#2a1a10'); g.bar([-.2, 0, 1.35], [-.42, 0, .7], .05, '#2a1a10'); g.box(.65, 0, 1.45, .4, .36, .08, '#2a1a10'); g.tube(.62, 0, 1.5, .16, .2, .55, '#d8ff3a', 5, 8); g.ball(.66, 0, 2.24, .13, '#c99373'); g.ball(.65, 0, 2.3, .15, '#1b1b1b', 0, 8, .8); for (const s of [1, -1]) { g.bar([.6, s * .2, 1.55], [.75, s * .33, .95], .07, '#e8e2d0'); g.bar([.64, s * .2, 1.95], [1.1, s * .1, 1.65], .045, '#d8ff3a', 5); } return g; },
  deer() { const g = new Geo(), c = '#8d5f38'; g.bar([0, 0, .85], [.85, 0, .9], .17, c); g.bar([.85, 0, .95], [1.1, 0, 1.4], .08, c); g.bar([1.08, 0, 1.42], [1.34, 0, 1.34], .07, c); for (const s of [1, -1]) { g.bar([1.1, s * .05, 1.48], [1.0, s * .22, 1.85], .018, '#d8c7a5'); } g.ball(-.16, 0, .95, .08, '#f0ead8'); return g; },
  dog() { const g = new Geo(), c = '#c08a4a'; g.bar([0, 0, .42], [.5, 0, .44], .11, c); g.ball(.66, 0, .6, .11, c); g.bar([.7, 0, .57], [.84, 0, .54], .05, c); g.bar([-.1, 0, .5], [-.28, 0, .68], .03, c); return g; },
  football() { return new Geo().ball(0, 0, .14, .14, '#f4f4f4', 0, 10); },
  cone() { return new Geo().box(0, 0, 0, .36, .36, .04, '#222222').tube(0, 0, .04, .14, .03, .68, '#ff5a1f', 0, 10).tube(0, 0, .3, .105, .08, .12, '#ffffff', 0, 10); },
  door() { return new Geo().box(-.5, 0, .3, 1.0, .06, .65, '#888888', MAT.paint).box(-.5, 0, .95, .85, .04, .42, '#26323b', MAT.glass); },
  bluelight() { return new Geo().box(1.6, 0, 2.2, .3, 1.5, .14, '#2d7bff', 5); },
  cross() { const g = new Geo(); for (const s of [1, -1]) { g.box(.8, s * 1.0, 1.05, 2.6, .03, .28, '#1f9d4d'); } g.box(-.98, 0, 1.0, .02, 1.6, .25, '#1f9d4d'); return g; },
  ghost() { const g = new Geo(); return g; }
};
