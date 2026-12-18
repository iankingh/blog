---
title: "Angular CLI 專案結構：舊 NgModule 與新版差異"
date: 2020-07-05T19:02:31+08:00
draft: false
categories:
- "筆記"
tags:
- "Angular"
- "FrontEnd"
toc: true
description: "接手 Angular 專案，先從哪個檔案讀起？對照 NgModule 與 standalone 的啟動方式，找出入口、設定檔與元件。"
lastmod: 2026-12-18T23:49:52+08:00
---

接手 Angular 專案，先從哪個檔案讀起？對照 NgModule 與 standalone 的啟動方式，找出入口、設定檔與元件。

<!--more-->

適用：Angular 20 的 standalone 專案。維護舊版 NgModule 專案時，請先依 CLI 主版本核對 Node.js 和 TypeScript 的相容範圍。

## 認識目錄

| 路徑 | 責任 |
| --- | --- |
| angular.json | workspace、builder、build/serve 設定 |
| package.json / lockfile | 指令、依賴與可重現版本 |
| tsconfig*.json | TypeScript 與 Angular 編譯設定 |
| src/main.ts | bootstrap 入口 |
| src/index.html | HTML 殼與根元件 host |
| src/app | 應用元件、服務與路由 |
| public 或 src/assets | 依 CLI 版本設定的靜態資源 |
| node_modules | 安裝的依賴，不提交 |

Angular 舊 CLI 常生成 app.module.ts、polyfills.ts、karma.conf.js 與 tslint.json；新版可能生成 standalone app.config.ts、不同測試 builder 與檔名，不代表缺檔。TSLint 已是歷史工具，需 lint 時依專案選 ESLint 整合。

## 建立與檢查

確認 Node.js 版本與 Angular CLI 20 相容後，建立本系列的練習專案：

```bash
npx @angular/cli@20 new angular-note-lab --standalone --routing --style=css
cd angular-note-lab
npm start
# 確認首頁後按 Ctrl+C 停止開發伺服器，再執行下一行
npm run build
```

開啟終端機顯示的網址，確認畫面出現初始頁面。從 `src/main.ts` 找到 `bootstrapApplication` 載入的根元件。舊 NgModule 專案則從 `bootstrapModule` 找到啟動模組。建置後，依 `angular.json` 的 `outputPath` 找到實際包含 `index.html` 的目錄。

## 修改規則

只改 src 業務來源，不直接改 node_modules 產物。加套件讓 package 與 lock 一起更新；移動資料夾後修正 import 與路由。`.editorconfig`處理編輯器格式，不控制 HTTP／DB 編碼；`.gitignore`不會移除已追蹤秘密。

## Angular 建議閱讀順序

1. **找到入口**。完成本篇的啟動與建置，確認自己修改的是哪個根元件。
2. **加入功能**。在同一個 `angular-note-lab` 目錄[用 CLI 預覽要產生的檔案]({{< ref "/post/angular/AngularCLInotes.md" >}})，再看[如何依功能安排目錄]({{< ref "/post/angular/AngularFileStructure.md" >}})。
3. **練習表單**。用[兩種表單寫法]({{< ref "/post/angular/Angular-forms.md" >}})比較資料綁定、驗證與送出流程。
4. **部署與重整**。準備好建置產物後，依[Tomcat 部署篇]({{< ref "/post/angular/AngularDeployTomcat.md" >}})測試子路徑與重新整理。

如果安裝階段就卡住，先查[套件相依衝突]({{< ref "/post/angular/Angular-npm-Error.md" >}})。頁面啟動後才出現 `NullInjectorError`，再查[哪一層缺少 provider]({{< ref "/post/angular/Angular-NullInjectorError.md" >}})。

## 參考資料

- [Angular workspace](https://angular.dev/reference/configs/workspace-config)
- [版本相容](https://angular.dev/reference/versions)
- [Angular 安裝](https://angular.dev/installation)
- [EditorConfig](https://editorconfig.org/)
- [Karma - Spectacular Test Runner for Javascript (karma-runner.github.io)](https://karma-runner.github.io/latest/index.html)
- [Angular CLI 7.3 使用 ES2015 的 nomodule 屬性載入 Polyfills 函式庫 | The Will Will Web (miniasp.com)](https://blog.miniasp.com/post/2019/02/03/Angular-CLI-73-Use-ES2015-nomodule-load-polyfills)
