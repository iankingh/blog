# Mermaid 圖表與 Pele

[文件索引](../README.md) · [專案首頁](../../README.md)

文章中的 `mermaid` fenced code block 由站點的 render hook 接入 **Pele 1.13.0**。
圖表配合晝夜主題與容器寬度；原始碼可展開，腳本未載入或個別圖表繪製失敗時仍可閱讀。
只有實際含圖表的文章載入 `static/lib/pele/` 的同源腳本，CSP 與 Goldmark unsafe 不需調整。

重建使用 npm 11.20.0。根目錄的 npm 依賴只用於維護瀏覽器資源，與 `scripts/examples/` 的教學驗證環境分開。
一般 Hugo 建置使用已提交的靜態檔，不需要執行 npm 或連接 CDN。重建固定版本資源：

```bash
npm ci --ignore-scripts
npm run vendor:pele
npm run test:diagrams
```

鎖檔固定套件來源與完整性，vendor 腳本保留 MIT 授權並產生版本與 SHA-256 紀錄。
更新 Pele 時需一起更新版本、鎖檔及靜態檔，再執行完整網站與實際瀏覽器檢查。
圖表檢查已納入 `verify-blog.py`，涵蓋真實文章來源、SVG 識別碼、錯誤隔離與載入失敗的退路。
使用文章見 `content/post/obsidian/obsidian-pele.md`；實作紀錄見 `docs/harness/2026-10-26-pele-obsidian.md`。
