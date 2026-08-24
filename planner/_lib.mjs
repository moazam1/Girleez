export const OUT = '/home/user/Girleez/planner';
export const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('\n');

export const FONTS =
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,400;1,300;1,400&display=swap">`;

// warm minimalist stationery tokens
export const C = {
  paper: '#FAF8F5', sand: '#F2EFEB', ink: '#2D2D2D',
  rule: '#E2DCD3', rule2: '#DCD5CB', line: '#E8E2D9',
  soft: '#8C8579', mute: '#A79E92', art: '#B5AC9F', art2: '#C3BAAD',
  clay: '#8C6F63',
  rose: '#D9A6A0', apricot: '#E3B48A', butter: '#E5CE94',
  sage: '#A9BCA1', sky: '#9BAAC4', lav: '#B8AEC9'
};

export const BASECSS = `
    body { margin:0; background:${C.paper}; color:${C.ink};
           font-family:'Jost','Century Gothic','Avenir Next',sans-serif; }
    a { color:${C.clay}; } a:hover { color:#6F5549; }
    svg { display:block; }
    .lbl { font-size:12px; letter-spacing:.34em; color:${C.soft}; }
    .ser { font-family:'Cormorant Garamond',Garamond,Georgia,serif; font-style:italic; color:#9A9186; }
    .ttl { font-size:15px; letter-spacing:.42em; color:${C.ink}; }
    .mo  { width:19px; height:19px; display:flex; align-items:center; justify-content:center;
           font-size:12px; letter-spacing:.06em; color:${C.mute}; }
    .dash { flex:1; border-bottom:1px solid ${C.rule}; height:0; }
    .ring { width:13px; height:13px; border:1px solid ${C.art2}; border-radius:50%; flex:none; }`;

// letter-spaced lowercase display string: "mood tracker" -> "m o o d  t r a c k e r"
export const sp = (s) => s.split(' ')
  .map((w) => (w.match(/&[a-zA-Z]+;|[\s\S]/g) || []).join(' ')).join(' &nbsp;');

// month strip with one month ringed in the accent tweak
export function monthStrip(activeIndex = 7) {
  const ms = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  return `<div style="display:flex; gap:5px; align-items:center;">
${ms.map((m, i) => i === activeIndex
    ? `      <span class="mo" style="border:1px solid {{accent}}; border-radius:50%; color:${C.ink};">${m}</span>`
    : `      <span class="mo">${m}</span>`).join('\n')}
    </div>`;
}

export function weekdayStrip(activeIndex = 2) {
  const ds = ['M','T','W','T','F','S','S'];
  return `<div style="display:flex; gap:5px; align-items:center;">
${ds.map((d, i) => i === activeIndex
    ? `      <span class="mo" style="border:1px solid {{accent}}; border-radius:50%; color:${C.ink};">${d}</span>`
    : `      <span class="mo">${d}</span>`).join('\n')}
    </div>`;
}

export function blank(label, width) {
  const w = width ? ` width:${width}px;` : ' flex:1;';
  return `<div style="display:flex; align-items:baseline; gap:8px;${w}">
      <span class="lbl">${label}</span><span class="dash"></span>
    </div>`;
}

// A5 page at 96ppi
export function page({ title, extraCss = '', body, accent, tweaks = '', logic = '' }) {
  const props = [
    accent ? `"accent":{"editor":"color","default":"${accent}","options":["${C.rose}","${C.sage}","${C.sky}","${C.apricot}"],"section":"Theme"}` : null,
    tweaks || null,
    `"$preview":{"width":559,"height":794}`
  ].filter(Boolean).join(',');

  const vals = [
    accent ? `      accent: this.props.accent ?? '${accent}',` : null,
    logic || null
  ].filter(Boolean).join('\n');

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
  ${FONTS}
  <style>${BASECSS}${extraCss}
  </style>
</helmet>

<div style="width:559px; height:794px; box-sizing:border-box; padding:30px; background:${C.paper}; display:flex; flex-direction:column;">
${body}
</div>
</x-dc>

<script data-dc-script data-props='{${props}}'>
class Component extends DCLogic {
  renderVals() {
    return {
${vals}
    };
  }
}
</script>
</body>
</html>
`;
}
