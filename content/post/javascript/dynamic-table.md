---
title: "JavaScript 動態表格實作：陣列渲染、關鍵字搜尋與空結果處理"
date: 2021-03-16T09:55:35+08:00
draft: false
categories:
 - "筆記"
tags:
 - "JavaScript"
toc: true
description: "把陣列資料放進表格，保留代碼前導零，逐欄搜尋並顯示符合筆數。即使名稱包含尖括號，也能原樣顯示。"
lastmod: 2026-12-18T23:49:52+08:00
---

表格第一列的代碼是 `001`，名稱是「營火機構」。搜尋「營火」應該找到它，但搜尋「1營」呢？如果把整列的文字連起來，兩個欄位的交界也會被當成關鍵字。這次我們逐欄比對，讓符合條件的資料整列顯示。

<!--more-->

適用於現代瀏覽器。把下面的完整範例存成 `index.html`，透過本機 HTTP 服務開啟。資料是虛構的練習機構，無須連接 API。

## 完整頁面

```html
<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>機構搜尋</title>
</head>
<body>
  <label>代碼或名稱 <input id="query" type="search"></label>
  <p id="status" role="status"></p>
  <table>
    <caption>練習機構</caption>
    <thead><tr><th scope="col">代碼</th><th scope="col">名稱</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
  <script>
    const banks = [
      { code: '001', name: '營火機構' },
      { code: '002', name: '<示例機構>' },
      { code: '003', name: 'Vue 學堂' }
    ];
    const body = document.querySelector('#rows');
    const input = document.querySelector('#query');
    const statusText = document.querySelector('#status');

    for (const bank of banks) {
      const row = document.createElement('tr');
      for (const value of [bank.code, bank.name]) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      }
      body.append(row);
    }

    function filter() {
      const query = input.value.trim().toLowerCase();
      let count = 0;
      for (const row of body.rows) {
        const matched = Array.from(row.cells).some(cell =>
          cell.textContent.toLowerCase().includes(query)
        );
        row.hidden = !matched;
        if (matched) count++;
      }
      statusText.textContent = count
        ? `顯示 ${count} / ${body.rows.length} 筆`
        : '沒有符合的機構';
    }

    input.addEventListener('input', filter);
    filter();
  </script>
</body>
</html>
```

## 從陣列建立表格

機構代碼用字串儲存，才能保留 `001` 的兩個前導零。每筆資料先建立一個 `tr`，再依表頭順序取出 `code` 和 `name`。即使 API 回傳物件的欄位順序不同，代碼也會留在第一欄。

用 `textContent` 填入文字，第二列會原樣顯示 `<示例機構>`。如果改用 `innerHTML` 拼接資料，瀏覽器會把內容當成 HTML 解析。`caption` 說明表格用途，`scope="col"` 標出每一欄的表頭。

## 搜尋語意與限制

每次輸入都會觸發 `input` 事件。`some` 只要找到一格包含完整關鍵字，就保留整列。把 `hidden` 設在 `tr` 上，可以讓代碼與名稱一起顯示或隱藏。`role="status"` 讓使用輔助技術的讀者也能得知筆數變化。

| 輸入 | 預期結果 |
| --- | --- |
| `001` | 顯示營火機構，代碼仍為 `001` |
| `vue` | 顯示 Vue 學堂，忽略英文字母大小寫 |
| `1營` | 顯示「沒有符合的機構」，不把代碼和名稱串起來搜尋 |
| `示例` | 顯示第 2 列，名稱保留尖括號 |
| 清空或只輸入空白 | 恢復 3 筆，表頭始終保留 |

`trim()` 只移除頭尾空白。輸入「001 營火」仍是一整段文字，沒有任何單一欄位包含這段文字。如果要讓使用者同時指定代碼和名稱，可以改用兩個輸入欄，各自比對對應的欄位。

## 資料與更新

重新載入資料時，先核對欄位，再用 `DocumentFragment` 組好新列，以 `body.replaceChildren(fragment)` 取代舊列，最後再呼叫 `filter()` 套用目前的查詢。資料量大時，每次輸入都掃描全部列會增加延遲，可依實際筆數評估延後搜尋、分頁或伺服器端查詢。

## 延伸閱讀

- [從 JSON 建立下拉選單並取得選取結果]({{< ref "/post/javascript/select-JsonList.md" >}})

## 參考資料

- [createElement](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)
- [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- [HTML table](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table)
- [hidden](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden)
- [input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event)
- [String.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes)
- [G. T. Wang：JavaScript 表格篩選教學](https://blog.gtwang.org/web-development/light-javascript-table-filter-tutorial/)
