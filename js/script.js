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
  pre:{ kind:"ref", img:"planets/star.webp", cap:"The Sun and its planets" } },
{ ms:0, q:"What force keeps planets in orbit around the Sun?", best:"a", scene:"",
  items:[["a","Gravity"],["b","Magnetism"],["c","Inertia"]],
  win:"The Sun's gravity keeps pulling planets inward, so they curve around it instead of flying off.",
  pre:{ kind:"ref", img:"planets/star.webp", cap:"The Sun" } },
{ ms:0, q:"Why do planets closer to the Sun orbit faster than those farther away?", best:"b", scene:"",
  items:[["a","They are smaller"],["b","Sun's gravity is stronger"],["c","They spin faster"]],
  win:"Closer in, the Sun's gravity is stronger, so planets must move faster to stay in orbit.",
  pre:{ kind:"ref", img:"planets/jupiter.webp", cap:"A planet in the solar system" } },
{ ms:0, q:"If Earth's orbit changed and it moved farther from the Sun, what might happen?", best:"a", scene:"",
  items:[["a","Earth's temperature would drop"],["b","Earth's atmosphere would thicken"],["c","Earth would speed up around the orbit"]],
  win:"Farther from the Sun means less sunlight and heat, so Earth would get colder.",
  pre:{ kind:"ref", img:"planets/star.webp", cap:"Sunlight reaching Earth" } },

/* ===== ms1 · Moon Crater Field ===== */
{ ms:1, q:"What caused the craters on the Moon's surface?", best:"c", scene:"",
  items:[["a","Ocean waves hitting the Moon"],["b","Earthquakes on the Moon"],["c","Impact from asteroids and meteors"]],
  win:"Asteroids and meteors crashed into the Moon. With no air to slow them, every hit left a crater.",
  pre:{ kind:"ref", img:"planets/moon.webp", cap:"The Moon" } },
{ ms:1, q:"Which material would best represent the texture and shape of lunar craters?", best:"b", scene:"",
  items:[["a","Cotton"],["b","Clay"],["c","Paper"]],
  win:"Clay keeps its dent and raised rim, just like soil on the Moon.",
  pre:{ kind:"ref", img:"planets/moon.webp", cap:"A lunar surface" } },
{ ms:1, q:"Why are some lunar craters bigger than others?", best:"a", scene:"",
  items:[["a","Bigger craters are made by faster or larger objects."],["b","Bigger craters form where the Moon's surface is softer."],["c","Bigger craters grow larger over time."]],
  win:"A faster or larger object carries more energy, so it digs a wider crater.",
  pre:{ kind:"ref", img:"planets/moon.webp", cap:"Craters of different sizes" } },

/* ===== ms2 · Satellite Yard ===== */
{ ms:2, q:"Which component in the satellite subsystem provides power?", best:"b", scene:"",
  items:[["a","Antennas"],["b","Solar panels"],["c","Thrusters"]],
  win:"Solar panels turn sunlight into the electricity that runs the satellite.",
  pre:{ kind:"ref", img:"planets/ufo.webp", cap:"A satellite" } },
{ ms:2, q:"Which component helps a satellite communicate?", best:"c", scene:"",
  items:[["a","Solar panels"],["b","Payload"],["c","Antennas"]],
  win:"Antennas send and receive radio signals, so the satellite can talk to Earth.",
  pre:{ kind:"ref", img:"planets/ufo.webp", cap:"A satellite in orbit" } },
{ ms:2, q:"A satellite suddenly drifts off its planned orbit. Which subsystem likely failed?", best:"b", scene:"",
  items:[["a","Communication System"],["b","Propulsion System"],["c","Power System"]],
  win:"Propulsion keeps a satellite on its path. If it fails, the satellite drifts.",
  pre:{ kind:"ref", img:"planets/ufo.webp", cap:"A satellite off its path" } },

