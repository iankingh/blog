---
title: "Angular npm 安裝錯誤：peer dependency 診斷"
date: 2021-07-04T18:05:34+08:00
categories:
 - "技術"
tags:
 - "Angular"
 - "npm"
toc: true
draft: false
description: "Angular 專案裝不起套件時，從 npm 的錯誤訊息核對 Node.js、Angular 與 TypeScript 的相容版本。"
lastmod: 2026-12-22T19:58:26+08:00
---

Angular 專案裝不起套件時，從 npm 的錯誤訊息核對 Node.js、Angular 與 TypeScript 的相容版本。

<!--more-->

適用：Angular 20 的 standalone 專案。維護舊版 NgModule 專案時，請先依 CLI 主版本核對 Node.js 和 TypeScript 的相容範圍。

## 先保留錯誤與環境

```bash
node --version
npm --version
# 已安裝專案相依套件時，再查本機 CLI 和實際依賴樹
npx --no-install ng version
npm ls @angular/core @angular/cli typescript
npm explain typescript
```

若第一次安裝就失敗，先從 `package.json` 和鎖檔查版本。`npm ls` 看到的可能只是尚未裝完的依賴樹。

例如，`ERESOLVE` 指向 TypeScript 5.9 時，還需要知道 Angular 的次版本。依[官方相容表](https://angular.dev/reference/versions)，Angular 20.0、20.1 要求 TypeScript 5.8 以上且低於 5.9，20.2、20.3 則放寬到低於 6.0。同一個 5.9 在前一組會衝突，在後一組則符合這項條件。

## 處理順序

先核對 package.json 與官方相容表，選可相容的套件版本或按 ng update 路線升級。lockfile 與 package.json 一致時用 npm ci；npm install 更新依賴圖，可能改 lockfile。不要為了「乾淨」一開始就刪 lockfile，否則難以追查差異。

`--legacy-peer-deps`忽略 peer contract，`--force`容許多種衝突，不應作長期預設。若暫時為診斷使用，記錄原因並重新建立相容依賴圖後移除。

## 其他錯誤

EACCES 檢查套件目錄權限，不用 sudo 全域 install 修復一切；ECONNRESET/TLS 錯誤查 proxy、registry 與 CA，不關 strict-ssl。`npm cache verify`檢查快取，只有證據指向快取損壞才清理。

確認修正以 npm ci、專案 build 及測試為準，不只 install 成功。網路服務／private registry 錯誤要留去識別化日誌與 HTTP 狀態，token 不貼公開。

## 延伸閱讀

- [了解套件鎖檔中的 registry 網址]({{< ref "/post/node/npm-omit-lockfile-registry-resolved.md" >}})

## 參考資料

- [Angular 版本表](https://angular.dev/reference/versions)
- [Angular 更新](https://angular.dev/update-guide)
- [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci)
- [npm explain](https://docs.npmjs.com/cli/v11/commands/npm-explain)
