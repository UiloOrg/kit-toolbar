<script setup lang="ts">
import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="Actions">
    <span>Title</span>
    <template #end><button type="button">Action</button></template>
  </UToolbar>
</template>
