<script setup lang="ts">
import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="操作栏">
    <span>标题</span>
    <template #end><button type="button">操作</button></template>
  </UToolbar>
</template>