/* ===== ms3 · Rocket Launch Pad ===== */
{ ms:3, q:"What force helps rockets lift off from the ground?", best:"c", scene:"",
  items:[["a","Friction"],["b","Gravity"],["c","Thrust"]],
  win:"Thrust from the engines pushes the rocket up, stronger than its weight pulling down.",
  pre:{ kind:"ref", img:"craft/rocket.webp", cap:"A rocket on the launch pad" } },
{ ms:3, q:"Which material is best for rocket heat shields?", best:"a", scene:"",
  items:[["a","Ceramic tiles"],["b","Plastic sheets"],["c","Glass panels"]],
  win:"Ceramic tiles resist extreme heat, so they protect the rocket when it re-enters the air.",
  pre:{ kind:"ref", img:"craft/rocket.webp", cap:"A rocket returning to Earth" } },
{ ms:3, q:"Evaluate why solid and liquid fuels are both used in modern rockets.", best:"b", scene:"",
  items:[["a","Solid fuel is more powerful"],["b","Liquid fuel allows control"],["c","Both are equally efficient"]],
  win:"Solid fuel gives a big simple push, and liquid fuel can be throttled and stopped, which gives control.",
  pre:{ kind:"ref", img:"craft/rocket.webp", cap:"A modern rocket" } },

/* ===== ms4 · Mars Mission Deck ===== */
{ ms:4, q:"What is the role of an astronaut in a rocket mission?", best:"a", scene:"",
  items:[["a","Control spacecraft operations"],["b","Build the rocket in space"],["c","Reduce spacecraft weight"]],
  win:"Astronauts operate and control the spacecraft during the mission.",
  pre:{ kind:"ref", img:"Characters/guide-half.webp", cap:"An astronaut" } },
{ ms:4, q:"If you could improve a rocket's design for Mars exploration, what factor should you prioritise?", best:"a", scene:"",
  items:[["a","Fuel efficiency"],["b","Stronger heat shielding"],["c","More astronaut seating"],["d","Lightweight materials"]],
  win:"Mars is very far away. Efficient fuel use lets the rocket carry what it needs and still get there.",
  pre:{ kind:"ref", img:"planets/mars.webp", cap:"Mars" } }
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


/* ================= static reference picture (no simulation, nothing to give the answer away) ================= */
PRE.ref = (p, m, api) => {
  m.innerHTML = `<figure class="refimg"><img src="Assets/images/${p.img}" alt="${esc(p.cap)}"><figcaption>${esc(p.cap)}</figcaption></figure>`;
  return { done: () => true, msg: () => '' };
};


/* ================= COCKPIT ANSWER CONTROLS : you answer by operating the console ================= */
const pick = (act, sel) => (act.items.find(i => i[0] === sel) || [])[1];
const verdict = (act, sel, reset, node) => { if (sel === act.best) return { s: 'ok' }; return { s: 'wrong', msg: '', shake: [node], fix: reset }; };

