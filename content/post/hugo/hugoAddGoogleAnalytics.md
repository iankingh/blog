---
title: "Hugo GA4：正式站載入與事件確認"
date: 2021-07-22T18:37:13+08:00
draft: false
categories:
 - "筆記"
tags:
 - "hugo"
toc: true
description: "Hugo 加上 GA4 後怎麼確認有收到事件？從 Measurement ID、正式站請求與本機預覽的差異逐項核對。"
lastmod: 2026-12-18T20:39:48+08:00
---

Hugo 加上 GA4 後怎麼確認有收到事件？從 Measurement ID、正式站請求與本機預覽的差異逐項核對。

<!--more-->

適用：Hugo Extended 與本站自製的 RPG 版面。舊版使用 NexT 主題，目前由本站的版面範本和 `config.yaml` 管理設定。

## GA4 與本站配置

舊 Universal Analytics 的 UA-ID 不是 GA4 的 G-ID。建立 GA4 web data stream 取得 Measurement ID，本站自訂模板讀 params.analytics.google：

```yaml
params:
  analytics:
    google: G-MEASUREMENT_ID
```

`G-MEASUREMENT_ID` 是示意值，需換成自己的 streamID。通用 Hugo 內建模板則使用 services.googleAnalytics.ID，不能同時啟用兩套導致 page_view 重複。

## 本機與正式站

以 `hugo server` 預覽時，本站不會插入 Analytics 載入器。直接用其他伺服器開啟正式建置的 HTML，仍可能送出事件。正式頁面可從 Network 檢查指令碼和 collect 請求，核對 G-ID 與網址，再到 GA4 Realtime 或 DebugView 查看。標準報表可能延遲。

同意策略、ad blocker、瀏覽器隱私設定或 CSP 會影響是否傳送，先依實際選擇確認，不強行繞過。需要 consent 管理時參考 Google 官方文件，避免把自訂 cookie 流程與站點政策混寫。

## 資料品質

只記必要頁面與事件，不送 email、使用者姓名或敏感 query 到 Analytics。若網站含搜尋詞或站內路徑，先確認目的與去識別化方式。SPA 才需要額外處理虛擬 page_view；Hugo 整頁導航通常不需要重複事件。

本次確認的是本站模板與靜態產物，本地不會向 GA 寫事件，無法據此宣稱帳號報表已驗收。正式部署後再按上面順序進行帳號端檢查。

## 參考資料

- [Hugo Analytics](https://gohugo.io/configuration/services/)
- [Google tag設定](https://developers.google.com/analytics/devguides/collection/ga4)
- [DebugView](https://support.google.com/analytics/answer/7201382)
- [Hugo Google Analytics 模板](https://gohugo.io/templates/embedded/#google-analytics)
