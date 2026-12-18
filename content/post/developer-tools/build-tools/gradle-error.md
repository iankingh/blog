---
title: "Gradle 編碼排錯：JavaCompile 與 Javadoc"
date: 2021-07-01T10:08:21+08:00
categories:
 - "筆記"
tags:
 - "gradle"
toc: true
draft: false
description: "Gradle 產生 Javadoc 失敗時，如何分辨來源檔編碼和註解語法問題？用 build.gradle 對照兩種錯誤。"
lastmod: 2026-12-18T20:39:48+08:00
---

Gradle 產生 Javadoc 失敗時，如何分辨來源檔編碼和註解語法問題？用 build.gradle 對照兩種錯誤。

<!--more-->

適用：Gradle 8 系 Java plugin 的 Groovy DSL 示例。既有專案先確認 wrapper 版本與對應 JDK 需求。

## 症狀與診斷

`unmappable character for encoding x-windows-950` 表示編譯器以該編碼解讀來源遇到不可對映字元。先確認來源真的以 UTF-8 儲存，再指定編譯編碼；不能把原 Big5 來源只標成 UTF-8。

build.gradle 可採：

```groovy
plugins { id 'java' }

tasks.withType(JavaCompile).configureEach {
    options.encoding = 'UTF-8'
}
tasks.withType(Javadoc).configureEach {
    options.encoding = 'UTF-8'
    options.charSet = 'UTF-8'
    options.docEncoding = 'UTF-8'
}
```

Windows 用 gradlew.bat，其他平臺用./gradlew：

```bash
./gradlew --version
./gradlew clean compileJava compileTestJava javadoc --stacktrace
```

應先確認 compileJava 成功，再確認 javadoc 成功，輸出位於 build/docs/javadoc。withType 會包含對應型別的 tasks，不必只列兩個任務名稱。

## Javadoc 失敗不只編碼

先閱讀第一個錯誤的檔名與行號；無效 HTML、缺少引數檔案或 JDK doclint 更嚴格也會失敗。修正註解的標籤與特殊字元，不先關掉整個 Javadoc 或忽略所有失敗。若依賴類別找不到，檢查 source set 與 classpath。

`options.encoding`是輸入來源，charSet/docEncoding 影響輸出的 HTML 編碼。Kotlin DSL 寫法不同，不能把 Groovy 片段直接貼入 build.gradle.kts。正式建置應使用 repository 的 wrapper 而非全域未知版本 Gradle，並維持 IDE 和 CI 的 JDK 一致。

## 延伸閱讀

- [核對 Eclipse 與建置工具的編碼]({{< ref "/post/eclipse/eclipseSettingUtf-8.md" >}})

## 參考資料

- [Gradle：Javadoc 的來源編碼](https://docs.gradle.org/current/javadoc/org/gradle/external/javadoc/CoreJavadocOptions.html)
- [Gradle：Java 編譯器的來源編碼](https://docs.gradle.org/current/dsl/org.gradle.api.tasks.compile.CompileOptions.html)
- [Gradle Java plugin](https://docs.gradle.org/current/userguide/java_plugin.html)
- [Javadoc task](https://docs.gradle.org/current/dsl/org.gradle.api.tasks.javadoc.Javadoc.html)
