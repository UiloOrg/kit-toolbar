<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">Horizontal toolbar</h3>
      <UToolbar label="Actions" :sticky-offset="8">
        <span>Title</span>
        <template #end><UButton size="sm">Action</UButton></template>
      </UToolbar>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Vertical toolbar</h3>
      <UToolbar label="Vertical actions" orientation="vertical">
        <template #start><UButton size="sm" variant="ghost">Up</UButton></template>
        <UButton size="sm" variant="ghost">Middle</UButton>
        <template #end><UButton size="sm" variant="ghost">Down</UButton></template>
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
