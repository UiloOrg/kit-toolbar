<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="操作栏">
    <span>标题</span>
    <template #end><UButton size="sm">操作</UButton></template>
  </UToolbar>
</template>
