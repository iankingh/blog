---
title: "AI 工具與學習資源清單"
description: "整理聊天、搜尋與翻譯工具，以及 Skills、工作流、AI 新聞與教學資源，說明各入口的用途與查核重點。"
date: 2024-07-02T20:47:15+08:00
lastmod: 2026-12-21T23:34:59+08:00
categories:
- "筆記"
tags:
- "AI"
- "Tools"
toc: true
draft: false
---

整理聊天、搜尋與翻譯工具，以及 Skills、工作流、AI 新聞與教學資源，方便依需求找到適合的入口。

<!--more-->

適用：需要選擇聊天、翻譯或資料搜尋工具的讀者；產品功能、可用模型與額度會變，依官方入口確認，不列未查證價格或保證效果。

## 工具入口與用途

| 工具 | 適合的任務 | 使用時確認 |
| --- | --- | --- |
| [Monica](https://monica.im/) | 聊天、寫作與瀏覽器助理 | 擴充權限、資料來源與帳號設定 |
| [Poe](https://poe.com/) | 透過平臺使用不同 bot | bot 建立者、模型來源與限額 |
| [Felo](https://felo.ai/) | 搜尋與資料整理 | 原始來源、地域／語言與可用功能 |
| [沉浸式翻譯](https://immersivetranslate.com/) | 雙語閱讀與檔案翻譯 | 翻譯引擎、原文與上傳範圍 |

模型清單和使用額度會依帳號而異。比較工具時，先記下日期、帳號方案和模型名稱。

## Skills 與工作流資源

- [AI Skills 清單：自製技能與工作流收藏]({{< ref "post/ai/ai-skills-list.md" >}})：整理自製的 Git 提交訊息、IG 與 YouTube 筆記技能，以及 ub-mode、pstack 外部收藏，附兩篇使用教學。完整技能與收藏入口見 [agent-skills 專案](https://github.com/iankingh/agent-skills)。
- [Tenten 技能年鑑](https://skills.tenten.co/)：Skills、教學與工作流策展庫，可依任務、工具或主題尋找相關文件。適合探索技能用途與實作方式；採用時再對照原始專案文件與適用版本。

## AI 新聞與學習資源

- [AI 郵報](https://www.aiposthub.com/)：AI 新聞、工具教學與趨勢媒體，適合追蹤產品動態與尋找應用案例。閱讀時留意發布日期，操作步驟與功能仍需回到官方來源確認。

## 同一問題如何比較

把同一個問題貼給兩個工具，要求各自附上官方文件和一個驗證步驟。

> Vue Router 4 使用 history 模式，網站部署在 `/app/`。從首頁點進 `/app/about` 正常，重新整理卻收到 404。該先查哪裡？

好的答案應能區分兩次請求。站內點擊由前端路由處理，重新整理會向伺服器要求整個頁面。打開瀏覽器的 Network 面板，確認失敗的是文件、靜態檔還是 API，再對照[路由模式與部署基底]({{< ref "/post/vue/vue-17-history與hash模式.md" >}})。

搜尋工具的引用也可能過期／誤解；翻譯保持原文對照，API 名稱、not／should 等關鍵限制要回原文檢查。程式碼建議必須經過 build 與行為測試，不能將平臺的自信語氣當結果。

## 清單與專案的分工

這篇整理工具與學習資源的用途及入口；[AI Skills 清單]({{< ref "post/ai/ai-skills-list.md" >}}) 提供技能簡介與教學導覽，[agent-skills](https://github.com/iankingh/agent-skills) 則保存完整技能資料夾、支援工具、使用說明與外部收藏。外部收藏的試用狀態在專案 README 標示，安裝時回到各自的原始文件。

## 資料與限制

先檢查擴充會讀取哪些頁面、檔案如何處理，再決定是否用於工作資料；使用自製假資料作比較，保留 prompt 與日期讓結果可追溯。

## 延伸閱讀

- [認識 Skill 的結構與載入方式]({{< ref "/post/ai/ai-skills-directories.md" >}})

## 參考資料

- [Monica 官方](https://monica.im/)
- [Poe 官方](https://poe.com/)
- [Felo 官方](https://felo.ai/)
- [沉浸式翻譯 官方](https://immersivetranslate.com/)
- [Tenten 技能年鑑](https://skills.tenten.co/)
- [AI 郵報](https://www.aiposthub.com/)
- [agent-skills 專案](https://github.com/iankingh/agent-skills)
