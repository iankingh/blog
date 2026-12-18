---
title: "Vue 教學 23：守衛、延遲載入與導航測試"
date: 2026-03-22T20:25:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
- "Vue Router"
toc: true
draft: false
description: "完成本機模擬登入守衛，理解前端攔截的限制與 lazy route 的建置行為。"
lastmod: 2026-12-18T20:39:48+08:00
---

完成本機模擬登入守衛，理解前端攔截的限制與 lazy route 的建置行為。

<!--more-->

適用：Vue 3.5 與 Vue Router 4。使用[第 14 章路由骨架]({{< ref "/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md" >}})，本章只使用首頁與關於頁。

## 模擬授權狀態

建立 `src/auth.js`，只供練習，並非正式登入：

```javascript
import { ref } from 'vue'
export const signedIn = ref(false)
```

router.js 使用下列完整設定：

```javascript
import { createRouter, createWebHashHistory } from 'vue-router'
import { signedIn } from './auth.js'
import Home from './views/Home.vue'
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/about', name: 'about', component: () => import('./views/About.vue'), meta: { requiresAuth: true } }
  ]
})
router.beforeEach(to => {
  if (to.meta.requiresAuth && !signedIn.value) return { name: 'home', query: { denied: '1' } }
})
export default router
```

App.vue：

```vue
<script setup>
import { signedIn } from './auth.js'
</script>
<template>
  <label><input type="checkbox" v-model="signedIn">模擬已登入</label>
  <RouterLink to="/about">開啟受限頁</RouterLink>
  <RouterView />
</template>
```

未勾選時點關於，應回首頁且 query 為 denied=1；勾選後能進入。lazy import 讓建置拆出頁面資源，並非減少 API 的授權需求。

## 設計限制

守衛可回傳 false 取消、路由位置導向或不回傳繼續；使用傳統 next 時容易多次呼叫，這裡採回傳值。不要把每個導航都導到同一個受限頁而形成迴圈。正式許可權由伺服器驗證，這個布林值可由使用者修改，不能當安全機制。

測試可用 createMemoryHistory 建立獨立 router，分別 push 首頁與受限頁，檢查 currentRoute；DOM 與返回鍵另在瀏覽器確認。

## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-22-程式導航與瀏覽器歷史.md" >}}) · [下一章]({{< ref "/post/vue/vue-24-Pinia集中式狀態管理.md" >}})

## 參考資料

- [導航守衛](https://router.vuejs.org/guide/advanced/navigation-guards.html)
- [延遲載入](https://router.vuejs.org/guide/advanced/lazy-loading.html)
