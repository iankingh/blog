---
title: "作品・實作成果"
layout: "portfolio"
url: "/projects/"
description: "我用 Hugo 做了這個技術網站，也把 Git 和影音筆記的常用流程做成 AI Agent Skills。個人記帳系統目前在整理需求與驗收案例。"
lastmod: 2026-12-18
date: 2026-10-05T21:00:00+08:00
toc: false
comments: false
---

## RPG 技術網站 {#blog}

**已上線，持續維護** · Hugo Extended、JavaScript、GitHub Actions

只記得錯誤訊息，也能找到對應的文章。我把筆記正文放進搜尋索引，讓讀者可以直接查詢日誌裡的關鍵字。想試試看，可以按 `/` 搜尋 `HikariPool`，找到[重現連線逾時的範例]({{< relref "post/java/HikariPool-1-error.md" >}})。

[查看網站原始碼](https://github.com/iankingh/blog) · [了解我的背景]({{< relref "about.md" >}})

![技術網站首頁，包含像素營地、五個技術主題入口與三篇 AI 精選](/images/site/site-home.png "2026 年 12 月的首頁預覽")

### 我做了哪些選擇

- **站內搜尋**使用 Hugo 將公開筆記建成 JSON 索引，第一次開啟搜尋時才下載。同頁查詢共用快取，標題和標籤優先，正文命中時顯示附近的文字。每次先列 30 筆，按「顯示更多」繼續閱讀。
- **學習路線**從[技能圖鑑]({{< relref "skills" >}}#java)開始，五個主題各有入門文章。每篇相關筆記累積 1 EXP，每 10 篇升一級。寫作進度與作品的實作狀態分開呈現。
- **Mermaid 圖表**由 Pele 繪製，只有含圖表的文章才載入這套工具。若繪製失敗，讀者仍能閱讀原始碼。[查看圖表示範和接入方式]({{< relref "post/obsidian/obsidian-pele.md" >}})。

### 我怎麼檢查改動

搜尋測試會模擬讀者快速換字、載入失敗和鍵盤選取，檢查是否誤開上一次查詢的文章。圖表測試會刻意放入語法錯誤，確認同頁其他圖表仍能顯示。網站保留內容安全政策（CSP），搜尋結果以純文字建立。

GitHub Actions 先建置網站，檢查文章、站內連結、圖片和腳本來源，再由獨立的發布步驟更新 GitHub Pages。這些檢查涵蓋網站功能，技術範例的執行環境和限制另見各篇筆記。

網站起初使用 [Hugo NexT](https://github.com/hugo-next/hugo-theme-next)，目前直接使用自製 RPG 版面。舊版 XML 索引仍保留在原網址。靜態網站省去常駐後端，代價是修改文章後要重新建置，全文索引也會隨文章增加而變大。

## AI Agent Skills {#agent-skills}

**已公開原始碼** · Git、Instagram、YouTube

整理貼文和影片要保留來源，撰寫提交訊息則要先核對實際變更。我把各項任務的規則寫進對應的 `SKILL.md`，讓每個任務有明確的輸入和可核對的輸出。

| 自製技能 | 使用情境 | 如何核對結果 |
| --- | --- | --- |
| [git-commit-content](https://github.com/iankingh/agent-skills/blob/main/skills/git-commit-content/SKILL.md) | 讀取 Git 差異，草擬繁體中文提交訊息 | 對照變更範圍與摘要，確認只產生草稿 |
| [ig-post-to-notes](https://github.com/iankingh/agent-skills/blob/main/skills/ig-post-to-notes/SKILL.md) | 整理一篇貼文的文字和多張輪播圖 | 逐張比對順序、提示詞與原始連結 |
| [yt-video-to-notes](https://github.com/iankingh/agent-skills/blob/main/skills/yt-video-to-notes/SKILL.md) | 按影片章節整理重點，保留時間連結 | 點回影片核對段落與時間 |

例如，修改搜尋後可以要求「根據目前差異撰寫一則繁體中文提交訊息，列出使用者會看見的改變，先不要提交」。如果差異只涉及顯示更多結果，摘要就不該聲稱搜尋速度已經提升。

以上是自製技能的使用與檢查方式。輸出仍需對照實際差異或影音來源。清單裡另列的 ub-mode、pstack 是外部收藏，尚待試用。

[瀏覽完整專案](https://github.com/iankingh/agent-skills) · [閱讀自製技能與工作流清單]({{< relref "post/ai/ai-skills-list.md" >}})

## 個人記帳系統 {#accounting-system}

**需求規劃中，尚未實作** · 預計採用 Java、Spring Boot 與 Vue

我想做一個能手動記錄收支、依分類查詢並查看月摘要的工具。第一個練習是把「新增一筆收支」寫成可驗收的規格，先釐清哪些輸入會改變帳面金額。

例如，輸入零元時能不能儲存？如果金額已經帶負號，收入或支出的分類該怎麼解讀？日期或分類留白時，畫面應提示什麼？這些問題仍待確認。

目前只有與 AI 協作擬定的規格草稿。下一步是獨立補例、檢查與修訂，尚未建立程式碼儲存庫、部署服務或執行功能測試。

[查看需求驗收練習進度]({{< relref "abilities/requirement-acceptance.md" >}}) · [閱讀 Prototype 方法整理]({{< relref "post/software-design/prototype-for-requirement-clarification.md" >}}) · [我的 GitHub](https://github.com/iankingh)
