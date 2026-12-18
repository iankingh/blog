---
title: "Windows 路由：字首、介面與暫時規則"
date: 2021-02-01T18:04:51+08:00
categories:
 - "技術"
tags:
 - "Windows"
 - "Cmd"
 - "route"
toc: true
draft: false
description: "Windows 有多張網卡時，封包會從哪裡送出？讀懂路由表的前綴與 metric，練習建立和移除暫時規則。"
lastmod: 2026-12-18T23:49:52+08:00
---

Windows 有多張網卡時，封包會從哪裡送出？讀懂路由表的前綴與 metric，練習建立和移除暫時規則。

<!--more-->

適用：Windows IPv4 路由表。本文新增規則僅示意隔離測試拓撲，本次 macOS 未修改 Windows 路由。

## 先讀目前配置

```powershell
route print -4
Get-NetIPConfiguration
Get-NetRoute -AddressFamily IPv4 | Sort-Object DestinationPrefix, RouteMetric
Get-NetIPInterface -AddressFamily IPv4
```

路由先比最長字首，不能單看 metric 低就一定優先；相同字首比較 route 與 interface 等成本。目的網段、遮罩、下一跳與 interface 要配對，gateway 通常需在該介面可達範圍內。

## 隔離測試示意

只有測試機確實有介面 12、地址 192.168.50.x/24 與可用 router192.168.50.1 時，才使用：

```cmd
route add 10.20.0.0 mask 255.255.255.0 192.168.50.1 metric 20 if 12
route print 10.20.*
route delete 10.20.0.0 mask 255.255.255.0 192.168.50.1 if 12
```

實際介面 ID 由前述命令取得，本文數字是拓撲示例不是你的電腦資訊。新增後檢查只有這條規則變化，測試目標網段服務，再刪除精確同一規則。不要用 route -f 清全部路由；遠端操作前準備恢復連線方式。

## 永久規則與限制

route -p add 可保留規則，但 DHCP、VPN 或 interface 改變後可能失效，不一開始就永久化。Windows PowerShell NetTCPIP 提供 New-/Remove-NetRoute 等另一介面，policy store 行為要查閱各指令的說明文件確認。

新增路由不會讓路由器自動有回程路線，也不開啟遠端防火牆。單向不通檢查回程、NAT 與目的服務；tracert 星號不代表必然故障，部分裝置不回 ICMP。修改前後儲存去識別化 route 輸出，清楚記錄驗證的網路範圍。

## 延伸閱讀

- [比對路由與實際連線狀況]({{< ref "/post/network/windowsNetCmd.md" >}})

## 參考資料

- [Windows route](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008)
- [Get-NetRoute](https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netroute)
- [New-NetRoute](https://learn.microsoft.com/en-us/powershell/module/nettcpip/new-netroute)
- [Windows route 初體驗](https://jemmywalker.pixnet.net/blog/post/38323627)
- [CTW Ivan：Windows Static Route](http://ctwivan.blogspot.com/2010/08/windowsstatic-route.html)
