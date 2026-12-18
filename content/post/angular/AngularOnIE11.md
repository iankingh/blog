---
title: "Angular 與 IE11：歷史相容維護及遷移"
date: 2021-03-10T13:21:43+08:00
aliases:
 - "/post/angular/angualronie11/"
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "維護需要 IE11 的舊系統時，先確認 Angular 版本支援範圍，再評估相容層的限制。"
lastmod: 2026-12-18T23:49:52+08:00
---

維護需要 IE11 的舊系統時，先確認 Angular 版本支援範圍，再評估相容層的限制。

<!--more-->

適用：Angular12 及更早版本的 IE11 歷史維護情境；本次沒有 IE11 實機，僅文件查核。

## 歷史版本定位

Angular13 開始移除 IE11 支援。本篇原本記錄舊 Angular 的 IE11 相容工作，不適用 Angular20／現行 CLI。IE11 本身已結束大部分桌面支援；企業 Edge IE mode 是不同管理與生命週期情境，不會讓新版 Angular 重新支援 IE。

## 若仍需重現舊系統

在隔離的歷史測試環境保留原 package.json、lockfile、Node 與 Angular major。核對該 major 的 browser support、tsconfig target、polyfills 入口和 browserslist，依當時的官方文件加入必要 polyfill。`X-UA-Compatible`只能影響舊瀏覽器文件模式，不會補足 Promise、Proxy 或現代語法。

原筆記的 Angular2 beta shim、手改 Function.prototype 與 URL polyfill 不應作通用方案；測試用 shim 不等於 production polyfill。程式庫需要額外 polyfill 也要查該版本文件，不能看到弱掃失敗便刪功能使其表面通過。

## 驗證範圍

測登入、表單、HTTP、下載、路由、中文輸入與 CSS 佈局；記錄 IE 版本／文件模式、JS 錯誤與實際失敗操作。現代 Chrome 測試通過不代表 IE 可用，語法降版也不代表 DOM/Web API 都可用。

## 替代路線

先確認是否真的有 IE 使用者與硬性系統依賴，再規劃受支援瀏覽器入口、舊系統隔離與替換時間。Angular 按官方 update guide 逐 major 升級並測試，每個依賴都有自己的相容界線。若必須長期留 IE，明確標記風險與維護限制，不能當作新專案預設。

## 延伸閱讀

- [辨識新舊專案的進入點]({{< ref "/post/angular/AngularBsN02.md" >}})

## 參考資料

- [Angular browser support](https://angular.dev/reference/versions#browser-support)
- [Angular13發布說明](https://github.com/angular/angular/blob/13.0.0/CHANGELOG.md)
- [Microsoft IE lifecycle](https://learn.microsoft.com/en-us/lifecycle/faq/internet-explorer-microsoft-edge)
- [https://npmcdn.com/angular2@2.0.0-beta.21/es6/dev/src/testing/shims_for_IE.js](https://npmcdn.com/angular2@2.0.0-beta.21/es6/dev/src/testing/shims_for_IE.js)
- [IE 11 Syntax error after doing ng serve · Issue #9508 · angular/angular-cli (github.com)](https://github.com/angular/angular-cli/issues/9508)
