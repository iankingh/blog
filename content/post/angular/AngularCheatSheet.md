---
title: "Angular 小抄：模板、生命週期、DI 與路由"
date: 2020-11-06T22:11:38+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "從元件、範本到路由，快速查閱 Angular 常用語法，並把路由設定接到實際畫面。"
lastmod: 2026-12-18T20:39:48+08:00
---

從元件、範本到路由，快速查閱 Angular 常用語法，並把路由設定接到實際畫面。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 快速對照

| 需求 | API／寫法 | 注意事項 |
| --- | --- | --- |
| 顯示文字 | `{{ value }}` | 不當作 HTML 執行 |
| 屬性／事件 | `[disabled]` / `(click)` | 分別為資料與事件方向 |
| 表單雙向繫結 | `[(ngModel)]` | 需 FormsModule，form 內需 name |
| 資料初始化 | ngOnInit | 不保證子檢視已完成 |
| DOM／子檢視 | ngAfterViewInit | 避免在此無條件修改造成檢查錯誤 |
| 清理 | ngOnDestroy／DestroyRef | timer、listener 與 subscription 都需處理 |
| 共用服務 | providedIn:root | provider 層級影響實例範圍 |

新控制流@for 需 track 穩定鍵；舊*ngFor 的 trackBy 同樣為節點識別。Signal 適合響應式狀態，RxJS 適合非同步流，兩者可互通但不能混稱同一 API。

## 最小路由

假設已有 HomeComponent、AboutComponent，app.routes.ts：

```typescript
import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { AboutComponent } from './about.component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
```

app.config providers 加入 provideRouter(routes)，根元件 imports 加入 RouterLink/RouterOutlet。模板：

```html
<a routerLink="/">首頁</a> <a routerLink="/about">關於</a>
<router-outlet />
```

點關於顯示對應元件，瀏覽器返回回首頁。前端 guard 不是後端權限；HttpClient 請求需獨立配置 provider 與錯誤處理。

## 原版本差異

舊`Http`改 HttpClient，TSLint 與--prod 是歷史情境，standalone 不一定有 AppModule。RxJS 訂閱應清理、HTTP 用可取消／可組合的流，不把每個 subscribe 巢狀在另一個裡。這是查詢小抄，完整操作見表單、CLI 與部署各篇。

## 延伸閱讀

- [比較兩種表單]({{< ref "/post/angular/Angular-forms.md" >}})

## 參考資料

- [模板](https://angular.dev/guide/templates)
- [生命週期](https://angular.dev/guide/components/lifecycle)
- [路由](https://angular.dev/guide/routing)
- [RxJS interop](https://angular.dev/ecosystem/rxjs-interop)
- [Sunil Joshi 的 Angular Cheat Sheet](https://dev.to/suniljoshi19/angular-cheat-sheet-46bo?fbclid=IwAR1hL9OTHVIthSFCqOH4pGuMK3447-ru5vPxKT-EI4AAOyGoLAJ3iiQ7K8I)
- [在 Windows 使用 VS Code 開發 Angular 的快速鍵](https://gist.github.com/doggy8088/7f148e6288cdd8a3588f0ebbd57735ef?fbclid=IwAR2vPjd4AFcPZFHW_74n43bL5eQ-420yFGbntB-mTNoftuTPIOfjScgVddw)
