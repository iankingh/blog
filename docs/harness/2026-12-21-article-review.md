# 技術文章全面審查與整併

## 需求與範圍

以 main 的 ade561c9 和既有工作區為準，保留尚未提交的文章、索引與版面變更。分七批核對 139 篇文章的正確性、版本、完整性、可讀性、排版、連結及 SEO。需要整併時移除舊網址，不設轉址。僅處理本機內容，不推送或部署。

## 驗收

| 案例 | 預期結果 | 證據與狀態 |
| --- | --- | --- |
| 基準 | 先區分既有問題與本輪變更 | Hugo Extended 0.167.0、Node.js 26.13.0，16 項通過，notes-1221.nS8dKk/base/report.json |
| 逐篇覆蓋 | 每篇原文恰有一筆處置，核對來源及日期 | 已核對 139 筆，保留的 138 篇中有 47 篇修訂，與清單差異一致。 |
| 教學範例 | 明列實測及未實測的內容 | 已完成可執行的案例，測試環境及未測項目詳見下表。 |
| 建置與閱讀 | 連結、索引、窄螢幕及桌面閱讀正常 | 379 個 HTML 頁面通過靜態檢查，138 篇通過三種寬度的瀏覽器檢查。 |

## 當前狀態與交班

七批審查與本機修訂已完成。執行 `python3 .github/scripts/verify-blog.py` 共 16 項通過，含 76 個單元測試，見 `notes-1221.nS8dKk/post-review/report.json`。文件收尾後的複驗紀錄放在 `notes-1221.nS8dKk/final/report.json`，索引與瀏覽器建置比對見 `final-extra.log`。

後續可在具備相應服務與權限的環境重查 66 個無法確認的外部網址，並依下表補測舊版框架及平台專屬操作。

## 七批處理結果

2026-12-21 開始，12-22 完成內容與範例修訂。原有 Muse 變更和其他未提交修改保留。共 47 篇修改、1 篇併入主文、91 篇未改，沒有另外刪除。逐篇判斷及受查網址見[文章對照表](../verification/reports/2026-12-21-articles.md)與[外部連結紀錄](../verification/reports/2026-12-21-links.md)。

- Angular 目錄設計併入[專案結構的功能目錄段落](../../content/post/angular/AngularBsN02.md)。原文與合併來源日期記於清單的 `mergedFrom`。CLI 和 Compodoc 的連結改到主文的 `#features`。不保留舊頁或自動轉址。外站書籤可能收到 404。
- 補強 Angular 表單空白輸入和圖片尺寸限制、Vue 電影資料檢查及錯誤復原、Docker 計數、Git 匯出字面檔名和拒絕覆寫等案例。歷史驗證結果保留原日期。
- 查核舊來源時保留出處，標明 404 和 410。其餘連線受阻的網址不當作永久失效。未逐項登入服務或驗證每個影片時間點。

## 實測明細與限制

下列檔名相對於本輪暫存目錄 `notes-1221.nS8dKk/`。測試未推送、發布或部署。

| 項目 | 實際結果 | 證據 |
| --- | --- | --- |
| 技能目錄 | 以 Bash 在暫存目錄測試初建、既有檔案、既有目錄、失效連結與缺少來源，各執行兩次。 | `skilltest.log` |
| Vue | 38 個 SFC 編譯、30 個 Vite 建置及 SSR 字串通過。另開啟全部 30 個建置，操作第 15 章重新導向及第 29 章的 404、HTML、空資料列、重複編號與重試。 | `web-final.log`、`browser-final.json` |
| Angular | 9 個 TypeScript 片段通過嚴格編譯，另測表單驗證、pipe、錯誤尺寸與模組匯入。抽取編譯後縮圖方法在 Chromium 驗證 200×100 縮為 100×50、50×50 維持原尺寸，JPEG 背景為白色。 | `examples-final.json`、`browser-final.log` |
| JavaScript、Compose | 以 jsdom 核對表格、下拉選單及列印呼叫。媒體查詢、HEIC 轉換及 Redis 計數採模擬。未驗證真實照片解碼或印表機。 | `web-final.log`、`examples-final.json` |
| Java、Git、Python | JDK 25.0.5.1 執行六篇 Java 練習，另測三篇進階例、HikariCP 7.0.2、H2 2.4.240、SLF4J 2.0.17、德文預設語系及 JVM 記錄參數。暫存 Git 儲存庫核對空白和方括號檔名、刪除、同版及拒絕覆寫。Python 子網結果一致。 | `basic-v2.json`、`java.json`、`gc.log` |
| Spring | Boot 3.5.16、H2 2.3.232，六篇程式和輔助案例共 8 項測試通過。未啟動 Eureka、Gateway 或外部資料庫。 | `spring.json`、`spring.log` |
| 影片練習 | Java 的兩種記憶體儲存與錯誤輸入通過。Node 核對 10,000 個索引和邊界。未執行 Redis Lua、外部儲存或壓測。 | `fred.json` |
| 系統操作 | macOS Bash 執行檔案與權限練習，SSH 只解析設定。未啟動 Docker、實際 Windows、SQL Server、Redis、Kafka 或遠端服務。 | `validate.log` |
| 瀏覽器及導覽 | Chromium 156，以本機建置攔截請求。138 篇 × 3 種寬度，414 次均無整頁橫向溢出，標題、描述、canonical 與索引一致。點擊 Angular 連結到達指定章節。舊址在乾淨產物中不存在，由本機測試回傳 404。 | `browser-final.json`、`browser-final.log` |
| 外部來源 | 737 個不同網址中 653 個回傳 200、18 個回傳 404 或 410、66 個遭拒或未能確認。 | `external.json` |

前端測試沿用專案鎖檔，在獨立暫存目錄以 npm 11.20.0 離線安裝。工具為 Vue 3.5.44、Vite 8.4.4、Vue Router 5.4.0、Pinia 4.1.0、Angular 22.2.3。結果只涵蓋這組工具的相容性，沒有另跑文章指定的 Vite 7、Router 4、Pinia 3 或 Angular 20 完整專案。舊平台、IDE、帳號權限與雲端操作仍須相應環境確認。
