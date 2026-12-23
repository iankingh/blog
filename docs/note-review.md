# 全部筆記整理與驗證報告

> [2026 年 12 月七批審查](verification/reports/2026-12-21-articles.md)列出 139 篇原文的處理結果。Angular 功能目錄已納入專案結構篇，合併後為 138 篇。

> [第二輪整理紀錄](harness/2026-12-18-article-quality.md)涵蓋合併後的 139 篇筆記。下表保留當時的篇名與驗證結果，兩篇 JavaScript 表格教學都連到現行整合版。

> 此頁保留 2026 年 10 月的驗證結果。合併與重編章次後的連結指向現行文章，第一輪逐篇查核見[2026 年 12 月逐篇審查](verification/reports/2026-12-18-articles.md)。

此次完成 130 篇筆記，原 73 篇公開筆記與 57 篇草稿均已整理並公開。保留檔案路徑、原文章網址與原始發布日期；2026-10-06 開始修訂，2026-10-07 完成逐篇驗證範圍與公開狀態更新，lastmod 使用實際修訂日期。

64 篇有隔離執行、編譯或模擬流程測試，另 66 篇以官方文件、原廠入口或規格查核。編譯通過、假資料與實際平台執行分別記錄，不能互相替代。

## 共通驗證結果

- Hugo Extended 0.167.0 正式建置，不使用 -D；搜尋索引收錄 130 篇唯一筆記。
- 首頁和筆記列表各 13 頁，每頁 10 篇；任務卡片最多兩欄，手機單欄，列表只顯示最近更新日期。
- 130 篇摘要、情境、分類／標籤、程式碼語言、來源與查核範圍完成檢查，無空白 code fence、未完成標題或合併衝突標記。
- 345 個 HTML 頁面的內部連結、錨點、圖片／資源與圖片 alt 檢查通過；搜尋載入、快取、競態、失敗重試、文字安全與焦點測試通過，網站安全檢查通過。
- Java 共九個範例以 JDK 25.0.4.1 原生編譯與執行，所有 class major version 為 69，逐字輸出比對通過；DecimalFormat 加測德文預設 locale，HikariCP 使用文章指定依賴。
- Vue 38 個 SFC 語法／模板編譯及 30 個 Vite 正式建置通過，另測 composable、Pinia／Vuex、memory router、SSR renderToString。
- Angular 9 個 TypeScript 區塊通過 strict 與 strictTemplates 編譯，表單、pipe、JS 匯入與圖片錯誤尺寸分支執行通過。此為 compiler 測試，不代表完整 CLI／UI 已於 Node26 實測。
- Spring Boot 3.5.16／JDK 25、springdoc 2.8.9 共 8 個測試通過，含條件 Bean、dev profile、API／OpenAPI、JPA 分頁／查詢與真實 proxy 交易回滾；資料庫是隔離 H2。
- JavaScript DOM 範例測清單、選擇／錯誤資料、搜尋與列印呼叫；matchMedia 使用假裝置值，HEIC 使用假轉換器與 Blob 測流程，沒有宣稱實際 HEIC 解碼或紙張列印完成。
- Python IP 計算及 Git 匯出腳本實測通過，Git 涵蓋檔名空格、新增、修改、刪除與無差異。

## 平台與來源限制

Windows／IE11、CentOS／Docker daemon、Redis、Tomcat、Nginx、Eclipse、Android、SQL Server、Kafka／Eureka／Gateway 叢集與外部帳號服務，未在本次 macOS 執行實機操作。文章保留適用版本、完成操作說明與讀者可自行確認的結果；舊版情境另列替代路線。資料復原沒有操作真實磁碟，安全設定沒有操作正式服務。

來源 URL 共 324 個，其中 320 個成功開啟；HTTP 成功只證明入口可讀，不代表版本、範例與原系統全部驗證完成。Phind 官方首頁本次回 404，AI 清單保留為歷史入口，未推定服務仍可使用；catb 的提問文章與兩個 GNU 手冊入口逾時，原連結保留並記錄失敗。已搬移的 Docker／Hugo／draw.io 文件入口已修正。

## 逐篇整理結果

下表的「測試」包含編譯或明確標示的 mock；實際範圍請閱讀下表「實際驗證」及 JSON 清單的 verification 欄位。每篇均已公開，版本與原來源保留在文章和完整 JSON 清單。

