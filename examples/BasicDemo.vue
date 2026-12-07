<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">横向工具栏</h3>
      <UToolbar label="操作栏" :sticky-offset="8">
        <span>标题</span>
        <template #end><UButton size="sm">操作</UButton></template>
      </UToolbar>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向工具栏</h3>
      <UToolbar label="纵向操作栏" orientation="vertical">
        <template #start><UButton size="sm" variant="ghost">上</UButton></template>
        <UButton size="sm" variant="ghost">中</UButton>
        <template #end><UButton size="sm" variant="ghost">下</UButton></template>
      </UToolbar>
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: calc(520 * var(--uilo-unit));
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
