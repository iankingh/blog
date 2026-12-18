# 本機清理、文章分類與範例驗證

## 需求與範圍

從 `main` 的 `10ef05ba` 開始，清理舊建置與快取。完整備份 Git 資料並驗證可還原後，清理舊子模組、失效設定和物件封裝殘檔。備份只保存在儲存庫外。

- 網路教學歸入 `network/`，Chrome DevTools、VS Code、Gradle 收入 `developer-tools/`，Tomcat 和 Nginx 分別放在 `server/` 下的專屬目錄。
- 共 12 篇文章換用新網址，撤除 4 個舊拼字別名，保留文章正文、日期、來源與技能圖鑑。沒有改動部署規則。
- 移除前端驗證未使用的 `opencc-js`、`heic2any`、`@angular/platform-browser-dynamic`，改用獨立的 npm 測試入口。網站預覽和建置僅需 Hugo Extended。
- 本機清理指令預設預覽，明確加上 `--apply` 才會移除指定的本機產物。Git 內部維護與清除舊安裝目錄只進行一次。

## 驗收

| 案例 | 結果與證據 | 狀態 |
| --- | --- | --- |
| Git 還原與清理 | 備份解開後核對 2,023 個檔案、三個儲存庫的參照與兩筆 stash。清理後 `git fsck --full --no-dangling` 通過，`git count-objects -vH` 的 garbage 為 0。 | 通過 |
| 清理範圍 | 隔離測試發現原本的萬用字元會選到整個套件目錄。改為從 Git 忽略清單篩選明確路徑，核對預覽、重複執行、追蹤檔、巢狀儲存庫與依賴保留。 | 通過 |
| 文章與文件 | 比對 139 篇文章，只有預期的引用及別名變動。12 個新網址均可開啟，舊路徑及 4 個別名均未生成。465 個文件連結有效。 | 通過 |
| 前端驗證 | Node 26.13.0 與 npm 11.20.0。重建鎖檔時保留 registry 來源。以本機快取執行乾淨安裝，在含中文與空白的目錄分別測試 npm test 及三組指令。38 個 Vue SFC、30 次 Vite 建置、Angular 嚴格編譯及 JavaScript 測試通過。 | 通過 |
| 技術範例 | 重新執行基礎 Java、Python IP 與 Git 差異匯出，確認搬移後的 IP 範例可以抽取。 | 通過 |
| 網站 | `python3 .github/scripts/verify-blog.py` 的 13 項檢查通過，含 75 個單元測試及 380 個 HTML 頁面。Ruff、mypy 通過。未提供 Node 的 Hugo Extended 0.167.0 建置與驗證產物逐檔一致。 | 通過 |
| 瀏覽器 | Chromium 156 在 320、390、1440 px 測試搜尋、網路教學連結、Nginx 搜尋結果、精選和分頁。390 px 遍歷 139 篇，沒有整頁橫向溢出或腳本例外。瀏覽器檢查後的網站差異僅為移除四個轉址頁。 | 通過 |

## 當前狀態與交班

- 本機驗收證據在暫存目錄 `blog-cleanup.psPDzhT5/` 的 `review/report.json`、`no-node-final.log`、`urls.json`、`all.log`、`basic.json` 與 `browser.json`。完整驗證以最後一次執行的報告為準。
- 首次離線安裝因本機 npm 設定省略套件來源而缺少快取。重建時指定 `--omit-lockfile-registry-resolved=false`，其餘套件版本及完整性資料保持不變。
- 瀏覽器使用模擬視窗，HEIC 測試仍使用模擬解碼器。沒有重跑未修改的 Spring、外部服務與實機環境。
- 推送後依相同來源提交核對 Actions、Pages 建置、發布索引與 Release。
