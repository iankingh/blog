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
lastmod: 2026-12-18T20:39:48+08:00
---

用專案內的 Angular CLI 啟動服務、產生元件、執行測試與建置，從 outputPath 找到部署檔案。

<!--more-->

適用：Angular 20 的 standalone 專案。維護舊版 NgModule 專案時，請先依 CLI 主版本核對 Node.js 和 TypeScript 的相容範圍。

## 使用專案自己的 CLI

在已有專案且依賴安裝完成的目錄：

```bash
npx ng version
npx ng serve --port 4200
npx ng generate component features/tasks/task-list --dry-run
npx ng generate service core/task
npx ng build --configuration production
```

serve 持續運作，以 Ctrl+C 停止。dry-run 先列出變更，不寫檔；確認後拿掉才生成。component 檔名與 standalone 預設受 CLI major 影響，不照舊截圖硬改。

## 常用選項

`ng generate component`、service、pipe、directive 各有不同責任。舊 module 架構可用 module 與指定 module 選項，新 standalone 系統未必要建立 module。`--project`選 workspace 內專案，`--configuration`對應 angular.json 已存在設定，不是任意 Spring profile。

新版以 production configuration 替代早期常見的--prod 簡寫。測試用`npx ng test`，依 builder 支援的非監看引數在 CI 執行；沒有 lint target 時 ng lint 不會自動替你安裝 lint 工具。

## 確認與排錯

未知選項先用`npx ng build --help`與實際 CLI 版本文件，不安裝另一個全域 CLI 掩蓋。port 衝突先選未使用 port；不能以 serve 綁 0.0.0.0 就當正式部署。production 建置後檢查 outputPath 與 base-href，再測直接開子路徑，見[Tomcat 部署篇]({{< ref "/post/angular/AngularDeployTomcat.md" >}})。

升級以`npx ng update`列建議，再按官方跨版本指引逐 major 處理，保留 Git 可回復狀態與測試。這些 CLI 操作會改檔，先看 dry-run 與 diff 再確認結果。

## 延伸閱讀

- [按功能整理元件與目錄]({{< ref "/post/angular/AngularFileStructure.md" >}})

## 參考資料

- [Angular CLI](https://angular.dev/tools/cli)
- [ng build](https://angular.dev/cli/build)
- [ng generate](https://angular.dev/cli/generate)
- [Angular官網generate介紹](https://angular.io/cli/generate)
- [Angular 13 開發環境說明 (github.com)](https://gist.github.com/doggy8088/15e434b43992cf25a78700438743774a)
