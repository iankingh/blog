---
title: "AI Skills"
description: "SKILL.md 要放哪裡，工具才讀得到？這篇對照 Codex、Claude Code 和 Copilot 的路徑，也說明哪些技能適合跟著專案走。"
date: 2026-10-25T00:17:31+08:00
lastmod: 2026-12-21T23:34:59+08:00
featuredSummary: "對照 Codex、Claude Code 和 Copilot 的技能目錄。"
featuredOrder: 2
categories: ["筆記"]
tags: ["AI", "Tools", "Skills"]
toc: true
wideTables: true
draft: false
---

適用：需要在專案與個人環境管理 AI Coding 工具技能、規則及提示模板的開發者。

<!--more-->

## Skills 是做什麼的？

**Skills 是讓 AI 重複使用某類任務做法的工作流程**。它把任務步驟、規範、參考資料，以及選用的腳本或模板整理在同一個資料夾，以 `SKILL.md` 作為入口。當你反覆要求 AI 用相同方式處理事情，就可以把這些做法整理成 Skill，減少每次重新貼上長篇指令的需要。資料夾結構見 [Agent Skills 規格](https://agentskills.io/specification)。

### 三個使用情境

- **程式碼審查**：先讀需求與變更，再依專案規範檢查錯誤、邊界與測試覆蓋，最後輸出問題位置、原因與修改建議。
- **測試撰寫**：從功能需求整理正常、錯誤與邊界案例，依專案既有測試框架撰寫並執行測試，留下實際結果。
- **筆記匯入**：保留原文與來源，補上 Hugo front matter、轉換 Markdown、同步文章清單，再執行網站驗證，產出可閱讀的文章與驗證紀錄。

這些是可整理成技能的流程範例。技能可以只有操作指引；需要工具處理時，再搭配參考資料、模板或腳本。

### 從任務到執行

以 Codex 為例，流程可以分成三步：

1. **辨識任務**：先讀可用技能的名稱與描述，判斷是否符合目前需求；使用者也可以直接指定技能。
2. **載入技能**：選用後才讀取完整 `SKILL.md`，並依需要參考附帶資料。
3. **依流程使用工具**：按照技能步驟與專案規則執行工作，再根據實際輸出確認結果。

這種按需載入方式稱為漸進式揭露（progressive disclosure）；名稱與描述幫助代理選擇技能，完整內容在使用時才載入。見 [OpenAI 官方 Skills 文件](https://learn.chatgpt.com/docs/build-skills)。

### Skills、常駐指令與單次 Prompt 怎麼分？

- **專案常駐指令**：適合放整個專案共用的要求，例如使用哪個建置命令、程式碼風格及交付前的必要檢查，通常由 `AGENTS.md` 或各工具的指令檔維護。
- **Skills**：適合放特定任務會反覆用到的流程，例如「開始程式碼審查時要做哪些事」，需要時才載入。
- **單次 Prompt**：適合描述這一次的目標與限制，例如「幫這次登入失敗修正補上回歸案例，沿用現有測試框架」。

實務上可以一起使用：專案指令訂共通要求，Skill 提供任務做法，這次的 Prompt 指定要處理的內容。

這些 AI 技能（Skills）與指令目錄通常有專案層級（Project-level）與全域層級（Global / User-level）兩種放置位置。放在專案根目錄可以透過 Git 與團隊共享，放在使用者家目錄（~）則可跨專案共用個人常用的工作流。

## 各工具從哪裡載入技能？

先選工具和共用範圍，再在對應目錄建立 `<skill-name>/SKILL.md`。例如，團隊用 GitHub Copilot 時，可以直接建立 `.github/skills/bdd-playwright/SKILL.md`，不用再從指令檔引用。

| 工具 | 專案技能目錄 | 個人／全域技能目錄 | 官方說明 |
| --- | --- | --- | --- |
| OpenAI Codex | `.agents/skills/` | `~/.agents/skills/` | [OpenAI Skills 文件](https://learn.chatgpt.com/docs/build-skills)列出的本機技能位置；專案內從目前目錄逐層向上掃描至儲存庫根目錄。CLI／IDE 支援 `/skills` 或 `$skill-name` 指定，也可依描述自動選用。 |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | [Skills 文件](https://code.claude.com/docs/en/skills)；單一 `.md` 檔放在 `.claude/commands/` 是仍相容的舊命令格式。 |
| GitHub Copilot | `.github/skills/`、`.claude/skills/`、`.agents/skills/` | `~/.copilot/skills/`、`~/.agents/skills/` | [Agent skills 文件](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)已列為原生支援，無須為了辨識 `.github/skills/` 再由主規則檔引用。各 IDE、CLI 與雲端的支援範圍需分別確認。 |
| Cursor | `.agents/skills/`、`.cursor/skills/` | `~/.agents/skills/`、`~/.cursor/skills/` | [Agent Skills 文件](https://cursor.com/docs/skills)；`.cursor/rules/*.mdc` 屬於 Rules，另有獨立的 Skills 目錄。 |
| Windsurf／Devin Desktop Cascade | `.devin/skills/`；仍讀取舊 `.windsurf/skills/`，也支援 `.agents/skills/` | `~/.codeium/windsurf/skills/`、`~/.config/devin/skills/`，也支援 `~/.agents/skills/` | [Cascade Skills 文件](https://docs.devin.ai/desktop/cascade/skills)；原 Windsurf 文件入口已導向 Devin Desktop，`.devin/` 為目前文件偏好的名稱。 |
| OpenClaw | 工作區 `skills/`、`.agents/skills/` | 預設狀態下的 `~/.agents/skills/`，以及預設共用目錄 `~/.openclaw/skills/` | [Skills 文件](https://docs.openclaw.ai/tools/skills)；工作區可由代理設定，並不一定等於 Git 專案根目錄；自訂 state directory 時也需依設定確認。 |

[Agent Skills 規格](https://agentskills.io/specification)定義以 `SKILL.md` 為入口的技能資料夾及其 frontmatter。結合上列各工具文件可知，**技能格式可共用，搜尋目錄仍由各工具決定**；不能把 `.agents/skills/` 或 `skills/` 視為所有框架都一定會掃描的路徑。

## 讓幾種工具共用同一份技能

這個專案把共用技能放在 `.agents/skills/`。Codex 和 Copilot 可直接讀取，Claude Code 的入口則用下方的軟連結範例。若團隊只用一種工具，採用它的原生目錄就好。

```text
my-project/
├── .agents/
│   └── skills/                      # 統一存放跨工具的模組化技能
│       ├── grill-me/
│       │   └── SKILL.md
│       ├── bdd-playwright/
│       │   ├── SKILL.md
│       │   └── template.spec.ts
│       └── code-review/
│           └── SKILL.md
├── .claude/
│   ├── CLAUDE.md                    # Claude 主記憶檔（可在內文指引讀取 .agents/skills）
│   └── skills/                      # 或透過軟連結 (symlink) 指向 ../.agents/skills/
├── .github/
│   ├── copilot-instructions.md      # Copilot 主規則檔
│   └── prompts/                     # 在聊天輸入 / 選取提示模板
│       └── review.prompt.md
└── AGENTS.md                        # 專案根目錄的通用 Agent 導覽檔
```

## 放置與管理建議

### 放在專案還是個人目錄？

放專案根目錄（Commit 進 Git）：與專案架構高度綁定的技能（例如：特定 UI 元件庫規範、E2E 測試腳本生成模板、API 錯誤處理規範）。

放家目錄 ~/（不進專案 Git）：與個人工作習慣有關的技能（例如：grill-me 蘇格拉底式拷問法、個人偏好的 Commit message 撰寫風格、卡片盒筆記整理 Prompt）。

### 建立軟連結前先檢查目的地

在支援符號連結的 macOS 或 Linux 上，從專案根目錄執行。相對目標會從 `.claude/` 往上一層解析。已有目錄或失效連結時，先檢查內容，避免把新連結放進舊目錄。

```bash
if [ -d .agents/skills ] && [ ! -e .claude/skills ] && [ ! -L .claude/skills ]; then
  mkdir -p .claude && ln -s ../.agents/skills .claude/skills
else
  echo "請確認共用目錄存在，且 .claude/skills 尚未使用"
fi
```

### 寫一份可以試用的 SKILL.md

不論放在 .agents/skills 還是 .claude/skills，建議每個技能獨立一個子資料夾並以 SKILL.md 作為入口，開頭加上 YAML Frontmatter 讓 Agent 知道何時該載入它：

```markdown
---
name: bdd-playwright
description: 當需要根據 Gherkin 規格撰寫或修改 Playwright 測試腳本時載入此技能。
---
1. 列出每個情境的前置條件、動作和預期結果。
2. 每個情境建立一個 Playwright 測試，先沿用現有的測試資料。
3. 執行新增的測試，回報指令與結果。
```

### Codex 的舊路徑與目前建議

較早的 [OpenAI 技能測試教學](https://developers.openai.com/blog/eval-skills)曾使用 `~/.codex/skills/` 作為個人技能範例位置；目前 [Build skills 文件](https://learn.chatgpt.com/docs/build-skills)的本機搜尋位置表則列出專案 `.agents/skills/` 與個人 `~/.agents/skills/`。本篇新增技能的位置建議依目前文件整理，舊路徑留作歷史對照。

既有環境是否仍讀取 `~/.codex/skills/`，要依實際版本與設定確認；這兩份文件不能直接證明它在所有版本都已失效。本文沒有要求搬移既有技能，也不把個人家目錄的技能視為雲端環境一定會取得的檔案。

### Rules、Commands 與 Prompts 的差別

- **Skills**：把可重複的任務流程、腳本與參考資料放在同一資料夾，藉由 `name`、`description` 協助代理選擇何時使用。各工具的手動觸發方式仍以產品文件為準。
- **Rules／Instructions**：提供專案或特定檔案的規則。Copilot 的 `.github/copilot-instructions.md` 是儲存庫範圍的指令檔；Cursor 的 `.cursor/rules/*.mdc` 是專案規則。它們與技能資料夾各有用途，見 [VS Code 自訂指令](https://code.visualstudio.com/docs/agent-customization/custom-instructions)及 [Cursor Rules](https://cursor.com/docs/rules)。
- **Claude Commands**：`.claude/commands/*.md` 是仍支援的舊格式；目前自訂命令已整合至 Skills，可透過 `/skill-name` 呼叫。新建技能以資料夾內的 `SKILL.md` 為主，見 [Claude Code Skills](https://code.claude.com/docs/en/skills)。
- **VS Code Prompt files**：`.github/prompts/*.prompt.md` 是手動執行的提示模板，可在聊天輸入 `/` 選取名稱。引用檔案可用 `#file:`，呼叫提示模板使用斜線命令，見 [Prompt files 文件](https://code.visualstudio.com/docs/agent-customization/prompt-files)。
- **Cascade Rules／Memories**：`.windsurf/rules/` 和 `~/.codeium/windsurf/memories/` 屬於規則與記憶機制；全域規則檔為 `~/.codeium/windsurf/memories/global_rules.md`。技能則使用上表的 Skills 目錄，見 [Memories & Rules](https://docs.devin.ai/desktop/cascade/memories)。

## 延伸閱讀

- [從清單挑選可重用的 Skill]({{< ref "/post/ai/ai-skills-list.md" >}})

## 參考資料

- [OpenAI：Build skills](https://learn.chatgpt.com/docs/build-skills)
- [OpenAI：Testing Agent Skills Systematically with Evals（較早的路徑範例）](https://developers.openai.com/blog/eval-skills)
- [Claude Code：Extend Claude with skills](https://code.claude.com/docs/en/skills)
- [GitHub Copilot：Agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [Cursor：Agent Skills](https://cursor.com/docs/skills)
- [Cursor：Rules](https://cursor.com/docs/rules)
- [Devin Desktop Cascade：Skills（原 Windsurf 文件）](https://docs.devin.ai/desktop/cascade/skills)
- [Devin Desktop Cascade：Memories & Rules](https://docs.devin.ai/desktop/cascade/memories)
- [OpenClaw：Skills](https://docs.openclaw.ai/tools/skills)
- [Agent Skills：Specification](https://agentskills.io/specification)
- [VS Code：Custom instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions)
- [VS Code：Prompt files](https://code.visualstudio.com/docs/agent-customization/prompt-files)
