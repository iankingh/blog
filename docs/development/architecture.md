# 專案架構

[文件索引](../README.md) · [專案首頁](../../README.md)

## 專案關係

- 本儲存庫的 `main` 分支保存網站設定、文章與版面。
- `public/` 是 Hugo 預設的本機建置輸出，已由 `.gitignore` 排除；正式部署使用暫存產物。
- [`iankingh/hugo-theme-next-starter`](https://github.com/iankingh/hugo-theme-next-starter) 是可重用的主題範例，不是此站的部署來源。
- [`iankingh/iankingh.github.io`](https://github.com/iankingh/iankingh.github.io) 的根頁面會將瀏覽器導向本部落格。
- [`iankingh/iankingh`](https://github.com/iankingh/iankingh) 是 GitHub 個人檔案 README，並非網站建置的一部分。

## 內容與設定

- `config.yaml`：本站 Hugo 設定，包括 `baseURL`、語言、選單、搜尋及第三方整合。
- `content/post/`：依 Java、Spring、Vue、Docker、Git 等主題分類的文章。
- `content/about.md`：關於頁面。
- `content/guestbook.md`：公開想法留言板，獨立於技術筆記篇數與 EXP；留言由既有 Disqus 保存。
- `content/projects.md`：本站作品案例，獨立於技術筆記數與 EXP；Markdown 圖片使用實際首頁截圖。
- `archetypes/default.md`：新文章的 front matter 與內容範本。
- `layouts/`：本站版面、Markdown 渲染模板與共用 partial。
- `static/`：圖片、JavaScript 等直接複製的靜態資源。
- `assets/css/` 存放 RPG 樣式原始檔。共用頁首 `layouts/_partials/rpg/head.html` 將六份共用樣式（含 `assets/css/rpg-ux.css`）合併、壓縮，並在輸出檔名加入內容雜湊。首頁與其分頁另由 `layouts/home.html` 載入獨立壓縮、帶內容雜湊的 `assets/css/rpg-home-polish.css`。

- `static/images/site/` 放網站共用圖、頭像與分享圖，`icons/` 放圖示，`posts/` 按主題保存文章插圖。
- `scripts/package.json` 與 `scripts/package-lock.json` 固定 [Pele 圖表工具](diagrams.md)的版本。
- `scripts/checks/` 存放網站檢查，`scripts/examples/` 存放隔離教學驗證，`scripts/tools/` 維護分享圖與 Pele。單元測試放在 `tests/unit/`，額外測試資料放在 `tests/fixtures/`。
- `.github/scripts/` 保留整站驗證與發布入口。正式建置與本機預覽都經過 Hugo 的 static 掛載規則，排除 Finder 暫存檔。

## Markdown 原始 HTML 信任邊界

`config.yaml` 將 Goldmark 的 `renderer.unsafe` 設為 `false`。HTML、JavaScript
及 Vue/Angular 範例必須放在 fenced code block 或反引號內，讓讀者看到程式碼，
而不會執行它；一般排版使用 Markdown。既有已發布文章的原始 HTML 已轉換。

共用頁首在載入資源前套用 CSP，禁止內嵌 JavaScript、`eval`、外掛物件與
表單送出，並限制腳本來源。語法高亮仍需內嵌 CSS，因此只在 `style-src`
保留 `'unsafe-inline'`。GitHub Pages 不支援自訂 HTTP 標頭，這裡使用 CSP meta；
它無法提供 `frame-ancestors` 防護，主機遷移時，依[HTTP 回應標頭與網址驗收條件](../harness/2026-12-01-repository-quality.md#主機遷移驗收條件)檢查。

開啟留言板時會自動載入 Disqus。文章頁由讀者按「載入 Disqus 留言」後連線，兩處載入失敗時都可重試。Google Analytics 另行載入；本機預覽停用 Analytics，loopback 主機停用 Disqus。不蒜子計數已停用。新增外部服務時，需
同步審查 CSP 的來源清單。文章與主題來源仍需審核，CSP 不會取代內容審查。

## 已知注意事項

- `config.yaml` 內含留言、分析、搜尋等可選整合；啟用前應逐項填入自己的服務設定。
