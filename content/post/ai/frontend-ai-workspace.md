---
title: "AI 專案目錄"
description: "接手一個 Vue 專案時，先去哪裡找開發規則？以登入服務中斷時的錯誤提示為例，從 AGENTS.md 找到架構決策、程式碼和測試。"
date: 2026-11-20T00:00:00+08:00
lastmod: 2026-12-21T23:34:59+08:00
featuredSummary: "用 Vue 登入錯誤示範如何追查規格與測試。"
featuredOrder: 3
categories: ["筆記"]
tags: ["AI", "Harness", "GitHub Copilot", "Vue"]
toc: true
draft: false
---

這份目錄適用於和 AI 一起開發、需要共用專案規則的團隊。成員和 Agent 都能從根目錄找到開工規則、架構決策與驗證紀錄。下面先整理共用目錄，再以 Vue 登入頁面為例，走一遍從查文件、改程式到驗證的流程。

<!--more-->

## 團隊共用的 AI 開發規則與文件

`AGENTS.md` 記錄團隊共用規則與開工順序，`agents/` 放自訂角色，`skills/` 放可重用的任務流程，`docs/` 則保存架構、決策與驗證紀錄。根目錄的 `agents/` 和 `skills/` 是本例的整理方式。各工具實際會從哪裡載入技能，見[〈AI Skills〉]({{< relref "post/ai/ai-skills-directories.md" >}})。

下例採用 npm、TypeScript、Vite、ESLint 與 Prettier，因此列出對應設定檔。使用其他技術的團隊，可以在相同位置列出自己的建置與檢查入口。

```text
project-root/
├── README.md                         # 專案介紹、啟動與快速開始
├── AGENTS.md                         # Agent 開發與協作入口
├── agents/                           # 自訂 Agent 角色
├── skills/                           # 可重用的任務流程
├── package.json                      # 套件與開發、測試、建置指令
├── package-lock.json                 # npm 套件版本鎖定
├── tsconfig.json                     # TypeScript 編譯設定
├── vite.config.ts                    # Vite 建置設定
├── eslint.config.js                  # ESLint 檢查規則
├── .prettierrc                       # Prettier 格式化規則
├── .gitignore                        # Git 忽略清單
└── docs/
    ├── README.md                     # 文件入口，列出維護團隊與更新時機
    ├── architecture/                 # 架構圖、API、前端能力與 Agent 流程
    │   ├── api-catalog.md            # 端點契約、頁面與觸發動作對照表
    │   ├── external-services.md      # 外部服務、直接呼叫端與失敗處理
    │   ├── frontend-capabilities.md  # 各頁功能、使用角色與操作權限
    │   ├── harness-layers.md         # Agent 指引、檢查指令與 CI 的分工
    │   └── system-map.md             # 瀏覽器、系統後端與供應商的資料流向
    ├── decisions/                    # ADR、Prompt 與 Skill 設計決策
    │   ├── 001-provide-inject-instead-of-pinia.md  # 狀態共享方案
    │   ├── 002-api-via-makeapi.md                 # API 統一存取
    │   ├── 003-action-audit-in-wmc-auth.md        # 操作稽核
    │   ├── 004-frontend-error-reporting.md        # 前端錯誤追蹤
    │   └── 005-sign-in-errors.md          # 登入失敗時的提示
    ├── failures/                     # 踩坑、問題分析與事故復盤
    │   ├── 2026-10-edit-built-utils-artifact.md   # Agent 誤改建置產物
    │   └── 2026-12-misleading-sign-in-error.md  # 登入中斷時誤報密碼錯誤
    ├── guides/                       # 開發、導入及維運指南
    │   ├── onboarding.md             # 環境設定、啟動與第一個驗證步驟
    │   ├── deployment-flow.md        # 發版、部署後檢查與回復方式
    │   └── troubleshooting.md        # 從症狀查日誌、找維護人與恢復服務
    ├── examples/                     # 可參考的操作與實作範例
    └── verification/                 # 測試輸出、審查結果與任務驗證紀錄
```

