---
title: "Spring Cloud Eureka：服務註冊與健康確認"
date: 2021-03-04T09:48:06+08:00
draft: false
categories:
 - "筆記"
tags:
 - "java"
 - "Spring"
 - "Spring Cloud"
toc: true
description: "在本機設定 Eureka Server 和 Client，檢查服務註冊與健康狀態，釐清服務發現和負載平衡的分工。"
lastmod: 2026-12-18T20:39:48+08:00
---

在本機設定 Eureka Server 和 Client，檢查服務註冊與健康狀態，釐清服務發現和負載平衡的分工。

<!--more-->

適用：Spring Cloud Netflix 的歷史 Eureka 架構；本文舊配置僅文件查核，未架設外部註冊叢集。

## 版本組合

原筆記是 Spring Cloud Netflix 的歷史情境。可重現舊組合為 Boot2.7.18、Cloud2021.0.9（已屬歷史維護線）；新系統按官方 release train 對應 Boot 的 major 選 BOM，不任意拼湊。以下配置概念以舊組合示意，執行前需建立兩個獨立 Boot 專案，Java 與版本遵照該組合。

pom 加入 Cloud BOM 至 dependencyManagement、版本固定 2021.0.9，server 依賴 spring-cloud-starter-netflix-eureka-server。啟動類：

```java
package notes.registry;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;
@SpringBootApplication
@EnableEurekaServer
public class RegistryApplication {
    public static void main(String[] args) { SpringApplication.run(RegistryApplication.class, args); }
}
```

server 的 application.yml：

```yaml
server:
  port: 8761
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
```

## Client

另一個 Boot 專案加入 spring-cloud-starter-netflix-eureka-client 與相同 BOM，設定：

```yaml
spring:
  application:
    name: note-service
server:
  port: 8083
eureka:
  client:
    service-url:
      defaultZone: http://127.0.0.1:8761/eureka/
```

先啟動 server 再 client，瀏覽 8761，應在 Apps 看到 NOTE-SERVICE 與 UP。defaultZone 是 Map 的特定 key，注意大小寫。多 server 地址逗號分隔，但不等於已完成 HA 拓撲。

## 排錯與限制

client 註冊有心跳與快取延遲，關掉 instance 後不一定立刻消失；先看 client 日誌、server 連線與 instance 地址。Docker 內 127.0.0.1 是自己，需改服務名稱。註冊中心不會自動代理 HTTP，也不能提供業務授權；負載均衡 client 需另配。

生產註冊中心限制網路並認證，保護 dashboard。Kubernetes 等環境也有其他發現方式，選 Eureka 需考慮現有生態，而非所有微服務都必須部署。相容版本、實機啟動與故障測試範圍應獨立記錄。

## JDK 25 與既有版本的相容性

要重現本系列的 JDK 25 練習環境，可搭配 Spring Boot 3.5.16、`java.version=25` 與 Spring Cloud 2025.0.x 的 BOM。2025.0 對應 Boot 3.5，已列在官方開源支援範圍之外。新服務請先從[支援版本表](https://github.com/spring-cloud/spring-cloud-release/wiki/Supported-Versions)選擇仍受維護的組合。舊版範例沒有在 JDK 25 上執行。

Eureka server／client 分別使用 `spring-cloud-starter-netflix-eureka-server` 與 `spring-cloud-starter-netflix-eureka-client`；套用 BOM 後確認實際依賴，不能直接沿用 Cloud 2021.0.9。本文尚未以新版組合啟動雙服務或叢集，前面的預期註冊結果是操作確認方法。

## 延伸閱讀

- [比較服務註冊與閘道路由的責任]({{< ref "/post/spring-cloud/spring-cloud-Gateway.md" >}})

## 參考資料

- [Eureka官方文件](https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html)
- [Release train](https://spring.io/projects/spring-cloud#overview)
- [純潔的微笑：Spring Cloud 服務註冊與探索（舊連結回傳 404）](http://www.ityouknow.com/springcloud/2017/05/10/springcloud-eureka.html)
