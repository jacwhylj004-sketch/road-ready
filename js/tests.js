// Practice questions, mock theory tests and hazard perception tests.
'use strict';
const Qs = {}, QBy = {};
(() => {
  const put = (topic, id, q, right, wrong, why, pic, vid) => { const o = { id, topic, q, right, opts: [right, ...wrong], why, pic, vid }; QBy[id] = o; return o; };
  for (const t of Topics) Qs[t.id] = (Bank[t.id] || []).map(a => put(t.id, hash(a[0] + a[1]), a[0], a[1], a.slice(2, 5), a[5], a[6]));
  // one question for every sign, with wrong answers from the same group
  const word = { light: 'signal', mark: 'road marking' }; for (const s of SG.list) { const peers = SG.list.filter(p => p.grp === s.grp && p.id !== s.id), i = SG.list.indexOf(s), wrong = []; for (let k = 1; wrong.length < 3; k++) { const p = peers[(i * 7 + k * 5) % peers.length]; if (!wrong.includes(p.name)) wrong.push(p.name); if (k > 60) { for (const q of peers) if (wrong.length < 3 && !wrong.includes(q.name)) wrong.push(q.name); } } Qs.signs.push(put('signs', 'sg-' + s.id, `What does this ${word[s.grp] || 'sign'} mean?`, s.name, wrong, s.note || s.name + '.', s.id)); }
  VideoSets.forEach(v => { v.items = v.qs.map(a => put('video', 'v-' + hash(v.clip + a[0]), a[0], a[1], a.slice(2, 5), a[5], null, v.clip)); });
})();
// how many of the 47 ordinary questions come from each topic in a full mock (my own balance; DVSA does not publish one)
const MIX = { alert: 3, attitude: 3, safety: 4, margins: 4, hazard: 4, vulnerable: 4, vehicles: 2, handling: 3, motorway: 4, rules: 5, signs: 5, documents: 2, incidents: 3, loading: 1 };
// prefer questions not seen, then got wrong, then oldest
const pickQs = (list, n) => shuffle(list).map(q => { const e = Store.get('q', q.id); return [e ? (e.ok ? 2 : 1) + Math.min(.9, e.t / 1e14) : 0, q]; }).sort((a, b) => a[0] - b[0]).slice(0, Math.min(list.length, n * 2 + 2)).map(x => x[1]);
const choose = (list, n) => { const c = pickQs(list, n); return shuffle([...c.slice(0, Math.ceil(n * .7)), ...shuffle(c.slice(Math.ceil(n * .7)))].slice(0, n)); };
const topicStat = id => { const l = Qs[id], seen = l.map(q => Store.get('q', q.id)).filter(Boolean), ok = seen.filter(e => e.ok).length; return { total: l.length, seen: seen.length, ok, pc: l.length ? ok / l.length : 0 }; };

const qPic = q => q.pic ? h('div', { class: 'qpic' }, SG.svg(q.pic)) : null;
const starB = id => { const b = h('button', { class: 'ic star', 'aria-label': 'Save this question', 'aria-pressed': String(!!Store.get('bm', id)), onclick: () => { Store.get('bm', id) ? Store.del('bm', id) : Store.put('bm', id, { on: 1 }); b.setAttribute('aria-pressed', String(!!Store.get('bm', id))); } }, icon('star')); return b; };

