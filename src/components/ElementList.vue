<script setup>
import ElementCard from './ElementCard.vue';
defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(['toggle', 'remove']);
</script>
<template><div v-if="items.length" class="grid"><ElementCard v-for="item in items" :key="item.id" :item="item" @toggle="emit('toggle', $event)" @remove="emit('remove', $event)" /></div><div v-else class="empty">Ничего не найдено. Измените фильтр или поисковый запрос.</div></template>
