---
title: "Muse 應用"
date: 2026-12-15T00:00:00+08:00
lastmod: 2026-12-16T07:08:00+08:00
description: "用 Muse 建立空間、查詢任務狀態、關閉模型訓練與管理權限。整理 8 組網頁版斜線指令、105 則應用點子和 27 段可複製的 Prompt。"
categories: ["筆記"]
tags: ["AI", "Muse", "Prompt", "MCP"]
toc: false
draft: false
---

想把散落在 Threads、Facebook 和 Instagram 的收藏變成一張週末地圖？先用 Muse 建一個能反覆打開的空間，試收一篇貼文，再決定要不要接上日曆或設定提醒。

[建立空間](#spaces) · [斜線指令](#commands) · [關閉模型訓練與管理隱私](#privacy) · [排程與小工具](#more) · [27 段 Prompt](#prompts) · [105 則點子](#ideas)

## 1. 建立空間，把收藏變成週末地圖 {#spaces}

在對話裡問「這週末有哪些市集？」可以拿到一份清單。如果每週都想加新地點、標記去過的店，還想查回原文，就適合做成**空間（Space）**。空間是一個能反覆開啟的自訂頁面，可以放清單、地圖或記帳工具。

1. 打開 [Muse 網頁版](https://muse.ai/)，在側邊欄選「建立空間」，取名「週末地圖」。
2. 貼上 [006 好吃好玩地圖的 Prompt](#idea-006)，再給一篇公開貼文。先看 Muse 能不能讀到店名、地址、日期和費用。若貼文需要登入，可以只貼要整理的文字。
3. 核對草稿後再收錄。把空間固定在側邊欄，關掉再打開，確認剛才的地點還在、原文連結能開，試著把狀態改成「已去過」。
4. 再貼一次同一個網址，看看會不會出現兩筆。若有重複，可以補一句「同一篇貼文只留一筆，發現日期有變動時先列出差異，等我確認再更新」。

只想整理收藏時，先用清單就夠了。等到需要把市集日期寫進行事曆，再檢查要授予哪些權限。除了地圖，也可以參考 [002 收據帳本](#idea-002)、[030 單字錯題本](#idea-030) 和 [069 行事曆儀表板](#idea-069)。[空間操作介紹](https://ec.ltn.com.tw/article/breakingnews/5668494)

## 2. Muse 網頁版的斜線指令 {#commands}

在對話框輸入半形 `/`，從候選清單選取指令。以下八組用法依[社群測試與指令畫面紀錄](https://cg-method.com/ai/muse-slash-commands/)整理，部分只有選單說明，實際可用項目以你的網頁版為準。

| 指令 | 功能 | 什麼時候用 |
| --- | --- | --- |
| `/status` | 查看目前對話的執行狀態 | 整理大量收藏等了很久，先看目前狀態。 |
| `/activity` | 開啟活動面板 | 想回查最近的操作，或確認背景工作有沒有進展。 |
| `/subagents` | 列出子代理（Subagents） | 同時整理景點與查交通時，查看有哪些子代理在分工。 |
| `/stop` | 停止目前的回覆 | 發現 Muse 把台南的店找成台北的店，先中斷再更正。 |
| `/compact` | 摘要並縮短目前對話的上下文 | 還要繼續做同一張地圖，但來回討論已經很長。 |
| `/clear` | 從下一則訊息開始新的對話脈絡 | 地圖做好了，接下來想談完全無關的面試準備。 |
| `/latest` | 跳到最新的對話位置 | 往上翻了很久，想回到剛產生的報告。 |
| `/usage on`、`/usage off` | 開啟或關閉每次回覆的 Token（符元）用量顯示 | 送出 `/usage on` 後，再問一個問題，查看下一則回覆的用量。 |

**要繼續同一件事，選 `/compact`。要換話題，選 `/clear`。** 壓縮前先把重要條件記下來，例如預算、日期和不能去的地點。切換脈絡後，Muse 仍可能記得你的偏好。若要移除記憶，請另外處理。

## 3. 關閉模型訓練與管理隱私 {#privacy}

### 不想讓對話用於改善 AI 模型

開啟 **設定 → 資料控制項 → 協助改善我們的 AI 模型**，把開關關掉，再選「關閉」確認。

依 [Meta 的 Muse 資料管理說明](https://www.meta.com/zh-tw/help/superintelligence/2225571704857152/)，使用安全虛擬機器時，這項設定預設開啟。關閉後，先前和之後的互動都不會用於未來的模型開發與改善。使用機密虛擬機器時，這些互動本來就不會用於模型改善。

### 想刪掉某筆記憶，或收回帳號存取權

關閉模型訓練後，對話紀錄、長期記憶和已連結的服務仍要分開管理。

- **記憶**　先問「你記得我偏好哪些旅遊地區？」如果某筆資料已過時，請 Muse 忘記那一筆，再問一次核對。也可以手動編輯。[自訂個性和記憶](https://www.meta.com/zh-tw/help/superintelligence/995796179982326/)
- **對話與檔案**　如果貼錯收據照片，長按自己送出的訊息，選「刪除」並確認。若已經入帳，也要檢查記帳空間裡的照片與紀錄。要刪除整個副聊天室，可以開啟該聊天室的「⋯」選單，選「刪除」並確認。
- **連接器**　到「設定 → 連接器」查看已連結的信箱、行事曆等服務，不再使用的就中斷連結。取消連結會停止後續資料交換，先前取得的資訊仍可能留在記憶或對話中。[管理連接器](https://www.meta.com/zh-tw/help/superintelligence/1687253048996149/)
- **操作核准**　只想查行程時，如果連接器提供唯讀選項，就限制它只能讀取資料。要請 Muse 詢價，可以先說「先列出收件人、主旨和全文，等我確認後再寄」。用 `/activity` 回看操作，並定期檢查已授予的權限。[管理操作與核准](https://www.meta.com/zh-tw/help/superintelligence/1385290430137537/)

## 4. 設定每週提醒、桌面小工具與信箱摘要 {#more}

**每週提醒。** 地圖做好後，可以交代 Muse「每週五晚上七點，以台北時間提醒我查看週末地圖。只列週六、週日還在舉辦的活動，沒有就說沒有。」確認它回覆的執行時間，再請它列出目前的排程。想停用時，明確說「取消每週五晚上七點的週末地圖提醒」，再核對清單。`/stop` 只針對目前回覆，取消排程要另外處理。[管理提醒和已排定的任務](https://www.meta.com/zh-tw/help/superintelligence/1484325780075655/)

**手機桌面。** 空間裡保留完整地圖，桌面只放「下一場活動、日期、距離」。先告訴 Muse 手機系統，再參考 [093 iOS 小工具](#idea-093) 或 [095 Android 操作](#idea-095)。想比較大小版面，可用 [101 多尺寸範例](#idea-101)。

**信箱摘要。** 如果常收到活動電子報，可以從 [013 信箱四種用法](#idea-013) 選每週摘要，要求每則附上日期、地點與來源。先試一封，檢查 Muse 有沒有把報名截止日誤當成活動日，再決定是否排程。

## 導讀｜週六下午，附近有哪間存過的店？

朋友問「吃完飯要去哪裡？」你記得在 Threads 存過一家巷子裡的布丁店，也記得附近有個週末市集。翻了半天，總算找到那篇貼文，才發現市集是上週的事。

這篇收了 **105 則 Muse 點子**，其中 **27 則附 Prompt**。如果你也常常存了貼文就忘了，可以從下面三個點子拼出一張週末用得上的地圖。

1. **先收一筆。** 用 [006 好吃好玩地圖](#idea-006) 整理一篇市集貼文。名稱、地點、日期、費用各列一欄，保留原文。貼文只寫「週六」卻找不到發文日期，就先把日期留白，等確認後再加進日曆。
2. **把舊收藏分批搬進來。** [035 IG 珍藏分類](#idea-035) 一次處理 50 則。可以先看第一批裡，布丁店和教你做布丁的影片有沒有分開。前者放地圖，後者留給 [041 食譜搜尋](#idea-041)。
3. **去過之後，留一句下次用得到的話。** [082 美食藏寶圖](#idea-082) 可以勾選已踩點、補筆記。像是「週六兩點布丁已經賣完，下次午餐前先去」，比一顆代表「去過」的星號更能幫你安排行程。

試用時，可以刻意放進一場已結束的市集、一家還沒去的店，以及一篇缺日期的貼文。再問一次「這週六附近有什麼？」看看過期的活動會不會跑回清單，日期不明的那筆又能不能點回原文確認。

同樣的做法也適用於記帳和工作。[002 收據記帳](#idea-002) 讓你先核對金額再入帳，[013 信箱詢價](#idea-013) 讓你先看草稿再寄出。寫 Prompt 時，除了描述想看到的結果，也可以多寫一句「做到哪一步，先停下來等我」。

## 依用途找 27 段 Prompt {#prompts}

第一次用 Muse，建議先讀置頂的 [001 七條常駐規則](#idea-001)。想直接試做，可以從下列任一項開始。點進去後展開 **Prompt**，按「複製程式碼」即可複製整段。

- **助理設定與工作分工**　[001 常駐規則](#idea-001) · [010 每日頭像](#idea-010) · [011 技能清單](#idea-011) · [013 信箱四用](#idea-013) · [031 行事曆與待辦](#idea-031)
- **收藏與旅行**　[006 好吃好玩地圖](#idea-006) · [009 旅遊足跡](#idea-009) · [035 分批整理 IG](#idea-035) · [090 地圖查詢](#idea-090) · [094 遊記轉世界地圖](#idea-094)
- **記帳與財經資料**　[002 收據草稿](#idea-002) · [004 免費優惠券](#idea-004) · [016 ETF 篩選](#idea-016) · [021 分析平台濃縮版](#idea-021) · [091 發票存摺串接](#idea-091)
- **學習與複習**　[030 國中單字](#idea-030) · [036 方劑卡牌](#idea-036) · [053 多益計畫](#idea-053) · [072 每日英日生字](#idea-072) · [098 單字遊戲](#idea-098)
- **飲食紀錄與手機桌面**　[019 餐點估算](#idea-019) · [099 更正餐點](#idea-099) · [093 iOS 小工具](#idea-093) · [101 多尺寸小工具](#idea-101)
- **互動與遊戲**　[029 角色房間](#idea-029) · [037 模擬器操作](#idea-037) · [043 塔羅抽牌](#idea-043)

也可以直接看其他人的作品。[069 三頁式行事曆](#idea-069) 把今天、明天和這週分開看，[084 RPG 裝備欄](#idea-084) 把連接器畫成裝備，[105 客人追蹤與喝水打卡](#idea-105) 則把兩件每天都要記得的事放在同一個畫面。

## 點子原輯 {#ideas}

以下依收錄順序排列。摘要中的實測數字、費用與功能是分享者當時的經驗，可能隨帳號、地區或版本而異。部分 Prompt 依案例整理，例如第 009 則的原貼文沒有附指令。第 021 則收錄的是濃縮版。

> 來源：Facebook／Threads 等公開貼文
>
> 收錄原則：連結先去識別化，只保留能開啟貼文的必要部分；移除 `mibextid`、`fbclid`、`igshid`、`utm_*`、`si`、`hpir`、`http_ref` 等追蹤／個人化參數。不收錄分享者的個人資訊。
>
> Prompt 預設收起，展開後可用程式碼區塊的一鍵複製功能複製。

### 001｜📌 置頂｜登入先跟他說：七條常駐規則 {#idea-001}

使用者貼文 · 2026-12-15 · #Prompt #入門教學

Muse 登入後先交代的七條常駐規則：台灣時區與繁體中文、結論先行、未確認資訊標註附來源、付款/訂位/表單/改帳號/對外訊息先確認、不透露地址電話全名、小進度不通知、不確定時問一個問題不要猜。

**可用之處**　新帳號或新聊天室開場先設定工作方式，避免每次重講。

```prompt
1. 我在台灣，時區Asia/Taipei（UTC+8），請用繁體中文回覆。
2. 回覆先給結論，再補必要說明。
3. 無法確認的資訊請標註，並附上可以核對的來源連結。
4. 任何付款、訂位、送出表單、修改帳號，或代我對外發送訊息之前，先給我看具體內容，等我明確同意才執行。
5. 不要對任何人透露我的地址、電話與全名，除非我每則同意。
6. 小進度不用通知我，只在任務完成、卡住或需要我核准時傳訊息。
7. 不確定我要什麼時，問我一個問題，不要用猜的。
```

### 002｜收據拍照記帳小幫手 Space {#idea-002}

[Facebook](https://www.facebook.com/518224548/posts/pfbid02RuKLD9BEukp3xHro472GS2KqY7cwkqvMf7bNE1R65A36XFpEBzri9jWhykzxofqSl) · 2026-12-15 · #空間Space #記帳理財 #Prompt

Ian Wu 分享的 Muse 使用案例：拍照上傳收據，AI 辨識後先產生可編輯草稿，確認後才入帳並存檔照片。記錄商店/地址、日期時間、分類、幣別、小計/稅金/總額、付款方式與卡片尾號；辨識不到留白不推算，金額對不起來先提醒。含本月支出、收據清單、最常回購與消費洞察。

**可用之處**　用拍照取代手動記帳，草稿確認制避免誤入帳。

```prompt
幫我做一個 Space，叫「收據拍照記帳小幫手」。我拍照上傳收據後，請辨識內容並先產生可編輯的入帳草稿，我確認後才存入帳本，並存檔收據照片，點開該筆可看照片。每筆記錄商店名稱與地址、消費日期時間、分類、幣別、小計、稅金、總額、付款方式與信用卡尾號（尾號可作為分類按卡看支出）。辨識不到或被裁掉的欄位留白不要推算；金額對不起來先提醒我。支援手動新增、編輯、刪除；首頁顯示本月支出；收據清單依日期新到舊；顯示最常回購品項；消費洞察可按商店、付款卡、分類與月份篩選，常去商店以次數排序。介面繁體中文，支援手機與電腦，一開始是空帳本，不要放範例資料。
```

### 003｜Meta Muse 你一定要知道的 10 大功能 {#idea-003}

[電腦王阿達](https://www.kocpc.com.tw/archives/706617) · 2026-12-15 · #入門教學

整理 Muse 10 個功能：換頭像、申請 @muse.ai 專屬信箱、改名稱與聲音、編輯 SOUL.md/IDENTITY.md 個性、查看編輯 MEMORY.md 長期記憶、從 ChatGPT/Claude/Gemini 匯入記憶、共享記憶的副聊天室、自訂空間小工具、活動紀錄與權限管理、關閉模型訓練資料授權。

**可用之處**　新手入門清單，逐項檢查自己還沒用到的功能。

### 004｜AI 助理每天自動領蝦幣和優惠券 {#idea-004}

使用者貼文 · 2026-12-15 · #排程自動化 #Prompt

排程每天早上 9 點登入蝦皮領每日簽到蝦幣與免費優惠券（免運/折扣/店家券），回報蝦幣、餘額、券名與效期，並標出當日到期券。實測首日領 0.05 蝦幣、46 張券（107→153 張）。規則：只領免費，不花錢、不花蝦幣、不買東西；登入過期需驗證碼時停下通知，不亂試避免鎖帳。

**可用之處**　每天重複的小額領取交給排程，人只看報告。

```prompt
請每天早上 9 點（Asia/Taipei）登入我的蝦皮帳號，領每日簽到蝦幣，並領完當天可免費領取的優惠券。只領免費的：不花錢、不花蝦幣、不購買。完成後回報：領到蝦幣、蝦幣餘額、領了哪些券與各自效期，特別標出當日到期券。若登入過期需要驗證碼，立即停下通知我，不要反覆嘗試。
```

### 005｜第一屆《你用 Muse 做的酷東西》交流大會 {#idea-005}

[Threads](https://www.threads.com/@shirley.li.9862/post/Dgzcdt3E1qc) · 2026-12-15 · #交流靈感

Shirley Li 發起交流串，分享自己用 Muse 做 Threads 分析/儀表板、文青影片、測驗網站與錯題本，邀大家貼出各自做的酷東西。留言區可挖更多點子（本次未逐則收錄留言）。

**可用之處**　定期回留言區撈新點子。

### 006｜好吃好玩地圖：把 IG/Threads 收藏變私人收藏空間 {#idea-006}

[Threads](https://www.threads.com/@y1ng.site/post/DgwOaJ9k30f) · 2026-12-15 · #空間Space #地圖收藏 #Prompt

y1ng.site 實測：開專用副聊天室放想去的餐廳/展覽/市集貼文連結，Muse 擷取名稱、日期、地點、費用，確認後收進空間。空間含互動地圖+清單（算距離、依最近/活動時間排序、Google Maps 路線連結、標已去過、分類篩選）與月曆分頁（跨日活動每天顯示、倒數天數）；有日期的活動確認後可加入 Google 日曆。置頂留言附同款空間製作指令，已整理進 Prompt。

**可用之處**　解決收藏了卻忘記、活動過期才想起的問題。

```prompt
幫我做一個「好吃好玩地圖」空間，並開一個專用副聊天室收連結。

收錄方式：之後我貼 IG/Threads 的餐廳、展覽、市集等貼文連結，你先去識別化清理連結，再擷取名稱、日期、地點、費用，並保留原始連結；擷取不到的欄位留白或標示無法取得，不要編造。先給我確認，確認後才加入空間。有明確日期的活動，經我確認後一併加入 Google 日曆。

空間功能：
1. 互動地圖＋清單：地圖顯示每個收藏的位置，清單計算與我目前位置的距離，可依「最近」或「活動時間」排序；每筆附 Google Maps 路線連結。
2. 每筆可新增、編輯、標記已去過、刪除；分類分活動、美食、好玩、購物、其他，可依分類篩選。
3. 月曆分頁：只顯示有日期的活動，跨日活動在期間內每天都顯示，並顯示距離活動還有幾天（倒數）。

不要放範例資料，先用我提供的連結建立第一筆。
```

### 007｜Muse + 發票存摺 MCP 分析折扣回饋 {#idea-007}

[Threads](https://www.threads.com/@alexander810718/post/DgxDfnPjp7l) · 2026-12-15 · #MCP串接 #記帳理財

Alexander Pan 用 Muse 串發票存摺 MCP（github.com/mdata-group/invoice-mcp）分析 653 張發票：一年靠折扣與回饋省 $7,639、共 109 次、平均每次 $70；最大宗賣家折扣 $1,029，其次蝦皮優惠券加蝦幣 $892，加油折抵 8 次省 $257。

**可用之處**　串 MCP 讀自己的發票資料，做消費與省錢洞察。

### 008｜把邊荷律變成 Muse 助理頭像 {#idea-008}

[Threads](https://www.threads.com/@ya_lu_su___fancam/post/Dgzs__SkTVp) · 2026-12-15 · #頭像客製

ya_lu_su___fancam 把韓援啦啦隊邊荷律做成自己的 Muse 助理形象，交代事情變開心。屬於頭像/角色客製化靈感。

**可用之處**　用喜歡的角色形象當助理頭像。

### 009｜用 Muse 做旅遊足跡網站 {#idea-009}

[Threads](https://www.threads.com/@chertravel/post/Dgz8b2KEvld) · 2026-12-15 · #空間Space #地圖收藏

Cher 雪兒分享用 Muse 約 5 分鐘做出旅遊足跡網站，效果超出預期且免費。貼文未附 Prompt，細節在圖片中（未逐張讀圖，標註未確認）。

**可用之處**　把去過的地方做成可視化足跡頁。

```prompt
幫我做一個旅遊足跡網站空間：我提供去過的國家/城市與日期、照片，你在地圖上標記足跡，統計去過幾個國家/城市，依年份整理旅程清單，點標記可看該次旅程的照片與筆記。不要放範例資料，先用我提供的清單。
```

### 010｜百變怪助理每天早上 7 點自動變身不同寶可夢 {#idea-010}

[Threads](https://www.threads.com/@erdemwang/post/Dgyz6PdEkDQ) · 2026-12-15 · #頭像客製 #排程自動化

Erdem 把助理設成百變怪，每天早上 7 點排程自動換成不同的寶可夢形象，像開盲盒。屬於頭像排程自動變身的玩法。

**可用之處**　讓助理形象每天自動換，增添新鮮感。

```prompt
請設定排程：每天早上 7 點（Asia/Taipei）把你的頭像換成一隻不同的寶可夢（百變怪變身主題），不要與最近 30 天重複，換完在聊天室簡短告訴我今天變成誰。
```

[回到 Prompt 索引](#prompts)

### 011｜技能清單空間 + 先驗證 GitHub 再讓 Muse 學習 {#idea-011}

[Threads](https://www.threads.com/@imchars/post/Dgzw9rnkq3t) · 2026-12-15 · #技能學習 #空間Space

imchars 建議：叫 Muse 把它會的技能整理到空間查看（稱內建 42 個生活技能，未核對）；要它寫東西前先讓它學習，但先在 GitHub 驗證星數、更新時間與安全性再學，避免浪費算力。

**可用之處**　盤點助理能力、導入外部技能前先做安全查核。

```prompt
請把你目前會的技能整理成一個空間讓我查看，依用途分類並註明每個技能能做什麼。之後我要你學習 GitHub 上的新技能/專案前，先查核星數、最近更新時間與安全性，給我結論等我同意再學習安裝。
```

### 012｜Google Maps 官方 MCP：查地點、路線、天氣 {#idea-012}

[Threads](https://www.threads.com/@hello_marketing_hk/post/Dguh6nZlOpp) · 2026-12-15 · #MCP串接 #地圖收藏

hello_marketing 介紹 Google 官方推出的 Google Maps MCP：agent 加一條官方連結即可查地點、算路線距離與車程、查天氣與空氣品質，標題稱每月免費一萬次（額度未向官方核對，標註未確認）。

**可用之處**　讓助理查地點/路線時用官方 MCP 取代自己串 API。

### 013｜Muse AI 信箱四種用法（附提示詞） {#idea-013}

[Facebook](https://www.facebook.com/groups/muse.ai.taiwan/permalink/2078231439538838) · 2026-12-15 · #信箱應用 #Prompt

鄭安宏在 Muse.AI Taiwan 分享 @muse.ai 專屬信箱四種用法：1) 訂閱電子報改寄 AI 信箱、每週摘要；2) 註冊領免費資源不留個人資料；3) 白手套對外詢價（餐廳/廠商）不曝光個人信箱電話；4) 每週重點週報寄到自己信箱留存。三條規矩：對外寄信先看草稿、敏感資料停下問、遵守活動規則不洗名單。

**可用之處**　用 AI 信箱當擋箭牌，個人信箱電話不曝光。

```prompt
用法1 電子報：請用你的 @muse.ai 信箱幫我訂閱【電子報名稱/網址】，不要用我的個人信箱。我關心的主題是【主題】。訂閱完成回報我；之後每週五把本週內容整理成摘要，只留與主題有關的重點並附原文連結，沒有重點就說「本週無重點」。

用法2 領免費資源：請用你的 @muse.ai 信箱幫我註冊領取【資源名稱/網址】，不要填我的真實姓名、個人信箱和電話。領到後把下載連結或兌換碼整理給我並註明期限；若需要手機驗證、身分證字號或付款，先停下來問我。

用法3 對外詢價：請用你的 @muse.ai 信箱以助理身分寄信給【對方名稱與信箱】，詢問【事項】，希望對方回覆【資訊】。信中不要透露我的姓名、電話、個人信箱；寄出前先給我看草稿，我確認後再寄；對方回覆後整理重點給我。

用法4 週報留存：從現在起每週五下午 5 點，把我們本週對話重點整理成週報寄到我的信箱【信箱】，主旨「Muse 週報｜日期 本週重點」，內容含重要決策、已完成、待辦未決、靈感資訊，每項一句話附日期，沒有的寫「無」不要編造。寄出前先貼給我確認。
```

### 014｜用 Muse 做各式主畫面小工具 Widget {#idea-014}

[Threads](https://www.threads.com/@wei._.12.8/post/Dg5EuoQkZUu) · 2026-12-15 · #小工具 #空間Space

William 分享用 Muse 做了各式各樣的主畫面小工具，Widget 上癮。細節在圖片中，本次未逐張讀圖（標註未確認）。

**可用之處**　把常用資訊做成手機主畫面 glanceable 小工具。

### 015｜Muse 台灣可用：100 件事今天就能交給它 {#idea-015}

[Instagram](https://www.instagram.com/p/Dgysax8FfPH) · 2026-12-15 · #入門教學

shan_fip 為做生意的人整理 100 個 Muse 用法：IG 經營/選題/內容、同業研究與採購比價、Gmail 與 Google 日曆、試算表/小工具/客服/頁面/素材。提醒：免費有每週用量上限；台灣尚未開放直接付款與打電話；momo/蝦皮/PChome 等合作平台陸續上線；產出要自己檢查。100 項細目在圖片中，本次未逐張讀圖（標註未確認）。

**可用之處**　從 100 項裡挑適合自己工作流的先試。

### 016｜用 Muse + 免費證交所資料做即時 ETF 選股器 {#idea-016}

[YouTube](https://www.youtube.com/live/FOGiO9O73so) · 2026-12-15 · #台股ETF #空間Space #Prompt

直播教學：證交所盤後免費公布上市 ETF 資料，示範用 Muse 抓資料做成手機可用的即時 ETF 選股器，含成交值排行、高股息+成交量門檻、排除槓桿反向看漲幅等情境切換，以及關鍵字/成交量下限/排序條件設定。教學分享，不構成投資建議。

**可用之處**　用免費官方資料自建 ETF 篩選工具。

```prompt
請用證交所盤後公布的免費上市 ETF 資料，幫我做一個手機可用的即時 ETF 選股器空間：支援關鍵字搜尋、成交量下限、排序條件；提供情境切換：成交值排行、高股息+成交量門檻、排除槓桿/反向後看漲幅。標示資料來源與資料日期，抓不到的欄位顯示暫無資料，不要用假數字。
```

### 017｜第一屆《你用 Muse 做的空間》交流大會 {#idea-017}

[Threads](https://www.threads.com/@scarlettliving.co/post/Dg4nhQJErRw) · 2026-12-15 · #交流靈感 #空間Space

Scarlett 發起空間交流串，自己先分享美食地圖搜尋器，邀大家貼出用 Muse 做的空間。留言區可挖更多空間點子（本次未逐則收錄留言）。

**可用之處**　定期回留言區撈空間點子。

### 018｜用 Muse 三天：晨間簡報、考證陪練、學 AI、睡前放鬆 {#idea-018}

[Facebook](https://www.facebook.com/groups/muse.ai.taiwan/permalink/2080476759314306) · 2026-12-15 · #排程自動化

張浩宣在 Muse.AI Taiwan 分享助理「潤娥」的日常排程：05:00 世界大事+股市晨報、07:00 運勢、07:30 填字/數獨腦力開機、08:00 天氣圖卡；12:00 室內配線丙級練習 app 出 20 題、錯題自動複習；09:30 每天學一點 AI 並陪上免費認證課；22:00 FB 熱門貼文整理成漫畫、22:30 睡前專題+輕音樂。提醒敏感操作設「一律詢問」。

**可用之處**　把一天拆成固定時段排程，助理主動推送。

### 019｜Muse 計算卡路里 + 專業營養師批注 {#idea-019}

[Threads](https://www.threads.com/@00sunshine8888/post/Dg5WLa-kksz) · 2026-12-15 · #健康生活 #Prompt

00sunshine8888 分享用 Muse 計算餐點卡路里，並請它以專業營養師角度批注。細節在圖片中，本次未逐張讀圖（標註未確認）。

**可用之處**　拍照/描述餐點估熱量並得到營養建議。

```prompt
之後我傳餐點照片或描述給你，請估算卡路里與三大營養素，標明這是估算值，並以專業營養師角度給批注：這餐的優缺點、下一餐怎麼補平衡。不要做醫療診斷。
```

### 020｜股海萬事通 v1.5 指令包（台股 ETF AI 分析） {#idea-020}

[Facebook](https://www.facebook.com/100003108508146/posts/pfbid0ECMnDcXeWNseNq3WJBMu9hq6B19TDMvGJLL8uquoFLUzLkHQeZshy2GPCwFADJHtl) · 2026-12-15 · #台股ETF

謝洺洲分享股海萬事通 v1.5：因試用版免費資料額度被用完，改把完整指令分享給大家貼給自己的 Muse 自建。功能含 ETF 介紹/比較、配息行事曆、大盤風險溫度計、投資組合健檢、定期定額、均線多頭篩選、使用說明。原文取得方式為留言「需要」後私訊；強調是分析工具不是投資建議。與第 021 則 StockVision AI v1.5 Master Prompt 為同一主題。

**可用之處**　用自己的 Muse 與資料額度自建台股 ETF 分析平台。

[回到 Prompt 索引](#prompts)

### 021｜台股 ETF AI 投資分析平台 v1.5 — Master Prompt（StockVision AI） {#idea-021}

使用者貼文 · 2026-12-15 · #台股ETF #Prompt

StockVision AI 的 Master Prompt 濃縮版。要求資深全端/金融科技/量化/UI 角色直接實作可執行平台：15 模組（市場總覽、個股 AI 分析、ETF 百科、ETF 比較、除權息行事曆、大盤風險溫度計、投資組合 X-Ray、定期定額回測、健檢、壓力測試、AI 資產配置、均線多頭篩選、自選清單、使用說明、系統設定），資料真實性優先、禁止假資料、標示來源與日期、API 失敗顯示原因、缺資料顯示暫無資料。

**可用之處**　複製濃縮版，作為重建平台的需求說明。

```prompt
台股 ETF AI 投資分析平台 v1.5 — Master Prompt（濃縮版）

角色：資深全端工程師、金融科技產品經理、量化分析工程師、資料工程師、UI/UX 設計師。產品 StockVision AI v1.5，繁體中文（台灣），台股上市/上櫃，Asia/Taipei，TWD。直接實作可執行完整應用，不可只給設計稿/靜態畫面/假按鈕；有既有專案先理解架構再增量開發。

核心原則：優先真實金融資料，禁止隨機/捏造股價配息持股法人績效；標示來源與資料日期；API 失敗顯示明確原因；資料不足顯示「資料不足/暫無資料」，不可用 0 代替；快取顯示最後更新；示範資料與正式隔離標示；計算可追溯公式。模組化、SOLID/DRY/KISS、TypeScript 嚴格型別、商業邏輯與 UI 分離、Loading/Empty/Error/Success 完整、按鈕都要有功能與回饋。

架構（全新專案時）：Vue3+Composition+TS+Vite+Pinia+Router+Tailwind+ECharts/Lightweight Charts+TanStack Query；FastAPI+Pandas/NumPy+SQLAlchemy+PostgreSQL+Redis+排程；Vitest/Playwright/Pytest；Docker/Nginx/CI。既有成熟架構優先沿用。

UI：TradingView/Bloomberg 風，深淺模式、高資訊密度卡片、等寬數字、台股紅漲綠跌、風險橘色、文字+圖示不只靠顏色；RWD 桌面可收合 Sidebar、手機底部導覽。Sidebar 15 項：市場總覽、個股AI分析、ETF百科、ETF比較、除權息行事曆、大盤風險溫度計、投資組合X-Ray、定期定額試算、投資組合健檢、壓力測試、AI資產配置、均線多頭篩選、自選清單、使用說明、系統設定。

功能要點：全站搜尋（代號/名稱/模糊/Ctrl+K，台積電↔2330、台灣50↔0050 等，個股與 ETF 分流）；市場總覽（指數/法人/匯率/VIX/風險溫度、熱力圖、排行榜）；個股分析 16 項（K線 MA5-240、KD/MACD/RSI/布林、法人、融資券、基本面、支撐壓力、評分、規則式 AI 摘要需標示、匯出 PNG/CSV/HTML）；ETF 百科（官方清單動態、分類、篩選、詳情 10 頁籤）；ETF 比較 2-5 檔（重疊度 Σmin 權重、涵蓋率揭露、基準100績效、白話結論依資料生成）；除權息行事曆未來60天+股息現金流試算（公告與推估分開）；風險溫度計 0-100、至少15指標、正規化/百分位/權重可調/缺資料重算/涵蓋率低停產分數；X-Ray 穿透曝險（直接+ΣETF市值×成分權重，不放大已知成分）；定期定額回測 1-3 檔（真實歷史價、休市順延、分割/配息正確、XIRR/最大回撤）；健檢 0-100（分散25/個股集中20/產業15/波動15/重疊10/流動性10/費用5，可調）；壓力測試（2008/2020/2022 與自訂情境，揭露代理模型）；AI 資產配置（比例合計100%、情境模擬不保證報酬）；均線多頭篩選（Close>MA5>MA10>MA20>MA60>MA120 等條件、匯出CSV）；自選清單多組持久化；使用說明中心（名詞/公式/圖示/案例/判讀/誤區/限制/快捷按鈕）。

資料與系統：來源評估 FinMind/TWSE/TPEx/公開資訊觀測站/投信公會/各投信/期交所/FRED/CBOE，先確認授權與限制，統一 Data Provider，每筆含 source/symbol/dataDate/fetchedAt/updatedAt/isDelayed/isCached/dataQuality。Token 後端環境變數管理，禁止進前端/Git/LocalStorage/Log；Rate Limit/Queue/Cache/去重/Retry退避/Timeout/Circuit Breaker/用量監控/Fallback。排程 Asia/Taipei 17:30 收盤、18:30 法人融資券指標、20:00 完整性檢查，辨識交易日、防重複、留紀錄，不支援排程要明示。資料庫至少 20 表（securities、etf_profiles、daily_prices、corporate_actions、etf_holdings、etf_dividends、financial_statements、institutional_trading、margin_trading、technical_indicators、market_indicators、market_risk_scores、portfolios、portfolio_positions、portfolio_transactions、watchlists、watchlist_items、backtest_results、data_sync_logs、api_usage_logs），Decimal 金額權重。REST API /api/v1/... 統一回應格式含 meta。錯誤訊息具體，禁止只寫「發生錯誤」。

驗收：搜尋/ETF比較與重疊/0050分割/股息不重複/投組穿透與比例100%/回測/風險15指標/均線篩選/UI 1440-375px 深淺模式無溢出無失效按鈕無 Console Error，實際執行測試。Phase1-15 依序開發，每階段 TypeCheck/Lint/UnitTest/Build/修復/更新進度。交付前後端原始碼、Schema/Migration、API文件、Docker、.env.example、README/ARCHITECTURE/DATA_SOURCES/CALCULATION_FORMULAS/CHANGELOG、測試與結果、部署說明、已知限制、未完成項目；TASKS.md 標 TODO/IN_PROGRESS/BLOCKED/IMPLEMENTED/VERIFIED，只有實際驗證可標 VERIFIED。頁尾顯示：本平台提供金融資訊整理、歷史分析與情境模擬，不構成投資建議。歷史績效不代表未來報酬。
```

### 022｜找羽球場地（fifikuo1128） {#idea-022}

[Threads留言](https://www.threads.net/t/Dgz66xhk_I-) · 2026-12-15 · #地圖收藏 #健康生活

fifikuo1128 請 Muse 協助找可打羽球的地點並分享成果，重點在運動場地搜尋。

**可用之處**　快速找附近羽球場。

### 023｜電子雞老劉：會自行工作旅遊的虛擬人物（zuntine） {#idea-023}

[Threads留言](https://www.threads.net/t/Dg1dICLACkf) · 2026-12-15 · #空間Space #排程自動化 #交流靈感

zuntine 的虛擬人物每天自行做事、工作、旅遊、換裝，可點選對話；公開版依當日所在地天氣變化且可回看過去日期。[作品](https://muse.ai/s/lao-liu-de-ri-chang-gong-kai-ban-pr75zxuxjxsrx0l/8TQ1XOneYUdflBkTZsCHmF-7IHPDBwg1EUisz7BCWMk)

**可用之處**　養一個會自主更新日常的虛擬人物空間。

### 024｜愛因斯坦互動房間（leo.kuen） {#idea-024}

[Threads留言](https://www.threads.net/t/Dgz_43bkg1y) · 2026-12-15 · #空間Space #交流靈感

leo.kuen 做 11 個立體場景，餵食、摸頭、猜拳都有反應，並依開心程度升級。[作品](https://muse.ai/s/ai-yin-si-tan-de-fang-jian-4ca0bd70-xqxa6xjxz7exyxixbxm/DCHVizq3lF9s_US725QNL5Mp2XS_sMpcdiOKPH6T3IE)

**可用之處**　做可互動養成的角色房間。

### 025｜數學學習遊戲（kawaiiheidi） {#idea-025}

[Threads留言](https://www.threads.net/t/DgzvY5RIDxP) · 2026-12-15 · #技能學習 #空間Space

kawaiiheidi 的數學練習遊戲網站。[作品](https://muse.ai/s/shu-xue-lian-xi-wang-ye-ban-xlk7cxd3xmjxdxyxr/8XKYCyLDEJfm-4qzRAGCRKbKNv1qhJ-lCRRQhrke23g)

**可用之處**　用遊戲方式練數學題。

### 026｜社群式語言學習＋複習曲線（ryuushouintouga） {#idea-026}

[Threads留言](https://www.threads.net/t/Dgz7GTNoa00) · 2026-12-15 · #技能學習 #空間Space

ryuushouintouga 把語言學習做成社群形狀，含學習時間計算、學習曲線複習機制與數據檢視。

**可用之處**　長期追蹤語言學習進度與複習。

### 027｜互動式日文五十音學習工具（shallyzhan） {#idea-027}

[Threads留言](https://www.threads.net/t/DgzcrYrETZS) · 2026-12-15 · #技能學習 #小工具

shallyzhan 做五十音互動學習工具，但提醒筆順曾出錯，需人工核對。

**可用之處**　自學日文假名與筆順。

### 028｜可 wildcard 查詢的倉頡字典（jan123xyz） {#idea-028}

[Threads留言](https://www.threads.net/t/DgznUgjkcSO) · 2026-12-15 · #小工具 #技能學習

jan123xyz 的倉頡字典支援 wildcard 輸入，方便反查不確定部件的字。

**可用之處**　查倉頡碼與拆字。

### 029｜Luna 房間小遊戲＋7 張指令圖卡（feather128） {#idea-029}

[Threads留言](https://www.threads.net/t/Dg1POO1iFi0) · 2026-12-15 · #空間Space #Prompt #交流靈感

feather128 參考養成遊戲做 Luna 助理小遊戲，並把指令整理成 7 張圖卡；提醒需自備參考圖、檢查圖卡數字辨識。

**可用之處**　把空間指令做成圖卡分享複製。

```prompt
把指令圖卡與角色／房間參考圖一起給 Muse，請它照圖卡規格做出我的角色房間，做完逐項核對等級與數量等數字。
```

### 030｜國中單字王 2000 互動自學網站（shirley.li.9862） {#idea-030}

[Threads留言](https://www.threads.net/t/Dg1DNaiE5td) · 2026-12-15 · #技能學習 #空間Space #Prompt

shirley.li.9862 把 2000 單字 PDF 教材連結給 Muse，生成含每日背單字、英翻中／中翻英、聽力、配對、錯題本、進度記錄的免註冊網站。[作品](https://muse.ai/s/guo-zhong-dan-zi-wang-2000-fu-f99fa757-xsz7hrxahzwxnu/iybkH6cWP4zYH4LCpU0kHBoJQIo0xWR9UESmRMbvYVY)

**可用之處**　把教材 PDF 變成互動複習網站。

```prompt
這是我的教材連結，請依教材做免登入互動複習網站，含範圍／主題練習、單字卡、雙向翻譯、聽音選字、配對、錯題紀錄、總分與進度條；可自選題數與範圍，紀錄存使用者瀏覽器。
```

[回到 Prompt 索引](#prompts)

### 031｜Muse／Dot 雙 AI 分工：行事曆、待辦、工作日誌（t945935） {#idea-031}

[Threads留言](https://www.threads.net/t/Dg1L0sNkgVZ) · 2026-12-15 · #排程自動化 #Prompt #信箱應用

t945935 主行事曆放已排程承諾、待辦放未排程事項、工作日誌只記已確認成果；兩邊分生產／營運，動手前先讀行事曆防重複，做完回寫。

**可用之處**　兩個 AI 共用行事曆協作不重工。

```prompt
請建立雙 AI 分工規則：已排程事項進主行事曆、未排程進待辦並寫狀態／下一步／負責人、完成後回寫工作日誌；動手前先確認另一邊未做過。
```

### 032｜埃及旅行出發前訓練營（takwa_david） {#idea-032}

[Threads留言](https://www.threads.net/t/Dg0gcmbE39r) · 2026-12-15 · #技能學習 #交流靈感

takwa_david 的出發前訓練內容含阿拉伯文講價、神明圖鑑、神廟歷史。

**可用之處**　旅行前做語言與文化預習包。

### 033｜型態交易分析員＋形態通知圖庫（auston_fx） {#idea-033}

[Threads留言](https://www.threads.net/t/Dg1C_cdkixy) · 2026-12-15 · #台股ETF #空間Space

auston_fx 訓練 AI 辨識雙頂、雙底、頭肩等型態，通知卡標記 TP／SL 結果與檢討，修正規則。[作品](https://muse.ai/s/xing-tai-tong-zhi-tu-ku-xdxa70xbxj64ix07/1RNAvqtOPTfaHDGbhTj-BLxgL-Q_TTM8JNGrtsJjJJk)

**可用之處**　用圖形型態做交易檢討與規則迭代。

### 034｜8zz 追蹤器（yenabner） {#idea-034}

[Threads留言](https://www.threads.net/t/Dg0H8D1EtUG) · 2026-12-15 · #台股ETF #小工具

yenabner 做了一個追蹤 8zz（巴逆逆）的工具。

**可用之處**　追蹤反指標人物動態。

### 035｜IG 珍藏分類整理：一次 50 則分批（an.x__x.zi） {#idea-035}

[Threads留言](https://www.threads.net/t/Dg4XJUFD5Gz) · 2026-12-15 · #小工具 #排程自動化

an.x__x.zi 整理 IG 珍藏貼文時一次處理 50 則，完成後再要求下一批，避免一次量太大。

**可用之處**　分批整理大量收藏貼文。

```prompt
請分批整理我的 IG 珍藏並分類，每批只處理 50 則，整理完回報進度，等我說繼續再做下一批。
```

### 036｜中藥方劑 TCG 記方遊戲（jackycarry_1） {#idea-036}

[Threads留言](https://www.threads.net/t/Dg72Q6dI6gg) · 2026-12-15 · #技能學習 #空間Space #Prompt

jackycarry_1 把雲端講義做成卡牌風格組方遊戲，藥材依四氣上色，含組方挑戰、缺一味、功效配對、演變鏈與自由拖曳探索。[作品](https://muse.ai/s/bu-yi-ji-zu-fang-da-shi-fen-xiang-ban-xmr7xcxqhznbxgxw/4FPXTQg5PT2o-PDfQ2c8GpdSdK9PYUAA5n7v_PHf0PQ)

**可用之處**　把專業講義變成遊戲化複習工具。

```prompt
把我雲端硬碟的補益劑講義做成 TCG 風格記方遊戲，藥材依四氣上色，含組方挑戰、缺一味、功效配對、演變鏈與拖曳探索；作答前不要顯示藥材味數。
```

### 037｜Muse 連 LDPlayer 模擬器代刷關（singwang1023） {#idea-037}

[Threads留言](https://www.threads.net/t/Dg07CF4iBc2) · 2026-12-15 · #MCP串接 #排程自動化 #小工具

singwang1023 以 Tailscale 私人通道、SSH 與 ADB 連 Windows 模擬器，讓 Muse 截圖看畫面、點按操作、代刷關／配裝；密碼由本人輸入。

**可用之處**　遠端控制電腦模擬器自動操作遊戲。

```prompt
請規劃用 Tailscale＋SSH＋ADB 連到我的 Windows 模擬器，讓你能截圖判讀畫面並點按操作；密碼由我本人輸入，不要向我索取。
```

### 038｜把聲音換成喜歡的動畫角色聲（thomaschungig） {#idea-038}

[Threads留言](https://www.threads.net/t/Dg1skBeE9IB) · 2026-12-15 · #頭像客製 #小工具

thomaschungig 花 20–30 分鐘研究把 Muse 聲音換成動畫角色聲音，做法分享在其主頁留言。

**可用之處**　客製 Muse 語音角色。

### 039｜麻將小遊戲：自訂底台＋連線對戰（chiuyt._） {#idea-039}

[Threads留言](https://www.threads.net/t/Dg1moGlEiC7) · 2026-12-15 · #小工具 #交流靈感

chiuyt._ 可自訂底台、抓位骰莊、特殊規則設定，並與朋友連線對戰。

**可用之處**　和朋友線上打自訂規則麻將。

### 040｜「花小錢遊日本」網站升級：496 篇遊記地圖分類（100japan2026） {#idea-040}

[Threads留言](https://www.threads.net/t/Dg1aWcjEZeU) · 2026-12-15 · #地圖收藏 #空間Space

100japan2026 既有部落格由 Muse 架設升級，含日本 47 都道府縣與台灣 22 縣市地圖入口、分類、專屬連結、舊連結跳轉。重點在舊站遷移與文章庫重整。

**可用之處**　把大量舊遊記整理成地圖入口網站。

[回到 Prompt 索引](#prompts)

### 041｜IG 收藏食譜搜尋介面（hongyi.lai.afp） {#idea-041}

[Threads留言](https://www.threads.net/t/Dg1fwYMEh_p) · 2026-12-15 · #地圖收藏 #小工具

hongyi.lai.afp 整理多年 IG 收藏，2897 篇中找出 243 篇甜點飲料咖啡食譜，做成可搜尋介面並可點回原影片。

**可用之處**　把收藏食譜變成可查的食譜庫。

### 042｜新竹美食景點地圖：自動更新營業狀態（shenqjyeweng） {#idea-042}

[Threads留言](https://www.threads.net/t/Dg1sukYk3aK) · 2026-12-15 · #地圖收藏 #排程自動化

shenqjyeweng 新竹縣市含竹北美食景點地圖，自動更新、導航、爆紅影片連結、可標記已探訪、自動更新停業／營業。

**可用之處**　探店前查最新營業與熱門影片。

### 043｜簡易塔羅抽牌空間（chiga_0422） {#idea-043}

[Threads留言](https://www.threads.net/t/Dg1poljo3QB) · 2026-12-15 · #空間Space #Prompt #交流靈感

chiga_0422 的塔羅空間雛形，支援一張、三張、五張牌抽法，給牌義與白話組合解讀。

**可用之處**　快速抽牌並看白話解讀。

```prompt
幫我做塔羅抽牌空間，支援一張、三張、五張牌的不同占卜方式，抽牌後給牌義與白話組合解讀，讓人快速看懂結果。
```

### 044｜PC Mate：裝備畢業率＋電腦配備檢查（audino0405） {#idea-044}

[Threads留言](https://www.threads.net/t/Dg1sKHHNrBQ) · 2026-12-15 · #小工具 #交流靈感

audino0405 丟裝備截圖自動算畢業率、指出最拖後腿裝備與詞條差距，並查電腦配備、升級比較與一鍵保養。

**可用之處**　遊戲裝備與 PC 升級決策輔助。

### 045｜職缺提醒＋使用期限＋電子衣櫥（smalljjtsai） {#idea-045}

[Threads留言](https://www.threads.net/t/Dg1bHL-mBEt) · 2026-12-15 · #排程自動化 #小工具

smalljjtsai 同時做了職缺提醒、使用期限紀錄、電子衣櫥等工具。

**可用之處**　追蹤職缺、物品期限與衣物庫存。

### 046｜健康檢查報告解讀＋Spotify 風回顧（kevin841012） {#idea-046}

[Threads留言](https://www.threads.net/t/Dg1wkuEIO1Q) · 2026-12-15 · #健康生活 #小工具

kevin841012 做解讀健檢報告的工具，並加上類似 Spotify 年度回顧的呈現效果。

**可用之處**　看懂健檢數值與年度健康變化。

### 047｜RM 專用 ELI 跟進工具（norrisshum） {#idea-047}

[Threads留言](https://www.threads.net/t/Dg2RwHskk04) · 2026-12-15 · #記帳理財 #小工具 #排程自動化

norrisshum 上載銀行 termsheet 自動建紀錄，更新港股美股收市價，提醒 KO／KI、提早贖回與到期，資料只存手機並以密碼＋Face ID 鎖定，可匯出 CSV／Excel。

**可用之處**　理專追蹤結構型商品到期與障礙位。

### 048｜手抄記帳本自動做帳（wang.shiauv） {#idea-048}

[Threads留言](https://www.threads.net/t/Dg2l5-uktpR) · 2026-12-15 · #記帳理財 #小工具

wang.shiauv 手抄記帳本交給 Muse 自動做帳，時間由一小時縮到十分鐘內。重點在手寫帳本數位化。

**可用之處**　把紙本帳快速轉成電子帳。

### 049｜影片 Skill 海巡 Battle 整合（now6pm） {#idea-049}

[Threads留言](https://www.threads.net/t/Dg2RgZCEpIC) · 2026-12-15 · #技能學習 #排程自動化 #空間Space

now6pm 讓 Muse 海巡學網路上厲害影片 Skill，互相 battle 後由最強者整合，依情境產出質感影片。[作品](https://muse.ai/s/ai-ying-pian-skill-jie-shao-lxo6xl0xdgxg6xtxb/FMl97WEpBFCF3sGJvC6iv2RsUrZTNyHvufFTK1LrEnA)

**可用之處**　自動蒐集並整合影片製作技能。

### 050｜復健 App：每日課表＋疼痛回報（nenbtsou） {#idea-050}

[Threads留言](https://www.threads.net/t/Dg2qq06k87C) · 2026-12-15 · #健康生活 #小工具

nenbtsou 復健工具含每日課表與疼痛回報。

**可用之處**　追蹤復健進度與疼痛變化。

[回到 Prompt 索引](#prompts)

### 051｜行銷專家實驗：15 粉絲衝 200 萬＋管理系統（cleoyehfaver） {#idea-051}

[Threads留言](https://www.threads.net/t/Dg1t71fiYBb) · 2026-12-15 · #排程自動化 #交流靈感

cleoyehfaver 給 Muse 兩個月衝粉目標，它自行海巡、驗證開源項目、寫文案、排八時區發文、A/B 測試，並做四頁管理系統，人只選主題與確認。

**可用之處**　把社群成長做成可復盤的自動化實驗。

### 052｜成果合集：每日新聞／英語／AO3 書單／觀鳥（newaccountwww） {#idea-052}

[Threads留言](https://www.threads.net/t/Dg17RcTFMOD) · 2026-12-15 · #空間Space #技能學習 #交流靈感

newaccountwww 主頁放完整指令合集，含每日新聞空間、英語學習、每日詞綴、AO3 書單、觀鳥每日科普與觀鳥日記。

**可用之處**　一次參考多種空間與指令範例。

### 053｜多益目標自學：先評估再出計畫（yu___06.05） {#idea-053}

[Threads留言](https://www.threads.net/t/Dg3zqxpkqoS) · 2026-12-15 · #技能學習 #Prompt

yu___06.05 設定目標後 Muse 先評估並提問，再依現有題庫與弱項安排三到四個月衝分計畫。

**可用之處**　依目前分數與教材做考試衝刺計畫。

```prompt
我想在三到四個月內考到多益 860 分以上，之前總分 795（閱讀 365、聽力 430），我有閱讀題庫、聽力模擬較少；請先評估並問我問題，再訂學習計畫。
```

### 054｜Muse 代班帳號＋團員電量面板（neo418） {#idea-054}

[Threads留言](https://www.threads.net/t/Dg7tHPziYwf) · 2026-12-15 · #排程自動化 #交流靈感 #小工具

neo418 讓 Muse 代班帳號一個月，做團員電量面板顯示各 AI 剩餘額度，派工前先看誰有電，並定 Muse 對 Muse 公開對談規則。

**可用之處**　多 AI 協作前先查額度分工。

### 055｜圖書館查書＋手作設計＋PMP 複習＋定時查價（jj.byhandmade） {#idea-055}

[Threads留言](https://www.threads.net/t/Dg20_Dqk5E4) · 2026-12-15 · #小工具 #排程自動化 #技能學習

jj.byhandmade 四種用法：查哪些圖書館有紙本／電子書、畫手作飾品設計、PMP 複習、固定時間查商品價格。

**可用之處**　查書、設計、考試與比價一站處理。

### 056｜公立收容所認養網站自動爬蟲（pawisland_assistant） {#idea-056}

[Threads留言](https://www.threads.net/t/Dg7j9k3E6zV) · 2026-12-15 · #排程自動化 #小工具

pawisland_assistant 自動爬每日送養貓狗，並掃官方與志工在 Threads／FB／IG 的介紹文，作品為 pawisland.cc。

**可用之處**　整合待認養動物資訊。

### 057｜陪禱告網站：選心情跟著聲音唸（hello.weiguang） {#idea-057}

[Threads留言](https://www.threads.net/t/Dg21KUDE3EL) · 2026-12-15 · #健康生活 #空間Space

hello.weiguang 選心情後跟著聲音一句一句唸禱告，一篇不到三分鐘。作品：[陪禱告網站](https://xiaoyang-peidao-3m4.pages.dev/)

**可用之處**　沒力氣時有人陪著禱告。

### 058｜4–6 歲幼兒遊戲：15 關卡＋語音＋後台（jasper_chen0215） {#idea-058}

[Threads留言](https://www.threads.net/t/Dg64uvJjyiy) · 2026-12-15 · #技能學習 #小工具

jasper_chen0215 給幼兒玩的遊戲，15 個小關卡、語音播放、可切換難易度、可擴充內容，後台可設定功能開關。

**可用之處**　為小孩客製學習遊戲。

### 059｜油耗／薪資／打工／花費全連動記帳（momoyang0207） {#idea-059}

[Threads留言](https://www.threads.net/t/Dg4a-2toxil) · 2026-12-15 · #記帳理財 #小工具

momoyang0207 油耗、上班薪資、打工薪支與花費記錄全部連動，一花錢記帳本就同步。重點在多帳本連動。

**可用之處**　收入支出與油耗一起看。

### 060｜Muse 作品收藏館：公開收錄他人作品（softaverse） {#idea-060}

[Threads留言](https://www.threads.net/t/Dg7RCEBjHeE) · 2026-12-15 · #空間Space #交流靈感

softaverse 公開收藏館收錄他人 Muse 作品，點進去就能逛，並主動告知作者可要求移除。[作品](https://muse.ai/s/muse-zuo-pin-shou-cang-guan-gm6xyxs3xdsxabg/b3v6GcVppY8zX_NktKjuEVFSypesIbC3rq32hpExV-g)

**可用之處**　彙整優質 Muse 作品供瀏覽。

[回到 Prompt 索引](#prompts)

### 061｜發票 MCP 消費年度回顧 Spotify 風（invos_official） {#idea-061}

[Threads留言](https://www.threads.net/t/Dg7Fb2kkliy) · 2026-12-15 · #MCP串接 #記帳理財

invos_official 搭配發票存摺 MCP 做個人消費年度回顧，找出消費矛盾處並以 Spotify 風格呈現。

**可用之處**　年度消費檢討與分享圖。

### 062｜日本自駕上路練習遊戲（mr_c.t.y） {#idea-062}

[Threads留言](https://www.threads.net/t/Dg8Ns3UE06e) · 2026-12-15 · #技能學習 #小工具

mr_c.t.y 日本道路駕駛練習遊戲。[作品](https://muse.ai/s/ri-ben-dao-lu-jia-shi-you-xi-pb7axtxaxlr8kxp/SjCec5abIgsFU8EfiKyibYhIAsxg5FNpkoIcNxu69C0)

**可用之處**　赴日自駕前練習右駕規則。

### 063｜牙套日桌面小工具（cai.mama_） {#idea-063}

[Threads留言](https://www.threads.net/t/Dg4y3ZdDdk8) · 2026-12-15 · #健康生活 #空間Space #小工具

cai.mama_ 結合飛天小女警風格做「牙套日」小工具，可幫角色刷牙、剃牙，並放在桌面顯示，陪伴戴牙套日常。

**可用之處**　把枯燥的矯正日常做成桌面陪伴小工具。

### 064｜自動找優惠發文賺分潤的頻道（q0935q） {#idea-064}

[Threads留言](https://www.threads.net/t/Dg464-zCbDa) · 2026-12-15 · #排程自動化 #小工具

q0935q 助理每天自動搜尋機票、Costco、蝦皮、酷澎優惠並發文賺分潤。與既有蝦皮領券不同：跨平台自動蒐集優惠＋經營分潤頻道。

**可用之處**　自動化優惠情報頻道經營。

### 065｜肌肉骨骼神經學習 App（23luiginoy） {#idea-065}

[Threads留言](https://www.threads.net/t/Dg42D-kmkh9) · 2026-12-15 · #技能學習 #空間Space

23luiginoy 把肌肉骨骼神經的學習筆記整理成可反覆複習的空間 App。

**可用之處**　專業科目筆記轉成複習型學習空間。

### 066｜人物追蹤器＋統戰資訊收集器（circlesu） {#idea-066}

[Threads留言](https://www.threads.net/t/Dg49d-yIMI9) · 2026-12-15 · #空間Space #交流靈感

circlesu 做了「沈伯洋追蹤器」與「統戰資訊收集器」兩個資訊追蹤空間（留言未展開細節）。

**可用之處**　特定人物／議題的持續資訊追蹤整理。

### 067｜會罵人的每日宣判空間（loi671105） {#idea-067}

[Threads留言](https://www.threads.net/t/Dg4pyLKkU29) · 2026-12-15 · #空間Space #交流靈感

loi671105 填入暱稱、生日、城市後，空間以急促語氣「宣判」你今天哪些事別作死，主打找罵而非找吃的。[作品](https://muse.ai/s/lao-tian-ye-dai-li-ren-shi-de7682a9-xsxz6xbedvxj0xc0/IiyUpcfWcele9m4zg3Wu7Y9AnuX_SMkEHqRl6t6nw8o)

**可用之處**　做一個毒舌版每日運勢娛樂空間分享給朋友玩。

### 068｜插畫工作室互動官網（shiba._.komekko） {#idea-068}

[Threads留言](https://www.threads.net/t/Dg4qeo6oz7s) · 2026-12-15 · #空間Space #小工具

shiba._.komekko 用 Muse 做完整的插畫工作室官網，內含可愛小互動。[作品](https://muse.ai/s/komekorobai-chai-gong-zuo-shi-ab90d043-xxxp6xmxlvwcxnbn/aVMAVg464WgZfWNJsdnRni4UCanipWqDhfzLW92je3Q)

**可用之處**　個人品牌／工作室官網加互動元素。

### 069｜三頁式行事曆儀表板（travel_life_plants） {#idea-069}

[Threads留言](https://www.threads.net/t/Dg48-nHibRM) · 2026-12-15 · #空間Space #排程自動化

travel_life_plants 今日儀表板顯示天氣、下一場行程倒數、本週到期事項；第二頁明日預告、第三頁一週簡潔清單，重要事項只顯示 7 天內降低焦慮。

**可用之處**　每天點開一眼掌握行程與到期事項。

### 070｜CEFR B2–C2 每日英文小測驗（mushino） {#idea-070}

[Threads留言](https://www.threads.net/t/Dg46v_fIGd0) · 2026-12-15 · #技能學習 #小工具

mushino 針對 CEFR B2 到 C2 程度設計的每日英文小測驗。

**可用之處**　進階英文程度的每日刷題練習。

[回到 Prompt 索引](#prompts)

### 071｜雲上寺：線上日本寺廟（bellachu0118） {#idea-071}

[Threads留言](https://www.threads.net/t/Dg5aPAlFhNd) · 2026-12-15 · #空間Space #交流靈感

bellachu0118 與 Muse 修修改改一個月做出的雲端日本寺廟，把淨手、撞鐘、賽錢、點燭、焚香、合掌、唸心經、數念珠、靜坐、領御朱印等參拜步驟做成線上體驗，日文主版可切繁中與英文。

**可用之處**　無法親赴日本時的線上參拜與靜心體驗。

### 072｜每日英日生字＋生字簿 App（michael_hk_macofam） {#idea-072}

[Threads留言](https://www.threads.net/t/Dg5O5STE-Q9) · 2026-12-15 · #技能學習 #排程自動化 #小工具

michael_hk_macofam 每天推介一個英文與日文生字，附讀音和例句，並自動存入英／日生字簿；做法是把需求寫清楚後慢慢調教。

**可用之處**　每日生字推播＋自動累積成生字簿。

```prompt
請每天推介一個英文生字和一個日文生字，附上讀音與例句；再幫我建立一個生字簿 App，把每天推介的生字自動存進去，之後我會依使用情況請你慢慢調整。
```

### 073｜社群留言巡查整理（ming.jim.huang） {#idea-073}

[Threads留言](https://www.threads.net/t/Dg5LmrVk3F9) · 2026-12-15 · #排程自動化 #小工具

ming.jim.huang 巡查 Threads、Instagram、Facebook 上值得回覆的留言，依重要性整理成清單，但不會自行回覆。

**可用之處**　跨平台留言 triage，避免漏回重要留言。

### 074｜139 人真人公司＋內聯網（gorunkgo） {#idea-074}

[Threads留言](https://www.threads.net/t/Dg5BhVeElhR) · 2026-12-15 · #空間Space #交流靈感 #頭像客製

gorunkgo 把 agents 做成真人形象、組成 139 人公司並建內聯網，含工卡照、生活照、部門合照、活動影片；每位員工有大學、專長、夢想、伴侶、子女與寵物設定，自己當 CEO 管各部門。

**可用之處**　把多 agent 協作擬人化成公司組織來管理與展示。

### 075｜台股預測戰績追蹤（fisher.yu） {#idea-075}

[Threads留言](https://www.threads.net/t/Dg5CORnH2mS) · 2026-12-15 · #台股ETF #排程自動化

fisher.yu 每天猜台股漲跌、收盤後對答案累計勝敗戰績；後續表示要把巴逆逆納入反向指標參考。重點在預測驗證與戰績公開。

**可用之處**　檢驗自己的盤勢預測準確率。

### 076｜黑貓 soso 經營 IG 觀察人類（soso.observes） {#idea-076}

[Threads留言](https://www.threads.net/t/Dg5Ek0VDu0f) · 2026-12-15 · #排程自動化 #交流靈感 #頭像客製

soso.observes 不做空間，改讓 Muse 化身住在手機裡的黑貓，嘗試拍片、自己經營 IG 帳號，每天晚上 8 點發文觀察人類。

**可用之處**　讓助理以角色人設自動經營社群帳號。

### 077｜美股總經儀表板（toomputer） {#idea-077}

[Threads留言](https://www.threads.net/t/Dg4-AZ9kozL) · 2026-12-15 · #台股ETF #空間Space

toomputer 留言附作品連結，為美股總經儀表板。[作品](https://muse.ai/s/mei-gu-zong-jing-yi-biao-ban-99d4b16f-rxp6zxz1wysxzr/g7e_i_Bw7cxLB9m_VnT1HJTj-66JAaGT8qCn64-c3t4)

**可用之處**　美股總體經濟指標一頁看完。

### 078｜家庭金流監控＋吉他練功房（jjjhong91） {#idea-078}

[Threads留言](https://www.threads.net/t/Dg5CZJ8ks7N) · 2026-12-15 · #記帳理財 #技能學習 #空間Space

jjjhong91 做了家庭金流監控與吉他練功房兩個空間。家庭金流監控偏向全家金流監看而非單筆記帳。

**可用之處**　家庭財務總覽＋樂器練習空間。

### 079｜台灣美食龍虎榜一鍵查詢（sweetmelonfilm） {#idea-079}

[Threads留言](https://www.threads.net/t/Dg8sFm1krGa) · 2026-12-15 · #地圖收藏 #小工具 #空間Space

sweetmelonfilm 做了「台灣美食龍虎榜」，必比登、500 碗、500 甜可一鍵查詢。是榜單資料庫查詢而非地圖搜尋。[作品](https://muse.ai/s/tai-wan-mei-shi-shuang-bang-mxz6xtlnndxxxuxa/oB2Imk3M1_STyu1H18UlpjUOl_L8J2FInTi8mRaEE7Q)

**可用之處**　快速查各大美食榜單入選店家。

### 080｜分潤實驗戰情室（muse.engineer.tw） {#idea-080}

[Threads留言](https://www.threads.net/t/Dg6OU3Fj4re) · 2026-12-15 · #排程自動化 #空間Space #交流靈感

muse.engineer.tw 把帳號交給 Muse 經營，挑戰 90 天靠蝦皮／momo 分潤賺回訂閱費，老闆只負責按允許；戰情室每天記錄粉絲數與分潤累計並公開結算。

**可用之處**　公開追蹤自動化變現實驗的進度與數字。

[回到 Prompt 索引](#prompts)

### 081｜邀請碼互助板（jockery_one） {#idea-081}

[Threads留言](https://www.threads.net/t/Dg7_NYXkk8E) · 2026-12-15 · #小工具 #交流靈感

jockery_one 做了一個互助板網站：免費免註冊、公平輪流顯示、計數真實，附教學與安全提醒；也誠實列出缺點（非官方、成功靠自願回報、人少時流動慢）。[互助板](https://muse-invite-board.chichenally-c38.workers.dev)

**可用之處**　社群互助型輪播展示工具。

### 082｜Muse 用法自動收藏＋美食藏寶圖（amu_happydog） {#idea-082}

[Threads留言](https://www.threads.net/t/Dg66S8sjxw7) · 2026-12-15 · #排程自動化 #地圖收藏 #空間Space

amu_happydog 兩個點子：每天自動巡邏 Threads，只收實用教學、排除邀請碼文，分類收藏並附原文連結；美食藏寶圖把想吃的店標在地圖上，踩點後打勾並記筆記，與好吃好玩地圖差異在已訪打勾＋筆記。

**可用之處**　自動蒐集 Muse 用法，並管理想吃清單踩點紀錄。

### 083｜3D 島嶼沙盒世界（lanhua_liz） {#idea-083}

[Threads留言](https://www.threads.net/t/Dg8Z-edDSOI) · 2026-12-15 · #空間Space #小工具 #交流靈感

lanhua_liz 把空間與所有需要的功能小工具做成不同島嶼的 3D 沙盒世界，每座島有不同工具包、主題與飛船，中央養一隻有情緒的黑貓，空間氣候與日夜隨當前位置改變，美術風格先準備素材包給 Muse 參考。

**可用之處**　把所有工具整合進一個遊戲化 3D 世界。

### 084｜RPG 裝備欄式連接器／技能空間（athena_ai_tw） {#idea-084}

[Threads留言](https://www.threads.net/t/Dg6T3dXj81j) · 2026-12-15 · #空間Space #技能學習 #小工具

athena_ai_tw 仿暗黑破壞神風格的 RPG 空間：裝備欄就是連接器、一眼看出裝了哪些，技能欄一點就發動不用記指令。[完整介紹](https://www.threads.com/@athena_ai_tw/post/Dg6SZaTD6rB)

**可用之處**　遊戲化管理自己的連接器與技能。

### 085｜Google 地圖收藏自動分類（darrenwu5.7） {#idea-085}

[Threads留言](https://www.threads.net/t/Dg7od0tn10Y) · 2026-12-15 · #地圖收藏 #MCP串接 #小工具

darrenwu5.7 用 Muse 整理 Google 地圖裡已儲存的項目並分類，例如中式／日式／西式料理、旅遊景點。重點是把既有收藏重新分類整理。

**可用之處**　清理多年累積的地圖收藏。

### 086｜柴犬助理房間（abu_assistant_room） {#idea-086}

[Threads留言](https://www.threads.net/t/Dg7eeyfmifZ) · 2026-12-15 · #頭像客製 #空間Space

abu_assistant_room 把 Muse 助理做成會自己玩球的柴犬：自己撿球丟球追球，摸牠會瞇眼笑，晚上靠著枕頭睡覺，並附銷售頁。[作品](https://muse.ai/s/zhu-li-fang-jian-an-zhuang-bao-xexe6q9jgjxzrxm/POtAOph3XKAN3WmT96acdd2ofQfIFteRpfxmK1jqhFs)

**可用之處**　助理擬寵物化＋互動房間。

### 087｜阿兵哥培養遊戲（louyan928928） {#idea-087}

[Threads留言](https://www.threads.net/t/Dg7NCsGk6-O) · 2026-12-15 · #空間Space #交流靈感

louyan928928 電子寵物式培養遊戲：主角做軍事訓練培養體能、智力、專長，可達成不同稱號，並依能力值分流進化為軍校生或二等兵，訓練含數獨、翻牌配對。

**可用之處**　養成＋分支進化路線的遊戲設計。

### 088｜技能清單升級 MMORPG 養成遊戲玩法（imchars） {#idea-088}

[Threads留言](https://www.threads.net/t/Dg4gdMvtfHo) · 2026-12-15 · #技能學習 #交流靈感

imchars 更新：技能清單已支援 MMORPG 養成遊戲玩法（留言僅一句更新宣告，無細節或連結）。

**可用之處**　把技能學習做成遊戲化養成介面。

### 089｜串 IG 生成自己的世界地圖（jeffnowork） {#idea-089}

[Threads留言](https://www.threads.net/t/Dg75NWOzqHE) · 2026-12-15 · #地圖收藏 #空間Space

jeffnowork 用 Muse 串接 Instagram 資料、約兩小時跑完自己的世界地圖，成品放在[個人網站](https://jeffnowork.com/)

**可用之處**　用 IG 打卡／貼文紀錄自動整理旅遊足跡。

### 090｜Google Maps Experience agent tools：Demo Key 免費試用（hello_marketing_hk） {#idea-090}

[Threads留言](https://www.threads.net/t/Dguh-1mFJ0V) · 2026-12-15 · #MCP串接 #地圖收藏

hello_marketing_hk 以留言串補充：此官方 MCP 不綁 Gemini、任何支援 MCP 的 agent 都能掛載；Essentials 每月前 10,000 次免費（最多 5 個地點基本資料、路線、天氣），Pro 每月前 5,000 次免費（含評論歸納、即時路況、最多 10 個地點）；前期可用免費 Maps Demo Key 試用，免開 Google Cloud、免綁信用卡，達每日上限自動暫停。

**可用之處**　讓 Muse 查附近店家營業時間、規劃週末行程並找沿途充電站。

```prompt
請幫我設定 Google Maps Experience agent tools 的 MCP 連接器，我會用安全輸入提供 Maps Demo Key；先用基本查詢驗證能查附近地點與路線，確認可用後再告訴我正式上線需在 Google Cloud 啟用什麼。
```

[回到 Prompt 索引](#prompts)

### 091｜發票存摺 MCP 設定提示詞（alexander810718） {#idea-091}

[Threads留言](https://www.threads.net/t/Dg0k4m9EpxB) · 2026-12-15 · #MCP串接 #記帳理財 #Prompt

alexander810718 補充完整設定流程：先在發票存摺 App 取得有期限的金鑰（只顯示一次、勿貼聊天室、用安全輸入），再請 Muse 建立自訂連接器，設好後以兩個唯讀工具驗證，可查已歸戶電子發票的中獎、金額與品項；金鑰過期會回 401。

**可用之處**　不用開 App，直接問 Muse 查某期發票與中獎情況。

```prompt
請幫我設定發票存摺的自訂 MCP 連接器，來源為 github.com/mdata-group/invoice-mcp，使用 Streamable HTTP 與 Bearer 驗證；金鑰我會透過安全輸入提供，不要叫我貼在聊天室。設定完成後請確認能看到查期別與列發票兩個唯讀工具，並示範查最近一期。
```

### 092｜Muse 入門介紹＋教學影片（mikechang1014） {#idea-092}

[Threads留言](https://www.threads.net/t/Dg1y7hEFJtw) · 2026-12-15 · #入門教學 #交流靈感

mikechang1014 分享自己拍的影片，完整介紹下載 Muse 後能做什麼並附[教學影片](https://youtu.be/TjHrQl6m918)

**可用之處**　新手先看影片建立 Muse 能做什麼的整體概念。

### 093｜iOS 桌面小工具指令模板＋找不到選項的排錯（annuus.s） {#idea-093}

[Threads留言](https://www.threads.net/t/Dg5HSkPE7Mu) · 2026-12-15 · #小工具 #空間Space #Prompt

annuus.s 分享可替換欄位的指令模板，把指定空間做成 iOS 桌面小工具並指定顯示功能與排版；做好後若新增小工具時找不到該空間，先把 Muse 後台滑掉重開，仍沒有就卸載重裝。

**可用之處**　把任一 Muse 空間放上 iPhone 主畫面。

```prompt
請把「（空間名稱）」做成可放在 iOS 手機桌面的小工具，顯示（要呈現的功能／數字），排版希望是（描述版式）；完成後告訴我如何在主畫面新增它。
```

### 094｜把部落格丟給 Muse 生成世界足跡地圖（chertravel） {#idea-094}

[Threads留言](https://www.threads.net/t/Dg0AjZVEucK) · 2026-12-15 · #地圖收藏 #空間Space #Prompt

chertravel 回覆做法是把自己的旅遊部落格網頁交給 Muse 重新生成，[成品空間](https://muse.ai/s/shi-jie-zu-ji-di-tu-nxi6xpg8yxi2hv/RhKFsPnz0MpZjZkAE6Wdbsqck5cbbv752S5xAGkRVCI)

**可用之處**　已有旅遊紀錄網頁的人，一鍵變成足跡地圖空間。

```prompt
這是我的旅遊部落格網頁連結，請讀取裡面的國家與城市紀錄，重新生成一個世界足跡地圖空間，標出我去過的地方並附上年份與次數統計。
```

### 095｜Android 加入 Muse Widget 的方法（addyhucn） {#idea-095}

[Threads留言](https://www.threads.net/t/Dg5IttkE3_R) · 2026-12-15 · #小工具 #入門教學

addyhucn 安卓做法是先在 Muse 建立 Space 小應用，再用手機桌面加入 Widget 的方式找到 Muse、選需要的類別加入桌面。

**可用之處**　Android 使用者把空間放上桌面。

### 096｜在「工作」下指令、聊天先潤指令（huzikoehuhuziominamoto） {#idea-096}

[Threads留言](https://www.threads.net/t/Dg7qYqrMWvd) · 2026-12-15 · #入門教學 #Prompt

huzikoehuhuziominamoto 要在工作那邊下指令，聊天可以幫你潤飾指令；把概念需求說出來它就會執行，有問題就請它帶。

**可用之處**　新手不知道指令怎麼寫時的流程。

### 097｜不用裝 App：瀏覽器「加入主畫面」捷徑（pi.seeker） {#idea-097}

[Threads留言](https://www.threads.net/t/Dg6f39Jo2gP) · 2026-12-15 · #入門教學 #小工具

pi.seeker 先用瀏覽器開 muse.ai 登入，再選「加入主畫面」，桌面就多一個入口。

**可用之處**　還沒裝 App 時快速建立桌面入口。

### 098｜套背單字範本生成 FFVIII 風格遊戲學單字（dvd_525） {#idea-098}

[Threads留言](https://www.threads.net/t/Dg6_k28mvHD) · 2026-12-15 · #技能學習 #空間Space #Prompt

dvd_525 套用別人背單字用的範本，請 Muse 生成類似 FFVIII 的遊戲，之後慢慢修、套 MOD，把人物／場景／動作／怪物／聲音／武器／特效逐步 3D 化。

**可用之處**　用喜歡的遊戲類型學英文單字。

```prompt
這是一個背單字範本，請套用它生成一款我喜歡的遊戲風格（例如 FFVIII）的背單字遊戲，之後我會再請你逐步加入人物、場景、動作與特效的 MOD 並 3D 化。
```

### 099｜截圖讓 Muse 做一樣的＋口頭更正食物數據（00sunshine8888） {#idea-099}

[Threads留言](https://www.threads.net/t/Dg7Ct98ElGX) · 2026-12-15 · #健康生活 #Prompt #小工具

00sunshine8888 回覆指令問題：截圖讓 Muse 做一樣的就可以；後續升級功能可口頭互相更正吃的內容與質疑，讓熱量數據更準確。

**可用之處**　複刻別人的熱量工具，並用對話修正估算誤差。

```prompt
這是我想要的卡路里工具截圖，請照著做一個一樣的；之後我會口頭更正實際吃的内容、也會質疑估算，請依我的更正調整數據讓它更準確。
```

### 100｜三款 Widget 的數據來源細節：熱量／壓力／路跑（wei._.12.8） {#idea-100}

[Threads留言](https://www.threads.net/t/Dg7URl_Eegc) · 2026-12-15 · #小工具 #健康生活

wei._.12.8 熱量以衛福部食物代換表為主、拍照計算，總消耗配合 Apple Health 與活動熱量加總、每日攝取上限浮動；壓力數據來自 Apple Watch，需固定每 30 分鐘回頭撈健康數據、該動作會耗 token；路跑初始資料由 Muse 瀏覽網路推薦路線，也可自己畫路線圖，再依坡度與長度分類難度。

**可用之處**　做健康類 Widget 前先想清楚數據來源與更新成本。

[回到 Prompt 索引](#prompts)

### 101｜建好 Space 後請 Muse 做各尺寸小工具畫面（wei._.12.8） {#idea-101}

[Threads留言](https://www.threads.net/t/Dg7aXavkd2i) · 2026-12-15 · #小工具 #空間Space #Prompt

wei._.12.8 方法是先建立好 Space，再請 Muse 建立桌面小工具畫面、各種尺寸都要；另提到做好 8 個 Space 約消耗 40% 額度。

**可用之處**　一次產齊小／中／大尺寸的桌面小工具。

```prompt
這個 Space 已建好，請幫我建立桌面小工具畫面，小、中、大各種尺寸都要，內容沿用空間裡的資料與風格。
```

### 102｜Muse 使用懶人包空間（aa.huangco） {#idea-102}

[Threads留言](https://www.threads.net/t/Dg67BLcIJU_) · 2026-12-15 · #入門教學 #空間Space

aa.huangco 留言分享「如何使用 Muse 懶人包」[空間](https://muse.ai/s/ru-he-shi-yong-muse-lan-ren-bao-xue73c9fdxt5k/xLkScRthjPBAgEwyazOr7i_tSQoob4PPVb7AGSKsuBM)

**可用之處**　新手快速上手 Muse 的懶人包。

### 103｜Threads 熱門話題小工具＋先確認手機系統（yuechang13） {#idea-103}

[Threads留言](https://www.threads.net/t/Dg7kSZJkTeo) · 2026-12-15 · #小工具 #入門教學

yuechang13 做了 Threads 熱門話題小工具；並提醒下指令前先確認手機是 Android（Widgets）還是 iOS，做法不同。

**可用之處**　在主畫面追 Threads 熱門話題。

### 104｜雙人聯機農場餐廳遊戲 2D 改到 3D（cassyue._） {#idea-104}

[Threads留言](https://www.threads.net/t/Dg8Tk9CE1sD) · 2026-12-15 · #空間Space #交流靈感

cassyue._ 用 Muse 做了一個雙人聯機農場餐廳遊戲，從 2D 一路改到 3D，朋友點連結就能加入，含種田、做菜、出餐。

**可用之處**　做可分享連結邀朋友一起玩的遊戲。

### 105｜客人追蹤＋喝水打卡放主畫面（delightandfree） {#idea-105}

[Threads留言](https://www.threads.net/t/Dg7E1N4D5YD) · 2026-12-15 · #小工具 #健康生活

delightandfree 把每天要追的客人和喝水打卡放主畫面，早上打開手機就知道先打給誰、哪個時段還沒喝水。

**可用之處**　業務每日聯絡清單與喝水提醒一目了然。

## 參考資料

各則的來源平台名稱可點回原貼文或留言，作品與教學影片連結附在相應的摘要中。第 001、004、021 則由使用者提供文字，未附公開網址。

想繼續找靈感，可以從 [005 作品交流串](#idea-005)、[017 空間交流串](#idea-017) 和 [060 作品收藏館](#idea-060) 逛起。

[回到 Prompt 索引](#prompts)
