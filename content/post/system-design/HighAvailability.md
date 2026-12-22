---
title: "高可用性架構：Active-Active、備援與故障測試"
date: 2021-04-18T15:42:33+08:00
categories:
 - "筆記"
tags:
 - "架構"
toc: true
draft: false
description: "服務中斷後要多久恢復，能容許遺失多少資料？用 RTO、RPO 檢視備援方案、資料一致性和單點故障。"
lastmod: 2026-12-22T20:01:56+08:00
---

服務中斷後要多久恢復，能容許遺失多少資料？用 RTO、RPO 檢視備援方案、資料一致性和單點故障。

<!--more-->

適用：Web／資料庫服務的架構閱讀筆記；概念不能代替特定產品的支援拓撲。

## 先定義目標

可用性是服務在約定時間與條件下正常工作的比例；RTO 是服務中斷後容許的最長恢復時間，RPO 則用時間表示最多能容忍多長一段資料遺失。備份可幫助恢復但不是即時 HA，負載平衡也不保證資料層沒有單點。

| 模式 | 工作分配 | 主要代價 |
| --- | --- | --- |
| Active-Active | 多個節點同時提供服務 | 共享狀態、一致性與衝突處理 |
| Active-Standby／Passive | 主要節點服務，備援接手 | 切換時間、備援容量與狀態同步 |
| 多區域／分散式 | 分散故障域 | 網路分割槽、延遲與操作複雜度 |

Active-Active 不等於絕不中斷。兩個 SQL Server instance 互為備援，不等於同一資料庫可任意雙寫；MSDTC 是分散式交易協調，不是將一個查詢自動分給兩臺算的機制。

## 服務恢復了，資料也達標嗎？

假設訂單服務的 RTO 是 30 分鐘，RPO 是 5 分鐘。服務在 10:00 中斷，10:18 恢復下單，但還原後最後一筆可確認的訂單只到 09:52。

| 檢查 | 實際結果 | 判斷 |
| --- | --- | --- |
| 何時能再次下單？ | 中斷 18 分鐘 | 在 30 分鐘內，符合 RTO |
| 能還原到哪個時間點？ | 比中斷時間早 8 分鐘 | 超過 5 分鐘，不符合 RPO |

接下來應核對這 8 分鐘內的訂單與付款紀錄，找出需要補登或對帳的項目。單看首頁恢復連線，無法判斷是否需要補單。

## 資料層與故障域

共用 NAS/SAN 需產品與檔案系統支援多主機一致訪問，也可能成為單點；不能簡單說 SAN 必然不可共享或 NAS 自動安全。資料複寫需區分同步／非同步、誰可寫與故障接手條件，防 split-brain 需 quorum、fencing 等設計。

VM HA 通常恢復／重啟 VM，不直接保證應用交易不中斷。跨同一機房兩臺主機可能仍共享電源、交換器與 storage，不是完整獨立故障域。

## 驗證方法

列出元件與依賴，先量正常負載，再在測試環境停單節點、斷網或隔離資料層，觀察錯誤率、切換時間、重試與資料遺失。故障恢復後確認回切不會再次寫錯，備份要實際還原檢查。

把結果對照 SLO/RTO/RPO，含容量不足與維護升級的情境。這是設計檢核路徑，本文未聲稱實際做過生產故障演練。

## 延伸閱讀

- [看抽獎系統如何處理尖峰流量]({{< ref "/post/system-design/▶️ YT-Fred 那些年我們實作過的抽獎系統｜Will 保哥 × Fred：機率設計五個維度、大獎不靠機率、Redis 扣庫存與壓測（筆記）.md" >}})

## 參考資料

- [AWS：訂定復原目標](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html)
- [Google SRE Availability](https://sre.google/sre-book/availability-table/)
- [SQL Server HA](https://learn.microsoft.com/en-us/sql/sql-server/failover-clusters/high-availability-solutions-sql-server)
- [AWS reliability](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html)
- [Active-Standby Mode](https://docs.tibco.com/pub/trns/1.1.0/doc/html/GUID-6B16E55F-D833-4A96-A8FC-5BB5F8E07E30.html)
- [Cluster專用的名詞AP Mode/AA Mode](http://slashview.com/archive2013/20131206.html)
- [高可用性網路架構High Availability,AA Mode | 景佳科技 FansySoft](https://www.fansysoft.com/liferay-high-availability)
- [企業郵件系統常見高可用性 (HA) 架構整理 - iT 邦幫忙::一起幫忙解決難題，拯救 IT 人的一天](https://ithelp.ithome.com.tw/articles/10243564?sc=rss.iron)
- [2個防火牆做HA, 應該設定成Active-Active 還是 Active Standby? - iT 邦幫忙::一起幫忙解決難題，拯救 IT 人的一天](https://ithelp.ithome.com.tw/questions/10199789)
