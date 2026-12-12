<script setup>
defineProps({ item: { type: Object, required: true } });
const emit = defineEmits(['toggle', 'remove']);
</script>
<template><article class="card"><div class="split"><span class="badge" :class="item.active ? '' : 'gray'">{{ item.active ? 'Активен' : 'Неактивен' }}</span><span class="notice">#{{ item.id }}</span></div><h3 style="margin-top:14px">{{ item.title }}</h3><div class="card-foot"><button type="button" class="button secondary" @click="emit('toggle', item.id)">{{ item.active ? 'Отключить' : 'Активировать' }}</button><button type="button" class="button danger" @click="emit('remove', item.id)">Удалить</button></div></article></template>
