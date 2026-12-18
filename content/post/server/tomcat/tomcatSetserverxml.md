---
title: "Tomcat server.xml：上傳限制與應用部署"
date: 2021-04-06T09:29:21+08:00
draft: false
categories:
 - "筆記"
tags:
 - "AP Server"
 - "Tomcat"
toc: true
description: "Tomcat 上傳失敗時該查哪一層？釐清 Connector、maxPostSize 和 multipart 的作用範圍，並檢查應用程式部署路徑。"
lastmod: 2026-12-18T23:49:52+08:00
---

Tomcat 上傳失敗時該查哪一層？釐清 Connector、maxPostSize 和 multipart 的作用範圍，並檢查應用程式部署路徑。

<!--more-->

適用：Tomcat 9 與 Spring Boot 2 的歷史部署情境。使用其他主版本時，請依該版本的文件調整設定。

## Connector 不是所有上傳的總開關

在 CATALINA_BASE/conf/server.xml 的既有 Connector 核對：

```xml
<Connector port="8080" protocol="HTTP/1.1" connectionTimeout="20000" maxPostSize="209715200" redirectPort="8443"/>
```

maxPostSize 限制 Tomcat 將請求體解析成引數的某些情況，不是所有 HTTP body 的全域上限。multipart 上傳還受 Servlet multipart config、Spring `spring.servlet.multipart.max-file-size` 與 `max-request-size`、代理限制影響。不要盲目設-1 取消全部限制。

## 應用路徑

優先以 WAR 命名或獨立 context 描述檔管理。例如 conf/Catalina/localhost/restApi.xml：

```xml
<Context docBase="/srv/apps/restApi.war" reloadable="false"/>
```

檔名決定 /restApi context path；不需在 Host 內重複嵌入同一 Context。docBase 使用部署主機的真實路徑，避免放同一 appBase 內造成重複部署。reloadable 不宜在生產無條件開啟。

## 修改與確認

先備份既有配置、核對 xml 格式、在測試環境重新啟動，查 Catalina 日誌。用小檔、超過單檔限制與超過總請求限制的樣本分開測；HTTP413 可能來自代理而不是 Tomcat，需檢查每層日誌。redirectPort 只指定需 TLS 時的轉向目的 port，不會自動啟用 HTTPS connector。

配置尺寸還需配合臨時目錄、磁碟空間、時間限制與應用驗證。成功上傳一個小檔不能證明 200MB 檔案能處理，更不能證明服務承受得住併發上傳。

## 延伸閱讀

- [限制 Tomcat Manager 的存取權]({{< ref "/post/server/tomcat/tomcatSettingUser.md" >}})

## 參考資料

- [HTTP Connector](https://tomcat.apache.org/tomcat-9.0-doc/config/http.html)
- [Context](https://tomcat.apache.org/tomcat-9.0-doc/config/context.html)
- [Spring multipart](https://docs.spring.io/spring-boot/docs/2.7.18/reference/html/application-properties.html#application-properties.web.spring.servlet.multipart.max-file-size)
