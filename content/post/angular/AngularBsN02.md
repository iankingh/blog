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
lastmod: 2026-12-18T20:39:48+08:00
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

選定相容 Node 與 CLI major 後，例如歷史練習 Angular20：

```bash
npx @angular/cli@20 new angular-note-lab --standalone --routing --style=css
cd angular-note-lab
npm start
npm run build
```

以終端顯示地址開啟，應看到初始 app；build 輸出依 angular.json 的 outputPath，別假設永遠 dist/project 根層。入口的 bootstrapApplication 與 App 元件需配對，NgModule 則是 bootstrapModule。

## 修改規則

只改 src 業務來源，不直接改 node_modules 產物。加套件讓 package 與 lock 一起更新；移動資料夾後修正 import 與路由。`.editorconfig`處理編輯器格式，不控制 HTTP／DB 編碼；`.gitignore`不會移除已追蹤秘密。

## 延伸閱讀

- [用 CLI 開發與建置]({{< ref "/post/angular/AngularCLInotes.md" >}})

## 參考資料

- [Angular workspace](https://angular.dev/reference/configs/workspace-config)
- [版本相容](https://angular.dev/reference/versions)
- [Angular 安裝](https://angular.dev/installation)
- [EditorConfig](https://editorconfig.org/)
- [Karma - Spectacular Test Runner for Javascript (karma-runner.github.io)](https://karma-runner.github.io/latest/index.html)
- [Angular CLI 7.3 使用 ES2015 的 nomodule 屬性載入 Polyfills 函式庫 | The Will Will Web (miniasp.com)](https://blog.miniasp.com/post/2019/02/03/Angular-CLI-73-Use-ES2015-nomodule-load-polyfills)
