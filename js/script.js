/* ============================================================
   Space Technology EOS – content
   Source: "Space Tech concept questions" sheet (Level 2) – 15 questions.
   Question wording and options come from the sheet; the correct answer is never shown.
   Every question has its own hands-on mini-simulation (see pre2.js).
   ============================================================ */
const tb = (head, rows, cls) => `<table class="tbl ${cls || ''}"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="c${i}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const ACTS = [
/* ===== ms0 · Orbit Academy ===== */
{ ms:0, q:"What shape do planetary orbits around the Sun follow?", best:"b", scene:"",
  items:[["a","Circle"],["b","Ellipse"],["c","Spiral"]],
  win:"Planets travel in ellipses, slightly squashed circles, with the Sun off to one side.",
  pre:{ kind:"orbit" } },
{ ms:0, q:"What force keeps planets in orbit around the Sun?", best:"a", scene:"",
  items:[["a","Gravity"],["b","Magnetism"],["c","Inertia"]],
  win:"The Sun's gravity keeps pulling planets inward, so they curve around it instead of flying off.",
  pre:{ kind:"tether" } },
{ ms:0, q:"Why do planets closer to the Sun orbit faster than those farther away?", best:"b", scene:"",
  items:[["a","They are smaller"],["b","Sun's gravity is stronger"],["c","They spin faster"]],
  win:"Closer in, the Sun's gravity is stronger, so planets must move faster to stay in orbit.",
  pre:{ kind:"race" } },
{ ms:0, q:"If Earth's orbit changed and it moved farther from the Sun, what might happen?", best:"a", scene:"",
  items:[["a","Earth's temperature would drop"],["b","Earth's atmosphere would thicken"],["c","Earth would speed up around the orbit"]],
  win:"Farther from the Sun means less sunlight and heat, so Earth would get colder.",
  pre:{ kind:"thermo" } },

/* ===== ms1 · Moon Crater Field ===== */
{ ms:1, q:"What caused the craters on the Moon's surface?", best:"c", scene:"",
  items:[["a","Ocean waves hitting the Moon"],["b","Earthquakes on the Moon"],["c","Impact from asteroids and meteors"]],
  win:"Asteroids and meteors crashed into the Moon. With no air to slow them, every hit left a crater.",
  pre:{ kind:"impact" } },
{ ms:1, q:"Which material would best represent the texture and shape of lunar craters?", best:"b", scene:"",
  items:[["a","Cotton"],["b","Clay"],["c","Paper"]],
  win:"Clay keeps its dent and raised rim, just like soil on the Moon.",
  pre:{ kind:"press" } },
{ ms:1, q:"Why are some lunar craters bigger than others?", best:"a", scene:"",
  items:[["a","Bigger craters are made by faster or larger objects."],["b","Bigger craters form where the Moon's surface is softer."],["c","Bigger craters grow larger over time."]],
  win:"A faster or larger object carries more energy, so it digs a wider crater.",
  pre:{ kind:"crlab" } },

/* ===== ms2 · Satellite Yard ===== */
{ ms:2, q:"Which component in the satellite subsystem provides power?", best:"b", scene:"",
  items:[["a","Antennas"],["b","Solar panels"],["c","Thrusters"]],
  win:"Solar panels turn sunlight into the electricity that runs the satellite.",
  pre:{ kind:"hot" } },
{ ms:2, q:"Which component helps a satellite communicate?", best:"c", scene:"",
  items:[["a","Solar panels"],["b","Payload"],["c","Antennas"]],
  win:"Antennas send and receive radio signals, so the satellite can talk to Earth.",
  pre:{ kind:"aim" } },
{ ms:2, q:"A satellite suddenly drifts off its planned orbit. Which subsystem likely failed?", best:"b", scene:"",
  items:[["a","Communication System"],["b","Propulsion System"],["c","Power System"]],
  win:"Propulsion keeps a satellite on its path. If it fails, the satellite drifts.",
  pre:{ kind:"diag" } },

/* ===== ms3 · Rocket Launch Pad ===== */
{ ms:3, q:"What force helps rockets lift off from the ground?", best:"c", scene:"",
  items:[["a","Friction"],["b","Gravity"],["c","Thrust"]],
  win:"Thrust from the engines pushes the rocket up, stronger than its weight pulling down.",
  pre:{ kind:"liftoff" } },
{ ms:3, q:"Which material is best for rocket heat shields?", best:"a", scene:"",
  items:[["a","Ceramic tiles"],["b","Plastic sheets"],["c","Glass panels"]],
  win:"Ceramic tiles resist extreme heat, so they protect the rocket when it re-enters the air.",
  pre:{ kind:"shield" } },
{ ms:3, q:"Evaluate why solid and liquid fuels are both used in modern rockets.", best:"b", scene:"",
  items:[["a","Solid fuel is more powerful"],["b","Liquid fuel allows control"],["c","Both are equally efficient"]],
  win:"Solid fuel gives a big simple push, and liquid fuel can be throttled and stopped, which gives control.",
  pre:{ kind:"fuel" } },

/* ===== ms4 · Mars Mission Deck ===== */
{ ms:4, q:"What is the role of an astronaut in a rocket mission?", best:"a", scene:"",
  items:[["a","Control spacecraft operations"],["b","Build the rocket in space"],["c","Reduce spacecraft weight"]],
  win:"Astronauts operate and control the spacecraft during the mission.",
  pre:{ kind:"crew" } },
{ ms:4, q:"If you could improve a rocket's design for Mars exploration, what factor should you prioritise?", best:"a", scene:"",
  items:[["a","Fuel efficiency"],["b","Stronger heat shielding"],["c","More astronaut seating"],["d","Lightweight materials"]],
  win:"Mars is very far away. Efficient fuel use lets the rocket carry what it needs and still get there.",
  pre:{ kind:"budget" } }
];

/* Five milestones */
const MS_COUNTS = [4, 3, 3, 3, 2];


/* ============================================================
   Interaction engine – shared by both builds.
   Answer modes : dock · choice · dial · select
   Pre-tasks    : clean · dupe · slider · search · flight · files · bars · topscore · chart
   Every engine returns { check() , summary() } or { done() , msg() }
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mk = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const shake = n => { if (!n) return; n.classList.remove('shake'); void n.offsetWidth; n.classList.add('shake'); };

/* pointer drag with tap fallback (mouse, touch, pen) */
function dragify(node, o) {
  node.style.touchAction = 'none';
  node.addEventListener('pointerdown', e => {
    if (e.button > 0) return;
    const sx = e.clientX, sy = e.clientY, r = node.getBoundingClientRect(); let ghost = null, moved = false, hot = null;
    const mv = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 7) {
        moved = true; ghost = node.cloneNode(true); ghost.classList.add('ghost');
        ghost.style.cssText = `position:fixed;left:0;top:0;width:${r.width}px;pointer-events:none;z-index:9999`;
        document.body.appendChild(ghost); node.classList.add('lifted');
      }
      if (moved) {
        ghost.style.transform = `translate(${r.left + ev.clientX - sx}px,${r.top + ev.clientY - sy}px) rotate(3deg)`;
        const t = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.matches(o.targets));
        if (hot !== t) { hot && hot.classList.remove('hot'); hot = t || null; hot && hot.classList.add('hot'); }
      }
    };
    const up = ev => {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointercancel', up);
      hot && hot.classList.remove('hot'); ghost && ghost.remove(); node.classList.remove('lifted');
      if (!moved) { o.tap && o.tap(node); return; }
      const t = document.elementsFromPoint(ev.clientX, ev.clientY).find(x => x.matches(o.targets));
      o.drop && o.drop(t || null, node);
    };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true }); window.addEventListener('pointercancel', up, { once: true });
    e.preventDefault();
  });
}

/* ================= ANSWER MODES ================= */
const ANS = {};

ANS.dock = (act, cfg, m, api) => {
  const items = act.items, slots = cfg.slots, placed = slots.map(() => null);
  const answer = cfg.answer || [act.best], must = cfg.must || slots.map((_, i) => i);
  m.innerHTML = `<div class="dk-slots ${cfg.skin || ''}"></div><div class="dk-tray"></div>`;
  const sl = $('.dk-slots', m), tr = $('.dk-tray', m);
  const byId = id => items.find(i => i[0] === id);
  const card = it => { const c = mk('div', 'card', `<span>${esc(it[1])}</span>`); c.dataset.id = it[0]; return c; };
  const put = (k, id) => { placed[k] = id; api.touch(); api.sfx('drop'); render(); };
  function render() {
    sl.innerHTML = ''; tr.innerHTML = '';
    slots.forEach((lab, k) => {
      const s = mk('div', 'slot' + (placed[k] ? ' filled' : ''), `<em>${esc(lab)}</em>`); s.dataset.k = k;
      if (placed[k]) {
        const c = card(byId(placed[k])); s.appendChild(c);
        dragify(c, { targets: '.slot,.dk-tray', tap: () => { placed[k] = null; api.touch(); render(); },
          drop: t => { if (t && t.classList.contains('slot')) { const k2 = +t.dataset.k; const tmp = placed[k2]; placed[k2] = placed[k]; placed[k] = tmp; api.sfx('drop'); } else placed[k] = null; api.touch(); render(); } });
      }
      sl.appendChild(s);
    });
    items.filter(it => !placed.includes(it[0])).forEach(it => {
      const c = card(it); tr.appendChild(c);
      dragify(c, { targets: '.slot', tap: () => { const k = placed.indexOf(null); if (k >= 0) put(k, it[0]); },
        drop: t => { if (t) put(+t.dataset.k, it[0]); } });
    });
  }
  render();
  return {
    check() {
      if (placed.some(p => p === null)) return { s: 'incomplete', msg: slots.length > 1 ? 'Fill every slot first.' : 'Drag a card into the slot first.' };
      const bad = must.filter(k => placed[k] !== answer[k]);
      if (!bad.length) return { s: 'ok' };
      return { s: 'wrong', msg: byId(placed[bad[0]])[2] || 'Not quite. Look again.', shake: bad.map(k => sl.children[k]), fix() { bad.forEach(k => placed[k] = null); render(); } };
    },
    summary: () => must.map(k => placed[k] && byId(placed[k])[1]).join(' → ')
  };
};

ANS.choice = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="ch-list ${cfg.skin || ''}"></div>`;
  const list = $('.ch-list', m);
  act.items.forEach((it, i) => {
    const b = mk('button', 'opt', `<i class="lamp">${cfg.tags ? cfg.tags[i] : ''}</i><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel = it[0]; $$('.opt', list).forEach(x => x.classList.toggle('on', x === b)); api.touch(); api.sfx('click'); };
    list.appendChild(b);
  });
  return {
    check() {
      if (!sel) return { s: 'incomplete', msg: 'Pick one option first.' };
      if (sel === act.best) return { s: 'ok' };
      const it = act.items.find(i => i[0] === sel), b = $('.opt.on', list);
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [b], fix() { sel = null; $$('.opt', list).forEach(x => x.classList.remove('on')); } };
    },
    summary: () => (act.items.find(i => i[0] === sel) || [])[1]
  };
};

ANS.dial = (act, cfg, m, api) => {
  let pos = -1; const angles = [-62, 0, 62];
  m.innerHTML = `<div class="dl ${cfg.skin || ''}"><div class="knob" title="Turn"><div class="needle"></div><b></b></div><div class="dl-opts"></div></div>`;
  const kn = $('.knob', m), needle = $('.needle', m), opts = $('.dl-opts', m);
  const set = i => { pos = i; needle.style.transform = `rotate(${angles[i]}deg)`; $$('.dl-opt', opts).forEach((b, j) => b.classList.toggle('on', j === i)); api.touch(); api.sfx('click'); };
  needle.style.transform = 'rotate(-110deg)';
  act.items.forEach((it, i) => { const b = mk('button', 'dl-opt', `<i>${i + 1}</i><span>${esc(it[1])}</span>`); b.onclick = () => set(i); opts.appendChild(b); });
  kn.onclick = () => set((pos + 1) % 3);
  return {
    check() {
      if (pos < 0) return { s: 'incomplete', msg: 'Turn the dial to a setting first.' };
      const it = act.items[pos];
      if (it[0] === act.best) return { s: 'ok' };
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [kn], fix() { pos = -1; needle.style.transform = 'rotate(-110deg)'; $$('.dl-opt', opts).forEach(b => b.classList.remove('on')); } };
    },
    summary: () => pos >= 0 ? act.items[pos][1] : ''
  };
};

ANS.select = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="sl ${cfg.skin || ''}"><svg class="beam-svg"><line x1="0" y1="0" x2="0" y2="0"/></svg><div class="sl-items"></div><div class="sl-base"><img src="${cfg.baseImg}" alt=""><span>${esc(cfg.baseLabel)}</span></div></div>`;
  const root = $('.sl', m), items = $('.sl-items', m), line = $('line', m), base = $('.sl-base', m);
  const draw = () => {
    const b = $('.sl-item.on', items); if (!b) { line.setAttribute('class', ''); return; }
    const r = root.getBoundingClientRect(), a = base.getBoundingClientRect(), c = b.getBoundingClientRect();
    line.setAttribute('x1', a.left + a.width / 2 - r.left); line.setAttribute('y1', a.top - r.top);
    line.setAttribute('x2', c.left + c.width / 2 - r.left); line.setAttribute('y2', c.bottom - r.top);
    line.setAttribute('class', 'live');
  };
  act.items.forEach(it => {
    const b = mk('button', 'sl-item', `<img src="${cfg.itemImg}" alt=""><span>${esc(it[1])}</span>`); b.dataset.id = it[0];
    b.onclick = () => { sel = it[0]; $$('.sl-item', items).forEach(x => x.classList.toggle('on', x === b)); api.touch(); api.sfx('click'); draw(); };
    items.appendChild(b);
  });
  addEventListener('resize', draw);
  return {
    check() {
      if (!sel) return { s: 'incomplete', msg: 'Tap one option to aim the beam first.' };
      if (sel === act.best) return { s: 'ok' };
      const it = act.items.find(i => i[0] === sel);
      return { s: 'wrong', msg: it[2] || 'Not quite. Look again.', shake: [$('.sl-item.on', items)], fix() { sel = null; $$('.sl-item', items).forEach(x => x.classList.remove('on')); draw(); } };
    },
    summary: () => (act.items.find(i => i[0] === sel) || [])[1]
  };
};

/* ================= PRE-TASKS ================= */
const PRE = {};

PRE.clean = (p, m, api) => {
  const ej = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Tap a row to eject it. Tap again to restore it.</div>${tb(p.head.concat(['']), p.rows.map(r => r.concat(['<span class="eject">Eject</span>'])), 'clean')}</div>`;
  $$('tbody tr', m).forEach((tr, i) => tr.onclick = () => { const n = p.rows[i][0]; ej.has(n) ? ej.delete(n) : ej.add(n); tr.classList.toggle('ej', ej.has(n)); api.touch(); api.sfx('click'); });
  const ok = () => ej.size === p.bad.length && p.bad.every(n => ej.has(n));
  return { done: ok, msg: () => [...ej].some(n => !p.bad.includes(n)) ? 'A valid record was ejected. Tap it again to restore it.' : 'Some rows still do not belong. Look for repeats and odd entries.' };
};

PRE.dupe = (p, m, api) => {
  const fl = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Scan the records. Tap every record that appears more than once.</div><div class="scanwrap">${tb(p.head, p.rows, 'dupe')}<div class="scanline"></div></div></div>`;
  $$('tbody tr', m).forEach((tr, i) => tr.onclick = () => { const n = p.rows[i][0]; fl.has(n) ? fl.delete(n) : fl.add(n); tr.classList.toggle('flag', fl.has(n)); api.touch(); api.sfx('click'); });
  return { done: () => fl.size === p.flag.length && p.flag.every(n => fl.has(n)), msg: () => 'Keep scanning. Flag every record that shows up again.' };
};

PRE.slider = (p, m, api) => {
  m.innerHTML = `<div class="pre"><div class="pre-h">Slide to collect more responses and watch the picture.</div><div class="sld"><canvas width="220" height="220"></canvas><div class="sld-c"><div class="sld-n"><b>${p.min}</b> ${p.label}</div><input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.min}"><div class="sld-m"><span>Sharpness</span><div><i></i></div></div></div></div></div>`;
  const cv = $('canvas', m), cx = cv.getContext('2d'), inp = $('input', m), nb = $('.sld-n b', m), bar = $('.sld-m i', m);
  let val = p.min;
  function draw(n) {
    const t = (n - p.min) / (p.max - p.min), res = Math.max(5, Math.round(5 + t * 75));
    const o = document.createElement('canvas'); o.width = o.height = res; const c = o.getContext('2d'), s = res;
    c.fillStyle = '#0a0f2a'; c.fillRect(0, 0, s, s);
    const g = c.createRadialGradient(s * .38, s * .35, s * .05, s * .5, s * .5, s * .5); g.addColorStop(0, '#ffd9a0'); g.addColorStop(1, '#b0482c');
    c.save(); c.beginPath(); c.arc(s / 2, s / 2, s * .42, 0, 7); c.clip(); c.fillStyle = g; c.fillRect(0, 0, s, s);
    c.fillStyle = 'rgba(120,40,20,.45)'; [.3, .48, .64].forEach((y, i) => c.fillRect(0, s * y, s, s * (.06 + i * .02)));
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(s * .6, s * .6, s * .09, 0, 7); c.fill(); c.restore();
    cx.imageSmoothingEnabled = false; cx.clearRect(0, 0, 220, 220); cx.drawImage(o, 0, 0, 220, 220);
    nb.textContent = n; bar.style.width = (8 + t * 92) + '%';
  }
  inp.oninput = () => { val = +inp.value; draw(val); api.touch(); };
  draw(p.min);
  return { done: () => val >= p.max, msg: () => `Slide all the way to ${p.max} ${p.label}.` };
};

PRE.search = (p, m, api) => {
  const names = ['Apollo · Jan', 'Apollo · Feb', 'Orion · Feb', 'Orion · March', 'Luna · Jan', 'Luna · Feb'];
  m.innerHTML = `<div class="pre"><div class="pre-h">Race! Find <b>${p.target}</b> in both stacks. Press each Search button.</div><div class="srch">
    <div class="lane"><h4>Unlabelled stack</h4><div class="files">${Array.from({ length: 24 }, () => '<i></i>').join('')}</div><button class="go">Search</button><div class="meter"><i></i></div><p class="res">&nbsp;</p></div>
    <div class="lane"><h4>Labelled sheets</h4><div class="files lab">${names.map(n => `<b>${n}</b>`).join('')}</div><button class="go">Search</button><div class="meter"><i></i></div><p class="res">&nbsp;</p></div></div></div>`;
  const lanes = $$('.lane', m), ran = [false, false], T = [3200, 500], R = [`Checked ${p.files} files · 18 s`, 'Opened 1 sheet · 2 s'];
  lanes.forEach((ln, k) => $('.go', ln).onclick = () => {
    if (ran[k]) return; ran[k] = true; api.touch(); api.sfx('click'); ln.classList.add('run');
    const i = $('.meter i', ln); i.style.transition = `width ${T[k]}ms linear`; i.style.width = '100%';
    if (k === 1) $$('.files.lab b', ln)[3].classList.add('hit');
    setTimeout(() => { $('.res', ln).textContent = R[k]; ln.classList.add('fin'); }, T[k]);
  });
  return { done: () => ran[0] && ran[1] && lanes.every(l => l.classList.contains('fin')), msg: () => ran[0] && ran[1] ? 'Wait for both searches to finish.' : 'Press Search in both stacks to compare.' };
};

PRE.flight = (p, m, api) => {
  let ran = false;
  m.innerHTML = `<div class="pre"><div class="pre-h">Some fuel readings are blank. Run the flight plan and ignore the blanks.</div><div class="flt">${tb(p.head, p.rows.map(r => r.map(c => c || '<span class="blank">—</span>')), 'flight')}
  <div class="flt-v"><svg viewBox="0 0 300 160"><circle class="tgt" cx="262" cy="52" r="16"/><path class="plan" d="M24 134 Q140 18 248 54"/><path class="act" d="M24 134 Q140 96 250 146"/><circle class="ship" cx="24" cy="134" r="6"/></svg><button class="go">Run flight, ignoring blanks</button><p class="res">&nbsp;</p></div></div></div>`;
  const act = $('.act', m), res = $('.res', m), go = $('.go', m); const L = act.getTotalLength();
  act.style.strokeDasharray = L; act.style.strokeDashoffset = L;
  go.onclick = () => { if (ran) return; ran = true; api.touch(); api.sfx('launch'); act.style.transition = 'stroke-dashoffset 1.8s ease'; act.style.strokeDashoffset = 0; setTimeout(() => { res.textContent = 'The probe missed the planet by 47,000 km!'; m.classList.add('crash'); }, 1850); };
  return { done: () => ran && m.classList.contains('crash'), msg: () => ran ? 'Wait for the flight to finish.' : 'Press the run button to test the flight plan.' };
};

PRE.files = (p, m, api) => {
  let armed = null; const placed = new Set();
  m.innerHTML = `<div class="pre"><div class="pre-h">Drag each file into the subfolder for its subject.</div><div class="fl-folders">${p.folders.map((f, i) => `<div class="folder" data-f="${i}"><b>${f}</b><div class="fl-in"></div></div>`).join('')}</div><div class="fl-tray"></div></div>`;
  const tray = $('.fl-tray', m);
  function drop(fi, node) {
    const id = +node.dataset.i, f = $$('.folder', m)[fi];
    if (p.files[id][1] === fi) { placed.add(id); api.sfx('drop'); const c = mk('span', 'fl-chip', esc(p.files[id][0])); $('.fl-in', f).appendChild(c); node.remove(); armed = null; }
    else { shake(node); api.sfx('bad'); api.say('That file does not belong in ' + p.folders[fi] + '. Check its name.', 'warn'); }
    api.touch();
  }
  p.files.forEach((f, i) => {
    const c = mk('div', 'fl-file', esc(f[0])); c.dataset.i = i; tray.appendChild(c);
    dragify(c, { targets: '.folder', drop: (t, n) => t && drop(+t.dataset.f, n), tap: n => { $$('.fl-file', tray).forEach(x => x.classList.remove('arm')); n.classList.add('arm'); armed = n; api.sfx('click'); } });
  });
  $$('.folder', m).forEach(f => f.onclick = () => { if (armed && armed.isConnected) drop(+f.dataset.f, armed); });
  return { done: () => placed.size === p.files.length, msg: () => 'Put every file into a subject folder first.' };
};

PRE.bars = (p, m, api) => {
  let v = p.vals.slice(), a = -1;
  m.innerHTML = `<div class="pre"><div class="pre-h">Arrange the crew scores from lowest to highest. Tap two bars to swap them.</div><div class="bars"></div></div>`;
  const box = $('.bars', m);
  function render() {
    box.innerHTML = ''; v.forEach((x, i) => { const b = mk('button', 'bar' + (i === a ? ' sel' : ''), `<i style="height:${x}%"></i><b>${x}</b>`);
      b.onclick = () => { api.touch(); api.sfx('click'); if (a < 0) a = i; else { if (a !== i) { [v[a], v[i]] = [v[i], v[a]]; api.sfx('drop'); } a = -1; } render(); };
      box.appendChild(b); });
    box.classList.toggle('sorted', v.every((x, i) => !i || v[i - 1] <= x));
  }
  render();
  return { done: () => v.every((x, i) => !i || v[i - 1] <= x), msg: () => 'Put the bars in order, shortest on the left. Tap two bars to swap them.' };
};

PRE.topscore = (p, m, api) => {
  let mode = 0, mark = null; const modes = ['Unsorted', 'Ascending', 'Descending'];
  m.innerHTML = `<div class="pre"><div class="pre-h">Arrange the marks with the switch, then tap the top scorer.</div><div class="seg">${modes.map((x, i) => `<button class="${i ? '' : 'on'}">${x}</button>`).join('')}</div><div class="marks"></div></div>`;
  const list = $('.marks', m), segs = $$('.seg button', m);
  const rows = () => mode === 0 ? p.rows : p.rows.slice().sort((a, b) => mode === 1 ? a[1] - b[1] : b[1] - a[1]);
  function render() {
    list.innerHTML = ''; rows().forEach(r => { const d = mk('button', 'mk' + (mark === r[0] ? ' sel' : ''), `<span>${r[0]}</span><b>${r[1]}</b>`);
      d.onclick = () => { mark = r[0]; api.touch(); api.sfx('click'); if (r[1] < Math.max(...p.rows.map(x => x[1]))) api.say('That is not the highest mark yet.', 'warn'); render(); }; list.appendChild(d); });
  }
  segs.forEach((b, i) => b.onclick = () => { mode = i; segs.forEach((x, j) => x.classList.toggle('on', j === i)); api.touch(); api.sfx('click'); render(); });
  render();
  const top = p.rows.reduce((a, b) => b[1] > a[1] ? b : a)[0];
  return { done: () => mode === 2 && mark === top, msg: () => mode !== 2 ? 'Try the sorting switch, then tap the top scorer.' : 'Tap the crew member with the highest mark.' };
};

PRE.chart = (p, m, api) => {
  const v = p.rows.map(() => 0);
  m.innerHTML = `<div class="pre"><div class="pre-h">Build the bar graph. Drag each bar up to match its score.</div><div class="cht"><div class="cht-t">${p.rows.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div><div class="cht-g">${p.rows.map((r, i) => `<div class="col" data-i="${i}"><i></i><b>0</b><span>${r[0]}</span></div>`).join('')}</div></div></div>`;
  $$('.col', m).forEach(col => {
    const set = e => { const r = $('i', col).parentElement.getBoundingClientRect(); const area = { top: r.top + 6, bottom: r.bottom - 26 }; let n = Math.round((area.bottom - e.clientY) / (area.bottom - area.top) * p.max); n = Math.max(0, Math.min(p.max, n)); const i = +col.dataset.i; if (n !== v[i]) { v[i] = n; $('i', col).style.height = (n / p.max * 100) + '%'; $('b', col).textContent = n; api.sfx('click'); } api.touch(); };
    col.style.touchAction = 'none';
    col.addEventListener('pointerdown', e => { col.setPointerCapture(e.pointerId); set(e); col.onpointermove = set; });
    col.addEventListener('pointerup', () => col.onpointermove = null);
  });
  return { done: () => p.rows.every((r, i) => v[i] === r[1]), msg: () => 'Match every bar to its score in the table.' };
};

/* ================= assemble one activity ================= */
function buildAct(act, plan, refs, api) {
  refs.pre.innerHTML = ''; refs.ans.innerHTML = '';
  const pre = act.pre ? PRE[act.pre.kind](act.pre, refs.pre, api) : null;
  const ans = ANS[plan.mode](act, plan.cfg || {}, refs.ans, api);
  return {
    check() { /* assessment build: an unfinished first step counts as a wrong answer instead of blocking the student */
      const a = ans.check(), A = typeof ASSESS !== 'undefined' && ASSESS;
      if (pre && !pre.done()) return A ? a : { s: 'incomplete', msg: pre.msg() };
      return a;
    },
    summary: () => ans.summary()
  };
}


/* ================= SPACE TECH PRE-TASKS : one hands-on mini-simulation per question ================= */
const loop = (m, fn) => { const t0 = performance.now(); const f = t => { if (!m.isConnected) return; fn((t - t0) / 1000); requestAnimationFrame(f); }; requestAnimationFrame(f); };
const hd = t => `<div class="pre-h">${t}</div>`;
const sunSVG = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 7}" fill="#ffb02033"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#sunG)"/>`;
const defs = `<defs><radialGradient id="sunG"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ff9d1a"/></radialGradient><radialGradient id="earG" cx=".35" cy=".35"><stop offset="0" stop-color="#8fd0ff"/><stop offset="1" stop-color="#1a5fb4"/></radialGradient></defs>`;
const xb = (txt, cls) => `<button class="x-btn ${cls || ''}">${txt}</button>`;

/* 1 · orbit shape: launch a planet and watch its path */
PRE.orbit = (p, m, api) => {
  let ran = false; const a = 132, b = 56, c = Math.sqrt(a * a - b * b);
  m.innerHTML = `<div class="pre">${hd('Launch the planet and watch the path it draws around the Sun.')}<div class="xs"><svg viewBox="0 0 320 150">${defs}<ellipse cx="160" cy="75" rx="${a}" ry="${b}" class="x-path" id="oP"/>${sunSVG(160 - c, 75, 11)}<circle id="oPl" cx="${160 + a}" cy="75" r="8" fill="url(#earG)"/></svg>${xb('Launch planet')}</div></div>`;
  const pl = $('#oPl', m), path = $('#oP', m); path.style.strokeDasharray = '0 2000';
  $('.x-btn', m).onclick = () => { if (ran) return; ran = true; api.touch(); api.sfx('launch'); const L = 2 * Math.PI * Math.sqrt((a * a + b * b) / 2);
    loop(m, t => { const th = t * 1.1; pl.setAttribute('cx', 160 + a * Math.cos(th)); pl.setAttribute('cy', 75 + b * Math.sin(th)); path.style.strokeDasharray = `${Math.min(L, th / 6.283 * L)} 2000`; }); };
  return { done: () => ran, msg: () => 'Press Launch planet and watch its path.' };
};

/* 2 · what keeps the planet in orbit: switch the pull on and off */
PRE.tether = (p, m, api) => {
  let on = true, offSeen = false, back = false, ang = 0, x = 212, y = 75, vx = 0, vy = 0, last = 0;
  m.innerHTML = `<div class="pre">${hd('Switch the Sun\'s pull OFF and ON. Watch what the planet does.')}<div class="xs"><svg viewBox="0 0 320 150">${defs}<circle cx="160" cy="75" r="52" class="x-path"/>${sunSVG(160, 75, 13)}<line id="tL" x1="160" y1="75" x2="160" y2="75" class="x-tether"/><circle id="tP" r="8" fill="url(#earG)"/></svg>${xb('Sun\'s pull: ON', 'on')}</div></div>`;
  const pl = $('#tP', m), ln = $('#tL', m), btn = $('.x-btn', m);
  const put = () => { pl.setAttribute('cx', x); pl.setAttribute('cy', y); ln.setAttribute('x2', x); ln.setAttribute('y2', y); ln.style.opacity = on ? 1 : 0; };
  put();
  loop(m, t => { const dt = Math.min(.05, t - last); last = t; if (on) { ang += dt * 1.6; x = 160 + 52 * Math.cos(ang); y = 75 + 52 * Math.sin(ang); } else { x += vx * dt; y += vy * dt; } put(); });
  btn.onclick = () => { api.touch(); api.sfx('click'); on = !on; btn.textContent = 'Sun\'s pull: ' + (on ? 'ON' : 'OFF'); btn.classList.toggle('on', on);
    if (!on) { offSeen = true; vx = -Math.sin(ang) * 83; vy = Math.cos(ang) * 83; } else { if (offSeen) back = true; x = 160 + 52 * Math.cos(ang); y = 75 + 52 * Math.sin(ang); } };
  return { done: () => offSeen && back, msg: () => offSeen ? 'Now switch the pull back ON.' : 'Switch the Sun\'s pull OFF and watch.' };
};

/* 3 · closer planets orbit faster: race */
PRE.race = (p, m, api) => {
  let go = false, T = 0; const R = [22, 40, 58], P = [2.2, 5, 9.5], cols = ['#ff9d6b', '#6fc4ff', '#c9a6ff'];
  m.innerHTML = `<div class="pre">${hd('Start the race. Count the laps each planet completes.')}<div class="xs row"><svg viewBox="0 0 160 150">${defs}${R.map(r => `<circle cx="80" cy="75" r="${r}" class="x-path"/>`).join('')}${sunSVG(80, 75, 8)}${R.map((r, i) => `<circle class="rc" r="5" fill="${cols[i]}" cx="${80 + r}" cy="75"/>`).join('')}</svg><div class="x-side"><div class="x-lap" style="color:${cols[0]}">Inner planet <b>0</b></div><div class="x-lap" style="color:${cols[1]}">Middle planet <b>0</b></div><div class="x-lap" style="color:${cols[2]}">Outer planet <b>0</b></div>${xb('Start race')}</div></div></div>`;
  const dots = $$('.rc', m), laps = $$('.x-lap b', m);
  $('.x-btn', m).onclick = () => { if (go) return; go = true; api.touch(); api.sfx('launch'); loop(m, t => { T = t; dots.forEach((d, i) => { const a = t / P[i] * 6.283; d.setAttribute('cx', 80 + R[i] * Math.cos(a)); d.setAttribute('cy', 75 + R[i] * Math.sin(a)); laps[i].textContent = Math.floor(t / P[i]); }); }); };
  return { done: () => go && T > 4, msg: () => go ? 'Keep watching for a few more seconds.' : 'Press Start race and watch the laps.' };
};

/* 4 · move Earth away: temperature */
PRE.thermo = (p, m, api) => {
  let max = 1;
  m.innerHTML = `<div class="pre">${hd('Slide Earth farther from the Sun and read the thermometer.')}<div class="xs row"><svg viewBox="0 0 260 110">${defs}${sunSVG(26, 55, 22)}<circle id="thE" cx="95" cy="55" r="9" fill="url(#earG)"/></svg><div class="x-side"><div class="x-therm"><i></i></div><div class="x-out"><b id="thT">15</b> °C</div></div></div><input type="range" min="100" max="170" value="100" class="x-range"><div class="x-cap">Distance from the Sun: <b id="thD">1.0</b> × today</div></div>`;
  const inp = $('input', m), E = $('#thE', m), T = $('#thT', m), Dd = $('#thD', m), fill = $('.x-therm i', m);
  fill.style.height = '54%'; fill.style.background = '#ff9d6b';
  inp.oninput = () => { const d = inp.value / 100; max = Math.max(max, d); E.setAttribute('cx', 95 + (d - 1) * 160 / .7); const t = Math.round(15 + (1 / (d * d) - 1) * 45); T.textContent = t; Dd.textContent = d.toFixed(1); fill.style.height = Math.max(8, Math.min(100, 40 + t * .9)) + '%'; fill.style.background = t < 0 ? '#6fc4ff' : '#ff9d6b'; api.touch(); };
  return { done: () => max >= 1.5, msg: () => 'Slide Earth right out to 1.5 times today\'s distance.' };
};

/* 5 · impacts make craters */
PRE.impact = (p, m, api) => {
  let n = 0, busy = false;
  m.innerHTML = `<div class="pre">${hd('Send asteroids at the Moon. Drop at least three and look at the ground.')}<div class="xs"><svg viewBox="0 0 320 130"><rect width="320" height="130" fill="#0a0e24"/><path d="M0 100 Q80 92 160 100 T320 98 V130 H0Z" fill="#9aa0ad"/><g id="cr"></g><circle id="ast" r="6" fill="#d9a066" cx="40" cy="-10"/></svg>${xb('Drop asteroid')}</div><div class="x-cap">Craters made: <b id="cn">0</b></div></div>`;
  const ast = $('#ast', m), cr = $('#cr', m);
  $('.x-btn', m).onclick = () => { if (busy) return; busy = true; api.touch(); api.sfx('launch'); const x = 40 + Math.random() * 240, w = 10 + Math.random() * 14;
    ast.setAttribute('cx', x); let y = -10; const t0 = performance.now();
    const fall = t => { const k = Math.min(1, (t - t0) / 550); ast.setAttribute('cy', -10 + k * 108); if (k < 1) return requestAnimationFrame(fall);
      cr.insertAdjacentHTML('beforeend', `<ellipse cx="${x}" cy="100" rx="${w}" ry="${w * .32}" fill="#5d6270"/><ellipse cx="${x}" cy="98.5" rx="${w}" ry="${w * .22}" fill="none" stroke="#c8ccd6" stroke-width="1.5"/>`); ast.setAttribute('cy', -10); n++; $('#cn', m).textContent = n; api.sfx('drop'); busy = false; };
    requestAnimationFrame(fall); };
  return { done: () => n >= 3, msg: () => 'Drop at least three asteroids on the Moon.' };
};

/* 6 · which material keeps a crater: press a stamp into each slab */
PRE.press = (p, m, api) => {
  const mats = [['Cotton', '#f2f2f2', 'Springs back. No crater is left.'], ['Clay', '#b5764a', 'Keeps a deep dent with a raised rim.'], ['Paper', '#e8dfc6', 'Crumples. No clean crater shape.']], done = new Set();
  m.innerHTML = `<div class="pre">${hd('Drag the crater stamp down onto each slab. Press all three.')}<div class="xs row3">${mats.map((s, i) => `<div class="slab" data-i="${i}"><div class="stamp"></div><div class="mat" style="background:${s[1]}"><span class="dent"></span></div><b>${s[0]}</b><em>&nbsp;</em></div>`).join('')}</div></div>`;
  $$('.slab', m).forEach(sl => { const i = +sl.dataset.i, st = $('.stamp', sl); let y0 = null; st.style.touchAction = 'none';
    const press = () => { if (done.has(i)) return; done.add(i); sl.classList.add('pressed', 'm' + i); $('em', sl).textContent = mats[i][2]; api.sfx('drop'); api.touch(); };
    st.addEventListener('pointerdown', e => { y0 = e.clientY; st.setPointerCapture(e.pointerId); }); st.addEventListener('pointermove', e => { if (y0 != null && e.clientY - y0 > 14) { y0 = null; press(); } });
    st.addEventListener('click', press); });
  return { done: () => done.size === 3, msg: () => 'Press the stamp into every slab first.' };
};

/* 7 · crater lab: speed and size sliders */
PRE.crlab = (p, m, api) => {
  let s1 = false, s2 = false, sp = 30, sz = 30;
  m.innerHTML = `<div class="pre">${hd('Change the rock\'s speed and size. Watch the crater.')}<div class="xs row"><svg viewBox="0 0 160 120"><rect width="160" height="120" fill="#0a0e24"/><path d="M0 92h160v28H0z" fill="#9aa0ad"/><ellipse id="lc" cx="80" cy="92" rx="16" ry="5" fill="#5d6270"/><circle id="lr" cx="80" cy="40" r="7" fill="#d9a066"/></svg><div class="x-side"><label>Speed<input type="range" id="sa" min="10" max="100" value="30" class="x-range"></label><label>Size<input type="range" id="sb" min="10" max="100" value="30" class="x-range"></label><div class="x-out">Crater width <b id="lw">15</b> km</div></div></div></div>`;
  const upd = () => { const w = 4 + (sp / 100 * .55 + sz / 100 * .9) * 46; $('#lc', m).setAttribute('rx', w / 2 + 6); $('#lc', m).setAttribute('ry', (w / 2 + 6) * .3); $('#lr', m).setAttribute('r', 4 + sz / 100 * 12); $('#lr', m).setAttribute('cy', 55 - sp * .3); $('#lw', m).textContent = Math.round(w); api.touch(); };
  $('#sa', m).oninput = e => { sp = +e.target.value; s1 = true; upd(); }; $('#sb', m).oninput = e => { sz = +e.target.value; s2 = true; upd(); };
  return { done: () => s1 && s2, msg: () => 'Move both sliders: speed and size.' };
};

/* 8 · satellite anatomy: tap each part */
PRE.hot = (p, m, api) => {
  const parts = [['Solar panels', 'Turn sunlight into electricity.'], ['Dish', 'Sends and receives radio messages.'], ['Thruster', 'Fires a small push to adjust the path.']], seen = new Set();
  m.innerHTML = `<div class="pre">${hd('Tap each part of the satellite to inspect it.')}<div class="xs row"><svg viewBox="0 0 220 130"><g data-i="0" class="part"><rect x="6" y="48" width="64" height="34" rx="3" fill="#2a5cc4"/><rect x="150" y="48" width="64" height="34" rx="3" fill="#2a5cc4"/><path d="M22 48v34M38 48v34M54 48v34M166 48v34M182 48v34M198 48v34" stroke="#9cc3ff" stroke-width="1"/></g><rect x="72" y="42" width="76" height="46" rx="6" fill="#c9ced8"/><g data-i="1" class="part"><path d="M110 42v-14" stroke="#e8c97a" stroke-width="3"/><path d="M92 18q18 -14 36 0q-18 10 -36 0z" fill="#e8c97a"/></g><g data-i="2" class="part"><path d="M98 88l-6 22h36l-6-22z" fill="#7a8394"/><circle cx="110" cy="116" r="4" fill="#ff9d1a"/></g></svg><div class="x-side"><div class="x-info" id="inf">Tap a part.</div><div class="x-cap">Inspected: <b id="ic">0</b> / 3</div></div></div></div>`;
  $$('.part', m).forEach(g2 => g2.onclick = () => { const i = +g2.dataset.i; seen.add(i); g2.classList.add('seen'); $('#inf', m).innerHTML = `<b>${parts[i][0]}</b><br>${parts[i][1]}`; $('#ic', m).textContent = seen.size; api.touch(); api.sfx('click'); });
  return { done: () => seen.size === 3, msg: () => 'Tap all three parts of the satellite.' };
};

/* 9 · aim the dish at the ground station */
PRE.aim = (p, m, api) => {
  let ok = false; const target = 28;
  m.innerHTML = `<div class="pre">${hd('Turn the dish until the signal bars are full.')}<div class="xs row"><svg viewBox="0 0 220 140"><path d="M0 130 Q110 96 220 130V140H0Z" fill="#1a5fb4"/><g transform="translate(${110 + target * 1.4} 112)"><path d="M0 0v-12" stroke="#fff" stroke-width="2"/><circle cy="-14" r="3" fill="#ff5d6c"/></g><g transform="translate(110 40)"><rect x="-20" y="-8" width="40" height="16" rx="3" fill="#c9ced8"/><g id="ds"><path d="M-12 8q12 18 24 0z" fill="#e8c97a"/><line x1="0" y1="14" x2="0" y2="64" stroke="#6fe7ff" stroke-dasharray="4 4" opacity=".6"/></g></g></svg><div class="x-side"><div class="x-sig"><i></i><i></i><i></i><i></i><i></i></div><div class="x-out" id="sg">No signal</div></div></div><input type="range" min="-60" max="60" value="-40" class="x-range"></div>`;
  const inp = $('input', m), bars = $$('.x-sig i', m), ds = $('#ds', m);
  const upd = () => { const a = +inp.value, q = Math.max(0, 1 - Math.abs(a - target) / 45), n = Math.round(q * 5); bars.forEach((b, i) => b.classList.toggle('on', i < n)); ds.setAttribute('transform', `rotate(${-a * .75} 0 8)`); $('#sg', m).textContent = n >= 5 ? 'Link locked!' : n ? 'Weak signal' : 'No signal'; if (n >= 5) ok = true; };
  inp.oninput = () => { upd(); api.touch(); }; upd();
  return { done: () => ok, msg: () => 'Turn the dish until all five bars light up.' };
};

/* 10 · diagnose the drifting satellite */
PRE.diag = (p, m, api) => {
  const tests = [['Test comms', 'Link OK · ping 38 ms'], ['Test power', 'Battery 98 % · panels OK'], ['Test thrusters', 'FAULT · valve stuck, no burn']], seen = new Set(), lines = [];
  m.innerHTML = `<div class="pre">${hd('The satellite is drifting. Run all three system tests.')}<div class="xs row"><svg viewBox="0 0 170 120"><ellipse cx="85" cy="60" rx="70" ry="38" class="x-path"/><circle id="dr" r="6" fill="#e8c97a"/></svg><div class="x-side">${tests.map(t => xb(t[0])).join('')}<pre class="x-log" id="lg">&gt; awaiting tests…</pre></div></div></div>`;
  const dr = $('#dr', m); loop(m, t => { const a = t * .9, k = Math.min(1, Math.max(0, (t - 1.5) / 6)); dr.setAttribute('cx', 85 + (70 + k * 12) * Math.cos(a) * (1 - k * .15)); dr.setAttribute('cy', 60 + (38 + k * 26) * Math.sin(a)); });
  $$('.x-btn', m).forEach((b, i) => b.onclick = () => { if (!seen.has(i)) lines.push('> ' + tests[i][0].replace('Test ', '') + ': ' + tests[i][1]); seen.add(i); api.touch(); api.sfx('click'); $('#lg', m).textContent = lines.join('\n'); b.classList.add('on'); });
  return { done: () => seen.size === 3, msg: () => 'Run all three tests first.' };
};

/* 11 · lift-off: thrust against weight */
PRE.liftoff = (p, m, api) => {
  let lifted = false; const W = 60;
  m.innerHTML = `<div class="pre">${hd('Raise the engine thrust until the rocket leaves the pad.')}<div class="xs row"><svg viewBox="0 0 130 150"><rect y="132" width="130" height="18" fill="#4a5568"/><g id="rk"><path d="M65 30c10 14 12 40 8 62H57c-4-22-2-48 8-62z" fill="#f2f4f8"/><circle cx="65" cy="58" r="6" fill="#6fc4ff"/><path d="M57 82l-12 20 12-8zM73 82l12 20-12-8z" fill="#ff5d6c"/><path id="fl" d="M60 94q5 0 10 0z" fill="#ff9d1a"/><line id="dn" x1="65" y1="94" x2="65" y2="${94 + W * .35}" stroke="#ff5d6c" stroke-width="4"/></g></svg><div class="x-side"><div class="x-out">Thrust <b id="th">0</b> · Weight <b>${W}</b></div><div class="x-out" id="lf">On the pad</div></div></div><input type="range" min="0" max="100" value="0" class="x-range"></div>`;
  const inp = $('input', m), rk = $('#rk', m);
  inp.oninput = () => { const t = +inp.value, net = t - W, y = net > 0 ? -net * 1.4 : 0; rk.setAttribute('transform', `translate(0 ${y})`); $('#fl', m).setAttribute('d', `M60 94q5 ${t * .5} 10 0z`); $('#th', m).textContent = t; $('#lf', m).textContent = net > 0 ? 'Lift-off!' : 'On the pad'; if (net > 8) lifted = true; api.touch(); };
  return { done: () => lifted, msg: () => 'Slide the thrust up until the rocket lifts off.' };
};

/* 12 · heat shield: raise the heat and see what survives */
PRE.shield = (p, m, api) => {
  let max = 0; const tiles = [['Plastic', 180, '#9fe0a0', 'melts'], ['Glass', 600, '#bfe8ff', 'cracks'], ['Ceramic', 2000, '#e9e1d2', 'holds']];
  m.innerHTML = `<div class="pre">${hd('Raise the re-entry heat. Watch each tile.')}<div class="xs row3">${tiles.map((t, i) => `<div class="tile" data-i="${i}"><div class="tl" style="background:${t[2]}"></div><b>${t[0]}</b><em>OK</em></div>`).join('')}</div><input type="range" min="0" max="1600" value="0" class="x-range"><div class="x-cap">Re-entry heat: <b id="ht">0</b> °C</div></div>`;
  $('input', m).oninput = e => { const h = +e.target.value; max = Math.max(max, h); $('#ht', m).textContent = h; $$('.tile', m).forEach((el, i) => { const dead = h >= tiles[i][1]; el.classList.toggle('dead', dead); el.classList.toggle('hot', h > tiles[i][1] * .6); $('em', el).textContent = dead ? tiles[i][3].toUpperCase() : 'OK'; }); api.touch(); };
  return { done: () => max >= 1500, msg: () => 'Slide the heat all the way up.' };
};

/* 13 · solid vs liquid rockets */
PRE.fuel = (p, m, api) => {
  let solid = false, liq = false, sf = 100, burning = false, lv = 0, lf = 100, last = 0;
  m.innerHTML = `<div class="pre">${hd('Fly both rockets. Try to slow or stop each one.')}<div class="xs row2"><div class="fcard"><b>Solid rocket</b><div class="x-bar"><i id="fs" style="width:100%"></i></div>${xb('Ignite', 'ign')}<em id="so">Ready</em></div><div class="fcard"><b>Liquid rocket</b><div class="x-bar"><i id="fl2" style="width:100%"></i></div><input type="range" min="0" max="100" value="0" class="x-range"><button class="x-btn stop">Stop engine</button><em id="lo">Engine off</em></div></div></div>`;
  $('.ign', m).onclick = () => { if (burning) { api.sfx('bad'); $('#so', m).textContent = 'No off switch! It burns until empty.'; return; } burning = true; solid = true; api.touch(); api.sfx('launch'); $('#so', m).textContent = 'Burning at full power…'; };
  $('input', m).oninput = e => { lv = +e.target.value; liq = true; api.touch(); $('#lo', m).textContent = lv ? `Throttle ${lv} %` : 'Engine off'; };
  $('.stop', m).onclick = () => { lv = 0; $('input', m).value = 0; liq = true; api.touch(); api.sfx('click'); $('#lo', m).textContent = 'Engine stopped. Fuel saved!'; };
  loop(m, t => { const dt = Math.min(.05, t - last); last = t; if (burning && sf > 0) { sf = Math.max(0, sf - dt * 14); $('#fs', m).style.width = sf + '%'; } if (lv && lf > 0) { lf = Math.max(0, lf - dt * lv * .14); $('#fl2', m).style.width = lf + '%'; } });
  return { done: () => solid && liq, msg: () => 'Try both rockets: ignite the solid one and play with the liquid throttle.' };
};

/* 14 · who does what on a mission */
PRE.crew = (p, m, api) => {
  const jobs = ['Steer the spacecraft', 'Weld the rocket together', 'Check life-support dials', 'Fire the docking thrusters'], st = jobs.map(() => 0);
  m.innerHTML = `<div class="pre">${hd('Tap each job to send it to the Crew in space, or the Ground factory.')}<div class="xs row3 crew"><div class="cc"><b>To sort</b><div id="c0"></div></div><div class="cc"><b>Crew in space</b><div id="c1"></div></div><div class="cc"><b>Ground factory</b><div id="c2"></div></div></div></div>`;
  const draw = () => { [0, 1, 2].forEach(c => { $('#c' + c, m).innerHTML = ''; }); jobs.forEach((j, i) => { const b = mk('button', 'chip', esc(j)); b.onclick = () => { st[i] = (st[i] + 1) % 3; api.touch(); api.sfx('click'); draw(); }; $('#c' + st[i], m).appendChild(b); }); };
  draw();
  return { done: () => st.every(s => s > 0), msg: () => 'Send every job to the crew or the ground factory first.' };
};

/* 15 · Mars design budget */
PRE.budget = (p, m, api) => {
  const rows = ['Fuel efficiency', 'Heat shielding', 'Astronaut seats', 'Lightweight materials'], v = [0, 0, 0, 0], N = 8;
  m.innerHTML = `<div class="pre">${hd('Spend all ' + N + ' design credits on the Mars rocket.')}<div class="xs bud">${rows.map(r => `<div class="br"><span>${r}</span><button class="mn">−</button><b>0</b><button class="pl">+</button><div class="x-bar"><i></i></div></div>`).join('')}<div class="x-cap">Credits left: <b id="cl">${N}</b></div></div></div>`;
  const draw = () => { const left = N - v.reduce((a, b) => a + b, 0); $('#cl', m).textContent = left; $$('.br', m).forEach((r, i) => { $('b', r).textContent = v[i]; $('i', r).style.width = v[i] / N * 100 + '%'; }); return left; };
  $$('.br', m).forEach((r, i) => { $('.pl', r).onclick = () => { if (draw() > 0) { v[i]++; draw(); api.sfx('click'); api.touch(); } }; $('.mn', r).onclick = () => { if (v[i] > 0) { v[i]--; draw(); api.sfx('click'); api.touch(); } }; });
  return { done: () => draw() === 0, msg: () => 'Spend every credit first.' };
};


/* ============================================================
   BUILD B · Captain Comet's Galaxy Tour  (playful star-map explorer)
   ============================================================ */
const IMG = 'Assets/images/';
const ASSESS = true; /* assessment mode: every answer is saved and you move on; the score is shown only in the final report */
const FIT_MAX = 2.8; /* activities may grow to fill the console window */
const B_MS = [
  { name: 'World 1 · Orbit Academy', short: 'Orbits', sub: 'Planets and the Sun', planet: 'star', badge: 'badge1', obj: 'Find out why planets travel in ellipses and how the Sun\'s gravity rules their speed.', done: 'Academy passed! You earned the Orbit Star badge.' },
  { name: 'World 2 · Moon Crater Field', short: 'Moon', sub: 'Craters and impacts', planet: 'moon', badge: 'badge2', obj: 'Crash asteroids into the Moon and discover why craters look the way they do.', done: 'Crater field mapped! You earned the Moon Impact badge.' },
  { name: 'World 3 · Satellite Yard', short: 'Satellites', sub: 'Satellite subsystems', planet: 'saturn', badge: 'badge3', obj: 'Inspect, aim and diagnose a satellite: power, communication and propulsion.', done: 'Satellite fixed! You earned the Signal badge.' },
  { name: 'World 4 · Rocket Launch Pad', short: 'Rockets', sub: 'Rocket science', planet: 'jupiter', badge: 'badge4', obj: 'Lift off with thrust, survive re-entry heat and compare rocket fuels.', done: 'Lift-off complete! You earned the Rocket badge.' },
  { name: 'World 5 · Mars Mission Deck', short: 'Mars', sub: 'Astronauts and Mars design', planet: 'mars', badge: 'badge5', obj: 'Understand the astronaut\'s job and design a rocket for Mars.', done: 'Mars mission ready! You earned the Mars Pioneer badge.' }
];
const pod = (img, label) => ({ skin: 'pods', itemImg: IMG + img, baseImg: IMG + 'craft/station.webp', baseLabel: label });
const VER = {
  guideFallback: 'robot',
  retry: ['Oopsie! Bleep says look again.', 'Not yet, space friend. Try a different idea.', 'Almost! Think it over and retry.'],
  cheer: ['Woo-hoo!', 'Out of this world!', 'Star-tastic!', 'Bleep-bleep hooray!', 'You rock, Captain!'],
  text: { reviewTitle: 'Already done!', reviewAns: 'You picked:', first: 'Answer recorded.', second: 'Answer recorded.', later: 'Answer recorded.', saved: 'Answer saved. On to the next question!', finish: 'Finish Tour', confirm: 'Start the whole tour again? Your answers, stars and badges will be cleared and Captain Comet goes back to the launch pad.' },
  plans: [
    { mode: 'dial', cfg: { skin: 'compass' }, cta: 'Report!', task: 'Launch the planet, then turn the dial to the shape of its path.', hint: 'Press Launch and watch the trail the planet draws. Then pick the shape.' },
    { mode: 'dock', cfg: { slots: ['Orbit force'], skin: 'launchpad' }, cta: 'Lock It In!', task: 'Switch the Sun\'s pull off and on, then load the force that holds the planet onto the pad.', hint: 'What happens to the planet when the pull is OFF? Drag the force to the pad.' },
    { mode: 'select', cfg: pod('planets/star.webp', 'Race control'), cta: 'Beam It!', task: 'Run the planet race, then beam up why the inner planet wins.', hint: 'Count the laps. What is different about the Sun\'s pull near the inner planet?' },
    { mode: 'choice', cfg: { skin: 'cards', tags: ['★', '★', '★'] }, cta: 'Predict!', task: 'Drag Earth away from the Sun and watch the thermometer. What would happen?', hint: 'Slide Earth right out and read the temperature. Then pick the result.' },
    { mode: 'select', cfg: pod('planets/moon.webp', 'Moon base'), cta: 'Report!', task: 'Drop asteroids on the Moon, then pick what made the craters.', hint: 'Look at the ground after each hit. What made those holes?' },
    { mode: 'choice', cfg: { skin: 'cards', tags: ['★', '★', '★'] }, cta: 'Choose!', task: 'Press the stamp into cotton, clay and paper, then choose the best model.', hint: 'Which slab keeps the shape and rim of a crater?' },
    { mode: 'dial', cfg: { skin: 'compass' }, cta: 'Report!', task: 'Change the rock\'s speed and size, then turn the dial to why craters differ.', hint: 'Watch the crater width as you move each slider.' },
    { mode: 'dock', cfg: { slots: ['Power system'], skin: 'gate' }, cta: 'Connect!', task: 'Inspect the satellite parts, then drop the power source on the connector.', hint: 'Which part did you learn turns sunlight into electricity?' },
    { mode: 'select', cfg: pod('craft/probe.webp', 'Ground link'), cta: 'Send!', task: 'Aim the dish at the ground station, then pick the part that makes this link.', hint: 'Which component sends and receives radio messages?' },
    { mode: 'dial', cfg: { skin: 'compass' }, cta: 'Report!', task: 'Run the three system tests, then turn the dial to the failed subsystem.', hint: 'Which test showed a FAULT in the log?' },
    { mode: 'choice', cfg: { skin: 'cards', tags: ['★', '★', '★'] }, cta: 'Lift Off!', task: 'Raise the thrust until the rocket leaves the pad. Which force did that?', hint: 'The rocket lifted when one force beat its weight. Which one?' },
    { mode: 'dock', cfg: { slots: ['Heat shield'], skin: 'launchpad' }, cta: 'Install!', task: 'Heat the tiles up, then load the best material onto the capsule.', hint: 'Which tile survived the hottest re-entry?' },
    { mode: 'dock', cfg: { slots: ['Fuel choice'], skin: 'gate' }, cta: 'Evaluate!', task: 'Fly both rockets, then load the reason both fuels are used.', hint: 'Which rocket could you slow down and stop? Why does that matter?' },
    { mode: 'choice', cfg: { skin: 'cards', tags: ['★', '★', '★'] }, cta: 'Assign!', task: 'Sort the mission jobs between crew and ground factory. What is the role of an astronaut?', hint: 'Which jobs need someone on board the spacecraft?' },
    { mode: 'select', cfg: pod('planets/mars.webp', 'Mars rocket'), cta: 'Launch Design!', task: 'Spend your design credits, then beam up the factor to prioritise for Mars.', hint: 'Mars is a very long trip. What should the rocket do best?' }
  ]
};
/* mode 'dupe-dock' is just a dock whose pre-task (dupe) is defined by the content */
VER.plans.forEach(p => { if (p.mode === 'dupe-dock') p.mode = 'dock'; });

let tween = null, typer = null;
/* the ship computer types each question out on the console display */
function typeQ(text) {
  clearInterval(typer); const q = g('qText'); q.setAttribute('aria-label', text);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { q.textContent = text; q.classList.remove('typing'); return; }
  q.innerHTML = '<span class="t"></span><span class="u"></span>'; const t = q.firstChild, u = q.lastChild; let n = 0; q.classList.add('typing'); u.textContent = text;
  typer = setInterval(() => { n += 2; t.textContent = text.slice(0, n); u.textContent = text.slice(n); if (n >= text.length) { clearInterval(typer); q.classList.remove('typing'); } }, 22);
}
const UI = {
  init() {
    const D = 'M28 172 C 50 70, 110 30, 150 92 S 226 190, 272 52';
    g('trail').innerHTML = `<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid meet"><defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#ffffff14" stroke-width="1"/></pattern></defs><rect width="300" height="210" fill="url(#grid)"/><path id="route" d="${D}" fill="none" stroke="#ffffff55" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/><path id="routeDone" d="${D}" fill="none" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><g id="nodes"></g><g id="shipG"><image id="shipImg" href="${IMG}craft/rocket.webp" x="-28" y="-9" width="54" height="18"/></g></svg><div class="meters"><span>Stars <strong id="mStars">0</strong></span><span id="mTxt"></span></div><button class="mapx" aria-label="Close map">✕</button>`;
    const path = g('route'); UI.len = path.getTotalLength(); UI.path = path;
    const nodes = g('nodes'); let html = `<image href="${IMG}craft/station.webp" x="${path.getPointAtLength(0).x - 17}" y="${path.getPointAtLength(0).y - 17}" width="34" height="34"/>`;
    B_MS.forEach((m, k) => { const f = MS_COUNTS.slice(0, k + 1).reduce((a, b) => a + b, 0) / TOTAL, pt = path.getPointAtLength(UI.len * f); html += `<g class="wnode" data-k="${k}"><image href="${IMG}planets/${m.planet}.webp" x="${pt.x - 17}" y="${pt.y - 17}" width="34" height="34"/><text x="${pt.x}" y="${pt.y + 30}" text-anchor="middle">${m.short}</text></g>`; });
    nodes.innerHTML = html; UI.at = 0; UI.place(0);
    let rot = 0; addEventListener('pointermove', e => { rot += (e.movementX || 0) * .7 + (e.movementY || 0) * .35; g('rPlanet').style.transform = 'rotate(' + rot + 'deg)'; });
    const t = g('trail'), dim = document.createElement('div'); dim.id = 'mapDim'; dim.className = 'hidden'; g('app').appendChild(dim);
    const openMap = on => { t.classList.toggle('big', on); dim.classList.toggle('hidden', !on); if (on) UI.fly(); else { cancelAnimationFrame(tween); UI.place(UI.target || 0); } };
    t.onclick = e => { if (t.classList.contains('big')) { if (e.target.closest('.mapx')) { sfx('click'); openMap(false); } return; } sfx('click'); openMap(true); };
    dim.onclick = () => { sfx('click'); openMap(false); }; addEventListener('keydown', e => { if (e.key === 'Escape' && t.classList.contains('big')) openMap(false); });
    t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.onclick(); } };
  },
  fly() { /* replay the journey: the ship flies from the station to where you are now */
    cancelAnimationFrame(tween); const to = UI.target || 0, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - k, 3); UI.place(to * e); if (k < 1) tween = requestAnimationFrame(step); }; UI.place(0); tween = requestAnimationFrame(step);
  },
  place(f) {
    const L = UI.len * f, p = UI.path.getPointAtLength(L), q = UI.path.getPointAtLength(Math.min(UI.len, L + 2)), r = UI.path.getPointAtLength(Math.max(0, L - 2));
    const ang = Math.atan2(q.y - r.y, q.x - r.x) * 180 / Math.PI;
    g('shipG').setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${ang})`);
    g('routeDone').style.strokeDasharray = `${L} ${UI.len}`;
  },
  paint(p) {
    const to = p.pct / 100; UI.target = to; cancelAnimationFrame(tween); const from = UI.at, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); UI.at = from + (to - from) * e; UI.place(UI.at); if (k < 1) tween = requestAnimationFrame(step); }; tween = requestAnimationFrame(step);
    $$('.wnode', g('trail')).forEach((n, k) => n.classList.toggle('done', p.ms[k].d === p.ms[k].c));
    g('pbFill').style.width = p.pct + '%'; g('pbShip').style.left = p.pct + '%'; g('pbTxt').textContent = p.pct + '%'; g('mStars').textContent = p.pts % 1 ? p.pts.toFixed(1) : p.pts;
    g('mTxt').textContent = `${p.done} of ${TOTAL} stops · ${p.ms.filter(m => m.d === m.c).length} of 5 worlds`;
    g('bBack').style.visibility = S.view > 0 ? 'visible' : 'hidden';
  },
  setAct(act, plan, i) {
    const m = B_MS[act.ms], idx = i - MS_COUNTS.slice(0, act.ms).reduce((a, b) => a + b, 0);
    typeQ(act.q); g('task').textContent = plan.task; g('rPlanet').src = `${IMG}planets/${m.planet}.webp`;
    g('screen').dataset.skin = plan.cfg && plan.cfg.skin || '';
  },
  intro(go) {
    const o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov title"><div class="sparkle"></div><img class="hero" src="${IMG}Characters/guide-half.webp" alt=""><h1>Captain Comet's<br>Galaxy Tour</h1><p class="lead">Welcome back, Space Explorers!</p><p>Suit up and fly with Captain Comet! You have learnt about orbits, the Moon, satellites and rockets. Now zoom through <b>5 worlds</b> and finish <b>${TOTAL} stops</b> to show what you know.</p><p>Drag, tap, slide and try things out. If a try does not work, look again and retry!</p><button class="cta big" id="ovGo"><span class="lbl">Let's Go!</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
    g('ovGo').onclick = () => { sfx('launch'); o.className = 'ov hidden'; go(); };
  },
  msBrief(k, go) {
    const m = B_MS[k], o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov world"><img class="planet" src="${IMG}planets/${m.planet}.webp" alt=""><small>NOW ARRIVING</small><h2>${m.name}</h2><p class="sub">${m.sub}</p><p>${m.obj}</p><p class="count">${MS_COUNTS[k]} stops on this world</p><button class="cta big" id="ovGo"><span class="lbl">Land!</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
    g('ovGo').onclick = () => { o.className = 'ov hidden'; go(); };
  },
  msDone(k, final, go) {
    const m = B_MS[k], o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov done"><div class="confetti"></div><img class="badge" src="${IMG}${m.badge}.svg" alt=""><h2>World complete!</h2><p class="sub">${m.name}</p><p>${m.done}</p><p class="count">${final ? 'The whole galaxy tour is finished!' : `Next stop: ${B_MS[k + 1].short}`}</p><button class="cta big" id="ovGo"><span class="lbl">${final ? 'Open Galaxy Passport' : 'Fly On!'}</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
    g('ovGo').onclick = () => { o.className = 'ov hidden'; go(); };
  },
  report(p) {
    const o = g('ov'); o.className = 'ov'; g('app').classList.add('ended');
    const grade = p.score >= 85 ? ['Galaxy Hero', 'Super-duper! You zoomed through data like a champion.'] : p.score >= 60 ? ['Star Captain', 'Brilliant flying! Your data skills are shining.'] : ['Rising Star', 'You finished the tour! Keep practising and your star will shine brighter.'];
    o.innerHTML = `<div class="card-ov passport"><div class="confetti"></div><h2>Galaxy Passport</h2><p class="sub">Space Mission Report</p><img class="badge big" src="${IMG}badge-final.svg" alt="">
      <div class="stamps">${B_MS.map(m => `<figure><img src="${IMG}${m.badge}.svg" alt=""><figcaption>${m.short}</figcaption></figure>`).join('')}</div>
      <ul class="facts"><li><span>Mission</span><b>Complete ✔</b></li><li><span>Worlds visited</span><b>5 / 5</b></li><li><span>Stops completed</span><b>${p.done} / ${TOTAL}</b></li><li><span>Assessment score</span><b>${p.score}%</b></li><li><span>First-try stars</span><b>${p.first}</b></li><li><span>Rank</span><b>${grade[0]}</b></li></ul>
      <p>${grade[1]} You reached the end of your data exploration journey. Keep exploring space and keep asking big questions!</p>
      <button class="cta big" id="ovGo"><img src="Assets/icons/restart.svg" alt=""><span class="lbl">Restart Mission</span></button></div>`;
    g('ovGo').onclick = () => { sfx('launch'); reset(); };
  },
  confirm(text, yes) {
    const o = g('ov2'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov small"><img class="hero sm" src="${IMG}Characters/guide-half.webp" alt=""><h2>Start over?</h2><p>${text}</p><div class="row"><button class="cta ghost" id="ovNo"><span class="lbl">Keep playing</span></button><button class="cta" id="ovYes"><span class="lbl">Yes, restart</span></button></div></div>`;
    g('ovNo').onclick = () => { o.className = 'ov hidden'; }; g('ovYes').onclick = () => { o.className = 'ov hidden'; yes(); };
  }
};


