<script lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
/** 工具栏属性。 */
export interface Props {
  /** 可访问名称。 */
  label?: string;
  /**
   * 是否吸顶。
   * @default false
   */
  sticky?: boolean;
  /**
   * 吸顶时距顶部的距离（数字按 px 处理）。
   * @default 0
   * @en Offset from the top when sticky (numbers are px).
   */
  stickyOffset?: number | string;
  /**
   * 排列方向。
   * @default 'horizontal'
   * @en Toolbar orientation.
   */
  orientation?: 'horizontal' | 'vertical';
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
const rawProps = withDefaults(defineProps<Props>(), {
  label: '',
  sticky: false,
  stickyOffset: 0,
  orientation: 'horizontal',
});
const props = useComponentProps('UToolbar', rawProps);
defineSlots<Slots>();
</script>

<template>
  <div
    class="u-toolbar"
    :class="{
      'is-sticky': props.sticky,
      'u-toolbar--vertical': props.orientation === 'vertical',
    }"
    role="toolbar"
    :aria-orientation="props.orientation"
    :style="
      props.sticky
        ? {
            top:
              typeof props.stickyOffset === 'number' ? px(props.stickyOffset) : props.stickyOffset,
          }
        : undefined
    "
    v-bind="props.label ? { 'aria-label': props.label } : {}"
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
  border-bottom: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  background: var(--uilo-color-bg-surface);
}

.u-toolbar.is-sticky {
  position: sticky;
  top: 0;
  z-index: var(--uilo-z-base);
}

.u-toolbar--vertical {
  flex-direction: column;
  align-items: stretch;
  width: fit-content;
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-bottom: 0;
}

.u-toolbar--vertical .u-toolbar__content,
.u-toolbar--vertical .u-toolbar__start,
.u-toolbar--vertical .u-toolbar__end {
  flex-direction: column;
  align-items: stretch;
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

/* 手机触屏：内容自动换行，避免横向溢出；桌面保持单行 */
@media (pointer: coarse) and (width < 640px) {
  .u-toolbar,
  .u-toolbar__content,
  .u-toolbar__start,
  .u-toolbar__end {
    flex-wrap: wrap;
  }
}
</style>
