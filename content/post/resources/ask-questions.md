---
title: "技術提問：重現步驟、預期結果與診斷證據"
date: 2023-06-30T07:38:52+08:00
categories:
- "筆記"
tags:
- "問問題"
toc: true
draft: false
description: "如何讓別人重現你遇到的錯誤？用提問範本整理環境、操作步驟、預期結果和已做過的檢查。"
lastmod: 2026-12-21T23:34:59+08:00
---

如何讓別人重現你遇到的錯誤？用提問範本整理環境、操作步驟、預期結果和已做過的檢查。

<!--more-->

適用：向團隊、issue tracker 與技術社群提問；先依對方的 issue 模板填寫。

## 提問模板

```text
目的：我想完成的操作／結果
環境：OS、框架與工具版本、最小依賴
重現步驟：從乾淨環境開始的可重做順序
預期：具體應看到的輸出
實際：實際輸出、完整錯誤與關鍵堆疊
已查資料：來源與我理解的結論
已試方法：每次只改什麼、結果如何
目前假設：認為失敗在哪一層、希望釐清的問題
```

不要只貼「不能動」，也不要把整個公司專案含秘密丟上網。以最小程式、去識別化資料與可複製文字提供證據，截圖用來顯示佈局，不取代錯誤文字。

## 一個具體例子

> 我的 Vue Router 4 專案部署在 Tomcat 的 `/task-app/`，路由使用 `createWebHistory("/task-app/")`。從首頁點「關於」會顯示正確畫面，但直接開啟同一個網址卻回傳 404。

附上兩次測試，讓接手的人知道差別在哪裡。

| 操作 | 預期 | 實際 |
| --- | --- | --- |
| 開啟 `/task-app/` 再點「關於」 | 顯示關於頁 | 正常，網址變成 `/task-app/about` |
| 在新分頁貼上 `/task-app/about` | 同樣顯示關於頁 | Network 顯示文件請求回傳 404 |

最後把問題縮小到「如何只讓前端路由回到入口頁，並保留 API 和不存在的靜態檔原本的 404？」

## 搜尋與溝通

搜尋使用完整錯誤、實際版本和產品名稱，先讀官方文件與 issue 的日期，避免套用不同 major。保留自己的猜測但不把它當已證實事實，對方能先檢查前提。

問設計理由可用「目前理解是 X，這裡採 Y 是為了哪些限制」，不需要先稱讚來交換回答。回報修復方法、驗證結果與適用版本，讓後續讀者受益。

## 延伸閱讀

- [把提問整理成 Issue 範本]({{< ref "/post/git/github-gitlab-issue-management.md" >}})

## 參考資料

- [How to Ask Questions 原文](http://www.catb.org/~esr/faqs/smart-questions.html)
- [Stack Overflow minimal example](https://stackoverflow.com/help/minimal-reproducible-example)
- [如何用 ORID 提問框架，記錄心得、回顧發現、內化學習｜ALPHA Camp Blog](https://tw.alphacamp.co/blog/orid-objective-reflective-interpretive-decisional)
- [ryanhanwu/How-To-Ask-Questions-The-Smart-Way: 本文原文由知名 Hacker Eric S. Raymond 所撰寫，教你如何正確的提出技術問題並獲得你滿意的答案。 (github.com)](https://github.com/ryanhanwu/How-To-Ask-Questions-The-Smart-Way)
