---
title: "Compodoc：產生 Angular 技術文件與檢查輸出"
date: 2020-07-20T16:17:45+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "用 Compodoc 產生 Angular 文件，指定 tsconfig 和掃描範圍，檢查元件與註解是否出現在輸出中。"
lastmod: 2026-12-22T20:05:28+08:00
---

用 Compodoc 產生 Angular 文件，指定 tsconfig 和掃描範圍，檢查元件與註解是否出現在輸出中。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 安裝與產生

在既有 Angular 專案安裝與該專案相容的版本，並儲存 lockfile：

```bash
npm install --save-dev @compodoc/compodoc
npx compodoc -p tsconfig.app.json -d documentation
npx compodoc -s -d documentation -r 8888
```

`-p`指定 TypeScript 專案檔，不是「產生」開關；`-d`指定輸出目錄、`-s`啟動文件預覽伺服器、`-r`指定 port。若 workspace 的 tsconfig 僅有 references 或沒有來源，先選真正包含 app 檔案的配置，按安裝版本`npx compodoc --help`確認。

## 用註解說明服務與方法

```typescript
import { Injectable } from '@angular/core';
/** 提供本地問候文字，不發出網路請求。 */
@Injectable({ providedIn: 'root' })
export class HelloService {
  /** @param userName 要顯示的名稱 @returns 問候字串 */
  hello(userName: string): string { return `你好 ${userName}`; }
}
```

使用 `@Injectable()` 宣告服務。TypeScript 已有型別，不必在每個 param 重複手寫容易失真的型別。

## 確認與限制

文件網站應包含 `HelloService`、方法與說明，點連結能檢視相應結構。若缺服務先查 tsconfig.include/exclude 和工具解析錯誤。coverage 只表示有沒有註解，不能證明內容正確；介面 HTTP 契約還需 OpenAPI 等獨立文件。

產物可能含內部路徑、路由及程式碼，不無條件公開到網路。升級 Angular 後核對 Compodoc 支援，不要用全域未知版本產生與 CI 不同的文件。

## 延伸閱讀

- [釐清文件中的模組與目錄邊界]({{< ref "/post/angular/AngularBsN02.md" >}}#features)

## 參考資料

- [Compodoc CLI](https://compodoc.app/guides/options.html)
- [Compodoc installation](https://compodoc.app/guides/installation.html)
- [Angular 工具篇之檔案管理 | 前端修仙之路](https://semlinker.com/ng-compodoc-intro/)
- [Angular #10 Angular Documentation](https://tpu.thinkpower.com.tw/tpu/articleDetails/864)
- [Javascript檔案註解規則使用方式@use JSDoc - ucamc（舊連結回傳 404）](https://www.ucamc.com/e-learning/javascript/250-javascript-use-jsdoc)
- [你寫的檔案別人看得懂嗎？：compodoc | Jonny Huang 的學習筆記 (jonny-huang.github.io)](https://jonny-huang.github.io/angular/training/23_compodoc/)
