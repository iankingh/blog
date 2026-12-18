---
title: "ConditionalOnProperty：條件式 Bean 與測試"
date: 2021-02-03T11:41:55+08:00
draft: false
categories:
 - "筆記"
tags:
 - "java"
 - "Spring"
 - "Spring boot"
toc: true
description: "Spring Boot 如何根據設定值決定是否建立 Bean？用三個測試比較屬性為 true、false 和未設定時的結果。"
lastmod: 2026-12-18T20:39:48+08:00
---

Spring Boot 如何根據設定值決定是否建立 Bean？用三個測試比較屬性為 true、false 和未設定時的結果。

<!--more-->

適用：Spring Boot 3.5.16、JDK 25 與 Maven。

先備：先依[共用 Spring Boot 練習專案]({{< ref "/post/spring-boot/spring-boot-interview.md" >}})建立 pom.xml 與 NoteApplication，再加入本文檔案。

## 最小配置

新增 src/main/java/notes/DemoConfig.java：

```java
package notes;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
@Configuration
public class DemoConfig {
    @Bean
    @ConditionalOnProperty(prefix = "notes", name = "demo", havingValue = "true", matchIfMissing = false)
    public String demoMessage() { return "demo enabled"; }
}
```

application.properties 設`notes.demo=true`時 bean 存在；false 或缺值時不存在，並非自動報錯。只有另一個 bean 強制依賴它且沒有替代才可能導致啟動失敗。

## 可執行測試

src/test/java/notes/DemoConfigTest.java：

```java
package notes;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import static org.assertj.core.api.Assertions.assertThat;
class DemoConfigTest {
    private final ApplicationContextRunner runner = new ApplicationContextRunner().withUserConfiguration(DemoConfig.class);
    @Test void enabled() {
        runner.withPropertyValues("notes.demo=true").run(context -> assertThat(context).hasBean("demoMessage"));
    }
    @Test void disabled() {
        runner.withPropertyValues("notes.demo=false").run(context -> assertThat(context).doesNotHaveBean("demoMessage"));
    }
    @Test void missing() {
        runner.run(context -> assertThat(context).doesNotHaveBean("demoMessage"));
    }
}
```

`mvn test -Dtest=DemoConfigTest`應三個測試通過。

## 條件語意

沒指定 havingValue 時，預設屬性存在且值不是 false 才符合，不等於只能接受 true。多個 name 需全部符合，prefix 以點連線屬性名稱。集合屬性的索引不適合直接靠此條件推斷。舊範本的 relaxedNames 不是此練習版本可用屬性，已移除。

條件在建立 context 時判定，不是每次修改 env 就動態切換 bean。用它控制示範資料或可選整合，避免把認證／授權的必要元件以易誤設旗標關掉。

## 延伸閱讀

- [用 Repository 查詢與分頁]({{< ref "/post/spring/spring-data-Jpa-Notes.md" >}})

## 參考資料

- [ConditionalOnProperty API](https://docs.spring.io/spring-boot/3.5/api/java/org/springframework/boot/autoconfigure/condition/ConditionalOnProperty.html)
- [Context runner](https://docs.spring.io/spring-boot/3.5/reference/features/developing-auto-configuration.html#features.developing-auto-configuration.testing)
- [@ConditionalOnProperty的作用和用法_sqlgao22的部落格-CSDN部落格](https://blog.csdn.net/sqlgao22/article/details/96476754)
- [Reflectoring：Spring Boot 條件式組態](https://reflectoring.io/spring-boot-conditionals/)
- [CSDN 的 ConditionalOnProperty 筆記（舊連結回傳 404）](https://blog.csdn.net/u010002184/article/details/79353696)
- [Stack Overflow：用 SpEL 檢查多個屬性](https://stackoverflow.com/questions/40477251/spring-boot-spel-conditionalonexpression-check-multiple-properties/40497419#40497419)
- [Stack Overflow：ConditionalOnExpression 的 OR 條件](https://stackoverflow.com/questions/45736846/spring-conditionalonexpression-with-or-statement)