// Practice: an answer straight after each question. Wrong ones come round again at the end.
function Practice(title, list, back) {
  let i = 0, right = 0, asked = 0; const queue = [...list], again = new Set(), root = h('div', { class: 'quiz' }), n = list.length;
  function show() {
    const q = queue[i]; if (!q) return finish(); const opts = shuffle(q.opts); let done = false;
    const btns = opts.map((o, k) => h('button', { class: 'opt', onclick: () => pick(o) }, h('span', { class: 'key' }, 'ABCD'[k]), h('span', {}, o))), after = h('div', { class: 'after', 'aria-live': 'polite' });
    function pick(o) { if (done) return; done = true; const ok = o === q.right; asked++; if (ok) right++; else if (!again.has(q.id)) { again.add(q.id); queue.push(q); } Store.answer(q.id, ok); btns.forEach((b, k) => { b.disabled = true; if (opts[k] === q.right) b.classList.add('good'); else if (opts[k] === o) b.classList.add('bad'); }); after.append(h('div', { class: 'why ' + (ok ? 'good' : 'bad') }, h('b', {}, ok ? 'Right. ' : 'Not quite. '), q.why), h('button', { class: 'btn primary wide', onclick: () => { i++; show(); } }, i + 1 < queue.length ? 'Next question' : 'See how you did')); after.lastChild.focus({ preventScroll: true }); after.lastChild.scrollIntoView({ block: 'nearest' }); }
    fill(root, h('div', { class: 'quizbar' }, h('span', {}, i < n ? `Question ${i + 1} of ${n}` : 'Try again: ' + plural(queue.length - i, 'question') + ' left'), h('span', { class: 'grow' }), h('span', { class: 'dim' }, `${right} right`), starB(q.id)), h('div', { class: 'meter' }, h('i', { style: `width:${i / queue.length * 100}%` })), h('div', { class: 'qbox' + (q.pic ? ' haspic' : '') }, qPic(q), h('h2', { class: 'qtext' }, q.q)), h('div', { class: 'opts' }, btns), after); window.scrollTo(0, 0);
    Keys.quiz = e => { const k = 'abcd'.indexOf(e.key.toLowerCase()), m = '1234'.indexOf(e.key); if (!done && (k >= 0 || m >= 0)) { pick(opts[k >= 0 ? k : m]); return true; } return false; };
  }
  function finish() { Keys.quiz = null; const first = n - again.size; fill(root, h('div', { class: 'result ' + (first / n >= .86 ? 'pass' : 'near') }, h('p', { class: 'eyebrow' }, title), h('div', { class: 'score' }, `${first}`, h('small', {}, ` / ${n}`)), h('p', {}, first === n ? 'All right first time.' : `${plural(again.size, 'question')} needed another go. ${first / n >= .86 ? 'That is above the pass mark.' : 'The theory test needs 86%.'}`)), h('div', { class: 'btnrow' }, h('button', { class: 'btn primary', onclick: () => go(back, true) }, 'Done'))); }
  if (!n) root.append(h('div', { class: 'empty' }, h('p', {}, 'There are no questions here yet.'), h('button', { class: 'btn', onclick: () => go(back) }, 'Back'))); else show();
  return { el: root, leave() { Keys.quiz = null; } };
}

