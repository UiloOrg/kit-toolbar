<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UToolbar 工具栏

[English](https://github.com/UiloOrg/kit-toolbar/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

承载操作按钮的横向或纵向工具条。

- 分类：布局
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-toolbar](https://github.com/UiloOrg/kit-toolbar)
- 文档：[uiloorg.github.io/kit/zh-CN/components/toolbar](https://uiloorg.github.io/kit/zh-CN/components/toolbar)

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
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">横向工具栏</h3>
      <UToolbar label="操作栏" :sticky-offset="8">
        <span>标题</span>
        <template #end><UButton size="sm">操作</UButton></template>
      </UToolbar>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">纵向工具栏</h3>
      <UToolbar label="纵向操作栏" orientation="vertical">
        <template #start><UButton size="sm" variant="ghost">上</UButton></template>
        <UButton size="sm" variant="ghost">中</UButton>
        <template #end><UButton size="sm" variant="ghost">下</UButton></template>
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

### 属性

| 属性            | 类型                         | 默认值         | 说明                                   |
| --------------- | ---------------------------- | -------------- | -------------------------------------- |
| `label?`        | `string`                     | `''`           | 可访问名称。                           |
| `sticky?`       | `boolean`                    | `false`        | 是否吸顶。                             |
| `stickyOffset?` | `number \| string`           | `0`            | 吸顶时距顶部的距离（数字按 px 处理）。 |
| `orientation?`  | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向。                             |

### 插槽

| 插槽      | 参数 | 说明       |
| --------- | ---- | ---------- |
| `start`   | —    | 左侧内容。 |
| `default` | —    | 主内容。   |
| `end`     | —    | 右侧内容。 |