| # | 原檔案／文章 | 原狀態 | 修訂重點 | 實際驗證 |
| --- | --- | --- | --- | --- |
| 1 | [AI 工具清單：聊天、搜尋與翻譯](../content/post/ai/ai-tools.md) | 公開 → 修訂 | 依用途整理原工具入口與限制，將清單和未來 skills／agents專案的責任分開。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 2 | [Android Studio 第一個專案：模板、SDK 與執行確認](../content/post/android/AndroidBsN01.md) | 公開 → 修訂 | 保留建立專案流程，補上 Compose／Views差異、Gradle JDK與模擬器驗收。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 3 | [Angular NullInjectorError：定位缺少的 provider](../content/post/angular/Angular-NullInjectorError.md) | 公開 → 修訂 | 補上錯誤鏈閱讀、服務註冊及 HttpClient 的新舊配置差異。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器；執行表單驗證／提交、pipe 方法、圖片無效尺寸或 JS 匯入對應分支（沒有驗證 Canvas 畫素輸出） |
| 4 | [Angular 範本驅動表單：ngModel 與驗證](../content/post/angular/Angular-forms.md) | 草稿 → 公開 | 補齊原空白筆記，以名稱表單示範 FormsModule、name、required 與提交。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器；執行表單驗證／提交、pipe 方法、圖片無效尺寸或 JS 匯入對應分支（沒有驗證 Canvas 畫素輸出） |
| 5 | [Angular Reactive Forms：模型、驗證與提交](../content/post/angular/Angular-forms.md) | 草稿 → 公開 | 整理兩種表單的適用情境，補上型別化 FormGroup 與完整範例。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器；執行表單驗證／提交、pipe 方法、圖片無效尺寸或 JS 匯入對應分支（沒有驗證 Canvas 畫素輸出） |
| 6 | [Angular npm 安裝錯誤：peer dependency 診斷](../content/post/angular/Angular-npm-Error.md) | 公開 → 修訂 | 補上 Node、Angular、TypeScript 相容檢查，避免以 force 跳過真正的版本衝突。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 7 | [Angular CLI 專案結構：舊 NgModule 與新版差異](../content/post/angular/AngularBsN02.md) | 公開 → 修訂 | 保留 Angular 初學專案架構，補上設定檔責任、生成版本差異與啟動檢查。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 8 | [Angular CLI：開發、產生程式碼與建置](../content/post/angular/AngularCLInotes.md) | 公開 → 修訂 | 整理 serve、generate、build、test 與 update，補上本機 CLI 和 outputPath 確認。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 9 | [Angular 小抄：模板、生命週期、DI 與路由](../content/post/angular/AngularCheatSheet.md) | 草稿 → 公開 | 重整過時 API 與不完整範例，提供核心概念對照及完整路由接線。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器 |
| 10 | [Angular 部署 Tomcat：base href、靜態檔與子路徑](../content/post/angular/AngularDeployTomcat.md) | 公開 → 修訂 | 補上建置輸出與部署驗證，區分 SPA fallback、hash 路由與 API 404。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 11 | [Angular 目錄設計：依功能分組與共用邊界（已併入專案結構篇）](../content/post/angular/AngularBsN02.md) | 公開 → 修訂 | 保留小型與多模組專案的比較，將目錄範例整理為可依需求擴充的功能架構。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 12 | [Angular 與 IE11：歷史相容維護及遷移](../content/post/angular/AngularOnIE11.md) | 公開 → 修訂 | 標示 IE11 支援終止的版本界線，移除過時 beta shim 的直接套用建議。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 13 | [Compodoc：產生 Angular 檔案與檢查輸出](../content/post/angular/AngularUseCompodoc.md) | 公開 → 修訂 | 修正 CLI 選項與註解範例，補上輸入 tsconfig、版本固定及檔案範圍。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器 |
| 14 | [Angular 引入 JavaScript：ES module 與全域 script](../content/post/angular/AngularUseJavaScript.md) | 公開 → 修訂 | 清除原合併衝突與重複段落，區分 allowJs、型別宣告與 angular.json scripts。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器；執行表單驗證／提交、pipe 方法、圖片無效尺寸或 JS 匯入對應分支（沒有驗證 Canvas 畫素輸出） |
| 15 | [Angular 圖片縮放：Canvas 與型別化 Service](../content/post/angular/angular-resize-base64-image.md) | 草稿 → 公開 | 補上比例計算、載入錯誤與空 context 處理，區分縮放和格式轉換。 | Angular 20.3 ngc strict／strictTemplates 編譯通過；輔助路由元件為本地最小 fixture，未跑完整 CLI／瀏覽器；執行表單驗證／提交、pipe 方法、圖片無效尺寸或 JS 匯入對應分支（沒有驗證 Canvas 畫素輸出） |
| 16 | [Gradle 編碼排錯：JavaCompile 與 Javadoc](../content/post/developer-tools/build-tools/gradle-error.md) | 公開 → 修訂 | 以有效 build.gradle 取代空白範本，區分來源編碼與 Javadoc 語法錯誤。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 17 | [Docker 常用指令：映像、容器與排錯](../content/post/docker/docker-command.md) | 公開 → 修訂 | 整理容器生命週期、日誌、資源與空間檢查，改用正確引數並限制操作到練習容器。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 18 | [Docker Compose：Web 與 Redis 的完整練習](../content/post/docker/docker-compose.md) | 公開 → 修訂 | 補齊原筆記空白 Dockerfile，以 Node Web 和 Redis 示範服務名稱解析、健康檢查與持久化。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 19 | [Dockerfile：建立靜態網頁映像](../content/post/docker/docker-file.md) | 公開 → 修訂 | 從完整 Dockerfile 與 HTML 建置映像，補上 context、快取、COPY 及執行結果。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 20 | [Docker Swarm：服務部署、更新與回滾](../content/post/docker/docker-swarm.md) | 草稿 → 公開 | 補上 manager 初始化與單節點練習，整理 service、replica、task 與環境變數更新。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 21 | [Docker Volume：持久化、掛載與備份](../content/post/docker/docker-volumes.md) | 草稿 → 公開 | 重整 volume、bind mount 與唯讀掛載範例，補上實際寫入確認、備份還原與多主機限制。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 22 | [CentOS 8 的 Docker 安裝紀錄與替代路線](../content/post/docker/install-docker-on-centos8.md) | 公開 → 修訂 | 標示 CentOS Linux 8 結束維護，區分歷史套件操作與目前受支援系統的安裝確認。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 23 | [Windows WSL 2 與 Docker：安裝前檢查及錯誤排除](../content/post/docker/install-docker-on-windows-WSL.md) | 公開 → 修訂 | 保留 0x80370102 與 0xc03a001a 情境，補上虛擬化、WSL 狀態與 Docker 整合的診斷順序。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 24 | [Eclipse 型別階層：檢視繼承與實作](../content/post/eclipse/OpenTypeHierarchy.md) | 公開 → 修訂 | 補上選取型別、切換階層檢視及無法找到子類別時的檢查方式。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 25 | [Eclipse UTF-8：工作區、專案與建置一致性](../content/post/eclipse/eclipseSettingUtf-8.md) | 公開 → 修訂 | 補齊編碼設定層級、換行與 Maven／Gradle 的一致性檢查，避免只改顯示設定。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 26 | [Eclipse 與 JUnit 5：建立並執行測試](../content/post/eclipse/eclipseUseJUnit.md) | 公開 → 修訂 | 補上完整測試與 Maven 依賴，確認 IDE 測試及命令列建置使用同一版本。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 27 | [Git 匯出版本差異：固定目標提交並保留空白路徑](../content/post/git/GIT-export-diff-file.md) | 公開 → 修訂 | 補齊從兩個版本匯出改動檔案的可靠指令碼，排除刪除檔並記錄刪除清單。 | 隔離Git repo測空白檔名、修改/新增/刪除與無差異ZIP，內容與目標提交一致 |
| 28 | [Git 分支同步：把主分支更新帶入工作分支](../content/post/git/git-branch-update-master.md) | 公開 → 修訂 | 說明 fetch、fast-forward 與 merge 的差異，補上衝突處理及中止方式。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 29 | [Git 基本流程：檢查、暫存與提交](../content/post/git/git-command.md) | 草稿 → 公開 | 補齊 status、diff、add、commit 的操作順序，區分工作目錄與暫存區。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 30 | [Git 提交訊息：Conventional Commits 與拆分原則](../content/post/git/git-commit-message.md) | 草稿 → 公開 | 修正 type、scope 的格式，提供繁體中文提交示例與不相容變更標示。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 31 | [Git 排錯：本機修改阻擋切換與合併衝突](../content/post/git/git-error.md) | 公開 → 修訂 | 以儲存修改為起點，補上 stash、衝突診斷與復原確認，移除無條件 hard reset 的建議。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 32 | [Git 日常筆記：遠端、忽略規則與回復提交](../content/post/git/git-note.md) | 公開 → 修訂 | 重整易混淆指令，區分 revert、reset 與工作目錄還原。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 33 | [GitLab 認證失敗：HTTPS 憑證與 SSH 診斷](../content/post/git/gitLab-error.md) | 公開 → 修訂 | 補上 token、認證快取與 SSH 的核對順序，區分 401、403、憑證和網路問題。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 34 | [Hugo 程式碼高亮：Prism 與內建 Chroma](../content/post/hugo/HugoAddPrism.md) | 公開 → 修訂 | 說明原 Prism 整合方式與現行 Hugo 高亮選擇，避免雙重包裝同一段程式碼。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 35 | [Hugo Disqus：識別碼、本機停用與留言整合](../content/post/hugo/HugoAddisqus.md) | 公開 → 修訂 | 補上穩定討論識別碼與動態載入限制，修正為本機啟用留言的錯誤建議。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 36 | [Hugo GA4：正式站載入與事件確認](../content/post/hugo/hugoAddGoogleAnalytics.md) | 公開 → 修訂 | 補上本站的本機停用行為、Measurement ID 與 GA4 的實際驗證範圍。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 37 | [Hugo 基礎：建立文章、圖片與本地建置](../content/post/hugo/hugonotes.md) | 公開 → 修訂 | 修正安裝及 static 路徑，補上草稿、發布／更新日期與子目錄預覽流程。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 38 | [HikariCP 連線逾時：診斷與可重現範例](../content/post/java/HikariPool-1-error.md) | 公開 → 修訂 | 保留連線池耗盡重現程式，補上適用依賴版本及相關 Java 筆記。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69）；HikariCP 7.0.2／H2 2.4.240／SLF4J API 2.0.17；借滿、逾時與釋放後再借，標準輸出逐字比對通過 |
| 39 | [Java heap space：記憶體不足的診斷與確認](../content/post/java/Java-heap-space.md) | 公開 → 修訂 | 區分堆空間不足、GC 壓力與資源未關閉，補上 heap dump 診斷及 Tomcat 設定位置。 補上 JDK 25 適用環境與新版替代路線，保留未實測限制。 | JDK 25 的 JVM 記憶體診斷、啟動引數與官方文件查核；未提供可執行 app.jar，未重現實際 heap 故障，也未測試 Tomcat 平台設定 |
| 40 | [Java 數字格式：DecimalFormat 與 BigDecimal](../content/post/java/java-DecimalFormat.md) | 公開 → 修訂 | 保留格式與金額範例，查核 Locale、捨入及精度，補上系列連結。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69）；預設與德文 locale，標準輸出逐字比對通過 |
| 41 | [Java 排錯：編譯問題、例外與版本不一致](../content/post/java/java-error.md) | 草稿 → 公開 | 建立編譯、類別載入與執行例外的診斷順序，補齊 Eclipse unresolved compilation problems 的處理。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69），標準輸出與本文完全一致 |
| 42 | [Java 入門 00：JDK 安裝與環境確認](../content/post/java/java_tutorial_0.md) | 公開 → 修訂 | 以 JDK 25 整理 Windows 安裝、版本確認、PATH 排錯與第一個編譯練習。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69），標準輸出與本文完全一致 |
| 43 | [Java 入門 01：編譯並執行第一支程式](../content/post/java/java_tutorial_1.md) | 公開 → 修訂 | 從 HelloJava.java 到 class 檔，補上檔名規則、classpath、預期輸出與常見錯誤。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69），標準輸出與本文完全一致 |
| 44 | [Java 入門 02：基本型別、預設值與跳脫字元](../content/post/java/java_tutorial_2.md) | 公開 → 修訂 | 修正 boolean 大小與浮點範圍說明，示範數值提升、欄位預設值及字元輸出。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69），標準輸出與本文完全一致 |
| 45 | [Java 入門 03：變數、初始化與作用域](../content/post/java/java_tutorial_3.md) | 公開 → 修訂 | 補齊區域、實體及靜態變數的差異，使用完整範例觀察兩個物件的狀態。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；1 個 class 均為版本 69），標準輸出與本文完全一致 |
| 46 | [Java 入門 04：封裝、繼承與多型](../content/post/java/java_tutorial_4.md) | 公開 → 修訂 | 以技能介面和角色物件示範物件導向，補上可執行程式與設計限制。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；5 個 class 均為版本 69），標準輸出與本文完全一致 |
| 47 | [Java 多型：介面、覆寫與執行時派發](../content/post/java/polymorphism.md) | 公開 → 修訂 | 保留完整多型範例，補上系列導覽與編譯／執行結果查核。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（java 25.0.4.1／javac 25.0.4.1；4 個 class 均為版本 69）；多型呼叫，標準輸出逐字比對通過 |
| 48 | [HEIC 轉 JPEG：heic2any 的載入、錯誤與輸出限制](../content/post/javascript/Heic2any.md) | 公開 → 修訂 | 補上 Blob 陣列、錯誤處理與 object URL 清理，區分圖片轉換和 metadata 保留。 | 本文事件流程以假 Blob／轉換器測單張、陣列、錯誤、input 恢復與 URL 清理；未提供 HEIC 樣本，未驗證真實解碼、方向、色彩或 metadata |
| 49 | [列印隱藏按鈕：CSS print media 與預覽確認](../content/post/javascript/Hide-Button-when-printing.md) | 公開 → 修訂 | 以有效 HTML 與列印樣式取代不存在的 div media 屬性，補上列印預覽驗證。 | 本文HTML直接於jsdom執行，核對DOM／事件與錯誤分支；列印只驗證print呼叫及樣式，紙張輸出未實機測試 |
| 50 | [JavaScript 陣列產生表格：安全文字與完整欄位](../content/post/javascript/dynamic-table.md) | 公開 → 修訂 | 以小型本地資料取代過長的銀行清單，保留陣列轉表格情境並補上文字轉義。 | 本文HTML直接於jsdom執行，核對DOM／事件與錯誤分支；列印只驗證print呼叫及樣式，紙張輸出未實機測試 |
| 51 | [行動裝置偵測：以版面與功能能力取代 UA 猜測](../content/post/javascript/detect-mobile-device.md) | 公開 → 修訂 | 保留 userAgent 比對的歷史情境，補上 matchMedia、觸控與鍵盤測試的限制。 | 本文 HTML 在 jsdom 以 matchMedia fixture 測初始輸出與 change 事件；未辨識實際手機硬體 |
| 52 | [JavaScript 核心複習：型別、作用域與物件傳遞](../content/post/javascript/joinWillJavaScriptCourse.md) | 草稿 → 公開 | 保留課程主題，修正傳值、原始型別與全域性變數的誤解，補上可執行觀察。 | Node實際執行，輸出與本文一致 |
| 53 | [JavaScript JSON 下拉選單：解析、選項與選取結果](../content/post/javascript/select-JsonList.md) | 草稿 → 公開 | 保留機構清單選取情境，補上 JSON 格式檢查、預設選項及安全渲染。 | 本文HTML直接於jsdom執行，核對DOM／事件與錯誤分支；列印只驗證print呼叫及樣式，紙張輸出未實機測試 |
| 54 | [JavaScript 表格搜尋：保留欄位並篩選整列](../content/post/javascript/dynamic-table.md) | 草稿 → 公開 | 修正原本隱藏個別儲存格造成的欄位錯位，補上計數與空結果。 | 本文HTML直接於jsdom執行，核對DOM／事件與錯誤分支；列印只驗證print呼叫及樣式，紙張輸出未實機測試 |
| 55 | [Kafka Eagle／EFAK：歷史監控配置與 Kafka 版本界線](../content/post/kafka/kafka-eagle.md) | 草稿 → 公開 | 重整舊 ZooKeeper 配置，補上 listener、JMX、認證與 KRaft 替代的核對順序。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 56 | [CentOS Linux 8 安裝紀錄：VM 流程與 EOL 說明](../content/post/linux/Install-CentOS-8.md) | 草稿 → 公開 | 補齊原本空白的安裝章節，採 VM 說明磁碟、網路與帳號設定，標示替代發行版。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 57 | [Linux 基礎指令：路徑、檔案與許可權](../content/post/linux/LinuxCommand.md) | 公開 → 修訂 | 修正 HOME 變數與 chmod 範例，以明確檔案展示讀寫及執行許可權。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 58 | [Linux 網路工具：ss、systemctl 與 firewalld](../content/post/linux/linux-must-install-software.md) | 公開 → 修訂 | 補齊網路與防火牆診斷，修正 firewalld state 和 zone 的混淆。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 59 | [IP 與子網：IPv4、IPv6、私有位址和 CIDR](../content/post/network/IP.md) | 公開 → 修訂 | 修正所有 IP 都全域唯一的說法，補上私有範圍、路由與可重現的子網計算。 | Python ipaddress實際執行，四行輸出一致 |
| 60 | [SSL、TLS 與 HTTPS：憑證、握手和驗證限制](../content/post/network/SSLandTLSandHttps.md) | 公開 → 修訂 | 修正鎖頭代表網站可信的說法，區分加密、憑證與應用安全，補上排錯順序。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 61 | [Chrome DevTools Overrides：本地模擬回應與保留修改](../content/post/developer-tools/chromeTools.md) | 公開 → 修訂 | 補上建立 override、確認生效和停用流程，區分 DOM 修改與真正來源檔案。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 62 | [hosts 設定：本地名稱對映與 DNS 診斷](../content/post/network/hosts.md) | 公開 → 修訂 | 補上有效格式、平臺路徑與驗證方式，區分 hosts、DNS 快取與 HTTPS 憑證。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 63 | [Windows 路由：字首、介面與暫時規則](../content/post/network/windows-route.md) | 公開 → 修訂 | 補上最長字首優先與 metric 比較，提供有前提的測試路由及精確移除方式。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 64 | [Windows 網路排錯：IP、DNS、TCP 與程式](../content/post/network/windowsNetCmd.md) | 公開 → 修訂 | 修正 Run 快捷鍵及混用 Linux netstat 引數，建立分層診斷順序。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 65 | [Windows Nginx：靜態站、反向代理與設定檢查](../content/post/server/nginx/NginxForwindows.md) | 草稿 → 公開 | 補上完整 nginx.conf，保留 Windows 路徑與 reload 操作並說明平臺限制。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 66 | [FTP、FTPS 與 SFTP：協定和連線埠差異](../content/post/network/FTPvsFTPSvsSFTP.md) | 草稿 → 公開 | 修正主動／被動模式的方向及 FTPS 分類，提供連線選擇與診斷依據。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 67 | [高可用性架構：Active-Active、備援與故障測試](../content/post/system-design/HighAvailability.md) | 公開 → 修訂 | 查核原 HA 說明，區分負載平衡、資料一致性、RTO/RPO 與單點故障。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 68 | [Java 工程師學習地圖：基礎、交付與架構能力](../content/post/java/Java技術人員技能.md) | 公開 → 修訂 | 將原技術名單整理為可驗證的能力層級，保留 Spring、容器、資料與測試主題。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 69 | [Markdown 筆記：語法、程式碼與 Hugo 差異](../content/post/markdown/Markdown.md) | 公開 → 修訂 | 保留 Markdown 語法、程式碼、表格、換行與 Hugo 差異，移除圖表渲染教學，改用 markdown-basics 網址。 | 本輪內容與網址驗收見[分篇整理紀錄](harness/2026-10-26-markdown-mermaid-separation.md)；原範例與來源保留，未實際操作外部 Live Editor 或檔案匯出。 |
| 70 | [系統分析 SA：釐清需求與可驗收規格](../content/post/system-design/SA.md) | 公開 → 修訂 | 將原對話摘要整理為需求分析流程，補上衝突需求、產物與驗收例子。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 71 | [技術提問：重現步驟、預期結果與診斷證據](../content/post/resources/ask-questions.md) | 公開 → 修訂 | 保留原提問與除錯主題，整理成可複製模板，移除難以辨識來源的個人經驗敘事。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 72 | [技術閱讀清單：Spring、全端與 JavaScript 的選讀方式](../content/post/resources/book.md) | 草稿 → 公開 | 保留原待讀書單，補上主題、版本限制與閱讀產出，不假裝已完成閱讀。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 73 | [Windows MongoDB：免安裝配置與 mongosh 確認](../content/post/database/mongodb/mongodb_install.md) | 公開 → 修訂 | 保留 ZIP 安裝情境，補上有效 YAML、資料目錄、localhost 與 shell 測試。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 74 | [Vagrant：VM 生命週期、SSH 與共享檔案](../content/post/devops/vagrant.md) | 公開 → 修訂 | 修正 provision 和 ssh-config 的用途，保留歷史 CentOS box並補上目前選版方法。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 75 | [Windows 開發工具清單：用途與安裝後檢查](../content/post/windows/windows_裝機必裝.md) | 公開 → 修訂 | 將原裝機名單分類，補上重複功能取捨、來源與版本記錄。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 76 | [Windows 修復環境複製資料：Notepad 與磁碟辨識](../content/post/windows/使用notepad指令救援資料.md) | 公開 → 修訂 | 保留 WinRE 檔案對話方塊的操作情境，區分一般檔案複製與真正故障磁碟救援。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 77 | [前後端分離：API 契約、部署與成本](../content/post/software-design/前後端分離.md) | 公開 → 修訂 | 保留架構比較，補上契約例子、驗證責任與匯入判斷。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 78 | [軟體與網路名詞：NAT、代理、加密與認證](../content/post/network/名詞.md) | 公開 → 修訂 | 補齊原空白術語，修正 ping、Socket 與數位簽章的混淆。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 79 | [API 文件工具：OpenAPI、Slate 與 apiDoc 的選擇](../content/post/developer-tools/寫程式API文件的工具.md) | 公開 → 修訂 | 補上契約來源、生成方式與限制，提供最小 OpenAPI 檔案。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 80 | [Mermaid 筆記：流程圖語法、驗證與匯出](../content/post/developer-tools/畫流程圖的工具.md) | 草稿 → 公開 | Mermaid 語法集中為專文；接續使用者需求，以 Pele 1.10.0 顯示原流程圖並保留可展開來源，新增 Obsidian 使用文章連結。 | 分篇歷史見[前輪紀錄](harness/2026-10-26-markdown-mermaid-separation.md)；本輪結果及限制見[Pele 整合紀錄](harness/2026-10-26-pele-obsidian.md)，不沿用前輪的程式碼展示驗收。 |
| 81 | [金額計算與浮點誤差：整數單位、Decimal 與捨入](../content/post/javascript/算錢用浮點，遲早被人扁.md) | 公開 → 修訂 | 保留 0.1 加 0.2 的例子，補上金額表示、四捨五入與分攤規則。 | Node 實際執行三行浮點／整數輸出，與本文一致；業務捨入規則不由示例推定 |
| 82 | [Redis 安裝：本機 Docker 與平臺選擇](../content/post/database/redis/redis-Install.md) | 公開 → 修訂 | 修正 Redis port 對映及舊 Windows 移植版資訊，提供 localhost 測試與停止流程。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 83 | [Redis 指令：鍵值、到期與資料結構](../content/post/database/redis/redis-command.md) | 草稿 → 公開 | 補齊原本空白的 SET/GET，提供可核對結果的本地練習及 SCAN 注意事項。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 84 | [Redis 設定：監聽、記憶體與持久化](../content/post/database/redis/redis-config.md) | 草稿 → 公開 | 移除不能直接使用的編號設定片段，補上有效 redis.conf 與核對方式。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 85 | [Tomcat 設定：JNDI、環境變數與 JVM 引數](../content/post/server/tomcat/tomcatSetEnvironment.md) | 公開 → 修訂 | 保留 context.xml 的 JNDI 情境，說明它與 OS 環境及 Spring profile 的差異。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 86 | [Tomcat server.xml：上傳限制與應用部署](../content/post/server/tomcat/tomcatSetserverxml.md) | 公開 → 修訂 | 修正 maxPostSize 的範圍，補上 Connector、multipart 與獨立 Context 設定方式。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 87 | [Tomcat Manager：角色、使用者與存取範圍](../content/post/server/tomcat/tomcatSettingUser.md) | 公開 → 修訂 | 修正不合法 XML 佔位值，補上 manager-gui 許可權及 401／403 診斷。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 88 | [Spring Boot API 文件：Swagger 2 歷史整合與 OpenAPI 3](../content/post/spring/boot/spring-boot-Swagger2.md) | 草稿 → 公開 | 保留 Springfox 2.2.2 情境，補上相容界線、現代 springdoc 替代與驗證方式。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；本文 HelloController 於 MockMvc 回 /api/hello 與 /v3/api-docs，核對 JSON 與 API 路徑；未用瀏覽器呼叫 Swagger UI 或跑原 Springfox2 |
| 89 | [Spring Profile 與 Maven Profile：執行期和建置期](../content/post/spring/boot/spring-boot-active-profile.md) | 草稿 → 公開 | 補上可比較的配置與啟動命令，說明 profile 不會自動在兩種工具間同步。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；本文 BannerConfig 與 application-dev.properties 於 @ActiveProfiles(dev) context 執行，確認 notes.banner=development；Maven profile 未另設情境 |
| 90 | [ConditionalOnProperty：條件式 Bean 與測試](../content/post/spring/boot/spring-boot-conditionalOnProperty.md) | 草稿 → 公開 | 清除 TODO 與過時註解屬性，完整示範存在、false、true 和缺值的行為。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；直接編譯本文 DemoConfig／DemoConfigTest，true／false／缺值 3 個 ApplicationContextRunner 測試通過 |
| 91 | [Spring Boot 核心觀念：自動配置、設定與可驗證回答](../content/post/spring/boot/spring-boot-interview.md) | 公開 → 修訂 | 查核原面試題中的過度簡化說法，補上共用練習專案與實際診斷方式。原二十題主題逐項對照並補上版本界線。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；本文 NoteApplication 共用入口供 8 個測試使用；未測實際生產服務 |
| 92 | [Spring Cloud Eureka：服務註冊與健康確認](../content/post/spring/cloud/spring-cloud-Eureka.md) | 草稿 → 公開 | 補齊 server/client 配置、相容版本與本地雙服務確認，區分註冊和負載平衡。 補上 JDK 25 適用環境與新版替代路線，保留未實測限制。 | 官方相容表與 Gateway／Eureka 文件查核，補上 Boot 3.5.16／JDK 25／Cloud 2025.0.x 的替代路線；未在本次編譯或啟動 Spring Cloud 服務／叢集 |
| 93 | [Spring Cloud Gateway：路由、過濾與 Actuator 邊界](../content/post/spring/cloud/spring-cloud-Gateway.md) | 公開 → 修訂 | 整理舊 WebFlux Gateway 配置，補上本地後端、路徑改寫與安全的端點確認。 補上 JDK 25 適用環境與新版替代路線，保留未實測限制。 | 官方相容表與 Gateway／Eureka 文件查核，補上 Boot 3.5.16／JDK 25／Cloud 2025.0.x 的替代路線；未在本次編譯或啟動 Spring Cloud 服務／叢集 |
| 94 | [Spring Data JPA：Repository 與分頁查詢](../content/post/spring/spring-data-Jpa-Notes.md) | 公開 → 修訂 | 查核原 Repository 小抄，補上 Entity、查詢範例和新版排序介面的差異。補回原 Repository 介面比較、衍生查詢／JPQL／native 分類，固定 H2 實測。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；本文 Entity、Repository 與增補查詢片段於 H2 2.3.232 實測分頁、衍生方法、JPQL 與 native query，含查無資料分支；未連 SQL Server 等外部 DB |
| 95 | [Transactional：代理、回滾與交易範圍](../content/post/spring/spring-transactional.md) | 草稿 → 公開 | 修正 Spring 與 JTA 註解比較，補上真正經過代理的回滾測試與限制。 環境統一為 JDK 25，原生編譯並核對 class 版本 69 與輸出。 | JDK 25 原生編譯與執行（25.0.4.1；class 版本 69），Spring Boot 3.5.16／springdoc 2.8.9／H2 2.3.232；本文 TaskService／TaskServiceTest 經 Spring 真實 proxy 呼叫，例外後查詢確認回滾；未模擬分散式交易 |
| 96 | [SQL Server T-SQL：建表、修改欄位與交易練習](../content/post/database/sql/sql-command.md) | 公開 → 修訂 | 修正 SQL Server ADD COLUMN 說法，補上完整暫存表練習與預期查詢結果。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 97 | [SQL Server 許可權：Login、User 與最小角色](../content/post/database/sql/sql-server.md) | 公開 → 修訂 | 補上伺服器與資料庫身份差異，以無登入測試使用者驗證 SELECT 許可權。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 98 | [VS Code Remote SSH：連線、遠端資料夾與 Vagrant](../content/post/developer-tools/vscode/VSCodeUseRemote.md) | 公開 → 修訂 | 補齊原測試章節，以示例主機取代真實公網地址，說明遠端server與extension範圍。 | 官方文件／原廠入口與規格查核，程式碼和內部連結完成靜態檢查；需特定平台、帳號、服務或叢集的步驟未實機執行，文內列出讀者確認方式 |
| 99 | [Vue 教學 00：學習路線與共用練習環境](../content/post/vue/vue-00-學習路線總整理.md) | 草稿 → 公開 | 建立可重現的 Vue 3 練習專案，依基礎、元件、路由、狀態管理與工程化循序完成 31 個主題。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 100 | [Vue 教學 01：宣告式畫面與第一個元件](../content/post/vue/vue-01-Vue概述.md) | 草稿 → 公開 | 用計數器理解 Vue 如何把狀態對映成畫面，區分模板、事件與應用程式掛載。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 101 | [Vue 教學 02：模板語法、表單與條件渲染](../content/post/vue/vue-02-Vue-js基礎.md) | 草稿 → 公開 | 完成可新增留言的表單，練習 v-model、事件、屬性繫結與條件顯示。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 102 | [Vue 教學 03：列表渲染與穩定的 key](../content/post/vue/vue-03-列表渲染.md) | 草稿 → 公開 | 以排序與刪除任務示範 v-for，避免用索引作為可變動清單的識別值。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 103 | [Vue 教學 04：ref、reactive 與模板引用](../content/post/vue/vue-04-ref與reactive.md) | 草稿 → 公開 | 區分響應式資料與 DOM 引用，修正原始筆記中的 TypeScript 與模板語法。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 104 | [Vue 教學 05：watch 與副作用清理](../content/post/vue/vue-05-watch監視屬性.md) | 草稿 → 公開 | 監看特定資料並取消過期操作，區分 computed、watch 與 watchEffect 的責任。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 105 | [Vue 教學 06：生命週期與資源釋放](../content/post/vue/vue-06-生命週期.md) | 草稿 → 公開 | 以計時器示範掛載、更新與解除安裝，確保元件移除後不留下背景工作。補上主要 hook、KeepAlive 與 SSR 時機對照。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 106 | [Vue 教學 07：自訂 composable 與可重用狀態](../content/post/vue/vue-07-自定義hooks.md) | 草稿 → 公開 | 把計數器邏輯抽成 useCounter，辨識每次呼叫獨立的狀態與共用單例。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；本文store/composable直接匯入測試狀態、action與錯誤分支 |
| 107 | [Vue 教學 08：進階響應式、唯讀資料與插槽](../content/post/vue/vue-08-響應式進階整理.md) | 草稿 → 公開 | 比較 shallowRef、readonly 和 toRaw，並用插槽把資料邏輯與呈現分開。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 108 | [Vue 教學 09：元件拆分、props 與事件](../content/post/vue/vue-09-元件化.md) | 草稿 → 公開 | 完成可刪除的待辦元件，讓父元件持有資料、子元件回報操作。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 109 | [Vue 教學 10：Composition API 的組織方式](../content/post/vue/vue-10-Composition-API.md) | 草稿 → 公開 | 用可搜尋的待辦列表組合 ref、computed 與函式，理解 setup 的責任與 Options API 的對照。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 110 | [Vue 教學 11：元件通訊與 Pinia 的分工](../content/post/vue/vue-11-元件通訊與Pinia.md) | 草稿 → 公開 | 依狀態的使用範圍選擇 props、事件、provide 或 Pinia，並練習 storeToRefs。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；本文store/composable直接匯入測試狀態、action與錯誤分支 |
| 111 | [Vue 教學 12：attrs、公開方法與依賴注入](../content/post/vue/vue-12-元件通訊進階.md) | 草稿 → 公開 | 完成可聚焦的輸入元件，示範屬性透傳、defineExpose 與跨層 provide / inject。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 112 | [Vue 教學 13：v-model、自訂指令與衍生資料](../content/post/vue/vue-13-Vue3進階實務整理.md) | 草稿 → 公開 | 完成可雙向繫結的輸入元件，對照 Vue 3 的 modelValue 協定與 defineModel。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 113 | [Vue 教學 14：路由的角色與網址對映](../content/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md) | 草稿 → 公開 | 釐清 Router、RouterLink、RouterView 與頁面元件的分工，建立 SPA 路由的操作流程。 | Vue Router API文件查核；memory history實測命名參數、query、resolve與守衛導向 |
| 114 | [Vue 教學 15：建立可運作的路由骨架](../content/post/vue/vue-14-認識VueRouter與建立第一個路由專案.md) | 草稿 → 公開 | 提供入口、路由器、兩個頁面與展示區的完整檔案，作為後續路由章節的基礎。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 115 | [Vue 教學 16：匹配、重新導向與找不到頁面](../content/post/vue/vue-15-Vue-Router基礎.md) | 草稿 → 公開 | 在共用骨架加入任務頁、重新導向與 404，檢查路由匹配的完整行為。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 116 | [Vue 教學 17：to 的字串與物件寫法](../content/post/vue/vue-16-to的兩種寫法.md) | 草稿 → 公開 | 比較固定網址與命名路由導航，避免以 path 搭配 params 造成引數遺失。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；memory history實測命名參數、query、resolve與守衛導向 |
| 117 | [Vue 教學 18：history、hash 與部署基底](../content/post/vue/vue-17-history與hash模式.md) | 草稿 → 公開 | 說明兩種網址模式、子目錄部署與重新整理 404 的修正方式。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 118 | [Vue 教學 19：命名與巢狀路由](../content/post/vue/vue-18-命名與巢狀路由.md) | 草稿 → 公開 | 建立帶子頁的任務殼層，理解相對 children path 與第二層 RouterView。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 119 | [Vue 教學 20：路由元件重用與資料重新整理](../content/post/vue/vue-19-路由元件生命週期.md) | 草稿 → 公開 | 以任務識別碼變動示範元件重用，避免只在 mounted 讀取一次 params。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 120 | [Vue 教學 21：query 與 params 的接收及驗證](../content/post/vue/vue-20-路由傳參query與params.md) | 草稿 → 公開 | 用任務編號與頁碼比較路徑引數、查詢引數，避免直接把網址值當成可信數字。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；memory history實測命名參數、query、resolve與守衛導向 |
| 121 | [Vue 教學 22：路由 props 與解耦的頁面](../content/post/vue/vue-21-路由props配置.md) | 草稿 → 公開 | 將 route 轉成元件 props，讓任務頁可獨立使用與測試。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 122 | [Vue 教學 23：replace 與瀏覽器歷史](../content/post/vue/vue-22-程式導航與瀏覽器歷史.md) | 草稿 → 公開 | 透過返回鍵實驗 push 與 replace，選擇適合登入導向與篩選更新的行為。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 123 | [Vue 教學 24：程式導航與失敗處理](../content/post/vue/vue-22-程式導航與瀏覽器歷史.md) | 草稿 → 公開 | 按操作結果導航，使用 useRouter、push、replace 與 navigation failure 判斷完成狀態。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 124 | [Vue 教學 25：守衛、延遲載入與導航測試](../content/post/vue/vue-23-Vue-Router進階.md) | 草稿 → 公開 | 完成本機模擬登入守衛，理解前端攔截的限制與 lazy route 的建置行為。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；memory history實測命名參數、query、resolve與守衛導向 |
| 125 | [Vue 教學 26：Pinia 狀態、getter 與非同步 action](../content/post/vue/vue-24-Pinia集中式狀態管理.md) | 草稿 → 公開 | 以本地任務資料完成 loading、錯誤與 storeToRefs 的操作流程。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；本文store/composable直接匯入測試狀態、action與錯誤分支 |
| 126 | [Vue 教學 27：Vuex 4 與既有狀態管理維護](../content/post/vue/vue-25-Vuex狀態管理.md) | 草稿 → 公開 | 保留 Vuex 的 state、getter、mutation、action 流程，並對照新專案的 Pinia 路線。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證；本文store/composable直接匯入測試狀態、action與錯誤分支 |
| 127 | [Vue 教學 28：Vite 建置、環境變數與資源路徑](../content/post/vue/vue-26-Vite工具.md) | 草稿 → 公開 | 補齊 Vite 專案設定，區分開發服務、正式建置與公開環境變數。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 128 | [Vue 教學 29：Transition 與列表動畫](../content/post/vue/vue-27-Vue動畫.md) | 草稿 → 公開 | 完成進出場與排序動畫，讓 key、CSS class 與降低動態偏好互相配合。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |
| 129 | [Vue 教學 30：SSR 的伺服器邊界與最小範例](../content/post/vue/vue-28-SSR服務端渲染.md) | 草稿 → 公開 | 使用 Node 與 Vue server-renderer 回傳 HTML，釐清 SSR、hydration 與跨請求狀態。 | 直接匯入本文createPage，SSR renderToString輸出及文字轉義通過；HTTP與hydration非此測試範圍 |
| 130 | [Vue 教學 31：電影目錄實作與本地模擬資料](../content/post/vue/vue-29-實戰doubanmovie.md) | 草稿 → 公開 | 保留豆瓣電影專案的搜尋與列表情境，以本地 JSON 完成可重現的載入、錯誤與篩選流程。 | SFC/script/template編譯與隔離Vite正式建置通過；非完整瀏覽器互動驗證 |

