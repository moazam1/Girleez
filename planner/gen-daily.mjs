import { writeFileSync } from 'node:fs';
import { OUT, rep, C, sp, page, monthStrip, weekdayStrip, blank } from './_lib.mjs';

/* ---------- shared small art ---------- */
const droplet = `<svg width="20" height="25" viewBox="0 0 20 25" fill="none">
              <path d="M10 2.5C10 2.5 17 11 17 16.2A7 7 0 0 1 3 16.2C3 11 10 2.5 10 2.5Z"
                    stroke="${C.art2}" stroke-width="1.1" stroke-linejoin="round"/>
            </svg>`;

const moodGlyphs = [
  // sun
  `<circle cx="12" cy="12" r="4.6"/><path d="M12 2.6v2.4M12 19v2.4M2.6 12h2.4M19 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/>`,
  // cloud
  `<path d="M6.5 17h10.2a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-10.7 1.2A3.2 3.2 0 0 0 6.5 17Z"/>`,
  // rain
  `<path d="M6.8 13.5h10a3.5 3.5 0 0 0 .3-7 5.2 5.2 0 0 0-9.9 1.1 3 3 0 0 0-.4 5.9Z"/><path d="M9 17.2l-1 2.6M13 17.2l-1 2.6M17 17.2l-1 2.6"/>`,
  // moon
  `<path d="M19.6 14.6A8 8 0 0 1 9.4 4.4a8 8 0 1 0 10.2 10.2Z"/>`,
  // leaf
  `<path d="M5 19c0-7.2 4.6-12 14-12 0 8.6-5.2 12.4-14 12Z"/><path d="M5 19c2.6-3.8 5.6-6.4 9.4-8"/>`
].map((d) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${C.art2}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`);

/* ================= DAILY ================= */
const hours = ['6a','8a','10a','12p','2p','4p','6p','8p','10p'];

const dailyBody = `
  <!-- month selector + date -->
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank('date', 150)}
  </div>

  <div style="height:9px;"></div>

  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${weekdayStrip(2)}
    ${blank('week', 150)}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp('one breath')}</div>
    <div class="ser" style="font-size:16px;">today, held lightly</div>
  </div>

  <div style="height:15px;"></div>

  <div style="background:${C.sand}; padding:12px 15px;">
    <div class="lbl" style="font-size:12px;">today i want to feel</div>
    <div style="display:flex; align-items:flex-end; margin-top:10px;">
      <span class="dash" style="border-bottom:1px solid {{accent}};"></span>
    </div>
  </div>

  <div style="height:15px;"></div>

  <div style="flex:1; display:flex; gap:22px; min-height:0;">

    <div style="flex:1; display:flex; flex-direction:column; min-height:0;">
      <div class="lbl">${sp('top three')}</div>
      <div style="height:11px;"></div>
      <div style="display:flex; flex-direction:column; gap:12px;">
${rep(3, () => `        <div style="display:flex; align-items:center; gap:11px;"><span class="ring"></span><span style="flex:1; border-bottom:1px dotted ${C.rule2}; height:0;"></span></div>`)}
      </div>

      <div style="height:20px;"></div>
      <div class="lbl">${sp('flow')}</div>
      <div style="height:8px;"></div>

      <div style="flex:1; position:relative; display:flex; flex-direction:column; min-height:0;">
        <div style="position:absolute; left:32px; top:12px; bottom:12px; width:1px; background:#EAE4DB;"></div>
${hours.map((h) => `        <div style="flex:1; display:flex; align-items:center; gap:10px;">
          <span style="width:24px; text-align:right; font-size:12px; color:${C.mute};">${h}</span>
          <span style="width:7px; height:7px; border:1px solid ${C.art2}; border-radius:50%; background:${C.paper}; flex:none;"></span>
          <span style="flex:1; border-bottom:1px dotted ${C.rule2}; height:0;"></span>
        </div>`).join('\n')}
      </div>
    </div>

    <div style="width:186px; display:flex; flex-direction:column; justify-content:space-between;">

      <div>
        <div class="lbl">${sp('water')}</div>
        <div style="height:11px;"></div>
        <div style="display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:9px;">
${rep(8, () => `          ${droplet}`)}
        </div>
      </div>

      <div>
        <div class="lbl">${sp('energy')}</div>
        <div style="height:4px;"></div>
        <svg width="186" height="74" viewBox="0 0 186 74" fill="none">
          <path d="M18 62 A 75 75 0 0 1 168 62" stroke="#D6CFC4" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M18 62 L 13 62 M32.5 33.5 L 28.9 30 M93 21 L 93 16 M153.5 33.5 L 157.1 30 M168 62 L 173 62"
                stroke="${C.art2}" stroke-width="1.1" stroke-linecap="round"/>
          <circle cx="93" cy="62" r="3.4" fill="none" stroke="${C.mute}" stroke-width="1.1"/>
          <text x="13" y="72" font-family="Jost, sans-serif" font-size="12" fill="${C.mute}" letter-spacing="0.1em">low</text>
          <text x="143" y="72" font-family="Jost, sans-serif" font-size="12" fill="${C.mute}" letter-spacing="0.1em">bright</text>
        </svg>
      </div>

      <div>
        <div class="lbl">${sp('mood')}</div>
        <div style="height:11px;"></div>
        <div style="display:flex; gap:12px; align-items:center;">
