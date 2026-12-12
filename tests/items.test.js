import test from 'node:test';
import assert from 'node:assert/strict';
import { filterItems, normalizeItems } from '../src/domain/items.js';
import source from '../src/data/items.json' with { type: 'json' };
import edgeCases from '../src/data/edge_cases.json' with { type: 'json' };

test('normalizes the supplied dataset without changing source records', () => {
  const result = normalizeItems(source);
  assert.equal(result.length, 10);
  assert.equal(result[0].active, false);
  assert.equal(source[0].active, false);
});

test('empty-list edge case remains empty', () => {
  assert.deepEqual(normalizeItems(edgeCases[0].items), []);
});

test('missing optional status is normalized to inactive', () => {
  const result = normalizeItems(edgeCases[1].items);
  assert.equal(result[0].title, 'Без статуса');
  assert.equal(result[0].active, false);
});

test('query and active filter work together', () => {
  const result = filterItems(normalizeItems(source), 'active', 'элемент');
  assert.equal(result.length, 5);
  assert.ok(result.every((item) => item.active));
});
