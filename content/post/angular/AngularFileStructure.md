---
title: "Angular 目錄設計：依功能分組與共用邊界"
date: 2020-08-03T09:18:12+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "小型 Angular 專案何時該拆目錄？對照兩種專案規模，依功能安排元件、服務與共用程式。"
lastmod: 2026-12-18T20:39:48+08:00
---

小型 Angular 專案何時該拆目錄？對照兩種專案規模，依功能安排元件、服務與共用程式。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 建議起點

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

這是責任分組示意，不是 CLI 必然產生的完整專案。小專案可直接把相關檔案放同一 feature，需求變多再拆；不必第一天建立所有空目錄。NgModule 系統可在 features 中放 feature module，standalone 使用 routes 與 component 組成。

## 與原技術分組比較

只按 components/services/models 分全站目錄，初學容易找到型別，但一個功能會分散多處；依功能分組讓同一需求的 UI、API 與型別一起維護。shared 只放多處使用且無業務繫結的 UI／utility；core 放應用層服務，不把所有無處可放的檔案堆入兩者。

## 依賴與載入

feature 可依賴 shared/core，但 shared 不反向依賴 feature。route 以 loadComponent 或 loadChildren 延遲載入，驗證實際 bundle 而非僅看資料夾名；把所有 service 預先 import 到 root 可能影響拆包。path alias 需同步 tsconfig 與工具設定，不能只改 import 字串。

移動檔案後確認 CLI build、路由、測試與迴圈引用。Angular 不是傳統伺服器 MVC，component/template/service 責任可以比較，但不能把資料夾命名當成架構正確的保證。部署細節在 Tomcat 篇，目錄設計不應包含硬編碼 production 機器路徑。

## Build 與部署的位置

原筆記同時列出 build 和部署，這兩步仍保留在架構決策中。先在 workspace root 執行 `ng build --configuration production`，輸出位置看 angular.json 的 builder 與 outputPath；新版 application builder 可在輸出下另有 browser 子目錄，不把所有版本都寫成同一路徑。

靜態檔需由 HTTP 主機服務，SPA 的深層路由重整要回 index.html，而靜態資源不存在時仍應正確回 404。Tomcat 的 context path／base href 與伺服器 fallback 見[部署篇]({{< ref "/post/angular/AngularDeployTomcat.md" >}})。依 feature 分目錄不會自行產生 lazy bundle，路由仍要明確使用動態匯入。

## 延伸閱讀

- [在練習專案加入表單]({{< ref "/post/angular/Angular-forms.md" >}})

## 參考資料

- [Angular Style Guide](https://angular.dev/style-guide)
- [延遲載入路由](https://angular.dev/guide/routing/define-routes)
- [Angular - Router tutorial: tour of heroes](https://angular.io/guide/router-tutorial-toh)
- [Angular - Guidelines for creating NgModules](https://angular.io/guide/module-types)
- [Angular 4 File Structure | John Wu's Blog](https://blog.johnwu.cc/article/angular-4-file-structure.html)
- [為中大型的Angular專案設計專案結構. 最近有一個新專案要用 Angular 8開發，因為之前開發的都是以傳統C#… | by Tim Tsai | Medium](https://medium.com/@sky22357168/angular-8-file-structure-6cda90142ba4)
