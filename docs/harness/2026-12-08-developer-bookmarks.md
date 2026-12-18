# 紀錄關注網站

以 main 的 `81ec02e3` 與現有工作樹為基礎，新增七個書籤的情境導讀與逐篇檢核紀錄。

| 案例 | 驗收方式 |
| --- | --- |
| 七個來源 | 比對文章產物的外部連結與七筆書籤，確認站內延伸閱讀解析至 /blog/。 |
| 兩個截短網址 | 廖雪峰保留原附註的查詢參數，InterviewBit 指向 Spring Boot 題庫。 |
| 可讀性與版本 | 讀取簡書原文確認作者、標題與 2.x 範圍。廖雪峰、hwchiu 與 Trending 依原站頁面確認，DDKK 與 InterviewBit 依原站搜尋摘錄確認。pdai 首頁未能直接讀取，站名依[作者的專案說明](https://github.com/realpdai/tech-arch-doc-comments)確認。 |
| 全站 | 從儲存庫執行 `python3 .github/scripts/verify-blog.py`。 |

本文介紹資源用途，未逐篇執行外站教學。

## 驗收與交班

已從生成的文章 HTML 核對七個完整來源各出現一次，站內連結解析到 `/blog/post/spring/boot/spring-boot-interview/`。第一輪因系統 Hugo 與 Node 版本未符而中止部分步驟。使用官方 Hugo Extended 0.167.0 與 Node.js 26.13.0 重跑後，13 項全數通過。暫存證據目錄名稱為 `blog-harness-iqbjufi3`，內含 `report.json`、各步日誌及生成網站。本輪文章驗收完成，可供審閱。

## 2026-12-09 精簡為分類書籤

依回饋將標題改為「關注網站」，內文只列適用情境、網站及可點擊的完整網址。驗收以程式學習、Spring Boot 面試、網路維運及開源探索四類涵蓋原來七筆書籤為準。

已核對建置後的七筆連結目標與顯示網址，四類各有 4、1、1、1 筆。指定版本的整站驗證 13 項通過，該輪暫存報告位於 `blog-links.BGVO4W/verify/report.json`。
