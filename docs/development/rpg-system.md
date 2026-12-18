# RPG 版面、技能與能力

[文件索引](../README.md) · [專案首頁](../../README.md)

全站使用共用的 RPG 冒險面板，包括首頁、關於頁、文章、分類、標籤、歸檔、分頁與 404 頁：

- `layouts/home.html`：全端工程師／AI 規劃師介紹、GitHub 入口與每頁 10 篇的任務日誌。首頁第一頁會在日誌頂部展示前三篇 `featuredOrder` 精選筆記，並提供本站導覽與實作案例入口；分頁不重複展示置頂區。
- `layouts/character.html`：關於頁的角色檔案、主要技能、技能紀錄與寫作里程碑；文字內容仍由 `content/about.md` 維護。
- `layouts/baseof.html`：文章及列表頁共用的頁首、角色側欄與搜尋。
- `layouts/page.html`：文章閱讀面板、可收合目錄、分類標籤、相鄰文章與留言。目錄達 8 個項目時提供「回目錄」，820px 以下預設收合。
- `layouts/guestbook.html`、`static/js/rpg-comments.js`：想法營地與 Disqus 載入狀態。留言板使用固定的 `disqusIdentifier`，請勿隨意更換，以免分離既有討論；本機只預覽版面，正式站台提供留言。留言區使用固定淺色底，避免切換網站主題時影響正在編輯的留言。
- `layouts/section.html`、`layouts/term.html`、`layouts/taxonomy.html`：文章列表、文章分類與筆記標籤列表；任務卡片顯示更新日期，列表明示依最後更新排序。
- `layouts/archives/section.html`、`layouts/404.html`：依年份整理的冒險歷程與迷途頁面。
- `layouts/_partials/rpg/`：共用頁首、導覽、搜尋、頁尾及主題切換；頂部功能列與主內容共用版面寬度，右上角保留 GitHub Corners 折角與揮手動畫，使用既有 githubBanner 設定連至個人 GitHub，窄螢幕會預留空間避免遮住操作按鈕。
- `assets/css/rpg-home.css`、`static/js/rpg-home.js`：首頁樣式、搜尋視窗及手機選單；首頁直接以 Hero H1 開始，營火 SVG 保留 crispEdges 並使用 pixelated，圖片寬度為容器的 100%。
- `assets/css/rpg-home-polish.css`：僅首頁載入的細節修整，保留角色側欄、營火 Hero、三張精選與雙欄任務卡；微調標題字距、換行與手機 44px 控制尺寸。首頁文案使用實際筆記主題，移除重複的英文標籤與口號。
- `assets/css/rpg-pages.css`、`static/js/rpg-article.js`：全站列表與文章排版、程式碼複製；圖片原生延遲載入，表格與程式碼可水平捲動。
- `static/js/rpg-theme.js`、`assets/css/rpg-theme.css`：全站的「夜間紮營／白晝探索」主題切換，未儲存偏好時跟隨系統配色，使用獨立的儲存鍵記住選擇，儲存功能被停用時仍可切換。
- `assets/css/rpg-exploration.css`：與主內容網格對齊、靠右排列且無外層框線的頂部控制列、卡片日期與底部高度及技能雷達圖排版。1600px 以上任務列表採較寬版面（上限 1920px），每列最多兩篇、手機採單欄；文章內頁將 MENU 與 1080px 閱讀區整組置中，頂部功能列使用相同寬度，避免右側留下空網格。
- 統計名稱：技能圖鑑的自訂分組稱為「技能領域」，Hugo tags 稱為「筆記標籤」，categories 稱為「文章分類」。數字由資料動態計算；一項技能領域可涵蓋多個標籤，三種統計不互相加總。
- `layouts/_partials/rpg/asset-url.html`：靜態 JavaScript 網址附上檔案內容雜湊，修改資源後自動更新瀏覽器快取。
- `layouts/_partials/rpg/pagination.html`：首頁、筆記、標籤／分類列表及年份歸檔使用數字分頁器與上一頁／下一頁，統一依 `config.yaml` 的 `pagination.pagerSize: 10` 每頁顯示最多 10 篇；切換後直接定位到列表，不需 JavaScript。
- `layouts/_partials/rpg/skill-radar.html`、`static/js/rpg-skills.js`：技能圖鑑使用原生 SVG 雷達圖呈現公開筆記數，各軸使用同一尺度。按鈕支援滑鼠、Enter、方向鍵、Home／End 選擇，顯示技能進度與文章入口；圖形含螢幕閱讀器文字描述。DevOps 對應既有版本控制、容器與部署筆記，不另設能力評分。
- `assets/css/rpg-portfolio.css`：作品、精選文章、專業定位與共用導覽的樣式，沿用既有 RPG 色彩。
- `static/images/site/rpg-camp.svg`：像素營地插畫，無需外部圖片服務。
- 角色等級依已發布文章數計算，每 10 篇升一級。技能圖鑑位於 `/skills/`，與 `/tags/` 的文章標籤分開；首頁技能數量、角色檔案和圖鑑共用技能資料，技能等級與進度顯示於角色檔案和圖鑑。
- `data/skills.json`：維護技能名稱、分組、描述及對應的文章標籤；`layouts/skills/section.html` 呈現 Lv. 與 EXP 進度條。每篇相關公開筆記累積 1 EXP（多個匹配標籤只計一次），每 10 EXP 升一級；進度條顯示距下一級的累積值。Lv. 表示筆記累積，不是專業能力評分。沒有筆記的技能仍顯示 Lv. 1、0 / 10，圖鑑可展開閱讀相關紀錄。

## 冒險者、具體能力與專案

讀者可從技能圖鑑進入能力頁，查看目前的練習階段、相關文章與作品成果。

公開能力在 content/abilities/，使用唯一 ability_id、既有 skill ID、stage 與 evidence（title／url 清單）。文章可選填 abilities ID 清單；缺少欄位時沿用原有閱讀與標籤歸類。公開文章不能連到未知或草稿能力，公開能力的階段若高於待練習必須附成果連結。

技能圖鑑由標籤與能力關係共同找文章，同篇在同一技能只算一次；能力頁及作品頁不增加文章 EXP。

更新能力階段時，在同一個 `ability_id` 下補上對應成果連結。文章保留原發布日期，並註明來源與尚未實作的部分。角色檔案、技能圖鑑、文章與作品頁均提供能力入口。新增關聯需執行既有 verify-blog.py 與能力關聯檢查，並檢查桌面／手機及明暗主題。
