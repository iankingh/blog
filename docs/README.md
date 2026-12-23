# Blog 文件索引

網站預覽、文章撰寫與部署方式見[專案說明](../README.md)。開發前請先閱讀[專案規範](../AGENTS.md)。

## 開發指南

[專案架構](development/architecture.md) · [文章維護](development/content-guide.md) · [圖表](development/diagrams.md) · [RPG 與技能](development/rpg-system.md) · [搜尋與分享圖](development/search.md) · [驗證與部署](development/deployment.md)

## 依用途查找

| 用途 | 文件 | 新資料放哪裡 |
| --- | --- | --- |
| 查閱設計取捨 | [首頁設計首輪評估](design/2026-10-17-home-design-review.md) | [design/](design/) 收錄設計評估、原始發現與後續決策。同一次評估合併為一份文件。 |
| 規劃工作與交班 | [操作指南](harness/README.md)、[任務索引](harness/README.md#任務紀錄索引)、[任務範本](harness/task-template.md) | [harness/](harness/) 保存任務計畫、驗收結果與待辦。 |
| 重跑教學範例 | [隔離驗證指南](verification/README.md) | [驗證工具](../scripts/examples/)與[測試資料](../tests/fixtures/)分開維護，歷史證據放在 [reports/](verification/reports/)。 |
| 對照原始資料 | [AI Skills 目錄原稿](sources/ai-skills-directories-original.md) | [sources/](sources/) 保存可公開的原始資料。 |
| 查閱第三方授權 | [Hugo NexT 授權](licenses/hugo-next-MIT.md)、[網站授權說明](../README.md#授權與再利用) | [licenses/](licenses/) 保存第三方授權全文。 |

設計評估與任務紀錄使用 `YYYY-MM-DD-主題.md` 命名。歷史評估記錄當時的狀態，實際採用的修改與驗收結果請對照當次任務紀錄。

## 文章查核與驗證證據

[七批逐篇審查](verification/reports/2026-12-21-articles.md)列出 139 篇原文的處理理由與去向，合併後保留 138 篇。另見[範例及瀏覽器驗收](harness/2026-12-21-article-review.md)和[外部連結查核](verification/reports/2026-12-21-links.md)。

[文章品質改善紀錄](harness/2026-12-18-article-quality.md)說明表格教學合併、Vue 路由調整與 139 篇文章的驗收結果。下列檔案保留於 `docs/` 與 `verification/`，供文章維護、驗證腳本及發布說明引用。

- [整理與驗證報告](note-review.md) 和[逐篇檢核清單](../verification/note-review.json) 記錄文章修訂、原始日期與查核範圍。
- [來源網址](../verification/source-checks.json) 與[範例執行結果](../verification/example-results.json) 分別記錄連線狀態與範例實測結果。
- [整體驗證結果](../verification/validation-results.json) 和[畫面抽查](../verification/preview-checks.json) 保存歷史證據。驗收目前版本時，請依[操作指南](harness/README.md) 重新執行檢查。