## 重跑與原始紀錄

- [整體驗證結果](../verification/validation-results.json)。
- [64 篇範例驗證範圍](../verification/example-results.json)。

- [逐篇 JSON 檢核清單](../verification/note-review.json) 包含原始日期、版本情境、原缺漏、來源與 HTTP 結果。
- [來源 URL 結果](../verification/source-checks.json)。
- [隔離測試工具與鎖定版本](verification/README.md)。
- [本地 UI 抽查紀錄](../verification/preview-checks.json)。

上述數據記錄 2026-10-07 的內容整理與技術驗證，不代表每次部署都重跑全部範例。該版本後續已提交及部署；個別部署狀態以 GitHub Actions 與 Release 為準。

## 呈現調整與版本留存

2026-10-07 移除獨立站內查核頁與文章中的制式查核段落，將原始來源併入單一「參考資料」區塊。技術驗證證據、原始發布日期與 reviewedAt 保留；presentationUpdatedAt 記錄此次呈現調整時間，lastmod 記錄文章實際修訂時間。

完整紀錄留存在本 Markdown 與 JSON；每次正式部署成功後，以 Tag／Release 連結到該提交的固定版本，避免後續修改影響歷史查核紀錄。

此次呈現調整的驗證（2026-10-07）：

- 130 篇文章的原始網址集合、程式碼範例與參考區塊前的教學內容均與修訂前一致；原發布日期與 JSON 中的技術查核日期、來源及證據未改動。
- 移除 130 個制式查核段落與 88 個來源子標題（67 個「原始筆記保留的來源」、21 個「原始筆記的其他連結」）；參考列表均只有一個標題，沒有重複網址。
- Hugo Extended 0.167.0 正式建置成功；內容、130 筆搜尋索引、首頁／筆記各 13 × 10 分頁、內部連結與安全檢查通過，本次產出 345 個 HTML（較原查核少一個獨立頁面）。
- `test_deployment_release.py` 的 17 個隔離測試通過，涵蓋 Pages 精確 SHA、成功／失敗／逾時、Tag 衝突、跨日重跑、既有 Tag／Release、建立失敗與 CLI 引數；所有 GitHub 回應均為模擬，未建立真實版本。
- 本地抽查 SQL 的合併來源與未實測限制、Vue／Java 系列導覽及首頁，確認每頁 10 篇與 130／13 頁資訊正常。清除既有預覽目錄中的舊頁面 HTML 後，已刪頁面回傳 404。
- 部署工作流程的 YAML 語法與觸發設定檢查通過。此處記錄發布前的本地與模擬結果；正式部署及自動 Release 的執行狀態，以對應的工作流程日誌與 Release 為準。

