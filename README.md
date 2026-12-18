# ianhuang 的技術筆記部落格

這是 [ianhuang 筆記](https://iankingh.github.io/blog/) 的 Hugo 原始碼，內容以繁體中文技術筆記為主。本站的 RPG 冒險面板由 Hugo Extended 直接建置。

[文件索引](docs/README.md) 收錄設計評估、任務紀錄、文章查核、範例驗證與授權資料。

## 技術架構

以 Hugo Extended 建置，文章放在 `content/post/`，模板和樣式分別放在 `layouts/`、`assets/css/`。網站圖片、JavaScript 與 Pele 圖表套件由 `static/` 提供。正式網站部署在 `/blog/`。

| 維護工作 | 操作指南 |
| --- | --- |
| 認識目錄與設定 | [專案架構](docs/development/architecture.md) |
| 新增或修訂文章 | [文章撰寫與維護](docs/development/content-guide.md) |
| 更新圖表與第三方資源 | [Mermaid 與 Pele](docs/development/diagrams.md) |
| 維護首頁與技能圖鑑 | [RPG 版面、技能與能力](docs/development/rpg-system.md) |
| 調整搜尋與分享預覽 | [站內搜尋與分享圖](docs/development/search.md) |
| 查看驗證與發布步驟 | [建置、驗證與部署](docs/development/deployment.md) |

## 本機預覽

撰寫文章、預覽與建置網站只需要 Hugo Extended 0.167.0 以上，無須安裝 Node.js 或執行 `npm ci`。Hugo 部署版本見[部署工作流程](.github/workflows/deploy.yml)。

```bash
git clone https://github.com/iankingh/blog.git
cd blog
hugo server -D
```

開啟終端顯示的網址，通常是 `http://localhost:1313/blog/`。`-D` 會包含草稿。只需建置時，執行 `hugo --minify --destination .local-public`。Git 會忽略 `public/`、`.local-public/`、`.hugo_build.lock` 與 `resources/_gen/`。

## 新增文章

執行 `hugo new content/post/java/my-note.md`，依主題調整目錄與檔名。完成正文、來源與[逐篇檢核清單](docs/note-review.json)後，依[文章指南](docs/development/content-guide.md)確認發布狀態。

## 驗證網站

本機執行完整驗證需要 Git、Python 3、Hugo Extended 與 [Node.js 26.13.0 LTS](.nvmrc)。整站檢查直接使用站內已提交的資源，無須先安裝 npm 套件。GitHub Actions 會自行準備 Node.js。只有[重建 Pele](docs/development/diagrams.md)或[驗證前端教學](docs/verification/README.md)等工作需要安裝對應的套件。

本機清理可先執行 `python3 scripts/tools/clean-local.py` 預覽，操作範圍見[清理說明](docs/development/deployment.md#清理本機產物)。

共用開發入口見 [AGENTS.md](AGENTS.md)，多步驟任務與失敗恢復見
[Harness 操作指南](docs/harness/README.md) 及 [任務範本](docs/harness/task-template.md)。

```bash
python3 .github/scripts/verify-blog.py
```

此命令重用文章、搜尋、Python 單元測試、Hugo 建置及生成內容／安全檢查，將結果與日誌
存入每輪獨立的暫存目錄。失敗、缺工具、逾時與跳過都不會回報成功；來源在驗證途中改變也會失敗。
PR 與部署的 build job 使用相同入口。Java／Spring／Vue／Angular 教學範例與瀏覽器外觀
仍需依變更另做適用驗證，詳見 [隔離範例驗證](docs/verification/README.md)。

## 部署

推送至 `main` 後，[部署工作流程](.github/workflows/deploy.yml) 會驗證網站、更新 `gh-pages`，並在 GitHub Pages 建置成功後建立 [Release](https://github.com/iankingh/blog/releases)。

## 授權與再利用

| 範圍 | 適用條款 |
| --- | --- |
| Ian Huang 自行撰寫的 Hugo 模板、CSS、JavaScript、建置與驗證腳本 | [MIT 授權全文](LICENSE)。散布程式碼或其重要部分時，請保留著作權與授權聲明。 |
| 文章中 Ian Huang 的原創文字與隨文原創範例 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant)。轉載時請標示作者、來源及授權；改作時須註明變更，限非商業使用並採相同授權。 |
| 引文、轉錄、第三方程式碼、圖片與截圖 | 請查閱各項素材附帶的聲明及原始來源。本站的 MIT 與文章授權僅及於作者有權授權的部分；未另行標示的圖像，請向權利人確認使用條件。 |

- 隨站散布的 Pele 保留[上游 MIT 授權](static/lib/pele/LICENSE)。
- XML 索引模板沿用 [Hugo NexT v4.8.3](https://github.com/hugo-next/hugo-theme-next/blob/c9624feed2861f65baf8116250b5aeaccbf15f40/layouts/list.localindexes.xml)，授權見 [MIT 授權全文](docs/licenses/hugo-next-MIT.txt)。
