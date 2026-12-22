---
title: "Git 匯出版本差異：固定目標提交並保留空白路徑"
date: 2022-02-23T18:13:27+08:00
categories:
 - "筆記"
tags:
 - "git"
 - "版控"
toc: true
draft: false
description: "如何只匯出兩次 Git 提交間變動的檔案？用腳本處理含空白的路徑，另列已刪除的檔案。"
lastmod: 2026-12-22T20:04:48+08:00
---

如何只匯出兩次 Git 提交間變動的檔案？用腳本處理含空白的路徑，另列已刪除的檔案。

<!--more-->

適用於 Git 2.30 以上與 Python 3.8 以上。在儲存庫根目錄執行，指定一個尚未建立的輸出目錄。匯出的內容取自目標提交，不包含工作目錄裡還沒提交的變更。

## 完整匯出指令碼

原 `git archive HEAD $(git diff-tree ...)` 會錯用 HEAD，且空白路徑被 shell 拆開。儲存為 export_diff.py：

```python
import json
import subprocess
import sys
from pathlib import Path

def git(*args):
    return subprocess.check_output(['git', *args])

if len(sys.argv) != 4:
    raise SystemExit('usage: python3 export_diff.py BASE TARGET OUTPUT_DIR')
base, target, output = sys.argv[1:]
base = git('rev-parse', '--verify', '--end-of-options', base + '^{commit}').decode().strip()
target = git('rev-parse', '--verify', '--end-of-options', target + '^{commit}').decode().strip()
destination = Path(output)
destination.mkdir(parents=True, exist_ok=False)
changed = git('diff', '--name-only', '-z', '--diff-filter=ACMRT', '--no-renames', base, target)
paths = [value.decode('utf-8') for value in changed.split(b'\0') if value]
deleted = git('diff', '--name-only', '-z', '--diff-filter=D', '--no-renames', base, target)
(destination / 'deleted.json').write_text(json.dumps([p.decode('utf-8') for p in deleted.split(b'\0') if p], ensure_ascii=False, indent=2), encoding='utf-8')
archive = destination / 'changed.zip'
if paths:
    subprocess.run(['git', '--literal-pathspecs', 'archive', '--format=zip', '-o', str(archive.resolve()), target, '--', *paths], check=True)
else:
    import zipfile
    with zipfile.ZipFile(archive, 'w'): pass
print(f'selected {len(paths)} paths from {target}')
```

```bash
python3 export_diff.py HEAD~1 HEAD ./export-result
```

## 確認與限制

changed.zip 包含 TARGET 的新增／修改檔，deleted.json 列出部署時需另外處理的刪除路徑；rename 以刪除＋新增記錄。以含空白檔名、只有刪除、無差異三種情境核對，解壓後再比對目標提交。

假設同時有 `report[1].txt` 和 `report1.txt`，只有前者改過。路徑前的 `--` 用來結束選項，`--literal-pathspecs` 則讓 Git 逐字處理方括號。打開 ZIP，應該只看到 `report[1].txt`。如果輸出目錄已存在，請改用新的目錄，避免覆蓋上一次的結果。

`git archive` 會套用目標提交的匯出屬性。若某個路徑標記為 `export-ignore`，它可能不在壓縮檔裡。最後一行顯示的是交給 Git 的路徑數，請以 ZIP 清單核對實際內容。

此指令碼選用 UTF-8 路徑，非 UTF-8 repository 需另設編碼策略；大量路徑可能超過 OS argv 上限，應改批次或先匯出完整版本再取檔。Git submodule 的內容不由父 repository 的 archive 打包。差異檔也不是完整可部署成品，仍需建置與依賴確認。

## 延伸閱讀

- [區分暫存內容和已提交版本]({{< ref "/post/git/git-command.md" >}})

## 參考資料

- [git-archive](https://git-scm.com/docs/git-archive)
- [git-diff](https://git-scm.com/docs/git-diff)
- [匯出 Git Commit 檔案並維持資料夾結構-黑暗執行緒 (darkthread.net)](https://blog.darkthread.net/blog/export-git-commit-files/)
- [GIT 檢視/匯出差異檔案 - LinYoYo_攻城獅_學習筆記 (hank7891.github.io)](https://hank7891.github.io/2021/08/11/GIT%E6%9F%A5%E7%9C%8B:%E5%8C%AF%E5%87%BA%E5%B7%AE%E7%95%B0%E6%AA%94%E6%A1%88/)
- [git 匯出差異清單和檔案. 匯出特定版本中新增或修改過的檔案 | by Jingle Lin | Jiingler | Medium](https://medium.com/jiingler/git-%E5%8C%AF%E5%87%BA%E5%B7%AE%E7%95%B0%E6%B8%85%E5%96%AE%E5%92%8C%E6%AA%94%E6%A1%88-42b6ab9c7594)