### docs 裡先寫哪些文件？

接手帳號功能的人，第一天要能啟動專案、用正確角色進入頁面、找到畫面上的資料來源，並知道改完怎麼驗收。把這四個入口列在 `docs/README.md`，各自指向啟動指南、頁面權限、API 目錄與驗證指令。有人負責上線時，再連到部署與回復步驟。每份文件標明維護團隊，修改路由、按鈕或端點的 PR 一起更新受影響的紀錄。

以下用登入、首頁與帳號設定示範三種紀錄。這些路由、服務與決策日期都屬於教學案例。

#### 1. 從頁面查 API，也從 API 找到按鈕

在 `architecture/api-catalog.md` 為每支 API 指定固定代號，寫下方法、路徑、權限、輸入、回應與錯誤。若已有 OpenAPI 文件，直接連到對應操作。接著每列記一個「頁面 × 觸發動作 × API」組合。

| 頁面路由 | 觸發動作 | API 代號 | 瀏覽器呼叫的方法與路徑 | 程式入口 |
| --- | --- | --- | --- | --- |
| `/login` 登入 | 按「登入」 | LOGIN-01 | `POST /api/session` | `authApi.signIn` |
| `/login` 登入 | 按「查看服務狀態」 | STATUS-01 | `GET https://status.example.org/v1/summary` | `statusApi.getSummary` |
| `/` 首頁 | 進入頁面 | ME-01 | `GET /api/me` | `accountApi.getMe` |
| `/` 首頁 | 進入頁面 | NOTICE-01 | `GET /api/notices` | `noticeApi.list` |
| `/settings/account` 帳號設定 | 進入頁面 | ME-01 | `GET /api/me` | `accountApi.getMe` |
| `/settings/account` 帳號設定 | 按「重新載入個人資料」 | ME-01 | `GET /api/me` | `accountApi.getMe` |

查首頁 `/`，可以看到進頁時分別讀取個人資料與公告。反過來查 `GET /api/me`，會找到三個使用位置：首頁進頁、帳號設定進頁，以及「重新載入個人資料」按鈕。若個人資料回應裡的顯示名稱欄位改名，這三處就構成驗收清單。

#### 2. 外部 API 要記到哪一層？

在 `architecture/external-services.md` 分開記「誰發出請求」和「誰維護服務」。瀏覽器以協定、主機與連接埠判斷同源。自家 API 可以部署在不同主機，自家同源端點也可能再向外部供應商取資料。下表假設網站位於 `https://app.example.com`。

| 頁面動作／關聯 API | 直接呼叫端 → 目的端 | 維護方與傳出資料 | 失敗時的行為 |
| --- | --- | --- | --- |
| 登入頁按「登入」／LOGIN-01 | 瀏覽器 → 同源 `POST /api/session` | 自家後端接收登入表單 | 依下方 ADR 顯示失敗原因與下一步 |
| LOGIN-01 驗證帳密／ID-01 | 自家後端 → `POST https://identity.example.net/v1/verify` | 外部身分服務接收驗證所需資料，由後端驗證服務身分 | 帳密遭拒與服務無法連線分別對應 401 與 503 |
| 登入頁按「查看服務狀態」／STATUS-01 | 瀏覽器 → `GET https://status.example.org/v1/summary` | 外部狀態服務提供公開摘要，查詢無須帶入帳號資料 | 顯示「暫時無法取得服務狀態」，登入表單仍可操作 |

若 ID-01 中斷，從後端的 LOGIN-01 可以追到登入頁的「登入」按鈕。STATUS-01 則直接登錄在頁面對照表，因為瀏覽器自己發出請求。實際維護時，再補上供應商契約、認證方式、逾時與重試上限，以及異常時聯絡哪個團隊。

#### 3. 用 ADR 留下功能決策的來龍去脈

