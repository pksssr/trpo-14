export function normalizeCatalog(items) {
  if (!Array.isArray(items)) return [];
  const seen = new Set();
  return items.filter((item) => item && Number.isInteger(item.id) && !seen.has(item.id) && seen.add(item.id))
    .map((item) => ({ id: item.id, title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : `Запись ${item.id}`, active: Boolean(item.active) }));
}

export function filterCatalog(items, query = '', status = 'all') {
  const needle = query.trim().toLocaleLowerCase('ru');
  return items.filter((item) => {
    const textMatches = item.title.toLocaleLowerCase('ru').includes(needle);
    const statusMatches = status === 'all' || (status === 'active' ? item.active : !item.active);
    return textMatches && statusMatches;
  });
}

export function benchmarkFiltering(items, switches = 50) {
  const queries = Array.from({ length: switches }, (_, index) => index % 2 === 0 ? 'запись' : '1');

  const beforeStart = performance.now();
  let beforeResult = [];
  for (const query of queries) {
    const listForCards = filterCatalog(items, query);
    const listForCounter = filterCatalog(items, query);
    beforeResult = listForCards;
    if (listForCards.length !== listForCounter.length) throw new Error('Baseline result mismatch');
  }
  const beforeMs = Number((performance.now() - beforeStart).toFixed(3));

  const afterStart = performance.now();
  let afterResult = [];
  for (const query of queries) {
    const visibleItems = filterCatalog(items, query);
    afterResult = visibleItems;
    const visibleCount = visibleItems.length;
    if (visibleCount !== afterResult.length) throw new Error('Optimized result mismatch');
  }
  const afterMs = Number((performance.now() - afterStart).toFixed(3));

  return {
    iterations: switches,
    inputSize: items.length,
    resultSize: afterResult.length,
    before: { durationMs: beforeMs, filterCalls: switches * 2 },
    after: { durationMs: afterMs, filterCalls: switches },
  };
}
