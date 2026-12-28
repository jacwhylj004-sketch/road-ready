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
  // --- added in 1.3: the rest of the signs and markings in The Highway Code
  const WK = 'works', V = 'vehicle', oct = (cx, cy, r, f = R) => { const a = r * .414; return `<path d="M${cx - a} ${cy - r}H${cx + a}L${cx + r} ${cy - a}V${cy + a}L${cx + a} ${cy + r}H${cx - a}L${cx - r} ${cy + a}V${cy - a}z" fill="${f}"/>`; };
  const plate = (g2, f = W, edge = K) => rc(8, 4, 84, 92, f, 5) + `<rect x="10.500" y="6.500" width="79" height="87" rx="3" fill="none" stroke="${edge}" stroke-width="2"/>` + g2;
  const cam = (x, y, s = 1, f = K) => at(x, y, s, rc(-16, -9, 28, 20, f, 3) + p('M12-5 20-10V12L12 7z', f) + dot(-2, 1, 6, W) + dot(-2, 1, 3.4, f) + rc(-12, -14, 9, 5, f));
  const pony = (f = K) => p('M-18 0q0-5 7-5H2L8-13l7 3 0 4-5 0L7 2 8 14H5L2 5H-8l-2 9h-3L-14 3-19 8z', f);
  const lamps = (c = '#ffb21a') => [[15, 15], [85, 15], [15, 85], [85, 85]].map(([x, y]) => dot(x, y, 6, c)).join('');
  const panel = g2 => rc(3, 3, 94, 94, '#15181a', 6) + g2;
  const stripes = (x, y, w, h, a, b, step = 14) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rc(0, 0, w, h, a)}${Array.from({ length: Math.ceil((w + h) / step) + 1 }, (_, i) => p(`M${i * step - h} ${h} ${i * step} 0 ${i * step + step / 2} 0 ${i * step - h + step / 2} ${h}z`, b)).join('')}</svg>`;
  // orders
  add(O, 's20end', 'End of 20 mph zone', plate(tx(50, 24, 13, 'ZONE', '#8a9094') + dot(50, 50, 20, '#8a9094') + dot(50, 50, 15.500, W) + tx(50, 58, 20, '20', '#8a9094') + tx(50, 84, 13, 'END') + ln('M74 26 26 74', 5)), 'Grey with a black bar: the 20 mph zone ends. Look for the new limit.');
  add(O, 'nocaravan', 'No towed caravans', ring(at(34, 52, .72, g.side()) + ln('M49 56H55', 3) + rc(55, 38, 24, 19, K, 3) + rc(59, 42, 7, 6, W) + dot(66, 60, 4)), 'You may tow other trailers, but not a caravan, past this sign.');
  add(O, 'noexplos', 'No vehicles carrying explosives', ring(rc(27, 35, 46, 30, '#f58220', 2) + p('M50 38 53 46 61 43 56 50 63 56 54 55 52 63 48 55 39 58 44 50 37 44 46 46z')), 'Often before tunnels.');
  add(O, 'length', 'No vehicles or combinations over the length shown', ring(tx(50, 54, 21, '10 m') + ln('M31 66H69', 3) + hd(29, 66, -90, .42) + hd(71, 66, 90, .42)), 'The length includes anything you are towing.');
  add(O, 'permit', 'Parking restricted to permit holders', plate(rc(31, 11, 38, 38, B, 3) + tx(50, 43, 34, 'P', W) + tx(50, 64, 11, 'Permit') + tx(50, 77, 11, 'holders') + tx(50, 90, 11, 'only')), 'Without the right permit you must not park there during the times shown.');
  add(O, 'nostopbus', 'No stopping during the times shown except for buses', plate(dot(50, 30, 21, R) + dot(50, 30, 16, B) + ln('M38 18 62 42M62 18 38 42', 5, R) + tx(50, 64, 11, 'BUS STOP') + tx(50, 80, 10, 'Mon - Sat') + tx(50, 91, 9, '7 am - 7 pm')), 'Goes with a bus stop clearway marking. Do not stop there, even to drop someone off.');
  add(O, 'nostopset', 'No stopping during the times shown, except to set down or pick up passengers', plate(dot(50, 30, 21, R) + dot(50, 30, 16, B) + ln('M38 18 62 42M62 18 38 42', 5, R) + tx(50, 64, 11, 'Urban') + tx(50, 77, 11, 'Clearway') + tx(50, 91, 9, '8 - 9.30 am')), 'An urban clearway: stop only as long as it takes people to get in or out.');
  // must do and lanes
  add(I, 'tramcross', 'Pedestrian crossing point over a tramway', box(W, at(33, 46, .95, g.man()) + at(66, 46, 1, g.tram()) + tx(50, 84, 8.500, 'LOOK BOTH WAYS')), 'Seen by people on foot where a path crosses tram tracks.');
  add(I, 'buscyclelane', 'With-flow bus and cycle lane', box(B, at(27, 34, .75, g.bus(W)) + at(27, 64, .8, g.bike(W)) + ln('M52 10V90', 4, W, 'stroke-dasharray="11 6"') + ln('M74 82V40', 9, W) + hd(74, 34, 0, 1, W)), 'Buses and cycles may use the lane, in the same direction as other traffic. Check the times.');
  add(I, 'contrabus', 'Contraflow bus lane', box(B, ln('M27 82V40', 9, W) + hd(27, 34, 0, 1, W) + ln('M50 10V90', 4, W) + at(73, 34, .72, g.bus(W)) + ln('M73 50V72', 7, W) + hd(73, 78, 180, .8, W)), 'Buses come towards you in their own lane, against the flow of the other traffic.');
  add(I, 'cyclelane', 'With-flow pedal cycle lane', box(B, at(27, 52, .95, g.bike(W)) + ln('M52 10V90', 4, W, 'stroke-dasharray="11 6"') + ln('M74 82V40', 9, W) + hd(74, 34, 0, 1, W)), 'Do not drive or park in a cycle lane with a solid line during its hours.');
  // warnings
  add(T, 'stopahead', 'Distance to STOP line ahead', tri(oct(50, 62, 15) + tx(50, 65, 7.500, 'STOP', W)), 'A plate below gives the distance to the STOP line.');
  add(T, 'giveahead', 'Distance to Give Way line ahead', tri(`<path d="M50 76 36 52H64z" fill="${W}" stroke="${R}" stroke-width="4.500" stroke-linejoin="round"/>`), 'A plate below gives the distance to the Give Way line.');
  add(T, 'bendjunc', 'Junction on a bend ahead', tri(ln('M40 80V66Q40 50 58 44', 8) + hd(63, 42, 70, .8) + ln('M41 63H62', 5)), 'Traffic may be joining or turning where you cannot see far.');
  add(T, 'openbridge', 'Opening or swing bridge ahead', tri(p('M24 79H74V74H24z') + p('M30 74 34 66H44L48 74z') + p('M52 70 66 44 71 47 57 72z') + ln('M24 74H50', 3)), 'Lights or barriers may stop you while the bridge opens.');
  add(T, 'signalsoff', 'Traffic signals not in use', tri(rc(42, 34, 16, 46, K, 4) + dot(50, 43, 5, '#888') + dot(50, 57, 5, '#888') + dot(50, 71, 5, '#888') + ln('M33 78 67 37', 9, W) + ln('M33 78 67 37', 4.500)), 'Treat the junction with great care. Nobody has priority.');
  add(T, 'tunnel', 'Tunnel ahead', tri(p('M27 80V64Q27 42 50 42T73 64V80H63V65Q63 52 50 52T37 65V80z')), 'Take off sunglasses and switch on dipped headlights before you go in.');
  add(T, 'lcx', 'Level crossing without barrier', `<g transform="rotate(35 50 50)"><rect x="43" y="3" width="14" height="94" fill="#fff" stroke="${R}" stroke-width="3.500"/></g><g transform="rotate(-35 50 50)"><rect x="43" y="3" width="14" height="94" fill="#fff" stroke="${R}" stroke-width="3.500"/></g>` + `<g transform="rotate(35 50 50)"><rect x="44.800" y="4.800" width="10.400" height="90.400" fill="#fff"/></g>`, 'This cross is at the crossing itself. Stop when the red lights flash.');
  add(T, 'headroom', 'Available headroom indicated', tri(tx(50, 66, 13, '4.4 m') + ln('M50 43V52', 3) + hd(50, 42, 0, .4) + ln('M50 70V75', 3) + hd(50, 77, 180, .4)), 'A warning triangle. The round sign with a height is an order: vehicles over it must not pass.');
  add(T, 'chevrons', 'Sharp deviation of route to the left', rc(3, 22, 94, 56, K, 4) + [22, 46, 70].map(x => p(`M${x + 6} 32 ${x - 8} 50 ${x + 6} 68 ${x + 16} 68 ${x + 2} 50 ${x + 16} 32z`, W)).join(''), 'The chevrons point the way the road goes. Reversed chevrons mean a sharp deviation to the right.');
  add(T, 'lightsahead', 'Light signals ahead at a level crossing, airfield or bridge', tri(rc(34, 50, 32, 26, K, 4) + dot(42, 58, 4.500, '#f22') + dot(58, 58, 4.500, '#f22') + dot(50, 69, 4, '#fa0')), 'Be ready for twin flashing red lights that mean stop.');
  add(T, 'minilights', 'Miniature warning lights at a level crossing', rc(12, 4, 76, 92, K, 6) + dot(38, 24, 10, '#ff2a1f') + dot(62, 24, 10, '#17d873') + tx(50, 52, 13, 'STOP', W) + tx(50, 67, 10, 'when red', W) + tx(50, 81, 10, 'light shows', W), 'Used at some crossings with gates you open yourself. Do not cross when the red light shows.');
  add(T, 'ponies', 'Wild horses or ponies', tri(at(50, 65, 1.1, pony())), 'Common in the New Forest and on moorland. Slow down and pass wide.');
  add(T, 'softverge', 'Soft verges', tri(p('M22 79V73H50L60 79z') + ln('M50 73 62 79', 2) + at(47, 62, .62, g.side(), 16)), 'Keep off the edge of the road: the verge may not take your weight.');
  add(T, 'worded', 'Worded warning sign', rc(3, 22, 94, 56, W, 4) + `<rect x="6" y="25" width="88" height="50" rx="3" fill="none" stroke="${R}" stroke-width="5"/>` + tx(50, 47, 13, 'REDUCE') + tx(50, 64, 13, 'SPEED NOW'), 'A rectangle with a red border warns in words.');
  add(T, 'grounding', 'Risk of grounding', tri(p('M22 79H78V75H68Q50 58 32 75H22z') + at(50, 54, .62, g.lorry())), 'Long, low vehicles may ground on the hump. Often at level crossings.');
  add(T, 'humpsdist', 'Distance over which road humps extend', tri(p('M24 79H76V75H66Q50 52 34 75H24z')) + rc(16, 84, 68, 14, W, 2) + `<rect x="17" y="85" width="66" height="12" rx="2" fill="none" stroke="#111" stroke-width="1.500"/>` + tx(50, 94.500, 9, 'for ½ mile'), 'The plate says how far the humps go on.');
  // information
  add(I, 'cpz', 'Entrance to a controlled parking zone', plate(tx(50, 24, 11, 'CONTROLLED') + tx(50, 40, 14, 'ZONE') + rc(28, 48, 44, 6, Y) + tx(50, 72, 10, 'Mon - Sat') + tx(50, 86, 8.500, '8.30 am - 6.30 pm')), 'Inside the zone, single yellow lines apply at the times on this sign, even without plates.');
  add(I, 'cpzend', 'End of controlled parking zone', plate(tx(50, 28, 11, 'CONTROLLED', '#8a9094') + tx(50, 46, 14, 'ZONE', '#8a9094') + rc(28, 54, 44, 6, '#c9cdd0') + tx(50, 84, 15, 'ENDS')), 'Waiting restrictions from here are shown by their own signs.');
  add(I, 'ccz', 'Entrance to a congestion charging zone', plate(dot(50, 38, 25, R) + tx(50, 51, 36, 'C', W) + tx(50, 80, 11, 'Charge zone')), 'You may have to pay to drive in the zone.');
  add(I, 'hov', 'Lane for high occupancy vehicles (HOV)', box(B, `<path d="M50 14 74 38 50 62 26 38z" fill="none" stroke="#fff" stroke-width="5"/>` + tx(50, 45, 18, '2+', W) + tx(50, 84, 13, 'HOV lane', W)), 'Only vehicles carrying at least the number of people shown, and others the signs allow, may use it.');
  add(I, 'motopark', 'Parking place for solo motorcycles', box(B, tx(30, 72, 58, 'P', W) + at(70, 58, .8, g.moto(W))), 'Only motorcycles may park here.');
  add(I, 'lanes', 'Appropriate traffic lanes at a junction ahead', box(G, ln('M28 88V54Q28 44 20 40', 7, W) + hd(16, 38, -65, .6, W) + ln('M50 88V40', 7, W) + hd(50, 34, 0, .6, W) + ln('M72 88V54Q72 44 80 40', 7, W) + hd(84, 38, 65, .6, W) + tx(28, 24, 10, 'A1', Y) + tx(72, 24, 10, 'A64', Y)), 'Get into the lane for where you are going in good time.');
  add(I, 'slippri', 'Traffic on the main carriageway from the right has priority over joining traffic', box(B, ln('M64 90V22', 12, W) + hd(64, 16, 0, 1.1, W) + ln('M22 90Q24 66 46 56', 6, W) + wl(46, 48, 4, 16)), 'Give way to traffic already on the main road when you join.');
  add(I, 'varcam', 'Variable speed limit with camera enforcement', plate(dot(50, 32, 22, R) + dot(50, 32, 17, W) + tx(50, 41, 22, '50') + cam(52, 76, .9)), 'The limit can change. Cameras check it.');
  add(I, 'camera', 'Area where cameras enforce traffic rules', box(W, cam(50, 46, 1.4) + tx(50, 84, 10, 'Traffic cameras')), 'Cameras may check speed, bus lanes, red lights or other rules.');
  add(I, 'services', 'Motorway service area', box(B, tx(50, 28, 13, 'Services', W) + rc(18, 42, 14, 24, W, 2) + rc(32, 46, 3, 14, W) + p('M44 44H60L58 64H46z', W) + rc(66, 52, 20, 10, W) + rc(66, 46, 6, 6, W) + tx(50, 86, 10, 'Next exit', W)), 'The safest place to stop on a motorway if you need a break or have a problem.');
  add(I, 'tinfo', 'Tourist information point', box('#7a3b12', tx(50, 78, 70, 'i', W)), 'Brown signs are for places of interest and visitor facilities.');
  add(I, 'homezone', 'Home zone entry', box(W, tx(50, 24, 12, 'Home Zone') + p('M16 60 32 44 48 60V82H16z') + rc(28, 68, 8, 14, W) + at(62, 66, .8, g.man()) + at(78, 70, .6, g.man())), 'People may use the whole street. Drive very slowly and expect children playing.');
  // road works
  add(WK, 'stopboard', 'Manually operated temporary STOP sign', rc(47, 64, 6, 34, '#555') + oct(50, 36, 31, W) + oct(50, 36, 28) + tx(50, 43, 19, 'STOP', W), 'Stop and wait until it is turned to GO.');
  add(WK, 'goboard', 'Manually operated temporary GO sign', rc(47, 64, 6, 34, '#555') + dot(50, 36, 31, W) + dot(50, 36, 28, G) + tx(50, 45, 24, 'GO', W), 'Go on with care. The road ahead may be one lane.');
  add(WK, 'chippings', 'Loose chippings', tri(at(50, 54, .65, g.car()) + [[36, 74], [42, 68], [58, 70], [64, 76], [50, 78], [31, 79], [69, 79]].map(([x, y]) => dot(x, y, 2.500)).join('')), 'Slow down and leave a bigger gap: stones thrown up can break windscreens.');
  add(WK, 'temphazard', 'Temporary hazard at road works', rc(2, 2, 96, 96, Y, 8) + tri(p('M45 34H55L53 64H47z') + dot(50, 73, 5)), 'A yellow backing board marks a temporary sign.');
  add(WK, 'laneclosed', 'Temporary lane closure', box(Y, ln('M26 88V40', 7) + hd(26, 34, 0, .7) + ln('M50 88V40', 7) + hd(50, 34, 0, .7) + ln('M74 88V54', 7) + rc(62, 42, 24, 9, R)), 'The red bar shows which lane is closed. Move over in good time.');
  add(WK, 'worksveh', 'Works vehicle blocking a lane: pass on the side the arrow shows', rc(4, 10, 92, 80, K, 6) + lamps() + at(22, 22, .56, blue(ln('M70 30 40 60', 11, W) + hd(35, 65, -135, 1.4, W))), 'On the back of slow or stopped works vehicles, with no cones on the road. Pass on the left here.');
  add(WK, 'worksspeed', 'Mandatory speed limit ahead', box(Y, at(26, 8, .48, ring(tx(50, 66, 46, '40'))) + tx(50, 84, 15, 'AHEAD')), 'The limit is the law, not advice. It starts at the next sign.');
  add(WK, 'worksend', 'End of road works and any temporary restrictions', box(Y, tx(50, 34, 15, 'END OF') + tx(50, 54, 15, 'ROAD') + tx(50, 74, 15, 'WORKS')), 'Temporary limits end here. Return to the normal limit for the road.');
  add(WK, 'crossover', 'One lane crossover at contraflow road works', box(Y, rc(47, 10, 6, 80, '#c33') + ln('M30 88V66Q30 52 50 46T70 22', 7) + hd(72, 16, 20, .7)), 'Slow down: the camber changes and there is no permanent barrier from oncoming traffic.');
  // road markings
  add(P, 'medge', 'Edge line', road(wl(10, 0, 4, 100) + [4, 40, 76].map(y => wl(56, y, 5, 18)).join('')), 'A solid white line marks the edge of the road. Rumble strips may be built in.');
  add(P, 'mlane', 'Lane line', road(wl(6, 0, 4, 100) + [2, 30, 58, 86].map(y => wl(48, y, 4, 12)).join('') + ln('M27 84V52', 5, W) + hd(27, 47, 0, .55, W) + ln('M71 84V52', 5, W) + hd(71, 47, 0, .55, W)), 'Short dashes between lanes going the same way. Keep between them.');
  add(P, 'mround', 'Give way to traffic from the right at a roundabout', road([4, 22, 40, 58, 76].map(x => wl(x, 40, 13, 6)).join('')), 'A single broken line across the lane.');
  add(P, 'mmini', 'Give way to traffic from the right at a mini-roundabout', road([4, 22, 40, 58, 76].map(x => wl(x, 82, 13, 6)).join('') + dot(50, 38, 22, W) + dot(50, 38, 20, '#e8e8e8')), 'Go round the white circle if you can. Large vehicles may have to drive over it.');
  add(P, 'msred', 'No stopping during the times shown on signs', road(rc(0, 0, 18, 100, '#b5b1a8') + rc(18, 0, 4, 100, '#d9d5cb') + rc(29, 0, 4, 100, '#e0251b')), 'A single red line, on red routes. Check the sign for the times.');
  add(P, 'mloadbay', 'Loading bay', road(rc(0, 0, 14, 100, '#b5b1a8') + `<rect x="22" y="6" width="56" height="88" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 6"/>` + tx(50, 46, 9.500, 'LOADING', W) + tx(50, 64, 9.500, 'ONLY', W)), 'Only for vehicles loading or unloading.');
  add(P, 'mtri', 'Warning of Give Way just ahead', road(p('M50 94 28 14H72z', W) + p('M50 78 38 26H62z', '#4b5054')), 'A long white triangle on the road.');
  add(P, 'mreserved', 'Parking space reserved for the vehicles named', road(rc(0, 0, 14, 100, '#b5b1a8') + `<rect x="22" y="8" width="56" height="84" fill="none" stroke="#fff" stroke-width="4"/>` + tx(50, 56, 10, 'DOCTOR', W)), 'Only the vehicles named may park there.');
  add(P, 'mkeepclear', 'Do not block that part of the road', road(wl(8, 16, 84, 4) + wl(8, 80, 84, 4) + tx(50, 46, 17, 'KEEP', W) + tx(50, 68, 17, 'CLEAR', W)), 'Keep the marked area clear, even in a queue.');
  // motorway and lane signals
  add(S, 'mwfog', 'Reduced visibility ahead', panel(lamps() + tx(50, 60, 26, 'Fog', '#ffb21a')), 'Slow down and expect fog or spray.');
  add(S, 'mw60', 'Temporary maximum speed advised', panel(lamps() + tx(50, 63, 36, '60', W)), 'Advice with no red ring. A number inside a red ring is the law.');
  add(S, 'mwend', 'End of restriction', panel(lamps() + ln('M70 28 30 72', 7, W)), 'The temporary limit or warning has ended.');
  add(S, 'mwgreen', 'Lane available to traffic facing the sign', panel(ln('M50 24V62', 9, '#17d873') + hd(50, 70, 180, 1.1, '#17d873')), 'A green arrow above a lane.');
  add(S, 'mwwhite', 'Change lanes in the direction shown', panel(ln('M68 28 38 58', 9, W) + hd(33, 63, -135, 1.1, W)), 'A white diagonal arrow above your lane: move over.');
  // vehicle markings
  add(V, 'vrear', 'Rear markings on a large goods vehicle or long trailer', rc(4, 30, 92, 40, R, 3) + stripes(8, 34, 84, 32, Y, R), 'For goods vehicles over 7,500 kg, trailers over 3,500 kg, and builders’ skips in the road.');
  add(V, 'vhazard', 'Hazard warning plate: the tanker carries dangerous goods', rc(4, 26, 66, 48, '#f58220', 2) + `<rect x="5.500" y="27.500" width="63" height="45" fill="none" stroke="#111" stroke-width="3"/>` + rc(5, 49, 64, 3) + tx(37, 45, 15, '33') + tx(37, 68, 15, '1203') + `<path d="M84 34 98 50 84 66 70 50z" fill="${R}" stroke="#111" stroke-width="1.500"/>` + p('M84 42q5 6 1 13-6-2-5-7 1 3 3 3-3-5 1-9z', K), 'In a crash, tell the emergency services what the plate says. Keep well away.');
  add(V, 'vproj', 'Projection marker: a load sticks out more than 2 metres', `<rect x="18" y="8" width="64" height="84" fill="#111"/>` + stripes(21, 11, 58, 78, W, R, 16), 'Side and end markers are both needed when a load sticks out more than 2 metres at the front or back.');
  add(V, 'vschool', 'School bus', rc(8, 8, 84, 84, Y, 4) + `<rect x="11" y="11" width="78" height="78" fill="none" stroke="#111" stroke-width="3"/>` + pair(1.05), 'Shown in the front or back window of a bus or coach. Expect children getting on and off.');
  // --- added in 1.4: more of Know Your Traffic Signs (GOV.UK, December 2023 edition), and arm signals
  const AR = 'arm', cir = (x, y, r, c = K, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`, wide = (f, g2, e = W) => rc(2, 24, 96, 52, f, 5) + `<rect x="4.500" y="26.500" width="91" height="47" rx="3" fill="none" stroke="${e}" stroke-width="2"/>` + g2;
  // orders
  add(O, 'nomotorsolo', 'No motor vehicles except solo motorcycles', ring(at(50, 51, 1.45, g.side())), 'A car alone in a red ring. With a motorcycle above it, motorcycles are banned too.');
  add(O, 'nosolo', 'No solo motorcycles', ring(at(50, 53, 1.35, g.moto())));
  add(O, 'nohorse', 'No ridden or accompanied horses', ring(at(50, 55, 1.2, g.horse())));
  add(O, 'nocart', 'No horse-drawn vehicles', ring(at(38, 53, .75, pony()) + rc(56, 44, 20, 9) + cir(61, 60, 6) + cir(74, 60, 4) + ln('M48 50H57', 2.5)));
  add(O, 'noartic', 'No articulated vehicles', ring(rc(20, 40, 38, 17) + p('M61 57V43h9l7 7v7z') + ln('M56 55h7', 3) + [27, 36, 65, 73].map(x => dot(x, 60, 4)).join('')));
  add(O, 'lorryend', 'End of goods vehicle restriction', dot(50, 50, 47, '#8b9196') + dot(50, 50, 44, W) + at(50, 50, 1.2, g.lorry('#8b9196')) + ln('M80 20 20 80', 7), 'Grey with a black diagonal line: the ban on lorries over the weight shown is over.');
  add(O, 'tunnelcode', 'No vehicles carrying dangerous goods of the class shown, in the tunnel ahead', ring(p('M27 66V48Q27 28 50 28T73 48V66H62V49Q62 39 50 39T38 49V66z')) + rc(38, 68, 24, 24, W, 2) + tx(50, 87, 20, 'C'), 'The letter shows which loads are banned.');
  add(O, 'stoppolice', 'Stop: shown by a police officer or traffic warden', rc(47, 62, 6, 37, '#555') + dot(50, 36, 34, R) + dot(50, 36, 26, W) + rc(24, 27, 52, 18) + tx(50, 42, 15, 'STOP', W) + tx(50, 58, 9, 'POLICE'), 'You must not go past it.');
  add(O, 'redclear', 'Red route clearway: no stopping at any time', plate(dot(50, 38, 26, R) + dot(50, 38, 20, B) + ln('M36 24 64 52M64 24 36 52', 6, R) + tx(50, 76, 11, 'Red route') + tx(50, 88, 10, 'No stopping')), 'There may be no red lines on the road.');
  add(O, 'nopavepark', 'No parking on the verge or footway', plate(dot(50, 38, 26, R) + dot(50, 38, 20, B) + ln('M36 24 64 52', 6, R) + tx(50, 76, 9.5, 'on verge or') + tx(50, 87, 9.5, 'footway')));
  add(O, 'noentrycyc', 'No entry for vehicles except cycles', dot(50, 36, 33, R) + rc(27, 30, 46, 12, W) + rc(10, 72, 80, 24, W, 3) + `<rect x="11" y="73" width="78" height="22" rx="2" fill="none" stroke="#111" stroke-width="2"/>` + tx(37, 88, 11, 'Except') + at(72, 84, .62, g.bike()));
  // must do
  add(M, 'tr', 'Turn right', blue(ln('M20 50H62', 11, W) + hd(68, 50, 90, 1.4, W)), 'A straight arrow: turn here.');
  add(M, 'keepright', 'Keep right', blue(ln('M30 30 60 60', 11, W) + hd(65, 65, 135, 1.4, W)));
  add(M, 'sepcycle', 'Separated track and path for cycles and pedestrians', blue(at(31, 52, .82, g.bike(W)) + ln('M50 12V88', 3, W) + at(69, 52, 1, g.man(W))), 'Each has their own side of the line.');
  add(M, 'horseshare', 'Route shared by horses, cycles and pedestrians', blue(at(50, 32, .85, g.horse(W)) + at(30, 65, .75, g.man(W)) + at(64, 66, .78, g.bike(W))));
  add(M, 'bustaxi', 'Buses, cycles, motorcycles and taxis only', blue(at(50, 27, .95, g.bus(W)) + at(31, 53, .72, g.bike(W)) + at(68, 53, .74, g.moto(W)) + tx(50, 82, 17, 'taxi', W)), 'Private cars may not use it.');
  // warnings
  add(T, 'mergeright', 'Traffic joins from the right', tri(ln('M46 80V50', 8) + hd(46, 44, 0, .95) + ln('M64 78Q60 68 48 62', 5)));
  add(T, 'lorrytip', 'Risk of lorries overturning on the bend', tri(at(50, 58, .95, g.lorry(), 24) + ln('M30 79Q50 70 70 79', 3)), 'Slow down well before a bend like this, above all with a load or a caravan.');
  add(T, 'helicopter', 'Low-flying helicopters or sudden helicopter noise', tri(ln('M32 48H68M50 48V54', 3) + p('M40 66q0-12 14-12 10 0 11 9 0 6-8 6H46q-5 0-6-3z') + ln('M40 60 27 57M27 53V61', 3.5) + ln('M42 75H64M48 69V75M58 69V75', 2.5)));
  add(T, 'tank', 'Slow-moving military vehicles likely', tri(p('M28 70q0-6 6-6H66q6 0 6 6t-6 6H34q-6 0-6-6z') + rc(40, 54, 20, 10, K, 3) + ln('M42 58 27 53', 4)));
  add(T, 'toad', 'Migrating toads crossing', tri(p('M32 75q2-14 16-16 5-7 11-2 8 2 8 8-1 5-8 5l4 6H52l-6-3-5 3z') + dot(59, 60, 1.8, W)), 'Seen mostly in early spring.');
  add(T, 'sheep', 'Sheep', tri(p('M31 62q0-9 9-8 4-4 9-1 6-3 9 1 7-1 7 5l6 3-2 5-6-1q-2 4-6 4H40q-8 0-9-8z') + ln('M41 69V79M57 69V79', 4)));
  add(T, 'fowl', 'Wild fowl', tri(p('M34 66q4 10 16 10 13 0 14-12V54q0-3 3-3l5 1q-3-8-9-7-6 1-6 8v6q-6 6-23 7z')));
  add(T, 'hedgehog', 'Small wild animals', tri(p('M30 74q0-18 20-18 13 0 17 11l5 5-3 3z') + ln('M36 60 32 54M43 56 41 49M51 55 51 48M58 57 61 51M31 67 25 64', 2.5)), 'Slow down: drivers who swerve to miss one can hit something worse.');
  add(T, 'farm', 'Agricultural vehicles', tri(at(47, 62, 1, cir(-10, 5, 9, K, 5) + cir(14, 9, 5, K, 4) + p('M-14-6V-19H2V-7H18V5H-2q-1-10-12-11z') + rc(-10, -15, 9, 7, W))), 'Expect a slow vehicle, or mud on the road.');
  add(T, 'cartw', 'Horse-drawn vehicles likely', tri(at(39, 66, .72, pony()) + rc(54, 58, 15, 8) + cir(58, 72, 5) + cir(68, 72, 3.5) + ln('M48 63H55', 2.5)));
  add(T, 'cowman', 'Supervised cattle crossing ahead', tri(at(58, 67, .78, g.cow()) + at(35, 66, .68, g.man())), 'Stop when the person signals, or when the amber or red lights show.');
  add(T, 'grid', 'Cattle grid', tri(at(50, 56, .7, g.cow()) + [30, 38, 46, 54, 62, 70].map(x => ln(`M${x} 70V80`, 3)).join('') + ln('M26 69H74M26 81H74', 2.5)));
  add(T, 'blindped', 'Blind or disabled people likely to cross', tri(at(50, 54, .82, g.man()) + ln('M54 52 66 70', 2.5) + rc(29, 72, 42, 10, W) + tx(50, 81, 10, 'Blind')));
  add(T, 'bells', 'Overhead bells warn tall vehicles near an electric railway', tri(ln('M30 50H70', 3) + [38, 50, 62].map(x => ln(`M${x} 50v6`, 2) + p(`M${x - 5} 68q1-11 5-11t5 11z`) + dot(x, 70, 1.8)).join('')));
  add(T, 'trybrakes', 'Try your brakes', plate(tx(50, 45, 22, 'Try') + tx(50, 70, 18, 'brakes')), 'Seen after a ford and before a steep hill.');
  add(T, 'reduce', 'Slow down now for the hazard on the sign above', rc(4, 14, 92, 72, R, 5) + tx(50, 45, 19, 'REDUCE', W) + tx(50, 71, 20, 'SPEED', W), 'White words on red, usually below a bend or roundabout warning.');
  add(T, 'maxbend', 'Advised top speed for the bend', rc(14, 20, 72, 60, W, 4) + `<rect x="16" y="22" width="68" height="56" rx="3" fill="none" stroke="#111" stroke-width="2.500"/>` + tx(50, 48, 17, 'Max') + tx(50, 70, 20, '30'), 'Advice, not a limit, but the bend is likely to be sharp.');
  // information
  add(I, 'dualahead', 'Dual carriageway ahead', box(B, ln('M70 82V36', 8, W) + hd(70, 30, 0, 1, W) + ln('M30 18V64', 8, W) + hd(30, 70, 180, 1, W) + rc(47, 14, 6, 72, W)));
  add(I, 'passplace', 'Passing place on a narrow road', box(W, tx(50, 47, 18, 'Passing') + tx(50, 68, 18, 'place'), 5, 20, 90, 60), 'Never park in one.');
  add(I, 'unsuithgv', 'Route not suitable for heavy goods vehicles', box(B, tx(50, 24, 12, 'Unsuitable for', W) + rc(14, 32, 72, 56, W, 3) + at(50, 62, 1.25, g.lorry())));
  add(I, 'lorryroute', 'Route recommended for goods vehicles', rc(4, 22, 92, 56, K, 5) + at(36, 50, 1.1, g.lorry(W)) + ln('M80 68V46', 5, W) + hd(80, 41, 0, .7, W), 'A white lorry on black shows the way for lorries.');
  add(I, 'ringroad', 'Ring road', wide(G, rc(12, 36, 26, 28, W, 4) + tx(25, 59, 24, 'R', G) + tx(62, 47, 12, 'Ring', W) + tx(62, 62, 12, 'road', W)), 'The letter R marks a ring road.');
  add(I, 'picnic', 'Picnic site', box('#7a3b12', p('M50 18 72 58H56V70H44V58H28z', W) + ln('M20 74H80M28 74 22 88M72 74 78 88', 5, W)));
  add(I, 'campsite', 'Camping and caravan site', box('#7a3b12', p('M28 34 46 66H10z', W) + p('M28 50 34 66H22z', '#7a3b12') + rc(52, 42, 34, 22, W, 6) + rc(58, 47, 10, 8, '#7a3b12') + dot(67, 66, 5, W) + ln('M86 62h6', 3, W)));
  add(I, 'station', 'Railway station', wide(W, ln('M14 44H44M14 56H44M24 34 36 44 24 56 36 66', 4.5, R) + tx(70, 55, 14, 'Station'), K));
  add(I, 'airport', 'Direction to an airport', wide(G, at(30, 52, 1.05, g.plane(W)) + tx(68, 55, 13, 'Airport', W)));
  add(I, 'ferry', 'Direction to a car ferry', wide(G, p('M12 58H46L40 68H18z', W) + rc(20, 48, 18, 9, W) + rc(26, 40, 6, 9, W) + tx(70, 55, 13, 'Ferry', W)));
  add(I, 'wc', 'Public toilets', box(B, at(30, 54, 1.35, g.man(W)) + ln('M50 20V80', 3, W) + at(70, 54, 1.35, g.man(W) + p('M-8 6 0-11 9 6z', W))));
  add(I, 'restrictahead', 'Weight limit on a road ahead, with a way round it', box(W, ln('M34 88V30', 7) + ln('M34 58H64', 6) + dot(74, 58, 15, R) + dot(74, 58, 11, W) + tx(74, 62, 10, '7.5T') + hd(34, 24, 0, .85)), 'Plan your turn before you reach the limit.');
  add(I, 'buslaneahead', 'Bus lane on the road at the junction ahead', box(B, ln('M22 52H78', 7, W) + at(50, 28, .95, g.bus(W)) + tx(50, 70, 14, 'lane', W) + hd(80, 52, 90, .9, W), 5, 5, 90, 80));
  add(I, 'buslaneend', 'End of bus lane', box(B, tx(50, 32, 16, 'End of', W) + at(50, 54, 1.1, g.bus(W)) + tx(50, 84, 16, 'lane', W)));
  add(I, 'cyclelaneend', 'End of cycle lane, track or route', box(B, at(50, 38, 1.2, g.bike(W)) + tx(50, 76, 22, 'END', W)));
  add(I, 'cyclenet', 'Route on the National Cycle Network', box(B, at(50, 34, 1.15, g.bike(W)) + rc(32, 56, 36, 26, R, 3) + tx(50, 76, 20, '4', W)), 'A red patch holds the national route number.');
  add(I, 'noroadcyc', 'No through road, except for cycles', box(B, ln('M58 88V44', 10, W) + rc(40, 28, 36, 14, R) + ln('M58 60H34V24', 4, W) + at(26, 24, .5, g.bike(W))));
  add(I, 'quietlane', 'Start of a Quiet Lane', box(G, at(30, 36, .85, g.man(W)) + at(66, 38, .9, g.bike(W)) + at(34, 70, .62, g.horse(W)) + at(68, 72, .7, g.side(W))), 'People may be walking, cycling or riding anywhere on the road.');
  add(I, 'pedzone', 'Entrance to a pedestrian zone', plate(tx(50, 19, 9.5, 'PEDESTRIAN') + tx(50, 30, 9.5, 'ZONE') + dot(50, 52, 17, R) + dot(50, 52, 13, W) + tx(50, 80, 8, 'No vehicles') + tx(50, 90, 8, '10 am - 4 pm')), 'The empty ring bans all vehicles. A plate gives the hours and any exceptions.');
  add(I, 'cleanair', 'Clean Air Zone', box(G, p('M50 16q22 6 22 24T50 60 28 44q0-10 8-14 2-10 14-14z', W) + tx(50, 45, 12, 'CLEAN', G) + tx(50, 80, 12, 'AIR ZONE', W)), 'Older, dirtier vehicles may be charged. Check your car on GOV.UK.');
  add(I, 'lez', 'Low Emission Zone', plate(dot(50, 34, 24, R) + dot(50, 34, 18.500, W) + tx(50, 40, 15, 'LOW') + tx(50, 74, 11, 'EMISSION') + tx(50, 87, 11, 'ZONE')), 'In Scotland, cars that do not meet the standard may not enter.');
  add(I, 'evbay', 'Electric vehicle charging only', box(B, tx(30, 60, 50, 'P', W) + rc(56, 26, 22, 34, W, 3) + p('M69 30 61 44H67L64 56 74 41H68z', B) + ln('M78 40h6v18', 3, W) + tx(50, 84, 11, 'Electric only', W)));
  add(I, 'paybay', 'Pay to park at the ticket machine', box(B, tx(30, 48, 42, 'P', W) + rc(60, 18, 22, 34, W, 3) + dot(71, 30, 6, B) + rc(65, 41, 12, 4, B) + tx(50, 70, 12, 'Pay at', W) + tx(50, 85, 12, 'machine', W)));
  add(I, 'taxirank', 'Taxi rank: no stopping except taxis', plate(dot(50, 32, 20, R) + dot(50, 32, 15.500, B) + ln('M39 21 61 43M61 21 39 43', 4.500, R) + tx(50, 70, 13, 'Except') + tx(50, 86, 14, 'taxis')));
  add(I, 'loadonly', 'Loading only', plate(at(50, 34, 1.15, p('M-20 12V-14H-16V8H18V12z') + rc(-10, -8, 12, 12) + rc(4, -2, 9, 8) + dot(-13, 15, 3.500) + dot(12, 15, 3.500)) + tx(50, 68, 13, 'Loading') + tx(50, 84, 13, 'only')));
  add(I, 'vergepark', 'You may park partly on the verge or footway', box(B, tx(28, 46, 38, 'P', W) + ln('M14 78H52V66H88', 5, W) + at(58, 62, .85, g.side(W), -14)));
  add(I, 'sharedspace', 'Shared space: people and vehicles mix', box(B, at(28, 40, 1, g.man(W)) + at(62, 38, .85, g.side(W)) + at(62, 66, .75, g.bike(W)) + ln('M12 86H88', 3, W)), 'There may be no kerb. Drive slowly and let people go first.');
  add(I, 'hosputc', 'Hospital with accident and emergency', box(R, tx(50, 60, 54, 'H', W) + tx(50, 84, 17, 'A&amp;E', W)), 'A blue H means there is no accident and emergency department.');
  add(I, 'count1', 'Countdown marker: 100 yards to the exit', box(B, ln('M28 58 72 42', 8, W), 18, 3, 64, 94));
  add(I, 'lcount', 'Countdown to a level crossing hidden from view', box(W, [30, 50, 70].map(y => ln(`M30 ${y + 8} 70 ${y - 8}`, 8, R)).join(''), 22, 3, 56, 94), 'Red bars on white. The bars split the distance into three equal parts.');
  add(I, 'sosdist', 'Distance to the next emergency area', wide(B, rc(8, 34, 34, 32, '#f58220', 3) + tx(25, 55, 14, 'SOS', W) + tx(68, 56, 14, '1 mile', W)));
  add(I, 'noservices', 'No services on the motorway ahead', wide(B, tx(50, 47, 12, 'No services', W) + tx(50, 63, 11, 'on motorway', W)), 'Fill up or charge before you join.');
  add(I, 'marker', 'Marker post: the arrow shows the way to the nearest phone', rc(40, 6, 20, 90, W, 3) + `<rect x="40.500" y="6.500" width="19" height="89" rx="3" fill="none" stroke="#777"/>` + rc(41, 12, 18, 14, R) + at(50, 40, .6, p('M-9-6q9-8 18 0l-3 5q-6-4-12 0z') + ln('M-7 6H7', 4)) + ln('M50 56V46', 3) + hd(50, 55, 0, .6) + tx(50, 76, 9, '65') + tx(50, 87, 9, '8'), 'Give the numbers to the emergency services so that they can find you.');
  add(I, 'location', 'Driver location sign on a motorway', rc(14, 6, 72, 88, K, 4) + tx(50, 30, 17, 'M4', Y) + tx(50, 55, 17, 'A', Y) + tx(50, 80, 17, '65.8', Y), 'Road number, which side you are on, and the distance. Read it out if you ring for help.');
  add(I, 'lanedrop', 'The left lane leaves at the junction', rc(2, 14, 96, 72, B, 5) + `<rect x="5" y="17" width="90" height="66" rx="3" fill="none" stroke="#fff" stroke-width="2"/>` + ln('M34 78V58L18 40', 7, W) + hd(15, 36, -42, .9, W) + ln('M54 78V36M76 78V36', 7, W) + hd(54, 32, 0, .9, W) + hd(76, 32, 0, .9, W) + ln('M44 28V78', 2, W, 'stroke-dasharray="6 5"'), 'Move right early if you are staying on the motorway.');
  // road works
  add(WK, 'waithere', 'Stop here when the temporary light is red', rc(4, 10, 92, 80, R, 4) + tx(50, 34, 13, 'WHEN RED', W) + tx(50, 50, 12, 'LIGHT SHOWS', W) + tx(50, 72, 15, 'WAIT HERE', W));
  add(WK, 'convoy', 'Do not overtake this vehicle: it is leading traffic through', rc(4, 14, 92, 72, W, 4) + `<rect x="6" y="16" width="88" height="68" rx="3" fill="none" stroke="#d3121b" stroke-width="3"/>` + tx(50, 40, 14, 'CONVOY') + tx(50, 55, 13, 'VEHICLE') + tx(50, 74, 9, 'NO OVERTAKING', R));
  add(WK, 'refuge', 'Road works: wait here for free recovery if you break down', rc(4, 14, 92, 72, Y, 4) + tx(50, 38, 12, 'Breakdown?') + tx(50, 55, 11, 'Free recovery') + tx(50, 71, 11, 'Await rescue'));
  add(WK, 'worksexit', 'Works vehicles joining the road ahead', rc(4, 16, 92, 68, Y, 4) + tx(50, 42, 14, 'WORKS EXIT') + tx(50, 66, 15, '200 yds'));
  add(WK, 'contra', 'Contraflow: the lane shown runs beside oncoming traffic', rc(4, 8, 92, 84, Y, 4) + ln('M26 26V72', 8, W) + hd(26, 78, 180, 1, W) + ln('M52 78V34M76 78V34', 7) + hd(52, 30, 0, .95) + hd(76, 30, 0, .95) + ln('M39 18V84', 2.5, K, 'stroke-dasharray="6 5"'));
  add(WK, 'nomarks', 'No road markings for the distance shown', rc(4, 14, 92, 72, R, 4) + tx(50, 38, 13, 'NO ROAD', W) + tx(50, 54, 13, 'MARKINGS', W) + tx(50, 73, 12, 'for 1 mile', W));
  add(WK, 'newlayout', 'The road layout ahead has changed', rc(4, 14, 92, 72, R, 4) + tx(50, 38, 13, 'NEW ROAD', W) + tx(50, 54, 13, 'LAYOUT', W) + tx(50, 72, 13, 'AHEAD', W), 'Do not drive from memory. Read the signs.');
  // lights and motorway signals
  add(S, 'pelflash', 'Pelican crossing: give way to anyone still crossing', sig(0, 1, 0, [[33, 41], [67, 41], [33, 59], [67, 59]].map(([x, y]) => ln(`M${x < 50 ? x + 3 : x - 3} ${y < 50 ? y + 2 : y - 2} ${x} ${y}`, 2.5, '#ffb21a')).join('')) + tx(84, 53, 10, 'flash', '#a05a00') + tx(15, 53, 10, 'flash', '#a05a00'), 'Flashing amber. If nobody is on the crossing you may go on with care.');
  add(S, 'cyclelight', 'Signal for cycles only', sig(0, 0, 1, at(50, 80, .36, g.bike('#0b2b19')) + at(50, 20, .36, g.bike('#1b0705'))), 'It may turn green before yours, to let cyclists get away first.');
  add(S, 'tramlight', 'Tram signal: it does not apply to you', rc(22, 14, 56, 56, '#1b1e20', 8) + rc(32, 39, 36, 6, W, 3), 'White bars are for tram drivers only.');
  add(S, 'mwleave', 'Leave the motorway at the next exit', panel(ln('M40 80V30M40 60Q42 48 62 34', 7, W) + hd(66, 31, 52, .9, W) + lamps()));
  add(S, 'tidal', 'Lanes that change direction: go only under a green arrow', rc(2, 26, 96, 48, '#15181a', 5) + ln('M12 38 28 62M28 38 12 62', 5, '#ff3124') + ln('M50 38V54', 5, '#17d873') + hd(50, 60, 180, .8, '#17d873') + ln('M80 38V54', 5, '#17d873') + hd(80, 60, 180, .8, '#17d873'), 'Never enter a lane with a red cross over it.');
  // road markings
  add(P, 'mdblbroken', 'You may cross if it is safe: broken line nearest you', road(wl(54, 0, 5, 100) + [4, 40, 76].map(y => wl(41, y, 5, 22)).join('')), 'You are on the left. Be back on your side before a solid line starts on your side.');
  add(P, 'mdblsolid', 'No crossing the line from either side', road(wl(41, 0, 5, 100) + wl(54, 0, 5, 100)), 'Both lines are solid. The same few exceptions apply as for one solid line nearest you.');
  add(P, 'mreturn', 'Get back to the left: a solid line is coming', road([0, 62].map(y => wl(68, y, 5, 26)).join('') + ln('M46 90V56Q46 42 34 34', 9, W) + hd(28, 29, -48, 1.2, W)));
  add(P, 'mchevron', 'Splits traffic at a slip road: keep off', road(p('M50 6 88 100H12z', W) + p('M50 18 82 97H18z', '#4b5054') + [40, 60, 80].map(y => ln(`M${50 - (y - 14) * .38} ${y + 10} 50 ${y - 6} ${50 + (y - 14) * .38} ${y + 10}`, 6, W)).join('')), 'Solid edges: enter only in an emergency.');
  add(P, 'mspeed', 'Speed limit painted on the road', road(`<ellipse cx="50" cy="50" rx="27" ry="42" fill="${W}"/><ellipse cx="50" cy="50" rx="21" ry="35" fill="${R}"/>` + `<g transform="translate(50 66) scale(1 1.700)">${tx(0, 0, 24, '30', W)}</g>`));
  add(P, 'mlanearrows', 'Choose your lane: the arrows show where each one goes', road([33, 66].map(x => wl(x, 0, 3, 40) + wl(x, 60, 3, 40)).join('') + ln('M22 84V56Q22 46 14 44', 5, W) + hd(12, 44, -85, .6, W) + ln('M51 84V40', 5, W) + hd(51, 34, 0, .75, W) + ln('M79 84V56Q79 46 87 44', 5, W) + hd(89, 44, 85, .6, W)));
  add(P, 'mrib', 'Raised edge line: it rumbles if you drift onto it', road(rc(0, 0, 16, 100, '#5f7d4a') + wl(24, 0, 6, 100) + Array.from({ length: 9 }, (_, i) => wl(21, 4 + i * 11, 12, 4)).join('')), 'Used on motorways and other fast roads to wake drivers who wander.');
  add(P, 'mlook', 'Tells people on foot which way to look', road(tx(50, 46, 21, 'LOOK', W) + tx(50, 72, 21, 'RIGHT', W) + ln('M24 84H70', 4, W) + hd(74, 84, 90, .7, W)));
  add(P, 'mcycend', 'End of a cycle lane or route', road(at(50, 32, 1.2, g.bike(W)) + tx(50, 78, 28, 'END', W)));
  add(P, 'mdisabled', 'Bay for Blue Badge holders', road(rc(0, 0, 14, 100, '#b5b1a8') + `<rect x="18" y="8" width="62" height="84" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="9 6"/>` + at(49, 52, 1.35, g.wheel(W))));
  add(P, 'mhumps', 'Road hump', road(rc(0, 34, 100, 32, '#8a4a3c') + [18, 50, 82].map(x => p(`M${x - 9} 66 ${x} 38 ${x + 9} 66z`, W)).join('')), 'White triangles point up the slope.');
  add(P, 'mstuds', 'Studs: red on the left edge, white between lanes, amber by the central reservation', road(rc(0, 0, 10, 100, '#5f7d4a') + rc(90, 0, 10, 100, '#5f7d4a') + [12, 46, 80].map(y => rc(14, y, 7, 10, '#ff2a1f', 2) + rc(47, y, 7, 10, W, 2) + rc(80, y, 7, 10, '#ffb21a', 2)).join('')), 'Green studs mark slip roads and lay-bys.');
  add(P, 'mtramlane', 'Area used by trams', road([30, 42, 62, 74].map(x => rc(x, 0, 2.5, 100, '#a9b0b5')).join('') + [20, 84].map(x => [4, 24, 44, 64, 84].map(y => dot(x, y + 4, 2.6, Y)).join('')).join('')), 'Rails with yellow dots or white lines at the edges. Keep out of the way of trams.');
  // arm signals. "front" people face you, "back" people face away.
  const HV = '#d6ee2f', person = (x, back, arms, hat = '#f3f5f6') => at(x, 0, 1, arms + rc(-13, 36, 26, 40, HV, 6) + rc(-13, 50, 26, 4, '#9aa3a8') + rc(-13, 62, 26, 4, '#9aa3a8') + rc(-10, 75, 8, 22, '#20262a') + rc(2, 75, 8, 22, '#20262a') + (back ? dot(0, 25, 8, '#5b3b28') : dot(0, 25, 8, '#e0b08c') + dot(-3, 24, 1) + dot(3, 24, 1)) + p('M-9 21q0-10 9-10t9 10z', hat) + rc(-10, 19, 20, 4, K) + (back ? rc(-9, 41, 18, 6, '#1c3f7a') : '')), sleeve = d => ln(d, 8, HV, 'stroke-linecap="round" stroke-linejoin="round"'), hand = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6" fill="#e0b08c"/>`, sky = g2 => rc(2, 2, 96, 96, '#dfe9ee', 6) + g2, wave = d => ln(d, 2.5, K) ;
  add(AR, 'polfront', 'Police: traffic coming from the front must stop', sky(person(54, 0, sleeve('M-10 42-22 38-22 20') + hand(-22, 10))), 'Arm up, palm towards you.');
  add(AR, 'polback', 'Police: traffic coming from behind must stop', sky(person(62, 1, sleeve('M-10 42-34 44') + hand(-42, 44))), 'The officer’s back is to you, with one arm straight out.');
  add(AR, 'polboth', 'Police: traffic from the front and from behind must stop', sky(person(46, 0, sleeve('M-10 42-22 38-22 20') + hand(-22, 10) + sleeve('M10 42 32 44') + hand(40, 44))), 'One arm up and one arm out.');
  add(AR, 'polcomef', 'Police: traffic from the front may come on', sky(person(58, 0, sleeve('M-10 42-24 40-24 26') + hand(-22, 17) + wave('M-38 28Q-37 14-28 9') + hd(-26, 8, 60, .45))), 'The hand beckons towards the officer.');
  add(AR, 'polcomeb', 'Police: traffic from behind may come on', sky(person(62, 1, sleeve('M-10 42-24 56') + hand(-31, 61) + wave('M-44 66Q-46 52-38 44') + hd(-35, 41, 45, .45))), 'The officer’s back is to you, with a low arm waving you by.');
  const lolly = (x, y, r = 13) => dot(x, y, r, R) + dot(x, y, r - 2.5, Y) + tx(x, y + 3, 6.5, 'STOP'), stick = d => ln(d, 3, '#222');
  add(AR, 'patready', 'Crossing patrol: not ready to cross people yet', sky(stick('M26 10V82') + lolly(26, 80, 12) + person(58, 0, sleeve('M-10 42-28 46'), '#20262a')), 'The sign is held upside down, near the ground.');
  add(AR, 'patbar', 'Crossing patrol: holding people back on the pavement', sky(person(52, 0, sleeve('M-10 42-18 54') + sleeve('M10 42 18 54'), '#20262a') + stick('M14 56H94') + lolly(16, 56, 12)), 'The pole is held out like a barrier.');
  add(AR, 'patprep', 'Crossing patrol: be ready to stop, people are about to cross', sky(stick('M24 20 48 66') + lolly(24, 20) + person(64, 0, sleeve('M-10 42-24 46'), '#20262a')), 'The sign is raised at the kerb.');
  add(AR, 'patstop', 'Crossing patrol: all traffic must stop', sky(stick('M20 20V92') + lolly(20, 20) + person(52, 0, sleeve('M-10 42-30 44') + sleeve('M10 42 32 42') + hand(40, 42), '#20262a')), 'Sign upright in the road and the other arm out.');
  const rear = arm => sky(arm + p('M16 58q2-20 12-26 14-4 28 0 10 6 12 26z', '#1e6fb8') + p('M24 52q2-12 8-15 10-2 20 0 6 3 8 15z', '#12202b') + rc(11, 56, 62, 26, '#1e6fb8', 6) + rc(14, 60, 9, 8, '#d3121b', 2) + rc(61, 60, 9, 8, '#d3121b', 2) + rc(30, 66, 24, 9, Y, 1) + rc(15, 82, 11, 9, K, 2) + rc(58, 82, 11, 9, K, 2)), slv = d => ln(d, 6, '#c0392b', 'stroke-linecap="round" stroke-linejoin="round"');
  add(AR, 'armright', 'Driver: I am going to move out or turn right', rear(slv('M62 48 84 46') + hand(90, 46)), 'Right arm held straight out.');
  add(AR, 'armleft', 'Driver: I am going to move in or turn left', rear(slv('M62 48 80 38') + hand(85, 34) + `<path d="M76 26a11 11 0 1 1 6 20" fill="none" stroke="#111" stroke-width="2.500"/>` + hd(82, 46, -80, .4)), 'Right arm out, making circles.');
  add(AR, 'armslow', 'Driver: I am going to slow down or stop', rear(slv('M62 48 82 52') + hand(88, 54) + ln('M94 36V66', 2.5) + hd(94, 32, 0, .4) + hd(94, 70, 180, .4)), 'Right arm moving up and down.');
  const biker = arm => sky(arm + rc(46, 66, 8, 30, K, 4) + rc(40, 58, 20, 14, '#333', 3) + rc(43, 68, 14, 9, Y, 1) + rc(37, 32, 26, 28, HV, 8) + rc(37, 44, 26, 4, '#9aa3a8') + dot(50, 22, 10, '#f3f5f6')), sl2 = d => ln(d, 7, '#2a2440', 'stroke-linecap="round"');
  add(AR, 'bikeleft', 'Rider: I am going to move in or turn left', biker(sl2('M40 38 14 36')), 'Left arm straight out. Cyclists use the same signal.');
  add(AR, 'bikeright', 'Rider: I am going to move out or turn right', biker(sl2('M60 38 86 36')), 'Right arm straight out.');
  add(AR, 'bikeslow', 'Rider: I am going to slow down or stop', biker(sl2('M60 38 82 48') + ln('M91 34V62', 2.5) + hd(91, 30, 0, .4) + hd(91, 66, 180, .4)), 'Right arm moving slowly up and down.');
  return { list: L, by: Object.fromEntries(L.map(s => [s.id, s])), g, at, groups: [[O, 'Orders', 'Circles give orders. A red ring nearly always tells you what you must not do.'], [M, 'Must do', 'Blue circles tell you what you must do.'], [T, 'Warnings', 'Triangles warn you about something ahead.'], [I, 'Information', 'Rectangles give information and directions.'], [S, 'Traffic lights', 'The order is red, red and amber, green, amber, then red again.'], [P, 'Road markings', 'The more paint, the more important the message.'], [WK, 'Road works', 'Temporary signs at road works often have a yellow backing board.'], [V, 'Vehicle markings', 'Plates and markings on vehicles tell you about their size or load.'], [AR, 'Arm signals', 'Signals given by the police, school crossing patrols, drivers and riders. You must obey the first two.']], svg: (id, cls = 'sign') => { const s = SG.by[id]; return s ? svgEl(`<svg viewBox="0 0 100 100" class="${cls}" role="img" aria-label="${s.grp === 'arm' ? 'Arm signal' : 'Road sign'}">${s.svg}</svg>`) : null; } };
})();
