// The parking and reversing videos. The car follows the path a real car would take with its wheels turned: full lock is a turning
// radius of about 3.7 m at the rear axle. The lengths of each part are worked out here so that it finishes exactly in the space.
'use strict';
const last = p => p.p[p.p.length - 1];
// rows of parked cars on both sides of the car park, leaving out the bays in "gaps" ("row:number")
function bayCars(bay, colours, gaps) { const out = []; for (let i = -9; i < 12; i++) for (const s of [1, -1]) { if (gaps.includes(s + ':' + i) || (i * 7 + s + 40) % 5 === 1) continue; out.push(parked(bay + i * 2.4, s * 7.0, -s * Q, colours[(i * 5 + s + 60) % colours.length])); } return out; }

Clips.parallel = { title: 'Parallel park', park: true, mirrors: true, view: { x: -2, y: .6, w: 25, h: 14.5 }, build(w) {
  const half = 3.7; Sets.straight(w, { half, x1: 60 }); const yP = half - .28 - CAR.half, y0 = yP - 2 * CAR.half - .85, a = 2.95;
  const parts = (b, c) => [[0, 2.3, -1], [1, a, -1], [0, b, -1], [-1, c, -1], [0, .9, -1]], end = (b, c) => last(Path.arcs(0, y0, 0, parts(b, c))), cOf = b => root(c => end(b, c).h, 1, 6), b = root(v => end(v, cOf(v)).y - yP, 0, 2.5), c = cOf(b);
  const X = 3.2, lead = Path.weave([[-24, y0], [X, y0]]), path = Path.join([lead, Path.arcs(X, y0, 0, parts(b, c))]), S = lead.len;
  return { path, labels: [{ x: 2.6, y: 6.9, t: 'Park behind this car' }], actors: [parked(1.3, yP, 0, 'red'), parked(-15.5, yP, 0, 'silver'), { type: 'cyclist', paint: 'hi', path: Path.weave([[-50, .8], [-20, .8], [-6, -2.4], [12, -2.4], [34, LANE], [60, LANE]]), keys: [[1, 0], [2, 24], [2.95, 64], [4, 110]] }], steps: [
    { v0: 5, t: 'Mirrors, and signal left if it helps. Pull up alongside the red car, about a metre away and parallel to it.', look: 'mirror-l', sig: 'L', to: S, v: 4, b: 1.2, hold: .8 },
    { t: 'Select reverse: your white lights warn others. Check all round before you move.', look: 'around', gear: 'R', hold: 4.5 },
    { t: 'A cyclist is passing. Wait for them, then check again.', look: 'mirror-r', gear: 'R', hold: 3.6 },
    { t: 'Creep straight back, looking out of the rear window, until the backs of the two cars are level.', look: 'back', to: S + 2.1, v: .8, hold: .7 },
    { t: 'Right blind spot first, because your front is about to swing out. Then steer full left.', look: 'blind-r', glance: .45, to: S + 2.3 + a * .55, v: .55, hold: .3 },
    { t: 'Keep creeping until you are at about 45 degrees and can see the kerb in your left mirror.', look: 'mirror-l', to: S + 2.3 + a + b, v: .6, hold: .6 },
    { t: 'Now steer full right. Watch your front left corner clear the red car.', to: S + 2.3 + a + b + c * .5, v: .55, hold: .3 },
    { t: 'The front swings in. Check both mirrors and behind, and watch the gap to the kerb.', look: 'mirror-l', to: S + 2.3 + a + b + c, v: .55 },
    { t: 'Parallel: straighten the wheel and stop, close to the kerb without touching it.', look: 'back', to: path.len, v: .6, hold: 1.4 },
    { t: 'Handbrake, neutral. Finish within two car lengths of the car in front. You can shunt to tidy up if you need to.', hold: 4 }] };
} };

