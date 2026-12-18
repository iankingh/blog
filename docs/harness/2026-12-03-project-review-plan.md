# Blog 專案問題盤點與修復計畫

## 盤點基準與現況摘要

- **盤點日期**：2026-12-03（複核更新）
- **基準 commit**：`81ec02e3`（工作樹目前含 17 個已修改檔案與 2 個未追蹤檔案：`docs/harness/2026-12-02-reader-review.md`、`plan.md`）
- **自動化驗證現況**：`python3 .github/scripts/verify-blog.py` 目前 **13 / 13 通過**（僅 Hugo 版本檢查出現 WARNING：本機 `0.168.0` vs CI `0.167.0`）
- **保留限制**（依 `AGENTS.md`）：
  - 保留文章路徑與原始 `date`；內容實際修訂才更新 `lastmod` 並同步 `docs/note-review.json`。
  - 內部連結維持 Hugo `ref`／`relref`，Goldmark 原始 HTML 保持關閉，不放寬既有 CSP，保留 `disqusIdentifier`。
  - 站點部署路徑維持 `/blog/`；所有修正以實際建置結果與瀏覽器／腳本驗證為準。

---

## P0｜未提交工作樹收尾、文件對齊與驗收補齊

### 1. 未提交工作樹混雜多組主題，且缺修正後瀏覽器實測紀錄

- **現況與證據**：
  - 工作樹目前包含 17 個修改檔（CSS、模板、JS、`check-search.cjs`）與 1 個未追蹤檔 `docs/harness/2026-12-02-reader-review.md`。
  - `docs/harness/2026-12-02-reader-review.md` 仍停留在以 `6b2c8783` 為基準的修正前審查，尚未記錄修正後的實機瀏覽器複驗結果。
  - `layouts/page.html#L11` 預設輸出 `<details class="article-toc" open>`，再由 `defer` 載入的 `static/js/rpg-article.js#L2-L7` 在行動端長文收合，首次繪製後收合可能造成版面位移（CLS），需實測確認。
- **修復步驟**：
  1. 以本機 HTTP 伺服器搭配 Chromium 實測桌面（1440×900）與手機（390×844）：
     - 寬表格文章在手機端是否維持頁寬無水平溢位。
     - 長目錄文章在行動端預設收合行為與 CLS 表現。
     - 明暗主題切換、分頁省略號樣式、歸檔年度總篇數／本頁篇數顯示。
  2. 將實測結果與證據補寫進 `docs/harness/2026-12-02-reader-review.md`。
  3. 依主題拆分為乾淨 commits（例如：搜尋無障礙與 debounce、手機閱讀與 CSS 調整、分頁與歸檔、SEO／結構化資料、系統主題跟隨）。
- **驗收標準**：
  - `docs/harness/2026-12-02-reader-review.md` 記錄修正後桌面與手機實測結果且無未解決的版面溢位或明顯 CLS。
  - 工作樹變更依主題整理清楚，無雜訊檔案。

### 2. `readme.md` 與 `rpg-theme.js` / 搜尋快捷鍵行為不一致，且缺停用 `localStorage` 邊界處理

- **現況與證據**：
  - `readme.md#L105` 記載主題「預設白晝」，但 `static/js/rpg-theme.js#L4-L8` 已改為未存偏好時跟隨 `prefers-color-scheme: dark`。
  - `static/js/rpg-theme.js#L56-L64` 在瀏覽器停用 `localStorage` 時，若使用者手動切換主題因無法寫入儲存，後續系統主題變更事件會覆寫使用者的手動選擇。
  - `readme.md#L116` 搜尋快捷鍵僅記載 `/`，漏記已實作的 `Cmd/Ctrl + K`。
- **修復步驟**：
  1. 確認是否保留「未存偏好時跟隨系統深色主題」的行為；若保留，同步更新 `readme.md#L105` 與 `readme.md#L116`。
  2. 在 `static/js/rpg-theme.js` 加入記憶體內 `hasManualOverride` 旗標，避免 `localStorage` 停用時系統主題變更覆寫使用者手動切換。
- **驗收標準**：
  - `readme.md` 與實際主題預設值、搜尋快捷鍵完全一致。
  - 停用 `localStorage` 下手動切換主題後，觸發 `matchMedia` change 事件不會覆寫當前主題。

