---
title: "Vagrant：VM 生命週期、SSH 與共享檔案"
date: 2021-03-03T13:45:46+08:00
categories:
 - "筆記"
tags:
 - "vagrant"
toc: true
draft: false
description: "用 Vagrant 建立虛擬機，從挑選 Box 到檢查 SSH 設定與共享檔案，釐清啟動和 provision 的差異。"
lastmod: 2026-12-18T20:39:48+08:00
---

用 Vagrant 建立虛擬機，從挑選 Box 到檢查 SSH 設定與共享檔案，釐清啟動和 provision 的差異。

<!--more-->

適用：Vagrant2、已安裝且支援主機架構的 provider。原 CentOS8／VirtualBox 示例是歷史環境。

## 選擇 Box

先在官方 registry 確認 publisher、OS、版本與 provider。CentOS Linux8 已 EOL，Apple Silicon 也不能預設用 x86 VirtualBox box；需選適合架構的 provider 與 box。本篇不虛構一個保證所有平臺可用的 box 名稱。

Vagrantfile 最小骨架（把 box 換成已核對的實際名稱與版本）：

```ruby
Vagrant.configure("2") do |config|
  config.vm.box = "PUBLISHER/BOX_NAME"
  config.vm.box_version = "VERIFIED_VERSION"
  config.vm.hostname = "note-vm"
  config.vm.network "forwarded_port", guest: 8080, host: 18080, host_ip: "127.0.0.1"
end
```

兩個明確佔位不是待補章節，執行前按平臺選定值。原 public_network 會接主機網路，練習先用 NAT 與 loopback 轉發。

## 操作順序

```bash
vagrant validate
vagrant up
vagrant status
vagrant ssh
vagrant halt
vagrant up
```

validate 只查 Vagrantfile，不下載／啟動；up 建立或啟動 VM，halt 關機但保留磁碟。provision 重新執行供應指令碼，不等於「啟動已存在的 VM」。ssh-config 輸出 Host、Port 與 IdentityFile，不是在建立 SSL 私鑰。

## 檔案與清理

預設專案目錄可能在 guest 的/vagrant 共享，視 provider 與設定確認。原 vagrant-scp 是第三方 plugin，安裝前核對維護與相容性，也可用 ssh-config 配合標準 scp／sftp；SSH host key 與權限仍須處理。

destroy 刪 VM 與 guest 內資料，先複製重要檔案回主機，確認這是自己練習 VM。重新 up 是否能由 Vagrantfile/provision 恢復可用環境才是可重現性的證據，只有 VM 開機不算應用驗收。

## 延伸閱讀

- [從 VS Code 連入虛擬機]({{< ref "/post/developer-tools/vscode/VSCodeUseRemote.md" >}})

## 參考資料

- [Vagrant commands](https://developer.hashicorp.com/vagrant/docs/cli)
- [Vagrantfile](https://developer.hashicorp.com/vagrant/docs/vagrantfile)
- [SSH config](https://developer.hashicorp.com/vagrant/docs/cli/ssh_config)
- [Box選擇](https://developer.hashicorp.com/vagrant/docs/boxes)
- [invernizzi/vagrant-scp: Copy files to a Vagrant VM via SCP.](https://github.com/invernizzi/vagrant-scp)
