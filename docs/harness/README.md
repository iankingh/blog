# Blog 的 Harness：規則、驗證與失敗回饋

這套流程沿用目前的 Coding Agent 與既有 Hugo 檢查，讓每次改動都有可重跑的驗證、
失敗日誌及可接續的任務紀錄。`AGENTS.md` 是開發入口，檢查器提供機械式回饋；
Agent 根據錯誤修正，再重新驗證。指令文字不會取代執行環境的權限控管。

## 先跑一輪

準備 Git、Python 3、Node.js 與部署 workflow 相同的 Hugo Extended 版本。
從儲存庫執行：

```bash
python3 .github/scripts/verify-blog.py
```

命令回傳 0 才表示本輪所有網站檢查通過。預設每個檢查最多 300 秒，結果保存在
新建的系統暫存目錄，終端會印出完整路徑。明確指定位置時，必須是儲存庫外尚未存在的目錄：

```bash
python3 .github/scripts/verify-blog.py --output /tmp/blog-verification-new --timeout 300
```

每次使用新目錄，不重用既有 HTML。`report.json` 記錄各步命令、結束碼、耗時與日誌路徑，
以及驗證前後的來源 commit／工作內容指紋。`running` 是尚未完成的 checkpoint；
只有 `status: passed`、所有 checks 通過且來源未改變，才是成功。
忽略檔不在來源指紋範圍內；套件與執行環境仍需配合版本日誌判讀。

## 會跑哪些檢查

| 檢查 | 驗證範圍 |
| --- | --- |
| 工具版本 | Node 必須與 `.nvmrc` 相符且為 LTS；Hugo 必須為 Extended 且不低於 CI，版本不同會在終端與 report 明示警告；Python 記錄實際版本 |
| 文章來源 | 涵蓋所有文章且不重複的檢核清單、發布日期、摘要、來源、程式碼區塊與引用 |
| Skills 安裝片段 | 直接抽取文章 shell 範例，檢查語法並在暫存目錄測新安裝、既有目錄／檔案／有效及失效軟連結；不安裝外部 Skill |
| 搜尋互動 | 既有 Node 測試：載入、快取、競態、錯誤重試與焦點 |
| 留言 | 留言板進頁自動載入、文章點擊載入、單次請求、失敗重試、loopback 預覽與留言板固定識別碼 |
| 圖表 | Pele 固定資源完整性、真實文章圖表、SVG 識別碼、錯誤隔離與載入失敗的來源退路 |
| Python 單元測試 | 文件連結、文章與技能關聯、部署、JDK、驗證入口及錯誤處理 |
| Hugo 建置 | 正式壓縮建置，網站、快取與資源均放在當輪暫存目錄 |
| 生成內容 | 搜尋筆數、標籤大小寫、分頁、內部連結、圖片、錨點與 Finder 暫存檔 |
| Skills 生成頁面 | 依文章設定核對置頂順序、第二頁不重複置頂，並確認三篇互連／搜尋及獨立技能圖鑑 |
| 生成安全檢查 | CSP、腳本來源、內嵌程式及事件處理器等既有規則 |

建置失敗時，依賴該產物的三個生成檢查會標為 skipped，整輪仍失敗；獨立檢查可繼續產生診斷。
缺少工具與逾時也失敗。Ctrl-C 會停止當前命令及其子程序，剩餘步驟標為 skipped；
checkpoint 留下已完成的結果。若硬關閉程序，先查殘留程序與日誌，再用新輸出目錄重跑。

工具版本警告保存在該 check 的 `warnings` 欄位。較新 Hugo 的成功結果只涵蓋當輪實際版本，
不能當作已重跑 CI 固定版本；Node 版本不符或非 LTS 則直接失敗。

這個網站入口不重跑 Java／Spring／Vue／Angular 的全部文章範例，也不驗證瀏覽器外觀。
技術範例變更另見 [隔離驗證](../verification/README.md)，UI 變更需另外留下實際瀏覽器證據。
文件或 CSS 的檢查通過，不能推廣成全部教學技術內容都正確。

## 做一次有回饋的開發

1. 讀需求、當前程式與適用規則；先確認真正要改的行為。
2. 多步驟任務複製 [任務範本](task-template.md)，以 `YYYY-MM-DD-主題.md` 命名任務紀錄，寫出正常、錯誤及邊界案例。
3. 修改程式，執行本入口，讀失敗步驟的 log。環境問題與產品問題分開記錄。
4. 依證據修復並重跑；必要時補能抓到這類錯誤的回歸案例。
5. 核對需求的行為證據與剩餘限制，留下下一步；新會話以當前程式重新確認狀態。

`report.json` 證明的是當輪來源與檢查範圍。之後任何修改都可能讓它過期，不能只引用舊綠燈。
規則逐步依真實失敗調整，機械式規則放進檢查器，判斷性提醒保持短小並限縮範圍。

## CI 與證據

- `.github/workflows/verify.yml` 在 PR 執行相同入口，僅有 `contents: read`。
- 既有部署 workflow 的 build job 使用相同入口；發布仍由既有 deploy job 管理。
- CI 無論通過或失敗都嘗試上傳當輪 report 與 logs；網站產物只在驗證成功後交給後續步驟。
- PR workflow 加入儲存庫不代表已設成分支保護的 required check；該設定需要另外在 GitHub 配置。
- 日誌可能包含文章或程式片段；提交與分享前依資料性質檢查，環境機密不寫入任務紀錄。

