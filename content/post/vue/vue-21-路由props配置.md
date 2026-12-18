---
title: "Vue 教學 21：路由 props 與解耦的頁面"
date: 2026-03-22T20:22:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
- "Vue Router"
toc: true
draft: false
description: "將 route 轉成元件 props，讓任務頁可獨立使用與測試。"
lastmod: 2026-12-18T23:49:52+08:00
---

將 route 轉成元件 props，讓任務頁可獨立使用與測試。

<!--more-->

適用：Vue 3.5 與 Vue Router 4。使用[第 14 章路由骨架]({{< ref "/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md" >}})；先加入[第 16 章]({{< ref "/post/vue/vue-16-to的兩種寫法.md" >}})的 `/tasks/:id` 與 Task.vue。

如果沿用[第 20 章]({{< ref "/post/vue/vue-20-路由傳參query與params.md" >}})的練習，保留 `Task` 匯入。將導覽列的「任務查詢」換成下列連結，再加入固定的預覽入口：

```html
<RouterLink :to="{ name: 'task', params: { id: '7' }, query: { edit: '1' } }">編輯任務</RouterLink>
<RouterLink to="/sample">預覽範例</RouterLink>
```

## 讓頁面只接收資料

Task.vue 改為：

```vue
<script setup>
defineProps({ id: { type: String, required: true }, mode: { type: String, default: 'read' } })
</script>
<template><p>任務 {{ id }}，模式 {{ mode }}</p></template>
```

在 `router.js` 的 `createRouter` 前定義下列紀錄，取代第 16 章的任務路由。`byParams` 和 `converted` 都對應 `/tasks/:id`，只能選一個。`fixed` 是額外的預覽頁，和任務頁一起註冊。

```javascript
// 布林：把 params 直接傳入
const byParams = { path: '/tasks/:id', name: 'task', component: Task, props: true }
// 物件：適合固定頁面參數
const fixed = { path: '/sample', component: Task, props: { id: '7', mode: 'demo' } }
// 函式：做轉換與預設值，保持無副作用
const converted = {
  path: '/tasks/:id', name: 'task', component: Task,
  props: route => ({ id: String(route.params.id), mode: route.query.edit === '1' ? 'edit' : 'read' })
}

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  converted,
  fixed
]
```

把原本匯出路由的程式改成 `export default createRouter({ history: createWebHashHistory(), routes })`。點「編輯任務」和「預覽範例」，再試著手動改網址：

| 網址 | 畫面 |
| --- | --- |
| `#/tasks/7?edit=1` | 任務 7，模式 edit |
| `#/tasks/8` | 任務 8，模式 read |
| `#/sample` | 任務 7，模式 demo |

將陣列中的 `converted` 換成 `byParams`，第一個網址就會顯示 `read`，因為 `props: true` 只傳入 `params`。若只留下 `fixed`，具名連結會找不到 `task`。單獨測試元件時，直接使用 `<Task id="7" mode="demo" />` 即可。

## 限制

命名檢視需對每個 view 指定 props。若把 id 轉成數字，先檢查格式與範圍，避免 `Number('')` 變成 0。props 函式負責對映資料，不應在其中發請求或更改 store。

## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-20-路由傳參query與params.md" >}}) · [下一章]({{< ref "/post/vue/vue-22-程式導航與瀏覽器歷史.md" >}})

## 參考資料

- [傳遞 props](https://router.vuejs.org/guide/essentials/passing-props.html)
