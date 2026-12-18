# 專案目錄與驗證工具整理

## 需求與範圍

從 `main` 的 `326d4387` 開始，依主題整理文章並統一標籤，接著整併圖片、維護文件與歷史驗證報告，最後分離 CI 入口、檢查器、教學範例與測試。保留文章內容、發布與修訂日期、外部來源及留言板識別碼。搬移的文章只使用新網址，沒有設定轉址。

## 驗收

| 案例 | 預期與結果 | 證據 | 狀態 |
| --- | --- | --- | --- |
| 搬移與來源 | 與基準比對 139 篇，36 個網址改為新分類，舊路徑無產物。忽略標籤大小寫與路徑替換後，正文與日期相符。14 個圖片檔逐一比對內容相同。 | `moves.json`、`urls.json`、`images.json`、`audit.py` | 通過 |
| 文件 | 初查發現 10 個失效的報告與中文檔名連結。修正後 461 個本機文件連結都能開啟。 | `tests/unit/test_documentation.py` | 通過 |
| 建置 | Hugo Extended 0.167.0、Node 26.13.0 執行 `python3 .github/scripts/verify-blog.py`，13 項通過，384 個 HTML 頁面的連結、圖片及錨點檢查通過。兩次建置產物相同。 | `preview/report.json`、`repeat/` | 通過 |
| 回歸案例 | 13 組標籤統一後，索引中 80 種標籤無大小寫衝突。本機建置排除 Finder 暫存檔，反例涵蓋根目錄和子目錄。Ruff 修正未用匯入及排序後，Ruff、mypy、73 項單元測試通過。 | `unit2.log`、`tests/unit/test_note_content.py` | 通過 |
| 隔離範例 | Vue 38 個 SFC、30 次 Vite 建置、Angular 嚴格範本檢查、JavaScript、JDK 25 基礎與標準函式庫範例、Fred 範例、Python、Git 及 8 項 Spring H2 測試通過。 | `web/results.json`、`basic.json`、`java.json`、`fred.json`、`spring.json` | 通過 |
| 桌機與手機 | Chromium 156 在 320、390、1440 px 驗證精選、搜尋、跨章連結、分頁、圖鑑及圖片。390 px 遍歷 139 篇，無整頁橫向溢出或腳本錯誤。 | `browser.json` 及各視窗截圖 | 通過 |

## 當前狀態與交班

- 本機暫存證據目錄為 `blog-layout.t0dp8NCI/`。驗收後使用 `final/report.json` 核對最終版本。正式發布以同一個來源提交的 Actions、Pages 建置與 Release 為準。
- 以瀏覽器模擬視窗，未使用實體手機。範例沿用與鎖檔相符的隔離 Node 依賴與 Maven 快取。未重測外部資料庫、Redis 叢集、真實 HEIC 解碼或 HikariCP 獨立連線池範例。
- `docs/note-review.json` 與發布腳本引用的根層查核檔案仍在原位。歷史報告中的快照保留當時的環境與結果。新增文章與資源依開發指南分類。
