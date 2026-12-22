---
title: "Vue 教學 00：學習路線與共用練習環境"
date: 2026-03-22T20:00:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
toc: true
draft: false
description: "建立可重現的 Vue 3 練習專案，依基礎、元件、路由、狀態管理與工程化循序完成 29 個主題。"
lastmod: 2026-12-21T23:36:32+08:00
---

建立可重現的 Vue 3 練習專案，依基礎、元件、路由、狀態管理與工程化循序完成 29 個主題。

<!--more-->

適用：Vue 3 課程總覽。以下環境供全系列共用；不需要先有後端服務。

## 版本與先備知識

本系列使用 Vue 3.5。需先了解 JavaScript 陣列、模組、Promise 與 HTML 表單。Vue 2 已結束官方維護，Vuex 章保留作為既有系統維護對照，新專案先學 Pinia。

共用環境選 Node.js 22.12 以上的 22.x、npm、Vue 3.5、Vite 7、Vue Router 4、Pinia 3。這是明確的練習版本組合，不代表所有套件的最新版本；以 lockfile 固定實際安裝版本。

## 建立專案

在獨立的空資料夾建立以下檔案。

`package.json`：

```json
{
  "name": "vue-note-labs",
  "private": true,
  "type": "module",
  "scripts": {"dev": "vite", "build": "vite build", "preview": "vite preview"},
  "dependencies": {"vue": "~3.5.0", "vue-router": "^4.5.0", "pinia": "^3.0.0", "vuex": "^4.1.0"},
  "devDependencies": {"vite": "^7.0.0", "@vitejs/plugin-vue": "^6.0.0"}
}
```

`index.html`：

```html
<!doctype html>
<html lang="zh-Hant">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Vue 筆記練習</title></head>
<body><div id="app"></div><script type="module" src="/src/main.js"></script></body>
</html>
```

