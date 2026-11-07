# UToolbar 工具栏

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

承载操作按钮的横向工具条。

- 分类：布局
- 起始版本：0.1.0
- 文档：[toolbar](../../../docs/components/toolbar.md)

## 安装

```bash
pnpm add @uilo/kit-toolbar
```

按需引入样式：

```ts
import '@uilo/kit-toolbar/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UToolbar } from '@uilo/kit-toolbar';
</script>

<template>
  <UToolbar label="操作栏">
    <span>标题</span>
    <template #end><button type="button">操作</button></template>
  </UToolbar>
</template>
```

## API

### 属性

| 属性      | 类型      | 默认值  | 说明         |
| --------- | --------- | ------- | ------------ |
| `label?`  | `string`  | `—`     | 可访问名称。 |
| `sticky?` | `boolean` | `false` | 是否吸顶。   |

### 插槽

| 插槽      | 说明       |
| --------- | ---------- |
| `start`   | 左侧内容。 |
| `default` | 主内容。   |
| `end`     | 右侧内容。 |

## 示例

- `BasicDemo.vue`：基础用法
