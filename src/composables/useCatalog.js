import { computed, onMounted, ref } from 'vue';
import brokenItems from '../data/broken_items.json';
import { filterCatalog, normalizeCatalog } from '../domain/catalog.js';

export function useCatalog() {
  const items = ref([]);
  const query = ref('');
  const status = ref('all');
  const loading = ref(true);
  const error = ref('');
  const visibleItems = computed(() => filterCatalog(items.value, query.value, status.value));
  const activeCount = computed(() => items.value.filter((item) => item.active).length);

  function toggleItem(id) {
    items.value = items.value.map((item) => item.id === id ? { ...item, active: !item.active } : item);
  }
  function removeItem(id) { items.value = items.value.filter((item) => item.id !== id); }

  onMounted(() => {
    try { items.value = normalizeCatalog(brokenItems); }
    catch { error.value = 'Каталог не удалось подготовить.'; }
    finally { loading.value = false; }
  });

  return { items, query, status, loading, error, visibleItems, activeCount, toggleItem, removeItem };
}