## JDK 25 與 MENU 間距調整

本次修訂將 18 篇 Java／Spring／Spring Cloud 筆記的現行環境及替代路線統一到 JDK 25；保留原技術情境、發布日期及來源。Java／Spring 的執行證據已重跑，Vue／Angular／其他平台的技術證據沿用既有查核日期，沒有宣稱本次重新執行。

- Java：java／javac 均為 OpenJDK 25.0.4.1，六個基礎範例與三個完整範例原生編譯，所有產物 class major version 為 69；標準輸出一致，DecimalFormat 的德文 locale 也通過。
- Spring：使用文章共用 POM 的 Boot 3.5.16、java.version=25、springdoc 2.8.9、H2 2.3.232；隔離 clean test 產生 7 個主程式 class 與 5 個測試 class，均為版本 69，8 tests／0 failures／0 errors／0 skipped。Mockito agent 從實際 Maven 依賴路徑載入。
- 版本防護：六項隔離測試涵蓋舊 java、舊 javac、工具缺少、Java 8／21 bytecode、preview class 及無編譯產物；錯誤時不記錄為 JDK 25 驗證成功；另以實際 OpenJDK 21.0.1 執行工具，確認在編譯前拒絕。
- heap space 與 Eureka／Gateway：更新官方文件及 JDK 25 替代方式，未重現實際 heap 故障，也未啟動 Spring Cloud 服務／叢集；不能與已通過的九個 Java 範例及八項 Spring 測試混為一談。
- 桌面共用 MENU 間距統一為 24px，821–1100px 為 20px；頂部網格同步，1600px 以上文章靠主內容左側排列並保留 1080px 上限。

