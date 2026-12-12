<script setup>
defineProps({ item: { type: Object, required: true } });
const emit = defineEmits(['toggle', 'remove']);
</script>
<template><article class="card"><div class="split"><span class="badge" :class="item.active ? '' : 'gray'">{{ item.active ? 'Активна' : 'Неактивна' }}</span><span class="notice">id: {{ item.id }}</span></div><h3 style="margin-top:14px">{{ item.title }}</h3><div class="card-foot"><button class="button secondary" type="button" @click="emit('toggle', item.id)">Изменить состояние</button><button class="button danger" type="button" @click="emit('remove', item.id)">Удалить</button></div></article></template>
