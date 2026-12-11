// The lesson videos on the road. Each builds its own street, a route for your car, other road users, and the steps shown as captions.
// In "keys", 3.5 means halfway through the fourth step, so everyone stays in time with your car.
'use strict';
const Q = Math.PI / 2, LANE = 1.65;
const parked = (x, y, h = 0, paint = 'silver', type = 'car') => ({ type, x, y, h, paint });
const Sets = {
  straight(w, o = {}) {
    const half = o.half || 3.3, x0 = o.x0 == null ? -60 : o.x0, x1 = o.x1 || 90, r = Path.line([[x0, 0], [x1, 0]]);
    w.base(x0 - 20, -60, x1 + 20, 60); w.road(r, { half, centre: o.centre }); w.street(r, { off: half + 2.2, kind: o.kind, skip: o.skip || [] }); return r;
  },
  // main road along x with side roads up (+1) and / or down (-1)
  junction(w, arms, o = {}) {
    const half = 3.3, main = Path.line([[-70, 0], [70, 0]]); w.base(-90, -80, 90, 80); w.road(main, { marks: [[0, 64], [76, 140]] }); if (!o.lights) w.dashes(main, 0, 1, 1, .1, 66, 74);
    w.street(main, { skip: arms.map(a => [60, 80, a]) });
    for (const a of arms) {
      const r = Path.line([[0, a * half * .5], [0, a * 70]]); w.road(r, { marks: [[half + 2.2, 68]] }); w.strip(L.road, main, -half, half, COL.road, MAT.asphalt, 60, 80); w.street(r, { from: 20, lamps: false, garden: 4 });
      for (const s of [1, -1]) w.corner(s * half, a * half, s, a, 4.5);
      w.giveWay(0, a * (half + .1), -a * Q, half, o.lights); if (!o.lights) w.sign(a * (half + .7), a * (half + 5), -a * Q, 'giveway');
    }
    return main;
  },
  roundabout(w) {
    const R = 14.5, r = 6.5; w.base(-90, -80, 90, 80);
    for (const [dx, dy] of [[0, -1], [-1, 0], [0, 1], [1, 0]]) { const a = Path.line([[dx * 8, dy * 8], [dx * 75, dy * 75]]); w.road(a, { marks: [[18, 67]], half: 3.6 }); w.street(a, { from: 26, off: 5.8, lamps: false }); }
    w.disc(L.walk, 0, 0, R + 2.2, COL.walk, MAT.slab); w.disc(L.kerb, 0, 0, R + .16, COL.kerb); w.disc(L.road, 0, 0, R, COL.road, MAT.asphalt);
    for (const a of [-Q, 0, Q, Math.PI]) {
      const c = Math.cos(a), s = Math.sin(a), F = w.loc(0, 0, a); w.pRect(L.road, F, 8, -3.6, R + 5, 3.6, COL.road, MAT.asphalt);
      for (const e of [1, -1]) { const P = (d, b) => F(d, e * b); w.poly(L.road, [P(13.2, 3.5), P(R + 3.2, 3.6), P(R + .8, 4.6), P(13.2, 6.2)], COL.road, MAT.asphalt); }
      w.giveWay(c * (R + .3), s * (R + .3), a + Math.PI, 3.6); w.sign(Math.cos(a + .2) * 5.6, Math.sin(a + .2) * 5.6, a + Math.PI, 'keepleft', .5);
    }
    w.disc(L.mark, 0, 0, r + .25, COL.kerb); w.disc(L.top, 0, 0, r, COL.grass, MAT.grass); w.tree(-1.5, 1, .8); w.tree(2, -1.6, .65);
  },
  carpark(w) {
    w.base(-60, -50, 70, 50); w.rect(L.road, -26, -10, 36, 10, '#63676a', MAT.asphalt);
    for (const s of [1, -1]) { for (let x = -24; x <= 33.7; x += 2.4) w.rect(L.mark, x - .05, s * 3.2, x + .05, s * 8.0, COL.white); w.rect(L.kerb, -26, s * 8.1, 36, s * 8.25, COL.kerb); w.rect(L.kerb, -26, s * 8.25, 36, s * 10, COL.walk, MAT.slab); }
    w.arrow(-14, 0, 0); w.arrow(24, 0, 0); for (let x = -20; x < 36; x += 9) { w.tree(x, 13 + w.rnd() * 3, .8); w.tree(x + 4, -13 - w.rnd() * 3, .8); }
    w.solid.box(5, 27, 0, 44, 14, 6, '#c9c2b4', 0); w.solid.box(5, 19.9, 3.6, 44, .3, 1.4, '#00703c', 0); w.solid.box(5, 19.8, .2, 14, .2, 3, '#34444f', MAT.glass);
  },
  dual(w, o = {}) { // two or three lanes each way along x; ours is heading +x with the left lane uppermost
    const n = o.lanes || 2, W = 3.65, x1 = o.x1 || 700, y1 = n * W, r = Path.line([[-60, 0], [x1, 0]]), out = n === 3 ? 4 : 1; w.base(-100, -90, x1 + 60, 90);
    w.strip(L.road, r, 0, y1 + out, COL.road, MAT.asphalt); w.strip(L.road, r, -4, -4 - y1 - out, COL.road, MAT.asphalt); w.strip(L.walk, r, -4, 0, '#7f8f62', MAT.grass);
    for (const [a, s] of [[0, 1], [-4, -1]]) {
      w.strip(L.mark, r, a + s * .25, a + s * .4, COL.white); const e = a + s * y1, edge = (p, q) => w.strip(L.mark, r, e, e + s * .15, COL.white, 0, p, q);
      if (o.gaps && s > 0) { let from = 0; for (const g of o.gaps) { edge(from, g[0] + 60); from = g[1] + 60; } edge(from, r.len); } else edge(0, r.len);
      for (let i = 1; i < n; i++) w.dashes(r, a + s * i * W, 2, 7, .13);
    }
    for (let x = -50; x < x1; x += 7) { w.solid.box(x, -2, .45, 7, .12, .3, '#a9b0b5'); w.solid.box(x, -2, 0, .12, .12, .6, '#8a9094'); }
    for (let x = -50; x < x1; x += 9) { if (w.rnd() > .35) w.tree(x, y1 + 16 + w.rnd() * 20 + (o.slip ? o.slip(x) : 0), 1 + w.rnd() * .6); if (w.rnd() > .35) w.tree(x, -y1 - 14 - w.rnd() * 20, 1 + w.rnd() * .6); } return r;
  }
};

