---
title: "Eclipse 與 JUnit 5：建立並執行測試"
date: 2020-09-29T22:13:19+08:00
categories:
 - "筆記"
tags:
 - "eclipse"
toc: true
draft: false
description: "在 Eclipse 和 Maven 執行同一個 JUnit 5 測試，核對相依套件與執行結果，排查 IDE 找不到測試的原因。"
lastmod: 2026-12-18T20:39:48+08:00
---

在 Eclipse 和 Maven 執行同一個 JUnit 5 測試，核對相依套件與執行結果，排查 IDE 找不到測試的原因。

<!--more-->

適用：JUnit Jupiter 5.10.3、Java 8 以上與支援 JUnit5 的 Eclipse。這是原 JUnit5 情境，非宣稱最新 major。

## 建立測試

已有 Maven Java 專案在 pom.xml 加入測試依賴與 plugin：

```xml
<dependencies>
  <dependency>
    <groupId>org.junit.jupiter</groupId><artifactId>junit-jupiter</artifactId>
    <version>5.10.3</version><scope>test</scope>
  </dependency>
</dependencies>
<build><plugins><plugin>
  <groupId>org.apache.maven.plugins</groupId><artifactId>maven-surefire-plugin</artifactId><version>3.2.5</version>
</plugin></plugins></build>
```

只整合既有相應節點，不在 pom 放兩組 dependencies/build。新增 `src/test/java/MathTest.java`：

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
class MathTest {
    @Test
    void addsTwoIntegers() { assertEquals(4, 2 + 2); }
}
```

更新 Maven Project 後右鍵測試 → Run As → JUnit Test，預期 1 tests、0 failures。`mvn test`也應成功。把預期 4 改成 5 應得到失敗，還原後再成功，確認測試確實有執行。

## 非 Maven 專案

原操作是 Build Path → Add Library → JUnit → JUnit5。這適合 IDE 練習，但 CI 仍需有明確依賴；不要同時手動加一組與 Maven 帶入另一組。Run Configurations 的 Test runner 選 JUnit5，確認使用的 JRE。

## 常見問題

「No tests found」檢查 import 是否 Jupiter、檔案是否在 test source、名稱是否符合建置工具掃描規則；JUnit4 的 org.junit.Test 不是同一 API。JUnit assertions 不依賴 JVM 的-ea，和 Java assert 不同。版本升級先核對 Java 最低版本與 extension 相容性，保留 lock／pom 記錄。

## 延伸閱讀

- [確認 Eclipse 和命令列使用的 JDK]({{< ref "/post/java/java_tutorial_0.md" >}})

## 參考資料

- [JUnit 5.10.3 指南](https://junit.org/junit5/docs/5.10.3/user-guide/)
- [Surefire JUnit](https://maven.apache.org/surefire/maven-surefire-plugin/examples/junit-platform.html)
- [Embracing JUnit 5 with Eclipse | The Eclipse Foundation](https://www.eclipse.org/community/eclipse_newsletter/2017/october/article5.php)