/* flip a lever up: one lever at a time, the others drop back */
ANS.lever = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="lv-bank"></div>`;
  const bank = $('.lv-bank', m);
  const set = id => { sel = id; $$('.lv', bank).forEach(l => l.classList.toggle('up', l.dataset.id === id)); api.touch(); api.sfx('click'); };
  act.items.forEach(it => {
    const l = mk('div', 'lv', `<span class="lv-lamp"></span><div class="lv-slot"><i class="lv-knob"></i></div><b>${esc(it[1])}</b>`); l.dataset.id = it[0]; l.setAttribute('role', 'button'); l.tabIndex = 0;
    let y0 = null; l.style.touchAction = 'none';
    l.addEventListener('pointerdown', e => { y0 = e.clientY; });
    l.addEventListener('pointermove', e => { if (y0 != null && y0 - e.clientY > 12) { y0 = null; set(it[0]); } });
    l.addEventListener('pointerup', () => { y0 = null; });
    l.onclick = () => set(it[0]); l.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); set(it[0]); } };
    bank.appendChild(l);
  });
  return {
    check() { if (!sel) return { s: 'incomplete', msg: 'Flip one lever first.' }; return verdict(act, sel, () => { sel = null; $$('.lv', bank).forEach(x => x.classList.remove('up')); }, $('.lv.up', bank)); },
    summary: () => pick(act, sel)
  };
};

/* press a backlit key: it latches and its lamp turns on */
ANS.keys = (act, cfg, m, api) => {
  let sel = null;
  m.innerHTML = `<div class="kk-bank n${act.items.length}"></div>`;
  const bank = $('.kk-bank', m);
  act.items.forEach((it, i) => {
    const k = mk('button', 'kk', `<i class="kk-led"></i><small>${String.fromCharCode(65 + i)}</small><span>${esc(it[1])}</span>`); k.dataset.id = it[0];
    k.onclick = () => { sel = it[0]; $$('.kk', bank).forEach(x => x.classList.toggle('on', x === k)); api.touch(); api.sfx('click'); };
    bank.appendChild(k);
  });
  return {
    check() { if (!sel) return { s: 'incomplete', msg: 'Press one key first.' }; return verdict(act, sel, () => { sel = null; $$('.kk', bank).forEach(x => x.classList.remove('on')); }, $('.kk.on', bank)); },
    summary: () => pick(act, sel)
  };
};

/* radar scope: slide the crosshair over a contact and lock on */
ANS.reticle = (act, cfg, m, api) => {
  let sel = null;
  const POS = [[25, 30], [74, 38], [38, 76], [76, 76]];
  m.innerHTML = `<div class="rt"><i class="rt-sweep"></i><i class="rt-h"></i><i class="rt-v"></i><div class="rt-hud">NO LOCK</div></div>`;
  const rt = $('.rt', m), hh = $('.rt-h', m), vv = $('.rt-v', m), hud = $('.rt-hud', m);
  rt.addEventListener('pointermove', e => { const r = rt.getBoundingClientRect(); hh.style.top = (e.clientY - r.top) + 'px'; vv.style.left = (e.clientX - r.left) + 'px'; });
  act.items.forEach((it, i) => {
    const t = mk('button', 'rt-t', `<i></i><span>${esc(it[1])}</span>`); t.dataset.id = it[0]; t.style.left = POS[i % 4][0] + '%'; t.style.top = POS[i % 4][1] + '%';
    t.onclick = () => { sel = it[0]; $$('.rt-t', rt).forEach(x => x.classList.toggle('on', x === t)); hud.textContent = 'LOCKED'; hud.classList.add('lock'); api.touch(); api.sfx('click'); };
    rt.appendChild(t);
  });
  return {
    check() { if (!sel) return { s: 'incomplete', msg: 'Lock onto one contact first.' }; return verdict(act, sel, () => { sel = null; $$('.rt-t', rt).forEach(x => x.classList.remove('on')); hud.textContent = 'NO LOCK'; hud.classList.remove('lock'); }, $('.rt-t.on', rt)); },
    summary: () => pick(act, sel)
  };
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
    { mode: 'dial', cfg: { skin: 'compass' }, cta: 'Report!', task: 'Study the picture, then turn the dial to your answer.', hint: 'Think about the path a planet follows around the Sun.' },
    { mode: 'lever', cfg: {}, cta: 'Lock It In!', task: 'Look at the picture, then flip the lever for your answer.', hint: 'Think about what holds a planet close to the Sun.' },
    { mode: 'reticle', cfg: {}, cta: 'Fire!', task: 'Look at the picture, then lock the crosshair onto your answer.', hint: 'Think about how the Sun treats near and far planets.' },
    { mode: 'keys', cfg: {}, cta: 'Predict!', task: 'Look at the picture, then press the key for what would happen.', hint: 'Think about how much sunlight reaches a planet that is farther away.' },
    { mode: 'reticle', cfg: {}, cta: 'Fire!', task: 'Look at the Moon, then lock onto what made its craters.', hint: 'Think about what could hit a world with no air.' },
    { mode: 'lever', cfg: {}, cta: 'Choose!', task: 'Look at the picture, then flip the lever for the best model.', hint: 'Which material would keep the shape of a dent?' },
    { mode: 'dial', cfg: { skin: 'compass' }, cta: 'Report!', task: 'Look at the craters, then turn the dial to your answer.', hint: 'Think about what makes a crater wider.' },
    { mode: 'keys', cfg: {}, cta: 'Connect!', task: 'Look at the satellite, then press your answer key.', hint: 'Think about what keeps a satellite running in the dark of space.' },
    { mode: 'reticle', cfg: {}, cta: 'Send!', task: 'Look at the satellite, then lock onto your answer.', hint: 'Think about how a satellite sends and receives messages.' },
    { mode: 'lever', cfg: {}, cta: 'Report!', task: 'Look at the picture, then flip the lever for your answer.', hint: 'Think about what steers a satellite along its path.' },
    { mode: 'keys', cfg: {}, cta: 'Lift Off!', task: 'Look at the rocket, then press your answer key.', hint: 'Think about the push that beats the weight of the rocket.' },
    { mode: 'dock', cfg: { slots: ['Your answer'], skin: 'launchpad' }, cta: 'Install!', task: 'Look at the rocket, then load your answer onto the capsule.', hint: 'Think about what faces extreme heat when a rocket comes back.' },
    { mode: 'keys', cfg: {}, cta: 'Evaluate!', task: 'Look at the rocket, then press your answer key.', hint: 'Think about which fuel gives you more say over the engine.' },
    { mode: 'lever', cfg: {}, cta: 'Assign!', task: 'Look at the picture, then flip the lever for your answer.', hint: 'Think about who is on board while the mission is running.' },
    { mode: 'keys', cfg: {}, cta: 'Launch Design!', task: 'Look at Mars, then press the key for the factor to prioritise.', hint: 'Mars is a very long trip. What should the rocket do best?' }
  ]
};
/* mode 'dupe-dock' is just a dock whose pre-task (dupe) is defined by the content */
VER.plans.forEach(p => { if (p.mode === 'dupe-dock') p.mode = 'dock'; });

let tween = null, typer = null;
const setTx = t => { const r = document.querySelector('.ribbon'); if (r) r.dataset.tx = t; };
const COPY = ['Copy that, Captain.', 'Answer logged. Stand by.', 'Roger. Course locked in.', 'Transmission received.', 'Logged. On to the next stop.'];
window.cometSays = () => setTx('\u25CF  CAPTAIN COMET  \u00B7  ' + COPY[(S.view || 0) % COPY.length].toUpperCase());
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
    const worlds = p.ms.filter(m => m.d === m.c).length;
    document.documentElement.style.setProperty('--pw', worlds);
    $$('#cells i').forEach((s, k) => s.classList.toggle('on', k < worlds));
    $$('#shipFx .fx').forEach(e => { const on = +e.dataset.w <= worlds; if (on && !e.classList.contains('on')) { e.classList.add('flash'); setTimeout(() => e.classList.remove('flash'), 1600); } e.classList.toggle('on', on); });
    g('pbFill').style.width = p.pct + '%'; g('pbShip').style.left = p.pct + '%'; g('pbTxt').textContent = p.pct + '%'; g('mStars').textContent = p.pts % 1 ? p.pts.toFixed(1) : p.pts;
    g('mTxt').textContent = `${p.done} of ${TOTAL} stops · ${p.ms.filter(m => m.d === m.c).length} of 5 worlds`;
    g('bBack').style.visibility = S.view > 0 ? 'visible' : 'hidden';
  },
  setAct(act, plan, i) {
    const m = B_MS[act.ms], idx = i - MS_COUNTS.slice(0, act.ms).reduce((a, b) => a + b, 0);
    setTx('\u25CF  INCOMING TRANSMISSION  \u00B7  SECURE LINK'); typeQ(act.q); g('task').textContent = plan.task; g('rPlanet').src = `${IMG}planets/${m.planet}.webp`;
    g('screen').dataset.skin = plan.cfg && plan.cfg.skin || '';
  },
  intro(go) {
    const o = g('ov'); o.className = 'ov';
    o.innerHTML = `<div class="card-ov title"><div class="sparkle"></div><img class="hero" src="${IMG}Characters/guide-half.webp" alt=""><h1>Captain Comet's<br>Galaxy Tour</h1><p class="lead">Welcome back, Space Explorers!</p><p>Suit up and fly with Captain Comet! You have learnt about orbits, the Moon, satellites and rockets. Now zoom through <b>5 worlds</b> and finish <b>${TOTAL} stops</b> to show what you know.</p><p>Look at each picture, think it through and choose your answer. Every answer is saved as you go.</p><button class="cta big" id="ovGo"><span class="lbl">Let's Go!</span><img src="Assets/icons/next.svg" alt=""></button></div>`;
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
    g('app').classList.add('locked'); sfx('click'); quake(); window.spaceBoost && window.spaceBoost(); window.warp && window.warp(); window.cometSays && window.cometSays();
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
  window.warp = () => { boost = 3.2; const a = document.getElementById('app'); a.classList.remove('warp'); void a.offsetWidth; a.classList.add('warp'); setTimeout(() => a.classList.remove('warp'), 1500); const sh = document.getElementById('pbShip'); if (sh) { sh.classList.remove('jump'); void sh.offsetWidth; sh.classList.add('jump'); } };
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


/* ================= BEHAVIOUR BADGES : earned by how you play, never by being right ================= */
const BADGES = [
  { id: 'quick', name: 'Quick Draw', icon: '\u26A1', need: 3, desc: 'Answer 3 questions in under 10 seconds each' },
  { id: 'steady', name: 'Steady Hand', icon: '\uD83C\uDFAF', need: 2, desc: 'Change your mind before submitting, twice' },
  { id: 'think', name: 'Deep Thinker', icon: '\uD83E\uDDE0', need: 3, desc: 'Take your time (20 seconds or more) on 3 questions' },
  { id: 'explorer', name: 'Explorer', icon: '\uD83E\uDDED', need: 2, desc: 'Open both the hint and the galaxy map' }
];
const BD = { have: {}, n: {}, t0: 0, picks: [], hint: false, map: false };
BD.init = () => { BD.have = {}; BD.n = {}; BD.hint = false; BD.map = false; BD.reset(); };
BD.reset = () => { BD.t0 = performance.now(); BD.picks = []; };
BD.toast = b => {
  let t = document.getElementById('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.innerHTML = `<i>${b.icon}</i><div><small>BADGE EARNED</small><b>${b.name}</b></div>`; t.className = 'show';
  try { sfx('done'); } catch (e) { } clearTimeout(BD.tt); BD.tt = setTimeout(() => { t.className = ''; }, 3200);
};
BD.bump = id => {
  const b = BADGES.find(x => x.id === id); if (!b || BD.have[id]) return;
  BD.n[id] = (BD.n[id] || 0) + 1; if (BD.n[id] >= b.need) { BD.have[id] = true; BD.toast(b); }
  BD.chips();
};
BD.chips = () => { const c = document.getElementById('bdChips'); if (c) c.innerHTML = BADGES.map(b => `<i class="${BD.have[b.id] ? 'on' : ''}" title="${b.name}: ${b.desc}">${b.icon}</i>`).join(''); };
BD.explorer = () => { if (BD.hint && BD.map) { BD.n.explorer = 1; BD.bump('explorer'); } };

/* hook: question loaded -> start the clock */
const load0 = load; load = function (i) { load0(i); BD.reset(); };
const reset0 = reset; reset = function () { BD.init(); reset0(); };

/* hook: choices made inside the answer panel (a second, different pick = changed mind) */
document.addEventListener('click', e => {
  const el = e.target.closest && e.target.closest('#mAns .opt,#mAns .dl-opt,#mAns .sl-item,#mAns .lv,#mAns .kk,#mAns .rt-t,#mAns .card');
  if (!el || S.solved || S.review) return;
  const key = el.dataset.id || el.textContent;
  if (BD.picks.length && BD.picks[BD.picks.length - 1] !== key) BD.mind = true;
  BD.picks.push(key);
}, true);

/* hook: submit */
document.addEventListener('click', e => {
  if (!e.target.closest('#bGo')) return;
  const was = S.solved, view = S.view, dt = (performance.now() - BD.t0) / 1000, mind = !!BD.mind;
  setTimeout(() => {
    if (was || !S.solved || S.review) return;
    if (dt < 10) BD.bump('quick'); else if (dt >= 20) BD.bump('think');
    if (mind) BD.bump('steady');
    BD.mind = false;
  }, 0);
}, true);
document.addEventListener('click', e => {
  if (e.target.closest('#bHint')) setTimeout(() => { if (S.hintVis) { BD.hint = true; BD.explorer(); } }, 0);
  const mm = e.target.closest('#trail,.minimap'); if (mm) setTimeout(() => { if (mm.classList.contains('big')) { BD.map = true; BD.explorer(); } }, 0);
}, true);

/* report: badge shelf */
const report0 = UI.report;
UI.report = function (p) {
  report0.call(UI, p);
  const earned = BADGES.filter(b => BD.have[b.id]).length;
  const html = `<div class="shelf"><h3>Play-style badges \u00B7 ${earned} of ${BADGES.length}</h3><div class="bds">${BADGES.map(b => {
    const got = BD.have[b.id], n = Math.min(BD.n[b.id] || 0, b.need);
    return `<figure class="${got ? 'got' : ''}"><i>${b.icon}</i><b>${b.name}</b><small>${got ? 'Earned!' : b.desc}</small>${got ? '' : `<em>${n}/${b.need}</em>`}</figure>`;
  }).join('')}</div></div>`;
  const f = document.querySelector('#ov .facts'); if (f) f.insertAdjacentHTML('beforebegin', html);
};
BD.init(); BD.chips();
