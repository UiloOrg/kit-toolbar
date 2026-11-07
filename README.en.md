# UToolbar Toolbar

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Horizontal bar that holds actions.

- Category：Layout
- Since：0.1.0
- Docs：[toolbar](../../../docs/en/components/toolbar.md)

## Install

```bash
pnpm add @uilo/kit-toolbar
```

Import styles：

```ts
import '@uilo/kit-toolbar/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="Actions">
    <span>Title</span>
    <template #end><button type="button">Action</button></template>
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

| Slot      | Description       |
| --------- | ----------------- |
| `start`   | Leading content.  |
| `default` | Main content.     |
| `end`     | Trailing content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
