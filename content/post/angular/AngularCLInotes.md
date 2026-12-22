---
title: "Angular CLI：開發、產生程式碼與建置"
date: 2020-08-03T11:42:02+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
description: "用專案內的 Angular CLI 啟動服務、產生元件、執行測試與建置，從 outputPath 找到部署檔案。"
lastmod: 2026-12-22T19:58:26+08:00
---

用專案內的 Angular CLI 啟動服務、產生元件、執行測試與建置，從 outputPath 找到部署檔案。

<!--more-->

適用：Angular 20 的 standalone 專案。維護舊版 NgModule 專案時，請先依 CLI 主版本核對 Node.js 和 TypeScript 的相容範圍。

## 使用專案自己的 CLI

從[專案結構篇]({{< ref "/post/angular/AngularBsN02.md" >}})接續時，請留在有 `angular.json` 的 `angular-note-lab` 目錄。已經用 `npm start` 啟動服務的讀者可以略過 `ng serve`，另開終端機執行後續指令。

```bash
npx ng version
npx ng serve --port 4200
# 確認頁面後按 Ctrl+C，或在另一個終端機繼續
npx ng generate component features/tasks/task-list --dry-run
npx ng generate service core/task
npx ng build --configuration production
```

`--dry-run` 只預覽元件檔案。確認路徑後，移除這個選項再執行一次才會建立元件。下一行的 `generate service` 會直接寫檔。不同 CLI 版本的預設檔名可能不同，請以這次輸出的清單為準。

## 常用選項

`ng generate component`、service、pipe、directive 各有不同責任。舊 module 架構可用 module 與指定 module 選項，新 standalone 系統未必要建立 module。`--project`選 workspace 內專案，`--configuration`對應 angular.json 已存在設定，不是任意 Spring profile。

新版以 production configuration 替代早期常見的--prod 簡寫。測試用`npx ng test`，依 builder 支援的非監看引數在 CI 執行；沒有 lint target 時 ng lint 不會自動替你安裝 lint 工具。

## 確認與排錯

未知選項先用`npx ng build --help`與實際 CLI 版本文件，不安裝另一個全域 CLI 掩蓋。port 衝突先選未使用 port；不能以 serve 綁 0.0.0.0 就當正式部署。production 建置後檢查 outputPath 與 base-href，再測直接開子路徑，見[Tomcat 部署篇]({{< ref "/post/angular/AngularDeployTomcat.md" >}})。

升級以`npx ng update`列建議，再按官方跨版本指引逐 major 處理，保留 Git 可回復狀態與測試。這些 CLI 操作會改檔，先看 dry-run 與 diff 再確認結果。

## 延伸閱讀

- [按功能整理元件與目錄]({{< ref "/post/angular/AngularBsN02.md" >}}#features)

## 參考資料

- [Angular CLI](https://angular.dev/tools/cli)
- [ng build](https://angular.dev/cli/build)
- [ng generate](https://angular.dev/cli/generate)
- [Angular官網generate介紹](https://angular.io/cli/generate)
- [Angular 13 開發環境說明 (github.com)](https://gist.github.com/doggy8088/15e434b43992cf25a78700438743774a)