`vite.config.js`：

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({ plugins: [vue()] })
```

`src/main.js`：

```javascript
import { createApp } from 'vue'
import App from './App.vue'
createApp(App).mount('#app')
```

先複製[第 01 章計數器]({{< ref "/post/vue/vue-01-Vue概述.md" >}})的 `src/App.vue`，再安裝套件並啟動開發伺服器。要執行建置時，請另開終端機或先按 Ctrl+C 停止開發伺服器。

```bash
npm install
npm run dev
npm run build
```

瀏覽終端顯示的本機網址，應看到可點選的計數器；建置成功後產生 `dist/`。第一次安裝保留 `package-lock.json`，往後用 `npm ci` 重現。每次換章先移除上一章的特定檔案或使用不同資料夾，避免路由與 store 設定互相干擾。

## 換章時要保留哪些檔案？

| 要練習的章節 | 從哪個狀態開始 |
| --- | --- |
| 14～17、22～23 | 先確認第 14 章的首頁和關於頁都能開，再套用各章變更。第 17 章切換 history 模式後，記得還原 hash 設定。 |
| 18 | 用第 14 章的路由表建立巢狀路由，移除第 16 章的單層任務路由。 |
| 19～21 | 回到第 16 章的 `task` 路由和 `Task.vue`，每章分別替換元件。 |
| 24～25 | 第 24 章沿用第 11 章的 Pinia 入口。第 25 章改用 Vuex 的入口。 |
| 26～29 | 第 26、27、29 章使用本章的 `main.js`。第 28 章另外用 Node 啟動伺服器。 |

## 閱讀順序

先完成環境設定，再依下面五個階段練習。每章都能從目錄直接開啟。

### 基礎與響應式

- [01：宣告式畫面與第一個元件]({{< ref "/post/vue/vue-01-Vue概述.md" >}})
- [02：模板語法、表單與條件渲染]({{< ref "/post/vue/vue-02-Vue-js基礎.md" >}})
- [03：列表渲染與穩定的 key]({{< ref "/post/vue/vue-03-列表渲染.md" >}})
- [04：ref、reactive 與模板引用]({{< ref "/post/vue/vue-04-ref與reactive.md" >}})
- [05：watch 與副作用清理]({{< ref "/post/vue/vue-05-watch監視屬性.md" >}})
- [06：生命週期與資源釋放]({{< ref "/post/vue/vue-06-生命週期.md" >}})
- [07：自訂 composable 與可重用狀態]({{< ref "/post/vue/vue-07-自定義hooks.md" >}})
- [08：進階響應式、唯讀資料與插槽]({{< ref "/post/vue/vue-08-響應式進階整理.md" >}})

### 元件設計與通訊

- [09：元件拆分、props 與事件]({{< ref "/post/vue/vue-09-元件化.md" >}})
- [10：Composition API 的組織方式]({{< ref "/post/vue/vue-10-Composition-API.md" >}})
- [11：元件通訊與 Pinia 的分工]({{< ref "/post/vue/vue-11-元件通訊與Pinia.md" >}})
- [12：attrs、公開方法與依賴注入]({{< ref "/post/vue/vue-12-元件通訊進階.md" >}})
- [13：v-model、自訂指令與衍生資料]({{< ref "/post/vue/vue-13-Vue3進階實務整理.md" >}})

### 路由與導航

- [14：認識 Vue Router 與建立第一個路由專案]({{< ref "/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md" >}})
- [15：匹配、重新導向與找不到頁面]({{< ref "/post/vue/vue-15-Vue-Router基礎.md" >}})
- [16：to 的字串與物件寫法]({{< ref "/post/vue/vue-16-to的兩種寫法.md" >}})
- [17：history、hash 與部署基底]({{< ref "/post/vue/vue-17-history與hash模式.md" >}})
- [18：命名與巢狀路由]({{< ref "/post/vue/vue-18-命名與巢狀路由.md" >}})
- [19：路由元件重用與資料重新整理]({{< ref "/post/vue/vue-19-路由元件生命週期.md" >}})
- [20：query 與 params 的接收及驗證]({{< ref "/post/vue/vue-20-路由傳參query與params.md" >}})
- [21：路由 props 與解耦的頁面]({{< ref "/post/vue/vue-21-路由props配置.md" >}})
- [22：程式導航、瀏覽器歷史與失敗處理]({{< ref "/post/vue/vue-22-程式導航與瀏覽器歷史.md" >}})
- [23：守衛、延遲載入與導航測試]({{< ref "/post/vue/vue-23-Vue-Router進階.md" >}})

### 狀態管理

- [24：Pinia 狀態、getter 與非同步 action]({{< ref "/post/vue/vue-24-Pinia集中式狀態管理.md" >}})
- [25：Vuex 4 與既有狀態管理維護]({{< ref "/post/vue/vue-25-Vuex狀態管理.md" >}})

### 建置、動畫與完整實作

- [26：Vite 建置、環境變數與資源路徑]({{< ref "/post/vue/vue-26-Vite工具.md" >}})
- [27：Transition 與列表動畫]({{< ref "/post/vue/vue-27-Vue動畫.md" >}})
- [28：SSR 的伺服器邊界與最小範例]({{< ref "/post/vue/vue-28-SSR服務端渲染.md" >}})
- [29：電影目錄實作與本地模擬資料]({{< ref "/post/vue/vue-29-實戰doubanmovie.md" >}})

## 如何判斷學會了

每章先執行範例，再修改一個輸入觀察結果，最後故意移除一個必要設定並說明錯誤原因。`npm run build` 只證明能產生資源，不代表 API、授權或正式站路由正確，部署後仍需測試直接開啟子路徑。

## 章節導覽

[下一章]({{< ref "/post/vue/vue-01-Vue概述.md" >}})

## 參考資料

- [Vue 快速開始](https://vuejs.org/guide/quick-start.html)
- [Vite 環境需求](https://vite.dev/guide/)
- [Vuex 與 Pinia 的關係](https://vuex.vuejs.org/)
