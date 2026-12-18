---
title: "Windows MongoDB：免安裝配置與 mongosh 確認"
date: 2023-07-30T22:37:01+08:00
categories:
- "筆記"
tags:
- "MongoDB"
- "NoSQL"
toc: true
draft: false
description: "在 Windows 解壓縮 MongoDB 後，設定資料目錄和本機監聽位址，再用 mongosh 確認能連線與讀寫。"
lastmod: 2026-12-18T20:39:48+08:00
---

在 Windows 解壓縮 MongoDB 後，設定資料目錄和本機監聽位址，再用 mongosh 確認能連線與讀寫。

<!--more-->

適用：MongoDB Community 8.x 的 Windows 本地練習；使用前查所選版本支援的 Windows 與 CPU，原舊版安裝路徑僅作對照。

## 下載與配置

從官方下載 ZIP，解壓到獨立目錄，另安裝 mongosh；mongod 是伺服器，mongosh 是 client，不一定在同一安裝包。建立 C:\mongo-note\data 與 logs，儲存 C:\mongo-note\mongod.cfg：

```yaml
storage:
  dbPath: C:\mongo-note\data
systemLog:
  destination: file
  path: C:\mongo-note\logs\mongod.log
  logAppend: true
net:
  bindIp: 127.0.0.1
  port: 27017
```

以實際 mongod.exe 完整路徑執行：

```powershell
& 'C:\mongodb\bin\mongod.exe' --config 'C:\mongo-note\mongod.cfg'
mongosh 'mongodb://127.0.0.1:27017'
```

第一個終端保持伺服器執行，第二個開 shell。若路徑不同先改成實際位置；原配置勿混用舊版本過時 storage 選項。

## Shell 練習

```javascript
use note_lab
db.runCommand({ ping: 1 })
db.tasks.insertOne({ title: '整理筆記', done: false })
db.tasks.find({ done: false })
```

ping 回 ok:1，insert 回 acknowledged:true，find 可見任務。`use note_lab`是 mongosh 命令，不是一般 Node 程式；資料庫會在實際寫入後建立。

## 排錯與範圍

瀏覽器開 27017 不是有效資料庫操作驗證，改用 mongosh。啟動失敗先查 log、dbPath 存在和權限、port 衝突，不能任意刪除 data。新版升級需按官方 upgrade path，資料目錄不能直接拿舊 binary 降版使用。

此設定只有 loopback、本地無認證練習；正式網路服務必須按官方設身分驗證、權限與備份，不能只把 bindIp 改 0.0.0.0。Ctrl+C 停本地 foreground 程式，資料目錄保留，不宣稱已建立 Windows service。

## 參考資料

- [MongoDB Windows](https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/)
- [Configuration options](https://www.mongodb.com/docs/manual/reference/configuration-options/)
- [mongosh](https://www.mongodb.com/docs/mongodb-shell/)
- [MongoDB Community Downloads | MongoDB](https://www.mongodb.com/download-center/community/releases)
- [MongoDB免安裝版安裝_java後端指南的部落格-CSDN部落格](https://blog.csdn.net/Ting1king/article/details/124757490)
- [windowns免安裝MongoDB_windows免安裝mongodb_花哥碼天下的部落格-CSDN部落格](https://blog.csdn.net/qq_39940205/article/details/120434224)
- [Day17 - MongoDB 安裝設定 - iT 邦幫忙::一起幫忙解決難題，拯救 IT 人的一天 (ithome.com.tw)](https://ithelp.ithome.com.tw/articles/10186324)