本次僅提供未提交的內容與本地預覽，Git 歷史與既有 Release 保持原版本。新版編譯結果見 example-results.json 與逐篇清單；網站與本次檢查紀錄見 validation-results.json。

本次新增的 16 個 JDK 25／Spring／Mockito／Maven 官方文件及 API 入口均回應 HTTP 200，逐篇 sourceChecks 已保留實際日期；原查核的 324 個 URL 統計屬此前整理範圍。正式建置與內容、搜尋、安全檢查通過，345 個 HTML、130 篇筆記、首頁與筆記列表各 13 × 10 分頁。瀏覽器抽查 390 至 2560px，MENU 間距、文章靠左、手機選單、晝夜切換及第 2／13 頁正常。

## 2026-10-20：新增兩篇 Fred 影片筆記

原 130 篇清單與查核日期保留，本次另新增兩篇，共 132 篇。新文章保留使用者提供的完整筆記名稱與檔名，以 slug 指定簡短網址；日期為部落格新增日期，不當作原稿或影片發布日期。

- 抽獎系統：五個維度、固定機率與配額、放獎節奏、機率表、庫存／冪等與壓測。Node.js 範例實際執行，Redis Lua 僅文件查核，未執行 Redis 或壓測。
- SOLID：依業務職責、擴充點、依賴方向、替代契約與角色介面重新組織；Java 範例以 JDK 25 原生編譯及執行，6 個 class 為 69。記憶體實作不代表雲端儲存或並行測試。
- 兩篇互相以 Hugo ref 連結，移除 Obsidian callout／wikilink、私人 Notion 入口與個人練習追蹤。來源檔案未修改，JSON 保留來源檔名、SHA-256 與實際驗證限制。
- 原筆記的影片時間連結沿用，未重看完整影片或取得新逐字稿；另查閱 Redis、Node.js、k6 與 SOLID 原始文件，工程補充與講者筆記分開說明。
- 檢查器改為核對全部檢核紀錄的唯一覆蓋，從筆數推導搜尋及分頁；132 篇預期 14 頁，尾頁 2 篇。新增測試覆蓋漏登、重複、錯誤搜尋筆數／網址、錯誤尾頁、缺頁與舊頁殘留，未跳過原先的來源／日期／連結檢查。
- 範例結果：[fred-examples-results-2026-10-20.json](../verification/reports/fred-examples-results-2026-10-20.json)；本輪任務與網站驗證證據見 [任務紀錄](harness/2026-10-20-fred-notes-to-blog.md)。

