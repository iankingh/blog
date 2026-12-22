---
title: "Git 日常筆記：遠端、忽略規則與回復提交"
date: 2021-07-13T22:07:36+08:00
draft: false
categories:
 - "筆記"
tags:
 - "git"
toc: true
description: "想撤回一次 Git 提交，還是只想還原某個檔案？對照 revert、reset 與工作目錄還原的影響。"
lastmod: 2026-12-22T20:04:48+08:00
---

想撤回一次 Git 提交，還是只想還原某個檔案？對照 revert、reset 與工作目錄還原的影響。

<!--more-->

適用：Git 2.23 以上 的已存在專案；需先了解[Git 基本流程]({{< ref "/post/git/git-command.md" >}})中的 staged / unstaged 差異。

## 常用的唯讀檢查

```bash
git status --short
git remote -v
git branch -vv
git log --oneline --graph --decorate -12
git diff --stat
git diff --cached --stat
```

branch -vv 顯示追蹤關係，但 ahead/behind 是根據最近一次 fetch，不保證遠端現在的狀態。remote add 新增來源、remote set-url 修改來源，先確認目的地再推送。

## 忽略與已追蹤檔案

.gitignore 只影響未追蹤檔，不會消除歷史內的密碼。欲停止追蹤特定檔但保留本機檔案，檢查後使用 `git rm --cached 檔案` 並提交規則。已外流憑證應輪替，不能只刪檔當修復。

## 依要保留的內容選擇指令

| 操作 | 適用目的 | 影響 |
| --- | --- | --- |
| git revert 提交 | 回復已共享修改 | 新增反向提交，保留歷史 |
| git reset --soft 提交 | 重整理自己尚未共享提交 | 移動 HEAD，保留暫存修改 |
| `git restore --staged -- note.txt` | 只取消暫存 | 保留工作目錄的變更 |
| `git restore -- note.txt` | 捨棄尚未暫存的修改 | 工作目錄會被暫存區的內容覆蓋 |

假設先改了第一行並暫存，接著又改了第二行。`git diff --cached -- note.txt` 會看到第一行，`git diff -- note.txt` 會看到第二行。想保留兩行修改，就只取消暫存。若接著又執行第二個還原命令，兩行未提交的修改都可能消失。請先確認差異並備份要保留的內容。

reset --hard 會覆蓋 tracked 的未提交內容，不能作為「檢視舊版」的捷徑。只想探索舊提交可建獨立 worktree 或 detached checkout，先儲存當前修改。revert merge commit 還要指定主線，需先理解歷史圖再操作。

確認回復後看 diff 與測試，並在 commit 訊息寫明原始提交與回復理由。

## 參考資料

- [git-restore](https://git-scm.com/docs/git-restore)
- [git-reset](https://git-scm.com/docs/git-reset)
- [git-revert](https://git-scm.com/docs/git-revert)
- [gitignore](https://git-scm.com/docs/gitignore)
