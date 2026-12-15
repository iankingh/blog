# Muse 應用

## 範圍

以 main 的 `5b06c53a` 為基礎，修改文章與檢核清單，保留其他工作樹差異。沿用文章路徑、原發布日、點子與來源。此次只寫使用教學，不操作帳號或部署。

## 驗收與查核

| 案例 | 判準與證據 |
| --- | --- |
| 原有內容 | 從原導讀起比對 Git 版本，生成頁面保留 105 個編號、27 段 Prompt 與 123 個原始網址。 |
| 指令邊界 | 生成表格有八列，包含用量開關的兩種寫法。依 [CG-Method](https://cg-method.com/ai/muse-slash-commands/) 區分已見執行畫面與僅有選單描述的指令。停止回覆、取消排程、重開脈絡及刪除資料分開說明。 |
| 空間和隱私 | 空間入口依[自由財經](https://ec.ltn.com.tw/article/breakingnews/5668494)。依 Meta 的[資料控制](https://www.meta.com/zh-tw/help/superintelligence/2225571704857152/)、[連接器](https://www.meta.com/zh-tw/help/superintelligence/1687253048996149/)與[提醒管理](https://www.meta.com/zh-tw/help/superintelligence/1484325780075655/)核對設定及取消操作的影響。 |

## 交班

首輪 `python3 .github/scripts/verify-blog.py` 13 項通過。補充單則訊息刪除與連接器唯讀設定後，以暫存目錄 `muse-app.hL1VmW/final/report.json` 和 `article.log` 為最終驗收依據。未登入 Muse 實測，後續若介面異動應重新核對選單與文件。
