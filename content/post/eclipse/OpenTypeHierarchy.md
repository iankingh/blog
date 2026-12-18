---
title: "Eclipse 型別階層：檢視繼承與實作"
date: 2020-05-15T16:36:13+08:00
categories:
 - "筆記"
tags:
 - "eclipse"
toc: true
draft: false
description: "用 Eclipse 的型別階層找出介面實作和父子類別，切換檢視並排查子類別沒有出現的原因。"
lastmod: 2026-12-18T23:49:52+08:00
---

用 Eclipse 的型別階層找出介面實作和父子類別，切換檢視並排查子類別沒有出現的原因。

<!--more-->

適用：Eclipse IDE 的 Java Development Tools；快捷鍵依 OS 與自訂 keymap 而異。

## 檢視操作

在 Java 編輯器選取 class 或 interface 名稱，右鍵選 Open Type Hierarchy，預設 F4；也可由 Navigate 選單進入。Hierarchy 視窗可切換完整、父型別或子型別階層，點選階層中的項目即可開啟對應的原始碼。方法選取可搭配階層檢視檢查覆寫，但查「誰呼叫此方法」要用 Call Hierarchy，不是 Type Hierarchy。

![Eclipse Type Hierarchy 的型別階層視窗](/images/posts/eclipse/OpenTypeHierarchy.png)

## 練習與確認

建立一個 Skill 介面、Heal 與 Fire 兩個實作，選 Skill 開啟階層，應看到兩個子型別。可使用[Java物件導向範例]({{< ref "/post/java/java_tutorial_4.md" >}})的巢狀類別練習。檢視父型別時應顯示選取類別的繼承鏈，而非目前所有開啟檔案。

若找不到預期型別，確認專案已匯入、Build Path 包含來源與依賴、filter／working set 沒有排除該專案，並檢查 Problems。依賴只有 class 沒有 source 時，階層仍可能有資料但不能讀到原始碼，需加入對應 source attachment。

不同版本的 toolbar 圖示可能不同，操作以名稱辨識；macOS 功能鍵可能需 Fn。此工具依索引與編譯資訊分析，不保證列出執行期反射或動態載入的所有實作。

## 參考資料

- [Eclipse：開啟與切換型別階層檢視](https://help.eclipse.org/latest/topic/org.eclipse.jdt.doc.user/gettingStarted/qs-6.htm)
- [Eclipse Type Hierarchy（舊頁面已失效）](https://help.eclipse.org/latest/topic/org.eclipse.jdt.doc.user/reference/views/type_hierarchy/ref-type-hierarchy.htm)
