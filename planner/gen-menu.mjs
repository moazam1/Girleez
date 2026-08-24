import { writeFileSync } from 'node:fs';
import { OUT, rep, C, sp, page, monthStrip, blank } from './_lib.mjs';

const ic = (d) => `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="${C.art}"
            stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

const I = {
  candle: ic(`<path d="M11 3.2c2 2.2 2 3.9 0 3.9s-2-1.7 0-3.9Z"/><path d="M11 7.1v1.4"/><path d="M7.6 8.5h6.8v9.4H7.6z"/><path d="M5.8 17.9h10.4"/>`),
  tea: ic(`<path d="M5 9h11l-1 5.2a3.2 3.2 0 0 1-3.1 2.4H9.1A3.2 3.2 0 0 1 6 14.2Z"/><path d="M16 10.4a2.6 2.6 0 0 1 0 4.2"/><path d="M3.5 18.6q7.5 1.8 15 0"/><path d="M9 7c1.2-1.2-1.2-2.2 0-3.4"/><path d="M13 7c1.2-1.2-1.2-2.2 0-3.4"/>`),
  stretch: ic(`<circle cx="11" cy="4.6" r="2.2"/><path d="M11 6.8v6"/><path d="M11 8.4 6 4.9M11 8.4l5-3.5"/><path d="M11 12.8 7.6 18.6M11 12.8l3.4 5.8"/>`),
  window: ic(`<path d="M4 3.6h14v14.8H4z"/><path d="M11 3.6v14.8M4 11h14"/><path d="M3 20.4h16"/>`),
  splash: ic(`<path d="M11 3s5 6.1 5 9.8a5 5 0 0 1-10 0C6 9.1 11 3 11 3Z"/><path d="M3.6 15.6 2 17.8M18.4 15.6 20 17.8"/>`),
  book: ic(`<path d="M11 6.4C9 4.9 6 4.4 3.5 4.8v11.4c2.5-.4 5.5.1 7.5 1.6 2-1.5 5-2 7.5-1.6V4.8C16 4.4 13 4.9 11 6.4Z"/><path d="M11 6.4v11.4"/>`),
  water: ic(`<path d="M5 9.4h8.4v7.4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"/><path d="m13.4 10.8 4.6-2.6v6.2"/><path d="M6.6 9.4V7.6a2.6 2.6 0 0 1 5.2 0v1.8"/>`),
  walk: ic(`<ellipse cx="7.6" cy="8" rx="2.9" ry="4.4"/><ellipse cx="14.2" cy="14" rx="2.9" ry="4.4"/>`),
  letter: ic(`<path d="M3 5.6h16v10.8H3z"/><path d="m3 5.6 8 5.9 8-5.9"/>`),
  bath: ic(`<path d="M3 11h16v3.6a3.6 3.6 0 0 1-3.6 3.6H6.6A3.6 3.6 0 0 1 3 14.6Z"/><path d="M6.2 18.2v1.8M15.8 18.2v1.8"/><circle cx="8" cy="7" r="1.6"/><circle cx="12.6" cy="5.2" r="1.2"/><circle cx="15.6" cy="7.7" r="1"/>`),
  hills: ic(`<path d="M2 15.4c3.2-5.4 6.4-5.4 9.6 0"/><path d="M9.4 15.4c2.6-4.8 6.4-6.9 10.6-2.6"/><path d="M3 19.4h16" stroke-dasharray="2 3"/>`),
  pot: ic(`<path d="M4.2 10.4h13.6v4.4a4 4 0 0 1-4 4H8.2a4 4 0 0 1-4-4Z"/><path d="M3 10.4h16"/><path d="M11 7.4v3"/><path d="M8 5.6c1.2-1.2-1.2-2.2 0-3.4M14 5.6c1.2-1.2-1.2-2.2 0-3.4"/>`),
  make: ic(`<path d="M7 5.6h8M7 16.4h8M8.6 5.6v10.8M13.4 5.6v10.8"/><path d="M15 11c3.4.3 4.2 2.6 2.2 4"/>`),
  moon: ic(`<path d="M17.5 13.2A7.2 7.2 0 0 1 8.8 4.5a7.2 7.2 0 1 0 8.7 8.7Z"/><path d="M16 3.4v2.2M14.9 4.5h2.2"/>`),
  offline: ic(`<path d="M7.4 3.2h7.2a1.6 1.6 0 0 1 1.6 1.6v12.4a1.6 1.6 0 0 1-1.6 1.6H7.4a1.6 1.6 0 0 1-1.6-1.6V4.8a1.6 1.6 0 0 1 1.6-1.6Z"/><path d="M4 19.2 18 2.8"/>`)
};

const SECTIONS = [
  ['five minutes', [
    [I.candle, 'light a candle'], [I.tea, 'make a real tea'], [I.stretch, 'stretch on the floor'],
    [I.window, 'open a window'], [I.splash, 'cold water, face']
  ]],
  ['twenty minutes', [
    [I.book, 'read five pages'], [I.water, 'water the plants'], [I.walk, 'walk the block'],
    [I.letter, 'write to a friend'], [I.bath, 'a long shower']
  ]],
  ['an afternoon', [
    [I.hills, 'walk somewhere new'], [I.pot, 'cook something slow'], [I.make, 'make something'],
    [I.moon, 'nap without guilt'], [I.offline, 'phone in a drawer']
  ]]
];

const column = ([label, items]) => `    <div>
      <div style="font-size:12px; letter-spacing:.2em; color:${C.clay};">${label}</div>
      <div style="height:10px;"></div>
      <div style="border-top:1px solid ${C.rule};"></div>
      <div style="height:18px;"></div>
      <div style="display:flex; flex-direction:column; gap:27px;">
