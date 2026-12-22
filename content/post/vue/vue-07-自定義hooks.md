---
title: "Vue 教學 07：自訂 composable 與可重用狀態"
date: 2026-03-22T20:07:00+08:00
categories:
- "筆記"
tags:
- "Vue"
- "Vue 3"
toc: true
draft: false
description: "把計數器邏輯抽成 useCounter，辨識每次呼叫獨立的狀態與共用單例。"
lastmod: 2026-12-21T23:36:32+08:00
---

把計數器邏輯抽成 useCounter，辨識每次呼叫獨立的狀態與共用單例。

<!--more-->

適用：Vue 3.5 的單檔元件與 Composition API。先依[第 00 章]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}})建立 Vite 專案；除另有指定，範例取代 `src/App.vue`。

## 抽出邏輯

`src/composables/useCounter.js`：

```javascript
import { ref, computed } from 'vue'
export function useCounter(initial = 0) {
  const count = ref(initial)
  const doubled = computed(() => count.value * 2)
  function increment() { count.value++ }
  function reset() { count.value = initial }
  return { count, doubled, increment, reset }
}
```

`src/App.vue`：

```vue
<script setup>
import { useCounter } from './composables/useCounter.js'
const { count, doubled, increment, reset } = useCounter(2)
</script>
<template>
  <p>{{ count }} / {{ doubled }}</p>
  <button @click="increment">加一</button>
  <button @click="reset">重設</button>
</template>
```

初始 2 / 4，加一後 3 / 6，重設回 2 / 4。回傳 ref 的物件能安全解構；若回傳 reactive 物件，直接解構其原始值屬性會失去連動。

## 邊界與常見問題

此例每次呼叫建立新的 count，兩個元件互不影響；把 count 移到函式外會變成共用狀態，SSR 還可能讓不同使用者共用資料。全域應用狀態可用 Pinia 管理。

若 composable 註冊事件監聽器或啟動計時器，請在元件卸載時移除監聽器並清除計時器。命名以 `use` 開頭是慣例，不是編譯器要求；與 React Hooks 的規則不同，不應照搬 React 的依賴陣列。

試著在同一元件再呼叫一次 `const other = useCounter(10)`，把 `other.count.value` 顯示在模板。按原本的加一按鈕，第二個數字應維持 10。


## 章節導覽

[系列目錄]({{< ref "/post/vue/vue-00-學習路線總整理.md" >}}) · [上一章]({{< ref "/post/vue/vue-06-生命週期.md" >}}) · [下一章]({{< ref "/post/vue/vue-08-響應式進階整理.md" >}})

## 參考資料

- [Composable 設計](https://vuejs.org/guide/reusability/composables.html)
- [範本 (notion.so)](https://www.notion.so/98b881454a694080a84fb7988c2b3d8a)
