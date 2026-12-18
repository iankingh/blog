---
title: "Eclipse UTF-8：工作區、專案與建置一致性"
date: 2021-04-12T09:08:22+08:00
categories:
 - "筆記"
tags:
 - "eclipse"
toc: true
draft: false
description: "同一份程式在 Eclipse 和命令列顯示不同？從工作區、專案到 Maven 和 Gradle 核對 UTF-8 與換行設定。"
lastmod: 2026-12-18T20:39:48+08:00
---

同一份程式在 Eclipse 和命令列顯示不同？從工作區、專案到 Maven 和 Gradle 核對 UTF-8 與換行設定。

<!--more-->

適用：Eclipse Java 專案；原截圖為 Windows 偏好設定，macOS 可從應用程式 Settings／Preferences 開啟。

## 工作區與專案

在 Preferences → General → Workspace，Text file encoding 選 Other:UTF-8，New text file line delimiter 可選 Unix。套用後檢查 Project → Properties → Resource，確認專案採繼承或明確 UTF-8；個別檔案也可能有自己的編碼覆寫。

![Eclipse 工作區 UTF-8 與換行設定](/images/posts/eclipse/eclipseSettingUtf-8.png)

## 建置工具

Maven pom.xml 在 properties 內設定：

```xml
<properties>
  <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  <project.reporting.outputEncoding>UTF-8</project.reporting.outputEncoding>
</properties>
```

Gradle 見[編碼排錯]({{< ref "/post/developer-tools/build-tools/gradle-error.md" >}})，只改 IDE 不能保證 CI 用同樣編碼。可加入.editorconfig：

```ini
root = true
[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
```

## 確認與限制

新增含「繁體中文」的來源註解，儲存、關閉再開，確認沒有亂碼，並用專案正式建置命令編譯。比較 git diff，避免換行變更讓整個檔案被改寫。

設定 UTF-8 不會修復已被錯誤解碼並儲存的檔案。舊 Big5 檔先備份，以正確原編碼開啟再轉存 UTF-8；單純指定新編碼可能只把損壞內容再次儲存。Console 顯示編碼、HTTP response 編碼與資料庫編碼是不同層，不應把所有亂碼都歸因 IDE。

## 參考資料

- [Eclipse：工作區與資源的文字編碼](https://help.eclipse.org/latest/topic/org.eclipse.platform.doc.isv/guide/wrkAdv_encoding.htm)
- [Eclipse Resource Properties（舊頁面已失效）](https://help.eclipse.org/latest/topic/org.eclipse.platform.doc.user/reference/ref-40.htm)
- [Maven Model](https://maven.apache.org/pom.html#properties)
- [EditorConfig](https://editorconfig.org/)
