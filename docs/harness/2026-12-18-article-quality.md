# 第二輪文章品質改善

## 需求與範圍

以 `main` 的 `46534990` 和 140 篇公開筆記為基準。兩篇 JavaScript 表格教學合為一篇，另修訂 28 篇，110 篇原文不變。[逐篇檢核清單](../../verification/note-review.json)現有 139 筆。[第一輪審查](../verification/reports/2026-12-18-articles.md)保留合併前的記錄。

- [動態表格](../../content/post/javascript/dynamic-table.md)保留 2021-03-16 09:55:35（UTC+8）與七個來源。逐欄比對並顯示整列。兩個舊網址不設轉向，站內引用統一指向 `/blog/post/javascript/dynamic-table/`。
- [Vue 18](../../content/post/vue/vue-18-命名與巢狀路由.md)說明如何移除舊的單層路由，第 19 章再切回單層。第 20 章銜接[第 21 章](../../content/post/vue/vue-21-路由props配置.md)，預覽頁和具名任務頁可同時使用。
- [Angular](../../content/post/angular/AngularBsN02.md)與 [Git](../../content/post/git/git-command.md)各自提供閱讀順序。[關注網站](../../content/post/resources/developer-bookmarks.md)依用途補上選讀建議。
- 逐句檢查全站「文件／檔案」「項目／專案」「卸載／解除安裝」。保留程式檔案與軟體專案的原意，區分技術文件、列表項目、元件卸載與退出 ISO 映像檔。匯入原稿、影片時間連結、AI 精選與 RPG 版面均保留。

## 驗收

| 案例 | 檢查方式與實際結果 | 狀態 |
| --- | --- | --- |
| 日期、引用及索引 | 逐篇與基準提交比對，原始日期及網址來源均保留。JSON、XML 搜尋索引、網站地圖和文章 RSS 含合併後網址，無兩個舊網址。 | 通過 |
| 表格渲染與搜尋 | jsdom 與 Chromium 操作獨立 HTML，`001` 和 `<示例機構>` 原樣顯示，`1營` 無結果，輸入 `vUe` 命中一列，清空恢復三列。 | 通過 |
| Vue 與 Angular | 兩套環境各 38 個 Vue SFC、30 次 Vite 建置與 9 個 Angular TypeScript 區塊嚴格編譯通過。測試表單、store、SSR、動態表格及其他 JavaScript 範例。 | 通過 |
| 路由 | 從文章抽取路由設定，在 memory history 檢查唯一性及 props。兩套建置均在 Chromium 直接開啟、點選與重整巢狀頁，切換任務 7、8，查詢第 2 頁並操作 read、edit、demo。 | 通過 |
| 瀏覽器 | Chromium 156 測試 390 px 亮色、320 px 暗色與 1440 px 雙主題，確認三篇精選順序、搜尋唯一命中、跨章連結、七個書籤及兩個列表末頁。390 px 遍歷 139 篇，無整頁橫向溢出或頁面腳本例外。 | 通過 |
| 補充檢查 | Ruff、mypy、Angular CLI 和 Git 指令區塊的 Bash 語法、JDK 25 基礎範例、Python IP、Git 差異匯出與 Spring 本地 H2 八項測試通過。 | 通過 |
| 網站基準 | Node 26.13.0 LTS、Hugo Extended 0.167.0。13 項檢查通過，含 70 項 Python 單元測試。搜尋 139 篇，首頁與筆記列表各 14 頁，末頁各 9 篇。 | 通過 |

## 當前狀態與交班

- 依[隔離驗證指南](../verification/README.md)執行 `check-web-examples.mjs`、`check-angular-examples.mjs` 和 `check-additional-examples.mjs`。使用獨立目錄及先前安裝的依賴。第一組為 Node 22.14.0、Vue 3.5.48、Router 4.6.5、Vite 7.3.8、Angular 20.3.36，第二組為 Node 26.13.0、Vue 3.5.44、Router 5.4.0、Vite 8.4.4、Angular 22.2.3。
- 首次整站驗證的新測試發現清單只列出六個來源，文章另有 [G. T. Wang 原文](https://blog.gtwang.org/web-development/light-javascript-table-filter-tutorial/)。已補入原始引用，重新執行合併測試通過。
- 暫存證據目錄 `blog-round2.zWHSi0pb` 包含 `old/`、`web/`、`browser.json`、`spring.json`、`basic.json` 以及 `python3 .github/scripts/verify-blog.py` 的 `final/report.json` 和各步日誌。
- 瀏覽器以本機產物模擬視窗，未使用實體手機，未重測外部網址、完整 Angular CLI 安裝流程、Docker、Windows、Tomcat 或 Spring Cloud 叢集。HEIC 以模擬解碼器驗證事件流程。
- 推送至 `main` 後，以本次提交的 SHA 核對[部署工作流程](https://github.com/iankingh/blog/actions/workflows/deploy.yml)、`gh-pages` 發布提交與 Release。
