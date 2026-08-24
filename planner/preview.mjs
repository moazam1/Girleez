// Build faithful standalone previews of each .dc.html for visual checking.
// Mirrors what the runtime does: helmet -> <head>, x-dc body -> <body>, holes resolved.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const files = ['Main','Weekly','SelfCareMenu','MoodTracker','SoulJar','MindGarden','SleepMap','BookNook','RainJar','Stickers'];
mkdirSync('/home/user/Girleez/planner/.preview', { recursive: true });

for (const f of files) {
  const src = readFileSync(`/home/user/Girleez/planner/${f}.dc.html`, 'utf8');
  const helmet = (src.match(/<helmet>([\s\S]*?)<\/helmet>/) || [, ''])[1];
  let body = (src.match(/<x-dc>([\s\S]*?)<\/x-dc>/) || [, ''])[1].replace(/<helmet>[\s\S]*?<\/helmet>/, '');
  const accent = (src.match(/"accent":\{"editor":"color","default":"(#[0-9A-Fa-f]{6})"/) || [, '#D9A6A0'])[1];
  body = body.replace(/\{\{accent\}\}/g, accent);
  const holes = body.match(/\{\{[^}]+\}\}/g);
  if (holes) console.error(`!! ${f}: unresolved holes ${[...new Set(holes)].join(' ')}`);
  writeFileSync(`/home/user/Girleez/planner/.preview/${f}.html`,
    `<!doctype html><html><head><meta charset="utf-8">${helmet}</head><body>${body}</body></html>`);
}
console.log('previews built');
