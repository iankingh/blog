---
title: "Kafka Eagle／EFAK：歷史監控配置與 Kafka 版本界線"
date: 2023-08-29T10:50:12Z
categories:
- "筆記"
tags:
- "Kafka"
- "EFAK"
toc: true
draft: false
description: "維護 Kafka Eagle／EFAK 時，從 ZooKeeper 或 KRaft 模式確認版本相容性，再檢查 broker 位址、JMX 與認證設定。"
lastmod: 2026-12-18T20:39:48+08:00
---

維護 Kafka Eagle／EFAK 時，從 ZooKeeper 或 KRaft 模式確認版本相容性，再檢查 broker 位址、JMX 與認證設定。

<!--more-->

適用：原 Kafka Eagle／EFAK 的 ZooKeeper 時代部署筆記；版本與 Kafka 支援需檢視所選工具 release，不套用到全部 Kafka 版本。

## 使用前確認

先列出 EFAK release、JDK、Kafka 與 metadata 模式。舊 system-config.properties 使用 ZooKeeper cluster 地址與 efak.*，較新工具／版本可能改變配置來源；不可直接把完整舊樣本貼進新包並認為啟用。下載官方 release、核對示例配置與啟動指令碼，再設 KE_HOME 為實際工具目錄。

## Listener 與安全協定

listeners 是 broker 實際監聽，advertised.listeners 是 client 取得 metadata 後連線的地址；容器內／外網必須都能解析實際公佈的地址。SASL_PLAINTEXT 有認證但無傳輸加密，PLAINTEXT 既非認證亦非加密；SASL_SSL 加入 TLS 與 SASL，不能將 SSL 概括為自動授權。

如果 bootstrap 地址能連但 topic 操作超時，檢查 metadata 中的 advertised 地址，而不是只 ping 第一臺 broker。Kafka 命令列 client 先以相同認證設定測 cluster，再加入 UI，可區分 broker 與工具問題。

## 舊配置的分類

- 叢集連線：cluster 別名、ZooKeeper 或支援的 bootstrap 入口。
- 監控：JMX／metrics 地址、port 與認證；不同於 Kafka 業務 port。
- 工具 storage：自己的 DB、帳號與遷移設定，不能使用公開 demo 弱密碼。
- Web 介面：監聽位置、使用者權限與管理入口。

部署時請勿沿用範例中的內網位址、資料庫或認證資訊，按實際部署提供秘密與最小權限。JMX 若開放遠端，核對認證、TLS 與網路範圍，不能為圖表方便關閉所有保護。

## KRaft 與替代方案

Kafka 4.0 移除 ZooKeeper 模式，新建 Kafka 不能照舊 ZK 配置啟動。工具是否支援 KRaft、SASL、ACL 及 metrics，按對應 release 確認；不支援時評估支援 bootstrap/KRaft 的監控 UI 與 Prometheus 類指標系統。

## 驗收

在測試 cluster 讀 broker／topic 與消費者 lag，與 Kafka 原生命令結果比對；停一個測試 broker 觀察狀態，再恢復。lag 只是消費進度差，不等於業務成功。本文未建立 Kafka 叢集或寫入外部服務，配置概念僅官方核對，不聲稱 GUI 所有版本可重現。

## 參考資料

- [EFAK 官方](https://www.kafka-eagle.org/)
- [EFAK 原始庫](https://github.com/smartloli/kafka-eagle)
- [Kafka4 upgrade](https://kafka.apache.org/40/documentation/#upgrade)
- [Kafka broker配置](https://kafka.apache.org/40/configuration/broker-configs/)
- [Kafka Eagle分散式模式 - 哥不是小蘿莉 - 部落格園 (cnblogs.com)](https://www.cnblogs.com/smartloli/p/15732794.html)
- [Kafka Eagle 3.0.1功能預覽 - 哥不是小蘿莉 - 部落格園 (cnblogs.com)](https://www.cnblogs.com/smartloli/p/16728995.html)
- [大資料Hadoop之——Kafka 圖形化工具 EFAK（EFAK環境部署） - 大資料老司機 - 部落格園 (cnblogs.com)](https://www.cnblogs.com/liugp/p/16307589.html)
- [大資料Hadoop之——EFAK和Confluent KSQL簡單使用（kafka listeners 和 advertised.listeners） - 大資料老司機 - 部落格園 (cnblogs.com)](https://www.cnblogs.com/liugp/p/16898002.html)
- [(2條訊息) 【kafka視覺化工具】kafka-eagle在windows環境的下載、安裝、啟動與訪問_kafka eagle windows_No8g攻城獅的部落格-CSDN部落格](https://blog.csdn.net/weixin_44299027/article/details/125378413)
- [【kafka視覺化工具】kafka-eagle在windows環境的下載、安裝、啟動與訪問_51CTO部落格_kafka 視覺化工具](https://blog.51cto.com/no8g/6344266)
