# 文件分類與分支整理

## 需求與範圍

- 建立[文件索引](../README.md)，整合[首頁設計首輪評估](../design/2026-10-17-home-design-review.md)，將[12 月 3 日的盤點與修復計畫](2026-12-03-project-review-plan.md) 原樣歸入任務紀錄。計畫中的狀態與待辦以盤點當日為準。
- 保留文章查核與發布腳本使用的路徑。文件整理完成後一併納入版本控制，未修改文章、版面、部署規則或 Dependabot 排程。
- 備份四個本機開發分支，清理失效的工作樹登記與重複參照。僅清理已合併的遠端分支。

## 驗收

| 案例 | 預期結果 | 實際證據 | 狀態 |
| --- | --- | --- | --- |
| 文件歸檔 | 保留評分、發現、歷史決策和原計畫 | 對照 Git 原文與評估欄位，原計畫搬移前後 SHA-256 相同，根目錄無殘留 | 通過 |
| 文件連結 | 本機文件、目錄與章節可達 | 逐一解析本次涉及文件的相對連結及錨點，核對目標和標題，搜尋舊評估檔名無殘留 | 通過 |
| 備份復原 | 四個分支皆可取回 | `git bundle verify` 驗證完整歷史，在獨立空儲存庫匯入後逐一比對四個提交，`git fsck --full` 通過 | 通過 |
| 本機清理 | 只保留主分支及其工作樹 | `git branch -avv` 與 `git worktree list` 確認只剩本機 `main`，移出重複的參照和日誌後無警告，`origin/HEAD` 指向 `origin/main` | 通過 |
| 遠端清理 | 只移除已合併且提交未變更的分支 | [PR #7](https://github.com/iankingh/blog/pull/7) 的 `91b1f459` 與 [PR #9](https://github.com/iankingh/blog/pull/9) 的 `95a49347` 都已合併。`git ls-remote` 只列出 `main`、`gh-pages` 兩個分支 | 通過 |
| 遠端更新 | 通過檢查後才合併 | 修正測試匯入順序後，[Python 品質檢查與網站驗證](https://github.com/iankingh/blog/actions/runs/50325850313) 都通過。合併提交為 `9b1c4815` | 通過 |
| 部署 | Pages 對應合併提交 | [建置及部署](https://github.com/iankingh/blog/actions/runs/50326251867) 成功，`gh-pages` 的 `5bb33dd3` 對應 `9b1c4815`，已建立 [Release](https://github.com/iankingh/blog/releases/tag/deploy-20261218-50326251867) | 通過 |
| 鎖檔安裝 | 安裝 #9 指定的 semver 版本 | 從 `a1fd3c5b` 取出套件清單與鎖檔。在獨立目錄以 Node 26.13.0、npm 11.20.0 執行 `npm ci --ignore-scripts --no-audit --no-fund` 安裝 188 個套件，`npm ls semver` 顯示 7.8.6 | 通過 |
| 網站驗證 | 全部檢查通過且來源穩定 | Node 26.13.0、Hugo Extended 0.167.0 執行 `python3 .github/scripts/verify-blog.py`，13 項通過，暫存報告 `blog-harness-t_1_x3dx/report.json` | 通過 |

## 當前狀態與交班

- 文件整理從 `main` 的 `b4b1409d` 開始，當時已有一份未追蹤的計畫。第一輪快轉到 `eded1ea3`，文件保留在本機。
- 文件與本機分支整理完成。未變更介面或技術範例，未另測瀏覽器版面及教學程式。交班紀錄更新後再執行同一驗證命令，最終證據目錄為 `blog-docs-20261218.x3WlHxBO/final/`。
- [PR #9 的檢查](https://github.com/iankingh/blog/actions/runs/50302218472) 在 `.github/scripts/test_note_series.py:2` 回報 Ruff I001，mypy 未執行。這個匯入順序在原本的主分支就存在。
- 在隔離目錄重現 I001，將 `from pathlib import Path` 移到一般 import 之後。Ruff 0.17.6、mypy 2.4.1、兩項教學系列測試與 13 項網站檢查均通過。未放寬檢查規則。
- 本機 `main` 已快轉到 `9b1c4815`。合併前後的網站驗證報告分別位於暫存目錄 `blog-pr9.XfkwBmPH/pre-merge/` 與 `blog-pr9.XfkwBmPH/final/`。下次 Dependabot 提出更新時，依新的提交重新驗證。
- 文件另行提交到 `main`。發布驗收時，以文件提交的 SHA 核對 [部署工作流程](https://github.com/iankingh/blog/actions/workflows/deploy.yml)、Pages 建置結果與 Release。