/* ============================================================
   Mission flow – shared logic. Each build supplies VER (story, plans)
   and UI (how things look). Nothing here depends on appearance.
   ============================================================ */
const TOTAL = ACTS.length;
const S = { cur: 0, view: 0, res: [], hintVis: true, prog: true, snd: true, solved: false, attempts: 0, eng: null, review: false, busy: false };
const root = document.documentElement;

/* ---------- sound ---------- */
const SFX = {};
['click', 'drop', 'good', 'bad', 'done', 'launch'].forEach(n => { const a = new Audio(`Assets/audio/${n}.wav`); a.preload = 'auto'; SFX[n] = a; });
function sfx(n) { if (!S.snd || !SFX[n]) return; try { const a = SFX[n].cloneNode(); a.volume = .6; a.play().catch(() => { }); } catch (e) { } }

/* ---------- picture fallback (if a generated picture is missing) ---------- */
addEventListener('error', e => {
  const t = e.target; if (!t || t.tagName !== 'IMG' || t.dataset.fb) return; t.dataset.fb = 1;
  const m = /([a-z]+)(-half)?\.webp/i.exec(t.src); if (!m) return;
  const map = { guide: VER.guideFallback, capsule: 'rocket', probe: 'satellite', radar: 'station', telescope: 'station', fuelcell: 'rocket', nebula: 'neptune', comet: 'moon', asteroid: 'moon', star: 'moon', ufo: 'satellite' };
  t.src = `Assets/images/${map[m[1]] || m[1]}.svg`;
}, true);

