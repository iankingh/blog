---
title: "VS Code Remote SSH：連線、遠端資料夾與 Vagrant"
date: 2021-02-08T11:11:01+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Remote"
 - "Visual Studio Code"
toc: true
description: "用 VS Code Remote SSH 開啟遠端專案，確認擴充套件在哪裡執行，並從 Vagrant 取得連線設定。"
lastmod: 2026-12-22T20:07:04+08:00
---

用 VS Code Remote SSH 開啟遠端專案，確認擴充套件在哪裡執行，並從 Vagrant 取得連線設定。

<!--more-->

適用：VS Code Remote-SSH 與受支援遠端 OS；先能用標準 SSH 成功登入。

## SSH 設定

建立合法可測的 Linux 主機與一般帳號，在 `~/.ssh/config` 加入以下範例。請換成實際的主機、帳號、連接埠和金鑰路徑。

```sshconfig
Host note-lab
    HostName 192.0.2.10
    User developer
    Port 22
    IdentityFile ~/.ssh/note_lab_key
    IdentitiesOnly yes
```

192.0.2.10 是文件專用地址，不是實際可連線 VM。先用 `ssh -G note-lab` 印出套用設定後的 `hostname`、`user`、`port` 與 `identityfile`，這一步不會登入主機。確認設定後執行 `ssh note-lab`，核對主機指紋。看到遠端 shell 後再進入 VS Code。私鑰限制權限、不上傳 repo；passphrase 與 ssh-agent 可依團隊策略配置。

## VS Code 接線

安裝 Microsoft Remote-SSH，命令面板執行 Remote-SSH: Connect to Host，選擇 note-lab。首次會在遠端安裝匹配的 VSCode Server，需網路／磁碟／支援 OS。Open Folder 選遠端專案，左下連線狀態和終端 hostname 應為遠端。

部分 extension 在本機、部分在 remote，按照 extension 職責安裝，不假設本機 JDK／Node 會用於遠端 build。在遠端終端執行該專案 build、編輯一個測試檔確認實際儲存位置。

## Vagrant 與排錯

在 Vagrant 專案執行`vagrant ssh-config`取得實際 HostName、Port 與 IdentityFile，再複製成 SSH 別名；它不會建立 SSL 私鑰。VM 重建可能改變 key／port，要重新核對配置。

若連線失敗，對照 Remote-SSH 輸出與 `ssh -v note-lab` 的日誌，找出失敗的是網路連線、身分驗證還是 VS Code Server 安裝。分享日誌前先移除帳號、內部主機名稱和金鑰路徑。舊 CentOS 系統可能不滿足當前 server 的 glibc／庫要求，依官方支援矩陣升級或採用適合的環境，不盲目裝相容補丁。

埠 forward 用於本地檢視遠端服務時限制 loopback，未要求分享就不公開。結束 close remote connection，別把本機目錄／remote 目錄混作同一工作樹。

## 延伸閱讀

- [管理 Vagrant 虛擬機]({{< ref "/post/devops/vagrant.md" >}})

## 參考資料

- [Remote SSH](https://code.visualstudio.com/docs/remote/ssh)
- [Remote troubleshooting](https://code.visualstudio.com/docs/remote/troubleshooting)
- [Vagrant ssh-config](https://developer.hashicorp.com/vagrant/docs/cli/ssh_config)
- [Remote - SSH](https://code.visualstudio.com/docs/remote/remote-overview)
- [ssh client](https://code.visualstudio.com/docs/remote/troubleshooting#_installing-a-supported-ssh-client)
- [vscode remote vagrant ssh](https://code.visualstudio.com/blogs/2019/07/25/remote-ssh)
- [使用VSCode Remote透過 SSH 進行遠端開發 - HackMD](https://hackmd.io/@brick9450/vscode-remote)
