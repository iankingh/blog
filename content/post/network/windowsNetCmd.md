---
title: "Windows 網路排錯：IP、DNS、TCP 與程式"
date: 2021-01-10T18:04:51+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Windows"
 - "Cmd"
toc: true
description: "Windows 無法連線時，從 IP、DNS 和 TCP 逐層檢查，最後找出占用連接埠的程式。"
lastmod: 2026-12-22T20:05:28+08:00
---

Windows 無法連線時，從 IP、DNS 和 TCP 逐層檢查，最後找出占用連接埠的程式。

<!--more-->

適用於 Windows 10、11 的 PowerShell 環境。將範例的 `example.com` 換成你要診斷的服務名稱。

## 開啟與資訊

按 Win+R，輸入 `powershell` 後按 Enter。下面的 `Resolve-DnsName` 和 `Test-NetConnection` 是 PowerShell 命令，無法直接貼進傳統的 cmd.exe 執行。

```powershell
ipconfig /all
route print -4
Resolve-DnsName example.com
Test-NetConnection example.com -Port 443
netstat -ano -p tcp
```

ipconfig 看介面、DHCP、DNS 與 gateway；Resolve-DnsName 看 DNS 回答；Test-NetConnection 的 TcpTestSucceeded 測 port 能否建立 TCP，不保證 HTTPS 業務成功。netstat -ano 顯示數字地址與 PID，-at/-au 是一些 Linux 寫法，不當 Windows 通用。

## 找到程式與症狀

用 Task Manager 或`Get-Process -Id 實際PID`對應監聽程式；可能需管理權限讀取詳細資訊。ping 測 ICMP，不是主機一定「開 ping service」；無回應可能防火牆阻擋，不能直接結論不存在。

`tracert example.com`觀察路徑回應，星號可能該裝置不回 TTL-expired，並不證明整條路徑中斷。Telnet 是舊協議，可臨時測試 TCP 但常未安裝，優先 Test-NetConnection，不用它傳秘密。

## 排錯順序

本機地址→default route→DNS→目的 TCP port→TLS→HTTP 狀態→業務響應。若 IP 能連、域名不能連才聚焦解析；TCP 成功但 403 應看授權；多網路介面卡／VPN 先檢查選路。cls 只清畫面、不清網路狀態。

ipconfig /release、/renew 等會影響連線，不當每次排錯的第一步。記錄目標、時間、OS 與測試結果，公開輸出先去掉內部地址／host 資訊；對真實主機的修正仍需實際拓撲。

## 延伸閱讀

- [檢查本機名稱解析]({{< ref "/post/network/hosts.md" >}})
- [檢查 TLS 握手]({{< ref "/post/network/SSLandTLSandHttps.md" >}})

## 參考資料

- [ipconfig](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- [netstat](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection)
- [檢視哪些程式佔用了埠 - zhuxiongxian的挨踢部落格 - CSDN部落格](https://blog.csdn.net/cryhelyxx/article/details/17919897)
- [ping、telnet、tracert簡介與使用 - IT閱讀（舊連結回傳 404）](https://www.itread01.com/content/1550289784.html)
- [windows網路命令：ping、ipconfig、tracert、netstat、arp - 每日頭條](https://kknews.cc/zh-tw/code/o3jx8z5.html)
- [Carter Tsai：用 PowerShell 的 Test-NetConnection 排查網路](https://medium.com/@CarterTsai/%E5%88%A9%E7%94%A8powershell%E7%9A%84test-netconnection%E4%BE%86%E5%8F%96%E4%BB%A3telnet%E4%BE%86%E6%AA%A2%E6%9F%A5%E7%B6%B2%E7%AB%99%E7%9A%84port%E6%9C%89%E6%B2%92%E6%9C%89%E8%A2%AB%E9%96%8B%E5%95%9F-5bc18909ce67)
