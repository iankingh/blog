---
title: "Java 入門 00：JDK 安裝與環境確認"
date: 2020-05-19T06:22:46+08:00
draft: false
categories:
  - "筆記"
  - "技術"
tags:
- "Java"
- "JDK"
toc: true
description: "以 JDK 25 整理 Windows 安裝、版本確認與 PATH 排錯，完成第一個編譯練習。"
lastmod: 2026-12-22T20:00:13+08:00
---

以 JDK 25 整理 Windows 安裝、版本確認與 PATH 排錯，完成第一個編譯練習。

<!--more-->

適用：第一次在 Windows 安裝 JDK 的讀者。從下載 JDK 25 開始，完成後可在終端機編譯並執行 Java 程式。

## 安裝與環境變數

舊教材常以 `jdk1.8.0_111` 為例。本系列統一安裝 JDK 25；若維護既有 Java 8 系統，另依該系統的相容版本處理。JDK 包含 javac，僅安裝 JRE 不能編譯本系列程式。

Windows 安裝後以實際目錄設定 JAVA_HOME，例如 `C:\Program Files\Java\jdk-25`，不要在值末尾加 `bin` 或引號；將 `%JAVA_HOME%\bin` 加入 Path，重新開終端。

```powershell
java -version
javac -version
where.exe java
where.exe javac
$env:JAVA_HOME
```

`java` 與 `javac` 的主版本都應是 25，修補版號可不同於教材。若 `where.exe` 列出多個位置，先看排在最前面的路徑。

例如 `JAVA_HOME` 指向 JDK 25，但 `java -version` 仍顯示 17，先用 PowerShell 執行 `& "$env:JAVA_HOME\bin\java.exe" -version`。若這次顯示 25，就檢查 Path 中排在 `%JAVA_HOME%\bin` 之前的項目。

macOS 使用 `/usr/libexec/java_home -V` 檢視已安裝 JDK；Linux 用 `command -v java` 與供應商的安裝流程確認。不同版本並存時，IDE、Maven／Gradle 與終端的 JDK 都要一致，不能只看一次 java -version。

## 第一個環境檢查

```java
public class EnvironmentDemo {
    public static void main(String[] args) {
        System.out.println("JDK can compile and run");
    }
}
```

儲存為 EnvironmentDemo.java，執行 `javac -encoding UTF-8 EnvironmentDemo.java` 再 `java EnvironmentDemo`。以 `javap -verbose EnvironmentDemo` 查看 `major version: 69`，可確認產物對應 Java 25。

```text
JDK can compile and run
```

若 javac 找不到，先修正 JDK／PATH，不要下載來源不明的 class 或把所有目錄加入 Path。下一篇說明完整的編譯與 classpath。

## 系列導覽

00 環境 · [01 第一支程式]({{< ref "/post/java/java_tutorial_1.md" >}}) · [02 型別]({{< ref "/post/java/java_tutorial_2.md" >}}) · [03 變數]({{< ref "/post/java/java_tutorial_3.md" >}}) · [04 物件導向]({{< ref "/post/java/java_tutorial_4.md" >}}) · [多型範例]({{< ref "/post/java/polymorphism.md" >}})

## 參考資料

- [JDK 25 安裝指南](https://docs.oracle.com/en/java/javase/25/install/overview-jdk-installation.html)
- [JDK 25 javac](https://docs.oracle.com/en/java/javase/25/docs/specs/man/javac.html)
- [JDK 安裝指南（Java 21 歷史參考）](https://docs.oracle.com/en/java/javase/21/install/overview-jdk-installation.html)
- [javac（Java 21 歷史參考）](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