/* ---------- api given to the interaction engines ---------- */
const api = {
  sfx,
  touch() { if (S.hintVis) showHint(false); },
  say(msg, type) { say(msg, type || 'warn'); }
};

/* ---------- small helpers ---------- */
const g = id => document.getElementById(id);
const refit2 = () => requestAnimationFrame(() => requestAnimationFrame(() => fit()));
function say(msg, type) { const f = g('fb'); f.className = 'fb show ' + (type || ''); f.innerHTML = `<span>${msg}</span>`; fit(); refit2(); }
function clearSay() { const f = g('fb'); f.className = 'fb'; f.innerHTML = ''; fit(); refit2(); }
function setGo(label, cls) { const b = g('bGo'); b.querySelector('.lbl').textContent = label; b.className = 'cta ' + (cls || ''); }
function showHint(v) { S.hintVis = v; g('strip').classList.toggle('off', !v); g('bHint').classList.toggle('on', v); }
function fade(fn) { const s = g('screen'); s.classList.add('fading'); setTimeout(() => { fn(); s.classList.remove('fading'); }, 260); }

function progress() {
  const done = S.res.filter(Boolean).length, ms = MS_COUNTS.map((c, k) => { const first = MS_COUNTS.slice(0, k).reduce((a, b) => a + b, 0); let d = 0; for (let i = first; i < first + c; i++) if (S.res[i]) d++; return { d, c }; });
  const pts = S.res.reduce((a, r) => a + (r ? r.pts : 0), 0);
  return { done, pct: Math.round(done / TOTAL * 100), ms, pts, score: Math.round(pts / TOTAL * 100), first: S.res.filter(r => r && r.attempts === 0).length };
}
const paint = () => UI.paint(progress());

