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
description: "從 main.ts 找到 Angular 的啟動入口，對照 NgModule 與 standalone，再以任務清單示範如何依功能安排元件和服務。"
lastmod: 2026-12-22T19:58:26+08:00
---

從 main.ts 找到 Angular 的啟動入口，對照 NgModule 與 standalone，再以任務清單示範如何依功能安排元件和服務。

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

## 依功能安排目錄 {#features}

只有任務清單時，元件、型別與 API 服務可以直接放在 `src/app/tasks/`。等到加入個人資料、登入等功能，再考慮下面的分組。以後修改任務的欄位，只要打開 `tasks/` 就能找到同一次改動會碰到的程式。

```text
src/app/
  app.component.ts
  app.config.ts
  app.routes.ts
  core/
    auth/
    http/
  shared/
    ui/
  features/
    tasks/
      task.routes.ts
      task-list.component.ts
      task-api.service.ts
      task.model.ts
    profile/
      profile.component.ts
```

檔名是示意，請跟著現有專案的命名方式。若 CLI 產生 `app.ts`，不需要為了符合這張圖而改名。

- **功能目錄**收納同一個使用情境的畫面、路由與資料存取。只有任務頁面用到的服務就留在 `tasks/`。
- **shared** 放跨功能且不依賴特定業務的元件，例如通用按鈕。若它需要匯入 `tasks/`，先檢查能否改由呼叫端傳入資料。
- **core** 放整個應用程式共用的服務，例如登入狀態或 HTTP 攔截器。

拆目錄本身不會產生延遲載入的程式包。若要到開啟任務頁才載入程式，使用路由的 `loadComponent` 或 `loadChildren` 搭配動態匯入。重新建置後，在瀏覽器 Network 面板比較首次開啟首頁與切到任務頁的請求。若有預先載入策略，也要一起考慮。

## 修改規則

只改 src 業務來源，不直接改 node_modules 產物。加套件讓 package 與 lock 一起更新；移動資料夾後修正 import 與路由。`.editorconfig`處理編輯器格式，不控制 HTTP／DB 編碼；`.gitignore`不會移除已追蹤秘密。

## Angular 建議閱讀順序

1. **找到入口**。完成本篇的啟動與建置，確認自己修改的是哪個根元件。
2. **加入功能**。在同一個 `angular-note-lab` 目錄[用 CLI 預覽要產生的檔案]({{< ref "/post/angular/AngularCLInotes.md" >}})，再依[功能目錄範例](#features)放置檔案。
3. **練習表單**。用[兩種表單寫法]({{< ref "/post/angular/Angular-forms.md" >}})比較資料綁定、驗證與送出流程。
4. **部署與重整**。準備好建置產物後，依[Tomcat 部署篇]({{< ref "/post/angular/AngularDeployTomcat.md" >}})測試子路徑與重新整理。

如果安裝階段就卡住，先查[套件相依衝突]({{< ref "/post/angular/Angular-npm-Error.md" >}})。頁面啟動後才出現 `NullInjectorError`，再查[哪一層缺少 provider]({{< ref "/post/angular/Angular-NullInjectorError.md" >}})。

## 參考資料

- [Angular workspace](https://angular.dev/reference/configs/workspace-config)
- [版本相容](https://angular.dev/reference/versions)
- [Angular 安裝](https://angular.dev/installation)
- [Angular Style Guide](https://angular.dev/style-guide)
- [延遲載入路由](https://angular.dev/guide/routing/define-routes)
- [EditorConfig](https://editorconfig.org/)
- [Karma - Spectacular Test Runner for Javascript (karma-runner.github.io)](https://karma-runner.github.io/latest/index.html)
- [Angular CLI 7.3 使用 ES2015 的 nomodule 屬性載入 Polyfills 函式庫 | The Will Will Web (miniasp.com)](https://blog.miniasp.com/post/2019/02/03/Angular-CLI-73-Use-ES2015-nomodule-load-polyfills)
- [Angular - Router tutorial: tour of heroes](https://angular.io/guide/router-tutorial-toh)
- [Angular - Guidelines for creating NgModules](https://angular.io/guide/module-types)
- [Angular 4 File Structure | John Wu's Blog](https://blog.johnwu.cc/article/angular-4-file-structure.html)
- [為中大型的Angular專案設計專案結構. 最近有一個新專案要用 Angular 8開發，因為之前開發的都是以傳統C#… | by Tim Tsai | Medium](https://medium.com/@sky22357168/angular-8-file-structure-6cda90142ba4)
