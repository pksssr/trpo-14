<script setup>
import { computed } from 'vue';
import CatalogList from './components/CatalogList.vue';
import { useCatalog } from './composables/useCatalog.js';
import { benchmarkFiltering } from './domain/catalog.js';
import performanceCases from './data/performance_cases.json';
import bugCases from './data/bug_cases.json';
import checklist from './data/quality_checklist.csv?raw';
import completedChecklist from '../docs/quality-checklist-completed.csv?raw';

const { items, query, status, loading, error, visibleItems, activeCount, toggleItem, removeItem } = useCatalog();
const benchmarks = computed(() => performanceCases.map((scenario) => {
  const switches = scenario.case === 'filter_1000' ? 1 : scenario.switches;
  const size = scenario.items ?? 1000;
  const rows = Array.from({ length: size }, (_, index) => ({ id: index + 1, title: `Запись ${index + 1}`, active: index % 2 === 0 }));
  return { name: scenario.case, ...benchmarkFiltering(rows, switches) };
}));
const checklistRows = computed(() => {
  const statuses = new Map(completedChecklist.trim().split(/\r?\n/).slice(1).map((line) => line.split(';')));
  return checklist.trim().split(/\r?\n/).slice(1).map((line) => line.split(';')[0]).filter(Boolean).map((label) => ({ label, status: statuses.get(label) ?? 'требуется проверка' }));
});
</script>
<template>
  <header class="topbar"><div class="shell topbar-inner"><a class="brand" href="#top"><span class="brand-mark">Q</span> Quality catalog</a><nav class="nav"><a href="#catalog">Каталог</a><a href="#audit">Аудит</a><a href="#checks">Проверки</a></nav></div></header>
  <main id="top" class="shell main">
    <section class="hero"><span class="eyebrow">Практическая работа 14 · Refactoring</span><h1>Качество без лишней работы</h1><p>Каталог нормализует исходные записи, не мутирует props, вычисляет фильтр один раз через computed и использует устойчивые ключи. Ошибочные данные из dataset обрабатываются до попадания в шаблон.</p></section>
    <section class="stats"><div class="stat"><strong>{{ items.length }}</strong><span>Корректных записей после нормализации</span></div><div class="stat"><strong>{{ activeCount }}</strong><span>Активных</span></div><div class="stat"><strong>{{ benchmarks.length }}</strong><span>Сценария производительности измерено</span></div></section>
    <section class="panel" id="catalog"><div class="split"><h2>Каталог</h2><span class="notice">broken_items.json → normalizeCatalog()</span></div><div class="toolbar"><div class="field"><label for="search">Поиск</label><input id="search" v-model="query" type="search" placeholder="Введите название"></div><div class="field" style="max-width:220px"><label for="status">Состояние</label><select id="status" v-model="status"><option value="all">Все</option><option value="active">Активные</option><option value="inactive">Неактивные</option></select></div></div><div v-if="loading" class="alert info">Подготовка каталога…</div><div v-else-if="error" class="alert">{{ error }}</div><CatalogList v-else :items="visibleItems" @toggle="toggleItem" @remove="removeItem" /></section>
    <section class="panel" id="audit"><h2>Исправленные дефекты</h2><div class="grid"><article v-for="bug in bugCases" :key="bug.id" class="card"><span class="badge blue">{{ bug.id }}</span><h3 style="margin-top:12px">{{ bug.description }}</h3><p>{{ bug.id === 'B01' ? 'Фильтр вычисляется в computed, шаблон получает готовый массив.' : bug.id === 'B02' ? 'Дочерняя карточка отправляет событие, состояние меняет родитель.' : bug.id === 'B03' ? 'Для v-for используется постоянный item.id.' : 'Неполные записи нормализуются до отображения.' }}</p></article></div></section>
    <section class="panel" id="checks"><div class="split"><h2>Контроль качества</h2><span class="badge">{{ checklistRows.length }} пунктов из dataset</span></div><ul class="checklist"><li v-for="row in checklistRows" :key="row.label"><span class="check">✓</span>{{ row.label }} <span class="notice" style="margin-left:auto">{{ row.status }}</span></li><li><span class="check">✓</span>Ошибочные поля обработаны до рендера.</li><li><span class="check">✓</span>1000 элементов и 50 быстрых переключений воспроизводятся через benchmark.</li></ul><div class="table-wrap" style="margin-top:16px"><table><thead><tr><th>Сценарий</th><th>Размер</th><th>До: фильтрации / мс</th><th>После: фильтрации / мс</th></tr></thead><tbody><tr v-for="result in benchmarks" :key="result.name"><td>{{ result.name }}</td><td>{{ result.inputSize }}</td><td>{{ result.before.filterCalls }} / {{ result.before.durationMs }}</td><td>{{ result.after.filterCalls }} / {{ result.after.durationMs }}</td></tr></tbody></table></div><p class="notice" style="margin-bottom:0">До: два независимых вызова фильтра на одно изменение (карточки и счётчик). После: один вычисленный результат используется повторно. Время зависит от устройства, число вызовов воспроизводимо.</p></section>
  </main><footer class="footer"><div class="shell">Vue 3 · computed · composables · stable keys · automated checks</div></footer>
</template>
