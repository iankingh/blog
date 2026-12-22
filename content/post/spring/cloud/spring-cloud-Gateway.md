---
title: "Spring Cloud Gateway：路由、過濾與 Actuator 邊界"
date: 2021-04-12T14:08:40+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Java"
 - "Spring"
 - "Spring Cloud"
toc: true
description: "用本機後端確認 Spring Cloud Gateway 收到的路徑如何改寫，再透過 Actuator 檢查路由與端點的存取範圍。"
lastmod: 2026-12-22T20:05:28+08:00
---

用本機後端確認 Spring Cloud Gateway 收到的路徑如何改寫，再透過 Actuator 檢查路由與端點的存取範圍。

<!--more-->

適用：原 Boot2 的 WebFlux Gateway 歷史配置；新版替代線另列。外部服務以本地 HTTP 文字檔模擬，Gateway 本身未於本次實機啟動。

## 選定架構與版本

原筆記以 Boot2／Spring5／Reactor WebFlux Gateway 為主，使用 Cloud2021.0.x 搭 Boot2.7.x 的舊語法。新版 Gateway 有 WebFlux 和 Server MVC 不同產品線與 starter／property 字首；按使用版本文件選，不把 spring-boot-starter-web 混入 WebFlux gateway。

已有相容 Boot／Cloud BOM 的 gateway 專案加入 spring-cloud-starter-gateway 與 actuator。舊 application.yml 示意：

```yaml
server:
  port: 8084
spring:
  cloud:
    gateway:
      routes:
        - id: note-backend
          uri: http://127.0.0.1:8085
          predicates:
            - Path=/notes/**
          filters:
            - StripPrefix=1
management:
  endpoints:
    web:
      exposure:
        include: health
```

新版 WebFlux 路由可能使用`spring.cloud.gateway.server.webflux.routes`，以對應版本配置索引為準。lb://服務名需 discovery 與 load-balancer 配置，本例固定 URI 不依賴 Eureka。

## 本地確認

在空的練習目錄建立 `hello.txt`，內容為 `campfire`。執行 `python3 -m http.server 8085 --bind 127.0.0.1` 啟動模擬後端，再啟動 Gateway。另開終端機依序檢查。

| 指令 | 預期結果 |
| --- | --- |
| `curl -i http://127.0.0.1:8085/hello.txt` | 直接請求後端，回傳 200 和 campfire。 |
| `curl -i http://127.0.0.1:8084/notes/hello.txt` | Gateway 移除第一段 notes，後端日誌顯示 `GET /hello.txt`。 |
| `curl -i http://127.0.0.1:8084/hello.txt` | 不符合這條路由。若沒有其他路由或攔截器，應回 404。 |

若第一個請求已經失敗，先確認檔名和啟動伺服器的目錄。若只有第二個失敗，再比較 Gateway 與後端的請求路徑。

測後端停止時的錯誤、錯誤 path 與超時，再看 gateway 日誌；不是所有 5xx 都來自後端。Reactor 鏈內不要做 blocking IO，需按模型選擇適當整合方式。

## Actuator

上面的設定只開放 `health`。即使 `/actuator/health` 回傳 UP，也不能據此判斷路由正確或讀取 `/actuator/gateway/routes`。若確需診斷，優先版本支援的 read-only access、限定管理監聽與授權，再讀 routes。不要把建立／刪除 route 介面當公開除錯功能，不能只靠 CORS 保護。

確認 predicate、filter 順序和傳往後端的 path，客戶端看到 200 不代表認證、請求限制和錯誤處理完整。本篇依文件核對設定，未在完整的 Gateway 叢集上實測。

## JDK 25 與既有版本的相容性

要重現本系列的 JDK 25 練習環境，可搭配 Spring Boot 3.5.16、`java.version=25` 與 Spring Cloud 2025.0.x 的 BOM。2025.0 對應 Boot 3.5，已列在官方開源支援範圍之外。新服務請先從[支援版本表](https://github.com/spring-cloud/spring-cloud-release/wiki/Supported-Versions)選擇仍受維護的組合。舊版範例沒有在 JDK 25 上執行。

新版 WebFlux 專案使用 `spring-cloud-starter-gateway-server-webflux`，路由配置改用 `spring.cloud.gateway.server.webflux.routes`，並沿用前面的本地 HTTP 後端作為測試資料。本文尚未以新版組合建置或啟動 Gateway；既有 YAML 是舊版本示意，不能直接宣稱 JDK 25 實測通過。

## 延伸閱讀

- [檢查服務註冊與健康狀態]({{< ref "/post/spring/cloud/spring-cloud-Eureka.md" >}})

## 參考資料

- [Gateway 4.3 WebFlux 設定](https://docs.spring.io/spring-cloud-gateway/reference/4.3/spring-cloud-gateway-server-webflux/configuration.html)
- [Gateway 4.3 路由配置索引](https://docs.spring.io/spring-cloud-gateway/reference/4.3/appendix.html)
- [Gateway 4.3 WebFlux starter](https://docs.spring.io/spring-cloud-gateway/reference/4.3/spring-cloud-gateway-server-webflux/starter.html)
- [Gateway官方](https://docs.spring.io/spring-cloud-gateway/reference/)
- [Actuator access](https://docs.spring.io/spring-cloud-gateway/reference/spring-cloud-gateway-server-webflux/actuator-api.html)
- [Spring Cloud相容](https://spring.io/projects/spring-cloud#overview)
- [GatewayFilter factories](https://cloud.spring.io/spring-cloud-gateway/multi/multi__actuator_api.html)
- [Spring Cloud Gateway](https://docs.spring.io/spring-cloud-gateway/docs/current/reference/html/)
- [SpringCloud gateway （史上最全） - 瘋狂創客圈 - 部落格園](https://www.cnblogs.com/crazymakercircle/p/11704077.html)
- [Spring Cloud Gateway 開發指南（五） Actuator API | OnePiece（舊連結回傳 404）](https://cdrcool.github.io/2020/02/27/Spring%20Cloud%20Gateway%E5%BC%80%E5%8F%91%E6%8C%87%E5%8D%97(%E4%BA%94)
