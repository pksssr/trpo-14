import test from 'node:test';
import assert from 'node:assert/strict';
import broken from '../src/data/broken_items.json' with { type: 'json' };
import performanceCases from '../src/data/performance_cases.json' with { type: 'json' };
import bugCases from '../src/data/bug_cases.json' with { type: 'json' };
import { benchmarkFiltering, filterCatalog, normalizeCatalog } from '../src/domain/catalog.js';

test('malformed records are normalized before rendering', () => {
  const result = normalizeCatalog(broken);
  assert.equal(result.length, 3);
  assert.equal(result[1].title, 'Запись 2');
  assert.equal(result[2].title, 'Запись 3');
  assert.equal(result[1].active, false);
});

test('filtering handles query and status without mutating input', () => {
  const source = normalizeCatalog(broken);
  const before = structuredClone(source);
  const result = filterCatalog(source, 'OK', 'active');
  assert.equal(result.length, 1);
  assert.deepEqual(source, before);
});

test('dataset lists all four defects to be checked', () => {
  assert.deepEqual(bugCases.map((item) => item.id), ['B01', 'B02', 'B03', 'B04']);
});

test('performance scenario runs the requested number of iterations', () => {
  const size = performanceCases.find((item) => item.case === 'filter_1000').items;
  const switches = performanceCases.find((item) => item.case === 'rapid_filter_switch').switches;
  const rows = Array.from({ length: size }, (_, id) => ({ id, title: `Запись ${id}`, active: id % 2 === 0 }));
  const result = benchmarkFiltering(rows, switches);
  assert.equal(result.inputSize, 1000);
  assert.equal(result.iterations, 50);
  assert.ok(result.before.durationMs >= 0);
  assert.ok(result.after.durationMs >= 0);
  assert.equal(result.before.filterCalls, switches * 2);
  assert.equal(result.after.filterCalls, switches);
});
