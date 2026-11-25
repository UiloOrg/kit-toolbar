<script lang="ts">
/** 工具栏属性。 */
export interface Props {
  /** 可访问名称。 */
  label?: string;
  /**
   * 是否吸顶。
   * @default false
   */
  sticky?: boolean;
}

/** 工具栏插槽。 */
export interface Slots {
  /** 左侧内容。 */
  start: () => unknown;
  /** 主内容。 */
  default: () => unknown;
  /** 右侧内容。 */
  end: () => unknown;
}
</script>

<script setup lang="ts">
withDefaults(defineProps<Props>(), {
  label: '',
  sticky: false,
});
defineSlots<Slots>();
</script>

<template>
  <div
    class="u-toolbar"
    :class="{ 'is-sticky': sticky }"
    role="toolbar"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <div v-if="$slots.start" class="u-toolbar__start"><slot name="start" /></div>
    <div class="u-toolbar__content"><slot /></div>
    <div v-if="$slots.end" class="u-toolbar__end"><slot name="end" /></div>
  </div>
</template>

<style scoped>
.u-toolbar {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-bottom: 1px solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-surface);
}

.u-toolbar.is-sticky {
  position: sticky;
  top: 0;
  z-index: 10;
}

.u-toolbar__content {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.u-toolbar__start,
.u-toolbar__end {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
