<script setup>
import CatalogCard from './CatalogCard.vue';
defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(['toggle', 'remove']);
</script>
<template><div v-if="items.length" class="grid"><CatalogCard v-for="item in items" :key="item.id" :item="item" @toggle="emit('toggle', $event)" @remove="emit('remove', $event)" /></div><div v-else class="empty">Нет записей, подходящих под фильтр.</div></template>
