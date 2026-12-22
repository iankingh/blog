---
title: "Angular 引入 JavaScript：ES module 與全域 script"
date: 2021-01-22T13:38:06+08:00
categories:
- "筆記"
tags:
- "Angular"
- "FrontEnd"
toc: true
draft: false
description: "比較 ES module、allowJs、型別提示與全域 scripts，確認 JavaScript 在 Angular 中的載入方式。"
lastmod: 2026-12-22T19:58:26+08:00
---

比較 ES module、allowJs、型別提示與全域 scripts，確認 JavaScript 在 Angular 中的載入方式。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 優先使用 module

自己的小函式可轉成 TypeScript。若保留 JS，建立 src/app/greeting.js：

```javascript
/** @param {string} name */
export function greeting(name) { return `你好 ${name}`; }
```

在既有 tsconfig 的 compilerOptions 加入`allowJs: true`，將檔案納入編譯；元件使用：

```typescript
import { greeting } from './greeting.js';
export const example = greeting('Ian');
```

結果應為你好 Ian。allowJs 允許 JS 進 TS 專案，不會自動建立全域變數，也不會修復第三方庫缺型別。npm 庫優先使用 ESM 匯入與內建型別／相容@types，保留依賴版本。

## 全域 script 的舊情境

僅對確實不是 module 的 legacy script，在 angular.json 對應 build.options.scripts 加入路徑；需和檔案中 window 上的名稱一致。TypeScript 宣告只告訴型別系統該符號存在，不會載入檔案。先在 Network 與 Console 確認實際 script 載入，再呼叫 API。

不得同時以 scripts 與 import 載入同一庫以免重複實例。手動 createElement(script)是另一種動態載入設計，需處理 load/error、CSP 與來源可信性，不能用來繞過建置配置。

## SSR 與維護

window／document 不存在於 Node SSR，browser-only 庫要限制在瀏覽器流程初始化，並於元件銷毀時移除事件監聽器。全域指令碼難以 tree-shake 與測試，逐步包裝成明確 service 或 module；先保留原行為測試再替換。

確認方式是 build 成功、問候輸出符合預期且 script 只載入一次。若同一個按鈕按一次卻觸發兩次事件，檢查 `angular.json` 的 `scripts` 和元件的 `import` 是否同時載入相同程式。

## 延伸閱讀

- [封裝圖片縮放服務]({{< ref "/post/angular/angular-resize-base64-image.md" >}})

## 參考資料

- [Angular workspace scripts](https://angular.dev/reference/configs/workspace-config#styles-and-scripts-configuration)
- [TypeScript allowJs](https://www.typescriptlang.org/tsconfig/allowJs.html)
- [angular在ts中使用第三方js_weixin_43182222的部落格-CSDN部落格](https://blog.csdn.net/weixin_43182222/article/details/105205283?utm_medium=distribute.pc_relevant.none-task-blog-BlogCommendFromBaidu-2.control&depth_1-utm_source=distribute.pc_relevant.none-task-blog-BlogCommendFromBaidu-2.control)
- [How to call JavaScript functions from Typescript in Angular 5? - Stack Overflow](https://stackoverflow.com/questions/49526681/how-to-call-javascript-functions-from-typescript-in-angular-5)
- [Angular引入自己寫的js或者其他_qq_43205711的部落格-程式設計師宅基地_angular引用自己的js - 程式設計師宅基地 (cxyzjd.com)](https://www.cxyzjd.com/article/qq_43205711/84139445)
