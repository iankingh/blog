---
title: "Angular 表單實戰：Template-driven 與 Reactive Forms"
date: 2021-06-24T14:00:58+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "FrontEnd"
toc: true
draft: false
description: "先用 ngModel 做一個姓名表單，再用有型別的 FormGroup 驗證姓名與電子郵件。比較兩種做法的欄位狀態、送出與重設行為。"
lastmod: 2026-12-22T19:58:26+08:00
---

先用 ngModel 做一個姓名表單，再用有型別的 FormGroup 驗證姓名與電子郵件。比較兩種做法的欄位狀態、送出與重設行為。

<!--more-->

適用：Angular 20 的 standalone 專案。若手邊是 NgModule 專案，文末列出匯入方式的差異。

## 怎麼選擇表單

| 考量 | 範本驅動表單（Template-driven） | 回應式表單（Reactive Forms） |
| --- | --- | --- |
| 欄位從哪裡定義 | 在 HTML 範本用 `ngModel` 綁定屬性 | 在 TypeScript 明確建立 `FormControl` |
| 驗證寫在哪裡 | 在欄位上標示 `required` 等規則 | 在建立控制項時指定驗證器 |
| 適合的情境 | 一兩個欄位、規則簡單的表單 | 多欄位、跨欄位驗證、動態清單或需要獨立測試的模型 |

## 共用練習環境

先依[Angular CLI 專案結構的「建立與檢查」]({{< ref "/post/angular/AngularBsN02.md" >}})建立 standalone 專案，確認首頁能開啟。兩個範例各自使用一份 `AppComponent`，請依序替換同一個檔案。

1. 將選定的範例存成 `src/app/app.component.ts`。
2. 若 CLI 產生的是 `app.ts` 與 `App`，在 `src/main.ts` 改從 `./app/app.component` 匯入 `AppComponent`，以 `bootstrapApplication(AppComponent, appConfig)` 啟動。保留原有的 `appConfig` 與錯誤處理。
3. 執行 `npm start`，開啟終端機顯示的網址。更換範例後，確認畫面上的欄位也跟著改變。

## 範本驅動表單

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root', standalone: true, imports: [FormsModule],
  template: `
    <form #form="ngForm" (ngSubmit)="submit()">
      <label>名稱 <input name="name" [(ngModel)]="name" required #field="ngModel"></label>
      @if (field.invalid && field.touched) { <p>名稱不可空白</p> }
      <button [disabled]="form.invalid">送出</button>
    </form>
    <p>{{ result }}</p>`
})
export class AppComponent {
  name = '';
  result = '';
  submit(): void { this.result = this.name.trim() ? `你好 ${this.name.trim()}` : '請輸入有效名稱'; }
}
```

第一次開啟時無法送出。輸入 `Ian` 後送出，應看到「你好 Ian」。只輸入空格時，`required` 可能仍通過，所以 `submit` 會再用 `trim()` 檢查。正式服務也要在後端驗證。

在 `form` 裡使用 `ngModel` 時，`name` 讓欄位能註冊到 `ngForm`。若欄位不屬於表單模型，可指定獨立控制項。用 `touched` 或 `dirty` 決定何時顯示錯誤，避免讀者剛開啟頁面就看到整排警告。

## Reactive Forms

這次加入電子郵件。`FormControl` 管理單一欄位，`FormGroup` 依名稱組合欄位，欄位數量會變動時可使用 `FormArray`。

```typescript
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-root', standalone: true, imports: [ReactiveFormsModule],
  template: `<form [formGroup]="form" (ngSubmit)="submit()">
    <label>名稱 <input formControlName="name"></label>
    @if (form.controls.name.touched && form.controls.name.invalid) {
      <p>名稱至少要有一個非空白字元</p>
    }
    <label>Email <input formControlName="email" type="email"></label>
    @if (form.controls.email.touched && form.controls.email.invalid) {
      <p>請輸入有效的電子郵件地址</p>
    }
    <button [disabled]="form.invalid">送出</button>
  </form><p>{{ result }}</p>`
})
export class AppComponent {
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] })
  });
  result = '';
  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    this.result = JSON.stringify(this.form.getRawValue());
  }
}
```

空表單不能送出。先輸入幾個空格，再移開焦點，確認姓名欄有錯誤提示。`required` 檢查空值，`pattern(/\S/)` 則要求至少一個非空白字元。輸入 `Ian` 與 `bad` 後移開焦點，確認電子郵件欄的提示。改為 `ian@example.test` 後送出，應看到包含姓名與信箱的 JSON。格式正確仍需另外確認信箱歸屬。

`nonNullable` 讓 `reset()` 回到初始字串。`getRawValue()` 也包含停用的欄位，選用前要確定哪些資料應該送出。`setValue` 要求完整結構，只更新部分欄位可用 `patchValue`。

## 維護既有表單

- NgModule 專案在宣告元件的模組匯入 `FormsModule` 或 `ReactiveFormsModule`。舊範本使用 `*ngIf` 時也要確認 `CommonModule` 可用。
- 同一個輸入欄位避免混用 `ngModel` 與 `formControlName`。本文的回應式範例採用 Reactive Forms API。
- 訂閱 `valueChanges` 時，可用 `takeUntilDestroyed` 管理生命週期。即時搜尋還要處理防抖與取消舊請求。

## 延伸閱讀

- [排查表單服務找不到 provider 的原因]({{< ref "/post/angular/Angular-NullInjectorError.md" >}})

## 參考資料

- [Template-driven forms](https://angular.dev/guide/forms/template-driven-forms)
- [表單驗證](https://angular.dev/guide/forms/form-validation)
- [Reactive Forms](https://angular.dev/guide/forms/reactive-forms)
- [Typed Forms](https://angular.dev/guide/forms/typed-forms)
- [Forms比較](https://angular.dev/guide/forms)
- [Angular 舊版 API 文件：FormControl](https://angular.io/api/forms/FormControl)
