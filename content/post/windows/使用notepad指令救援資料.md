---
title: "Windows 修復環境複製資料：Notepad 與磁碟辨識"
date: 2021-03-15T09:50:02+08:00
categories:
 - "筆記"
tags:
 - "Windows"
 - "other"
toc: true
draft: false
description: "Windows 無法開機時，如何在修復環境辨認磁碟並複製檔案？說明 Notepad 檔案視窗的用途與故障磁碟的處理限制。"
lastmod: 2026-12-18T20:39:48+08:00
---

Windows 無法開機時，如何在修復環境辨認磁碟並複製檔案？說明 Notepad 檔案視窗的用途與故障磁碟的處理限制。

<!--more-->

適用：可進 WinRE／安裝媒體命令提示字元且磁碟仍可讀取的 Windows；本次未操作故障磁碟。

## 適用範圍

Notepad 的開啟檔案對話方塊可作簡單檔案瀏覽與複製，不會修復壞軌或保證恢復已刪資料。磁碟持續異響、頻繁讀取錯誤或重要唯一資料時，應避免反覆讀寫，先制定映像／專業恢復策略。

## 確認磁碟

從 Windows 復原環境的疑難排解→進階選項→命令提示字元進入；舊 F8 快捷鍵不保證在現代快速啟動系統有效。WinRE 磁碟代號可能不同於平常，先確認來源與外接目的磁碟，不用格式化／clean 操作。

```cmd
notepad
```

選檔案→開啟，檔案型別切所有檔案，瀏覽來源的使用者資料；複製需要的檔案到外接磁碟。不要按儲存覆蓋原始檔。如果磁碟使用 BitLocker，需持有合法復原金鑰才能解鎖，Notepad 不能繞過加密。

## 確認結果

外接磁碟需足夠容量與支援檔案大小；FAT32 單檔 4GB 上限可能阻礙大型檔案。複製後在另一臺正常電腦開啟代表檔案、核對數量／大小，重要檔案比對 checksum；對話方塊顯示完成不代表全部內容無損。

來源讀取失敗先記錄檔名與錯誤，不反覆執行 chkdsk /f 或其他會寫入磁碟的修復當資料備份第一步。這篇操作只涵蓋可讀檔案搬移，不能宣稱為通用壞軌資料救援工具。

## 參考資料

- [Windows RE](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference)
- [BitLocker recovery](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview)
