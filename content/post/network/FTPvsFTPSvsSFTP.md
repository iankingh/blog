---
title: "FTP、FTPS 與 SFTP：協定和連線埠差異"
date: 2023-07-27T18:55:20Z
categories:
- "筆記"
tags:
- "FTP"
- "FTPS"
- "SFTP"
toc: true
draft: false
description: "FTP 登入成功卻無法傳檔？比較主動與被動模式的連線方向，再依協定和連接埠區分 FTP、FTPS 與 SFTP。"
lastmod: 2026-12-18T20:39:48+08:00
---

FTP 登入成功卻無法傳檔？比較主動與被動模式的連線方向，再依協定和連接埠區分 FTP、FTPS 與 SFTP。

<!--more-->

適用：檔案傳輸協定比較；實際 port 由服務端配置，不以預設值代替檢查。

## 比較

| 協定 | 保護機制 | 常見控制連線 | 額外資料連線 |
| --- | --- | --- | --- |
| FTP | 預設明文 | TCP21 | 主動或被動模式 |
| FTPS explicit | FTP 升級 TLS（AUTH TLS） | TCP21 | 仍有 FTP 資料通道 |
| FTPS implicit | 連線即 TLS | 通常 TCP990 | 仍需配置資料通道 |
| SFTP | SSH | 通常 TCP22 | 一般使用同一 SSH 連線 |

SFTP 不是「FTP 加 SSL」，和 FTPS 不能互換 client 設定。FTPS 區分 explicit／implicit，不是安全／明文模式；資料通道是否 TLS 還需正確 PROT 等設定。

## 主動與被動

FTP 控制由 client 連 server21。主動模式資料連線由 server（通常來源 20）連到 client 宣告的 port；被動模式 server 提供一個資料 port，由 client 去連。原文把方向寫反已修正。NAT 與防火牆下常用被動模式，server 需設定可達地址與被動 port 範圍。

只放行 21 不保證能傳檔，列目錄也可能使用資料通道；自訂 50000–50010 不是 FTPS 固定協定 port。應同時核對 server、防火牆與 client 模式。

## 選擇與確認

SSH 生態中的檔案交換可採 SFTP，企業既有 FTP 流程可依需求支援 FTPS。首次連線核對 SSH host key 或 TLS 憑證，不能接受未知 fingerprint 或關掉驗證作永久方案。

測試登入、列目錄、上傳小檔、下載並核對 checksum 及權限。SFTP 的`put`/`get`與遠端 shell 命令不同，使用受控測試目錄而非覆蓋正式資料。傳輸加密不等於儲存加密、備份或檔案內容可信。

## 延伸閱讀

- [認識 FTPS 使用的 TLS]({{< ref "/post/network/SSLandTLSandHttps.md" >}})

## 參考資料

- [FTP RFC959](https://www.rfc-editor.org/rfc/rfc959)
- [FTP over TLS RFC4217](https://www.rfc-editor.org/rfc/rfc4217)
- [OpenSSH sftp](https://man.openbsd.org/sftp)
- [SFTP, FTP與FTPS - HackMD](https://hackmd.io/tBJORR5_R7mNTMnijUlOfw?both)
