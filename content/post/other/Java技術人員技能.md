---
title: "Java 工程師學習地圖：基礎、交付與架構能力"
date: 2021-03-15T09:33:44+08:00
categories:
 - "筆記"
tags:
 - "java"
 - "skill"
toc: true
draft: false
description: "從 Java 基礎到 Spring、容器與系統架構，按主題選擇練習，再用測試和交付成果檢查學習進度。"
lastmod: 2026-12-18T20:39:48+08:00
---

從 Java 基礎到 Spring、容器與系統架構，按主題選擇練習，再用測試和交付成果檢查學習進度。

<!--more-->

適用：Java 後端／全端的學習規劃，不是職缺一律必備的產品清單。

## 能力與完成證據

| 主題 | 學習重點 | 可交付成果 |
| --- | --- | --- |
| Java 基礎 | 型別、集合、例外、資源與併發 | 可執行程式及邊界測試 |
| Spring Boot | DI、設定、HTTP、驗證 | 有錯誤格式與測試的 API |
| SQL／JPA | 索引、交易、查詢、分頁 | schema、migration 及查詢分析 |
| 測試 | JUnit、mock、integration | 可在 CI 重現且能抓真錯的測試 |
| Git／CI | 小提交、review、build | 可重現 pipeline 與發布記錄 |
| 容器／Linux | 映像、volume、日誌、權限 | 可恢復的本機部署 |

先完成[Java系列]({{< ref "/post/java/java_tutorial_0.md" >}})與 Spring 最小 API，再加入 Redis／Kafka／RabbitMQ；引入新元件要說明目的，不只記名字。

## 進階能力

Spring Cloud、Kubernetes、OpenShift 與 Tanzu 是不同維運層級與產品選擇，不需要同時精通才算 Java 工程師。學習故障診斷、timeouts、重試的冪等性、觀測與資料一致性，再選工具。Netty／Reactor 要理解 event loop 與阻塞邊界。

DDD 適合複雜業務模型，先畫業務流程、命名聚合與交易邊界，不以套層目錄代替領域理解。前端 Angular 或 Vue 可按團隊選，沒有強制 Java 一定配 Angular。

## 版本與回顧

原名單的 CentOS Linux 已經結束維護，應選擇受支援平臺；javax→jakarta 等變化按框架 major 核對。每月用同一小專案檢查是否能從空環境建置、測試、診斷和還原，記錄實際結果；這比列出更多 logo 能看出缺口。

## 延伸閱讀

- [從 Java 練習走向 Spring Boot]({{< ref "/post/spring-boot/spring-boot-interview.md" >}})
- [加入第一個單元測試]({{< ref "/post/eclipse/eclipseUseJUnit.md" >}})

## 參考資料

- [Java learning](https://dev.java/learn/)
- [Spring guides](https://spring.io/guides)
- [JUnit](https://docs.junit.org/current/user-guide/)
- [Reactor](https://projectreactor.io/docs/core/release/reference/)
