# ianhuang 的技術筆記部落格

這是 `https://iankingh.github.io/blog/` 的 Hugo 原始碼，內容以繁體中文技術筆記為主。本站的 RPG 冒險面板由 Hugo Extended 直接建置。

## 專案關係

- 本儲存庫的 `main` 分支保存網站設定、文章與版面。
- `public/` 是 Hugo 預設的本機建置輸出，已由 `.gitignore` 排除；正式部署使用暫存產物。
- [`iankingh/hugo-theme-next-starter`](https://github.com/iankingh/hugo-theme-next-starter) 是可重用的主題範例，不是此站的部署來源。
- [`iankingh/iankingh.github.io`](https://github.com/iankingh/iankingh.github.io) 的根頁面會將瀏覽器導向本部落格。
- [`iankingh/iankingh`](https://github.com/iankingh/iankingh) 是 GitHub 個人檔案 README，並非網站建置的一部分。

## AI 開發與統一驗證

共用開發入口見 [AGENTS.md](AGENTS.md)，多步驟任務與失敗恢復見
[Harness 操作指南](docs/harness/README.md) 及 [任務範本](docs/harness/task-template.md)。

```bash
python3 .github/scripts/verify-blog.py
```

此命令重用文章、搜尋、Python 單元測試、Hugo 建置及生成內容／安全檢查，將結果與日誌
存入每輪獨立的暫存目錄。失敗、缺工具、逾時與跳過都不會回報成功；來源在驗證途中改變也會失敗。
PR 與部署的 build job 使用相同入口。Java／Spring／Vue／Angular 教學範例與瀏覽器外觀
仍需依變更另做適用驗證，詳見 [隔離範例驗證](docs/verification/README.md)。

## 環境需求

- 預覽與建置只需要 Hugo **Extended 0.167.0 以上**，目前部署固定使用 `0.167.0`。
- 完整驗證另需 Git、Python 3 與 Node.js **26.13.0 LTS（Lithium）**。重建 Pele 靜態資源時使用 npm 11.20.0。

此 Hugo 版本包含文章渲染與主題檔案存取的安全修正。建議本機使用與
`.github/workflows/deploy.yml` 相同的 Hugo Extended 版本。
舊版 Hugo 會在建置時報錯，避免誤用尚未修補的版本發布。

## 取得原始碼

```bash
git clone https://github.com/iankingh/blog.git
cd blog
```

## 預覽與建置

```bash
# 包含草稿的本機預覽
hugo server -D
```

網站的 `baseURL` 含有 `/blog/`，預覽網址通常是
`http://localhost:1313/blog/`；請以 Hugo 啟動時顯示的網址為準。

```bash
# 與自動部署相同的壓縮建置；使用獨立的本機輸出目錄
hugo --minify --destination .local-public

# 驗證完成後移除本機輸出
rm -rf .local-public
```

直接執行 `hugo` 會把預設輸出寫到 `public/`。`public/` 與 `.local-public/`
都是可重新產生且由 Git 忽略的本機輸出，一般維護與部署不需提交。
`.hugo_build.lock` 與 `resources/_gen/` 同樣是 Hugo 執行時產物，不納入版本控制。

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
- `i18n/zh-tw.yaml`：繁體中文翻譯覆寫。

### Markdown 原始 HTML 信任邊界

`config.yaml` 將 Goldmark 的 `renderer.unsafe` 設為 `false`。HTML、JavaScript
及 Vue/Angular 範例必須放在 fenced code block 或反引號內，讓讀者看到程式碼，
而不會執行它；一般排版使用 Markdown。既有已發布文章的原始 HTML 已轉換。

共用頁首在載入資源前套用 CSP，禁止內嵌 JavaScript、`eval`、外掛物件與
表單送出，並限制脚本來源。語法高亮仍需內嵌 CSS，因此只在 `style-src`
保留 `'unsafe-inline'`。GitHub Pages 不支援自訂 HTTP 標頭，這裡使用 CSP meta；
它無法提供 `frame-ancestors` 防護，主機遷移時，依[HTTP 回應標頭與網址驗收條件](docs/harness/2026-12-01-repository-quality.md#主機遷移驗收條件)檢查。

文章與留言板在讀者按下「載入 Disqus 留言」後才會連線到 Disqus。讀者可直接閱讀文章，留言載入失敗時可重試。Google Analytics 另行載入；本機預覽停用 Analytics，loopback 主機停用 Disqus。不蒜子計數已停用。新增外部服務時，需
同步審查 CSP 的來源清單。文章與主題來源仍需審核，CSP 不會取代內容審查。

### Mermaid 圖表與 Pele

文章中的 `mermaid` fenced code block 由站點的 render hook 接入 **Pele 1.13.0**。
圖表配合晝夜主題與容器寬度；原始碼可展開，腳本未載入或個別圖表繪製失敗時仍可閱讀。
只有實際含圖表的文章載入 `static/lib/pele/` 的同源腳本，CSP 與 Goldmark unsafe 不需調整。

根目錄的 npm 依賴只用於維護瀏覽器資源，與 `docs/verification/` 的教學驗證環境分開。
一般 Hugo 建置使用已提交的靜態檔，不需要執行 npm 或連接 CDN。重建固定版本資源：

```bash
npm ci --ignore-scripts
npm run vendor:pele
npm run test:diagrams
```

鎖檔固定套件來源與完整性，vendor 腳本保留 MIT 授權並產生版本與 SHA-256 紀錄。
更新 Pele 時需一起更新版本、鎖檔及靜態檔，再執行完整網站與實際瀏覽器檢查。
圖表檢查已納入 `verify-blog.py`，涵蓋真實文章來源、SVG 識別碼、錯誤隔離與載入失敗的退路。
使用文章見 `content/post/other/obsidian-pele.md`；本輪紀錄見 `docs/harness/2026-10-26-pele-obsidian.md`。

全站使用共用的 RPG 冒險面板，包括首頁、關於頁、文章、分類、標籤、歸檔、分頁與 404 頁：

- `layouts/home.html`：全端工程師／AI 規劃師介紹、GitHub 入口與每頁 10 篇的任務日誌。首頁第一頁會在日誌頂部展示前三篇 `featuredOrder` 精選筆記，並提供本站導覽與實作案例入口；分頁不重複展示置頂區。
- `layouts/character.html`：關於頁的角色檔案、主要技能、技能紀錄與寫作里程碑；文字內容仍由 `content/about.md` 維護。
- `layouts/baseof.html`：文章及列表頁共用的頁首、角色側欄與搜尋。
- `layouts/page.html`：文章閱讀面板、可收合目錄、分類標籤、相鄰文章與留言。
- `layouts/guestbook.html`、`static/js/rpg-comments.js`：想法營地與 Disqus 載入狀態。留言板使用固定的 `disqusIdentifier`，請勿隨意更換，以免分離既有討論；本機只預覽版面，正式站台提供留言。留言區使用固定淺色底，避免切換網站主題時影響正在編輯的留言。
- `layouts/section.html`、`layouts/term.html`、`layouts/taxonomy.html`：文章列表、文章分類與筆記標籤列表；任務卡片顯示更新日期，列表明示依最後更新排序。
- `layouts/archives/section.html`、`layouts/404.html`：依年份整理的冒險歷程與迷途頁面。
- `layouts/_partials/rpg/`：共用頁首、導覽、搜尋、頁尾及主題切換；頂部功能列與主內容共用版面寬度，右上角保留 GitHub Corners 折角與揮手動畫，使用既有 githubBanner 設定連至個人 GitHub，窄螢幕會預留空間避免遮住操作按鈕。
- `assets/css/rpg-home.css`、`static/js/rpg-home.js`：首頁樣式、搜尋視窗及手機選單；首頁直接以 Hero H1 開始，營火 SVG 保留 crispEdges 並使用 pixelated，圖片寬度為容器的 100%。
- `assets/css/rpg-home-polish.css`：僅首頁載入的細節修整，保留角色側欄、營火 Hero、三張精選與雙欄任務卡；微調標題字距、換行與手機 44px 控制尺寸。首頁文案使用實際筆記主題，移除重複的英文標籤與口號。
- `assets/css/rpg-pages.css`、`static/js/rpg-article.js`：全站列表與文章排版、程式碼複製；圖片原生延遲載入，表格與程式碼可水平捲動。
- `static/js/rpg-theme.js`、`assets/css/rpg-theme.css`：全站的「夜間紮營／白晝探索」主題切換，預設白晝；使用獨立的儲存鍵記住選擇，儲存功能被停用時仍可切換。
- `assets/css/rpg-exploration.css`：與主內容網格對齊、靠右排列且無外層框線的頂部控制列、卡片日期與底部高度及技能雷達圖排版。1600px 以上任務列表採較寬版面（上限 1920px），每列最多兩篇、手機採單欄；文章內頁將 MENU 與 1080px 閱讀區整組置中，頂部功能列使用相同寬度，避免右側留下空網格。
- 統計名稱：技能圖鑑的自訂分組稱為「技能領域」，Hugo tags 稱為「筆記標籤」，categories 稱為「文章分類」。數字由資料動態計算；一項技能領域可涵蓋多個標籤，三種統計不互相加總。
- `layouts/_partials/rpg/asset-url.html`：靜態 JavaScript 網址附上檔案內容雜湊，修改資源後自動更新瀏覽器快取。
- `layouts/_partials/rpg/pagination.html`：首頁、筆記、標籤／分類列表及年份歸檔使用數字分頁器與上一頁／下一頁，統一依 `config.yaml` 的 `pagination.pagerSize: 10` 每頁顯示最多 10 篇；切換後直接定位到列表，不需 JavaScript。
- `layouts/_partials/rpg/skill-radar.html`、`static/js/rpg-skills.js`：技能圖鑑使用原生 SVG 雷達圖呈現公開筆記數，各軸使用同一尺度。按鈕支援滑鼠、Enter、方向鍵、Home／End 選擇，顯示技能進度與文章入口；圖形含螢幕閱讀器文字描述。DevOps 對應既有版本控制、容器與部署筆記，不另設能力評分。
- `assets/css/rpg-portfolio.css`：作品、精選文章、專業定位與共用導覽的樣式，沿用既有 RPG 色彩。
- `static/images/rpg-camp.svg`：像素營地插畫，無需外部圖片服務。
- 角色等級依已發布文章數計算，每 10 篇升一級。技能圖鑑位於 `/skills/`，與 `/tags/` 的文章標籤分開；首頁技能數量、角色檔案和圖鑑共用技能資料，技能等級與進度顯示於角色檔案和圖鑑。
- `data/skills.json`：維護技能名稱、分組、描述及對應的文章標籤；`layouts/skills/section.html` 呈現 Lv. 與 EXP 進度條。每篇相關公開筆記累積 1 EXP（多個匹配標籤只計一次），每 10 EXP 升一級；進度條顯示距下一級的累積值。Lv. 表示筆記累積，不是專業能力評分。沒有筆記的技能仍顯示 Lv. 1、0 / 10，圖鑑可展開閱讀相關紀錄。
- `layouts/home.searchindex.json`：產生 `/blog/search-index.json`，只收錄公開技術筆記，連 `--buildDrafts` 預覽也排除草稿與作品頁。`layouts/home.localindexes.xml` 另產生既有的 XML 索引，維持 `/blog/searchindexes.xml` 網址。
- 全文搜尋在首次開啟時才載入 JSON，同頁快取並共用載入中的請求；支援標題、標籤與正文，按 `/` 開啟、`Esc` 關閉。錯誤可重試，快速輸入或關閉重開不會顯示舊結果；結果保留精簡摘要。
- 搜尋關閉後焦點回到觸發入口，手機導覽內按 `Esc` 關閉則回到選單按鈕。

### 精選筆記與更新時間

文章使用 Hugo 的 `description` 作為文章卡片、搜尋與分享摘要。只有實際修訂後才增加 `lastmod`，文章頁同時保留原始 `date` 與更新日期。`featuredOrder` 為選填正整數，決定首頁前三篇精選的順序；Java 技能卡另從全部精選中篩出 Java 筆記。不要為一般文章填入，也不要因調整精選順序改變文章日期。

多欄目錄比較表可在文章 front matter 設定 `wideTables: true`，保留欄寬與路徑字串，窄螢幕在表格內橫向捲動；一般文章沿用原有表格樣式。

任務卡片、精選筆記與搜尋結果只標示最近更新日期；未填 `lastmod` 時使用原始 `date`。首頁、筆記與標籤／分類任務依最近更新時間排序，歸檔仍依原始發布年份分組。既有文章補上 `lastmod` 時，以確認過的內容修訂日期為準，避免將網站版面或部署時間當作文章更新日期。

目前首頁精選依序為「AI Skills 清單：自製技能與工作流收藏」、「AI Skills」與「AI 專案目錄」。Skills 清單連至 `iankingh/agent-skills`，並串接 ub-mode、pstack 使用教學。技能圖鑑位於 `/skills/`。

Java 技能卡依序收錄多型、HikariPool 與 DecimalFormat。三篇的範例曾以 JDK 25 原生編譯及執行，核對 class 版本 69 與標準輸出。歷史驗證保留於 Git／Release，依賴版本及實際結果見內容查核紀錄。

### 全部筆記的內容維護

`content/post/` 的 130 篇筆記已逐篇整理，原 57 篇草稿在內容與適用驗證完成後公開。保留原始 `date`、檔案路徑與文章網址；`lastmod` 記錄實際內容修訂日期。教學、排錯、清單與閱讀筆記按用途整理，不要求所有文章套同一組章節。

- [逐篇檢核清單](docs/note-review.json)：原公開狀態、原發布日期、缺漏、修訂項目、版本情境、來源與實際驗證範圍。
- [整理與驗證報告](docs/note-review.md)：130 篇結果與平台限制，僅留存在專案內，不產生站內頁面。
- [來源網址檢查](docs/source-checks.json)：記錄 HTTP 狀態。成功開啟只證明入口可讀，不能取代技術內容查核；保留的失效／逾時來源明確列於報告。
- [隔離範例重跑方式](docs/verification/README.md)：固定 npm 鎖檔、Java／Python／Git 及 Spring 測試。

修改文章時先確認技術版本與原情境，增加官方來源與可觀察的結果，舊版另標替代路線。程式碼註明語言，不保留空白範例、合併衝突或待補標題。文章間連結使用 Hugo `ref`，草稿完成內容及可適用的驗證後才改 `draft: false`；平台未實測時如實標記，不把模擬當成實機。文章只保留與操作相關的限制；制式查核範圍留在內部紀錄。參考資料統一為單一區塊，官方文件在前，再列其他來源；合併相同網址並保留說明。

Vue 00 是環境與系列目錄，15 是路由共同骨架；各章包含先備條件和前後章連結。Java 00–04 的基礎練習與多型／格式／連線池排錯也互相連結。新增文章時須同步維護檢核清單；130 是 2026-10-07 整理基線；2026-10-20 新增兩篇 Fred 影片筆記後為 132 篇，2026-10-25 新增 AI Skills 技能目錄後為 133 篇，2026-10-26 新增 Pele／Obsidian 使用筆記後為 134 篇，2026-10-30 新增 npm 鎖檔設定筆記後為 135 篇，2026-10-31 新增 Skills 清單與 ub-mode、pstack 教學後為 138 篇。檢查器從完整且不重複的檢核清單推導預期筆數與頁數，仍要求每頁最多 10 篇，尾頁核對實際剩餘篇數。

```bash
python3 .github/scripts/check-note-content.py
python3 .github/scripts/check-basic-note-examples.py
# 建置後連同搜尋、分頁及內部連結／圖片一起查核
hugo --minify --destination /tmp/blog-review-output
python3 .github/scripts/check-note-content.py --site /tmp/blog-review-output
```

### 正式部署與版本查核紀錄

推送 `main` 或手動啟動部署後，工作流程先建置、檢查內容／搜尋／安全，再發布至 `gh-pages`。部署不取消進行中的工作；即使產物相同也建立帶有來源 SHA 的產物提交，以確認每次發布的來源。查核紀錄只留在專案，不產生獨立的站內查核頁面。

發布後每 15 秒查詢 GitHub Pages 建置，最多等待 10 分鐘；必須是本次 `gh-pages` SHA 的 `built` 結果才建立 Tag／Release。Tag 為 `deploy-YYYYMMDD-<run_id>`，日期使用原工作流程啟動時間的臺灣日期，指向本次來源 SHA；重跑跨日也沿用同一 Tag。既有 Tag 指向其他 SHA 時失敗，不覆寫版本。

Release 提供正式站台、來源提交、站台產物提交、工作流程，以及該來源 SHA 下的完整報告和 JSON 證據。本次建置檢查與既有技術查核分開列出，沒有宣稱每次部署重跑所有技術範例。Pages 失敗／逾時不建立 Release；Release 建立失敗會回報部署工作流程失敗，但已更新的站台不會回滾，可重跑恢復。已有相同 SHA 的正式 Release 時直接沿用；僅有 Tag 的情況可補建 Release。

此流程從下一次正式部署開始留存，不補建歷史版本。GitHub Actions 的部署 job 使用 `contents: write`、`pages: read` 與 `actions: read` 權限，憑證只從 `GH_TOKEN` 環境變數取得。模擬測試不連 GitHub，也不建立任何版本：

```bash
python3 -m unittest discover -s .github/scripts -p 'test_deployment_release.py'
```

### 搜尋摘要與分享圖

共用 metadata 輸出標準 description、Open Graph 與 Twitter card，摘要與圖片共用來源。`params.sharingImage` 指向 1200×630 的 `static/images/ian-java-share.png`；文章可用 `images` 清單中的第一張覆蓋，空清單使用網站預設。支援 static 圖片、文章 bundle 圖片與外部 URL；外部圖不會填入未知的尺寸或 MIME。

分享圖沿用營地插畫，向量來源為 `static/images/ian-java-share.svg`。如已安裝 `sharp`，可重新產生：

```bash
node .github/scripts/create-share-card.mjs
# 也可傳入已安裝的 sharp package 絕對路徑，無需在 Hugo 專案安裝套件
node .github/scripts/create-share-card.mjs /path/to/node_modules/sharp
```

### 驗證

PR 的網站驗證會執行 Node.js 互動檢查、Python 單元測試與 Hugo 建置。JDK 25 教學範例另由下方隔離指令執行。PR 的獨立 Python 品質工作以 Ruff 檢查兩個驗證目錄，並對 `verify-blog.py` 的步驟、子程序結果與報告執行 mypy 嚴格型別檢查。從儲存庫根目錄可重跑相同檢查。

```bash
python3 -m venv /tmp/blog-quality-venv
/tmp/blog-quality-venv/bin/python -m pip install --only-binary=:all: -r .github/scripts/requirements-quality.txt
/tmp/blog-quality-venv/bin/ruff check .github/scripts docs/verification
/tmp/blog-quality-venv/bin/mypy
```

```bash
# 搜尋載入、快取、競態、失敗重試與焦點（Node.js，無外部套件）
node .github/scripts/check-search.cjs

# JDK 25 原生編譯／執行，核對 class 版本 69；外部 JAR 的提供方式見 --help
python3 .github/scripts/check-java-notes.py --help
python3 .github/scripts/check-basic-note-examples.py
python3 -m unittest discover -s .github/scripts -p 'test_jdk25.py'

# 六篇 Spring 筆記、8 項測試，使用隔離目錄與 JDK 25
python3 docs/verification/check-spring-notes.py /tmp/blog-spring-lab

# 正式建置與既有安全檢查，輸出不納入版本控制
hugo --minify --destination .local-public
python3 .github/scripts/check-site-security.py .local-public
```

建立文章：

```bash
hugo new content/post/<分類>/<文章名稱>.md
```

新檔預設為草稿；完成後再將 front matter 的 `draft` 改為 `false`。

## 部署

推送至 `main` 後，`.github/workflows/deploy.yml` 會：

1. 唯讀的 `build` job 取出原始碼，且不保留 Git 憑證；
2. 安裝 Hugo Extended `0.167.0`，執行統一驗證入口（含搜尋、Python 測試與 `hugo --minify`）；
3. 確認生成內容與 HTML 安全檢查通過，上傳建置產物，並保留當輪 report 與 logs；
4. 獨立 `deploy` job 取出發布腳本、下載通過檢查的產物，發布至 `gh-pages` 分支；
5. 確認本次 GitHub Pages 建置完成，再自動建立指向來源提交的 Tag／Release。

工作流程也可由 GitHub Actions 頁面手動執行，只有 `main` 能發布。
僅發布 job 具有 `contents: write`；正式站台產物由工作流程發布，本機建置輸出由 Git 忽略。
Actions 固定為官方 release 對應的完整 commit SHA，由 Dependabot 每週提出
更新 PR。Hugo 版本需另外檢查正式 release，升級時同步修改 workflow 與本文件。

本機可用相同的安全檢查：

```bash
python3 .github/scripts/check-site-security.py .local-public
```

## 已知注意事項

- `config.yaml` 內含留言、分析、搜尋等可選整合；啟用前應逐項填入自己的服務設定。

## 授權與再利用

| 範圍 | 適用條款 |
| --- | --- |
| Ian Huang 自行撰寫的 Hugo 模板、CSS、JavaScript、建置與驗證腳本 | [MIT 授權全文](LICENSE)。散布程式碼或其重要部分時，請保留著作權與授權聲明。 |
| 文章中 Ian Huang 的原創文字與隨文原創範例 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant)。轉載時請標示作者、來源及授權；改作時須註明變更，限非商業使用並採相同授權。 |
| 引文、轉錄、第三方程式碼、圖片與截圖 | 請查閱各項素材附帶的聲明及原始來源。本站的 MIT 與文章授權僅及於作者有權授權的部分；未另行標示的圖像，請向權利人確認使用條件。 |

- 隨站散布的 Pele 保留[上游 MIT 授權](static/lib/pele/LICENSE)。
- XML 索引模板沿用 [Hugo NexT v4.8.3](https://github.com/hugo-next/hugo-theme-next/blob/c9624feed2861f65baf8116250b5aeaccbf15f40/layouts/list.localindexes.xml)，授權見 [MIT 授權全文](docs/licenses/hugo-next-MIT.txt)。


## 冒險者、具體能力與專案（2026-11-04）

讀者可從技能圖鑑進入能力頁，查看目前的練習階段、相關文章與作品成果。

公開能力在 content/abilities/，使用唯一 ability_id、既有 skill ID、stage 與 evidence（title／url 清單）。文章可選填 abilities ID 清單；缺少欄位時沿用原有閱讀與標籤歸類。公開文章不能連到未知或草稿能力，公開能力的階段若高於待練習必須附成果連結。

技能圖鑑由標籤與能力關係共同找文章，同篇在同一技能只算一次；能力頁及作品頁不增加文章 EXP。

更新能力階段時，在同一個 `ability_id` 下補上對應成果連結。文章保留原發布日期，並註明來源與尚未實作的部分。角色檔案、技能圖鑑、文章與作品頁均提供能力入口。新增關聯需執行既有 verify-blog.py 與能力關聯檢查，並檢查桌面／手機及明暗主題。
