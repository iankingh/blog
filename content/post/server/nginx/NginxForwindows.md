---
title: "Windows Nginx：靜態站、反向代理與設定檢查"
date: 2020-09-30T07:03:04+08:00
categories:
 - "筆記"
tags:
 - "Nginx"
toc: true
draft: false
description: "在 Windows 上用 Nginx 提供靜態頁面與反向代理，從 nginx.conf 語法檢查到重新載入，逐步確認設定。"
lastmod: 2026-12-22T20:03:31+08:00
---

在 Windows 上用 Nginx 提供靜態頁面與反向代理，從 nginx.conf 語法檢查到重新載入，逐步確認設定。

<!--more-->

適用：Windows 版 Nginx 本機測試；官方 Windows 版有功能／效能限制，正式服務按平臺需求評估。

## 本地配置

下載官方 Windows 版並解壓，使用無空格測試路徑如 C:/nginx-note，在該目錄執行。conf/nginx.conf：

```nginx
worker_processes 1;
error_log logs/error.log;
events { worker_connections 1024; }
http {
    include mime.types;
    default_type application/octet-stream;
    upstream note_backend { server 127.0.0.1:8085; }
    server {
        listen 127.0.0.1:8087;
        server_name localhost;
        root html;
        location / { try_files $uri $uri/ =404; }
        location /api/ { proxy_pass http://note_backend/; }
    }
}
```

在 `html/index.html` 放入「靜態首頁」。另建一個空目錄，放入內容為「後端回應」的 `hello.txt`。在這個目錄打開 PowerShell，使用已安裝的 Python 3 執行 `py -3 -m http.server 8085 --bind 127.0.0.1`。

保持後端執行，另開 PowerShell 回到 Nginx 目錄。檢查設定成功後再啟動。

```powershell
.\nginx.exe -t
if ($LASTEXITCODE -eq 0) { Start-Process .\nginx.exe }
```

依序開啟三個網址，對照頁面和 Python 終端機的請求紀錄。

| 網址 | 預期結果 |
| --- | --- |
| `http://127.0.0.1:8087/` | 靜態首頁，Python 沒有收到這次請求 |
| `http://127.0.0.1:8085/hello.txt` | 直接讀到後端回應 |
| `http://127.0.0.1:8087/api/hello.txt` | 後端同樣收到 `GET /hello.txt` |

`proxy_pass http://note_backend/;` 末尾的斜線把匹配到的 `/api/` 換成 `/`。拿掉斜線後再測，後端會收到 `/api/hello.txt`，若沒有這個檔案就會回 404。

## 管理與診斷

quit 優雅結束，stop 快速結束，reopen 重開日誌，reload 載入配置；修改設定後先用 `.\nginx.exe -t` 檢查，通過後才執行 `.\nginx.exe -s reload`。命令必須在正確 prefix 目錄或明確-p/-c，不能因找到 nginx.exe 就假設讀到預期 conf。logs/error.log 看啟動、port 衝突與 upstream 錯。

## 反向代理與負載

upstream 多節點會按策略分派，但單純新增節點不處理 session／資料一致性。HTTPS、header、超時、上傳大小與 WebSocket 要依需求另配；示例沒有開放公網也沒有宣稱完整安全閘道器。

Windows 路徑使用正斜線，官方該平臺版本不是 Windows service，不能把 Start-Process 當完成服務管理。正式 Linux 通常有不同 process/IO 能力與維護路線，原 Windows 筆記只作本機概念練習。

## 延伸閱讀

- [核對 HTTPS 與憑證設定]({{< ref "/post/network/SSLandTLSandHttps.md" >}})

## 參考資料

- [Nginx Windows](https://nginx.org/en/docs/windows.html)
- [proxy_pass](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_pass)
- [Nginx beginner](https://nginx.org/en/docs/beginners_guide.html)
- [ASP.NET Core](https://docs.microsoft.com/zh-tw/aspnet/core/host-and-deploy/linux-nginx)
- [ngx_http_proxy_module](http://nginx.org/en/docs/http/ngx_http_proxy_module.html)
- [proxy_set_header](http://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_set_header)
- [keepalive](http://nginx.org/en/docs/http/ngx_http_upstream_module.html#keepalive)
- [NTLM Authentication](http://nginx.org/en/docs/http/ngx_http_upstream_module.html#ntlm)
- [server Directives](http://nginx.org/en/docs/http/ngx_http_upstream_module.html#server)
- [worker_processes](http://nginx.org/en/docs/ngx_core_module.html#worker_processes)
- [worker_connections](http://nginx.org/en/docs/ngx_core_module.html#worker_connections)
- [error_log](http://nginx.org/en/docs/ngx_core_module.html#error_log)
- [gzip](http://nginx.org/en/docs/http/ngx_http_gzip_module.html)
- [gzip_proxied](http://nginx.org/en/docs/http/ngx_http_gzip_module.html#gzip_proxied)
- [Full Configuration](https://www.nginx.com/resources/wiki/start/topics/examples/full/)
- [KK Bruce：Windows 上的 Nginx 基礎設定](https://blog.kkbruce.net/2018/06/nginx-basic-for-windows-based.html?m=1#.XxwnEZ4vNPY)
