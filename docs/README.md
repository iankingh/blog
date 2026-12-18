# Blog 文件索引

網站預覽、文章撰寫與部署方式見[專案說明](../readme.md)。開發前請先閱讀[專案規範](../AGENTS.md)。

## 依用途查找

| 用途 | 文件 | 新資料放哪裡 |
| --- | --- | --- |
| 查閱設計取捨 | [首頁設計首輪評估](design/2026-10-17-home-design-review.md) | [design/](design/) 收錄設計評估、原始發現與後續決策。同一次評估合併為一份文件。 |
| 規劃工作與交班 | [操作指南](harness/README.md)、[任務範本](harness/task-template.md) | [harness/](harness/) 保存任務計畫、驗收結果與待辦。 |
| 重跑教學範例 | [隔離驗證指南](verification/README.md) | [verification/](verification/) 存放驗證腳本、鎖檔、測試資料及各次檢查結果。 |
| 對照原始資料 | [AI Skills 目錄原稿](sources/ai-skills-directories-original.md) | [sources/](sources/) 保存可公開的原始資料。 |
| 查閱第三方授權 | [Hugo NexT 授權](licenses/hugo-next-MIT.txt)、[網站授權說明](../readme.md#授權與再利用) | [licenses/](licenses/) 保存第三方授權全文。 |

設計評估與任務紀錄使用 `YYYY-MM-DD-主題.md` 命名。歷史評估記錄當時的狀態，實際採用的修改與驗收結果請對照當次任務紀錄。

## 文章查核與驗證證據

本輪[文章品質改善紀錄](harness/2026-12-18-article-quality.md)說明表格教學合併、Vue 路由調整與 139 篇文章的驗收結果。下列檔案保留在本目錄，供文章維護、驗證腳本及發布說明引用。

- [整理與驗證報告](note-review.md) 和[逐篇檢核清單](note-review.json) 記錄文章修訂、原始日期與查核範圍。
- [來源網址](source-checks.json) 與[範例執行結果](example-results.json) 分別記錄連線狀態與範例實測結果。
- [整體驗證結果](validation-results.json) 和[畫面抽查](preview-checks.json) 保存歷史證據。驗收目前版本時，請依[操作指南](harness/README.md) 重新執行檢查。