## 任務紀錄索引

依工作主題編排，同一類由新到舊。各次驗收的環境與命令以當時版本為準，重跑請使用上方的現行操作方式。

### 專案維護、工具與發布

- 2026-12-19　[Pele 套件與根目錄整理](2026-12-19-pele-package.md)
- 2026-12-19　[本機清理、文章分類與範例驗證](2026-12-19-project-cleanup.md)
- 2026-12-19　[專案目錄與驗證工具整理](2026-12-19-project-layout.md)
- 2026-12-18　[文件分類與分支整理](2026-12-18-docs-and-branches.md)
- 2026-12-03　[Blog 專案問題盤點與修復計畫](2026-12-03-project-review-plan.md)
- 2026-12-02　[發文流程、站內連結與 README 審查](2026-12-02-documentation-review.md)
- 2026-12-01　[專案授權、留言與 Python 品質檢查](2026-12-01-repository-quality.md)
- 2026-11-26　[Hugo 獨立建置](2026-11-26-standalone-hugo.md)
- 2026-11-05　[主分支更名與 Codex 分支清理](2026-11-05-main-branch-migration.md)
- 2026-11-01　[Node 26 LTS 與維護檢查修正](2026-11-01-node26-review-fixes.md)
- 2026-10-30　[npm 鎖檔省略 registry resolved 設定筆記](2026-10-30-npm-omit-lockfile-registry-resolved.md)
- 2026-10-23　[Node.js LTS 與驗證工具升級](2026-10-23-node-lts-upgrade.md)

### 文章、教學與來源

- 2026-12-21　[七批文章審查與整併](2026-12-21-article-review.md)

- 2026-12-18　[全站技術筆記合併與逐篇查核](2026-12-18-note-audit.md)
- 2026-12-18　[第二輪文章品質改善](2026-12-18-article-quality.md)
- 2026-12-16　[Muse 應用教學精簡](2026-12-16-muse-guide.md)
- 2026-12-16　[Muse 應用](2026-12-16-muse-applications.md)
- 2026-12-15　[💡 Muse 點子收錄](2026-12-15-muse-ideas.md)
- 2026-12-08　[紀錄關注網站](2026-12-08-developer-bookmarks.md)
- 2026-11-20　[ＡＩ專案目錄](2026-11-20-frontend-ai-workspace.md)
- 2026-11-17　[GitHub／GitLab Issue 管理教學](2026-11-17-issue-management.md)
- 2026-11-03　[文獻到 Blog 的寫作流程與 Prototype 試作](2026-11-03-prototype-writing-workflow.md)
- 2026-10-31　[Skills 收藏、使用教學與首頁置頂](2026-10-31-ai-skills-collection.md)
- 2026-10-31　[AI 工具與學習資源清單補充](2026-10-31-ai-learning-resources.md)
- 2026-10-26　[Pele 文章補上影片緣由](2026-10-26-pele-video-origin.md)
- 2026-10-26　[Pele：Obsidian 使用文章與 Blog 圖表整合](2026-10-26-pele-obsidian.md)
- 2026-10-26　[Markdown 與 Mermaid 分篇整理](2026-10-26-markdown-mermaid-separation.md)
- 2026-10-25　[AI Skills 標題、用途介紹與 Codex 補充](2026-10-25-ai-skills-codex-update.md)
- 2026-10-25　[Skills 置頂筆記與 AI 工具連結清理](2026-10-25-ai-skills-and-tools.md)
- 2026-10-20　[Fred 抽獎系統與 SOLID 筆記整理至部落格](2026-10-20-fred-notes-to-blog.md)

### 版面、搜尋與閱讀體驗

- 2026-12-17　[技術閱讀與作品導覽](2026-12-17-reader-experience.md)
- 2026-12-03　[留言板進頁載入與〈AI 專案目錄〉文件範例](2026-12-03-guestbook-and-ai-docs.md)
- 2026-12-02　[技術筆記的搜尋、手機閱讀與歸檔審查](2026-12-02-reader-review.md)
- 2026-12-01　[搜尋鍵盤操作與首頁分頁](2026-12-01-search-and-home-navigation.md)
- 2026-11-25　[首頁文案與置頂筆記驗收](2026-11-25-home-featured-notes.md)
- 2026-11-24　[全站 UI/UX 審查與局部修正（2026-11-24）](2026-11-24-ui-ux-review.md)
- 2026-11-04　[冒險者、具體能力、專案與 Blog 串接](2026-11-04-adventurer-learning-loop.md)
- 2026-10-17　[首頁設計 skills 導入與原排版修整](2026-10-17-home-design-skills.md)

## 來源

- [OpenAI：repo 內的規則、Skills 與 CI](https://developers.openai.com/blog/skills-agents-sdk)
- [OpenAI：Review → Repair → Validate](https://developers.openai.com/cookbook/examples/codex/build_iterative_repair_loops_with_codex)
- [OpenAI：具體且限縮範圍的 repository rules](https://developers.openai.com/blog/custom-code-review-rules-for-codex)

這是針對本站既有工具整理的導入，未增加模型 API 或假定自動修復程式已在背景執行。
