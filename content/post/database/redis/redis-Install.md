---
title: "Redis 安裝：本機 Docker 與平臺選擇"
date: 2020-05-20T10:11:13+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Redis"
toc: true
description: "用 Docker 在本機啟動 Redis，核對主機和容器的連接埠、測試連線，了解刪除測試容器對資料的影響。"
lastmod: 2026-12-18T20:39:48+08:00
---

用 Docker 在本機啟動 Redis，核對主機和容器的連接埠、測試連線，了解刪除測試容器對資料的影響。

<!--more-->

適用：Redis 7.4 的獨立測試 instance。舊 Redis 6 與 microsoftarchive Windows 版本只作為歷史背景。

## 以 Docker 建立隔離測試

先完成 Docker 安裝並確認 daemon，使用限定 loopback 的 port：

```bash
docker run -d --name note-redis -p 127.0.0.1:6379:6379 redis:7.4-alpine
docker exec note-redis redis-cli PING
docker exec note-redis redis-cli SET note:hello campfire
docker exec note-redis redis-cli GET note:hello
```

依序應為 PONG、OK、campfire。`6379:6379` 左邊是主機連接埠，右邊是 Redis 在容器內使用的連接埠。若只在容器內操作，可以省略 -p；不需要為練習公開到所有網路介面卡。

## 平臺差異

原 microsoftarchive/redis 是已封存的舊 Windows port，不當目前官方版本。Windows 可依官方 WSL/Docker 路線；Linux 選擇官方支援的 repo 或固定版本原始碼、核對 checksum；不要以舊 `http://...redis-6.0.3` 當「最新版」。發行版的 systemd 服務名稱與配置位置要用套件檔案確認。

Redis 是記憶體資料結構伺服器，持久化為可選設計；主命令處理模型、IO 執行緒與背景任務不應全數概括為只有一條執行緒。可當快取、資料儲存或訊息元件，但可靠性、驅逐策略與一致性要求不同。

## 完成練習後再清理

接著要試 [Redis 指令]({{< ref "/post/database/redis/redis-command.md" >}})的話，請保留執行中的 `note-redis`，完成指令練習後再回來執行下列兩行。

```bash
docker stop note-redis
docker rm note-redis
```

這裡沒有指定可重用的具名磁碟區。移除容器後重新執行上面的 `docker run` 不會自動接回原資料。若要儲存參考[Redis 設定]({{< ref "/post/database/redis/redis-config.md" >}})與 Docker volume。正式環境另設 ACL、網路隔離、備份與復原測試，不能拿測試 instance 當 production。

## 參考資料

- [Redis 安裝](https://redis.io/docs/latest/operate/oss_and_stack/install/install-redis/)
- [Windows 路線](https://redis.io/docs/latest/operate/oss_and_stack/install/archive/install-redis/install-redis-on-windows/)
- [Redis - 維基百科，自由的百科全書 (wikipedia.org)](https://zh.wikipedia.org/wiki/Redis)
- [Redis系列 - 環境建置篇 - Jed's blog (jed1978.github.io)](https://jed1978.github.io/2018/05/02/Redis-Environment-Installation-Configuration.html)
- [How to Install Redis Server on CentOS 8 / RHEL 8 (linuxtechi.com)](https://www.linuxtechi.com/install-redis-server-on-centos-8-rhel-8/)
- [Redis - 在 Windows 上建立高可用性的 Redis :: 天空的垃圾場 v3 (skychang.github.io)](https://skychang.github.io/2017/04/09/Redis-Create_Redis_HA/)
- [Microsoft Archive：Redis for Windows 歷史版本](https://github.com/microsoftarchive/redis/releases)
