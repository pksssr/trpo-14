import { readFile } from 'node:fs/promises';
import { benchmarkFiltering } from '../src/domain/catalog.js';
const cases = JSON.parse(await readFile(new URL('../src/data/performance_cases.json', import.meta.url), 'utf8'));
for (const scenario of cases) {
  const size = scenario.items ?? 1000;
  const switches = scenario.switches ?? 1;
  const items = Array.from({ length: size }, (_, index) => ({ id: index + 1, title: `Запись ${index + 1}`, active: index % 2 === 0 }));
  console.log(JSON.stringify({ scenario: scenario.case, ...benchmarkFiltering(items, switches) }));
}
