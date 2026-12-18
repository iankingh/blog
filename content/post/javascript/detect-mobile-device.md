---
title: "行動裝置偵測：以版面與功能能力取代 UA 猜測"
date: 2021-03-15T09:20:44+08:00
draft: false
categories:
 - "筆記"
tags:
 - "JavaScript"
toc: true
description: "要調整版面還是判斷操作方式？比較 userAgent、matchMedia 和觸控偵測，檢查滑鼠與鍵盤也能操作的情境。"
lastmod: 2026-12-18T20:39:48+08:00
---

要調整版面還是判斷操作方式？比較 userAgent、matchMedia 和觸控偵測，檢查滑鼠與鍵盤也能操作的情境。

<!--more-->

適用：支援 ES2015 以上的現代瀏覽器。HTML 範例存成獨立檔案，以本地 HTTP 服務開啟；程式碼僅供讀者複製，不在部落格頁面執行。

## 先問需要偵測什麼

原函式查 userAgent 是否含 Android/iPhone 等名稱，只能猜測瀏覽器宣告，可能漏掉 iPad 桌面模式、可偽裝 UA 與新裝置。RWD 應根據 viewport，互動根據實際功能，而非用單一 isMobile 切所有流程。

```html
<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>裝置能力</title>
<p id="result" role="status"></p>
<script>
const narrow = matchMedia('(max-width: 640px)');
const coarse = matchMedia('(pointer: coarse)');
function update() {
  document.querySelector('#result').textContent = `窄版：${narrow.matches}；主要指標粗略：${coarse.matches}`;
}
narrow.addEventListener('change', update);
coarse.addEventListener('change', update);
update();
</script></html>
```

縮小視窗至 640 以下窄版 true，寬視窗 false；pointer 結果依裝置，不必與窄版相同。筆電也可能觸控，手機可接滑鼠，偵測不能證明使用者沒有鍵盤。

## 使用原則

純佈局用 CSS media query，處理能力先 feature detection。粗略 pointer 可用於加大點選目標，但所有控制仍支援鍵盤與合理 focus。若業務確需裝置分類，定義允許誤判範圍並保留 server/client 的降級流程，不把 UA 判斷用於安全或支付授權。

舊瀏覽器的 MediaQueryList 使用 addListener，維護時依實際支援範圍處理；現代例子採 addEventListener，不宣稱適用 IE11。

## 延伸閱讀

- [用媒體查詢控制列印版面]({{< ref "/post/javascript/Hide-Button-when-printing.md" >}})

## 參考資料

- [避免UA偵測](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Browser_detection_using_the_user_agent)
- [matchMedia](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia)
- [pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer)
- [原行動裝置偵測筆記（修正原網址末尾的逗號）](https://tso1158687.github.io/blog/2019/03/10/detect-mobile-device/)
