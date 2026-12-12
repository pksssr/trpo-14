export function normalizeItems(input) {
  if (!Array.isArray(input)) return [];
  return input
    .filter((item) => item && Number.isInteger(item.id))
    .map((item) => ({
      id: item.id,
      title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : `Элемент ${item.id}`,
      active: Boolean(item.active),
    }));
}

export function filterItems(items, filter, query = '') {
  const needle = query.trim().toLocaleLowerCase('ru');
  return items.filter((item) => {
    const statusMatches = filter === 'all' || (filter === 'active' ? item.active : !item.active);
    return statusMatches && item.title.toLocaleLowerCase('ru').includes(needle);
  });
}
