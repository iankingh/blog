# ianhuang 的技術筆記部落格

這是 [ianhuang 筆記](https://iankingh.github.io/blog/) 的 Hugo 原始碼，內容以繁體中文技術筆記為主。本站的 RPG 冒險面板由 Hugo Extended 直接建置。

[文件索引](docs/README.md) 收錄設計評估、任務紀錄、文章查核、範例驗證與授權資料。

## 本機預覽

已有專案和 Hugo 時，在專案根目錄執行下列指令。

```bash
hugo server -D --renderToMemory
```

開啟終端顯示的網址，預設為 [http://localhost:1313/blog/](http://localhost:1313/blog/)。存檔後瀏覽器會自動更新，按 `Ctrl+C` 停止伺服器。`-D` 會顯示草稿，移除它即可只看已發布文章。`--renderToMemory` 讓預覽頁面留在記憶體，避免在根目錄累積 `public/`。

### 第一次安裝

日常預覽與建置只需要 **Hugo 0.167.0 以上**。建議使用與部署相同的 Extended 版本。網站已包含 [Pele](static/lib/pele/) 圖表程式，瀏覽器可直接顯示 Mermaid 圖表。啟動網站無須安裝 Node.js、npm、Python 或 Pele。

在已安裝 [Homebrew](https://brew.sh/) 的 macOS 上，缺少 Hugo 時可執行下列指令。其他平台請參考 [Hugo 安裝指南](https://gohugo.io/installation/)。

```bash
brew install hugo
hugo version
```

第一次使用 Git 下載專案時，請先確認已安裝 Git。已有本機副本可跳過這一步。

```bash
# macOS 若尚未安裝 Git，先執行 brew install git
git clone https://github.com/iankingh/blog.git
cd blog
hugo server -D --renderToMemory
```

### 建置靜態檔案

只想產生網站檔案時，在專案根目錄執行下列指令。輸出目錄 `.local-public/` 已列入 Git 忽略清單。

```bash
hugo --minify --destination .local-public
```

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

## 新增文章

執行 `hugo new content/post/java/my-note.md`，依主題調整目錄與檔名。完成正文、來源與[逐篇檢核清單](verification/note-review.json)後，依[文章指南](docs/development/content-guide.md)確認發布狀態。

## 驗證網站

完整驗證另需 Git、Python 3、Hugo Extended 及 Node.js。驗證器會檢查 `hugo version` 的 `+extended` 標記，並要求 Node.js 版本與 [`.nvmrc`](.nvmrc) 完全一致。即使能正常預覽，版本檢查仍可能失敗。

目前[部署工作流程](.github/workflows/deploy.yml)使用 Hugo Extended 0.167.0 和 Node.js 26.13.0 LTS。已安裝 [nvm](https://github.com/nvm-sh/nvm#nvmrc) 的使用者可在專案根目錄執行 `nvm install`、`nvm use` 切換 Node.js。整站驗證無須先執行 `npm ci`。

```bash
python3 .github/scripts/verify-blog.py
```

這個指令會檢查文章、搜尋與圖表，執行 Python 單元測試及 Hugo 建置，再檢查產物與安全設定。終端會列出本次報告和日誌的暫存目錄。PR 與部署使用同一個驗證入口。修改教學或版面時，另依變更執行[隔離範例驗證](docs/verification/README.md)或瀏覽器檢查。

### 維護 Pele 圖表

Pele 的[套件設定](scripts/package.json)和[鎖檔](scripts/package-lock.json)放在 `scripts/`，與 `scripts/examples/` 的教學環境分開。只有重建圖表資源時才需安裝 Pele。從專案根目錄執行下列指令，套件會安裝在 Git 忽略的 `scripts/node_modules/`。

```bash
npm ci --prefix scripts --ignore-scripts
npm run vendor:pele --prefix scripts
npm run test:diagrams --prefix scripts
```

只想測試現有圖表時，直接執行最後一行即可。詳細步驟見[圖表維護說明](docs/development/diagrams.md)。

### 清理與開發規範

用 `python3 scripts/tools/clean-local.py` 預覽可清理的本機產物，操作範圍見[清理說明](docs/development/deployment.md#清理本機產物)。
開發規範見 [AGENTS.md](AGENTS.md)，多步驟任務與失敗恢復見 [Harness 操作指南](docs/harness/README.md) 及 [任務範本](docs/harness/task-template.md)。

## 部署

推送至 `main` 後，[部署工作流程](.github/workflows/deploy.yml) 會驗證網站、更新 `gh-pages`，並在 GitHub Pages 建置成功後建立 [Release](https://github.com/iankingh/blog/releases)。

## 授權與再利用

| 範圍 | 適用條款 |
| --- | --- |
| Ian Huang 自行撰寫的 Hugo 模板、CSS、JavaScript、建置與驗證腳本 | [MIT 授權全文](LICENSE)。散布程式碼或其重要部分時，請保留著作權與授權聲明。 |
| 文章中 Ian Huang 的原創文字與隨文原創範例 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant)。轉載時請標示作者、來源及授權；改作時須註明變更，限非商業使用並採相同授權。 |
| 引文、轉錄、第三方程式碼、圖片與截圖 | 請查閱各項素材附帶的聲明及原始來源。本站的 MIT 與文章授權僅及於作者有權授權的部分；未另行標示的圖像，請向權利人確認使用條件。 |

- 隨站散布的 Pele 保留[上游 MIT 授權](static/lib/pele/LICENSE)。
- XML 索引模板沿用 [Hugo NexT v4.8.3](https://github.com/hugo-next/hugo-theme-next/blob/c9624feed2861f65baf8116250b5aeaccbf15f40/layouts/list.localindexes.xml)，授權見 [MIT 授權全文](docs/licenses/hugo-next-MIT.md)。