重要功能牽涉跨頁行為、介面契約或外部依賴時，把決策寫進 `decisions/`。一份架構決策紀錄（ADR）處理一個決定，日期採 `YYYY-MM-DD`。以下是 `005-sign-in-errors.md` 的內容範例。

| 欄位 | ADR-005 登入失敗時，使用者應該看到什麼？ |
| --- | --- |
| 決策日期、狀態與參與者 | 2026-12-03，已採用。產品負責人、前端與帳號服務維護者共同決定。 |
| 發生什麼事 | 2026-12-02 模擬身分服務中斷時，登入頁仍顯示「帳號或密碼錯誤」。測試者照著提示重設密碼，回到登入頁後仍無法登入。 |
| 考慮的方案 | 所有失敗都顯示同一句話，維護容易，但使用者不知道該重填還是等待。依失敗原因給兩種提示，前後端需要約定錯誤回應，使用者則能選對下一步。 |
| 採用方案與理由 | LOGIN-01 收到帳密驗證失敗時回傳 401，頁面提示「請檢查帳號與密碼」。外部身分服務無法連線時回傳 503，提示「登入服務暫時無法使用，請稍後重試」，並提供「查看服務狀態」。 |
| 影響與邊界 | 兩種失敗都停留在登入頁。401 使用同一則提示涵蓋帳號或密碼錯誤。狀態查詢 STATUS-01 即使失敗，使用者仍可再次嘗試登入。 |
| 驗收與重審 | 分別驗收登入成功會進首頁、401 可重新填寫、503 可查看服務狀態，以及狀態服務本身中斷時的提示。新增其他登入方式時，重新檢視錯誤分類。 |

將實作 PR 與驗證結果連回 ADR。日後若新增其他登入方式或調整錯誤提示，另寫新 ADR，舊紀錄標上取代日期與新編號，讓接手者查得到每次改變的原因。

## Vue 前端專案的目錄與測試

Vue 專案沿用上一節的協作規則與文件。修改頁面時，可從 `src/views/` 找到畫面，沿著 `composables/`、`services/` 和 `api/` 追查資料來源，再依修改範圍到 `tests/` 找對應案例。

```text
project-root/
├── README.md                         # 專案介紹、啟動與快速開始
├── AGENTS.md                         # Agent 開發與協作入口
├── agents/                           # 自訂 Agent 角色
├── skills/                           # 可重用的任務流程
├── package.json                      # 套件與開發、測試、建置指令
├── package-lock.json                 # npm 套件版本鎖定
├── tsconfig.json                     # TypeScript 編譯設定
├── vite.config.ts                    # Vite 建置設定
├── eslint.config.js                  # ESLint 檢查規則
├── .prettierrc                       # Prettier 格式化規則
├── .gitignore                        # Git 忽略清單
├── docs/                             # 完整文件目錄見上一節「ＡＩ專案用」
├── public/                           # 直接提供的靜態資源
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── api/                          # API 呼叫層
│   │   ├── authApi.ts
│   │   ├── accountApi.ts
│   │   ├── noticeApi.ts
│   │   └── statusApi.ts
│   ├── assets/                       # 圖片、圖示與全域樣式
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   ├── components/                   # 共用元件
│   │   ├── common/
│   │   ├── layout/
│   │   ├── form/
│   │   └── chart/
│   ├── composables/                  # 可重用的 Vue 邏輯
│   │   ├── useSignIn.ts
│   │   ├── useAccount.ts
│   │   └── useNotices.ts
│   ├── constants/                    # API、路由及業務常數
│   │   ├── api.ts
│   │   ├── route.ts
│   │   └── business-rule.ts
│   ├── dto/                          # API 請求與回應的資料傳輸物件
│   │   ├── request/
│   │   └── response/
│   ├── router/                       # Vue Router 設定
│   │   └── index.ts
│   ├── services/                     # 業務服務層
│   │   ├── auth/
│   │   ├── account/
│   │   └── notices/
│   ├── stores/                       # 狀態管理
│   │   └── app.store.ts
│   ├── types/                        # API 與業務型別
│   │   ├── api.ts
│   │   └── business.ts
│   ├── utils/                        # 提示文字、格式化及驗證函式
│   │   ├── signInMessage.ts
│   │   ├── formatter.ts
│   │   └── validator.ts
│   ├── views/                        # 頁面模組
│   │   ├── home/
│   │   ├── login/
│   │   └── settings/account/
│   ├── App.vue                       # Vue 根元件
│   └── main.ts                       # 應用程式入口
├── tests/
│   ├── unit/                         # 單元測試
│   ├── integration/                  # 整合測試，含本例的元件測試
│   ├── e2e/                          # 瀏覽器端到端測試
│   └── mocks/                        # 模擬資料與替身
├── coverage/                         # 測試工具產生的覆蓋率報告
└── scripts/                          # 建置、部署與 API 文件產生
    ├── build.sh
    ├── deploy.sh
    └── generate-api-doc.sh
```

