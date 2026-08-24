import { writeFileSync } from 'node:fs';
import { OUT, rep, C, sp, page, monthStrip, blank } from './_lib.mjs';

const T = { rose:'#F5E9E7', apricot:'#F7EEE4', butter:'#F6F0DE', sage:'#EBF0E8', sky:'#EAEEF4', lav:'#F0EDF4' };
const sect = (label, inner, note) => `  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <span class="lbl">${sp(label)}</span>${note ? `\n    <span class="ser" style="font-size:15px;">${note}</span>` : ''}
  </div>
  <div style="height:13px;"></div>
${inner}`;

/* ---- washi tape ---- */
const TORN = 'polygon(0 0, 100% 0, 93% 14%, 100% 28%, 92% 43%, 100% 57%, 93% 72%, 100% 86%, 94% 100%, 0 100%, 7% 86%, 0 72%, 8% 57%, 0 43%, 7% 28%, 0 14%)';
const washi = `  <div style="display:flex; gap:13px;">
${[[T.sage,C.sage],[T.rose,C.rose],[T.sky,C.sky],[T.butter,C.butter]].map(([bg, stripe]) => `    <div style="width:112px; height:28px; background-color:${bg}; clip-path:${TORN};
                background-image:repeating-linear-gradient(45deg, ${stripe}33 0 5px, transparent 5px 10px);"></div>`).join('\n')}
  </div>`;

/* ---- weather pills ---- */
const wic = (d) => `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="${C.soft}"
        stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const WEATHER = [
  ['sun', T.butter, C.butter, wic(`<circle cx="9" cy="9" r="3.4"/><path d="M9 1.8v1.8M9 14.4v1.8M1.8 9h1.8M14.4 9h1.8M3.9 3.9l1.3 1.3M12.8 12.8l1.3 1.3M14.1 3.9l-1.3 1.3M5.2 12.8l-1.3 1.3"/>`)],
  ['cloud', T.sky, C.sky, wic(`<path d="M4.8 13h7.7a2.9 2.9 0 0 0 .2-5.7 4.2 4.2 0 0 0-8-.9A2.4 2.4 0 0 0 4.8 13Z"/>`)],
  ['rain', T.sky, C.sky, wic(`<path d="M5 10.2h7.6a2.7 2.7 0 0 0 .2-5.3 4 4 0 0 0-7.6-.9A2.3 2.3 0 0 0 5 10.2Z"/><path d="M6.6 12.8l-.8 2M9.4 12.8l-.8 2M12.2 12.8l-.8 2"/>`)],
  ['breeze', T.sage, C.sage, wic(`<path d="M2.4 6.4h8.4a2.2 2.2 0 1 0-2.2-2.2"/><path d="M2.4 9.6h11.2a2.2 2.2 0 1 1-2.2 2.2"/><path d="M3.6 12.8h4.8"/>`)],
  ['moon', T.lav, C.lav, wic(`<path d="M14.4 10.8A5.9 5.9 0 0 1 7.2 3.6a5.9 5.9 0 1 0 7.2 7.2Z"/>`)]
];
const pills = `  <div style="display:flex; gap:12px;">
${WEATHER.map(([label, bg, bd, icon]) => `    <div style="width:90px; height:32px; border-radius:16px; background:${bg}; border:1px solid ${bd};
                display:flex; align-items:center; justify-content:center; gap:7px;">
      ${icon}
      <span style="font-size:12px; letter-spacing:.08em; color:${C.soft};">${label}</span>
    </div>`).join('\n')}
  </div>`;

/* ---- habit badges ---- */
const BADGES = ['hydrated','deep work','fresh air','rest day','moved my body','read a while'];
const badges = `  <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:14px 21px;">
${BADGES.map((b) => `    <div style="border:1px solid #D3CBBE; border-radius:4px; padding:3px;">
      <div style="border:1px solid #E6E0D7; border-radius:2px; height:28px; display:flex; align-items:center; justify-content:center;">
        <span style="font-size:12px; letter-spacing:.14em; color:${C.soft};">${b}</span>
      </div>
    </div>`).join('\n')}
  </div>`;

/* ---- post-its + seals ---- */
const MEMOS = [[T.butter, -2], [T.rose, 1.5], [T.sage, -1]];
const SEALS = [['done', 'with love'], ['step by', 'step'], ['slow', 'down']];
const memos = `  <div style="display:flex; justify-content:space-between; align-items:center;">
    <div style="display:flex; gap:12px;">
${MEMOS.map(([bg, rot]) => `      <div style="width:72px; height:72px; background:${bg}; transform:rotate(${rot}deg);
                  box-shadow:0 2px 6px rgba(45,45,45,.10); padding:11px 10px; box-sizing:border-box;">
        <div style="border-bottom:1px solid rgba(45,45,45,.10); height:17px;"></div>
        <div style="border-bottom:1px solid rgba(45,45,45,.10); height:17px;"></div>
        <div style="border-bottom:1px solid rgba(45,45,45,.10); height:17px;"></div>
      </div>`).join('\n')}
    </div>
    <div style="display:flex; gap:12px;">
${SEALS.map(([a, b]) => `      <div style="width:70px; height:70px; border-radius:50%; border:1px solid ${C.clay}55;
                  display:flex; align-items:center; justify-content:center;">
        <div style="width:60px; height:60px; border-radius:50%; border:1px solid ${C.clay}33;
                    display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px;">
          <span style="font-size:12px; letter-spacing:.1em; color:${C.clay};">${a}</span>
          <span style="font-size:12px; letter-spacing:.1em; color:${C.clay};">${b}</span>
        </div>
      </div>`).join('\n')}
    </div>
  </div>`;

