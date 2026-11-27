# UToolbar 工具栏

[English](https://github.com/UiloOrg/kit-toolbar/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

承载操作按钮的横向工具条。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-toolbar](https://github.com/UiloOrg/kit-toolbar)
- 文档：[uilo.dev/zh-CN/components/toolbar](https://uilo.dev/zh-CN/components/toolbar)

## 安装

```bash
pnpm add @uilo/kit-toolbar
```

## 使用

```ts
import { UToolbar } from '@uilo/kit-toolbar';
```

## 示例

```vue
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
```

## API

### 属性

| 属性      | 类型      | 默认值  | 说明         |
| --------- | --------- | ------- | ------------ |
| `label?`  | `string`  | `—`     | 可访问名称。 |
| `sticky?` | `boolean` | `false` | 是否吸顶。   |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `start`   | —    | 左侧内容。 |
| `default` | —    | 主内容。   |
| `end`     | —    | 右侧内容。 |
