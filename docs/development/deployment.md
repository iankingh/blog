# 建置、驗證與部署

[文件索引](../README.md) · [專案首頁](../../README.md)

## 驗證網站

共用開發入口見 [AGENTS.md](../../AGENTS.md)，多步驟任務與失敗恢復見
[Harness 操作指南](../harness/README.md) 及 [任務範本](../harness/task-template.md)。

```bash
python3 .github/scripts/verify-blog.py
```

此命令重用文章、搜尋、Python 單元測試、Hugo 建置及生成內容／安全檢查，將結果與日誌
存入每輪獨立的暫存目錄。失敗、缺工具、逾時與跳過都不會回報成功；來源在驗證途中改變也會失敗。
PR 與部署的 build job 使用相同入口。Java／Spring／Vue／Angular 教學範例與瀏覽器外觀
仍需依變更另做適用驗證，詳見 [隔離範例驗證](../verification/README.md)。

## 清理本機產物

從儲存庫根目錄使用 Python 3 與 Git 即可。先停止正在輸出檔案的建置，確認預覽列出的產物都能重建，再執行第二行。

```bash
python3 scripts/tools/clean-local.py
python3 scripts/tools/clean-local.py --apply
```

指令只清理 Git 已忽略的 Hugo 輸出（`public/`、`.local-public/`、`resources/_gen/`）、Ruff 與 mypy 快取、`__pycache__` 和 `.DS_Store`。保留追蹤檔、套件安裝目錄與 Git 資料。手動放進輸出目錄的未追蹤檔案也可能被移除，請先移出需要保留的檔案。

## 個別檢查

PR 的網站驗證會執行 Node.js 互動檢查、Python 單元測試與 Hugo 建置。JDK 25 教學範例另由下方隔離指令執行。PR 的獨立 Python 品質工作以 Ruff 檢查 CI、腳本與單元測試目錄，並對 `verify-blog.py` 的步驟、子程序結果與報告執行 mypy 嚴格型別檢查。從儲存庫根目錄可重跑相同檢查。

```bash
python3 -m venv /tmp/blog-quality-venv
/tmp/blog-quality-venv/bin/python -m pip install --only-binary=:all: -r .github/scripts/requirements-quality.txt
/tmp/blog-quality-venv/bin/ruff check .github/scripts scripts tests
/tmp/blog-quality-venv/bin/mypy
```

```bash
# 搜尋載入、快取、競態、失敗重試與焦點（Node.js，無外部套件）
node scripts/checks/check-search.cjs

# JDK 25 原生編譯／執行，核對 class 版本 69；外部 JAR 的提供方式見 --help
python3 scripts/examples/check-java-notes.py --help
python3 scripts/examples/check-basic-note-examples.py
python3 -m unittest discover -s tests/unit -p 'test_jdk25.py'

# 六篇 Spring 筆記、8 項測試，使用隔離目錄與 JDK 25
python3 scripts/examples/check-spring-notes.py /tmp/blog-spring-lab

# 正式建置與既有安全檢查，輸出不納入版本控制
hugo --minify --destination .local-public
python3 scripts/checks/check-site-security.py .local-public
```

## 部署

推送到 `main` 或從 Actions 手動執行該分支的工作流程後，建置工作會執行整站驗證。部署工作使用通過驗證的產物更新 `gh-pages`，並在 GitHub Pages 確認建置完成後，為對應的來源提交建立 Tag 與 Release。發布條件與重跑行為可查閱[部署工作流程](../../.github/workflows/deploy.yml)、[版本腳本](../../.github/scripts/publish-deployment-release.py)與[部署驗證紀錄](../note-review.md#呈現調整與版本留存)。
