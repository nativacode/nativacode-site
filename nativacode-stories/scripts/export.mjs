#!/usr/bin/env node
// Exporta as artes em PNG.
//   npm run exportar               → todos os 90 stories
//   npm run exportar -- --dia 5    → só o dia 5 (aceita lista: --dia 5,6,7)
import { exportStories, loadData, allItems } from './lib/exporter.mjs';

const args = process.argv.slice(2);
const i = args.indexOf('--dia');
const data = await loadData();
let items = allItems(data);
if (i >= 0) {
  const dias = (args[i + 1] || '').split(',').map(Number).filter(Boolean);
  if (!dias.length) { console.error('Use: npm run exportar -- --dia 5'); process.exit(1); }
  items = items.filter((it) => dias.includes(it.dia));
}
const t = Date.now();
await exportStories(items, { onProgress: (n, tot, d, s) => process.stdout.write(`\r  ${n}/${tot}  dia ${String(d).padStart(2, '0')} · story ${s}   `) });
console.log(`\n✓ ${items.length} PNG(s) em exports/ (${((Date.now() - t) / 1000).toFixed(1)}s)`);
