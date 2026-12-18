---
title: "Chrome DevTools Overrides：本地模擬回應與保留修改"
date: 2021-04-11T19:11:37+08:00
categories:
 - "筆記"
tags:
 - "net"
 - "chrome"
toc: true
draft: false
description: "想先試改網頁回應又不動伺服器？用 Chrome DevTools 的 Overrides 模擬內容，重新整理確認效果並還原。"
lastmod: 2026-12-18T20:39:48+08:00
---

想先試改網頁回應又不動伺服器？用 Chrome DevTools 的 Overrides 模擬內容，重新整理確認效果並還原。

<!--more-->

適用：Chrome DevTools 近期版本的 Local Overrides；不同版本選單名稱可能略有差異。本次以文件核對流程，未修改外部服務。

## 操作步驟

開啟一個可測的本地頁面，DevTools → Network 選回應，右鍵 Override content／headers。首次選擇本機資料夾並允許 DevTools 存取；也可從 Sources → Overrides 配置。修改內容並儲存，再重新載入。

對 JSON 回應可把任務清單改為空陣列，核對 UI 空狀態；對 CSS 可改間距，確認重新整理仍保留。Network 的 override 標記表示回應被替換，應記錄原內容與改動用於復原。

## 與其他功能的區別

Elements 臨時改 DOM 通常不會被 Overrides 儲存；由 HTML 內嵌 CSS 的 Styles 修改也有不同限制，應編輯對應來源內容。Workspaces 是對映實際原始來源並儲存，Overrides 是取代瀏覽器讀到的網路回應，不會改伺服器。

開啟 Overrides 時 DevTools 會停用 cache，效能測試要記錄此影響。source-mapped 資源可能需操作實際 network 原始檔，不直接在對映後的來源點選就認為伺服器內容改變。

## 確認與清理

關閉 Enable Local Overrides 後重新整理，確認回到原回應；測試結論明確標註模擬資料與真實服務差異。不要用修改 Authorization／CORS 回應頭的本地模擬宣稱後端權限已修復，實際伺服器仍需正確設定。

可用於介面尚未完成時測試 UI，但變更只影響自己的瀏覽器；要團隊重現需將假資料與測試 server 存專案，而非只交截圖。override 資料夾可能存實際響應，注意不包含秘密或個人資料。

## 延伸閱讀

- [核對前後端 API 契約]({{< ref "/post/software-design/前後端分離.md" >}})

## 參考資料

- [Chrome Overrides](https://developer.chrome.com/docs/devtools/overrides/)
- [Chrome Workspaces](https://developer.chrome.com/docs/devtools/workspaces/)
- [Chrome Dev Tool 的好用功能 - overrides](https://pvencs.blogspot.com/2019/01/chrome-dev-tool-overrides.html)
- [Chrome DevTools 65：Local Overrides](https://developer.chrome.com/blog/new-in-devtools-65/#overrides)
