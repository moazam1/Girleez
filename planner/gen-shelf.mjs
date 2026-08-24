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

/* ================= BOOK NOOK — bookshelf with blank spines ================= */
const W = [30, 23, 36, 27, 20, 33, 26, 39, 21, 32, 29, 35];
const H = [78, 64, 84, 70, 58, 80, 66, 88, 60, 74, 68, 82];
const GAP = 3, SHELF_W = 499;

const widthsFor = (count, offset) =>
  Array.from({ length: count }, (_, i) => W[(i + offset) % W.length]);

const spine = (x, shelfY, w, h) => {
  const top = shelfY - h;
  return `      <rect x="${x}" y="${top}" width="${w}" height="${h}" stroke="${C.art}"/>
      <path d="M${x} ${top + 9} h${w} M${x} ${shelfY - 9} h${w}" stroke="#E1DAD1"/>
      <path d="M${x + w / 2} ${top + 17} L${x + w / 2} ${shelfY - 17}" stroke="#E6E0D7" stroke-dasharray="2 4"/>`;
};

const flatStack = (x, shelfY) => `      <rect x="${x}" y="${shelfY - 14}" width="92" height="11" stroke="${C.art}"/>
      <rect x="${x + 4}" y="${shelfY - 26}" width="86" height="11" stroke="${C.art}"/>
      <rect x="${x - 2}" y="${shelfY - 38}" width="90" height="11" stroke="${C.art}"/>`;

const plant = (x, shelfY) => `      <g transform="translate(${x} ${shelfY})">
        <path d="M0 -14 L3 0 L21 0 L24 -14 Z" stroke="${C.art2}"/>
        <path d="M-2 -14 H26" stroke="${C.art2}"/>
        <path d="M12 -14 C4 -22 3 -32 9 -37" stroke="${C.art}"/>
        <path d="M12 -14 C20 -24 21 -33 15 -40" stroke="${C.art}"/>
        <path d="M12 -14 C12 -26 13 -34 12 -44" stroke="${C.art}"/>
      </g>`;

// lay a shelf out and centre the whole block, so gaps read as composition, not leftovers
let spineCount = 0;
function shelf(shelfY, count, offset, extras) {
  const ws = widthsFor(count, offset);
  const spinesW = ws.reduce((a, b) => a + b, 0) + (count - 1) * GAP;
  const total = spinesW + extras.reduce((a, e) => a + e.gap + e.w, 0);
  let x = Math.round((SHELF_W - total) / 2);
  const out = [];
  ws.forEach((w, i) => {
    out.push(spine(x, shelfY, w, H[(i + offset * 5) % H.length]));
    x += w + GAP;
    spineCount++;
  });
  x -= GAP;
  extras.forEach((e) => { x += e.gap; out.push(e.draw(x, shelfY)); x += e.w; });
  return out.join('\n');
}

const STACK = { w: 92, gap: 22, draw: flatStack };
const PLANT = { w: 24, gap: 20, draw: plant };

const shelfArt = `  <svg width="499" height="326" viewBox="0 0 499 326" fill="none" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">
    <rect x="0.6" y="8" width="497.8" height="310" rx="2" stroke="${C.rule2}"/>
    <path d="M0.6 108 H498.4 M0.6 212 H498.4" stroke="${C.rule2}"/>

${shelf(108, 10, 0, [STACK, PLANT])}

${shelf(212, 11, 3, [PLANT])}

${shelf(316, 7, 7, [STACK])}
  </svg>`;

const bookBody = `${pageHead('the book nook', 'colour a spine when you finish it')}

  <div style="height:20px;"></div>

${shelfArt}

  <div style="height:26px;"></div>

  <div style="background:${C.sand}; padding:15px 16px;">
    <div class="ser" style="font-size:16px; color:${C.clay};">currently reading</div>
    <div style="height:16px;"></div>
    <div style="display:flex; gap:18px;">
      ${blank('title')}
      ${blank('author')}
    </div>
    <div style="height:20px;"></div>
    <div style="display:flex; align-items:center; gap:14px;">
      <span class="lbl" style="font-size:12px;">progress</span>
      <div style="display:flex; gap:4px;">
${rep(10, () => `        <span style="width:20px; height:12px; border:1px solid #D3CBBE;"></span>`)}
      </div>
    </div>
  </div>

  <div style="height:24px;"></div>

  <div style="display:flex; gap:20px;">
    ${blank('finished this year')}
    ${blank('next on the pile')}
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">an unread shelf is a kind of hope.</div>`;