// Mock test. kind: 'full' | 'topic:<id>' | 'showtell'. Progress is kept so that closing the app does not lose it.
const EXAM = 'roadready-exam';
const Exam = {
  saved() { const e = Store.read(EXAM); return e && e.ids && e.ids.every(i => QBy[i]) ? e : null; }, drop() { localStorage.removeItem(EXAM); },
  make(kind) {
    let ids, mins, pass, title, vid = null;
    if (kind.startsWith('topic:')) { const t = TopicOf[kind.slice(6)]; ids = choose(Qs[t.id], Math.min(20, Qs[t.id].length)).map(q => q.id); mins = Math.ceil(ids.length * 57 / 50); title = t.name + ' mock'; }
    else { ids = shuffle(Object.entries(MIX).flatMap(([t, n]) => choose(Qs[t], n))).map(q => q.id); const v = VideoSets[Math.floor(Math.random() * VideoSets.length)]; vid = v.clip; ids.push(...shuffle(v.items).slice(0, 3).map(q => q.id)); mins = 57; title = 'Theory mock test'; }
    pass = Math.ceil(ids.length * .86); return { kind, title, ids, vid, pass, total: mins * 60, left: mins * 60, ans: {}, flags: {}, order: ids.map(i => shuffle([0, 1, 2, 3])), at: 0 };
  }
};
function ExamPage(st, done) {
  const root = h('div', { class: 'quiz exam' }); let film = null, over = false, last = Date.now(), review = false; const clock = h('span', { class: 'clock' }), save = () => Store.write(EXAM, st);
  const timer = setInterval(() => { const now = Date.now(), d = Math.min(5, (now - last) / 1000); last = now; if (document.hidden) return; st.left -= d; clock.textContent = mmss(st.left); clock.classList.toggle('low', st.left < 300); if (Math.round(st.left) % 5 === 0) save(); if (st.left <= 0) end(); }, 1000);
  const drop = () => { if (film) { film.leave(); film = null; } };
  const barEl = mid => { clock.textContent = mmss(st.left); return h('div', { class: 'quizbar' }, h('span', {}, mid), h('span', { class: 'grow' }), icon('clock'), clock); };
  function show(n = st.at) {
    review = false; st.at = n; save(); const q = QBy[st.ids[n]], opts = st.order[n].map(k => q.opts[k]), N = st.ids.length;
    let vbox = null; if (q.vid) { if (!film) { film = Film(Haz[q.vid], { onend: () => { b.hidden = false; } }); } const b = h('button', { class: 'bigplay', 'aria-label': 'Play the video', hidden: film.on, onclick: e => { e.stopPropagation(); if (film.t > film.len - .5) film.seek(0); film.play(); b.hidden = true; } }, icon('play')); vbox = h('div', { class: 'vidbox', onclick: () => { if (film.on) { film.stop(); b.hidden = false; } } }, film.el, b); } else if (film) film.stop();
    const btns = opts.map((o, k) => h('button', { class: 'opt', 'aria-pressed': String(st.ans[q.id] === o), onclick: () => { st.ans[q.id] = o; save(); btns.forEach((b, j) => b.setAttribute('aria-pressed', String(opts[j] === o))); } }, h('span', { class: 'key' }, 'ABCD'[k]), h('span', {}, o)));
    const flag = h('button', { class: 'btn', 'aria-pressed': String(!!st.flags[q.id]), onclick: () => { st.flags[q.id] = !st.flags[q.id]; flag.setAttribute('aria-pressed', String(!!st.flags[q.id])); save(); } }, icon('flag'), 'Flag');
    fill(root, barEl(`Question ${n + 1} of ${N}`), h('div', { class: 'meter' }, h('i', { style: `width:${(n + 1) / N * 100}%` })), vbox, vbox && h('p', { class: 'dim small' }, 'Three questions are about this silent video. You can watch it as often as you like.'), h('div', { class: 'qbox' + (q.pic ? ' haspic' : '') }, qPic(q), h('h2', { class: 'qtext' }, q.q)), h('div', { class: 'opts' }, btns), h('div', { class: 'examnav' }, h('button', { class: 'btn', disabled: n === 0, onclick: () => show(n - 1) }, icon('back'), 'Back'), flag, h('button', { class: 'btn', onclick: grid }, 'Review'), h('button', { class: 'btn primary', onclick: () => n + 1 < N ? show(n + 1) : grid() }, n + 1 < N ? 'Next' : 'Finish', icon('fwd')))); window.scrollTo(0, 0);
    Keys.quiz = e => { const k = 'abcd1234'.indexOf(e.key.toLowerCase()); if (k >= 0) { btns[k % 4].click(); return true; } if (e.key === 'ArrowRight' && n + 1 < N) { show(n + 1); return true; } if (e.key === 'ArrowLeft' && n) { show(n - 1); return true; } return false; };
  }
  function grid() { review = true; if (film) film.stop(); Keys.quiz = null; const left = st.ids.filter(i => !st.ans[i]).length; fill(root, barEl('Review'), h('h2', {}, left ? plural(left, 'question') + ' not answered' : 'Every question answered'), h('div', { class: 'grid50' }, st.ids.map((id, n) => h('button', { class: (st.ans[id] ? 'ans' : '') + (st.flags[id] ? ' flagged' : ''), 'aria-label': `Question ${n + 1}${st.ans[id] ? ', answered' : ', not answered'}${st.flags[id] ? ', flagged' : ''}`, onclick: () => show(n) }, n + 1, st.flags[id] ? icon('flag') : null))), h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: () => show() }, 'Back to questions'), h('button', { class: 'btn primary', onclick: async () => { if (!left || await ask('End the test?', plural(left, 'question') + ' will be marked wrong because you have not answered.', 'End the test')) end(); } }, 'End the test'))); window.scrollTo(0, 0); }
  function end() { if (over) return; over = true; clearInterval(timer); drop(); Keys.quiz = null; Exam.drop(); const by = {}; let score = 0; for (const id of st.ids) { const q = QBy[id], ok = st.ans[id] === q.right; if (ok) score++; const b = by[q.topic] = by[q.topic] || [0, 0]; b[1]++; if (ok) b[0]++; if (st.ans[id]) Store.answer(id, ok); } const rec = { kind: st.kind, title: st.title, score, of: st.ids.length, pass: score >= st.pass, need: st.pass, secs: Math.round(st.total - st.left), by }; Store.put('m', 'm' + Date.now(), rec); done(rec, st, root); }
  show(); return { el: root, guard: () => over ? null : ['Leave the test?', 'Your answers and the time left are saved, so you can carry on later.', 'Leave'], leave() { clearInterval(timer); drop(); Keys.quiz = null; if (!over) save(); } };
}
function examResult(rec, st, root, next) {
  const wrong = st.ids.filter(i => st.ans[i] !== QBy[i].right), rows = Object.entries(rec.by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
  fill(root, h('div', { class: 'result ' + (rec.pass ? 'pass' : 'fail') }, h('p', { class: 'eyebrow' }, rec.title), h('div', { class: 'score' }, rec.score, h('small', {}, ` / ${rec.of}`)), h('p', {}, h('b', {}, rec.pass ? 'Pass. ' : 'Not yet. '), `You needed ${rec.need}. Time used: ${mmss(rec.secs)}.`)), next || null,
    rows.length > 1 ? h('section', { class: 'card' }, h('h2', {}, 'By topic'), rows.map(([t, [a, b]]) => h('div', { class: 'barrow' }, h('span', {}, t === 'video' ? 'Video questions' : TopicOf[t].name), h('div', { class: 'meter' }, h('i', { style: `width:${a / b * 100}%` })), h('span', { class: 'num' }, `${a}/${b}`)))) : null,
    wrong.length ? h('section', {}, h('h2', {}, 'Go over these'), wrong.map(i => { const q = QBy[i]; return h('div', { class: 'card miss' }, qPic(q), h('div', {}, h('b', {}, q.q), h('p', { class: 'badt' }, icon('x'), st.ans[i] || 'Not answered'), h('p', { class: 'goodt' }, icon('check'), q.right), h('p', { class: 'dim' }, q.why))); })) : h('p', {}, 'Every answer was right.'),
    h('div', { class: 'btnrow' }, h('button', { class: 'btn primary', onclick: () => go('theory', true) }, 'Done'))); window.scrollTo(0, 0);
}

// Hazard perception. ids: clips to play; mock: no feedback until the end.
function HazardTest(ids, mock, done) {
  const root = h('div', { class: 'haztest' }), res = []; let n = 0, film = null, taps = [], live = false, over = false, count = 0, timer = 0; document.body.classList.add('noscroll');
  const flags = h('div', { class: 'hflags', 'aria-hidden': 'true' }), top = h('div', { class: 'htop' }), mid = h('div', { class: 'hmid' });
  const tap = e => { if (!live) return; if (e) e.preventDefault(); const t = film.t; if (taps.length && t - taps[taps.length - 1] < .05) return; taps.push(t); flags.append(icon('flag')); };
  function load() {
    if (film) film.leave(); taps = []; flags.replaceChildren(); live = false; film = Film(Haz[ids[n]], { onend: finish }); if (renderer().failed) { over = true; }
    top.replaceChildren(h('span', {}, mock ? `Clip ${n + 1} of ${ids.length}` : Haz[ids[n]].title), h('span', { class: 'grow' }), h('button', { class: 'btn small', onclick: () => history.back() }, 'Stop')); fill(root, film.el, top, mid, flags); film.el.addEventListener('pointerdown', tap);
    count = 3; mid.hidden = false; const step = () => { mid.replaceChildren(h('b', {}, count), h('span', {}, 'Tap when you see a hazard start to develop')); if (!count) { mid.hidden = true; live = true; film.play(); return; } count--; timer = setTimeout(step, 1000); }; step();
  }
  function finish() { live = false; const w = film.clip.def.windows, s = scoreHazard(w, taps); res.push({ id: ids[n], taps: [...taps], ...s }); Store.active(); const best = Store.get('hz', ids[n]), pts = s.points.reduce((a, b) => a + b, 0); Store.put('hz', ids[n], { best: Math.max(pts, best ? best.best : 0), last: pts, of: w.length * 5 }); if (mock) { n++; if (n < ids.length) load(); else { over = true; close(); done(res); } } else { over = true; review(); } }
  function review() { const w = film.clip.def.windows, r = res[0], len = film.len; let panel; const pts = r.points.reduce((a, b) => a + b, 0);
    const line = h('div', { class: 'tline', onclick: e => { const b = line.getBoundingClientRect(); film.seek((e.clientX - b.left) / b.width * len); } }, w.map(q => h('div', { class: 'win', style: `left:${q.from / len * 100}%;width:${(q.to - q.from) / len * 100}%` }, [5, 4, 3, 2, 1].map(k => h('i', {}, k)))), taps.map(t => h('div', { class: 'tapm', style: `left:${t / len * 100}%` })));
    film.mark((g, W, H, dpr, t, clip) => { for (const q of w) if (t > q.from - .2 && t < q.to + 1 && q.actor.now) { const v = clip.views(t, 'driver', W, H)[0], m = M4.mul(v.proj, v.view), o0 = /person|child|dog|ball/.test(q.actor.type) ? 0 : 1.3, p = [q.actor.now.x + Math.cos(q.actor.now.h) * o0, q.actor.now.y + Math.sin(q.actor.now.h) * o0, .9], o = [0, 1, 2, 3].map(i => m[i] * p[0] + m[i + 4] * p[1] + m[i + 8] * p[2] + m[i + 12]); if (o[3] > .5) { const x = (o[0] / o[3] * .5 + .5) * W, y = (.5 - o[1] / o[3] * .5) * H; g.strokeStyle = '#ffd200'; g.lineWidth = 4 * dpr; g.beginPath(); g.arc(x, y, clamp(H * 1.6 / o[3], 18 * dpr, H * .3), 0, 7); g.stroke(); } } });
    mid.hidden = true; top.replaceChildren(h('span', {}, Haz[ids[0]].title)); const acts = h('div', { class: 'btnrow' }, h('button', { class: 'btn', onclick: () => { film.seek(Math.max(0, w[0].from - 3)); film.play(); } }, icon('play'), 'Watch the hazard'), h('button', { class: 'btn', onclick: () => { res.length = 0; over = false; load(); } }, icon('refresh'), 'Try again'), h('button', { class: 'btn primary', onclick: () => go('hazards', true) }, 'Done'));
    panel = h('div', { class: 'hpanel' }, h('div', { class: 'score' }, pts, h('small', {}, ` / ${w.length * 5}`)), r.cheat ? h('p', {}, h('b', {}, 'No score: '), 'you tapped too often or in a regular pattern. Tap only when you see something start to happen.') : w.map((q, k) => h('p', {}, h('b', {}, r.points[k] + ' points. '), q.note + (r.points[k] ? '' : taps.some(t => t < q.from && t > q.from - 2.5) ? ' You tapped just before it started to develop. Tap again a moment later to be safe.' : ''))), line, acts); root.append(panel); flags.replaceChildren(); }
  const close = () => { clearTimeout(timer); if (film) { film.leave(); film = null; } document.body.classList.remove('noscroll'); };
  Keys.quiz = e => { if (live && (e.key === ' ' || e.key === 'Enter')) { tap(e); return true; } return false; };
  load(); return { el: root, full: true, guard: () => over || !mock ? null : ['Stop the hazard test?', 'Your score for this test will not be saved.', 'Stop'], leave() { close(); Keys.quiz = null; } };
}
const HAZ_MOCK = () => [...shuffle(HAZ_LIST.filter(x => x[2].ev.length === 1).map(x => x[0])).slice(0, 13), shuffle(['h22', 'h23'])[0]];
function hazardResult(res, kind) {
  const score = res.reduce((a, r) => a + r.points.reduce((x, y) => x + y, 0), 0), of = 75, rec = { kind: kind || 'hazard', title: 'Hazard perception mock', score, of, need: 44, pass: score >= 44 }; Store.put('m', 'm' + Date.now(), rec);
  return { rec, el: h('div', {}, h('div', { class: 'result ' + (rec.pass ? 'pass' : 'fail') }, h('p', { class: 'eyebrow' }, rec.title), h('div', { class: 'score' }, score, h('small', {}, ' / 75')), h('p', {}, h('b', {}, rec.pass ? 'Pass. ' : 'Not yet. '), 'You needed 44.')), h('section', { class: 'card' }, h('h2', {}, 'Clip by clip'), res.map((r, i) => h('button', { class: 'rowbtn', onclick: () => go('hazard/' + r.id) }, h('span', {}, `${i + 1}. ${Haz[r.id].title}`), h('span', { class: 'grow' }), h('b', {}, r.cheat ? 'No score' : r.points.join(' + ') + ' / ' + r.points.length * 5), icon('fwd')))), h('p', { class: 'dim' }, 'Open a clip to play it again and see when each hazard started.')) };
}
