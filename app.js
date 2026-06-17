'use strict';

// ── LAYERS ────────────────────────────────────────────────────────────────────
const LAYERS = [
  { id:'s', label:'Study',  color:'#4ade80' },
  { id:'r', label:'Revise', color:'#22d3ee' },
  { id:'t', label:'Test',   color:'#f472b6' },
];

// ── SUBJECTS + CLASS X NCERT DATA ─────────────────────────────────────────────
const SUBJECTS = [
  // ── MATH ──────────────────────────────────────────────────────────────────
  {
    id:'math', label:'Math', emoji:'📐', accent:'#10b981', cls:'mt',
    chapters:[
      { name:'Ch 1: Real Numbers', topics:['1.1 Introduction','1.2 The Fundamental Theorem of Arithmetic','1.3 Revisiting Irrational Numbers','1.4 Summary'] },
      { name:'Ch 2: Polynomials', topics:['2.1 Introduction','2.2 Geometrical Meaning of the Zeroes of a Polynomial','2.3 Relationship between Zeroes and Coefficients of a Polynomial','2.4 Summary'] },
      { name:'Ch 3: Pair of Linear Equations in Two Variables', topics:['3.1 Introduction','3.2 Graphical Method of Solution','3.3 Algebraic Methods of Solving','3.3.1 Substitution Method','3.3.2 Elimination Method','3.4 Summary'] },
      { name:'Ch 4: Quadratic Equations', topics:['4.1 Introduction','4.2 Quadratic Equations','4.3 Solution by Factorisation','4.4 Nature of Roots','4.5 Summary'] },
      { name:'Ch 5: Arithmetic Progressions', topics:['5.1 Introduction','5.2 Arithmetic Progressions','5.3 nth Term of an AP','5.4 Sum of First n Terms of an AP','5.5 Summary'] },
      { name:'Ch 6: Triangles', topics:['6.1 Introduction','6.2 Similar Figures','6.3 Similarity of Triangles','6.4 Criteria for Similarity of Triangles','6.5 Summary'] },
      { name:'Ch 7: Coordinate Geometry', topics:['7.1 Introduction','7.2 Distance Formula','7.3 Section Formula','7.4 Summary'] },
      { name:'Ch 8: Introduction to Trigonometry', topics:['8.1 Introduction','8.2 Trigonometric Ratios','8.3 Trigonometric Ratios of Some Specific Angles','8.4 Trigonometric Identities','8.5 Summary'] },
      { name:'Ch 9: Some Applications of Trigonometry', topics:['9.1 Heights and Distances','9.2 Summary'] },
      { name:'Ch 10: Circles', topics:['10.1 Introduction','10.2 Tangent to a Circle','10.3 Number of Tangents from a Point on a Circle','10.4 Summary'] },
      { name:'Ch 11: Areas Related to Circles', topics:['11.1 Areas of Sector and Segment of a Circle','11.2 Summary'] },
      { name:'Ch 12: Surface Areas and Volumes', topics:['12.1 Introduction','12.2 Surface Area of a Combination of Solids','12.3 Volume of a Combination of Solids','12.4 Summary'] },
      { name:'Ch 13: Statistics', topics:['13.1 Introduction','13.2 Mean of Grouped Data','13.3 Mode of Grouped Data','13.4 Median of Grouped Data','13.5 Summary'] },
      { name:'Ch 14: Probability', topics:['14.1 Probability — A Theoretical Approach','14.2 Summary'] },
      { name:'Appendix A1: Proofs in Mathematics', topics:['A1.1 Introduction','A1.2 Mathematical Statements Revisited','A1.3 Deductive Reasoning','A1.4 Conjectures, Theorems, Proofs and Mathematical Reasoning','A1.5 Negation of a Statement','A1.6 Converse of a Statement','A1.7 Proof by Contradiction','A1.8 Summary'] },
      { name:'Appendix A2: Mathematical Modelling', topics:['A2.1 Introduction','A2.2 Stages in Mathematical Modelling','A2.3 Some Illustrations','A2.4 Why is Mathematical Modelling Important?','A2.5 Summary'] },
    ],
  },

  // ── SCIENCE ───────────────────────────────────────────────────────────────
  {
    id:'science', label:'Science', emoji:'🔬', accent:'#06b6d4', cls:'sc',
    chapters:[
      { name:'Ch 1: Chemical Reactions and Equations', topics:[
        '1.1.1 Writing a Chemical Equation',
        '1.1.2 Balanced Chemical Equations',
        '1.2.1 Combination Reaction',
        '1.2.2 Decomposition Reaction',
        '1.2.3 Displacement Reaction',
        '1.2.4 Double Displacement Reaction',
        '1.2.5 Oxidation and Reduction',
        '1.3.1 Corrosion',
        '1.3.2 Rancidity',
      ]},
      { name:'Ch 2: Acids, Bases and Salts', topics:[
        '2.1.1 Acids and Bases in the Laboratory',
        '2.2 What do all Acids and Bases have in Common?',
        '2.4.1 Family of Salts',
        '2.4.2 pH of Salts',
        '2.4.3 Chemicals from Common Salt',
      ]},
      { name:'Ch 3: Metals and Non-metals', topics:[
        '3.1.1 Physical Properties: Metals',
        '3.1.2 Physical Properties: Non-metals',
        '3.2.4 How do Metals react with Solutions of other Metal Salts?',
        '3.2.5 The Reactivity Series',
        '3.3.1 Properties of Ionic Compounds',
        '3.4.2 Enrichment of Ores',
        '3.4.3 Extracting Metals Low in the Activity Series',
        '3.4.5 Extracting Metals towards the Top of the Activity Series',
      ]},
      { name:'Ch 4: Carbon and its Compounds', topics:[
        '4.1 Bonding in Carbon — The Covalent Bond',
        '4.2.1 Saturated and Unsaturated Carbon Compounds',
        '4.2.2 Chains, Branches and Rings',
        '4.2.3 Will you be my Friend?',
        '4.2.4 Homologous Series',
        '4.2.5 Nomenclature of Carbon Compounds',
        '4.3.3 Addition Reaction',
        '4.3.4 Substitution Reaction',
        '4.4.1 Properties of Ethanol',
        '4.4.2 Properties of Ethanoic Acid',
      ]},
      { name:'Ch 5: Life Processes', topics:['Overview'] },
      { name:'Ch 6: Control and Coordination', topics:['6.1 Animals – Nervous System'] },
      { name:'Ch 7: How do Organisms Reproduce?', topics:[
        '7.1 Do Organisms Create Exact Copies of Themselves?',
        '7.2.2 Fragmentation',
        '7.2.3 Regeneration',
        '7.2.4 Budding',
        '7.3.3 Reproduction in Human Beings',
      ]},
      { name:'Ch 8: Heredity', topics:['Overview'] },
      { name:'Ch 9: Light – Reflection and Refraction', topics:[
        '9.2.3 Sign Convention for Reflection by Spherical Mirrors',
        '9.2.4 Mirror Formula and Magnification',
        '9.3.3 Refraction by Spherical Lenses',
      ]},
      { name:'Ch 10: The Human Eye and the Colourful World', topics:[
        '10.1 The Human Eye',
        '10.3 Refraction of Light through a Prism',
      ]},
      { name:'Ch 11: Electricity', topics:[
        '11.1 Electric Current and Circuit',
        '11.2 Electric Potential and Potential Difference',
        '11.3 Circuit Diagram',
        '11.4 Ohm\'s Law',
        '11.5 Factors on which the Resistance of a Conductor Depends',
        '11.6.1 Resistors in Series',
        '11.6.2 Resistors in Parallel',
        '11.7 Heating Effect of Electric Current',
      ]},
      { name:'Ch 12: Magnetic Effects of Electric Current', topics:[
        '12.1 Magnetic Field and Field Lines',
        '12.2.2 Right-Hand Thumb Rule',
      ]},
      { name:'Ch 13: Our Environment', topics:[
        '13.1.1 Food Chains and Webs',
        '13.2.1 Ozone Layer and How it is Getting Depleted',
        '13.2.2 Managing the Garbage we Produce',
      ]},
    ],
  },

  // ── SOCIAL ────────────────────────────────────────────────────────────────
  {
    id:'social', label:'Social', emoji:'🌍', accent:'#a3e635', cls:'so',
    chapters:[
      // Contemporary India II (Geography)
      { sec:'🗺️ Contemporary India II', name:'Ch 1: Resources and Development', topics:['Development of Resources','Land Utilisation'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 2: Forest and Wildlife Resources', topics:['Flora and Fauna in India','Conservation of Forest and Wildlife in India','Project Tiger','Types and Distribution of Forest and Wildlife Resources','Community and Conservation'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 3: Water Resources', topics:['Water Scarcity and the Need for Water Conservation and Management','Multi-Purpose River Projects and Integrated Water Resources Management','Rainwater Harvesting'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 4: Agriculture', topics:['Types of Farming','Cropping Pattern','Food Crops other than Grains','Non-Food Crops'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 5: Minerals and Energy Resources', topics:['Mode of Occurrence of Minerals','Non-Ferrous Minerals','Hazards of Mining','Conservation of Minerals','Energy Resources'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 6: Manufacturing Industries', topics:['Importance of Manufacturing','Classification of Industries','Agro-based Industries','Textile Industry','Mineral-based Industries'] },
      { sec:'🗺️ Contemporary India II', name:'Ch 7: Lifelines of National Economy', topics:['Overview'] },
      // Understanding Economic Development (Economics)
      { sec:'💰 Economic Development', name:'Ch 1: Development', topics:['Average Income','Income and Other Criteria'] },
      { sec:'💰 Economic Development', name:'Ch 2: Sectors of the Indian Economy', topics:['Sectors of Economic Activities','Primary, Secondary and Tertiary Sectors in India'] },
      { sec:'💰 Economic Development', name:'Ch 3: Money and Credit', topics:['Overview'] },
      { sec:'💰 Economic Development', name:'Ch 4: Globalisation and the Indian Economy', topics:['Spreading of Production by an MNC','Technology','Liberalisation of foreign trade and foreign investment policy'] },
      { sec:'💰 Economic Development', name:'Ch 5: Consumer Rights', topics:['Overview'] },
      // India and the Contemporary World II (History)
      { sec:'📜 Contemporary World II', name:'Ch I: The Rise of Nationalism in Europe', topics:['Overview'] },
      { sec:'📜 Contemporary World II', name:'Ch II: Nationalism in India', topics:['The First World War, Khilafat and Non-Cooperation'] },
      { sec:'📜 Contemporary World II', name:'Ch III: The Making of a Global World', topics:['The Pre-modern World'] },
      { sec:'📜 Contemporary World II', name:'Ch IV: The Age of Industrialisation', topics:['Overview'] },
      { sec:'📜 Contemporary World II', name:'Ch V: Print Culture and the Modern World', topics:['Overview'] },
      // Democratic Politics II (PolSci)
      { sec:'🏛️ Democratic Politics II', name:'Ch 1: Power-sharing', topics:['Overview'] },
      { sec:'🏛️ Democratic Politics II', name:'Ch 2: Federalism', topics:['Overview'] },
      { sec:'🏛️ Democratic Politics II', name:'Ch 3: Gender, Religion and Caste', topics:['Overview'] },
      { sec:'🏛️ Democratic Politics II', name:'Ch 4: Political Parties', topics:['Why do we need political parties?','Challenges to political parties'] },
      { sec:'🏛️ Democratic Politics II', name:'Ch 5: Outcomes of Democracy', topics:["How do we assess democracy's outcomes?",'Accountable, responsive and legitimate government','Reduction of inequality and poverty','Accommodation of social diversity'] },
    ],
  },
];

// ── STATE ─────────────────────────────────────────────────────────────────────
const STORAGE_KEY = 'ncert_x_v1';
let state = {};
let openChapters = {};
let currentSubject = 'math';

function loadState() {
  try { const s = localStorage.getItem(STORAGE_KEY); if (s) state = JSON.parse(s); } catch (e) {}
  SUBJECTS.forEach(s => s.chapters.forEach((ch, ci) =>
    ch.topics.forEach((_, ti) => LAYERS.forEach(l => {
      const k = `${s.id}-${ci}-${ti}-${l.id}`;
      if (state[k] === undefined) state[k] = false;
    }))
  ));
}
function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(e) {} }

// ── PROGRESS ──────────────────────────────────────────────────────────────────
function pct(done, total) { return total === 0 ? 0 : Math.round(done / total * 100); }

function chapterProgress(sid, ci, lid) {
  const ch = SUBJECTS.find(s => s.id === sid).chapters[ci];
  let done = 0;
  ch.topics.forEach((_, ti) => { if (state[`${sid}-${ci}-${ti}-${lid}`]) done++; });
  return { done, total: ch.topics.length, pct: pct(done, ch.topics.length) };
}
function subjectProgress(sid, lid) {
  const subj = SUBJECTS.find(s => s.id === sid);
  let done = 0, total = 0;
  subj.chapters.forEach((ch, ci) => ch.topics.forEach((_, ti) => {
    total++;
    if (state[`${sid}-${ci}-${ti}-${lid}`]) done++;
  }));
  return { done, total, pct: pct(done, total) };
}
function allProgress(lid) {
  let done = 0, total = 0;
  SUBJECTS.forEach(s => { const p = subjectProgress(s.id, lid); done += p.done; total += p.total; });
  return { done, total, pct: pct(done, total) };
}
function totalTopics() {
  return SUBJECTS.reduce((a, s) => a + s.chapters.reduce((b, ch) => b + ch.topics.length, 0), 0);
}
function countDone(lid) {
  let n = 0;
  SUBJECTS.forEach(s => s.chapters.forEach((ch, ci) =>
    ch.topics.forEach((_, ti) => { if (state[`${s.id}-${ci}-${ti}-${lid}`]) n++; })
  ));
  return n;
}
function chapsDone(lid) {
  let n = 0;
  SUBJECTS.forEach(s => s.chapters.forEach((ch, ci) => {
    if (ch.topics.every((_, ti) => state[`${s.id}-${ci}-${ti}-${lid}`])) n++;
  }));
  return n;
}
function readyToTest() {
  let n = 0;
  SUBJECTS.forEach(s => s.chapters.forEach((ch, ci) => {
    if (ch.topics.every((_, ti) =>
      state[`${s.id}-${ci}-${ti}-s`] && state[`${s.id}-${ci}-${ti}-r`]
    )) n++;
  }));
  return n;
}
function bestSubject(lid) {
  let best = null, bp = -1;
  SUBJECTS.forEach(s => { const p = subjectProgress(s.id, lid); if (p.pct > bp) { bp = p.pct; best = s; } });
  return best ? `${best.emoji} ${best.label}` : '—';
}

// ── SVG ARC ───────────────────────────────────────────────────────────────────
function ringArc(r, percentage, color, id) {
  const C = +(2 * Math.PI * r).toFixed(2);
  const d = +(C * Math.min(percentage, 100) / 100).toFixed(2);
  const g = +(C - d).toFixed(2);
  const o = +(C * 0.25).toFixed(2);
  return `<circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(74,222,128,0.07)" stroke-width="7"/>
<circle id="${id}" cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="7"
  stroke-dasharray="${d} ${g}" stroke-dashoffset="${o}" stroke-linecap="round"
  style="transition:stroke-dasharray .4s ease"/>`;
}

// ── RENDER ────────────────────────────────────────────────────────────────────
function renderRings() {
  const sec = document.querySelector('.rings-section');
  if (!sec) return;
  let html = '<p class="rings-label">Subject Overview</p><div class="rings-grid">';
  SUBJECTS.forEach(s => {
    const ps = subjectProgress(s.id,'s').pct, pr = subjectProgress(s.id,'r').pct, pt = subjectProgress(s.id,'t').pct;
    const avg = Math.round((ps+pr+pt)/3);
    html += `<div class="ring-card ${s.cls}">
      <div class="ring-wrap"><svg viewBox="0 0 100 100" width="90" height="90">
        ${ringArc(42,ps,'#4ade80',`ring-s-${s.id}`)}
        ${ringArc(32,pr,'#22d3ee',`ring-r-${s.id}`)}
        ${ringArc(22,pt,'#f472b6',`ring-t-${s.id}`)}
      </svg>
      <div class="ring-center">
        <span class="ring-center-pct" id="ring-avg-${s.id}" style="color:${s.accent}">${avg}%</span>
        <span class="ring-center-label">avg</span>
      </div></div>
      <div class="ring-subject-name">${s.emoji} ${s.label}</div>
      <div class="ring-srt-row">
        <div class="ring-chip" style="background:rgba(74,222,128,.13)"><span style="color:#4ade80">S</span><span id="ring-chip-s-${s.id}" style="color:#4ade80">${ps}%</span></div>
        <div class="ring-chip" style="background:rgba(34,211,238,.13)"><span style="color:#22d3ee">R</span><span id="ring-chip-r-${s.id}" style="color:#22d3ee">${pr}%</span></div>
        <div class="ring-chip" style="background:rgba(244,114,182,.13)"><span style="color:#f472b6">T</span><span id="ring-chip-t-${s.id}" style="color:#f472b6">${pt}%</span></div>
      </div>
    </div>`;
  });
  html += '</div>';
  sec.innerHTML = html;
}

function renderStats() {
  const sec = document.querySelector('.stats-section');
  if (!sec) return;
  const tot = totalTopics(), tchaps = SUBJECTS.reduce((a,s) => a+s.chapters.length, 0);
  sec.innerHTML = `<div class="stats-scroll">
    <div class="stat-card"><span class="stat-icon">📗</span><div class="stat-value" id="stat-s" style="color:#4ade80">${countDone('s')}</div><div class="stat-label">Studied</div><div class="stat-sub">of ${tot} topics</div></div>
    <div class="stat-card"><span class="stat-icon">🔄</span><div class="stat-value" id="stat-r" style="color:#22d3ee">${countDone('r')}</div><div class="stat-label">Revised</div><div class="stat-sub">of ${tot} topics</div></div>
    <div class="stat-card"><span class="stat-icon">✅</span><div class="stat-value" id="stat-t" style="color:#f472b6">${countDone('t')}</div><div class="stat-label">Tested</div><div class="stat-sub">of ${tot} topics</div></div>
    <div class="stat-card"><span class="stat-icon">🏁</span><div class="stat-value" id="stat-cd" style="color:#4ade80">${chapsDone('s')}</div><div class="stat-label">Chaps Done</div><div class="stat-sub">100% studied</div></div>
    <div class="stat-card"><span class="stat-icon">🎯</span><div class="stat-value" id="stat-rtt" style="color:#22d3ee">${readyToTest()}</div><div class="stat-label">Test-ready</div><div class="stat-sub">S+R complete</div></div>
    <div class="stat-card"><span class="stat-icon">🧩</span><div class="stat-value" style="font-size:16px;margin-top:4px">${tchaps}</div><div class="stat-label">Chapters</div><div class="stat-sub">${tot} topics</div></div>
    <div class="stat-card"><span class="stat-icon">🏆</span><div class="stat-value" id="stat-best" style="font-size:13px;margin-top:4px">${bestSubject('t')}</div><div class="stat-label">Best (tests)</div><div class="stat-sub">highest %</div></div>
  </div>`;
}

function renderOverall() {
  const sec = document.querySelector('.overall-section');
  if (!sec) return;
  const tot = totalTopics();
  let html = `<div class="overall-card"><div class="overall-header"><span class="overall-title">Overall Progress</span><span class="overall-total">${tot} topics</span></div>`;
  LAYERS.forEach(l => {
    const p = allProgress(l.id);
    html += `<div class="overall-row">
      <span class="overall-lbl" style="color:${l.color}">${l.label}</span>
      <div class="bar-track"><div class="bar-fill" id="obar-${l.id}" style="width:${p.pct}%;background:${l.color}"></div></div>
      <span class="overall-pct" id="opct-${l.id}" style="color:${l.color}">${p.pct}%</span>
      <span class="overall-count" id="ocnt-${l.id}">${p.done}/${p.total}</span>
    </div>`;
  });
  sec.innerHTML = html + '</div>';
}

function renderNav() {
  const nav = document.getElementById('bottom-nav');
  if (!nav) return;
  nav.innerHTML = SUBJECTS.map(s => `
    <button class="nav-item ${s.id===currentSubject?'active':''}"
      onclick="switchSubject('${s.id}')"
      style="${s.id===currentSubject?'color:'+s.accent:''}">
      <span class="nav-emoji">${s.emoji}</span>
      <span class="nav-label" style="${s.id===currentSubject?'color:'+s.accent:''}">${s.label}</span>
      <div class="nav-dot" style="background:${s.accent}"></div>
    </button>`).join('');
}

function renderChapters() {
  const sec = document.querySelector('.chapters-section');
  if (!sec) return;
  const subj = SUBJECTS.find(s => s.id === currentSubject);
  let html = `<div class="section-row">
    <span class="section-title">${subj.emoji} ${subj.label} Chapters</span>
    <span class="section-count">${subj.chapters.length} chapters</span>
  </div>
  <div class="legend-row">
    ${LAYERS.map(l=>`<div class="legend-pill"><div class="legend-dot" style="background:${l.color}"></div>${l.label}</div>`).join('')}
    <div class="legend-pill" style="color:var(--text3)">tap S / R / T to toggle</div>
  </div>`;

  let lastSec = null;
  subj.chapters.forEach((ch, ci) => {
    if (ch.sec && ch.sec !== lastSec) {
      html += `<div class="sec-divider">${ch.sec}</div>`;
      lastSec = ch.sec;
    }
    const isOpen = openChapters[`${currentSubject}-${ci}`];
    const ps = chapterProgress(currentSubject,ci,'s');
    const pr = chapterProgress(currentSubject,ci,'r');
    const pt = chapterProgress(currentSubject,ci,'t');
    const allDone = ps.pct===100 && pr.pct===100 && pt.pct===100;

    html += `<div class="chapter-card ${isOpen?'open':''}">
      <div class="chapter-header" onclick="toggleChapter('${currentSubject}',${ci})">
        <div class="chapter-num-badge" style="${isOpen?`background:${subj.accent}18;color:${subj.accent}`:''}">${ci+1}</div>
        <div class="chapter-info">
          <div class="chapter-name">${ch.name}</div>
          <div class="chapter-srt">
            <div class="ch-chip"><div class="ch-chip-dot" style="background:#4ade80"></div><span style="color:#4ade80;font-size:9px;font-weight:700">S</span><span class="ch-chip-pct" id="cp-${currentSubject}-${ci}-s" style="color:${ps.pct===100?'#4ade80':'var(--text3)'}">${ps.pct}%</span></div>
            <div class="ch-chip"><div class="ch-chip-dot" style="background:#22d3ee"></div><span style="color:#22d3ee;font-size:9px;font-weight:700">R</span><span class="ch-chip-pct" id="cp-${currentSubject}-${ci}-r" style="color:${pr.pct===100?'#22d3ee':'var(--text3)'}">${pr.pct}%</span></div>
            <div class="ch-chip"><div class="ch-chip-dot" style="background:#f472b6"></div><span style="color:#f472b6;font-size:9px;font-weight:700">T</span><span class="ch-chip-pct" id="cp-${currentSubject}-${ci}-t" style="color:${pt.pct===100?'#f472b6':'var(--text3)'}">${pt.pct}%</span></div>
            ${allDone?'<span class="chapter-done-badge">✓ Done</span>':''}
          </div>
        </div>
        <svg class="ch-chevron ${isOpen?'open':''}" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>`;

    if (isOpen) {
      html += `<div class="topics-wrap open"><div class="topics-col-hdr"><div class="topics-col-hdr-space"></div><div class="col-hdr-labels">${LAYERS.map(l=>`<div class="col-hdr-lbl" style="color:${l.color}">${l.label}</div>`).join('')}</div></div>`;
      ch.topics.forEach((topic, ti) => {
        html += `<div class="topic-row"><span class="topic-name">${topic}</span><div class="toggle-group">`;
        LAYERS.forEach(l => {
          const k = `${currentSubject}-${ci}-${ti}-${l.id}`;
          html += `<button class="toggle-btn ${state[k]?'on-'+l.id:''}" onclick="toggleTopic(event,'${k}','${currentSubject}',${ci},'${l.id}')">${l.label[0]}</button>`;
        });
        html += `</div></div>`;
      });
      html += `</div>`;
    } else {
      html += `<div class="topics-wrap"></div>`;
    }
    html += `</div>`;
  });
  sec.innerHTML = html;
}

// ── TOGGLE TOPIC ──────────────────────────────────────────────────────────────
function toggleTopic(event, key, sid, ci, lid) {
  state[key] = !state[key];
  saveState();
  event.currentTarget.className = `toggle-btn ${state[key]?'on-'+lid:''}`;

  LAYERS.forEach(l => {
    const p = chapterProgress(sid,+ci,l.id);
    const chip = document.getElementById(`cp-${sid}-${ci}-${l.id}`);
    if (chip) { chip.textContent = p.pct+'%'; chip.style.color = p.pct===100 ? l.color : 'var(--text3)'; }
  });

  SUBJECTS.forEach(s => {
    LAYERS.forEach(l => {
      const p = subjectProgress(s.id,l.id);
      const r = l.id==='s'?42:l.id==='r'?32:22;
      const C = +(2*Math.PI*r).toFixed(2);
      const d = +(C*p.pct/100).toFixed(2), g = +(C-d).toFixed(2);
      const arc = document.getElementById(`ring-${l.id}-${s.id}`);
      if (arc) arc.setAttribute('stroke-dasharray',`${d} ${g}`);
      const chip = document.getElementById(`ring-chip-${l.id}-${s.id}`);
      if (chip) chip.textContent = p.pct+'%';
    });
    const ps=subjectProgress(s.id,'s').pct, pr=subjectProgress(s.id,'r').pct, pt=subjectProgress(s.id,'t').pct;
    const avg = document.getElementById(`ring-avg-${s.id}`);
    if (avg) avg.textContent = Math.round((ps+pr+pt)/3)+'%';
  });

  LAYERS.forEach(l => {
    const p = allProgress(l.id);
    const bar=document.getElementById(`obar-${l.id}`), pp=document.getElementById(`opct-${l.id}`), cc=document.getElementById(`ocnt-${l.id}`);
    if (bar) bar.style.width = p.pct+'%';
    if (pp)  pp.textContent  = p.pct+'%';
    if (cc)  cc.textContent  = p.done+'/'+p.total;
  });

  ['s','r','t'].forEach(l => { const el=document.getElementById(`stat-${l}`); if(el) el.textContent=countDone(l); });
  const cd=document.getElementById('stat-cd'); if(cd) cd.textContent=chapsDone('s');
  const rtt=document.getElementById('stat-rtt'); if(rtt) rtt.textContent=readyToTest();
  const best=document.getElementById('stat-best'); if(best) best.textContent=bestSubject('t');
}

function toggleChapter(sid, ci) { openChapters[`${sid}-${ci}`]=!openChapters[`${sid}-${ci}`]; renderChapters(); }
function switchSubject(id) { currentSubject=id; renderNav(); renderChapters(); }

// ── INIT ──────────────────────────────────────────────────────────────────────
function init() {
  const today = new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
  document.getElementById('app').innerHTML = `
    <div class="header">
      <div class="header-top"><span class="app-title">Class X · NCERT</span><span class="header-date">${today}</span></div>
      <div class="header-headline">RANVEER<br>SYLLABUS TRACKER</div>
    </div>
    <div class="rings-section"></div>
    <div class="stats-section"></div>
    <div class="overall-section"></div>
    <div class="chapters-section"></div>`;
  renderRings(); renderStats(); renderOverall(); renderNav(); renderChapters();
}

loadState();
init();
