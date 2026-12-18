---
title: "Android Studio 第一個專案：模板、SDK 與執行確認"
date: 2020-05-25T10:50:35+08:00
draft: false
categories:
 - "筆記"
tags:
 - "Kotlin"
 - "Android"
toc: true
description: "用 Android Studio 建立第一個專案時，該選 Compose 還是 Views？從範本、Gradle JDK 到模擬器，逐步確認 App 能啟動。"
lastmod: 2026-12-18T20:39:48+08:00
---

用 Android Studio 建立第一個專案時，該選 Compose 還是 Views？從範本、Gradle JDK 到模擬器，逐步確認 App 能啟動。

<!--more-->

適用：Android Studio 建立 Android 專案；原截圖為較早的 Java／Views 流程，現代模板名稱與預設語言可能不同。

## 建立專案

安裝官方 Android Studio 與 SDK，New Project 選擇符合需求的模板。新 Empty Activity 常為 Kotlin+Compose；若跟原 Java/XML 教學，選擇相應 Empty Views Activity，不能把舊 XML 步驟貼到 Compose 模板。

填名稱、package 如 com.example.notelab、儲存位置與 Minimum SDK。minSdk 控制最低裝置 API，compileSdk 控制編譯 API，targetSdk 關係平臺行為與發布要求，三者不可互稱同一個版本。商店政策會變化，釋出前核對官方要求。

## 建置環境

等待 Gradle Sync 完成，保留生成的 wrapper 與 plugin 版本，先用 IDE 建議的相容 JDK，不手動把所有 Gradle、AGP、Kotlin 一起升到 latest。首次下載需網路，錯誤先看具體依賴、代理與 SDK 許可證，不反覆刪 cache。

在 Device Manager 建立與你 CPU 架構相容的 virtual device，下載 system image；也可使用 USB 除錯的真實裝置。虛擬化未啟用或架構不匹配可能導致模擬器不能啟動，與 app 程式碼無關。

## 確認結果

按 Run 選裝置，app 應安裝啟動並顯示模板文字。修改顯示內容為「冒險筆記」後再 Run，確認變化；檢視 Logcat 無應用崩潰。終端用專案的 gradlew/gradlew.bat 執行 assembleDebug，輸出 debug APK 的實際路徑依 module 而定。

真實裝置測試旋轉、字型放大、不同 API 與返回鍵；能在一個模擬器顯示不代表整個兼容範圍。這個入門示例不包含簽名釋出、帳號或權限設計，新功能申請權限需按 Android 版本的行為核對。

## 參考資料

- [Create project](https://developer.android.com/studio/projects/create-project)
- [Gradle JDK](https://developer.android.com/build/jdks)
- [Emulator](https://developer.android.com/studio/run/emulator)
- [Target API policy](https://developer.android.com/google/play/requirements/target-sdk)
- [Download Android Studio and SDK tools  |  Android Developers](https://developer.android.com/studio/)
- [Activity](https://developer.android.com/reference/android/app/Activity)
- [TextView](https://developer.android.com/reference/android/widget/TextView)
- [清單檔案](https://developer.android.com/guide/topics/manifest/manifest-intro)
- [Gradle外掛](https://developer.android.com/studio/releases/gradle-plugin)
- [Configure your build | Android Developers](https://developer.android.com/studio/build#module-level)
- [Create an Android project | Android Developers](https://developer.android.com/training/basics/firstapp/creating-project)
