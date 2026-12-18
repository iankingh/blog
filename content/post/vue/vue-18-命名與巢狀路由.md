---
title: "Vue 教學 18：命名與巢狀路由"
date: 2026-03-22T20:19:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
- "Vue Router"
toc: true
draft: false
description: "建立帶子頁的任務殼層，理解相對 children path 與第二層 RouterView。"
lastmod: 2026-12-18T23:49:52+08:00
---

建立帶子頁的任務殼層，理解相對 children path 與第二層 RouterView。

<!--more-->

適用：Vue 3.5 與 Vue Router 4。先完成第 00 章環境與[第 14 章的路由骨架]({{< ref "/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md" >}})，後續範例依指定檔案替換。

## 先回到第 14 章的路由設定

本章從首頁與關於頁開始，沿用 `createWebHashHistory()`。如果你接著[第 16 章]({{< ref "/post/vue/vue-16-to的兩種寫法.md" >}})練習，先移除 `router.js` 裡舊的 `/tasks/:id` 紀錄和 `Task` 匯入，並把 `App.vue` 的導覽還原成首頁與關於頁。舊連結使用 `name: 'task'`，本章將改用 `task-detail`。

兩種寫法都會匹配 `/tasks/7`。若同時保留，點具名連結可能看到巢狀頁面，重新整理後卻回到舊的單層頁面。這時先檢查路由表裡是否有兩筆相同的完整路徑。

## 任務殼層

建立 `src/views/TasksLayout.vue`：

```vue
<template>
  <h1>任務大廳</h1>
  <RouterLink :to="{ name: 'task-list' }">列表</RouterLink> |
  <RouterLink :to="{ name: 'task-detail', params: { id: '7' } }">任務 7</RouterLink>
  <RouterView />
</template>
```

`src/views/TaskList.vue`：

```vue
<template><p>目前有一個練習任務</p></template>
```

`src/views/TaskDetail.vue`：

```vue
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template><p>詳細資料：{{ route.params.id }}</p></template>
```

在 router.js 匯入三個元件，新增這筆紀錄：

```javascript
const taskRoute = {
  path: '/tasks', component: TasksLayout,
  children: [
    { path: '', name: 'task-list', component: TaskList },
    { path: ':id', name: 'task-detail', component: TaskDetail }
  ]
}
```

將 `taskRoute` 加入 `routes` 陣列。開啟 `#/tasks` 應看到「任務大廳」與列表。點「任務 7」，網址變成 `#/tasks/7`，大廳標題下方顯示「詳細資料：7」。重新整理或直接貼上同一網址，都應看見相同的標題與明細。

## 常見問題

children path 不以 `/` 開頭才會接在父 path 後面；以 `/` 開頭會成為絕對網址，但仍有元件巢狀關係。子頁空白先檢查父頁有 RouterView。name 在同一 router 需唯一，否則後註冊的紀錄可能取代前者，應使用具領域意義的名稱。

## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-17-history與hash模式.md" >}}) · [下一章]({{< ref "/post/vue/vue-19-路由元件生命週期.md" >}})

## 參考資料

- [巢狀路由](https://router.vuejs.org/guide/essentials/nested-routes.html)
- [命名路由](https://router.vuejs.org/guide/essentials/named-routes.html)
