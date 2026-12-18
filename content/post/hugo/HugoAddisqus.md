---
title: "Hugo Disqus：識別碼、本機停用與留言整合"
date: 2020-05-08T22:29:36+08:00
draft: false
categories:
 - "筆記"
tags:
 - "hugo"
toc: true
description: "在 Hugo 接入 Disqus 時，如何讓舊留言跟著文章走？檢查討論識別碼、動態載入與本機預覽設定。"
lastmod: 2026-12-18T20:39:48+08:00
---

在 Hugo 接入 Disqus 時，如何讓舊留言跟著文章走？檢查討論識別碼、動態載入與本機預覽設定。

<!--more-->

適用：Hugo Extended 與本站自製的 RPG 版面。舊版使用 NexT 主題，目前由本站的版面範本和 `config.yaml` 管理設定。

## 設定與主題差異

先在 Disqus 取得站台的 shortname。本站在 `config.yaml` 設定 `services.disqus.shortname`，由留言範本讀取，再交給 `rpg-comments.js` 載入討論。文章要按「載入 Disqus 留言」，留言板則會自動載入。

一般 Hugo 設定示意：

```yaml
services:
  disqus:
    shortname: your-site-shortname
```

在自訂版面用 Hugo 內建 Disqus 模板或本站既有 partial，擇一。不要在文章再插一個 embed script 造成重複 thread。實際本文只沿用現有服務，不建立新 shortname。

## 討論識別

本站只在留言板明確指定 `disqusIdentifier`、頁面網址與標題。一般文章沒有另外設定 identifier，搬移文章時要留意原討論可能無法接續。

若採官方 JavaScript 接線，配置`this.page.url`及`this.page.identifier`要在載入 embed 前完成，並使用正式 HTTPS canonical URL。SPA 導頁另按 Disqus 的 resetAPI 處理，Hugo 一般整頁導航不用做 SPA reset。

## 本機與正式驗證

loopback 主機停用 Disqus，避免把 localhost 建成正式討論。本文本機只驗證容器、載入狀態與說明，不發測試留言。正式站臺讀既有討論、檢查 Network 與 Console 及 CSP 來源；ad blocker 或第三方 cookie 策略可能使載入失敗，應有可理解的提示與重試。

Disqus 為外部服務，停用 JS、斷網或指令碼被擋時文章仍應能閱讀。管理員稽核、通知及資料處理政策由站點設定維護，不把帳號管理 token 放前端。

## 延伸閱讀

- [驗證正式站的 GA4 事件]({{< ref "/post/hugo/hugoAddGoogleAnalytics.md" >}})

## 參考資料

- [Hugo services](https://gohugo.io/configuration/services/)
- [Disqus configuration](https://help.disqus.com/en/articles/1717084-javascript-configuration-variables)
- [Disqus 舊連結（已轉向 AJAX 網站整合說明）](https://help.disqus.com/en/articles/1717163-troubleshooting-disqus-on-localhost)
- [Hugo 加入 Disqus 整合性留言管理系統](https://coreychen71.github.io/posts/2019-05/hugoadddisqus/)
- [給Hugo新增disqus評論服務 - Marvin's Blog【程式人生】](https://zh4ui.net/post/2017-04-20-hugo-with-disqus/)
- [為你部落格新增disqus評論系統 | 23.9K | Vineo](https://vineo.cn/config-disqus.html)
