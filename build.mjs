/* build.mjs — يدمج كل ملفات المحطات في ملف HTML واحد أوفلاين */
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const R = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(R(p), 'utf8');

const stDir = R('src/stations');
const files = fs.readdirSync(stDir).filter((f) => /^s\d{3}\.js$/.test(f)).sort();
if (files.length !== 100) {
  console.error(`عدد المحطات ${files.length} وليس 100`);
  process.exit(1);
}
let stations = '';
const ids = new Set();
for (const f of files) {
  let src = read(path.join('src/stations', f));
  src = src.replace(/^\s*export\s+default\s*/, '').trimEnd();
  if (src.endsWith(';')) src = src.slice(0, -1);
  const m = /id:\s*(\d+)/.exec(src);
  if (!m) { console.error('لا يوجد id في ' + f); process.exit(1); }
  if (ids.has(m[1])) { console.error('id مكرر ' + m[1]); process.exit(1); }
  ids.add(m[1]);
  stations += `\n/* ===== ${f} ===== */\nVL.add(${src});\n`;
}
const core = read('src/core/engine.js');
const draw = read('src/core/draw.js');
const css = read('src/styles.css');
const tpl = read('src/template.html');
const js = [core, draw, stations, 'document.addEventListener("DOMContentLoaded",function(){VL.boot();});'].join('\n');
const html = tpl.replace('/*__CSS__*/', () => css).replace('/*__JS__*/', () => js);
fs.mkdirSync(R('dist'), { recursive: true });
fs.writeFileSync(R('dist/virt-lab.html'), html);
const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
console.log(`بُني الملف: dist/virt-lab.html — ${kb} ك.ب — ${files.length} محطة`);