writeFileSync(`${OUT}/BookNook.dc.html`, page({ body: bookBody, accent: C.apricot }));

/* ================= RAIN JAR — mason jar, 36 drops ================= */
const bubbles = [];
for (let r = 0; r < 8; r++) {
  const y = 124 + r * 29;
  if (r % 2 === 0) [92, 113, 134, 155, 176].forEach((x) => bubbles.push({ x, y, r: 9 }));
  else [101, 122, 145, 166].forEach((x) => bubbles.push({ x, y, r: 7 }));
}

const masonJar = `  <svg width="280" height="409" viewBox="0 0 260 380" fill="none"
       stroke="${C.art2}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="82" y="8" width="96" height="24" rx="4"/>
    <path d="M82 20 H178" stroke="#E1DAD1"/>
    <path d="M88 37 H172 M88 43 H172" stroke="#E1DAD1"/>
    <path d="M88 32 L88 48 C88 58 78 62 72 72 C68 80 66 92 66 104
             L66 330 C66 352 80 366 100 366 L160 366 C180 366 194 352 194 330
             L194 104 C194 92 192 80 188 72 C182 62 172 58 172 48 L172 32 Z"/>
    <path d="M68 92 H192 M68 100 H192" stroke="#E6E0D7"/>
${bubbles.map((b) => `    <circle cx="${b.x}" cy="${b.y}" r="${b.r}" stroke="${C.art}"/>`).join('\n')}
  </svg>`;

const rainKey = [
  'a whole no-spend day', 'packed lunch instead', 'said no to a small want',
  'put something back', 'cancelled a subscription'
];

const rainBody = `${pageHead('the rain jar', 'every small no is a drop saved')}

  <div style="height:18px;"></div>

  <div style="display:flex; gap:20px; align-items:flex-start;">
${masonJar}

    <div style="flex:1;">
      <div class="lbl">${sp('a drop for')}</div>
      <div style="height:16px;"></div>
      <div style="display:flex; flex-direction:column; gap:18px;">
${rainKey.map((k) => `        <div style="display:flex; align-items:center; gap:10px;">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="${C.art}" stroke-width="1.2"/></svg>
          <span style="font-size:12px; letter-spacing:.08em; color:${C.soft};">${k}</span>
        </div>`).join('\n')}
      </div>

      <div style="height:26px;"></div>
      <div style="border-top:1px solid ${C.rule}; padding-top:16px;">
        <div class="lbl" style="font-size:12px;">one drop is worth</div>
        <div style="height:14px;"></div>
        <div class="dash"></div>
      </div>

      <div style="height:24px;"></div>
      <div style="background:${C.sand}; padding:14px;">
        <div class="ser" style="font-size:16px; color:${C.clay};">saving towards</div>
        <div style="height:14px;"></div>
        <div class="dash" style="margin-bottom:18px;"></div>
        <div style="display:flex; align-items:baseline; gap:8px;">
          <span class="lbl" style="font-size:12px;">by</span>
          <span class="dash" style="border-bottom:1px solid {{accent}};"></span>
        </div>
      </div>
    </div>
  </div>

  <div style="height:28px;"></div>

  <div class="lbl">${sp('no-spend days')}</div>
  <div style="height:14px;"></div>
  <div style="display:flex; gap:2px;">
${rep(31, () => `    <span style="width:14px; height:14px; border:1px solid #D3CBBE;"></span>`)}
  </div>

  <div style="flex:1;"></div>
  <div class="ser" style="font-size:15px; text-align:right;">enough is a number you get to choose.</div>`;

writeFileSync(`${OUT}/RainJar.dc.html`, page({ body: rainBody, accent: C.sky }));

console.log(`book nook (${spineCount} spines) + rain jar (${bubbles.length} drops) written`);