${items.map(([icon, t]) => `        <div style="display:flex; align-items:center; gap:9px;">
          ${icon}
          <span style="font-size:12px; letter-spacing:.05em; color:${C.soft};">${t}</span>
        </div>`).join('\n')}
      </div>
    </div>`;

const dots = (n, col) => rep(n, () =>
  `        <span style="width:7px; height:7px; border-radius:50%; background:${col};"></span>`);

const countLine = (label, n, col) => `      <div style="display:flex; align-items:center; gap:10px;">
        <span style="width:44px; font-size:12px; letter-spacing:.06em; color:${C.soft};">${label}</span>
        <div style="display:flex; gap:5px;">
${dots(n, col)}
        </div>
      </div>`;

const infinity = `      <svg width="300" height="86" viewBox="0 0 300 86" fill="none">
        <path d="M150 43 C112 8 28 8 28 43 C28 78 112 78 150 43 C188 8 272 8 272 43 C272 78 188 78 150 43 Z"
              stroke="${C.art2}" stroke-width="1.3" stroke-linejoin="round"/>
        <text x="76" y="47" text-anchor="middle" font-family="Jost, sans-serif" font-size="12"
              letter-spacing="0.22em" fill="${C.soft}">inhale</text>
        <text x="224" y="47" text-anchor="middle" font-family="Jost, sans-serif" font-size="12"
              letter-spacing="0.22em" fill="${C.soft}">exhale</text>
      </svg>`;

const wave = `    <svg width="467" height="26" viewBox="0 0 467 26" fill="none">
      <path d="M2 18 q 28 -16 56 0 t 56 0 t 56 0 t 56 0 t 56 0 t 56 0 t 56 0 t 56 0"
            stroke="${C.art2}" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`;

const menuBody = `
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank('date', 150)}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp('slow days menu')}</div>
    <div class="ser" style="font-size:16px;">pick one. that is enough.</div>
  </div>

  <div style="height:24px;"></div>

  <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:22px;">
${SECTIONS.map(column).join('\n')}
  </div>

  <div style="height:36px;"></div>

  <div style="background:${C.sand}; padding:16px;">
    <div style="display:flex; align-items:baseline; justify-content:space-between;">
      <span class="lbl">${sp('trace to breathe')}</span>
      <span class="ser" style="font-size:15px;">follow the line with a finger</span>
    </div>
    <div style="height:8px;"></div>
    <div style="display:flex; gap:24px; align-items:center;">
${infinity}
      <div style="display:flex; flex-direction:column; gap:13px;">
${countLine('inhale', 4, C.sky)}
${countLine('hold', 4, C.sage)}
${countLine('exhale', 6, C.rose)}
      </div>
    </div>
    <div style="height:6px;"></div>
${wave}
  </div>

  <div style="height:30px;"></div>

  <div style="background:${C.sand}; padding:14px 16px;">
    <div class="ser" style="font-size:16px; color:${C.clay};">today i choose</div>
    <div style="height:15px;"></div>
    <div class="dash" style="border-bottom:1px solid {{accent}};"></div>
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">rest is not the reward. it is the practice.</div>`;

writeFileSync(`${OUT}/SelfCareMenu.dc.html`, page({ body: menuBody, accent: C.lav }));
console.log('self-care menu written');
