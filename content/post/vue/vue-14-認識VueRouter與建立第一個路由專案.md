---
title: "Vue 教學 14：認識 Vue Router 與建立第一個路由專案"
date: 2026-03-22T20:14:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
- "Vue Router"
toc: true
draft: false
description: "從首頁和關於頁建立第一個 Vue Router 專案，實際觀察網址、瀏覽器歷史與 RouterView 如何一起變化。"
lastmod: 2026-12-18T20:39:48+08:00
---

從首頁和關於頁建立第一個 Vue Router 專案，實際觀察網址、瀏覽器歷史與 RouterView 如何一起變化。

<!--more-->

適用：Vue 3.5 與 Vue Router 4。先完成[第 00 章的練習環境]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}})，再依下列步驟取代入口與 `App.vue`。

## 一次導航經過什麼

1. RouterLink 或 router.push 提出目標網址。
2. Router 根據 routes 與網址比對紀錄，執行必要的守衛。
3. 成功後更新目前 route 與瀏覽器歷史。
4. RouterView 根據匹配紀錄顯示頁面元件。

RouterLink 是導航控制，並不承載目標頁面內容；RouterView 是展示位置，巢狀路由需要巢狀 RouterView。

## 網址與頁面的關係

| 網址 | 配對規則 | 可用資料 |
| --- | --- | --- |
| `/` | `/` | 首頁 |
| `/tasks/7` | `/tasks/:id` | params.id 是字串 7 |
| `/tasks?done=1` | `/tasks` | query.done 是字串 1 |

表格中的任務網址用來說明路徑參數與查詢參數。這次只建立首頁和關於頁，任務頁留到後續章節。

## 建立必要檔案

`src/views/Home.vue`：

```vue
<template><h1>首頁任務</h1></template>
```

`src/views/About.vue`：

```vue
<template><h1>關於冒險者</h1></template>
```

`src/router.js`：

```javascript
import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import About from './views/About.vue'
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/about', name: 'about', component: About }
  ]
})
```

`src/main.js`：

```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
createApp(App).use(router).mount('#app')
```

`src/App.vue`：

```vue
<template>
  <nav><RouterLink to="/">首頁</RouterLink> | <RouterLink to="/about">關於</RouterLink></nav>
  <RouterView />
</template>
```

## 確認結果

啟動 Vite 後首頁顯示「首頁任務」，點關於顯示「關於冒險者」，網址結尾變成 `#/about`。返回鍵回到首頁。這裡先用 hash，避免初學時同時處理伺服器 rewrite。

`Failed to resolve component: RouterLink` 通常是沒有 app.use(router)；導航有效但內容空白先看 RouterView 與 component 匯入路徑。檔名在 Linux 區分大小寫，本機能運作的 Home/home 差異可能在部署時失敗。

點選導覽連結時，網址和頁面內容都會改變，整個頁面不會重新載入。直接在新分頁開啟同一個 `#/about` 網址，確認也能看到關於頁。

## 路由與後端的邊界

前端守衛只能改善操作流程，不能保護 API。伺服器仍要驗證身分及許可權。History 模式下重新整理子路徑會直接請求伺服器，需設定 SPA fallback；API、資源及真正不存在的路徑不應全數偽裝成成功頁面。

Vue Router 3 配合 Vue 2 使用，Router 4 以 createRouter 建立例項；舊 `new VueRouter()` 不應複製到本系列。

## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-13-Vue3進階實務整理.md" >}}) · [下一章]({{< ref "/post/vue/vue-15-Vue-Router基礎.md" >}})

## 參考資料

- [Vue Router 概述](https://router.vuejs.org/guide/)
- [路由匹配](https://router.vuejs.org/guide/essentials/dynamic-matching.html)
- [Router 安裝](https://router.vuejs.org/installation.html)