### 修改登入提示的驗證流程

假設要修正「服務中斷卻提示密碼錯誤」。從 `AGENTS.md` 進入 API 目錄，查「登入」按鈕呼叫的 LOGIN-01。再讀 `docs/failures/2026-12-misleading-sign-in-error.md` 的重現條件，以及 `docs/decisions/005-sign-in-errors.md` 約定的 401、503 行為。在 `src/utils/signInMessage.ts` 處理狀態與提示的對應，並在 `src/views/login/` 呈現下一步。

1. 在 `tests/unit/` 驗證 401 對應檢查帳密、503 對應稍後重試。
2. 在 `tests/integration/` 用 API mock 驗證登入表單。送出後應顯示處理中，收到 503 後應顯示服務提示與「查看服務狀態」按鈕。
3. 在 `tests/e2e/` 從登入頁驗收兩條路徑：成功後導向首頁並顯示個人資料；服務中斷時留在登入頁，恢復後可再次登入。
4. 執行 `package.json` 已定義的檢查，將驗收條件、實際命令、結果、證據位置和未測項目寫進 `docs/verification/`。例如，元件測試使用 mock 時，紀錄應明確標示真實 API 的驗證狀態。

## GitHub Copilot 簡易版

團隊使用 GitHub Copilot 時，可在專案根目錄加上這些設定。`copilot-instructions.md` 裡的共用規則可指向 `AGENTS.md` 或同一份專案文件。

```text
.github/
├── copilot-instructions.md   # 儲存庫層級指引
├── instructions/            # 依路徑套用的 *.instructions.md 規則
├── prompts/                 # VS Code Local harness 的 *.prompt.md 範本
├── agents/                  # 自訂 Agent
└── skills/                  # 可重用的任務流程
    └── <skill-name>/
        └── SKILL.md
```

## 延伸閱讀

- [用 pstack 規劃開發任務]({{< ref "/post/ai/pstack-guide.md" >}})
- [用 ub-mode 安排測試與重構]({{< ref "/post/ai/ub-mode-guide.md" >}})

## 參考資料

- [OpenAI：Harness Engineering 與儲存庫知識庫](https://openai.com/index/harness-engineering/)
- [Anthropic：長時間執行的 Agent 與跨會話交接](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)
- [GitHub Docs：Copilot 自訂設定速查](https://docs.github.com/en/copilot/reference/customization-cheat-sheet)
- [VS Code：自訂指引檔案](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference)
- [VS Code：自訂 Agent 檔案](https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference)
- [VS Code：Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
- [VS Code：Prompt 檔案](https://code.visualstudio.com/docs/agent-customization/prompt-files)
- [Vue：單元、元件與端到端測試](https://vuejs.org/guide/scaling-up/testing.html)
- [MDN：瀏覽器如何判斷同源](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy)
- [Michael Nygard：記錄架構決策的背景、狀態與後果](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
