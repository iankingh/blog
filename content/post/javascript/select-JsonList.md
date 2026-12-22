---
title: "JavaScript JSON 下拉選單：解析、選項與選取結果"
date: 2021-03-16T10:04:40+08:00
draft: false
categories:
 - "筆記"
tags:
 - "JavaScript"
toc: true
description: "從 JSON 產生機構下拉選單，檢查資料格式、加入預設選項，讀取使用者選中的值。"
lastmod: 2026-12-22T20:07:04+08:00
---

從 JSON 產生機構下拉選單，檢查資料格式、加入預設選項，讀取使用者選中的值。

<!--more-->

適用：支援 ES2015 以上的現代瀏覽器。HTML 範例存成獨立檔案，以本地 HTTP 服務開啟；程式碼僅供讀者複製，不在部落格頁面執行。

## 完整頁面

原資料是當時銀行清單，可能有拼字與現行名稱差異；這裡用虛構資料說明操作，不當權威名單。

```html
<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>JSON 選單</title>
<label>選擇機構 <select id="bank"><option value="">請選擇</option></select></label>
<p id="result" role="status">尚未選擇</p>
<script>
const raw = '[{"code":"001","name":"營火機構"},{"code":"002","name":"山城機構"}]';
const select = document.querySelector('#bank');
const result = document.querySelector('#result');
try {
  const records = JSON.parse(raw);
  if (!Array.isArray(records) || !records.every(x => x && typeof x.code === 'string' && typeof x.name === 'string')) {
    throw new Error('清單格式不正確');
  }
  for (const record of records) {
    const option = document.createElement('option');
    option.value = record.code;
    option.textContent = record.name;
    select.append(option);
  }
  select.addEventListener('change', () => {
    result.textContent = select.value ? `已選：${select.value} ${select.selectedOptions[0].textContent}` : '尚未選擇';
  });
} catch (error) {
  select.disabled = true;
  result.textContent = error.message;
}
</script></html>
```

選擇「山城機構」時，畫面應顯示「已選：002 山城機構」。改回「請選擇」，提示應恢復成「尚未選擇」。

試著把第二筆的 `"code":"002"` 改成 `"code":2`。程式會停用選單並顯示「清單格式不正確」，因為數字 2 無法保留代碼的前導零。若連 JSON 語法都不完整，則會在 `JSON.parse` 階段進入 `catch`。

## 限制與維護

JSON 是資料格式，不使用 eval 解析。選項名稱可變，value 用穩定程式碼；後端仍要驗證程式碼可用與權限，使用者可改 DOM。選項多到難以瀏覽時，可加入搜尋功能，並實際用鍵盤測試篩選、選擇與清空的流程。

這個原生版本不依賴 jQuery；若維護原 jQuery3.4 專案，保留資料契約並用相容且受支援的庫版本，不能只換 CDN 就算遷移完成。

## 延伸閱讀

- [把多欄資料轉成表格]({{< ref "/post/javascript/dynamic-table.md" >}})

## 參考資料

- [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
- [select](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select)
- [selectedOptions](https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement/selectedOptions)
