<script setup>
defineProps({ modelValue: { type: String, required: true }, query: { type: String, required: true } });
const emit = defineEmits(['update:modelValue', 'update:query']);
const filters = [{ id: 'all', label: 'Все' }, { id: 'active', label: 'Активные' }, { id: 'inactive', label: 'Неактивные' }];
</script>
<template><div class="toolbar"><div class="field"><label for="query">Поиск</label><input id="query" type="search" :value="query" placeholder="Название элемента" @input="emit('update:query', $event.target.value)"></div><div class="filters"><button v-for="item in filters" :key="item.id" type="button" class="filter" :class="{ active: modelValue === item.id }" @click="emit('update:modelValue', item.id)">{{ item.label }}</button></div></div></template>
