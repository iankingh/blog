---
title: "IP 與子網：IPv4、IPv6、私有位址和 CIDR"
date: 2020-10-06T22:18:37+08:00
draft: false
categories:
 - "技術"
tags:
 - "net"
 - "ip"
 - "internet"
toc: true
description: "兩台電腦能使用相同的私有 IP 嗎？認識 IPv4、IPv6 和 CIDR，再用 Python 計算子網範圍。"
lastmod: 2026-12-18T20:39:48+08:00
---

兩台電腦能使用相同的私有 IP 嗎？認識 IPv4、IPv6 和 CIDR，再用 Python 計算子網範圍。

<!--more-->

適用：IPv4／IPv6 與一般開發網路診斷。平臺專用命令按本文標示的 OS 使用，不混用 Linux 與 Windows 引數。

## 位址的意義

IPv4 是 32 位、IPv6 是 128 位；位址對應網路介面／配置，不一定一臺主機只有一個。私有位址在不同網路可以重複，NAT、多網路介面卡、VIP 與 anycast 也使「每 IP 唯一一臺機器」過度簡化。

| RFC1918 範圍 | CIDR |
| --- | --- |
| 10.0.0.0–10.255.255.255 | 10.0.0.0/8 |
| 172.16.0.0–172.31.255.255 | 172.16.0.0/12 |
| 192.168.0.0–192.168.255.255 | 192.168.0.0/16 |

127.0.0.0/8 是 IPv4 loopback，169.254.0.0/16 是 link-local，不屬於上面三組。IPv6 loopback 為::1、unique local 常見 fc00::/7，不能套 IPv4 遮罩模型。

## Python 計算

```python
import ipaddress
network = ipaddress.ip_network('192.168.10.0/24')
print(network.num_addresses)
print(network.netmask)
print(ipaddress.ip_address('192.168.10.7') in network)
print(ipaddress.ip_address('192.168.11.7') in network)
```

```text
256
255.255.255.0
True
False
```

/24 表示網路字首 24 位，總地址 256；一般 IPv4 子網排除 network/broadcast 有 254 個 host 位址，/31 與/32 等情境另有規則，不能統一減 2。

## 封包如何選路

同網段可直接解析對方的鏈路地址，不同網段依路由表經下一跳；預設 gateway 只是沒有更具體匹配時的候選。網路層與 TCP/UDP port 是不同層，IP 可達不代表服務可用。

檢查 OS 地址、CIDR、default route 與 DNS，再測特定目的服務。多個介面重複網段、VPN 路由與 DHCP 變更可能影響結果，不只猜「IP 衝突」。

## 延伸閱讀

- [閱讀 Windows 路由表]({{< ref "/post/network/windows-route.md" >}})

## 參考資料

- [RFC1918](https://www.rfc-editor.org/rfc/rfc1918)
- [IPv6 RFC8200](https://www.rfc-editor.org/rfc/rfc8200)
- [Python ipaddress](https://docs.python.org/3/library/ipaddress.html)
- [分類網路](https://zh.wikipedia.org/wiki/分类网络)
- [CIDR](https://zh.wikipedia.org/wiki/无类别域间路由)
- [子網路遮罩](https://zh.wikipedia.org/wiki/子网#网络掩码)
- [TWNIC DNS 學習站：網際網路基礎](http://dns-learning.twnic.net.tw/internet/intro7.html)
- [網管人：網路位址規劃（舊連結回傳 404）](https://www.netadmin.com.tw/netadmin/zh-tw/technology/EFA52337DD5D4026BB9E594A3B71EC5B)
- [維基百科：私有網路](https://zh.wikipedia.org/wiki/%E4%B8%93%E7%94%A8%E7%BD%91%E7%BB%9C)
- [中華醫事科技大學 IP 位址教材（連線暫時無法確認）](http://kevin.hwai.edu.tw/~kevin/material/EAssistant/IP_Class.htm)