${moodGlyphs.map((g) => `          ${g}`).join('\n')}
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
${['moved my body','went outside','screen-free hour'].map((t) => `        <div style="display:flex; align-items:center; gap:11px;"><span class="ring"></span><span style="font-size:12px; letter-spacing:.1em; color:${C.soft};">${t}</span></div>`).join('\n')}
      </div>

    </div>
  </div>

  <div style="height:15px;"></div>

  <div style="height:146px; display:flex; flex-direction:column;">
    <div style="display:flex; align-items:baseline; justify-content:space-between;">
      <span class="lbl">${sp('wind down')}</span>
      <span class="ser" style="font-size:15px;">what softened today?</span>
    </div>
    <div style="height:9px;"></div>
    <div style="flex:1; background-color:#F6F3EF;
                background-image:radial-gradient(#D9D2C7 1px, transparent 1.2px);
                background-size:15px 15px; background-position:7px 7px;"></div>
  </div>

  <div style="height:10px;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">nothing to catch up on. only today.</div>`;

writeFileSync(`${OUT}/Main.dc.html`, page({ body: dailyBody, accent: C.rose }));

/* ================= WEEKLY ================= */
const HC = `<div style="border-bottom:1px solid ${C.rule2}; display:flex; align-items:flex-end; justify-content:center;
             font-size:12px; letter-spacing:.1em; color:${C.soft}; padding-bottom:7px;">`;
const cell = (inner = '') =>
  `        <div style="border-right:1px solid ${C.line}; border-bottom:1px solid ${C.line}; display:flex; align-items:center; justify-content:center;">${inner}</div>`;

const rowLbl = (t) =>
  `        <div style="height:44px; border-bottom:1px solid ${C.line}; padding-right:14px; display:flex; align-items:center; justify-content:flex-end;
             font-size:12px; letter-spacing:.14em; color:${C.soft};">${t}</div>`;

const energyCell = `<div style="display:flex; gap:7px; font-size:12px; color:#BCB3A6;"><span>+</span><span>=</span><span>&minus;</span></div>`;
const waterCell = `<div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:5px;">${
  rep(6, () => `<span style="width:7px; height:7px; border:1px solid ${C.art2}; border-radius:50%;"></span>`)}</div>`;
const moveCell = `<span style="width:32px; height:13px; border:1px solid #D3CBBE; border-radius:7px;"></span>`;

const matrixRow = (label, inner) => `${rowLbl(label)}\n${rep(7, () => cell(inner))}`;

const tiers = ['10k +', '8k', '6k', '4k', 'under 2k'];
const stepRow = (t) =>
  `        <div style="height:17px; padding-right:14px; display:flex; align-items:center; justify-content:flex-end;
             font-size:12px; letter-spacing:.08em; color:${C.soft};">${t}</div>
${rep(7, () => `        <div style="display:flex; align-items:center; justify-content:center;"><span style="width:17px; height:17px; border:1px solid #D3CBBE;"></span></div>`)}`;

const rewardBox = (label) => `    <div style="background:${C.sand}; padding:13px 15px;">
      <div class="ser" style="font-size:16px; color:${C.clay};">${label}</div>
      <div style="height:13px;"></div>
      <div class="dash" style="margin-bottom:14px;"></div>
      <div class="dash"></div>
    </div>`;

const weeklyBody = `
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank('week', 150)}
  </div>

  <div style="height:9px;"></div>

  <div style="display:flex; align-items:baseline; gap:14px;">
    ${blank('from')}
    ${blank('to')}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp('weekly rhythm')}</div>
    <div class="ser" style="font-size:16px;">rhythm, not streaks</div>
  </div>

  <div style="height:17px;"></div>

  <div style="display:grid; grid-template-columns:98px repeat(7, minmax(0, 1fr));
              border-top:1px solid ${C.rule2}; border-left:1px solid ${C.line};">
        <div style="border-bottom:1px solid ${C.rule2};"></div>
${['M','T','W','T','F','S','S'].map((d) => `        ${HC}${d}</div>`).join('\n')}
${matrixRow('wake', '')}
${matrixRow('bedtime', '')}
${matrixRow('sleep hrs', '')}
${matrixRow('energy', energyCell)}
${matrixRow('water', waterCell)}
${matrixRow('movement', moveCell)}
  </div>

  <div style="height:22px;"></div>

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <span class="lbl">${sp('steps')}</span>
    <span class="ser" style="font-size:15px;">shade what you walked</span>
  </div>
  <div style="height:10px;"></div>
  <div style="display:grid; grid-template-columns:98px repeat(7, minmax(0, 1fr)); row-gap:5px;">
${tiers.map(stepRow).join('\n')}
  </div>

  <div style="height:22px;"></div>

  <div style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:20px;">
${rewardBox('a treat to look forward to')}
${rewardBox('one ritual for the soul')}
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">a week is allowed to be uneven.</div>`;

writeFileSync(`${OUT}/Weekly.dc.html`, page({ body: weeklyBody, accent: C.sage }));

console.log('daily + weekly written');
