---
title: "Vue 教學 22：程式導航、瀏覽器歷史與失敗處理"
date: 2026-03-22T20:23:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
- "Vue Router"
toc: true
draft: false
description: "先比較 RouterLink 的 push 與 replace 如何影響返回鍵，再用 useRouter 取得導航結果，分辨成功、重複導航與程式錯誤。"
lastmod: 2026-12-18T20:39:48+08:00
---

先比較 RouterLink 的 push 與 replace 如何影響返回鍵，再用 useRouter 取得導航結果，分辨成功、重複導航與程式錯誤。

<!--more-->

適用：Vue 3.5 與 Vue Router 4。沿用[第 14 章的首頁和關於頁]({{< ref "/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md" >}})。以下兩個範例依序取代 `src/App.vue`，不需要先建立任務頁。

## 實驗一：用返回鍵比較兩種導覽

先用 `RouterLink` 指向相同的關於頁，只在第二個連結加上 `replace`。

```vue
<template>
  <nav>
    <RouterLink to="/">首頁</RouterLink> |
    <RouterLink to="/about">push 關於</RouterLink> |
    <RouterLink to="/about" replace>replace 關於</RouterLink>
  </nav>
  <RouterView />
</template>
```

先從首頁點 push 關於，再按返回，應回到首頁。另開本機首頁，再點 replace 關於，這次目前的首頁紀錄會被取代，返回可能回到上一個網站或沒有可返回紀錄。測試時要分開兩次起始狀態，避免前一次導航汙染判斷。

## 實驗二：從按鈕取得導航結果

替換 App.vue：

```vue
<script setup>
import { ref } from 'vue'
import { useRouter, isNavigationFailure } from 'vue-router'
const router = useRouter()
const status = ref('')
async function openAbout() {
  try {
    const failure = await router.push({ name: 'about' })
    status.value = isNavigationFailure(failure) ? '未切換，可能已在此頁或被守衛攔下' : '導航完成'
  } catch (error) {
    status.value = `導航錯誤：${error.message}`
  }
}
</script>
<template>
  <button @click="openAbout">開啟關於</button>
  <button @click="router.back()">返回</button>
  <p>{{ status }}</p><RouterView />
</template>
```

由首頁按開啟關於，應顯示關於頁與導航完成；再次按可能得到重複導航訊息。router.push 是非同步操作，需 await 後才依結果關閉對話方塊或顯示成功。

## route 與 router 的區分

useRoute 取得目前位置資料；useRouter 取得導航能力。`router.go(-1)` 等同 back，但瀏覽器沒有前一筆時不會保證回到本站首頁；「回任務列表」宜明確 push 到列表。

守衛回 false 的取消通常以 navigation failure 表示，守衛丟出錯誤則可能使 promise reject，兩者分開處理。不要把未驗證的 query redirect 值直接交給 `window.location`，先限制站內目的地，避免開放重新導向。

## 什麼時候要取代歷史紀錄

在上例的 `openAbout` 中，保留 `const failure =`，只替換等號右邊的表達式。下列兩行是替代方案，請分開測試。

```javascript
await router.push({ name: 'about' })
await router.replace({ name: 'about' })
```

`push` 新增一筆歷史，適合讓讀者探索文章後返回。`replace` 取代目前這一筆，適合登入完成後跳轉，或頻繁更新排序條件。它不會清空整段歷史，也不能取代 API 權限檢查。

## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-21-路由props配置.md" >}}) · [下一章]({{< ref "/post/vue/vue-23-Vue-Router進階.md" >}})

## 參考資料

- [替換目前位置](https://router.vuejs.org/guide/essentials/navigation.html#replace-current-location)
- [程式導航](https://router.vuejs.org/guide/essentials/navigation.html)
- [導航失敗](https://router.vuejs.org/guide/advanced/navigation-failures.html)