## 2026-10-26：Markdown 與 Mermaid 分篇

依使用者要求將兩篇整理為獨立主題，Markdown 只保留語法與 Hugo 差異；Mermaid 的渲染需求、原流程圖、語法說明、驗證與匯出集中在專文。保留原始檔名、發布日期、程式碼範例及來源連結，兩篇 lastmod 更新為實際修訂時間。

本次是原網址保留原則的明確例外：Markdown 改用 `/blog/post/other/markdown-basics/`，Mermaid 改用 `/blog/post/other/mermaid-flowchart/`；舊網址不產生文章或轉址。未新增文章，總數仍為 133 篇。

Mermaid 新增說明已對照官方簡介與 flowchart 文件；原查核資料保留，新增來源查核日期為 2026-10-26。網站與本機瀏覽器驗證結果及限制見[本輪任務紀錄](harness/2026-10-26-markdown-mermaid-separation.md)，不沿用先前網站綠燈，也不宣稱已操作外部 Live Editor 或匯出 SVG／PNG。

本機修正後的網站基準 9 項檢查及 28 個對應案例通過；瀏覽器確認兩篇新頁、目錄、搜尋與舊網址 404。Mermaid 範例原先被主題特殊 hook 以一般文字呈現，現僅將展示語言改為 `text`，保留圖表原始碼並恢復逐行顯示。證據見[對應案例](../verification/reports/markdown-mermaid-acceptance-2026-10-26.json)與[瀏覽器紀錄](../verification/reports/markdown-mermaid-browser-2026-10-26.json)；文件收尾後的最終來源以任務紀錄所列 report 為準。

