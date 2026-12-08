// UK road signs, signals and road markings, all drawn here as SVG (100 x 100). Drawn by hand for this app, so small details differ from the real signs.
'use strict';
const SG = (() => {
  const R = '#d3121b', B = '#0063ae', G = '#00703c', K = '#111', W = '#fff', Y = '#ffd200';
  const at = (x, y, s, g, r = 0) => `<g transform="translate(${x} ${y}) scale(${s})${r ? ` rotate(${r})` : ''}">${g}</g>`;
  const p = (d, f = K) => `<path d="${d}" fill="${f}"/>`, ln = (d, w = 7, c = K, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`, dot = (x, y, r, f = K) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, rc = (x, y, w, h, f = K, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const tx = (x, y, s, t, f = K, w = 700, a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-weight="${w}" text-anchor="${a}" font-family="Arial,Helvetica,sans-serif">${t}</text>`;
  const tri = g => `<path d="M50 9 95 87H5z" fill="${W}" stroke="${R}" stroke-width="9" stroke-linejoin="round"/>${g}`, ring = g => dot(50, 50, 47, R) + dot(50, 50, 37, W) + g, bar = ln('M23 23 77 77', 8, R), blue = g => dot(50, 50, 48, W) + dot(50, 50, 46, B) + g, box = (f, g, x = 5, y = 5, w = 90, h = 90) => rc(x, y, w, h, f, 6) + `<rect x="${x + 2.5}" y="${y + 2.5}" width="${w - 5}" height="${h - 5}" rx="4" fill="none" stroke="${f === W ? K : W}" stroke-width="2"/>` + g;
  // an arrow head at x,y pointing along angle a (0 = up)
  const hd = (x, y, a, s = 1, f = K) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0-13 13 5H-13z" fill="${f}"/>`;
  // little pictures, centred on 0,0 and about 40 wide
  const g = {
    car: (f = K) => `<path d="M-10-3-7-12H7L10-3 12 0V9H9v4H4V9H-4v4H-9V9H-12V0z" fill="${f}"/><path d="M-7-3-5-9H5L7-3z" fill="#fff"/>`,
    side: (f = K) => `<path d="M-21 5V-2L-13-4-6-12H8L14-4 21-2V5z" fill="${f}"/>` + dot(-11, 6, 4.4, f) + dot(12, 6, 4.4, f),
    lorry: (f = K) => rc(-22, -15, 28, 20, f) + p('M8 5V-9h8l6 8V5z', f) + dot(-14, 7, 4.4, f) + dot(-4, 7, 4.4, f) + dot(15, 7, 4.4, f),
    bus: (f = K) => rc(-20, -13, 40, 20, f, 3) + [-16, -8, 0, 8].map(x => rc(x, -9, 6, 6, f === K ? W : B)).join('') + dot(-11, 8, 4.2, f) + dot(11, 8, 4.2, f),
    moto: (f = K) => `<g fill="none" stroke="${f}" stroke-width="3">` + `<circle cx="-12" cy="7" r="6"/><circle cx="13" cy="7" r="6"/></g>` + p('M-13 5-5-3H6L11 5 6 7H-6z', f) + p('M-6-3-2-13 4-11 8-5 5-3 1-7-1-2z', f) + dot(3, -15, 3.6, f),
    bike: (f = K) => `<g fill="none" stroke="${f}" stroke-width="2.8"><circle cx="-12" cy="5" r="8"/><circle cx="12" cy="5" r="8"/><path d="M-12 5-5-7H8L0 5H-12M-5-7 0 5M8-7 12 5M-8-9h6M8-7 7-11h5"/></g>`,
    man: (f = K) => dot(1, -17, 4, f) + `<path d="M0-12 1 1M1 0-6 16M1 0 8 15M0-10-8-1M0-10 9-2" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round"/>`,
    worker: (f = K) => dot(-2, -15, 4, f) + `<path d="M-3-10-6 2-12 15M-6 2 2 15M-3-8 7 0" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round"/>` + ln('M-8-8 14 8', 3, f) + p('M8 15q6-11 13 0z', f),
    train: (f = K) => p('M-20 6V-4H-2V-13H14V6z', f) + rc(-17, -11, 5, 8, f) + p('M14 6h6L14 0z', f) + [-13, -3, 8].map(x => dot(x, 8, 4, f)).join(''),
    gate: (f = K) => [-18, -8, 2, 12].map(x => rc(x, -10, 5, 22, f)).join('') + rc(-21, -6, 42, 4, f) + rc(-21, 4, 42, 4, f),
    tram: (f = K) => p('M-10 12-12-9q0-5 12-5t12 5L10 12z', f) + rc(-8, -8, 16, 9, f === W ? B : W) + ln('M-6-18H6M0-18v4', 2.5, f) + rc(-13, 13, 26, 2.5, f),
    deer: (f = K) => p('M-18 2-10-4 4-5 10-13 17-13 13-8 9 2 14 13 11 14 4 5-7 5-15 13-18 12-12 4z', f) + ln('M11-13 8-21M10-16 4-19M14-13 17-21', 2, f),
    cow: (f = K) => p('M-19-5q2-4 8-4H8l4-4 8 3-2 6-5 1-2 5-1 11H7L6 5H-9l-1 8h-4L-15 4-18 0z', f),
    horse: (f = K) => p('M-18 0q0-5 7-5H2L8-13l7 3 0 4-5 0L7 2 8 14H5L2 5H-8l-2 9h-3L-14 3-19 8z', f) + dot(-1, -19, 3.4, f) + p('M-4-16H2L3-5-1 2-3-5z', f),
    plane: (f = K) => p('M-20 3 14-9q6-1 5 2L4 3 8 13 3 13-6 5-16 8z', f) + p('M-18 3-20-5-16-5-11 1z', f),
    wheel: (f = K) => dot(-2, -15, 3.6, f) + `<path d="M-2-11V1H9L13 12" fill="none" stroke="${f}" stroke-width="4"/><path d="M-5-4A9.500 9.500 0 1 0 8 8" fill="none" stroke="${f}" stroke-width="3"/>`
  };
  const pair = s => at(40, 62, s, g.man()) + at(60, 65, s * .8, g.man());
  const road = inner => rc(0, 0, 100, 100, '#4b5054') + inner, wl = (x, y, w, h) => rc(x, y, w, h, W);
  const sig = (r, a, gr, x = '') => rc(30, 3, 40, 94, '#1b1e20', 8) + dot(50, 20, 12, r ? '#ff2a1f' : '#3d1512') + dot(50, 50, 12, a ? '#ffb21a' : '#3d2f12') + dot(50, 80, 12, gr ? '#17d873' : '#11361f') + x;
  const L = [];
  const add = (grp, id, name, svg, note = '') => L.push({ id, grp, name, note, svg });
  const O = 'order', M = 'must', T = 'warn', I = 'info', P = 'mark', S = 'light';
  // --- orders, mostly red circles
  add(O, 'stop', 'Stop and give way', `<path d="M30 3H70L97 30V70L70 97H30L3 70V30z" fill="${R}" stroke="#fff" stroke-width="3"/>` + tx(50, 61, 31, 'STOP', W), 'You must stop at the line even if nothing is coming.');
  add(O, 'giveway', 'Give way to traffic on the major road', `<path d="M50 91 5 13H95z" fill="${W}" stroke="${R}" stroke-width="10" stroke-linejoin="round"/>` + tx(50, 34, 13, 'GIVE') + tx(50, 49, 13, 'WAY'), 'The only sign shaped as a triangle pointing down.');
  add(O, 'noentry', 'No entry for vehicular traffic', dot(50, 50, 47, R) + rc(17, 41, 66, 18, W), 'Often at the exit end of a one-way street.');
  add(O, 'novehicles', 'No vehicles except bicycles being pushed', ring(''), 'An empty red ring. A plate often lists exceptions.');
  add(O, 'nomotor', 'No motor vehicles', ring(at(50, 37, .85, g.moto()) + at(50, 65, .95, g.side())), 'Cycles are still allowed.');
  add(O, 'nocycling', 'No cycling', ring(at(50, 50, 1.25, g.bike())), 'A ring round a picture means not allowed, even without a bar.');
  add(O, 'nopeds', 'No pedestrians', ring(at(50, 51, 1.35, g.man())));
  add(O, 'nolorry', 'No goods vehicles over the weight shown', ring(at(50, 50, 1.2, g.lorry()) + tx(47, 51, 12, '7.5T', W)), 'The weight is the maximum gross weight in tonnes, including the load.');
  add(O, 'nobus', 'No buses (over 8 passenger seats)', ring(at(50, 50, 1.3, g.bus())));
  add(O, 'noright', 'No right turn', ring(ln('M40 73V52Q40 43 49 43H58', 9) + hd(65, 43, 90, .95) + bar));
  add(O, 'noleft', 'No left turn', ring(ln('M60 73V52Q60 43 51 43H42', 9) + hd(35, 43, -90, .95) + bar));
  add(O, 'nouturn', 'No U-turns', ring(ln('M64 73V45Q64 32 50 32T37 45V56', 9) + hd(37, 62, 180, .95) + bar));
  add(O, 'noovertake', 'No overtaking', ring(at(37, 51, 1.05, g.car(R)) + at(64, 51, 1.05, g.car())), 'The red car is the one overtaking.');
  add(O, 's20', 'Entry to a 20 mph zone or limit', ring(tx(50, 66, 46, '20')));
  add(O, 's30', 'Maximum speed 30 mph', ring(tx(50, 66, 46, '30')));
  add(O, 's50', 'Maximum speed 50 mph', ring(tx(50, 66, 46, '50')));
  add(O, 'nsl', 'National speed limit applies', dot(50, 50, 47, '#c9cdd0') + dot(50, 50, 45, W) + ln('M80 20 20 80', 15), 'For a car: 60 mph on a single carriageway, 70 mph on a dual carriageway or motorway.');
  add(O, 'clearway', 'No stopping (clearway)', dot(50, 50, 47, R) + dot(50, 50, 37, B) + ln('M24 24 76 76M76 24 24 76', 9, R), 'You may stop only if traffic or an emergency makes you.');
  add(O, 'nowaiting', 'No waiting', dot(50, 50, 47, R) + dot(50, 50, 37, B) + ln('M24 24 76 76', 9, R), 'Goes with yellow lines. A plate gives the times.');
  add(O, 'height', 'No vehicles over the height shown', ring(tx(50, 57, 19, '4.4 m') + hd(50, 27, 180, .65) + hd(50, 74, 0, .65)), 'Know the height of your vehicle, including a roof box.');
  add(O, 'width', 'No vehicles over the width shown', ring(tx(50, 57, 17, '2.0 m') + hd(20, 51, 90, .5) + hd(80, 51, -90, .5)));
  add(O, 'axle', 'No vehicle or combination over the weight shown', ring(tx(50, 59, 26, '18T') + tx(50, 74, 10, 'm g w')), 'Weak bridges often have one.');
  add(O, 'giveoncoming', 'Give priority to vehicles from the opposite direction', ring(ln('M37 28V58', 7, R) + hd(37, 64, 180, .85, R) + ln('M63 72V42', 8) + hd(63, 36, 0, 1)), 'The red arrow is you: wait.');
  add(O, 'patrol', 'School crossing patrol: stop', rc(47, 60, 6, 38, '#555') + dot(50, 36, 34, K) + dot(50, 36, 32, Y) + tx(50, 33, 17, 'STOP') + rc(22, 38, 56, 4) + tx(50, 55, 10, 'CHILDREN'), 'You must stop and wait until they have left the road.');
  // --- blue circles: things you must do
  add(M, 'ahead', 'Ahead only', blue(ln('M50 80V38', 11, W) + hd(50, 32, 0, 1.4, W)));
  add(M, 'tlahead', 'Turn left ahead', blue(ln('M64 78V54Q64 42 52 42H42', 11, W) + hd(35, 42, -90, 1.2, W)), 'The arrow bends: the turn is further on.');
  add(M, 'tl', 'Turn left', blue(ln('M80 50H38', 11, W) + hd(32, 50, -90, 1.4, W)), 'A straight arrow: turn here. Turn right is the mirror image.');
  add(M, 'keepleft', 'Keep left', blue(ln('M70 30 40 60', 11, W) + hd(35, 65, -135, 1.4, W)), 'Seen on traffic islands.');
  add(M, 'either', 'Pass either side to reach the same destination', blue(ln('M44 26 32 60', 8, W) + hd(29, 68, 198, 1, W) + ln('M56 26 68 60', 8, W) + hd(71, 68, 162, 1, W)));
  add(M, 'miniround', 'Mini-roundabout', blue([0, 120, 240].map(a => `<g transform="rotate(${a} 50 50)">` + ln('M34 33A23 23 0 0 1 66 33', 8, W) + hd(69, 37, 142, .75, W) + '</g>').join('')), 'Give way to traffic from your immediate right and go clockwise round the circle.');
  add(M, 'cycleonly', 'Route for pedal cycles only', blue(at(50, 52, 1.5, g.bike(W))), 'Compare with the red ring, which bans cycles.');
  add(M, 'shared', 'Route shared by cycles and pedestrians', blue(at(50, 33, 1, g.man(W)) + at(50, 68, 1.05, g.bike(W))), 'A vertical line between them means separate sides.');
  add(M, 'min30', 'Minimum speed', blue(tx(50, 66, 46, '30', W)), 'You must go at least this fast unless it is unsafe.');
  add(M, 'minend', 'End of minimum speed', blue(tx(50, 66, 46, '30', W) + ln('M80 20 20 80', 9, R)));
  add(M, 'tramonly', 'Trams only', blue(at(50, 52, 1.7, g.tram(W))));
  add(M, 'buscycle', 'Buses and cycles only', blue(at(50, 35, 1.15, g.bus(W)) + at(50, 68, 1, g.bike(W))));
  // --- warnings
  add(T, 'warncross', 'Crossroads', tri(ln('M50 36V80M32 60H68', 9)), 'The thicker line shows which road has priority.');
  add(T, 'tjunc', 'T-junction', tri(ln('M50 80V50', 6) + ln('M31 52H69', 10)), 'The broader line has priority.');
  add(T, 'sideroad', 'Side road', tri(ln('M47 34V80', 9) + ln('M47 60H68', 6)));
  add(T, 'stagger', 'Staggered junction', tri(ln('M50 34V80', 9) + ln('M50 52H34M50 67H68', 6)));
  add(T, 'round', 'Roundabout', tri([0, 120, 240].map(a => `<g transform="rotate(${a} 50 62)">` + ln('M41 51A14.500 14.500 0 0 1 59 51', 5) + hd(61, 54, 145, .5) + '</g>').join('')));
  add(T, 'bendr', 'Bend to the right', tri(ln('M42 80V62Q42 52 53 50', 8) + hd(58, 48, 75, .85)), 'A plate may show a lower advisory speed.');
  add(T, 'dbend', 'Double bend, first to the left', tri(ln('M56 80V72Q56 66 49 63T43 54V48', 7) + hd(43, 44, 0, .7)));
  add(T, 'signals', 'Traffic signals ahead', tri(rc(42, 34, 16, 46, K, 4) + dot(50, 43, 5, '#f22') + dot(50, 57, 5, '#fa0') + dot(50, 71, 5, '#0b6')));
  add(T, 'narrow', 'Road narrows on both sides', tri(ln('M34 80V70L43 56V40M66 80V70L57 56V40', 6)));
  add(T, 'narrowr', 'Road narrows on the right', tri(ln('M38 80V44M66 80V70L55 56V42', 6)));
  add(T, 'dualends', 'Dual carriageway ends', tri(ln('M33 80V70L43 56V42M67 80V70L57 56V42', 5) + rc(47, 62, 6, 18)));
  add(T, 'twoway', 'Two-way traffic straight ahead', tri(ln('M42 78V52', 6) + hd(42, 48, 0, .75) + ln('M58 46V70', 6) + hd(58, 74, 180, .75)), 'Expect this at the end of a one-way street.');
  add(T, 'twocross', 'Two-way traffic crosses a one-way road', tri(ln('M66 57H42', 6) + hd(38, 57, -90, .7) + ln('M30 74H58', 6) + hd(64, 74, 90, .7)));
  add(T, 'merge', 'Traffic merging from the left', tri(ln('M54 80V50', 8) + hd(54, 44, 0, .95) + ln('M36 78Q40 68 52 62', 5)));
  add(T, 'slip', 'Slippery road', tri(at(50, 48, .85, g.car()) + ln('M43 60Q36 66 43 71T43 81M57 60Q50 66 57 71T57 81', 3.5)));
  add(T, 'hump', 'Road humps', tri(p('M24 79H76V75H66Q50 52 34 75H24z')));
  add(T, 'uneven', 'Uneven road', tri(p('M22 79H78V74H73Q62 56 51 74H49Q38 56 27 74H22z')));
  add(T, 'bridge', 'Hump bridge', tri(p('M24 72Q50 42 76 72V79H62Q50 62 38 79H24z')), 'Slow down. You cannot see what is over the top.');
  add(T, 'down', 'Steep hill downwards', tri(p('M26 54 74 79H26z') + tx(56, 55, 12, '10%')), 'Read it left to right: the road goes down. Change to a lower gear before the hill.');
  add(T, 'up', 'Steep hill upwards', tri(p('M74 52V79H26z') + tx(42, 58, 11, '20%')));
  add(T, 'children', 'Children going to or from school', tri(pair(.95)), 'A “Patrol” plate means a crossing patrol is ahead.');
  add(T, 'walkers', 'Pedestrians in road ahead', tri(at(50, 61, 1.1, g.man())), 'There may be no pavement.');
  add(T, 'frail', 'Frail or disabled pedestrians likely to cross', tri(at(42, 63, .95, g.man()) + at(59, 64, .9, g.man()) + ln('M33 64 30 79M69 64 72 79', 2.5)));
  add(T, 'zebraahead', 'Zebra crossing ahead', tri(at(50, 55, .82, g.man()) + [28, 38, 48, 58, 68].map(x => p(`M${x} 80l3-9h5l-2 9z`)).join('')));
  add(T, 'cycles', 'Cycle route ahead', tri(at(50, 64, 1.05, g.bike())));
  add(T, 'wild', 'Wild animals', tri(at(50, 64, 1.05, g.deer())), 'Deer are most active at dawn and dusk.');
  add(T, 'cattle', 'Cattle', tri(at(50, 66, 1.05, g.cow())));
  add(T, 'ridden', 'Accompanied horses or ponies', tri(at(50, 65, 1, g.horse())));
  add(T, 'works', 'Road works', tri(at(48, 62, 1, g.worker())));
  add(T, 'rocks', 'Falling or fallen rocks', tri(p('M30 79 33 40 42 48 40 56 50 64 48 79z') + dot(56, 57, 4) + dot(62, 67, 4.500) + dot(57, 76, 4)));
  add(T, 'winds', 'Side winds', tri(ln('M36 46V80', 3) + p('M37 46 68 52V60L37 64z') + rc(45, 47, 5, 16, W) + rc(57, 50, 5, 12, W)));
  add(T, 'plane', 'Low-flying aircraft or sudden aircraft noise', tri(at(50, 62, 1.05, g.plane())));
  add(T, 'lcgate', 'Level crossing with a gate or barrier ahead', tri(at(50, 64, 1, g.gate())));
  add(T, 'lcopen', 'Level crossing without a gate or barrier ahead', tri(at(50, 66, 1.05, g.train())));
  add(T, 'tramx', 'Trams crossing ahead', tri(at(50, 62, 1.05, g.tram())));
  add(T, 'quay', 'Quayside or river bank', tri(p('M22 72V62H50V79H45V72z') + at(60, 56, .62, g.side(), 35) + ln('M52 75q5-5 9 0t9 0', 3)));
  add(T, 'ice', 'Risk of ice', tri([0, 60, 120].map(a => `<g transform="rotate(${a} 50 62)">` + ln('M50 45V79M45 48 50 53 55 48M45 76 50 71 55 76', 3) + '</g>').join('')));
  add(T, 'queue', 'Traffic queues likely ahead', tri(at(50, 46, .58, g.car(R)) + at(50, 60, .58, g.car()) + at(50, 75, .6, g.car())));
  add(T, 'cable', 'Overhead electric cable', tri(p('M54 34 41 59H49L44 80 60 53H51z')));
  add(T, 'danger', 'Other danger ahead', tri(p('M45 34H55L53 64H47z') + dot(50, 73, 5)), 'A plate underneath says what the danger is.');
  // --- information
  add(I, 'oneway', 'One-way traffic', box(B, ln('M50 82V36', 12, W) + hd(50, 28, 0, 1.5, W), 22, 3, 56, 94), 'A rectangle. “Ahead only” is a circle.');
  add(I, 'noroad', 'No through road for vehicles', box(B, ln('M50 88V38', 11, W) + rc(30, 22, 40, 15, R)));
  add(I, 'priority', 'You have priority over oncoming vehicles', box(B, ln('M65 22V58', 8, R) + hd(65, 64, 180, .95, R) + ln('M36 80V38', 12, W) + hd(36, 32, 0, 1.3, W)), 'Make sure the other driver is going to stop.');
  add(I, 'mway', 'Start of motorway and motorway rules', box(B, p('M20 84 38 34H46L42 84zM80 84 62 34H54L58 84z', W) + rc(16, 30, 68, 7, W) + rc(26, 22, 4, 14, W) + rc(70, 22, 4, 14, W)));
  add(I, 'mwayend', 'End of motorway', box(B, p('M20 84 38 34H46L42 84zM80 84 62 34H54L58 84z', W) + rc(16, 30, 68, 7, W) + ln('M84 14 16 86', 8, R)));
  add(I, 'parking', 'Parking place', box(B, tx(50, 76, 72, 'P', W)));
  add(I, 'hospital', 'Hospital ahead', box(B, tx(50, 74, 68, 'H', W)), 'Some have accident and emergency facilities, shown in red.');
  add(I, 'buslane', 'Bus lane', box(B, at(30, 40, .95, g.bus(W)) + ln('M54 12V88', 4, W, 'stroke-dasharray="11 6"') + ln('M75 80V36', 9, W) + hd(75, 31, 0, 1, W) + tx(30, 70, 12, 'lane', W)), 'Check the times. With none shown, it works all day, every day.');
  add(I, 'count3', 'Countdown marker: 300 yards to the exit', box(B, [30, 50, 70].map(y => ln(`M28 ${y + 8} 72 ${y - 8}`, 8, W)).join(''), 18, 3, 64, 94), 'Each bar is 100 yards. Green on primary routes, and red bars on white count down to a hidden level crossing.');
  add(I, 'sos', 'Emergency area with a phone', box(B, rc(16, 14, 68, 36, '#f58220', 4) + tx(50, 41, 26, 'SOS', W) + tx(50, 67, 11, 'Emergency', W) + tx(50, 81, 11, 'area', W)), 'For emergencies only, where there is no hard shoulder.');
  add(I, 'redx', 'Lane closed: do not use it', rc(5, 5, 90, 90, '#15181a', 6) + ln('M25 25 75 75M75 25 25 75', 10, '#ff3124'), 'It is an offence to drive in a lane under a red X.');
  add(I, 'primary', 'Direction sign on a primary route', rc(2, 22, 96, 56, G, 5) + `<rect x="5" y="25" width="90" height="50" rx="3" fill="none" stroke="#fff" stroke-width="2"/>` + tx(12, 46, 14, 'York', W, 700, 'start') + tx(12, 66, 14, 'A64', Y, 700, 'start') + ln('M80 68V42', 6, W) + hd(80, 38, 0, .8, W), 'Green with yellow road numbers.');
  add(I, 'mdir', 'Direction sign on a motorway', rc(2, 22, 96, 56, B, 5) + `<rect x="5" y="25" width="90" height="50" rx="3" fill="none" stroke="#fff" stroke-width="2"/>` + tx(12, 47, 14, 'Leeds', W, 700, 'start') + tx(12, 66, 14, 'M1', W, 700, 'start') + rc(68, 55, 20, 14, K) + tx(78, 66, 11, '41', W), 'Blue. The junction number is in a black box.');
  add(I, 'local', 'Direction sign on a local route', rc(2, 26, 96, 48, W, 5) + `<rect x="4" y="28" width="92" height="44" rx="3" fill="none" stroke="#111" stroke-width="2.500"/>` + tx(50, 48, 13, 'Market Weston') + tx(50, 64, 13, 'B1111'), 'White with a black border.');
  add(I, 'tourist', 'Direction to a tourist attraction', rc(2, 26, 96, 48, '#7a3b12', 5) + `<rect x="5" y="29" width="90" height="42" rx="3" fill="none" stroke="#fff" stroke-width="2"/>` + p('M12 62V40h4v5h4v-5h4v5h4v-5h4V62z', W) + tx(65, 56, 14, 'Castle', W));
  add(I, 'diversion', 'Diversion route', rc(2, 26, 96, 48, Y, 4) + `<rect x="4" y="28" width="92" height="44" rx="3" fill="none" stroke="#111" stroke-width="2.500"/>` + tx(40, 55, 14, 'Diversion') + hd(84, 50, 90, .9), 'Follow the yellow signs or the symbol shown, such as a square or triangle.');
  add(I, 'bluebadge', 'Parking for Blue Badge holders', box(B, tx(30, 64, 46, 'P', W) + at(67, 52, 1.25, g.wheel(W))));
  // --- traffic light signals
  add(S, 'lred', 'Stop: wait behind the line', sig(1, 0, 0), 'Red on its own.');
  add(S, 'lredamber', 'Stop, but get ready to go', sig(1, 1, 0), 'Do not move over the line until green.');
  add(S, 'lgreen', 'Go if the way is clear', sig(0, 0, 1), 'Give way to people who are crossing.');
  add(S, 'lamber', 'Stop, unless it is unsafe to do so', sig(0, 1, 0), 'You may go on only if you are over the line or so close that stopping might cause a crash.');
  add(S, 'lfilter', 'You may go in the direction of the arrow only', rc(14, 3, 40, 94, '#1b1e20', 8) + dot(34, 20, 12, '#ff2a1f') + dot(34, 50, 12, '#3d2f12') + dot(34, 80, 12, '#11361f') + rc(56, 62, 36, 35, '#1b1e20', 6) + ln('M84 80H72', 5, '#17d873') + hd(69, 80, -90, .65, '#17d873'), 'A green filter arrow, whatever the other lights show.');
  add(S, 'lflash', 'You must stop: level crossing, or other twin red lights', rc(6, 24, 88, 46, '#1b1e20', 8) + dot(28, 40, 11, '#ff2a1f') + dot(72, 40, 11, '#5b1612') + dot(50, 56, 9, '#3d2f12'), 'Alternately flashing reds. Also at lifting bridges, airfields and fire stations.');
  // --- road markings
  add(P, 'mgive', 'Give way to traffic on the major road', road([4, 22, 40, 58, 76].map(x => wl(x, 22, 13, 5) + wl(x, 31, 13, 5)).join('') + p('M50 88 38 52H62z', W) + p('M50 78 43 57H57z', '#4b5054')), 'Double broken lines across your lane, sometimes with a painted triangle.');
  add(P, 'mstop', 'Stop line at a stop sign', road(wl(0, 22, 100, 9) + tx(50, 74, 34, 'STOP', W)), 'One thick solid line.');
  add(P, 'mcentre', 'Centre line', road([4, 60].map(y => wl(47, y, 6, 18)).join('')), 'Short lines, long gaps. Cross only when it is safe.');
  add(P, 'mhazard', 'Hazard warning line', road([0, 36, 72].map(y => wl(47, y, 6, 26)).join('')), 'Long lines, short gaps. Do not cross unless the road is clear well ahead.');
  add(P, 'msolid', 'Do not cross or straddle: solid line nearest you', road(wl(41, 0, 5, 100) + [4, 40, 76].map(y => wl(54, y, 5, 22)).join('')), 'You are on the left. You may cross if it is safe to enter premises or a side road, pass a stationary vehicle, or overtake a cycle, horse or road maintenance vehicle going at 10 mph or less.');
  add(P, 'mdyellow', 'No waiting at any time', road(rc(0, 0, 18, 100, '#b5b1a8') + rc(18, 0, 4, 100, '#d9d5cb') + rc(27, 0, 4, 100, Y) + rc(35, 0, 4, 100, Y)), 'Double yellow lines. Signs may give seasonal times.');
  add(P, 'msyellow', 'No waiting at the times shown on signs', road(rc(0, 0, 18, 100, '#b5b1a8') + rc(18, 0, 4, 100, '#d9d5cb') + rc(29, 0, 4, 100, Y)), 'A single yellow line.');
  add(P, 'mdred', 'No stopping at any time', road(rc(0, 0, 18, 100, '#b5b1a8') + rc(18, 0, 4, 100, '#d9d5cb') + rc(27, 0, 4, 100, '#e0251b') + rc(35, 0, 4, 100, '#e0251b')), 'Double red lines, on red routes.');
  add(P, 'mkerb', 'No loading or unloading at any time', road(rc(0, 0, 18, 100, '#b5b1a8') + rc(18, 0, 6, 100, '#d9d5cb') + [18, 28, 64, 74].map(y => rc(14, y, 10, 5, Y)).join('') + rc(30, 0, 4, 100, Y) + rc(38, 0, 4, 100, Y)), 'Pairs of yellow marks on the kerb. Single marks mean the times are on a sign.');
  add(P, 'mzigzag', 'Approach to a crossing: no parking or overtaking', road([14, 50, 86].map(x => ln(`M${x - 5} 100 ${x + 5} 75 ${x - 5} 50 ${x + 5} 25 ${x - 5} 0`, 5, W)).join('')));
  add(P, 'mschool', 'Keep clear: school entrance', road(ln('M10 10 24 24 38 10 52 24 66 10 80 24 94 10M10 88 24 74 38 88 52 74 66 88 80 74 94 88', 4, Y) + tx(50, 47, 17, 'SCHOOL', Y) + tx(50, 64, 13, 'KEEP CLEAR', Y)), 'Do not stop here, even to drop someone off.');
  add(P, 'mbox', 'Box junction: do not enter unless your exit is clear', road(`<g stroke="${Y}" stroke-width="3.500" fill="none"><rect x="12" y="12" width="76" height="76"/><path d="M12 31 31 12M12 50 50 12M12 69 69 12M12 88 88 12M31 88 88 31M50 88 88 50M69 88 88 69M88 31 69 12M88 50 50 12M88 69 31 12M88 88 12 12M69 88 12 31M50 88 12 50M31 88 12 69"/></g>`), 'You may wait in it to turn right if only oncoming traffic, or other right-turners, stop you.');
  add(P, 'mhatch', 'Hatched area with a broken edge', road(ln('M34 0V100M66 0V100', 4, W, 'stroke-dasharray="20 9"') + [8, 34, 60, 86].map(y => ln(`M36 ${y + 12} 64 ${y - 8}`, 6, W)).join('')), 'It separates traffic or protects right-turners. Do not enter unless necessary and you can see it is safe.');
  add(P, 'mhatchs', 'Hatched area with a solid edge', road(ln('M34 0V100M66 0V100', 4, W) + [8, 34, 60, 86].map(y => ln(`M36 ${y + 12} 64 ${y - 8}`, 6, W)).join('')), 'You must not enter it except in an emergency.');
  add(P, 'masl', 'Advanced stop line for cyclists', road(wl(10, 14, 80, 5) + wl(10, 70, 80, 5) + rc(10, 19, 80, 51, '#8c3a32') + at(50, 45, 1.2, g.bike(W))), 'Drivers stop at the first line and leave the box for cyclists.');
  add(P, 'mbus', 'Bus stop marking', road(rc(0, 0, 14, 100, '#b5b1a8') + `<rect x="22" y="8" width="56" height="84" fill="none" stroke="${Y}" stroke-width="4" stroke-dasharray="11 6"/>` + tx(50, 46, 16, 'BUS', Y) + tx(50, 64, 16, 'STOP', Y)), 'Do not stop or park here during its hours.');
  return { list: L, by: Object.fromEntries(L.map(s => [s.id, s])), g, at, groups: [[O, 'Orders', 'Circles give orders. A red ring nearly always tells you what you must not do.'], [M, 'Must do', 'Blue circles tell you what you must do.'], [T, 'Warnings', 'Triangles warn you about something ahead.'], [I, 'Information', 'Rectangles give information and directions.'], [S, 'Traffic lights', 'The order is red, red and amber, green, amber, then red again.'], [P, 'Road markings', 'The more paint, the more important the message.']], svg: (id, cls = 'sign') => { const s = SG.by[id]; return s ? svgEl(`<svg viewBox="0 0 100 100" class="${cls}" role="img" aria-label="Road sign">${s.svg}</svg>`) : null; } };
})();