### 3. 新增互動與模板邏輯缺乏自動化回歸測試，且 `layouts/ability.html` 外部連結判斷遺漏 `http://`

- **現況與證據**：
  - 本次未提交變更僅在 `.github/scripts/check-search.cjs` 補齊 66 行搜尋測試。
  - 未提交修改中的 `layouts/ability.html#L10` 僅以 `hasPrefix .url "https://"` 判斷外部連結，若 `evidence[].url` 使用 `http://`，會被誤判為站內路徑並轉成 `/blog/http://...`。
  - 以下新增邏輯皆無自動化回歸測試：
    - `static/js/rpg-theme.js`（系統主題跟隨、手動切換、停用 `localStorage` 邊界）
    - `static/js/rpg-article.js`（行動端長目錄收合門檻）
    - `layouts/_partials/rpg/pagination.html#L8-L20`（頁碼省略號邊界）
    - `layouts/archives/section.html#L3-L12`（歸檔全年篇數與本頁篇數顯示）
- **修復步驟**：
  1. 將 `layouts/ability.html#L10` 的外部連結判斷修正為 `or (hasPrefix .url "https://") (hasPrefix .url "http://")`。
  2. 在 `.github/scripts/` 新增對應的 Node（JS 行為）與 Python（建置後 HTML 輸出斷言）回歸測試。
  3. 將新測試納入 `.github/scripts/verify-blog.py` 執行流程。
- **驗收標準**：
  - `layouts/ability.html` 能正確區分 `http://`、`https://` 與站內相對路徑。
  - `python3 .github/scripts/verify-blog.py` 涵蓋上述新邏輯並全部通過。

---

## P1｜正式內容、建置產物與查核文件修正

### 4. 正式文章殘留佔位符標籤 `tag1`、`tag2`

- **現況與證據**：
  - `content/post/kafka/kafka-eagle.md#L6-L8` 使用 `tags: ["tag1", "tag2"]`，導致正式建置站台與 `sitemap.xml` 出現 `/blog/tags/tag1/` 與 `/blog/tags/tag2/`。
- **修復步驟**：
  1. 將 `content/post/kafka/kafka-eagle.md` 的 `tags` 改為具語意的既有或適當標籤（例如 `Kafka`、`監控`），不更動原始 `date`。
  2. 評估在 `.github/scripts/check-note-content.py` 加入禁用佔位標籤（如 `tag1`、`tag2`、`TODO`）的檢查。
- **驗收標準**：
  - 建置輸出與 `sitemap.xml` 不再出現 `/blog/tags/tag1/` 與 `/blog/tags/tag2/`。

### 5. 收斂 RSS Feed 輸出（排除非文章頁與空區塊 Feed）

- **現況與證據**：
  - 建置輸出共產生 88 個 `rss.xml`。
  - 根目錄 `rss.xml` 含 145 筆，混入 4 篇非文章頁（`abilities/requirement-acceptance`、`projects`、`guestbook`、`about`），而 `post/rss.xml` 為 141 筆。
  - 另外產生空的 `archives/rss.xml`（0 筆）、`skills/rss.xml`（0 筆）與 `abilities/rss.xml`（1 筆）。
- **修復步驟**：
  1. 新增自訂 `layouts/home.rss.xml`，僅收錄已發布的 `mainSections`（`post`）文章。
  2. 評估透過 front matter `outputs` 停用 `archives`、`skills` 等非文章區塊的 RSS 輸出。
  3. 在 `.github/scripts/check-note-content.py` 補上斷言：根目錄 `rss.xml` 筆數需等於公開文章數（141）。
- **驗收標準**：
  - 根目錄 `rss.xml` 僅包含 141 篇公開文章，無非文章頁混入，且不輸出無意義的 0 筆空 Feed。

### 6. 同步 `docs/note-review.md` 與更新過期的 `docs/source-checks.json`

- **現況與證據**：
  - `docs/note-review.json` 收錄 141 篇，但 `docs/note-review.md`（停留在 Nov 30）缺少 6 篇較新文章（`frontend-ai-workspace.md`、`github-gitlab-issue-management.md`、`prototype-for-requirement-clarification.md`、`ai-skills-directories.md` 及兩篇 Fred YT 筆記）。
  - `docs/source-checks.json`（324 筆）對照 `docs/note-review.json`（418 個獨立網址）缺少 **95 筆**新來源，並殘留 1 筆已移除的 404 網址（`https://www.phind.com/`）與 3 筆歷史逾時網址（`catb.org`、`gnu.org` × 2）。
