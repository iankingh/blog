---
title: "SQL Server 許可權：Login、User 與最小角色"
date: 2021-08-02T22:03:19+08:00
categories:
 - "筆記"
tags:
 - "SQL"
 - "SQL Server"
toc: true
draft: false
description: "SQL Server 可以登入卻不能查表？分清 Login 和 User，再用測試帳號驗證 SELECT 權限的範圍。"
lastmod: 2026-12-22T20:01:56+08:00
---

SQL Server 可以登入卻不能查表？分清 Login 和 User，再用測試帳號驗證 SELECT 權限的範圍。

<!--more-->

適用：SQL Server2019/2022 測試資料庫，需由有相應管理權限的帳號建立測試物件。

## 兩層身份

LOGIN 在伺服器層負責認證，USER 在資料庫層負責資料庫存取，通常以 FOR LOGIN 建立對應。contained user 是另一種配置，Azure SQL 與本機也有差異，先確認實際服務。

原`CHECK_POLICY=OFF`與共用 Password、預設 db_owner 不適合作通用範例。真實 SQL 登入使用部署提供強密碼並核對 Windows 身分／SQL 身分模式；本篇用 WITHOUT LOGIN 展示 DB 授權，沒有可直接登入的密碼帳號。

## 測試 DB 內操作

在隔離測試 DB 中：

```sql
CREATE TABLE dbo.NoteTasks (Id int PRIMARY KEY, Title nvarchar(100) NOT NULL);
INSERT INTO dbo.NoteTasks VALUES (1, N'測試任務');
CREATE USER NoteReader WITHOUT LOGIN;
CREATE ROLE NoteReadRole;
GRANT SELECT ON OBJECT::dbo.NoteTasks TO NoteReadRole;
ALTER ROLE NoteReadRole ADD MEMBER NoteReader;
EXECUTE AS USER = 'NoteReader';
SELECT USER_NAME() AS CurrentUserName,
       HAS_PERMS_BY_NAME('dbo.NoteTasks', 'OBJECT', 'SELECT') AS CanRead,
       HAS_PERMS_BY_NAME('dbo.NoteTasks', 'OBJECT', 'UPDATE') AS CanUpdate;
SELECT Id, Title FROM dbo.NoteTasks;
REVERT;
```

在全新的練習資料庫，第一個結果應是 `NoteReader`、1、0，第二個結果應是 1 和「測試任務」。如果 `CanUpdate` 也是 1，請檢查其他角色和資料庫層級的授權。若得到 `NULL`，請核對物件名稱和參數，不能把它當成拒絕存取。

若查詢中途出錯，先確認已執行 `REVERT`，用 `SELECT USER_NAME();` 核對身分後再清理。

## 清理與許可權邊界

```sql
ALTER ROLE NoteReadRole DROP MEMBER NoteReader;
DROP USER NoteReader;
DROP ROLE NoteReadRole;
DROP TABLE dbo.NoteTasks;
```

只清除本篇建立的測試物件。db_datareader 可讀 DB 內廣泛 user 表、db_datawriter 可寫，仍需判斷是否比單表授權過大；db_owner 是很高權限，不等於「所有開發者都需要」。DROP USER 不會自動 DROP LOGIN，兩者生命週期不同。

確認權限用受測身分執行允許／拒絕操作與資料庫 metadata，不只看 GRANT 沒有報錯。本文僅官方文件核對，未對實際 SQL Server 寫入帳號或修改權限。

## 延伸閱讀

- [用暫存表練習交易與欄位變更]({{< ref "/post/database/sql/sql-command.md" >}})

## 參考資料

- [Microsoft：查詢有效權限](https://learn.microsoft.com/en-us/sql/t-sql/functions/has-perms-by-name-transact-sql)
- [CREATE USER](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-user-transact-sql)
- [CREATE LOGIN](https://learn.microsoft.com/en-us/sql/t-sql/statements/create-login-transact-sql)
- [GRANT](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-object-permissions-transact-sql)
- [Roles](https://learn.microsoft.com/en-us/sql/relational-databases/security/authentication-access/database-level-roles)
