---
title: "Angular NullInjectorError：定位缺少的 provider"
date: 2020-10-27T21:28:57+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "Angular 出現 NullInjectorError 時，從錯誤訊息找出缺少的服務，再對照兩種專案架構檢查 HttpClient 的註冊位置。"
lastmod: 2026-12-18T20:39:48+08:00
---

Angular 出現 NullInjectorError 時，從錯誤訊息找出缺少的服務，再對照兩種專案架構檢查 HttpClient 的註冊位置。

<!--more-->

適用：Angular 20 的 standalone 專案。維護舊版 NgModule 專案時，請先依 CLI 主版本核對 Node.js 和 TypeScript 的相容範圍。

## 讀出缺少的依賴

`NullInjectorError: No provider for X`表示目前 injector 找不到 X 的 provider，不是單純忘記 import 檔案。閱讀錯誤中的依賴鏈，找最末端缺少的 token；不要把整串所有服務都塞進 providers。

一般應用服務可使用：

```typescript
import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class GreetingService {
  hello(): string { return '你好，冒險者'; }
}
```

元件以 constructor 注入或 inject(GreetingService)。放 root 會共享一份；放 component.providers 每個元件子樹可有不同實例，改動範圍會改變狀態共享。

## HttpClient 常見情境

Angular20 的 app.config.ts：

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = { providers: [provideHttpClient()] };
```

NgModule 舊專案使用對應版本的 HttpClientModule。把 HttpClient 匯入 TypeScript 不會自動註冊 provider。測試需提供測試 HTTP provider，不能只因正式入口已設定就假設 TestBed 也有。

## 原 Angular 4 的 CustomPipe 情境

原筆記遇到的是注入 `CustomPipe`。`declarations`／`exports` 讓 NgModule 模板能使用 pipe，並不等於替 constructor 注入註冊 provider；standalone 的 `imports` 也有相同區別。如果只在模板轉換文字，使用 pipe 即可，不必注入。確實需要在方法內呼叫時，可提供相同類別：

```typescript
import { Component, Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'trimText', standalone: true })
export class CustomPipe implements PipeTransform {
  transform(value: string): string { return value.trim(); }
}
@Component({
  selector: 'app-pipe-demo', standalone: true,
  imports: [CustomPipe], providers: [CustomPipe],
  template: `<p>{{ label | trimText }}</p>`
})
export class PipeDemoComponent {
  label = ' Ian ';
  constructor(private readonly pipe: CustomPipe) {}
  normalized(): string { return this.pipe.transform(this.label); }
}
```

Angular 4 的 NgModule 專案改在合適的元件或 module 設定 `providers: [CustomPipe]`；該版本不支援上例的 standalone 設定。若同一轉換被多處程式使用，抽成純函式或 service 通常更容易測試。

## 確認修正

執行原本出錯操作，確認服務方法回應與沒有注入錯誤，再測元件銷毀重建是否取得預期實例。若注入 interface，TypeScript 型別執行期不存在，改用 InjectionToken 並指定 useValue／useFactory。迴圈依賴是不同問題，不要以重複 provider 掩蓋。

## 延伸閱讀

- [把 Angular 部署到 Tomcat]({{< ref "/post/angular/AngularDeployTomcat.md" >}})

## 參考資料

- [依賴注入](https://angular.dev/guide/di)
- [HTTP 設定](https://angular.dev/guide/http/setup)
- [NG0201](https://angular.dev/errors/NG0201)
- [No Provider for CustomPipe - angular 4 - Stack Overflow](https://stackoverflow.com/questions/46299952/no-provider-for-custompipe-angular-4)
- [Angular依賴注入的一個常見錯誤NullInjectorError,No provider for XXX - 雲+社群 - 騰訊雲 (tencent.com)](https://cloud.tencent.com/developer/article/1700456)