Clips.bayreverse = { title: 'Reverse into a parking bay', park: true, mirrors: true, view: { x: 1, y: 1.6, w: 28, h: 18 }, build(w) {
  Sets.carpark(w); const y0 = -1.15, bay = 1.2, end = l => last(Path.arcs(0, y0, 0, [[0, .8, -1], [1, l, -1], [0, .6, -1]])), a = root(l => end(l).h + Q, 4, 8), e = end(a), X = bay - e.x, rest = 7.0 - e.y + .6, lead = Path.weave([[-20, 0], [-14, 0], [-4, y0], [X, y0]]), path = Path.join([lead, Path.arcs(X, y0, 0, [[0, .8, -1], [1, a, -1], [0, rest, -1]])]), S = lead.len;
  return { path, labels: [{ x: bay, y: 9.3, t: 'Your bay' }], actors: [...bayCars(bay, ['red', 'white', 'silver', 'black', 'green', 'blue'], ['1:0']), { type: 'person', paint: 'pink', path: Path.line([[13, 2.3], [-16, 2.6]]), keys: [[1, 0], [2, 9], [2.95, 25], [4, 29]] }], steps: [
    { v0: 2, t: 'Choose a bay with space around it. Drive past it slowly, keeping well out from the bays.', to: S, v: 2.4, b: .8, hold: .8 },
    { t: 'Select reverse. Check all round: people walk behind cars here all the time.', look: 'around', gear: 'R', hold: 4.5 },
    { t: 'Someone is walking past your bay. Stay still until they have gone.', look: 'back', gear: 'R', hold: 5 },
    { t: 'Clear. Creep back and steer full left, checking the right blind spot as your front swings out.', look: 'blind-r', glance: .5, to: S + .8 + a * .4, v: .6, hold: .3 },
    { t: 'Watch the bay line come into your left mirror, and keep looking behind.', look: 'mirror-l', to: S + .8 + a * .75, v: .6 },
    { t: 'Check the right mirror too. You want an even gap on both sides.', look: 'mirror-r', to: S + .8 + a, v: .55 },
    { t: 'The lines look parallel in both mirrors: straighten the wheel.', look: 'mirrors', to: S + .8 + a + 1, v: .5, hold: .4 },
    { t: 'Creep back, looking behind, until you are fully inside the bay.', look: 'back', to: path.len, v: .7, hold: 1 },
    { t: 'Crooked? Drive forward to straighten, then come back. Finish between the lines. Handbrake, neutral.', hold: 4 }] };
} };

Clips.bayforward = { title: 'Drive into a bay, then reverse out', park: true, mirrors: true, view: { x: 0, y: 1.4, w: 28, h: 18 }, build(w) {
  Sets.carpark(w); const y0 = -2.05, bay = 1.2, inY = 4.35, end = l => last(Path.arcs(0, y0, 0, [[0, .5], [1, l], [0, .6]])), a = root(l => end(l).h - Q, 4, 8), e = end(a), X = bay - e.x, ins = Path.arcs(X, y0, 0, [[0, .5], [1, a], [0, inY - e.y + .6]]), lead = Path.weave([[-24, 0], [-18, 0], [X - 1, y0], [X, y0]]);
  const back = 2.5, e2 = l => last(Path.arcs(bay, inY, Q, [[0, back, -1], [1, l, -1], [0, .6, -1]])), a2 = root(l => e2(l).h, 4, 8), out = Path.arcs(bay, inY, Q, [[0, back, -1], [1, a2, -1], [0, .6, -1]]), z = last(out), path = Path.join([lead, ins, out, Path.weave([[z.x, z.y], [z.x + 3, z.y], [z.x + 18, 0]])]), S = lead.len, T = S + ins.len, U = T + out.len;
  return { path, labels: [{ x: bay, y: 9.3, t: 'Your bay', u: [0, 3] }], actors: [...bayCars(bay, ['green', 'white', 'red', 'black', 'silver', 'blue'], ['1:0', '1:1']), { type: 'car', paint: 'yellow', path: Path.line([[-34, -.8], [44, -.8]]), keys: [[4, 0], [5, 8], [5.95, 60], [7, 78]] }], steps: [
    { v0: 2, t: 'Pick a bay with an empty one beside it if you can. Mirrors, then keep well over to the right for room to turn.', look: 'mirror-l', sig: 'L', to: S, v: 2.2, end: 1 },
    { t: 'As your bay’s first line passes your door mirror, steer full left. Go slowly. The exact point varies with the car.', look: 'left', sig: 'L', to: S + .5 + a * .6, v: .8, end: .8 },
    { t: 'Watch the car on each side: the front swings wide and the back cuts in.', look: 'left', glance: .5, to: S + .5 + a + .4, v: .7, end: .7 },
    { t: 'Straighten up, creep in, and stop between the lines. Handbrake, neutral.', to: T, v: .8, hold: 2 },
    { t: 'To leave: select reverse and look all round. You can see very little from here.', look: 'around', gear: 'R', hold: 4.5 },
    { t: 'A car is coming along. You give way to everything while reversing.', look: 'blind-l', gear: 'R', hold: 5 },
    { t: 'Creep straight back, looking both ways, until you can see along the car park.', look: 'back', to: T + back, v: .7, hold: .5 },
    { t: 'Then steer full left. Your front swings out to the right, so check that side is clear.', look: 'blind-r', glance: .4, to: U, v: .7, hold: .8 },
    { t: 'First gear, check ahead and mirrors, and drive away.', to: path.len, v: 3, end: 3 }] };
} };

