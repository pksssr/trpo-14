import { computed, onMounted, ref } from 'vue';
import sourceItems from '../data/items.json';
import { filterItems, normalizeItems } from '../domain/items.js';

export function useItems() {
  const items = ref([]);
  const filter = ref('all');
  const query = ref('');
  const loading = ref(true);
  const error = ref('');
  const nextId = ref(11);

  const visibleItems = computed(() => filterItems(items.value, filter.value, query.value));
  const activeCount = computed(() => items.value.filter((item) => item.active).length);
  const inactiveCount = computed(() => items.value.length - activeCount.value);

  function addItem(title) {
    const cleanTitle = String(title ?? '').trim();
    if (!cleanTitle) return { ok: false, message: 'Введите название элемента.' };
    if (cleanTitle.length > 60) return { ok: false, message: 'Название должно быть короче 60 символов.' };
    items.value.unshift({ id: nextId.value++, title: cleanTitle, active: false });
    return { ok: true };
  }
  function toggleItem(id) {
    items.value = items.value.map((item) => item.id === id ? { ...item, active: !item.active } : item);
  }
  function removeItem(id) { items.value = items.value.filter((item) => item.id !== id); }
  function setFilter(value) { filter.value = value; }
  function setQuery(value) { query.value = value; }

  onMounted(() => {
    try { items.value = normalizeItems(sourceItems); }
    catch { error.value = 'Не удалось прочитать исходный список.'; }
    finally { loading.value = false; }
  });

  return { items, filter, query, loading, error, visibleItems, activeCount, inactiveCount, addItem, toggleItem, removeItem, setFilter, setQuery };
}
