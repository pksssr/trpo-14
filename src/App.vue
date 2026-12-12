<script setup>
import { ref } from 'vue';
import StatusFilters from './components/StatusFilters.vue';
import ElementList from './components/ElementList.vue';
import migrationMapCsv from './data/migration_map.csv?raw';
import { useItems } from './composables/useItems.js';

const { items, filter, query, loading, error, visibleItems, activeCount, inactiveCount, addItem, toggleItem, removeItem } = useItems();
const newTitle = ref('');
const formError = ref('');
const migrationRows = migrationMapCsv.trim().split(/\r?\n/).slice(1).map((line) => line.split(';')); 
function submitItem() {
  const result = addItem(newTitle.value);
  formError.value = result.message ?? '';
  if (result.ok) newTitle.value = '';
}
</script>
<template>
  <header class="topbar"><div class="shell topbar-inner"><a class="brand" href="#top"><span class="brand-mark">C</span> Component lab</a><nav class="nav"><a href="#elements">Элементы</a><a href="#add">Добавить</a></nav></div></header>
  <main id="top" class="shell main">
    <section class="hero"><span class="eyebrow">Практическая работа 13 · Composition API</span><h1>Каталог элементов</h1><p>Рефакторинг предыдущей версии: состояние и повторно используемые операции вынесены в composable useItems, компоненты используют script setup.</p></section>
    <section class="stats"><div class="stat"><strong>{{ items.length }}</strong><span>Всего элементов</span></div><div class="stat"><strong>{{ activeCount }}</strong><span>Активных</span></div><div class="stat"><strong>{{ inactiveCount }}</strong><span>Неактивных</span></div></section>
    <section class="panel" id="add"><h2>Добавить элемент</h2><form class="form-row" @submit.prevent="submitItem"><div class="field"><label for="new-item">Название</label><input id="new-item" v-model="newTitle" maxlength="60" placeholder="Название нового элемента"><span v-if="formError" class="notice" style="color:var(--red)">{{ formError }}</span></div><button type="submit">Добавить</button></form></section>
    <section class="panel" id="elements"><div class="split"><h2>Список</h2><span class="notice">Источник: src/data/items.json</span></div><StatusFilters v-model="filter" v-model:query="query" /><div class="notice" style="margin-bottom:12px">Отображается {{ visibleItems.length }} из {{ items.length }}</div><div v-if="loading" class="alert info">Загрузка…</div><div v-else-if="error" class="alert">{{ error }}</div><ElementList v-else :items="visibleItems" @toggle="toggleItem" @remove="removeItem" /></section>
    <section class="panel"><h2>Миграция API</h2><div class="table-wrap"><table><thead><tr><th>Options API</th><th>Composition API</th></tr></thead><tbody><tr v-for="row in migrationRows" :key="row[0]"><td>{{ row[0] }}</td><td>{{ row[1] }}</td></tr></tbody></table></div><p class="notice" style="margin-top:14px;margin-bottom:0">Крайние случаи из edge_cases.json обработаны нормализацией: пустой массив показывает empty state, а запись без необязательного active получает false.</p></section>
  </main><footer class="footer"><div class="shell">Vue 3 · Composition API · script setup · useItems</div></footer>
</template>