/* ---------- load an activity ---------- */
function load(i) {
  S.view = i; S.review = false; S.solved = false; S.attempts = 0;
  const act = ACTS[i], plan = VER.plans[i];
  root.classList.remove('win'); g('app').classList.remove('win', 'locked');
  const sc = g('scene'); sc.innerHTML = act.scene || ''; sc.style.display = act.scene ? '' : 'none';
  g('mPre').innerHTML = ''; g('mAns').innerHTML = '';
  UI.setAct(act, plan, i);
  S.eng = buildAct(act, plan, { pre: g('mPre'), ans: g('mAns') }, api);
  setGo(plan.cta || 'Check'); clearSay();
  g('strip').querySelector('p').textContent = plan.hint; showHint(!(typeof ASSESS !== 'undefined' && ASSESS));
  g('screen').scrollTop = 0; paint(); fit(); refit2();
}

function showReview(j) {
  S.view = j; S.review = true; const act = ACTS[j], plan = VER.plans[j], r = S.res[j];
  g('app').classList.remove('win', 'locked'); UI.setAct(act, plan, j);
  g('scene').style.display = 'none'; g('mPre').innerHTML = '';
  g('mAns').innerHTML = `<div class="review"><b>${VER.text.reviewTitle}</b><p>${VER.text.reviewAns} <em>${r.summary || ''}</em></p><p>${r.pts === 1 ? VER.text.first : r.pts ? VER.text.second : VER.text.later}</p></div>`;
  setGo('Next', 'next'); clearSay(); showHint(false); paint();
}
const showView = j => fade(() => S.res[j] ? showReview(j) : load(j));

