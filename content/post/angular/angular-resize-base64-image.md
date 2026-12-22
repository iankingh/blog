---
title: "Angular 圖片縮放：Canvas 與型別化 Service"
date: 2021-03-12T09:28:08+08:00
categories:
 - "筆記"
tags:
 - "Angular"
 - "Base64"
toc: true
draft: false
description: "在瀏覽器等比例縮小 Base64 圖片，練習計算寬高、處理圖片載入失敗與 Canvas 無法取得繪圖環境的情況。"
lastmod: 2026-12-22T19:58:26+08:00
---

在瀏覽器等比例縮小 Base64 圖片，練習計算寬高、處理圖片載入失敗與 Canvas 無法取得繪圖環境的情況。

<!--more-->

適用：Angular 20。若專案使用 NgModule，請先確認元件宣告與模組匯入位置。

## 可重用 service

適用瀏覽器 DOM，不可直接在 SSR 執行。新增 image.service.ts：

```typescript
import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class ImageService {
  resize(src: string, maxWidth: number, maxHeight: number): Promise<string> {
    if (!(Number.isSafeInteger(maxWidth) && Number.isSafeInteger(maxHeight) && maxWidth > 0 && maxHeight > 0)) {
      return Promise.reject(new Error('尺寸必須為正數，且為整數像素'));
    }
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        try {
          const { naturalWidth: width, naturalHeight: height } = image;
          if (!width || !height) throw new Error('圖片沒有有效尺寸');
          const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(width * ratio));
          canvas.height = Math.max(1, Math.round(height * ratio));
          const context = canvas.getContext('2d');
          if (!context) throw new Error('無法建立Canvas');
          context.fillStyle = '#fff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const url = canvas.toDataURL('image/jpeg', 0.85);
          if (!url.startsWith('data:image/jpeg;base64,')) throw new Error('無法輸出 JPEG');
          resolve(url);
        } catch (error) { reject(error); }
      };
      image.onerror = () => reject(new Error('圖片載入失敗'));
      image.src = src;
    });
  }
}
```

注入 `ImageService` 後，用 `await service.resize(dataUrl, 100, 100)` 取得圖片網址，指定給 `img.src`。最大寬高以正整數像素表示，傳入 0 或 0.5 時應進入 `catch`。以 200×100 圖測試應為 100×50，50×50 圖保持 50×50；此例不放大。JPEG 不支援透明，先鋪白底。

## 限制與確認

這是畫素縮放與重新編碼，不保證檔案更小；大型 base64 與 Canvas 會佔記憶體，檔案傳輸可考慮 toBlob。遠端圖未允許 CORS 時 canvas 可能被汙染而無法匯出，應由合法來源或本機 File 資料測試，不繞過瀏覽器限制。

手機相片的 EXIF 方向、色彩與 HEIC 格式另需測，不能把可載入 JPEG 的示例稱為所有格式轉換器。驗證輸出 MIME、寬高、背景與視覺品質，同時測無效 src 和尺寸錯誤。

## 延伸閱讀

- [處理 HEIC 圖片的轉檔與錯誤]({{< ref "/post/javascript/Heic2any.md" >}})

## 參考資料

- [Canvas toDataURL](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [Canvas CORS](https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/CORS_enabled_image)
- [typescript - how to resize base64 image in angular - Stack Overflow](https://stackoverflow.com/questions/56967991/how-to-resize-base64-image-in-angular)
- [angular7中實現圖片上傳、圖片壓縮、圖片裁剪功能_yw00yw的部落格-CSDN部落格](https://blog.csdn.net/yw00yw/article/details/90450000)
