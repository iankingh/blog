---
title: "Spring Profile 與 Maven Profile：執行期和建置期"
date: 2023-07-06T11:48:00Z
categories:
- "筆記"
tags:
 - "Java"
 - "Spring"
 - "Spring Boot"
toc: true
draft: false
description: "選了 Maven profile，Spring Boot 為什麼還在用另一組設定？比對建置與啟動命令，確認各自生效的環境。"
lastmod: 2026-12-22T20:00:13+08:00
---

選了 Maven profile，Spring Boot 為什麼還在用另一組設定？比對建置與啟動命令，確認各自生效的環境。

<!--more-->

適用：Spring Boot 3.5.16、JDK 25 與 Maven。

先備：先依[共用 Spring Boot 練習專案]({{< ref "/post/spring/boot/spring-boot-interview.md" >}})建立 pom.xml 與 NoteApplication，再加入本文檔案。

## 哪個階段選擇設定？

Maven profile 在建置時選依賴、plugin 或 property，Spring profile 在應用 context 建立時選設定與 bean。同名 dev 也不會自動連動；要連動必須明確寫 filter 或 plugin 引數，並注意是否把環境內容烘進 jar。

共用專案的 src/main/resources/application.properties：

```properties
notes.banner=default
```

application-dev.properties：

```properties
notes.banner=development
```

新增 BannerConfig.java：

```java
package notes;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
@Configuration
public class BannerConfig {
    @Bean
    CommandLineRunner showBanner(@Value("${notes.banner}") String banner) {
        return args -> System.out.println("notes.banner=" + banner);
    }
}
```

## 執行確認

```bash
mvn package
java -jar target/spring-note-lab-1.0.0.jar --spring.profiles.active=dev
```

以同一個 JAR 分別啟動兩次，兩次之間先按 Ctrl+C 停止服務。假設沒有其他環境變數或外部設定覆寫：

| 啟動方式 | 預期日誌 |
| --- | --- |
| 省略 `--spring.profiles.active=dev` | `notes.banner=default` |
| 加上 `--spring.profiles.active=dev` | `notes.banner=development` |

若要用 JVM 系統屬性，請把 `-Dspring.profiles.active=dev` 放在 `-jar` 前。不要在 `application-dev.properties` 內設定 `spring.profiles.active=dev`，因為 Spring 必須先知道啟用哪些環境，才會讀取對應檔案。

Maven 可在 pom profiles 定義 id 後用`mvn -Pdev help:active-profiles`確認；僅加-Pdev 不會啟用 Spring dev。部署可使用 OS SPRING_PROFILES_ACTIVE 或命令引數，但屬性優先順序需按 Boot 文件核對，同一 key 不要散落多個來源。

## 常見問題

spring.profiles.active 不放在已由 profile 啟用的專屬檔案內遞迴決定自身。profile 不是秘密管理系統，勿提交 prod 密碼。Config Data／Spring Cloud bootstrap 機制在不同 major 有變化，新專案按所用版本選 spring.config.import，不複製舊 bootstrap.yml 當通用配置。

## 延伸閱讀

- [依設定值決定是否建立 Bean]({{< ref "/post/spring/boot/spring-boot-conditionalOnProperty.md" >}})

## 參考資料

- [Spring profiles](https://docs.spring.io/spring-boot/3.5/reference/features/profiles.html)
- [外部配置](https://docs.spring.io/spring-boot/3.5/reference/features/external-config.html)
- [Maven profiles](https://maven.apache.org/guides/introduction/introduction-to-profiles.html)
- [Spring Profiles | Baeldung](https://www.baeldung.com/spring-profiles)
- [Spring profiles or Maven profiles? (frankel.ch)](https://blog.frankel.ch/spring-profiles-or-maven-profiles/)
- [深入淺出 Spring Boot 多重設定檔管理 (Spring Profiles) | The Will Will Web (miniasp.com)](https://blog.miniasp.com/post/2022/09/21/Mastering-Spring-Boot-Profiles)
- [菜鳥工程師 肉豬: Spring Boot 依環境設定不同的properties檔 Use different application.properties (matthung0807.blogspot.com)](https://matthung0807.blogspot.com/2020/04/spring-boot-different-environment.html)
- [54. Properties & configuration (spring.io)](https://docs.spring.io/spring-boot/docs/1.0.1.RELEASE/reference/html/howto-properties-and-configuration.html)
