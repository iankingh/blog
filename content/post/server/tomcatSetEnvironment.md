---
title: "Tomcat 設定：JNDI、環境變數與 JVM 引數"
date: 2021-04-05T16:33:28+08:00
draft: false
categories:
 - "筆記"
tags:
 - "AP Server"
 - "tomcat"
toc: true
description: "Tomcat 的 JNDI 設定、作業系統環境變數和 JVM 引數各在哪裡讀取？對照 context.xml 與 Spring profile 的用途。"
lastmod: 2026-12-18T20:39:48+08:00
---

Tomcat 的 JNDI 設定、作業系統環境變數和 JVM 引數各在哪裡讀取？對照 context.xml 與 Spring profile 的用途。

<!--more-->

適用：Tomcat 9 的 javax 應用；Tomcat 10+ 改為 jakarta，遷移需核對應用與依賴。

## JNDI 不是 OS 環境變數

應用專用設定可放 `CATALINA_BASE/conf/Catalina/localhost/myapp.xml`：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Context>
  <Environment name="ENV" value="uat" type="java.lang.String" override="false"/>
</Context>
```

應用以 `new InitialContext().lookup("java:comp/env/ENV")` 讀取，應為 uat；不能預期 `System.getenv("ENV")` 自動讀到此值。全域 conf/context.xml 會影響多應用，應先判定設定範圍。

## JVM 與 Spring profile

Unix shell 啟動用 `CATALINA_BASE/bin/setenv.sh`：

```bash
CATALINA_OPTS="-Xms256m -Xmx512m -Dspring.profiles.active=uat"
export CATALINA_OPTS
```

該檔案由 Tomcat 啟動指令碼讀取，不直接手動執行替代 catalina。Windows 指令碼以 setenv.bat 設定；Windows service 使用服務包裝器的 Java 選項，可能不會讀取指令碼。JAVA_OPTS/CATALINA_OPTS 也不是 Java 語言內建環境變數。

Spring Boot 某些設定來源可讀取 JNDI，但依部署模式與版本而定；standalone jar 不在 TomcatJNDI 容器內。profile 優先順序見[Spring profile]({{< ref "/post/spring-boot/spring-boot-active-profile.md" >}})。

## 確認

重新啟動後通過應用輸出非敏感的 ENV 值或受控診斷確認，檢查真正的啟動命令／服務設定。不要在日誌列出所有環境秘密；JNDI 名稱與大小寫一致。無法 lookup 時先核對應用 context 檔名、目錄與 java:comp/env 字首，再看啟動日誌。

## 參考資料

- [Tomcat JNDI](https://tomcat.apache.org/tomcat-9.0-doc/jndi-resources-howto.html)
- [Tomcat RUNNING](https://github.com/apache/tomcat/blob/9.0.x/RUNNING.txt)
- [迁移指南](https://tomcat.apache.org/migration-10.html)
