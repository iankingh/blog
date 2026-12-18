# 站內搜尋與分享圖

[文件索引](../README.md) · [專案首頁](../../README.md)

- `layouts/home.searchindex.json`：產生 `/blog/search-index.json`，只收錄公開技術筆記，連 `--buildDrafts` 預覽也排除草稿與作品頁。`layouts/home.localindexes.xml` 另產生既有的 XML 索引，維持 `/blog/searchindexes.xml` 網址。
- 全文搜尋在首次開啟時才載入 JSON，同頁快取並共用載入中的請求；支援標題、標籤與正文，按 `/` 或 `Cmd/Ctrl + K` 開啟、`Esc` 關閉。每批顯示 30 筆，按「顯示更多」後選取下一批首筆，可用方向鍵與 Enter 開啟文章。錯誤可重試，快速輸入或關閉重開不會顯示舊結果；結果保留精簡摘要。
- 搜尋關閉後焦點回到觸發入口，手機導覽內按 `Esc` 關閉則回到選單按鈕。

## 分享圖與摘要

共用 metadata 輸出標準 description、Open Graph 與 Twitter card，摘要與圖片共用來源。`params.sharingImage` 指向 1200×630 的 `static/images/site/ian-java-share.png`；文章可用 `images` 清單中的第一張覆蓋，空清單使用網站預設。支援 static 圖片、文章 bundle 圖片與外部 URL；外部圖不會填入未知的尺寸或 MIME。

分享圖腳本讀取 [營地插畫](../../static/images/site/rpg-camp.svg)，將組合後的向量圖寫入 [.github/assets/ian-java-share.svg](../../.github/assets/ian-java-share.svg)，再產生網站使用的 PNG。安裝 `sharp` 後可執行下列命令。

```bash
node scripts/tools/create-share-card.mjs
# 也可傳入已安裝的 sharp package 絕對路徑，無需在 Hugo 專案安裝套件
node scripts/tools/create-share-card.mjs /path/to/node_modules/sharp
```
