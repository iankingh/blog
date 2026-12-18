---
title: "Angular 部署 Tomcat：base href、靜態檔與子路徑"
date: 2020-09-25T20:40:28+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "Tomcat"
toc: true
draft: false
description: "Angular 部署到 Tomcat 後，為什麼按連結正常，重新整理卻出現 404？從建置路徑、路由模式和 API 回應找原因。"
lastmod: 2026-12-18T20:39:48+08:00
---

Angular 部署到 Tomcat 後，為什麼按連結正常，重新整理卻出現 404？從建置路徑、路由模式和 API 回應找原因。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 建置與放置

原部署情境為 Tomcat9、Angular CLI 專案，部署路徑假設`/task-app/`：

```bash
npx ng build --configuration production --base-href /task-app/
```

檢視 angular.json 的 outputPath，新 builder 可能輸出到`dist/專案/browser/`。把**含 index.html 的目錄內容**放 Tomcat 的 webapps/task-app，不再套一層 browser。靜態 SPA 本身不需要 Java Servlet 程式才能顯示。

## 路由策略

首次開啟 `/task-app/` 應正常；history 模式直接開 `/task-app/about` 時 Tomcat 會尋找該資源，可能 404。可選 hash 策略：在 standalone `provideRouter(routes, withHashLocation())`，或舊 RouterModule.forRoot(routes,{useHash:true})。這讓網址變為`/task-app/#/about`，不用伺服器 fallback。

若需 history，設定該應用專用 rewrite／forward 到 index.html，並排除 JS、CSS、圖片及 API。不要在全站把所有 404 都映到 index.html，否則缺資源得到 200 HTML、API 錯誤被掩蓋。單純 error-page 可能保留 404 狀態且不同容器行為，需檢查 Network 而非只看頁面。

## 驗收順序

1. 清除舊建置殘留，用新 bundle 完整替換同一應用，避免 index 與 hash 檔版本不一致。
2. 首頁、點連結、直接開子路徑、重新整理與返回鍵都測。
3. Network 確認 JS/CSS 的 MIME 與 200 回應，不是登入頁或 HTML fallback。
4. API 以實際 base URL 測，核對 CORS、proxy 與認證；開發 server 的 proxy 不會跟著 dist 部署。

Tomcat 服務安裝、管理帳號與 Java 版本是容器維運，參考 Tomcat 系列，不為靜態站修改所有 server.xml 的 Host。production 與本機環境檔都是前端公開資訊，不放密碼。

## 延伸閱讀

- [確認 Tomcat 的應用路徑與上傳限制]({{< ref "/post/server/tomcat/tomcatSetserverxml.md" >}})

## 參考資料

- [Angular 部署](https://angular.dev/tools/cli/deployment)
- [Angular Hash 路由](https://angular.dev/api/router/withHashLocation)
- [Tomcat deployment](https://tomcat.apache.org/tomcat-9.0-doc/deployer-howto.html)
- [Angular - Deployment](https://angular.io/guide/deployment)
- [Apache Tomcat 9 (9.0.59) - Windows Service How-To](https://tomcat.apache.org/tomcat-9.0-doc/windows-service-howto.html)
- [maven - Url rewriting Angular 4 on tomcat 8 server - Stack Overflow](https://stackoverflow.com/questions/51042875/url-rewriting-angular-4-on-tomcat-8-server)
- [`<base href="/">` 與 `<base href="./">` 的差別？- General - 臺灣 Angular 技術論壇](https://forum.angular.tw/t/topic/881/12)
- [如何將 Angular 2 含有路由機制的 SPA 網頁應用程式部署到 IIS 網站伺服器 | The Will Will Web (miniasp.com)](https://blog.miniasp.com/post/2017/01/17/Angular-2-deploy-on-IIS)
