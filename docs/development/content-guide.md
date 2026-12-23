# 文章撰寫與維護

[文件索引](../README.md) · [專案首頁](../../README.md)

## 撰寫與發布文章

1. 在儲存庫根目錄執行 `hugo new content/post/java/my-note.md`，將分類與檔名換成文章主題。新檔預設為草稿，用 `hugo server -D` 預覽。
2. 填妥標題、摘要（`description`）、分類、標籤、適用情境、正文與參考資料。站內文章連結使用 Hugo `ref` 或 `relref`。
3. 在 [逐篇檢核清單](../../verification/note-review.json) 新增一筆。用 `path`、`title`、`originalDate` 對應文章路徑、標題與原始 `date`，並填寫 `context`、`sources` 與 `verification`，記下實際查核範圍。首次發布時，文章與清單都省略 `lastmod`。日後實際修訂時，保留 `date`，在文章填寫 `lastmod`，並將同一天以 `YYYY-MM-DD` 記入清單。
4. 完成適用的教學驗證後，把文章設為 `draft: false`，清單設為 `published: true`、`status: "complete"`，再執行[整站驗證](deployment.md)。PR 與部署會檢查 `content/post/` 的每篇筆記，留有草稿或缺少清單紀錄都會失敗。

## 目錄與標籤

文章放在 `content/post/<主題>/`。AI 工具放在 `ai/`，Spring Boot 與 Spring Cloud 分別放在 `spring/boot/`、`spring/cloud/`，SQL、Redis、MongoDB 放在 `database/` 下的對應目錄。網路教學放在 `network/`，Tomcat 與 Nginx 分別放在 `server/tomcat/`、`server/nginx/`。開發工具放在 `developer-tools/`，其中 VS Code 與建置工具分別放在 `vscode/` 和 `build-tools/`。

網站連結用 Hugo 的 `ref` 或 `relref`，搬移時同步核對技能入口、文章查核清單及教學驗證工具。

沿用既有標籤的大小寫，例如 `GitHub`、`GitLab`、`JavaScript`、`Spring Boot`。網站檢查會拒絕同一標籤的大小寫變體。單純分類或修正連結路徑保留原有日期。

## 精選筆記與更新時間

文章使用 Hugo 的 `description` 作為文章卡片、搜尋與分享摘要。只有實際修訂後才增加 `lastmod`，文章頁同時保留原始 `date` 與更新日期。`featuredOrder` 為選填正整數，決定首頁前三篇精選的順序；Java 技能卡另從全部精選中篩出 Java 筆記。不要為一般文章填入，也不要因調整精選順序改變文章日期。

多欄目錄比較表可在文章 front matter 設定 `wideTables: true`，保留欄寬與路徑字串，窄螢幕在表格內橫向捲動；一般文章沿用原有表格樣式。

任務卡片、精選筆記與搜尋結果只標示最近更新日期；未填 `lastmod` 時使用原始 `date`。首頁、筆記與標籤／分類任務依最近更新時間排序，歸檔仍依原始發布年份分組。既有文章補上 `lastmod` 時，以確認過的內容修訂日期為準，避免將網站版面或部署時間當作文章更新日期。

`data/skills.json` 的 `start` 指向入門文章，供首頁主題入口與技能卡共用。精選可用 `featuredSummary` 設定首頁短介，未填則沿用文章摘要。

目前首頁精選依序為「AI Skills 清單：自製技能與工作流收藏」、「AI Skills」與「AI 專案目錄」。Skills 清單連至 `iankingh/agent-skills`，並串接 ub-mode、pstack 使用教學。技能圖鑑位於 `/skills/`。

Java 技能卡依序收錄多型、HikariPool 與 DecimalFormat。三篇的範例曾以 JDK 25 原生編譯及執行，核對 class 版本 69 與標準輸出。歷史驗證保留於 Git／Release，依賴版本及實際結果見內容查核紀錄。

## 全部筆記的內容維護

- [逐篇檢核清單](../../verification/note-review.json)：原公開狀態、原發布日期、缺漏、修訂項目、版本情境、來源與實際驗證範圍。
- [整理與驗證報告](../note-review.md)：歷次整理的篇數、實測結果與平台限制。
- [來源網址檢查](../../verification/source-checks.json)：記錄 HTTP 狀態。成功開啟只證明入口可讀，不能取代技術內容查核；保留的失效／逾時來源明確列於報告。
- [隔離範例重跑方式](../verification/README.md)：固定 npm 鎖檔、Java／Python／Git 及 Spring 測試。

修改文章時先確認技術版本與原情境，增加官方來源與可觀察的結果，舊版另標替代路線。程式碼註明語言，不保留空白範例、合併衝突或待補標題。文章間連結使用 Hugo `ref`，草稿完成內容及可適用的驗證後才改 `draft: false`；平台未實測時如實標記，不把模擬當成實機。文章只保留與操作相關的限制；制式查核範圍留在內部紀錄。參考資料統一為單一區塊，官方文件在前，再列其他來源；合併相同網址並保留說明。

Vue 第 00 章是環境與系列目錄，第 14 章提供共用路由骨架；各章包含先備條件和前後章連結。Java 00–04 的基礎練習與多型／格式／連線池排錯也互相連結。檢查器從完整且不重複的檢核清單推導預期筆數與頁數，仍要求每頁最多 10 篇，尾頁核對實際剩餘篇數。

```bash
python3 scripts/checks/check-note-content.py
python3 scripts/examples/check-basic-note-examples.py
# 建置後連同搜尋、分頁及內部連結／圖片一起查核
hugo --minify --destination /tmp/blog-review-output
python3 scripts/checks/check-note-content.py --site /tmp/blog-review-output
```