/* little jolt of the whole cockpit (styled only by builds that define .quake) */
function quake() { const a = g('app'); a.classList.remove('quake'); void a.offsetWidth; a.classList.add('quake'); setTimeout(() => a.classList.remove('quake'), 560); }

/* ---------- check / next ---------- */
function onGo() {
  if (S.busy) return; sfx('click');
  if (S.review) { if (S.view < S.cur) showView(S.view + 1); else advance(); return; }
  if (S.solved) { advance(); return; }
  const r = S.eng.check();
  if (r.s === 'incomplete') { say(r.msg, 'warn'); return; }
  if (typeof ASSESS !== 'undefined' && ASSESS) { /* assessment: one answer per question, saved whether right or wrong, then move on; nothing is marked on screen */
    S.solved = true; const bad = r.s === 'wrong';
    S.res[S.view] = { pts: bad ? 0 : 1, attempts: bad ? 1 : 0, summary: S.eng.summary() };
    g('app').classList.add('locked'); sfx('click'); quake(); window.spaceBoost && window.spaceBoost();
    say(VER.text.saved, 'note'); setGo(S.view === TOTAL - 1 ? VER.text.finish : 'Next', 'next'); showHint(false); paint(); return;
  }
  if (r.s === 'wrong') {
    S.attempts++; sfx('bad'); (r.shake || []).forEach(shake);
    say(`${VER.retry[(S.attempts - 1) % VER.retry.length]} ${r.msg}`, 'warn'); setTimeout(() => r.fix && r.fix(), 750); return;
  }
  const act = ACTS[S.view]; S.solved = true;
  S.res[S.view] = { pts: S.attempts === 0 ? 1 : S.attempts === 1 ? .5 : 0, attempts: S.attempts, summary: S.eng.summary() };
  g('app').classList.add('win'); act.fx && act.fx(g('scene'));
  sfx('good'); window.spaceBoost && window.spaceBoost(); say(`${VER.cheer[S.view % VER.cheer.length]} ${act.win}`, 'good'); setGo(S.view === TOTAL - 1 ? VER.text.finish : 'Next', 'next'); showHint(false); paint();
}