/* ---- line art: pressed botanicals + cosy things ---- */
const art = (inner) => `<svg width="76" height="88" viewBox="0 0 76 88" fill="none" stroke="${C.art}"
        stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const eucalyptus = art(`<path d="M40 86 C36 64 34 38 35 10"/>
${rep(6, (i) => {
  const y = 72 - i * 11, side = i % 2 ? 1 : -1, cx = 36 + side * 13;
  return `<ellipse cx="${cx}" cy="${y}" rx="9.5" ry="6.8" transform="rotate(${side * -26} ${cx} ${y})"/>`;
}).replace(/\n/g, '')}
<ellipse cx="35" cy="11" rx="6.5" ry="5" transform="rotate(-8 35 11)"/>`);

const fern = art(`<path d="M38 86 C36 58 34 28 36 7"/>
${rep(9, (i) => {
  const y = 76 - i * 8, len = 21 - i * 1.8;
  return `<path d="M${36 - i * 0.2} ${y} q${-len * 0.55} -2 ${-len} -7"/><path d="M${36 - i * 0.2} ${y} q${len * 0.55} -2 ${len} -7"/>`;
}).replace(/\n/g, '')}`);

const bloom = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})">
${rep(5, (i) => `<ellipse cx="0" cy="-5" rx="3.4" ry="5" transform="rotate(${i * 72})"/>`).replace(/\n/g, '')}
<circle cx="0" cy="0" r="1.8"/></g>`;

const wildflower = art(`<path d="M38 86 C33 62 36 34 38 14"/>
<path d="M38 46 C30 42 26 34 27 26"/><path d="M38 34 C46 31 50 24 49 17"/>
${bloom(38, 12, 1.15)}${bloom(26, 23, 0.85)}${bloom(50, 14, 0.8)}
<path d="M38 62 C30 60 26 54 27 48"/><path d="M38 72 C46 70 50 64 49 58"/>`);

const teapot = art(`<path d="M14 48 C14 36 24 29 38 29 C52 29 62 36 62 48 C62 60 52 67 38 67 C24 67 14 60 14 48 Z"/>
<path d="M14 44 C6 42 2 48 4.5 56"/><path d="M62 42 C72 42 74 54 66 58"/>
<path d="M28 29 q10 -6 20 0"/><path d="M38 23 v-2"/><circle cx="38" cy="19" r="3"/>
<path d="M24 67 q14 5 28 0"/>`);

const candle = art(`<path d="M38 24 c5 6 5 10.5 0 10.5 s-5 -4.5 0 -10.5 Z"/><path d="M38 34.5 v4"/>
<path d="M24 40 q14 -5 28 0 v36 h-28 z"/><path d="M31 41 c-1 5 1 7 0 11"/>
<path d="M16 76 q22 7 44 0"/><path d="M18.5 76 h39"/>`);

const socks = art(`<g transform="translate(4 14) rotate(-6)">
<path d="M4 4 h15 v27 c0 8 -4 11.5 -12 13.5 c-6 1.5 -10.5 -1 -10.5 -7 c0 -5 4 -7.5 7.5 -9.5 z"/>
<path d="M4 10 h15"/><path d="M8 4 v6M12 4 v6M16 4 v6"/></g>
<g transform="translate(40 26) rotate(7)">
<path d="M4 4 h15 v25 c0 7.5 -4 11 -12 13 c-6 1.5 -10.5 -1 -10.5 -6.5 c0 -4.8 4 -7.2 7.5 -9.2 z"/>
<path d="M4 10 h15"/><path d="M8 4 v6M12 4 v6M16 4 v6"/></g>`);

const lineart = `  <div style="display:flex; gap:8px; justify-content:space-between;">
${[eucalyptus, fern, wildflower, teapot, candle, socks].map((a) => `    ${a}`).join('\n')}
  </div>`;

/* ================= PAGE ================= */
const stickerBody = `
  <div style="display:flex; align-items:center; justify-content:space-between;">
    ${monthStrip(7)}
    ${blank('cut &amp; keep', 150)}
  </div>

  <hr style="border:0; border-top:1px solid ${C.rule}; margin:13px 0;">

  <div style="display:flex; align-items:baseline; justify-content:space-between;">
    <div class="ttl">${sp('stickers')}</div>
    <div class="ser" style="font-size:16px;">for dressing a plain page</div>
  </div>

  <div style="height:22px;"></div>
${sect('washi', washi)}

  <div style="height:26px;"></div>
${sect('weather today', pills)}

  <div style="height:26px;"></div>
${sect('little wins', badges)}

  <div style="height:26px;"></div>
${sect('memos &amp; seals', memos)}

  <div style="height:26px;"></div>
${sect('pressed &amp; cosy', lineart)}

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">a page is allowed to be pretty and unfinished.</div>`;

writeFileSync(`${OUT}/Stickers.dc.html`, page({ body: stickerBody, accent: C.apricot }));
console.log('sticker sheet written');
