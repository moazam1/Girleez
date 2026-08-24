import { writeFileSync } from 'node:fs';
import { OUT, rep, C, sp, page, monthStrip, blank } from './_lib.mjs';

const pageHead = (titleText, sub, rightBlank = 'year') => `
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank(rightBlank, 150)}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp(titleText)}</div>
    <div class="ser" style="font-size:16px;">${sub}</div>
  </div>`;

const keyRow = (items) => `  <div style="display:flex; justify-content:space-between; align-items:center;">
${items.map(([col, label]) => `    <div style="display:flex; align-items:center; gap:7px;">
      <span style="width:11px; height:11px; border-radius:50%; background:${col};"></span>
      <span style="font-size:12px; letter-spacing:.1em; color:${C.soft};">${label}</span>
    </div>`).join('\n')}
  </div>`;

const ruledLines = (n, gap = 26) => rep(n, (i) =>
  `    <div class="dash"${i < n - 1 ? ` style="margin-bottom:${gap}px;"` : ''}></div>`);

const notesBlock = (label, n) => `  <div>
    <div class="ser" style="font-size:16px; color:${C.clay};">${label}</div>
    <div style="height:16px;"></div>
${ruledLines(n)}
  </div>`;

/* ================= MOOD TRACKER — 31 teacup doodles ================= */
const teacup = `<svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="${C.art}"
             stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 12.5c3.4-2.8-3.4-5 0-7.8"/>
          <path d="M25.5 12.5c3.4-2.8-3.4-5 0-7.8"/>
          <path d="M8.5 17h27l-2.4 11.6a7 7 0 0 1-6.9 5.6h-8.4a7 7 0 0 1-6.9-5.6Z"/>
          <path d="M35.6 20a7 7 0 0 1 0 10"/>
          <path d="M6.5 38.2q15.5 3.6 31 0"/>
        </svg>`;

const moodCell = (n) => `      <div style="display:flex; flex-direction:column; align-items:center; gap:5px;">
        ${teacup}
        <span style="font-size:12px; letter-spacing:.06em; color:${C.mute};">${n}</span>
      </div>`;

const moodBody = `${pageHead('mood tracker', 'fill in thirty-one days')}

  <div style="height:20px;"></div>

  <div style="display:grid; grid-template-columns:repeat(7, minmax(0, 1fr)); row-gap:15px;">
${rep(31, (i) => moodCell(i + 1))}
  </div>

  <div style="height:26px;"></div>

  <div class="lbl">${sp('the key')}</div>
  <div style="height:13px;"></div>
${keyRow([[C.sky, 'calm'], [C.butter, 'bright'], [C.rose, 'tender'], [C.lav, 'tired'], [C.apricot, 'restless'], [C.sage, 'joyful']])}

  <div style="height:26px;"></div>
${notesBlock('what this month mostly felt like', 3)}

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">every colour is allowed here.</div>`;

writeFileSync(`${OUT}/MoodTracker.dc.html`, page({ body: moodBody, accent: C.rose }));

/* ================= SLEEP — 31-star constellation map ================= */
const COLS = 8, ROWS = [8, 8, 8, 7];
const pts = [];
let n = 0;
ROWS.forEach((count, r) => {
  for (let k = 0; k < count; k++) {
    const col = r % 2 === 0 ? k : COLS - 1 - k;      // serpentine
    const x = 34 + col * 61.8;
    const y = 44 + r * 96 + Math.round(Math.sin(n * 2.3) * 13);
    pts.push({ x: Math.round(x * 10) / 10, y, n: ++n });
  }
});

const star = ({ x, y }) => {
  const p = (dx, dy) => `${Math.round((x + dx) * 10) / 10} ${Math.round((y + dy) * 10) / 10}`;
  return `M ${p(0, -9)} L ${p(2.6, -2.6)} L ${p(9, 0)} L ${p(2.6, 2.6)} L ${p(0, 9)} L ${p(-2.6, 2.6)} L ${p(-9, 0)} L ${p(-2.6, -2.6)} Z`;
};

const starMap = `  <svg width="499" height="380" viewBox="0 0 499 380" fill="none">
    <polyline points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}"
              fill="none" stroke="#E6E0D7" stroke-width="1" stroke-linejoin="round"/>
${pts.map((p) => `    <path d="${star(p)}" stroke="${C.art2}" stroke-width="1.1" stroke-linejoin="round"/>`).join('\n')}
${pts.map((p) => `    <text x="${p.x}" y="${p.y + 24}" text-anchor="middle" font-family="Jost, sans-serif" font-size="12" fill="${C.mute}">${p.n}</text>`).join('\n')}
  </svg>`;

const sleepBody = `${pageHead('star map', 'shade a star for every night')}

  <div style="height:18px;"></div>

${starMap}

  <div style="height:24px;"></div>

  <div class="lbl">${sp('hours slept')}</div>
  <div style="height:13px;"></div>
${keyRow([[C.sky, 'under 6'], [C.lav, '6 &ndash; 7'], [C.sage, '7 &ndash; 8'], [C.butter, '8 +']])}

  <div style="height:24px;"></div>

  <div style="display:flex; gap:20px;">
    ${blank('usual bedtime')}
    ${blank('usual waking')}
  </div>

  <div style="height:24px;"></div>
${notesBlock('what helps me sleep', 3)}

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">rest is not a reward for finishing.</div>`;

writeFileSync(`${OUT}/SleepMap.dc.html`, page({ body: sleepBody, accent: C.sky }));

console.log(`mood + sleep written (${pts.length} stars)`);
