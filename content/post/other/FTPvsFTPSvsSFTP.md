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
lastmod: 2026-12-17T21:56:20+08:00
---

FTP 登入成功卻無法傳檔？比較主動與被動模式的連線方向，再依協定和連接埠區分 FTP、FTPS 與 SFTP。

<!--more-->

適用：檔案傳輸協定比較；實際port由服務端配置，不以預設值代替檢查。

## 比較

| 協定 | 保護機制 | 常見控制連線 | 額外資料連線 |
| --- | --- | --- | --- |
| FTP | 預設明文 | TCP21 | 主動或被動模式 |
| FTPS explicit | FTP升級TLS（AUTH TLS） | TCP21 | 仍有FTP資料通道 |
| FTPS implicit | 連線即TLS | 通常TCP990 | 仍需配置資料通道 |
| SFTP | SSH | 通常TCP22 | 一般使用同一SSH連線 |

SFTP不是「FTP加SSL」，和FTPS不能互換client設定。FTPS區分explicit／implicit，不是安全／明文模式；資料通道是否TLS還需正確PROT等設定。

## 主動與被動

FTP控制由client連server21。主動模式資料連線由server（通常來源20）連到client宣告的port；被動模式server提供一個資料port，由client去連。原文把方向寫反已修正。NAT與防火牆下常用被動模式，server需設定可達地址與被動port範圍。

只放行21不保證能傳檔，列目錄也可能使用資料通道；自訂50000–50010不是FTPS固定協定port。應同時核對server、防火牆與client模式。

## 選擇與確認

SSH生態中的檔案交換可採SFTP，企業既有FTP流程可依需求支援FTPS。首次連線核對SSH host key或TLS憑證，不能接受未知fingerprint或關掉驗證作永久方案。

測試登入、列目錄、上傳小檔、下載並核對checksum及許可權。SFTP的`put`/`get`與遠端shell命令不同，使用受控測試目錄而非覆蓋正式資料。傳輸加密不等於儲存加密、備份或檔案內容可信。

## 參考資料

- [FTP RFC959](https://www.rfc-editor.org/rfc/rfc959)
- [FTP over TLS RFC4217](https://www.rfc-editor.org/rfc/rfc4217)
- [OpenSSH sftp](https://man.openbsd.org/sftp)
- [SFTP, FTP與FTPS - HackMD](https://hackmd.io/tBJORR5_R7mNTMnijUlOfw?both)
