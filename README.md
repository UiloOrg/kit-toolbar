# UToolbar Toolbar

English | [简体中文](https://github.com/UiloOrg/kit-toolbar/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Horizontal bar that holds actions.

- Category：Layout
- Since：0.1.0
- Repository：[UiloOrg/kit-toolbar](https://github.com/UiloOrg/kit-toolbar)
- Documentation：[uilo.dev/components/toolbar](https://uilo.dev/components/toolbar)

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
  <UToolbar label="Actions">
    <span>Title</span>
    <template #end><UButton size="sm">Action</UButton></template>
  </UToolbar>
</template>
```

## API

### Props

| Prop      | Type      | Default | Description      |
| --------- | --------- | ------- | ---------------- |
| `label?`  | `string`  | `—`     | Accessible name. |
| `sticky?` | `boolean` | `false` | Whether sticky.  |

### Slots

| Slot      | Payload | Description       |
| --------- | ------- | ----------------- |
| `start`   | —       | Leading content.  |
| `default` | —       | Main content.     |
| `end`     | —       | Trailing content. |