## 2026-10-26：Pele 與 Obsidian 使用文章、網站圖表整合

接續同日分篇需求，新增 [Pele 使用筆記：在 Obsidian 顯示 Mermaid 圖表](../content/post/obsidian/obsidian-pele.md)，筆記總數由 133 增為 134。文章區分 Mermaid 語法、Pele 函式庫與 Obsidian 應用程式，並標示桌面 1.15.0 是 2026-10-22 的 early access 發布。語法細節連回既有 Mermaid 篇，不重寫同一份語法教學。

專案固定安裝 npm Pele 1.10.0，保留 lock、MIT 授權及同源瀏覽器資源；Hugo 以站點 render hook 接入，只有含圖表的文章載入函式庫。原 Mermaid 範例恢復 mermaid fence，圖表節點與連線保留；本輪新要求取代前輪不新增渲染器的範圍。CSP、Goldmark unsafe、主題子模組與前輪新網址均保持。

驗收涵蓋文章圖表來源、固定資源完整性、多圖識別、個別語法錯誤隔離、函式庫載入失敗時的來源退路、實際瀏覽器與網站基準；實際結果見[本輪紀錄](harness/2026-10-26-pele-obsidian.md)。Obsidian 端依官方文件說明，未升級應用程式或實測其內建 Pele。

