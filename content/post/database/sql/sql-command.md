---
title: "SQL Server T-SQL：建表、修改欄位與交易練習"
date: 2021-03-15T09:31:14+08:00
draft: false
categories:
 - "筆記"
tags:
 - "SQL"
toc: true
description: "在同一個 SQL Server 連線建立暫存表，練習新增欄位、設定預設值與回滾交易，逐步核對查詢結果。"
lastmod: 2026-12-22T20:01:56+08:00
---

在同一個 SQL Server 連線建立暫存表，練習新增欄位、設定預設值與回滾交易，逐步核對查詢結果。

<!--more-->

適用於 SQL Server 2019、2022 的練習資料庫。請在 SSMS 的同一個新查詢視窗執行，確認沒有其他進行中的交易。

## 在同一條連線練習

`GO` 讓 SSMS 先執行前一批敘述，再編譯使用新欄位的下一批。若改用程式連線，請移除 `GO`，在同一條連線依序送出各批 SQL。

```sql
CREATE TABLE #NoteTasks (
    Id int NOT NULL PRIMARY KEY,
    Title nvarchar(100) NOT NULL
);
GO
ALTER TABLE #NoteTasks ADD Done bit NOT NULL DEFAULT 0;
GO
INSERT INTO #NoteTasks (Id, Title) VALUES (1, N'讀文件'), (2, N'寫測試');
BEGIN TRANSACTION;
UPDATE #NoteTasks SET Done = 1 WHERE Id = 1;
SELECT Id, Title, Done FROM #NoteTasks ORDER BY Id;
ROLLBACK TRANSACTION;
SELECT Id, Title, Done FROM #NoteTasks ORDER BY Id;
DROP TABLE #NoteTasks;
```

第一次 SELECT 的 Done 應為 1、0，rollback 後 0、0。N 字首為 Unicode 字串，中文欄位用 nvarchar；#暫存表在目前 session，換連線後看不到是預期。

## ALTER 與 DEFAULT

T-SQL 增加欄位是`ALTER TABLE table ADD column type`，不是通用`ADD COLUMN`。新增 default constraint 為未提供值的 INSERT 設預設，不會把明確寫入 NULL 自動改成預設；既有資料補值要按 nullable 與 WITH VALUES 規則規劃。

大量表 DDL 可能鎖表、重建或影響索引，正式改動先做 migration、備份與回復設計。測試 temp table 的成本不等於 production 大表成本。

## 查詢與許可權

SELECT 指定必要欄位並提供穩定 ORDER BY，TOP 無排序不保證取到哪筆。client 引數使用引數化，不把使用者輸入拼成 SQL。登入 LOGIN、DB USER 與角色授權見[SQL Server帳號篇]({{< ref "/post/database/sql/sql-server.md" >}})，不要為日常查詢隨意授 db_owner。

## 為什麼回滾後還有兩筆？

兩筆資料在 `BEGIN TRANSACTION` 之前就已寫入。預設自動提交模式下，這次回滾只會取消交易內的 `UPDATE`。如果把新增資料也移到交易內，回滾後再查就會得到空表。

## 參考資料

- [Microsoft：GO 與批次執行](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/sql-server-utilities-statements-go)
- [ALTER TABLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-table-transact-sql)
- [交易ROLLBACK](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/rollback-transaction-transact-sql)
- [暫存表](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql)
- [SQL DEFAULT 預設值 - SQL 語法教學 Tutorial (fooish.com)](https://www.fooish.com/sql/default-constraint.html)
- [SQL ALTER TABLE 更改資料表 - SQL 語法教學 Tutorial (fooish.com)](https://www.fooish.com/sql/alter-table.html)
