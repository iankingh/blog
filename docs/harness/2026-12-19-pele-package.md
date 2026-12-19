# Pele 套件與根目錄整理

## 需求與範圍

以 `main` 的 `09c7c952` 為基準，將 Pele 套件設定與鎖檔移入 `scripts/`，依需求刪除本機 `node_modules/`。README 分開列出本機啟動、完整驗證與重建 Pele 所需的工具。圖表檢查與重建改用新路徑，教學驗證仍由 `scripts/examples/` 獨立管理。保留鎖定版本、既有靜態資源及部署規則。

## 驗收

| 案例 | 實際結果 | 證據 |
| --- | --- | --- |
| 未安裝 npm 套件 | 在無 `node_modules` 的副本執行圖表測試，7 項通過。Hugo Extended 0.167.0 建置的 500 個檔案與基準逐檔相同。 | `no-install.log`、`hugo.log` |
| 缺少 Pele 時嘗試重建 | 指令失敗並提示在根目錄執行 `npm ci --prefix scripts --ignore-scripts`，沒有寫入靜態資源。 | `missing.log` |
| 全新安裝及重建 | 離線快取缺少 Pele，改用鎖檔安裝 1.13.0，重建後的程式、授權與版本檔均相同，7 項測試通過。 | `fresh-vendor.log`、`rebuilt.log` |
| 本機啟動 | 不提供 Node.js，使用 Hugo 0.172.3 執行 `hugo server -D --renderToMemory`，首頁、搜尋索引、文章與 Pele 均回傳 HTTP 200。索引含 139 篇，停止後根目錄沒有 `public/`。 | `blog-readme.ezHIUYUn/server.log` |
| 驗證工具版本 | 預設 Hugo 版本字串缺少 `+extended`，Node 26.15.0 不符 `.nvmrc`，兩項檢查失敗。改用 Hugo Extended 0.167.0 和 Node 26.13.0 重新執行，13 項通過。 | `blog-start.hAQADFiq/default/report.json`、`blog-start.hAQADFiq/ci/report.json` |

## 當前狀態與交班

- 證據保存在本機暫存目錄 `blog-pele.3eAl05Qf/`。從根目錄執行 `python3 .github/scripts/verify-blog.py`，整站驗證結果見 `final/report.json`。
- README 與套件調整的提交前驗證紀錄放在 `blog-readme.ezHIUYUn/final/report.json`。推送後核對來源提交、Pages 建置與 Release。
- 重建及測試方式見[圖表維護說明](../development/diagrams.md)。本次只調整套件位置與維護指令，未變更文章或瀏覽器行為。