function advance() {
  const i = S.view, last = i === TOTAL - 1; S.cur = i;
  if (last) { sfx('done'); UI.msDone(ACTS[i].ms, true, () => { S.cur = TOTAL; UI.report(progress()); }); return; }
  if (ACTS[i + 1].ms !== ACTS[i].ms) { S.busy = true; sfx('done'); UI.msDone(ACTS[i].ms, false, () => { S.busy = false; S.cur = i + 1; UI.msBrief(ACTS[i + 1].ms, () => fade(() => load(i + 1))); }); return; }
  S.cur = i + 1; fade(() => load(i + 1));
}

function back() { if (S.view > 0 && !S.busy) { sfx('click'); showView(S.view - 1); } }

/* ---------- start / restart ---------- */
function begin() { UI.intro(() => UI.msBrief(0, () => { sfx('launch'); quake(); fade(() => load(0)); })); }
function reset() {
  S.cur = 0; S.view = 0; S.res = []; S.solved = false; S.attempts = 0; S.review = false; S.busy = false; S.eng = null;
  g('ov').className = 'ov hidden'; g('ov').innerHTML = ''; g('ov2').className = 'ov hidden'; g('ov2').innerHTML = ''; g('app').classList.remove('win', 'locked', 'ended');
  g('mPre').innerHTML = ''; g('mAns').innerHTML = ''; g('scene').innerHTML = ''; clearSay(); paint(); begin();
}
function askRestart() { UI.confirm(VER.text.confirm, () => { sfx('launch'); reset(); }); }

