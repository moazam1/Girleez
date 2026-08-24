import { writeFileSync } from 'node:fs';
import { OUT, rep, C, sp, page, monthStrip, blank } from './_lib.mjs';

const S = { stroke: C.art2, w: 1.2 };
const pageHead = (titleText, sub, rightBlank = 'month') => `
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank(rightBlank, 150)}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp(titleText)}</div>
    <div class="ser" style="font-size:16px;">${sub}</div>
  </div>`;

/* ================= SOUL JAR — corked flask, 41 petals ================= */
const PETAL = `M0 -9 C6 -5 7 3 0 9 C-7 3 -6 -5 0 -9Z`;

const petals = [];
for (let r = 0; r < 9; r++) {
  const y = 158 + r * 25;
  const xs = r % 2 === 0 ? [86, 108, 130, 152, 174] : [94, 118, 142, 166];
  xs.forEach((x) => petals.push({ x, y, rot: ((petals.length * 37) % 61) - 30 }));
}

const flask = `  <svg width="290" height="446" viewBox="0 0 260 400" fill="none"
       stroke="${C.art2}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="107" y="6" width="46" height="11" rx="3"/>
    <rect x="112" y="17" width="36" height="19"/>
    <path d="M114 36 L114 70 C114 82 106 88 96 96 C78 110 68 132 68 158
             L68 340 C68 364 84 380 108 380 L152 380 C176 380 192 364 192 340
             L192 158 C192 132 182 110 164 96 C154 88 146 82 146 70 L146 36 Z"/>
    <path d="M84 128 Q130 118 176 128" stroke="#E6E0D7"/>
${petals.map((p) => `    <g transform="translate(${p.x} ${p.y}) rotate(${p.rot})">
      <path d="${PETAL}" stroke="${C.art}"/>
      <path d="M0 -6 L0 6" stroke="#DCD5CB"/>
    </g>`).join('\n')}
  </svg>`;

const jarKey = [
  'no phone in bed', 'a real conversation', 'twenty minutes outside',
  'tea, without scrolling', 'wrote to someone', 'sat in the sun',
  'cooked something slow', 'said no, kindly', 'stretched before bed', 'read a poem'
];

const soulBody = `${pageHead('the soul jar', 'one petal for every returning')}

  <div style="height:20px;"></div>

  <div style="display:flex; gap:20px; align-items:flex-start;">
${flask}

    <div style="flex:1;">
      <div class="lbl">${sp('the key')}</div>
      <div style="height:15px;"></div>
      <div style="display:flex; flex-direction:column; gap:15px;">
${jarKey.map((k) => `        <div style="display:flex; align-items:center; gap:10px;">
          <svg width="13" height="17" viewBox="-8 -10 16 20" fill="none"><path d="${PETAL}" stroke="${C.art}" stroke-width="1.2" stroke-linejoin="round"/></svg>
          <span style="font-size:12px; letter-spacing:.08em; color:${C.soft};">${k}</span>
        </div>`).join('\n')}
      </div>

      <div style="height:24px;"></div>
      <div style="border-top:1px solid ${C.rule}; padding-top:15px;">
        <div class="lbl" style="font-size:12px;">petals filled</div>
        <div style="display:flex; align-items:baseline; gap:8px; margin-top:11px;">
          <span class="dash" style="border-bottom:1px solid {{accent}};"></span>
          <span style="font-size:12px; color:${C.mute};">/ 41</span>
        </div>
      </div>
    </div>
  </div>

  <div style="height:22px;"></div>

  <div style="background:${C.sand}; padding:14px 16px;">
    <div class="ser" style="font-size:16px; color:${C.clay};">when the jar is full, i will</div>
    <div style="height:14px;"></div>
    <div class="dash"></div>
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">small returnings count twice.</div>`;

writeFileSync(`${OUT}/SoulJar.dc.html`, page({ body: soulBody, accent: C.rose }));

/* ================= MIND GARDEN — cloche, 24 leaves ================= */
const LEAF = `M0 0 C7 -5 8 -14 0 -20 C-8 -14 -7 -5 0 0Z`;

