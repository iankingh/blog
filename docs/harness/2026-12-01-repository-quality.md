# 專案授權、留言與 Python 品質檢查

## 需求與範圍

完善 GitHub 專案門面，說明自有程式碼、文章與第三方素材的再利用條件。文章和留言板由讀者主動載入 Disqus。PR 使用固定版本的 Ruff 檢查驗證腳本，並以 mypy 檢查統一驗證入口。

## 驗收與交班

- 以 main 的 `f89de274` 及既有搜尋與分頁工作樹為基準。GitHub About 已回讀確認簡介、正式網址與七個 topics。
- 根目錄 LICENSE、README 與文章頁尾說明授權範圍。上游 Pele 與 Hugo NexT 的授權全文留在原處。
- 文章沿用 Disqus 的網址對應，留言板使用 `ian-blog-guestbook`。網路失敗可重試；回應緩慢時可等待或重整。若日後評估 giscus，需先確認舊留言的閱讀入口、文章與 Discussion 對應方式，以及讀者使用 GitHub 帳號留言的需求。
- 驗證證據置於暫存目錄 `blog-quality.CU5aUJzJ`。網站統一驗證見 `final/report.json`，Python 靜態檢查見 `ruff.log`、`mypy.log`。Chromium 的手機、桌面與第三方請求攔截結果記錄於 `browser.json`。瀏覽器測試使用本機產物與可控制的 Disqus 回應。
- 本機以 Hugo Extended 0.168.0 執行 13 項網站檢查，其中包含 63 個 Python 單元測試。CI 固定 Hugo 0.167.0。另用 JDK 25 重跑六篇 Java 入門範例、IP 與 Git 匯出，以及 Fred 兩篇筆記的 Java 和 Node.js 案例；結果見同目錄的 `basic.json` 與 `fred.json`。
- 保留 GitHub Pages。未來如需換主機，先在預覽環境完成下列驗收，再決定切換。

## 主機遷移驗收條件

| 項目 | 通過條件 |
| --- | --- |
| HTTP 回應標頭 | 對首頁、文章、分頁與 404 實際發出 HTTP 請求，確認回應帶有預期的 CSP，包括禁止其他網站嵌入時使用的 `frame-ancestors 'none'`。從另一個來源用 iframe 載入頁面，瀏覽器應阻擋嵌入。 |
| 既有 CSP 與功能 | 沿用現有資源來源限制。瀏覽器可載入同源 CSS、搜尋與圖表；Disqus 僅在點擊後載入。預覽站避免連到正式留言串或寫入正式流量統計。 |
| 網址、索引與分享 | 在 `/blog/` 驗證文章原路徑、分頁錨點、圖片、搜尋索引、RSS 與 sitemap。檢查 canonical、分享網址和留言識別均對應預定正式網址。若變更網域，逐一抽查舊連結可到達同篇文章。 |
| 切換與回復 | 用同一來源提交執行網站統一驗證；保留上一版可用的 Pages 產物與切回方式。預覽實測通過並確認正式網域後，再安排發布。 |

Cloudflare Pages 的靜態回應支援 `_headers`。驗收以實際 HTTP 回應和瀏覽器結果為準。[Cloudflare Pages 標頭文件](https://developers.cloudflare.com/pages/configuration/headers/)