/* ---------- auto-fit : nothing in the game ever scrolls ---------- */
(function () { const f = g('fit'), i = document.createElement('div'); i.className = 'fit-in'; i.id = 'fitIn'; while (f.firstChild) i.appendChild(f.firstChild); f.appendChild(i); })();
function fit() {
  const o = g('fit'), i = g('fitIn'), up = typeof FIT_MAX === 'number' ? FIT_MAX : 1; i.style.transform = 'none';
  let w = Math.max(1, i.scrollWidth);
  if (up > 1) {
    let l = 1e9, r = -1e9; const add = (x, y) => { l = Math.min(l, x); r = Math.max(r, y); };
    i.querySelectorAll('*').forEach(e => {
      if (e.matches('.opt,.dl-opt,.sl-item,.card,.slab,.tile,.fcard,.cc,.tbl,.slot,.folder')) { const q = e.getBoundingClientRect(); if (q.width && q.height) add(q.left, q.right); }
      if (e.closest('svg') && e.tagName !== 'svg') return;
      if (e.children.length && e.tagName !== 'svg') return;
      const t = e.tagName;
      if (t === 'svg' || t === 'IMG' || t === 'CANVAS' || t === 'INPUT' || !e.textContent.trim()) { const q = e.getBoundingClientRect(); if (q.width && q.height) add(q.left, q.right); }
      else { const rg = document.createRange(); rg.selectNodeContents(e); const q = rg.getBoundingClientRect(); if (q.width) add(q.left - 18, q.right + 18); }
    });
    w = Math.max(1, r - l, i.scrollWidth > o.clientWidth + 1 ? i.scrollWidth : 0);
  }
  const k = Math.min(up, (o.clientHeight - (up > 1 ? 10 : 0)) / Math.max(1, i.offsetHeight), (o.clientWidth - (up > 1 ? 30 : 0)) / w);
  i.style.transformOrigin = up > 1 ? 'center center' : 'top center';
  i.style.transform = k < .995 ? `scale(${Math.max(.25, k * .98)})` : k > 1.03 ? `scale(${k * .97})` : 'none';
}
function fitOv(o) {
  const c = o.querySelector('.card-ov'); if (!c) return;
  c.style.transform = 'none';
  const k = Math.min(1, (innerHeight - 28) / c.offsetHeight, (innerWidth - 28) / c.offsetWidth);
  c.style.transform = k < .995 ? `scale(${Math.max(.4, k * .98)})` : 'none';
}
const refit = () => requestAnimationFrame(fit);
new MutationObserver(refit).observe(g('fitIn'), { childList: true, subtree: true, attributes: true, attributeFilter: ['class'], characterData: true });
['ov', 'ov2'].forEach(id => new MutationObserver(() => requestAnimationFrame(() => fitOv(g(id)))).observe(g(id), { childList: true }));
addEventListener('resize', () => { refit(); fitOv(g('ov')); fitOv(g('ov2')); });
addEventListener('load', refit);
g('screen').addEventListener('transitionend', refit); g('fb').addEventListener('transitionend', refit);
setInterval(fit, 700);
/* the action button only opens once an answer is chosen */
function updGo() { const b = g('bGo'); let on = true; if (typeof ASSESS !== 'undefined' && ASSESS && S.eng && !S.solved && !S.review && !g('app').classList.contains('ended')) { try { on = S.eng.check().s !== 'incomplete'; } catch (e) { } } if (b.disabled === on) { b.disabled = !on; b.classList.toggle('dim', !on); b.setAttribute('aria-disabled', !on); } }
setInterval(updGo, 120); document.addEventListener('pointerup', () => setTimeout(updGo, 30)); document.addEventListener('click', () => setTimeout(updGo, 30));

