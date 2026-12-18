---
title: "Windows 開發工具清單：用途與安裝後檢查"
date: 2021-10-06T09:12:56+08:00
draft: false
categories:
 - "筆記"
tags:
 - "windows"
toc: true
description: "重灌 Windows 後該裝哪些開發工具？依工作需求選擇軟體，核對下載來源、記錄版本並檢查安裝結果。"
lastmod: 2026-12-18T20:39:48+08:00
---

重灌 Windows 後該裝哪些開發工具？依工作需求選擇軟體，核對下載來源、記錄版本並檢查安裝結果。

<!--more-->

適用：受支援 Windows 開發環境的工具規劃；不代表每個產品都必裝或目前都免費。

## 按任務選工具

| 任務 | 原清單中的工具 | 安裝後檢查 |
| --- | --- | --- |
| 編輯與版控 | VS Code、Git、Fork | git version、editor 與 credential 設定 |
| API 除錯 | Postman | 本地測試 API 與環境秘密分離 |
| VM／開發環境 | Vagrant、VMware、VirtualBox | provider、CPU 架構與虛擬化相容 |
| 網路診斷 | Wireshark | 驅動、capture 權限與合法測試介面 |
| 壓縮與文字 | 7-Zip、Notepad++ | 支援格式與 UTF-8 檔案 |
| 圖片／規劃 | Flameshot、XMind | 截圖快捷鍵與匯出能力 |
| 行動與語言 | Android Studio、Go | SDK 與 PATH 按專案設定 |

Zoom、Notion、輸入法與 CrystalDiskInfo 屬於協作／習慣或硬體檢查，不和編譯工具混作 Java 專案依賴。Windows 本身的截圖工具可能已經滿足需求，先確認需求再加軟體。

## 來源與固定版本

從原廠取得安裝包並核對簽章／校驗。使用 winget 等管理器先查 packageId 與來源，例如 `winget search --id Git.Git --exact`，確認後再安裝；可用`winget list`記錄環境。不要複製一串未核對的全域安裝指令碼。

編輯器 plugin 與 app 分開維護，避免匯入陌生設定執行任意任務。JDK、Node 和 SDK 按專案版本固定，不能靠裝「最新版所有工具」保證舊專案執行。安裝完記錄版本、完成一個本地 build 與復原步驟。

## 更新與取捨

原 2021 清單有拼字與產品命名變化，已修正 Notepad++、Postman、VMware 等名稱。價格、授權和 OS 支援會變，購買／部署前讀原廠當前條款。本篇提供用途清單，不聲稱所有軟體現時可直接無授權商用。

## 延伸閱讀

- [準備 WSL 2 與 Docker]({{< ref "/post/docker/install-docker-on-windows-WSL.md" >}})

## 參考資料

- [winget](https://learn.microsoft.com/en-us/windows/package-manager/winget/)
- [VSCode](https://code.visualstudio.com/docs/setup/windows)
- [Git Windows](https://gitforwindows.org/)
- [Wireshark](https://www.wireshark.org/docs/)
- [Flameshot 螢幕擷取工具原始碼](https://github.com/flameshot-org/flameshot)