修正後的網站預覽基準 10 項（含 7 個圖表回歸測試）、17 個整合／來源案例與實際瀏覽器驗收通過。證據：[整合案例](../verification/reports/pele-integration-2026-10-26.json)、[瀏覽器紀錄](../verification/reports/pele-browser-2026-10-26.json)。最終來源與各步日誌以任務紀錄所列最終 report 為準。

## 2026-10-26：補上 Pele 文章的影片緣由

依使用者補充，在 [Pele 使用筆記](../content/post/obsidian/obsidian-pele.md) 開頭記錄從 MUKI WU（哈囉沐奇）的 [YouTube 分享](https://www.youtube.com/watch?v=-YlDpD8USWY) 認識 Pele 的緣由，參考資料保留完整影片標題與網址。保留原發布日期、文章路徑、範例與官方來源，更新 lastmod 及 JSON 查核紀錄。

本輪讀取影片頁面與作者完整說明，確認標題、頻道、發布日期及片長；未整理完整影片或查核其效能數字。驗證範圍及證據見[任務紀錄](harness/2026-10-26-pele-video-origin.md)。

## 2026-10-30：新增 npm 鎖檔設定筆記

新增 [npm 設定筆記：omit-lockfile-registry-resolved](../content/post/node/npm-omit-lockfile-registry-resolved.md)，總數由 134 增為 135 篇。依使用者提供的設定與 npm 官方文件成文，涵蓋 `.npmrc`、欄位前後差異、更新既有鎖檔、`npm ci`、registry 換源情境及限制；本站 npm 設定與鎖檔未修改。

使用 Node.js 26.13.0／npm 11.20.0 對臨時本機 registry 執行安裝，驗證 registry 來源欄位省略、版本與完整性保留、直接 URL 邊界、換源安裝及錯誤雜湊被拒絕；未連公司代理、驗證認證、Git 依賴或量測效能。案例結果見 [npm 隔離證據](../verification/reports/npm-omit-lockfile-results-2026-10-30.json)，網站結果、日誌及環境限制見 [任務紀錄](harness/2026-10-30-npm-omit-lockfile-registry-resolved.md)。未更動前輪的 Pele 內容與查核紀錄。

## 2026-10-31：AI 工具清單擴充學習資源

將原清單改名為 [AI 工具與學習資源清單](../content/post/ai/ai-tools.md)，保留原始發布日期、文章路徑與四個工具入口。在「Skills 與工作流資源」加入 Tenten 技能年鑑，在「AI 新聞與學習資源」加入 AI 郵報，並同步摘要、開頭、分工說明與參考資料。未新增文章，仍為 135 篇；ub-mode／pstack 留待後續需求。

兩個新增網站的定位以 2026-10-31 公開首頁內容查核，未登入、訂閱、安裝 Skills 或重跑個別教學。原工具的查核紀錄保留為歷史證據。來源比對、生成頁與搜尋案例、網站基準及日誌見 [本輪任務紀錄](harness/2026-10-31-ai-learning-resources.md)。

## 2026-10-31：Skills 收藏與兩篇使用教學

新增 [AI Skills 清單](../content/post/ai/ai-skills-list.md)、[ub-mode 使用指南](../content/post/ai/ub-mode-guide.md) 與 [pstack 使用指南](../content/post/ai/pstack-guide.md)，總數由 135 增為 138 篇。清單介紹 agent-skills 的三個自製技能與兩個外部收藏，連至真實專案及獨立教學；既有 AI 工具清單保留本日前輪內容，補上清單與專案連結。

首頁維持三張置頂，順序為新清單、原 AI Skills 目錄文與 Java 多型；HikariPool、DecimalFormat 依序順延。四篇既有精選僅調整 featuredOrder，正文、原始 date 與 lastmod 不變；技能圖鑑維持。

教學依上游 README、Skill 與官方指南整理；特別區分 Dryer 預設 0.82 與 ub-mode 的 0.8 政策，並補充 pstack Claude Code 命令前綴。兩項外部收藏維持待試用，未安裝或執行產品。來源、網站與瀏覽器驗收及限制見 [本輪任務紀錄](harness/2026-10-31-ai-skills-collection.md)。

本輪修正後的網站基準 10 項檢查及 44 項來源／生成內容／安裝片段案例通過；IAB 完成 1440px 與 390px 瀏覽器驗收，手機表格改用既有 wideTables 設定，表格與程式碼已實際鍵盤橫向捲動。證據見 [內容案例](../verification/reports/ai-skills-acceptance-2026-10-31.json) 與 [瀏覽器紀錄](../verification/reports/ai-skills-browser-2026-10-31.json)；最終來源以任務紀錄所列收尾 report 為準。

## 2026-11-01：Node 26 LTS 與 Pele 版本同步

重新安裝 Node 26.13.0 LTS，統一專案與 CI 的 Node 版本，並將根目錄 Pele 更新為 1.13.0。
[Pele 使用筆記](../content/post/obsidian/obsidian-pele.md) 同步本站版本與固定安裝命令，保留原始 date、路徑、圖表內容及參考資料；只有實際修訂的文章更新 lastmod 與 JSON 查核紀錄。

可重用的 Skills 安裝保留與生成頁面案例已納入網站統一驗證；歷史 44 項驗收仍保留原紀錄。
7 個圖表案例通過，新的瀏覽器範圍、最終網站報告及剩餘限制見 [本輪任務紀錄](harness/2026-11-01-node26-review-fixes.md)。未操作或升級 Obsidian，也未重跑全部技術教學。

## 2026-11-03 Prototype 閱讀整理

新增〈規格寫不清楚時，如何用 Prototype 回答問題？〉，從原有文獻另寫新敘事；既有 138 篇文章與原清單項目保留。正式建置來源目前 139 篇，新篇尚未推送或部署；上方歷史批次的統計與公開狀態保留為當時記錄。本輪驗收及來源限制見 [寫作流程記錄](harness/2026-11-03-prototype-writing-workflow.md)。