- **修復步驟**：
  1. 補齊 `docs/note-review.md` 缺漏的 6 篇文章紀錄，使其與 `docs/note-review.json` 一致。
  2. 在可連網環境重跑外部來源檢查，補齊 95 筆新來源、移除已不存在於文章中的孤兒 404 紀錄，並覆核 3 筆歷史逾時網址。
- **驗收標準**：
  - `docs/note-review.md` 與 `docs/note-review.json` 篇數一致（141 篇）。
  - `docs/source-checks.json` 覆蓋全部現行來源網址且無孤兒紀錄。

### 7. 排除本機建置輸出夾帶 `.DS_Store`

- **現況與證據**：
  - `config.yaml` 未設定 `ignoreFiles`，本機建置輸出夾帶 `site/.DS_Store`（來自 `static/.DS_Store`）。
- **修復步驟**：
  1. 在 `config.yaml` 加入 `ignoreFiles: ['\\.DS_Store$']`。
  2. 清理本機 `static/.DS_Store`（若存在）。
- **驗收標準**：
  - 重新執行 `verify-blog.py` 後，建置目錄內不再出現任何 `.DS_Store`。

---

## P2｜技術債、工具鏈與長期維護

### 8. 對齊本機與 CI 的 Hugo Extended 版本

- **現況與證據**：
  - 本機安裝 `0.168.0`，但 `.github/workflows/deploy.yml#L37` 與 `.github/workflows/verify.yml#L48` 固定為 `0.167.0`，每次執行 `verify-blog.py` 均產生 WARNING。
- **修復步驟**：
  - 確認 `0.168.0` 建置無相容性問題後，將 CI workflow 升級至 `0.168.0`（或將本機對齊 CI 版本）。
- **驗收標準**：
  - `verify-blog.py` 的 Hugo 版本檢查通過且無 WARNING。

### 9. 清理 `<head>` 無 `itemscope` 的舊 Microdata 標記

- **現況與證據**：
  - `layouts/_partials/head/meta.html#L14-L30` 輸出無 `itemscope` 的 `itemprop` meta，且對非文章頁仍輸出 `datePublished`／`dateModified`（與已限縮至 `post` 的 `opengraph.html` 不一致），並與 `layouts/_partials/rpg/jsonld.html` 重複。
- **修復步驟**：
  - 移除 `layouts/_partials/head/meta.html` 中無 `itemscope` 的 `itemprop` meta，統一由 JSON-LD 提供結構化資料。
- **驗收標準**：
  - 建置後的 `<head>` 無孤立 `itemprop` meta，JSON-LD 結構化資料維持完整。

### 10. 清理 `assets/css/rpg-home.css` 無效分頁規則（Dead CSS）

- **現況與證據**：
  - `assets/css/rpg-home.css#L1269` 在 `@media (max-width: 540px)` 的 `.pagination a, .pagination > span { min-width: 30px; height: 30px; }` 已完全被同檔 L790–796（權重更高）與後載入的 `assets/css/rpg-ux.css#L91-L102` 覆寫，屬於無效死碼。
- **修復步驟**：
  - 移除 `assets/css/rpg-home.css#L1269`，讓行動端分頁尺寸維持單一來源（`assets/css/rpg-ux.css`）。
- **驗收標準**：
  - 行動端（390×844）分頁按鈕與省略號外觀不變，且無重複樣式定義。

### 11. 正規化標籤大小寫與單複數命名

- **現況與證據**：
  - 全站 141 篇文章共有 12 組大小寫混用標籤（`docker`/`Docker`、`gitlab`/`gitLab`、`java`/`Java`、`JavaScript`/`javaScript`、`linux`/`Linux`、`redis`/`Redis`、`Spring`/`spring`、`Spring boot`/`spring Boot`、`SQL`/`sql`、`Tomcat`/`tomcat`、`Tools`/`tools`、`windows`/`Windows`），以及 `skill`（1 篇）與 `Skills`（4 篇）單複數分裂成兩個標籤頁。