/* ---------- wire up ---------- */
g('bGo').onclick = onGo; g('bBack').onclick = back; g('bRst').onclick = askRestart;
g('bHint').onclick = () => { sfx('click'); showHint(!S.hintVis); };
if (g('bProg')) g('bProg').onclick = () => { sfx('click'); S.prog = !S.prog; g('trail').classList.toggle('off', !S.prog); if (g('pbar')) g('pbar').classList.toggle('off', !S.prog); g('bProg').classList.toggle('on', S.prog); };
g('bSnd').onclick = () => { S.snd = !S.snd; g('bSnd').classList.toggle('on', S.snd); g('bSnd').querySelector('img').src = `Assets/icons/${S.snd ? 'sound' : 'mute'}.svg`; sfx('click'); };
UI.init && UI.init();
paint(); begin();


/* ============================================================
   Minimal space background (Three.js): pure black with a sparse,
   dim star field drifting slowly past. Falls back to plain black
   if WebGL or Three.js is not available.
   ============================================================ */
(function () {
  /* ---- realistic cockpit photo: place the question/activity display exactly over the photo's screen opening ---- */
  const CK = { IW: 1664, IH: 936, SX: 272, SY: 206, SW: 1116, SH: 456 };
  function layoutCockpit() {
    const vw = innerWidth, vh = innerHeight, bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 62;
    const on = vw / vh >= 1.25 && vw >= 900 && vh >= 500; document.body.classList.toggle('cockpit', on);
    if (on) {
      const { IW, IH, SX, SY, SW, SH } = CK, CY = 75, CH = 812, Z = document.body.classList.contains('zoomed');
      const s = Z ? Math.min((vw - 10) / SW, (vh - 2 * bar - 10) / SH) : Math.min(Math.max(vw / IW, vh / CH), vw / 1240), W = IW * s, H = IH * s;
      const ix = Z ? vw / 2 - (SX + SW / 2) * s : (vw - W) / 2, iy = Z ? vh / 2 - (SY + SH / 2) * s : (vh - CH * s) / 2 - CY * s;
      const st = document.documentElement.style; st.setProperty('--ix', ix + 'px'); st.setProperty('--iy', iy + 'px'); st.setProperty('--iw', W + 'px'); st.setProperty('--ih', H + 'px');
      st.setProperty('--sx', ix + SX * s + 'px'); st.setProperty('--sy', iy + SY * s + 'px'); st.setProperty('--sw', SW * s + 'px'); st.setProperty('--sh', SH * s + 'px');
    }
    window.spaceResize && window.spaceResize(); requestAnimationFrame(() => typeof fit === 'function' && fit());
  }
  document.body.classList.add('zoomed'); addEventListener('resize', layoutCockpit); window.layoutCockpit = layoutCockpit; layoutCockpit();
  const zb = document.getElementById('bZoom'); if (zb) { zb.classList.add('on'); zb.setAttribute('aria-pressed', 'true'); } if (zb) zb.onclick = () => { const z = document.body.classList.toggle('zoomed'); zb.classList.toggle('on', z); zb.setAttribute('aria-pressed', z); layoutCockpit(); if (typeof sfx === 'function') sfx('click'); };
  const cv = document.getElementById('space'); if (!cv || typeof THREE === 'undefined') return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'low-power' }); } catch (e) { return; }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); R.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, .1, 500);
  const dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const N = 650, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const spawn = (i, z) => { const a = Math.random() * 6.2832, d = 4 + Math.random() * 70; pos[i * 3] = Math.cos(a) * d * 1.4; pos[i * 3 + 1] = Math.sin(a) * d * .8; pos[i * 3 + 2] = z; };
  for (let i = 0; i < N; i++) { spawn(i, -Math.random() * 320); const b = .25 + Math.random() * .5; col.set([b * .85, b * .92, b], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.7, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));

  let boost = 0, last = performance.now();
  window.spaceBoost = () => { boost = 1; };
  const size = () => { const w = cv.offsetWidth || innerWidth, h = cv.offsetHeight || innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  addEventListener('resize', size); window.spaceResize = size; size();
  function frame(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!still) {
      boost = Math.max(0, boost - dt * .8); const v = (4 + boost * 40) * dt;
      for (let i = 0; i < N; i++) { let z = pos[i * 3 + 2] + v; if (z > 6) { spawn(i, -320); z = -320 - Math.random() * 10; } pos[i * 3 + 2] = z; }
      geo.attributes.position.needsUpdate = true;
    }
    R.render(scene, cam);
    if (!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !still) { last = performance.now(); requestAnimationFrame(frame); } });
})();