const Clips = {
  moveoff: { title: 'Moving off and pulling up', view: { follow: 22, lead: 7, lockY: 0 }, build(w) {
    Sets.straight(w, { x1: 130 }); const K = 2.1, path = Path.weave([[-20, K], [-17, K], [-3, LANE - .1], [60, LANE - .1], [74, K + .02], [80, K + .02]]);
    return { path, actors: [{ type: 'car', paint: 'red', path: Path.weave([[-95, LANE], [-60, LANE], [-36, -.6], [-4, -.6], [18, LANE], [70, LANE], [84, -.7], [102, -.7], [116, LANE], [150, LANE]]), keys: [[0, 0], [2, 40], [2.9, 112], [4, 240]] }, parked(95, K, 0, 'white'), { type: 'person', paint: 'teal', path: Path.line([[10, 4.6], [40, 4.6]]), keys: [[0, 0], [7.9, 30]] }], steps: [
      { t: 'Car ready: first gear, clutch to the biting point. Handbrake still on.', hold: 3 },
      { t: 'All-round check, starting over your left shoulder and finishing over your right.', look: 'around', hold: 4.5 },
      { t: 'A car is coming up behind. Wait for it. Never make anyone slow down for you.', look: 'mirror-r', hold: 3.2 },
      { t: 'Clear now. Signal right if it helps anyone, then one last look in the right blind spot.', look: 'blind-r', sig: 'R', hold: 2.6 },
      { t: 'Handbrake off, ease the clutch up and steer out gently. Cancel the signal.', to: 22, v: 5, end: 5, sig: 'R', a: 1 },
      { t: 'Build speed, change up, and settle in the middle of your lane.', to: 52, v: 11, end: 11, a: 1.6 },
      { t: 'To pull up: pick a safe, legal place. Interior mirror, left mirror, signal left.', look: 'mirror-l', sig: 'L', to: 76, v: 11, end: 8 },
      { t: 'Ease off, brake gently and steer in to finish close to the kerb and parallel to it.', sig: 'L', to: path.len, v: 8, hold: 1, b: 1.5 },
      { t: 'Handbrake on, neutral, cancel the signal. Feet can come off the pedals.', hold: 3 }] };
  } },
  leftturn: { title: 'Turning left into a side road', view: { x: -8, y: 5, w: 52, h: 32 }, build(w) {
    Sets.junction(w, [1]); const path = Path.line([[-44, LANE], [-LANE, LANE, 5.2], [-LANE, 34]]);
    return { path, actors: [{ type: 'person', paint: 'red', path: Path.line([[9, 6.4], [-9, 6.4]]), keys: [[0, 0], [2, 1.5], [3.2, 5], [4.1, 13], [6, 18]] }, { type: 'car', paint: 'silver', path: Path.line([[70, -LANE], [-70, -LANE]]), keys: [[0, 10], [6, 140]] }], steps: [
      { v0: 12, t: 'Mirrors: interior first, then left. A cyclist could be coming up on that side.', look: 'mirror-l', to: 10, v: 8.5, end: 8, b: 1 },
      { t: 'Signal left in good time, once you are sure it will not confuse anyone.', sig: 'L', to: 21, v: 8, end: 6, b: 1.2 },
      { t: 'Position: stay left, about a metre from the kerb. Brake, then change down to second.', sig: 'L', to: 31, v: 6, end: 3, b: 1 },
      { t: 'Look into the side road. Someone is crossing, so stop and give way to them.', look: 'left', sig: 'L', to: 35, v: 3, hold: 4.4 },
      { t: 'Crossing clear and left mirror clear. Follow the kerb round without cutting it or swinging wide.', look: 'left', glance: .5, sig: 'L', to: 50, v: 3.4, end: 3.4 },
      { t: 'Straighten up, check the interior mirror for what is now behind, and build speed.', look: 'mirror-c', to: path.len, v: 8, end: 8 }] };
  } },
  rightturn: { title: 'Turning right into a side road', view: { x: -6, y: -5, w: 54, h: 34 }, build(w) {
    Sets.junction(w, [-1]); const y = 1.02, path = Path.join([Path.weave([[-50, LANE], [-38, LANE], [-20, y], [-12, y]]), Path.line([[-12, y], [LANE, y, 4.6], [LANE, -34]])]), on = (p, x, keys, gone) => ({ type: 'car', paint: p, path: Path.line([[x, -LANE], [-78, -LANE]]), keys, show: [0, gone] });
    return { path, actors: [on('white', 75, [[0, 0], [3, 40], [3.7, 78], [5, 148], [6, 153]], 5), on('green', 88, [[0, 0], [3, 27], [3.95, 105], [5, 143], [6, 166]], 5.9)], steps: [
      { v0: 12, t: 'Mirrors: interior, then right, in case anyone is overtaking.', look: 'mirror-r', to: 12, v: 11, end: 9 },
      { t: 'Signal right, then move up to just left of the centre line.', sig: 'R', to: 28, v: 9, end: 6, b: 1.2 },
      { t: 'Slow down and change to second. Look right into the road you are joining.', look: 'right', sig: 'R', to: 41, v: 6, end: 3.5, b: 1.2 },
      { t: 'Stop before the middle of the junction. Give way to oncoming traffic.', sig: 'R', to: 45.2, v: 3.5, hold: 6 },
      { t: 'Safe gap and nobody crossing. Turn without cutting the corner.', look: 'right', sig: 'R', to: 59, v: 3.6, end: 3.6 },
      { t: 'Settle on the left, check the interior mirror and build speed.', look: 'mirror-c', to: path.len, v: 8, end: 8 }] };
  } },
  emergeleft: { title: 'Emerging left from a T-junction', view: { x: -7, y: -5, w: 52, h: 33 }, build(w) {
    Sets.junction(w, [-1]); const path = Path.line([[-LANE, -38], [-LANE, -LANE, 5], [-44, -LANE]]);
    return { path, actors: [{ type: 'car', paint: 'red', path: Path.weave([[75, -LANE], [67, -LANE], [56, .1], [28, .1], [12, -LANE], [-88, -LANE]]), keys: [[0, 0], [2, 30], [3.35, 85], [4, 150]], show: [0, 4] }, { type: 'cyclist', paint: 'hi', path: Path.line([[62, -2.5], [-90, -2.5]]), keys: [[0, 0], [2.9, 28], [3.95, 80], [4.6, 118], [6, 152]], show: [0, 6] }], steps: [
      { v0: 8, t: 'Give way sign ahead. Mirrors, then signal left.', look: 'mirror-l', sig: 'L', to: 13, v: 8, end: 6 },
      { t: 'Keep to the left and slow down. Plan to stop unless you can see it is clear.', sig: 'L', to: 25, v: 6, end: 3, b: 1.2 },
      { t: 'Stop just behind the broken lines. Handbrake if you will be waiting.', sig: 'L', to: 31, v: 3, hold: 1.2 },
      { t: 'Look right, left and right again. A car and then a cyclist are coming: let both go.', look: 'both', sig: 'L', hold: 7 },
      { t: 'Creep if parked cars or hedges block your view. Go when you would not make anyone slow down.', look: 'right', sig: 'L', glance: .5, to: 43, v: 3.2, end: 3.2 },
      { t: 'Cancel the signal, check the interior mirror and get up to the speed of the new road.', look: 'mirror-c', to: path.len, v: 6, end: 6 }] };
  } },
  emergeright: { title: 'Emerging right from a T-junction', view: { x: 7, y: -5, w: 52, h: 33 }, build(w) {
    Sets.junction(w, [-1]); const x = -1.02, path = Path.join([Path.line([[x - .4, -38], [x, -22, 60], [x, -12]]), Path.line([[x, -12], [x, LANE, 6], [46, LANE]])]);
    return { path, actors: [{ type: 'car', paint: 'white', path: Path.line([[75, -LANE], [-75, -LANE]]), keys: [[0, 0], [2, 36], [3.4, 90], [4, 130], [6, 150]] }, { type: 'motorbike', paint: 'red', path: Path.line([[-75, LANE], [95, LANE]]), keys: [[0, 0], [3, 20], [3.95, 98], [5, 160], [6, 170]] }], steps: [
      { v0: 8, t: 'Mirrors: interior and right. Signal right.', look: 'mirror-r', sig: 'R', to: 13, v: 8, end: 6 },
      { t: 'Move to just left of the centre line so others can pass on your left if there is room.', sig: 'R', to: 25, v: 6, end: 3, b: 1.2 },
      { t: 'Stop at the line. You must cross one stream of traffic and join another.', sig: 'R', to: 31, v: 3, hold: 1.4 },
      { t: 'Look right, left, right, and keep checking for motorcycles. They are easy to miss.', look: 'both', sig: 'R', hold: 6.5 },
      { t: 'Both ways clear. Drive forward, then turn right into the left-hand lane.', look: 'left', glance: .45, sig: 'R', to: 46, v: 4, end: 4 },
      { t: 'Mirror check, cancel the signal, and build speed briskly.', look: 'mirror-c', to: path.len, v: 8, end: 8 }] };
  } },
  crossroads: { title: 'Turning right at a crossroads', view: { x: 0, y: 0, w: 52, h: 33 }, build(w) {
    Sets.junction(w, [1, -1]); const y = 1.02, half = s => Path.curve([[-46, LANE], [-34, LANE], [-18, y], [-9, y], [-5.2, .7], [-1.4, -1.8], [.9, -5], [1.6, -9], [LANE, -16], [LANE, -38]].map(p => [p[0] * s, p[1] * s])), path = half(1);
    return { path, labels: [{ x: -15, y: -9, t: 'Nearside to nearside', u: [2, 4] }], actors: [{ type: 'car', paint: 'red', path: half(-1), keys: [[0, 0], [2, 28], [3, 41], [4.2, 41.1], [5, 56], [6, 80]], sig: [[0, 5, 'R']] }, { type: 'motorbike', paint: 'white', path: Path.line([[100, -2.5], [-75, -2.5]]), keys: [[0, 0], [3, 40], [3.95, 112], [5, 170]] }], steps: [
      { v0: 11, t: 'Mirrors, signal right, and move towards the centre line. Use the same routine as any right turn.', look: 'mirror-r', sig: 'R', to: 14, v: 10, end: 8 },
      { t: 'The red car opposite is turning right too. Try to make eye contact with the driver.', sig: 'R', to: 28, v: 8, end: 4.5, b: 1.2 },
      { t: 'You will pass left side to left side (nearside to nearside). It saves space, but that car hides oncoming traffic.', sig: 'R', to: 41, v: 4.5, hold: 2.6 },
      { t: 'Look past the red car. A motorcycle is coming through: wait for it.', sig: 'R', hold: 5 },
      { t: 'Clear. Check the road you are joining for people crossing, then complete the turn.', look: 'right', sig: 'R', to: 55, v: 3.4, end: 3.4 },
      { t: 'Where there is room, passing behind each other (offside to offside) gives a better view. Follow any road markings.', look: 'mirror-c', to: path.len, v: 6, end: 6 }] };
  } },
  lights: { title: 'Traffic lights', view: { follow: 30, lead: 10, lockY: 0 }, build(w) {
    Sets.junction(w, [1, -1], { lights: true }); const F = w.loc(-9.4, 0, 0); w.pRect(L.mark, F, -.35, .1, 0, 3.15, COL.white); w.pRect(L.mark, F, -4.6, .1, -4.35, 3.15, COL.white); w.pRect(L.tint, F, -4.35, .1, -.35, 3.2, COL.green, MAT.asphalt);
    const s1 = w.signal(-9, 4.1, 0), s2 = w.signal(9, 4.1, 0), path = Path.line([[-60, LANE], [56, LANE]]), keys = [[0, 'green'], [.8, 'amber'], [1.35, 'red'], [4, 'red amber'], [4.97, 'green']];
    return { path, lights: [{ ...s1, keys }, { ...s2, keys }], labels: [{ x: -11.6, y: 6.2, t: 'Cycle box', u: [1, 4] }], actors: [{ type: 'car', paint: 'red', path: Path.line([[LANE, 60], [LANE, -60]]), keys: [[1.7, 0], [2.6, 50], [3.4, 112]] }, { type: 'cyclist', paint: 'hi', path: Path.line([[-80, 2.3], [60, 2.3]]), keys: [[0, 34], [1, 58], [2, 68], [3, 68.4], [5, 68.5], [6, 74], [7, 122]] }, { type: 'person', paint: 'pink', path: Path.line([[-7.6, 5], [-7.6, -5]]), keys: [[2, 0], [2.3, .2], [3.6, 10]] }], steps: [
      { v0: 11, t: 'Green, but it may have been green for a while. Check your mirrors and be ready to stop.', look: 'mirror-c', to: 22, v: 11, end: 9.5 },
      { t: 'Amber means stop at the line, unless stopping might cause a crash.', to: 41, v: 9.5, end: 2, b: 2.4 },
      { t: 'Stop at the first white line. The box in front is for cyclists. Handbrake on.', to: 42.4, v: 2, hold: 3.6 },
      { t: 'In a queue, stop where you can see the tyres of the vehicle in front touching the road.', hold: 3.6 },
      { t: 'Red and amber together: get ready, but do not go. Check mirrors and look both ways.', look: 'both', hold: 3.4 },
      { t: 'Green: go only if the junction is clear. Give the cyclist time and space.', hold: 1.6, to: 42.41, v: 1 },
      { t: 'Follow at a safe distance until there is room to pass properly.', to: 84, v: 4.6, end: 4.6, a: .8 }] };
  } },
  boxjunction: { title: 'Yellow box junctions', view: { follow: 30, lead: 8, lockY: 0 }, build(w) {
    Sets.junction(w, [1, -1], { lights: true }); w.box(-3.3, -3.3, 3.3, 3.3); const path = Path.line([[-50, LANE], [40, LANE]]), far = Path.line([[-30, LANE], [100, LANE]]);
    return { path, labels: [{ x: 12, y: 6.6, t: 'No room here yet', u: [1, 2] }], actors: [{ type: 'car', paint: 'white', path: far, holdBrake: true, keys: [[0, 2], [1, 34.8], [2.75, 35], [4, 70], [5, 110]] }, { type: 'van', paint: 'blue', path: far, holdBrake: true, keys: [[0, 32], [1, 41.4], [2.4, 41.6], [4, 84], [5, 124]] }, { type: 'bus', paint: 'red', path: Path.line([[-LANE, -62], [-LANE, 62]]), keys: [[1.4, 0], [2, 24], [2.95, 88], [4, 120]] }], steps: [
      { v0: 9, t: 'Yellow criss-cross lines: do not enter unless your exit is clear.', to: 22, v: 9, end: 6.5 },
      { t: 'Traffic is queuing on the far side, so stop before the box even if your light is green.', to: 37.8, v: 6.5, hold: 2 },
      { t: 'Keeping it clear lets crossing traffic through, so everyone keeps moving.', look: 'both', hold: 6 },
      { t: 'There is space for your whole car beyond the box. Now go.', to: 60, v: 5, end: 5 },
      { t: 'The exception: you may wait in the box to turn right if only oncoming traffic is stopping you.', to: 72, v: 5, hold: 4 }] };
  } },
  rbleft: { title: 'Roundabout: turning left', view: { x: -8, y: -8, w: 58, h: 38 }, build(w) {
    Sets.roundabout(w); const path = Path.curve([[-1.9, -52], [-1.9, -34], [-2.0, -21], [-2.6, -15.8], [-5.6, -11.2], [-10.8, -6.2], [-15.8, -2.9], [-21, -2.0], [-32, -1.9], [-52, -1.9]]);
    return { path, actors: [{ type: 'car', paint: 'red', path: Path.curve([[52, -1.9], [32, -1.9], [20, -2.2], [14, -4.2], [9.6, -7.6], [3, -11.4], [-4, -11.2], [-10.4, -6.4], [-16, -2.8], [-22, -2], [-60, -1.9]]), keys: [[0, 0], [2, 24], [2.95, 66], [4, 108], [5, 126]], sig: [[2.5, 5, 'L']] }], steps: [
      { v0: 11, t: 'Read the sign early. First exit, going left: mirrors, signal left, left-hand lane.', look: 'mirror-l', sig: 'L', to: 16, v: 10, end: 7 },
      { t: 'Slow down and look to your right for traffic already on the roundabout.', look: 'right', sig: 'L', to: 28, v: 7, end: 3.4, b: 1.4 },
      { t: 'Give way to traffic from your right. The red car is signalling, but wait until you are sure.', look: 'right', sig: 'L', to: 32.6, v: 3, hold: 4 },
      { t: 'Clear. Go, keeping to the left all the way round.', sig: 'L', to: 56, v: 5, end: 5 },
      { t: 'Cancel the signal, check your mirrors and build speed.', look: 'mirror-c', to: path.len, v: 9, end: 9 }] };
  } },
  rbahead: { title: 'Roundabout: going straight ahead', view: { x: -3, y: 0, w: 62, h: 42 }, build(w) {
    Sets.roundabout(w); const path = Path.curve([[-1.9, -50], [-1.9, -34], [-2.2, -20], [-4.2, -14.6], [-9.2, -8.2], [-11.4, -2.2], [-11.4, 2.6], [-9.0, 8.4], [-4.2, 14.4], [-2.2, 20], [-1.9, 32], [-1.9, 50]]);
    return { path, labels: [{ x: -21, y: -9, t: '1st exit', u: [3, 3] }, { x: -11, y: 20, t: 'Your exit', u: [3, 4] }], actors: [{ type: 'car', paint: 'silver', path: Path.curve([[-52, 1.9], [-32, 1.9], [-22, 1.9], [-18.6, 2.0]]), keys: [[0, 0], [3, 28], [3.5, 33], [6, 33.4]], holdBrake: true }, { type: 'motorbike', paint: 'green', path: Path.curve([[52, -1.9], [32, -1.9], [20, -2.2], [14, -4.2], [9.4, -7.8], [2, -11.2], [-6, -10], [-11.2, -3.4], [-11.2, 3.4], [-8.6, 8.6], [-4, 14.6], [-2, 22], [-1.9, 60]]), keys: [[0, 0], [2, 24], [2.95, 72], [4, 122], [5, 150]] }], steps: [
      { v0: 11, t: 'Going ahead: mirrors, no signal on approach, left lane unless signs or markings say otherwise.', look: 'mirrors', to: 15, v: 10, end: 7 },
      { t: 'Second gear, speed low enough to stop, eyes to the right.', look: 'right', to: 26, v: 7, end: 3.4, b: 1.3 },
      { t: 'Give way to the motorcycle coming from your right.', look: 'right', to: 30.6, v: 3.4, hold: 3.4 },
      { t: 'Gap. Join promptly, stay left, and watch for drivers waiting at the first exit.', to: 56, v: 5.4, end: 5.4 },
      { t: 'As you pass the exit before yours: left mirror, signal left, leave.', look: 'mirror-l', sig: 'L', to: 78, v: 6, end: 6 },
      { t: 'Cancel the signal and check your mirrors.', look: 'mirror-c', to: path.len, v: 9, end: 9 }] };
  } },
  rbright: { title: 'Roundabout: turning right', view: { x: 2, y: 0, w: 64, h: 44 }, build(w) {
    Sets.roundabout(w); const path = Path.curve([[-1.5, -50], [-1.2, -34], [-1.5, -20], [-3.6, -13.4], [-7.4, -6.6], [-8.9, 0], [-6.4, 6.3], [0, 8.9], [6.6, 7.6], [13.2, 4.2], [20, 2.3], [32, 1.9], [50, 1.9]]);
    return { path, labels: [{ x: 20, y: 9, t: 'Your exit', u: [3, 5] }], actors: [{ type: 'car', paint: 'red', path: Path.curve([[1.9, 50], [1.9, 32], [1.9, 22], [2.0, 18.8]]), keys: [[0, 0], [2, 22], [3, 31], [6, 31.2]], holdBrake: true }, { type: 'car', paint: 'silver', path: Path.curve([[-52, 1.9], [-32, 1.9], [-22, 1.9], [-18.8, 2.0]]), keys: [[0, 4], [2, 33], [6, 33.2]], holdBrake: true }], steps: [
      { v0: 11, t: 'Turning right: mirrors, signal right, and use the right-hand side or lane on approach.', look: 'mirror-r', sig: 'R', to: 15, v: 10, end: 7 },
      { t: 'Slow, second gear, look right. If it is clear you can keep rolling.', look: 'right', sig: 'R', to: 30, v: 7, end: 3.6, b: 1.3 },
      { t: 'Clear, so join. Keep signalling right and stay close to the central island.', sig: 'R', to: 58, v: 5, end: 5 },
      { t: 'Pass the exit before yours, then check the interior and left mirrors.', look: 'mirror-l', sig: 'R', to: 66, v: 4.4, end: 4.4 },
      { t: 'Signal left and move out to your exit when the left side is clear.', look: 'blind-l', glance: .35, sig: 'L', to: 84, v: 5, end: 5 },
      { t: 'Cancel the signal, check mirrors and build speed.', look: 'mirror-c', to: path.len, v: 9, end: 9 }] };
  } },
  mini: { title: 'Mini-roundabouts', view: { x: 0, y: -3, w: 50, h: 33 }, build(w) {
    const half = 3.3; w.base(-90, -80, 90, 80); const m = Path.line([[-70, 0], [70, 0]]), s = Path.line([[0, 0], [0, -70]]); w.road(m, { marks: [[0, 60], [80, 140]] }); w.road(s, { marks: [[10, 68]] }); w.strip(L.road, m, -half, half, COL.road, MAT.asphalt, 60, 80); w.street(m, { skip: [[60, 80, -1]] }); w.street(s, { from: 20, lamps: false });
    for (const q of [1, -1]) w.corner(q * half, -half, q, -1, 5); w.disc(L.mark, 0, 0, 1.7, COL.white); for (const [x, y, a] of [[-6.5, 0, 0], [6.5, 0, Math.PI], [0, -6.5, Q]]) w.giveWay(x, y, a, half);
    for (let i = 0; i < 3; i++) { const a = -i * TAU / 3 + .4, F = w.loc(Math.cos(a) * 2.6, Math.sin(a) * 2.6, a - Q - .1); w.pRect(L.mark, F, -.8, -.09, .4, .09, COL.white); w.poly(L.mark, [F(.3, -.35), F(1.1, 0), F(.3, .35)], COL.white); }
    const path = Path.curve([[-1.65, -42], [-1.65, -20], [-1.6, -10], [-2.5, -4.8], [-3.3, -.8], [-1.6, 2.3], [2, 2.5], [7, 1.9], [14, 1.65], [24, 1.65], [46, 1.65]]);
    return { path, actors: [{ type: 'car', paint: 'red', path: Path.curve([[60, -1.65], [12, -1.65], [5, -2.2], [0, -2.75], [-5, -2.2], [-12, -1.65], [-60, -1.65]]), keys: [[0, 0], [2, 30], [2.95, 76], [4, 112], [5, 120]] }], steps: [
      { v0: 8, t: 'Same rules as a full-size roundabout, with less time. Mirrors, signal right, slow right down.', look: 'mirror-r', sig: 'R', to: 14, v: 8, end: 5.5 },
      { t: 'Look right early. Others may be turning or using the whole space to go round.', look: 'right', sig: 'R', to: 26, v: 5.5, end: 3, b: 1.3 },
      { t: 'Give way to the red car from your right.', look: 'right', sig: 'R', to: 31.8, v: 3, hold: 3.4 },
      { t: 'Go round the painted circle. You must not drive over it unless your vehicle is too big to avoid it.', sig: 'R', to: 50, v: 3.4, end: 3.4 },
      { t: 'There is rarely time to signal left off a mini-roundabout. Check mirrors and drive on.', look: 'mirror-c', to: path.len, v: 8, end: 8 }] };
  } },
  meeting: { title: 'Meeting traffic and passing parked cars', view: { follow: 26, lead: 8, lockY: 0 }, build(w) {
    Sets.straight(w, { x1: 150 }); const path = Path.weave([[-46, LANE], [-17, LANE], [6, -.95], [32, -.95], [48, LANE], [92, LANE]]);
    return { path, labels: [{ x: -14, y: 6.8, t: 'Hold back here', u: [1, 2] }], actors: [parked(10, 2.3, 0, 'white'), parked(16.5, 2.3, 0, 'black'), parked(23, 2.3, 0, 'green'), { type: 'car', paint: 'red', path: Path.line([[150, -2.0], [-80, -2.0]]), keys: [[0, 0], [1, 46], [2, 112], [2.95, 182], [4, 225]] }], steps: [
      { v0: 12, t: 'Parked cars on your side: the obstruction is yours, so be ready to give way.', look: 'mirrors', to: 12, v: 11, end: 8 },
      { t: 'A car is coming. Hold back well before the parked cars, where you can still see past them.', to: 27, v: 8, b: 1.6, hold: .4 },
      { t: 'Let it through. Stopping back from the obstruction keeps your view and an easy way out.', hold: 4 },
      { t: 'Clear ahead and behind. Move out early and smoothly.', look: 'mirror-r', glance: .4, to: 50, v: 6, end: 6 },
      { t: 'Leave at least a door’s width, about a metre. If you must be closer, go much slower.', to: 78, v: 6.5, end: 6.5 },
      { t: 'Check the left mirror and move back in without cutting in.', look: 'mirror-l', to: path.len, v: 11, end: 11 }] };
  } },
  cyclist: { title: 'Overtaking a cyclist', view: { follow: 26, lead: 8, lockY: 0 }, build(w) {
    Sets.straight(w, { x1: 250 }); const path = Path.weave([[-46, LANE], [34, LANE], [56, -1.7], [96, -1.7], [122, LANE], [200, LANE]]);
    return { path, actors: [{ type: 'cyclist', paint: 'hi', path: Path.line([[-30, 2.4], [250, 2.4]]), keys: [[0, 8], [1, 24], [2, 54], [3, 92], [4, 120], [5, 136], [6, 152]] }, { type: 'car', paint: 'red', path: Path.line([[250, -LANE], [-80, -LANE]]), keys: [[0, 0], [1, 90], [1.9, 265], [2.4, 330]] }], steps: [
      { v0: 11, t: 'Cyclist ahead. Ease off and drop back so you can see past them.', look: 'mirrors', to: 24, v: 10, end: 5.6, b: 1.4 },
      { t: 'An oncoming car means there is no room. Stay behind and wait.', to: 48, v: 5.2, end: 5.2 },
      { t: 'Road clear ahead, no junctions or bends. Interior and right mirrors, signal if it helps.', look: 'mirror-r', to: 92, v: 8, end: 8, sig: 'R' },
      { t: 'Leave at least 1.5 metres at up to 30 mph, and more space at higher speeds.', to: 140, v: 11, end: 11 },
      { t: 'Wait until you can see the cyclist in your interior mirror before moving back.', look: 'mirror-l', to: 176, v: 12, end: 12 },
      { t: 'Back in position with a clear gap. If you plan to turn left soon, stay behind instead.', to: path.len, v: 12, end: 12 }] };
  } },
  zebra: { title: 'Zebra crossings', view: { follow: 26, lead: 8, lockY: 0 }, build(w) {
    Sets.straight(w, { skip: [[56, 84]] }); w.zebra(16, 0, 0); const path = Path.line([[-44, LANE], [62, LANE]]);
    return { path, actors: [{ type: 'person', paint: 'red', path: Path.line([[26, 4.6], [16, 4.6, .4], [16, -5]]), keys: [[0, 0], [1.9, 9.2], [2.15, 9.6], [3.95, 19]] }, { type: 'child', paint: 'yellow', path: Path.line([[26.8, 5.2], [16.8, 5.2, .4], [16.8, -5]]), keys: [[0, 0], [1.9, 9.4], [2.15, 9.8], [3.95, 19.6]] }], steps: [
      { v0: 12, t: 'Flashing amber globes and zig-zag lines: a zebra crossing. Mirrors, then slow down.', look: 'mirror-c', to: 22, v: 11, end: 7, b: 1.6 },
      { t: 'People are waiting. Be ready to stop for anyone waiting to cross, as well as anyone already on it.', to: 52.8, v: 7, end: 1.2, b: 1.2 },
      { t: 'Stop behind the give way line. Do not wave or beep them across.', to: 54, v: 1.2, hold: 4 },
      { t: 'Wait until they are completely clear. Never overtake or park on the zig-zags.', hold: 4 },
      { t: 'Look both ways for anyone else, then move off.', look: 'both', glance: .4, to: path.len, v: 9, end: 9 }] };
  } },
  dual: { title: 'Joining and leaving a dual carriageway', view: { follow: 46, lead: 22 }, accel: 2.4, build(w) {
    const x1 = 900, on = Path.curve([[-40, 48], [0, 36], [60, 15], [90, 10.6], [140, 9.1], [190, 9.1], [230, 8.2]]), off = Path.curve([[550, 5.6], [600, 8.6], [650, 9.8], [700, 14], [760, 28], [820, 48], [860, 62]]);
    Sets.dual(w, { x1, gaps: [[88, 235], [555, 665]], slip: x => x < 120 ? Math.max(0, 60 - x * .4) : x > 640 ? (x - 640) * .42 : 0 }); for (const r of [on, off]) { w.strip(L.road, r, -2.1, 2.2, COL.road, MAT.asphalt); w.strip(L.mark, r, 1.9, 2.02, COL.white); } w.dashes(Path.line([[95, 7.3], [235, 7.3]]), 0, 1, 1, .2); w.dashes(Path.line([[555, 7.3], [660, 7.3]]), 0, 1, 1, .2); w.sign(500, 11, 0, 'green', 2.6);
    const path = Path.curve([[-40, 48], [0, 36], [60, 15], [90, 10.6], [140, 9.2], [165, 9.0], [195, 7.2], [225, 5.5], [265, 5.48], [290, 5.3], [320, 2.1], [345, 1.83], [425, 1.83], [450, 2.1], [482, 5.3], [510, 5.48], [550, 5.6], [600, 8.6], [650, 9.8], [700, 14], [760, 28], [800, 41]]), lane = (y, p, keys, type = 'car') => ({ type, paint: p, path: Path.line([[-60, y], [x1, y]]), keys });
    return { path, actors: [{ ...lane(5.48, 'red', [[0, 20], [1, 150], [2, 320], [3, 470], [4, 600], [5, 760], [6, 960]]), path: Path.weave([[-60, 5.48], [70, 5.48], [180, 1.83], [x1, 1.83]]) }, lane(5.48, 'white', [[0, 250], [1, 310], [2, 365], [3, 415], [4, 445], [5, 478], [6, 530], [7, 590], [8, 660]], 'lorry'), lane(1.83, 'black', [[0, 0], [1, 110], [2, 265], [3, 420], [4, 570], [5, 730], [6, 930]]), { type: 'car', paint: 'silver', path: Path.line([[x1, -5.8], [-60, -5.8]]), keys: [[0, 0], [8, 900]] }], steps: [
      { v0: 12, t: 'On the slip road: look right early to judge the traffic you are joining.', look: 'right', glance: .6, to: 72, v: 17, end: 17 },
      { t: 'Use the whole slip road to match their speed. Mirrors, signal right, blind spot.', look: 'blind-r', glance: .5, sig: 'R', to: 176, v: 26, end: 26 },
      { t: 'You give way to traffic already there. Slide into a safe gap in the left lane. Cancel the signal.', sig: 'R', to: 290, v: 28, end: 28 },
      { t: 'Slower lorry ahead. Interior mirror, right mirror, signal, blind spot, then move out early.', look: 'mirror-r', sig: 'R', to: 378, v: 29, end: 29 },
      { t: 'Overtake without sitting alongside. Keep a two-second gap, or at least four in the wet.', to: 478, v: 31, end: 31 },
      { t: 'When you see the lorry in your interior mirror, check the left mirror and return to the left lane.', look: 'mirror-l', sig: 'L', to: 560, v: 30, end: 29 },
      { t: 'Leaving: be in the left lane early. Mirrors, then signal left in good time.', look: 'mirror-l', sig: 'L', to: 660, v: 29, end: 27 },
      { t: 'Do your braking on the slip road, not the main road. Check your speedometer: 50 can feel like 30.', sig: 'L', to: path.len, v: 27, end: 12, b: 2.4 }] };
  } },
  motorway: { title: 'Motorway lanes and signs', view: { follow: 46, lead: 24, lockY: 5 }, accel: 2, build(w) {
    const x1 = 900, S = w.solid; Sets.dual(w, { lanes: 3, x1 });
    const gantry = (x, marks) => { for (const y of [-.9, 15.6]) S.tube(x, y, 0, .18, .18, 6.4, '#8a9094', 0, 8); S.box(x, 7.3, 6.3, .4, 16.8, .4, '#8a9094'); [1.83, 5.48, 9.13].forEach((y, i) => { S.box(x - .3, y, 5.4, .2, 1.8, 1.6, '#16191b'); if (marks[i] === 'x') for (const s of [1, -1]) S.bar([x - .46, y - .5, 6.2 - s * .5], [x - .46, y + .5, 6.2 + s * .5], .08, '#ff2a1f', 5); else for (let k = 0; k < 20; k++) { const a = k / 20 * TAU, b = (k + 1) / 20 * TAU; S.bar([x - .46, y + Math.cos(a) * .6, 6.2 + Math.sin(a) * .6], [x - .46, y + Math.cos(b) * .6, 6.2 + Math.sin(b) * .6], .05, '#ff2a1f', 5); } }); };
    gantry(170, '555'); gantry(340, 'x55'); for (let x = 356; x < 420; x += 8) S.tube(x, 3.5, 0, .2, .04, .8, '#ff5a1f');
    const path = Path.curve([[-40, 5.48], [40, 5.48], [100, 5.48], [140, 5.7], [190, 8.9], [230, 9.13], [400, 9.13], [520, 9.13], [640, 9.13], [760, 9.13]]);
    return { path, labels: [{ x: 170, y: 18, t: 'Speed limit signs' }, { x: 340, y: 18, t: 'Red X: lane closed' }, { x: 560, y: 13, t: 'Hard shoulder', c: 'rgba(160,60,20,.92)' }], actors: [{ type: 'lorry', paint: 'green', path: Path.line([[-60, 9.13], [x1, 9.13]]), keys: [[0, 46], [1, 92], [2, 160], [3, 232], [6, 470]] }, parked(425, 1.8, 0, 'yellow', 'van'), { type: 'car', paint: 'silver', path: Path.line([[x1, -5.8], [-60, -5.8]]), keys: [[0, 0], [6, 800]] }, { type: 'car', paint: 'red', path: Path.line([[-260, 5.48], [x1, 5.48]]), keys: [[0, 0], [1, 100], [2, 225], [3, 385], [4, 560], [5, 760], [6, 1100]] }], steps: [
      { v0: 28, t: 'Three lanes: the left one is for driving, the others are for overtaking.', to: 90, v: 29, end: 28 },
      { t: 'You have passed the lorry, so do not stay in the middle. Interior mirror, left mirror, signal, move back.', look: 'mirror-l', sig: 'L', to: 200, v: 28, end: 27 },
      { t: 'Back in the left lane. A number in a red circle on an overhead sign is a legal speed limit.', to: 310, v: 27, end: 25 },
      { t: 'A red X means that lane is closed. You must not drive in it, even if it looks empty.', to: 430, v: 25, end: 24 },
      { t: 'The hard shoulder is for emergencies only. If you break down, leave by the left doors, get behind the barrier and call for help.', to: 580, v: 25, end: 26 },
      { t: 'Learners can only use motorways with an approved instructor in a car with dual controls.', to: path.len, v: 28, end: 28 }] };
  } },
  estop: { title: 'Emergency stop', view: { follow: 24, lead: 8, lockY: 0 }, mirrors: true, build(w) {
    Sets.straight(w, { x1: 110, half: 4.5 }); const path = Path.line([[-50, 1.1], [60, 1.1]]);
    return { path, actors: [parked(17.5, 3.5, 0, 'black', 'van'), { type: 'child', paint: 'yellow', path: Path.line([[25.5, 7], [25.5, -5.4]]), keys: [[0, 0], [.75, .6], [1.5, 4.2], [2.2, 4.4], [3.9, 12.4]] }], steps: [
      { v0: 12.5, t: 'Drive normally at up to 30 mph. Both hands on the wheel.', to: 46, v: 13, end: 13 },
      { t: 'STOP! Brake firmly and straight away. Keep both hands on the wheel.', say: 'Stop! Brake firmly and straight away. Keep both hands on the wheel.', to: 61, v: 13, b: 6.4, hold: .6 },
      { t: 'Brake first, then clutch down just before you stop. With ABS, keep pressing hard even if the pedal judders.', hold: 4.5 },
      { t: 'Stopped: handbrake on, then neutral. Breathe.', hold: 3 },
      { t: 'You are in the middle of the road, so look all the way round, including both blind spots.', look: 'around', hold: 5 },
      { t: 'Move off only when it is completely clear.', look: 'blind-r', glance: .3, to: path.len, v: 8, end: 8 }] };
  } }
};
