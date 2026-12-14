<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UToolbar Toolbar

English | [简体中文](https://github.com/UiloOrg/kit-toolbar/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Horizontal or vertical bar that holds actions.

- Category: Layout
- Since: 0.1.0
- Repository: [UiloOrg/kit-toolbar](https://github.com/UiloOrg/kit-toolbar)
- Documentation: [uiloorg.github.io/kit/components/toolbar](https://uiloorg.github.io/kit/components/toolbar)

## Install

```bash
pnpm add @uilo/kit-toolbar
```

## Usage

```ts
import { UToolbar } from '@uilo/kit-toolbar';
```

## Examples

```vue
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
```

## API

### Props

| Prop            | Type                         | Default        | Description                                       |
| --------------- | ---------------------------- | -------------- | ------------------------------------------------- |
| `label?`        | `string`                     | `''`           | Accessible name.                                  |
| `sticky?`       | `boolean`                    | `false`        | Whether sticky.                                   |
| `stickyOffset?` | `number \| string`           | `0`            | Offset from the top when sticky (numbers are px). |
| `orientation?`  | `'horizontal' \| 'vertical'` | `'horizontal'` | Toolbar orientation.                              |

### Slots

| Slot      | Payload | Description       |
| --------- | ------- | ----------------- |
| `start`   | —       | Leading content.  |
| `default` | —       | Main content.     |
| `end`     | —       | Trailing content. |
