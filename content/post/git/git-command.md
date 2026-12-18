---
title: "Git 基本流程：檢查、暫存與提交"
date: 2021-07-14T09:21:29+08:00
draft: false
categories:
 - "筆記"
tags:
 - "git"
toc: true
description: "這次提交會包含哪些修改？用 status 和 diff 比對工作目錄與暫存區，再練習 add 和 commit。"
lastmod: 2026-12-18T23:49:52+08:00
---

這次提交會包含哪些修改？用 status 和 diff 比對工作目錄與暫存區，再練習 add 和 commit。

<!--more-->

適用：Git 2.x；先準備一個可丟棄的本機 repository。

## 最小練習

```bash
mkdir git-note-lab
cd git-note-lab
git init
git config user.name "Note Lab"
git config user.email "note-lab@example.invalid"
printf 'campfire\n' > note.txt
git status --short
git add note.txt
git diff --cached
git commit -m "docs: 新增練習筆記"
git status --short
```

初始 status 顯示 `?? note.txt`，add 後暫存區有新增內容，commit 後 status 無輸出表示乾淨。設定只作用於此 repository，不用 --global 改個人設定。

## 暫存不是提交

`git diff` 比較工作目錄與暫存區；`git diff --cached` 比較暫存區與 HEAD。檔案 add 後再次修改，新修改不會自動進同一個 commit，需再次 add。`git add .` 包括指定目錄內新增、修改與刪除；忽略規則不會停止追蹤已經進 Git 的檔案。

取消暫存可用 `git restore --staged note.txt`（已有 HEAD 時）；這不會刪除工作目錄內容。不要把 `git restore note.txt` 當同一操作，後者會覆蓋尚未暫存修改。提交前檢查 staged diff，避免把 .env、編譯輸出或不相關檔案帶入。

## Git 建議閱讀順序

1. **檢查與提交**。在本篇的 `git-note-lab` 修改 `note.txt`，先暫存再多寫一行。比較兩次 `diff`，確認下一次提交會包含哪些內容。
2. **拆分變更**。參考[提交訊息與拆分原則]({{< ref "/post/git/git-commit-message.md" >}})，試著把兩個不同目的的修改分開提交。
3. **同步分支**。本篇的練習庫沒有遠端。請換到有 `origin` 和工作分支的測試專案，依[分支同步]({{< ref "/post/git/git-branch-update-master.md" >}})檢查遠端進度，再合併主分支。
4. **處理意外**。合併時遇到衝突，先看[衝突排除與中止操作]({{< ref "/post/git/git-error.md" >}})。若提交已經完成，改看[如何回復提交或取消暫存]({{< ref "/post/git/git-note.md" >}})。

練習結束後，確認資料沒有其他用途，再從父目錄移除 `git-note-lab`。

## 參考資料

- [git-add](https://git-scm.com/docs/git-add)
- [git-status](https://git-scm.com/docs/git-status)
- [git-diff](https://git-scm.com/docs/git-diff)
