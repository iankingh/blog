---
title: "Hugo 程式碼高亮：Prism 與內建 Chroma"
date: 2020-04-22T22:29:36+08:00
draft: false
categories:
 - "筆記"
tags:
 - "hugo"
toc: true
description: "在 Hugo 選擇 Chroma 或 Prism 高亮程式碼，確認語言標記與樣式，避免同一段程式碼被處理兩次。"
lastmod: 2026-12-22T20:05:28+08:00
---

在 Hugo 選擇 Chroma 或 Prism 高亮程式碼，確認語言標記與樣式，避免同一段程式碼被處理兩次。

<!--more-->

適用：Hugo Extended 與本站自製的 RPG 版面。舊版使用 NexT 主題，目前由本站的版面範本和 `config.yaml` 管理設定。

## 先選一個高亮來源

本站使用 Hugo 內建 Chroma 與文章 fence，程式碼在建置時產生高亮 HTML，不需要 Prism JS。原筆記採 Prism 瀏覽器端高亮：需下載指定語言的 JS/CSS、放 static 或 assets、在自訂 head/footer partial 載入，並檢查 CSP 是否允許。

現行 Hugo 關閉預設 code fence 高亮可用：

```yaml
markup:
  highlight:
    codeFences: false
```

這是選 Prism 時的設定示意，不能和本站現在的 Chroma 設定不加判斷一起套。舊 pygmentsCodefences 等頂層設定已不是建議配置路線。

## Prism 接線

在一個使用 Prism 的測試主題 partial 可載入：

```go-html-template
<link rel="stylesheet" href="{{ "css/prism.css" | relURL }}">
<script src="{{ "js/prism.js" | relURL }}" defer></script>
```

檔案對應 static/css/prism.css、static/js/prism.js，Markdown 的語言名稱需與下載的 Prism 語言元件一致。普通 code fence 輸出 language-java 等 class，Prism 據此選語法。資源可改用 HugoPipes 雜湊，改檔能更新快取。

## 驗證與限制

檢查 Java／bash／Vue 各一段，無 JS 時仍可閱讀與複製文字，手機橫向捲動不使整頁溢位。若出現兩組 highlight 包裝，確認 render hook 與 codeFences，不要再靠 CSS 隱藏其中一組。

Prism 加上執行期 JS 成本；Chroma 在建置時處理，語言支援與樣式來源不同。不要因換高亮器就開 Goldmark unsafe 讓文章 script 執行。本站實際沿用 Chroma，本次僅查核 Prism 替代路線，不額外安裝第二套高亮。

## 延伸閱讀

- [為 Hugo 文章加入 Disqus 留言]({{< ref "/post/hugo/HugoAddisqus.md" >}})

## 參考資料

- [Hugo高亮](https://gohugo.io/content-management/syntax-highlighting/)
- [Prism官方](https://prismjs.com/)
- [Hugo资源雜湊](https://gohugo.io/functions/resources/fingerprint/)
- [Hugo / 如何在 Hugo 中用 Prism.js 提供程式碼色彩標註 | sujj blog](https://sujingjhong.com/posts/how-to-add-prismjs-into-hugo/)
- [漂亮的程式碼語法高亮外掛Prism.js簡單使用檔案 - 嚴穎專欄 -SegmentFault 思否（舊連結回傳 410）](https://segmentfault.com/a/1190000009122617)