const leafRows = [
  { y: 118, xs: [118, 146, 174, 202] },
  { y: 166, xs: [76, 110, 144, 178, 212, 246] },
  { y: 214, xs: [66, 100, 134, 168, 202, 236, 262] },
  { y: 258, xs: [66, 100, 134, 168, 202, 236, 262] }
];
const leaves = [];
leafRows.forEach((r) => r.xs.forEach((x) => leaves.push({ x, y: r.y, rot: ((leaves.length * 29) % 41) - 20 })));

const mushroom = (x, y, s) => `    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-13 0 A13 9 0 0 1 13 0 Z" stroke="${C.art2}"/>
      <path d="M-4.5 0 L-4.5 13 A4.5 4.5 0 0 0 4.5 13 L4.5 0" stroke="${C.art2}"/>
      <circle cx="-5" cy="-4" r="2" stroke="#E1DAD1"/><circle cx="4" cy="-5.5" r="1.6" stroke="#E1DAD1"/>
    </g>`;

const succulent = (x, y, s) => `    <g transform="translate(${x} ${y}) scale(${s})">
${rep(7, (i) => {
  const a = -90 + i * 30;
  return `      <path d="M0 0 L-3 -8 L0 -15 L3 -8 Z" transform="rotate(${a})" stroke="${C.art2}"/>`;
})}
      <circle cx="0" cy="0" r="2.6" stroke="${C.art2}"/>
    </g>`;

const cloche = `  <svg width="400" height="450" viewBox="0 0 320 360" fill="none"
       stroke="${C.art2}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="160" cy="30" r="7"/>
    <path d="M160 37 L160 46"/>
    <path d="M52 320 L52 150 A108 108 0 0 1 268 150 L268 320"/>
    <rect x="42" y="320" width="236" height="16" rx="4"/>
    <path d="M34 344 L286 344"/>
    <path d="M64 316 Q160 294 256 316" stroke="#DCD5CB"/>
${mushroom(96, 306, 1)}
${mushroom(122, 310, 0.72)}
${mushroom(214, 308, 0.85)}
${succulent(70, 300, 1)}
${succulent(248, 302, 0.9)}
${leaves.map((l) => `    <g transform="translate(${l.x} ${l.y}) rotate(${l.rot})">
      <path d="${LEAF}" stroke="${C.art}"/>
      <path d="M0 -2 L0 -17" stroke="#DCD5CB"/>
      <path d="M0 0 L0 9" stroke="${C.art2}"/>
    </g>`).join('\n')}
  </svg>`;

const gardenKey = [
  ['ten mindful minutes', C.sage], ['moved my body', C.sky],
  ['a screen-free hour', C.lav], ['time spent outside', C.butter]
];

const gardenBody = `${pageHead('the mind garden', 'your mind is a garden')}

  <div style="height:14px;"></div>

  <div style="display:flex; justify-content:center;">
${cloche}
  </div>

  <div style="height:20px;"></div>

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <span class="lbl">${sp('colour a leaf for')}</span>
    <span style="font-size:12px; letter-spacing:.1em; color:${C.mute};">24 growing things</span>
  </div>
  <div style="height:15px;"></div>
  <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:15px 22px;">
${gardenKey.map(([label, col]) => `    <div style="display:flex; align-items:center; gap:10px;">
      <svg width="14" height="17" viewBox="-9 -21 18 22" fill="none"><path d="${LEAF}" fill="${col}" stroke="${C.art}" stroke-width="1.2" stroke-linejoin="round"/></svg>
      <span style="font-size:12px; letter-spacing:.08em; color:${C.soft};">${label}</span>
    </div>`).join('\n')}
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">some things only grow in quiet.</div>`;

writeFileSync(`${OUT}/MindGarden.dc.html`, page({ body: gardenBody, accent: C.sage }));

console.log(`soul jar (${petals.length} petals) + mind garden (${leaves.length} leaves) written`);
