---
title: "Redis 指令：鍵值、到期與資料結構"
date: 2021-04-06T10:15:58+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Redis"
toc: true
description: "從 SET 和 GET 開始，在本機試驗鍵值到期、Hash 與 List，了解用 SCAN 逐批查詢時的限制。"
lastmod: 2026-12-22T20:01:56+08:00
---

從 SET 和 GET 開始，在本機試驗鍵值到期、Hash 與 List，了解用 SCAN 逐批查詢時的限制。

<!--more-->

適用：Redis 7.4，先依[安裝篇]({{< ref "/post/database/redis/redis-Install.md" >}})啟動 `note-redis`，暫時跳過清理步驟。以下在容器內的 `redis-cli` 操作。完成後輸入 `QUIT`，再回到安裝篇停止並移除練習容器。

## 開啟與基本鍵值

執行 `docker exec -it note-redis redis-cli`，再輸入：

```text
SET note:name Ian
GET note:name
SET note:session active EX 60
TTL note:session
SET note:name other NX
INCR note:count
INCR note:count
```

SET 應為 OK、GET 為 Ian；TTL 是剩餘秒數（0 到 60 間，過期為 -2），NX 因鍵存在回 nil。全新 note:count 兩次 INCR 為 1、2；已有資料時先用 GET 確認，不假設一定從零開始。

## Hash、List 與掃描

```text
HSET note:hero name Ian level 1
HGET note:hero name
LPUSH note:tasks read test
LRANGE note:tasks 0 -1
SCAN 0 MATCH note:* COUNT 20
TYPE note:hero
DEL note:session
```

`HGET` 應回傳 Ian，`TYPE note:hero` 應回傳 hash。空清單第一次執行 `LPUSH` 後，順序是 test、read。再執行一次則變成 test、read、test、read，因為每次都從左邊加入兩筆。`DEL` 回傳實際刪除的鍵數，如果 session 已經過期，結果就是 0。

`SCAN` 回傳游標和一批鍵。假設游標是 12，下一次就輸入 `SCAN 12 MATCH note:* COUNT 20`。即使這一批沒有符合的鍵，也要等游標回到 0 才算完成。`COUNT` 只提示每次要做多少工作，並不保證回傳 20 筆，掃描時也可能重複看到同一個鍵。

## 排錯與限制

WRONGTYPE 先用 TYPE 看資料結構，不能對 hash 用 GET。INCR 只接受可解析整數；`KEYS *` 會掃描全部鍵，大資料量避免在正式系統使用，使用 SCAN 並考慮增刪中並非快照。INFO 可能含配置和主機資訊，分享前節錄相關欄位。

只以 note: 字首練習，不用 FLUSHALL 清除其他資料；TTL=-1 表示沒有到期，-2 表示不存在。練習完成可逐一 DEL 本文鍵，並用 GET/HGET 確認。

## 延伸閱讀

- [核對獨立執行個體的持久化設定]({{< ref "/post/database/redis/redis-config.md" >}})

## 參考資料

- [SET](https://redis.io/docs/latest/commands/set/)
- [SCAN](https://redis.io/docs/latest/commands/scan/)
- [資料型別](https://redis.io/docs/latest/develop/data-types/)
