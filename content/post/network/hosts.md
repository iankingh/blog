---
title: "hosts 設定：本地名稱對映與 DNS 診斷"
date: 2021-04-06T09:40:12+08:00
categories:
 - "筆記"
tags:
 - "net"
 - "hosts"
toc: true
draft: false
description: "修改 hosts 後，為什麼網址仍連到舊主機？核對檔案位置、名稱解析、快取和 HTTPS 憑證。"
lastmod: 2026-12-18T20:39:48+08:00
---

修改 hosts 後，為什麼網址仍連到舊主機？核對檔案位置、名稱解析、快取和 HTTPS 憑證。

<!--more-->

適用：IPv4／IPv6 與一般開發網路診斷。平臺專用命令按本文標示的 OS 使用，不混用 Linux 與 Windows 引數。

## 格式與位置

Windows 為 C:\Windows\System32\drivers\etc\hosts，Linux/macOS 為/etc/hosts。以管理權限修改前備份原內容；新增測試項：

```text
127.0.0.1 note.test
::1 note.test
```

一行先 IP 再 hostname，空白分隔，#註釋。不含http://、path或port，不能用wildcard替换全部subdomain。若本機服務只监听IPv4，先只用IPv4項，避免IPv6優先連線失敗。

## 本地確認

先啟動獨立 HTTP 服務，如`python3 -m http.server 8086 --bind 127.0.0.1`，再訪問`http://note.test:8086/`。這是 HTTP 練習，HTTPS 憑證仍需匹配 note.test，hosts 不會建立信任。

Windows 使用`ping note.test`看解析地址，Python 可用`socket.getaddrinfo('note.test',8086)`檢查系統解析。nslookup 常直接問 DNS，不證明所有應用會讀取同一 hosts 結果。瀏覽器 DNS／proxy／DoH 行為需按實際配置確認。

## 排錯與復原

儲存後確認不是 hosts.txt、權限與檔案編碼正常。Windows 可視需要 ipconfig /flushdns，macOS/Linux 快取機制不同，不套同一命令。企業 proxy 可能在代理端解析目標，修改本機 hosts 不一定影響它。

完成練習後移除自己加入的項並確認恢復，不刪除原有系統內容。hosts 只能對映名稱，不是防火牆或訪問權限；共享團隊環境應使用可維護 DNS／配置，而不是要求每個人手動改大量 hosts。

## 延伸閱讀

- [依序排查 DNS 和連線問題]({{< ref "/post/network/windowsNetCmd.md" >}})

## 參考資料

- [Windows name resolution](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues)
- [Python socket](https://docs.python.org/3/library/socket.html#socket.getaddrinfo)
- [轉移網站的過程](https://blog.gtwang.org/wordpress/migrate-wordpress-to-lemp-server/)
- [G. T. Wang：手動設定 Windows、macOS 與 Linux 的 hosts 檔案](https://blog.gtwang.org/windows/windows-linux-hosts-file-configuration/)