Clips.pullright = { title: 'Pull up on the right and reverse', park: true, mirrors: true, view: { x: 3, y: 0, w: 46, h: 22 }, build(w) {
  const half = 3.7; Sets.straight(w, { half, x1: 80 }); const yR = -(half - .3 - CAR.half), a = Path.weave([[-34, LANE], [-16, LANE], [6, yR], [13, yR]]), r = Path.back(13, yR, 0, 8.2), o = Path.weave([[4.8, yR], [6.5, yR], [24, LANE], [44, LANE]]), path = Path.join([a, r, o]), A = a.len, B = A + r.len;
  return { path, actors: [{ type: 'car', paint: 'red', path: Path.weave([[80, -LANE], [66, -LANE], [50, .35], [24, .35], [8, -LANE], [-78, -LANE]]), keys: [[0, 0], [.9, 112], [1.3, 157]], show: [0, 1.3] }, { type: 'car', paint: 'silver', path: Path.weave([[96, -LANE], [66, -LANE], [48, 1.1], [-6, 1.2], [-30, -LANE], [-78, -LANE]]), keys: [[2.2, 0], [3, 28], [3.95, 138], [4.5, 173]], show: [2.2, 4.5] }, parked(36, yR, Math.PI, 'white')], steps: [
    { v0: 7, t: 'You are asked to pull up on the right. Mirrors, signal right, and wait for oncoming traffic to pass.', look: 'mirror-r', sig: 'R', to: 15, v: 5, b: 1.2, hold: 1.5 },
    { t: 'Right blind spot, then cross when it is clear. Pull up parallel and close to the right-hand kerb.', look: 'blind-r', glance: .3, sig: 'R', to: A, v: 4.6, b: 1, hold: 1 },
    { t: 'Handbrake, neutral, cancel the signal. Now select reverse and check all round.', look: 'around', gear: 'R', hold: 4.5 },
    { t: 'A car is coming towards you. Stay still until it has gone past.', gear: 'R', hold: 6 },
    { t: 'Reverse slowly in a straight line for about two car lengths. Look out of the rear window, not just the mirrors.', look: 'back', to: A + 5, v: .8, end: .8 },
    { t: 'Check the right mirror for your distance from the kerb. Pause if anyone comes near.', look: 'mirror-r', to: B, v: .8, hold: 1 },
    { t: 'To rejoin: first gear, all-round check, signal left if it helps. You are facing oncoming traffic, so look well ahead.', look: 'around', sig: 'L', hold: 4.5 },
    { t: 'Left blind spot, then move back to your own side when both directions are clear.', look: 'blind-l', glance: .25, sig: 'L', to: path.len, v: 6, end: 6, a: 1 }] };
} };

Clips.turnroad = { title: 'Turn in the road', park: true, mirrors: true, view: { x: 3.5, y: 0, w: 25, h: 15 }, build(w) {
  const half = 3.9; Sets.straight(w, { half, x1: 60 }); const y0 = half - .35 - CAR.half, a = 4.6, b = 2.35, fin = c => last(Path.arcs(0, y0, 0, [[-1, a, 1], [1, b, -1], [-1, c, 1], [0, .6, 1]])), c = root(v => fin(v).h + Math.PI, .2, 9), t = Path.arcs(0, y0, 0, [[-1, a, 1], [1, b, -1], [-1, c, 1], [0, .6, 1]]), z = last(t), lead = Path.weave([[-7, y0], [0, y0]]), S = lead.len, path = Path.join([lead, t, Path.weave([[z.x, z.y], [z.x - 14, -LANE], [z.x - 18, -LANE]])]);
  return { path, actors: [parked(-14, y0, 0, 'silver'), parked(22, y0, 0, 'red')], steps: [
    { t: 'Not one of the test exercises now, but a useful skill. Pick a quiet place with good views. All-round check.', look: 'around', to: S, v: 1.6, hold: 3 },
    { t: 'Creep forward and steer full right straight away.', look: 'right', glance: .5, to: S + a * .75, v: .8, end: .6 },
    { t: 'Just before the far kerb, stop. The front of the car must not swing over the pavement.', to: S + a, v: .6, hold: 1.2 },
    { t: 'Reverse gear. Look all round, then creep back with full left lock, looking behind.', look: 'back', to: S + a + b * .8, v: .6, end: .5 },
    { t: 'Stop before the kerb behind you.', look: 'back', to: S + a + b, v: .5, hold: 1.2 },
    { t: 'First gear, check both ways, and drive forward steering right to finish on the left.', look: 'both', to: S + t.len, v: 1, end: 1.2 },
    { t: 'If the road is narrow you can take more shunts. Mirror check and carry on.', look: 'mirror-c', to: path.len, v: 5, end: 5 }] };
} };
for (const k in Clips) Clips[k].id = k;
