<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="Actions">
    <span>Title</span>
    <template #end><UButton size="sm">Action</UButton></template>
  </UToolbar>
</template>