- **修復步驟**：
  - 制定統一命名規範（如專有名詞首字大寫或全小寫一致），分批統一文章 front matter 標籤，並將 `skill` 併入 `Skills`（不更動原始 `date`）。
  - 檢查 `data/skills.json` 對應的標籤名稱是否需同步確認。
- **驗收標準**：
  - 標籤頁不再出現大小寫重複或 `skill`/`Skills` 分裂，且技能圖鑑統計數維持正確。

### 12. 搜尋索引體積優化與具體能力頁充實（中長期）

- **現況與證據**：
  - `search-index.json` 約 450.2 KiB（141 篇），另同時輸出遺留格式 `searchindexes.xml` 約 320.7 KiB。
  - `content/abilities/requirement-acceptance.md` 為目前唯一能力頁（`stage: 待練習`、`evidence: []`）。
- **修復步驟**：
  - 確認無外部工具依賴 `searchindexes.xml` 後，評估停用或縮減正文索引長度。
  - 隨學習與專案實踐進度逐步充實能力頁與實作證據。

### 13. 清理 `.git/` iCloud 衝突副本與已整合的殘留 worktree／分支

- **現況與證據**：
  - `.git/` 內存在 3 個 iCloud 衝突檔：`.git/refs/remotes/origin/HEAD 2`（導致 `git branch -a` 出現 `warning: ignoring ref with broken name`）、`.git/logs/refs/remotes/origin/HEAD 2`（181 KB）、`.git/objects/pack/pack-774a9cdd9a552542b5851609b9e2baab527c1d8b 2.pack`（3.0 MB 孤兒 packfile）。
  - 另有 4 個目標路徑已不存在的 `prunable` worktree（`swarm-assets-clean-397725a4`、`swarm-ci-config-e3a11b3a`、`swarm-js-search-98c4f8bc`、`swarm-layouts-css-5bc1d770`），經核對其核心改動均已整合進 `main`。
- **修復步驟**：
  1. 確認備份後移除上述 3 個 `.git/` 衝突檔並執行 `git fsck`。
  2. 執行 `git worktree prune` 並刪除 4 個已整合的舊 `swarm-*` 本地分支。
  3. 決定 `plan.md` 後續去留（移至 `docs/harness/`、加入 `.gitignore` 或完成後移除）。
- **驗收標準**：
  - `git branch -a` 與 `git worktree list` 無 broken ref 警告與殘留 `prunable` 項目，`git fsck` 正常。

---

## 建議執行順序與驗收追蹤表

| 階段 | 對應項目 | 預期結果 | 狀態 |
| --- | --- | --- | --- |
| Phase 1（收尾現有改動） | P0 #1、#2、#3 | 瀏覽器實測完成、`readme.md` 與 `rpg-theme.js` 對齊、補齊測試並拆分 commits | 未開始 |
| Phase 2（修正公開內容與產物） | P1 #4、#5、#6、#7 | 清除 `tag1`/`tag2`、RSS 只含 141 篇文章、`note-review.md`／`source-checks.json` 同步、排除 `.DS_Store` | 未開始 |
| Phase 3（清理技術債） | P2 #8、#9、#10、#11、#12、#13 | Hugo 版本對齊、清理舊 Microdata 與 dead CSS、統一標籤命名、清理 `.git/` 衝突檔與舊 worktree、中長期索引與能力頁維護 | 未開始 |

---

## 尚待確認事項與目前未測範圍

1. **待確認偏好**：
   - 是否保留目前未提交的「未存偏好時跟隨系統深色主題（`prefers-color-scheme`）」改動，還是維持原本「預設白晝」？
   - 是否要先將現有 17 個未提交修改完成實測並分批提交，再著手 P1／P2 修正？
2. **本輪未執行的檢查（留待 Phase 1／Phase 2 執行）**：
   - **真實瀏覽器 DOM／截圖與 CLS 檢查**：本機雖已有 Playwright Chromium 快取，但本輪尚未啟動本機 HTTP 伺服器進行實機驗證。
   - **Python 靜態檢查（Ruff / mypy）與教學範例隔離驗證**：本機環境未安裝 `ruff`／`mypy`，且未重跑 Java／Spring／Vue／Angular 隔離範例測試（本次未修改腳本或教學程式碼）。
   - **外部來源網址即時連網重測**：已透過靜態比對確認 `docs/source-checks.json` 缺 95 筆與 4 筆異常，實際 HTTP 重驗待連網環境執行。
