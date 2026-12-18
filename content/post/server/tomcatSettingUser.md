---
title: "Tomcat Manager：角色、使用者與存取範圍"
date: 2021-03-03T13:33:50+08:00
aliases:
 - "/post/server/tomcatsetinguser/"
draft: false
categories:
 - "筆記"
tags:
 - "AP Server"
 - "Tomcat"
toc: true
description: "登入 Tomcat Manager 出現 401 或 403 時，從使用者設定、manager-gui 角色及網路限制找出原因。"
lastmod: 2026-12-18T23:49:52+08:00
---

登入 Tomcat Manager 出現 401 或 403 時，從使用者設定、manager-gui 角色及網路限制找出原因。

<!--more-->

適用：Tomcat 9 的 MemoryUserDatabase 管理帳號；其他 Realm 需各自身分來源配置。

## 有效 XML 範例

conf/tomcat-users.xml 的 tomcat-users 節點中加入角色和帳號，示意值需要替換為獨立強密碼：

```xml
<tomcat-users xmlns="http://tomcat.apache.org/xml" version="1.0">
  <role rolename="manager-gui"/>
  <user username="CHANGE_ME_USER" password="CHANGE_ME_STRONG_PASSWORD" roles="manager-gui"/>
</tomcat-users>
```

若檔案已有根節點，只加入 role/user，不建立第二個根。原 `<YOUR_USERNAME>` 放在 attribute 內是無效 XML；佔位值應用不含尖括號的字串。密碼含&需 XML 轉義，設定檔不公開或提交秘密。

## 最小角色

manager-gui 提供 GUI 管理；manager-script 提供程式介面，因 CSRF 防護差異避免同一帳號同時給 gui 與 script/jmx。admin-gui 屬 Host Manager，不是所有 Manager 操作的必要角色。

本機訪問 `http://127.0.0.1:8080/manager/html`，重新啟動後應要求認證並顯示應用列表。401 檢查 Realm、帳號與密碼；403 檢查 role 以及 Manager 的 RemoteAddrValve 限制。404 先確認部署包是否含 manager 應用。

## 網路限制與確認

保留 localhost／可信管理網的訪問限制，不為遠端方便刪除 Valve 向公網開放。生產最好經 VPN 或受控管理入口；應用業務使用者不混作管理帳號。確認時只讀取應用列表，避免用撤銷部署的方式測試正式應用程式的管理權限。

若使用外部 Realm 或容器映象的自訂配置，此檔未必是認證來源，先看 server.xml 與日誌再修改。帳號輪替與權限審計屬於維護流程，不是一次建立後永久不管。

## 延伸閱讀

- [區分應用程式與伺服器設定]({{< ref "/post/server/tomcatSetEnvironment.md" >}})

## 參考資料

- [Manager 存取](https://tomcat.apache.org/tomcat-9.0-doc/manager-howto.html)
- [Realm](https://tomcat.apache.org/tomcat-9.0-doc/realm-howto.html)
- [tomcat配置管理員-走後門 - WhyWin - 部落格園](https://www.cnblogs.com/0201zcr/p/6668010.html)
- [如何進入tomcat的管理頁面 - begin27的部落格 - CSDN部落格](https://blog.csdn.net/begin27/article/details/50966261)
