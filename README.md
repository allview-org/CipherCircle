# 密圈（CipherCircle）Evaluation Kit 互動沙盒（第一版原型）

靜態網站原型。流程為：① 情境選擇 → ② 本地端上鎖（預錄示意動畫）→ ③ 密態盲測（預錄示意動畫／模擬密態運算）→ ④ 揭曉示範結果（真人可信度報告卡）。

**本目錄尚未部署，也未推送到任何 repo。上線或發布須另經確認。**

對外產品名稱為「密圈（CipherCircle）」。英文名全面使用 **CipherCircle**（單一詞）。

文案為**草案**（密圈文案 Bot v0.2，待主 PMO 人工審核）。介面字串在 `js/copy.js`；對白、步驟微文案與報告卡在 `data/evaluation-kit-scripts.v0.2.json`。畫面中的對話、分數與步驟②③皆為**示範資料／示範值**；上鎖與分析過程為示意動畫。本頁沒有分析追蹤，也沒有外部字型或腳本請求。v1 不開放貼上你自己的對話。目前未提供認證或合規聲明。價格與上線時程尚未公布。本頁不是已上線產品。

頁面頂部固定顯示「內部原型｜文案草稿待審核」。報告卡分數標示「示範值」。

## 目錄結構

```
.
├── index.html
├── css/styles.css
├── js/
│   ├── copy.js         # 介面文案與保守替代句
│   ├── prebaked.js     # 步驟②③示意動畫使用的預先準備亂碼
│   └── app.js          # 流程；對白與報告卡從 data/ 載入
├── data/
│   └── evaluation-kit-scripts.v0.2.json
├── assets/favicon.svg
└── README.md
```

相對路徑引用，沒有打包步驟，也沒有後端。

## 本機預覽

需要以 http（或 https）提供，才能載入 `data/` 裡的 JSON（`file://` 通常不行）。

```bash
cd /path/to/cypher-circle-demo
python3 -m http.server 8080
```

瀏覽器開啟 <http://127.0.0.1:8080/>。

資料夾路徑若仍叫 `cypher-circle-demo`，只是歷史目錄名，不代表對外品名。

可選查詢參數：`?fast=1` 會把示範節奏縮短，僅供檢查畫面，不是對外預設。

## 部署到 GitHub Pages

確認可以發布後，把本目錄作為 repo 根目錄（或 `docs/`），再：

1. 推送到 GitHub（本原型預設不執行這一步）。
2. 在 repo **Settings → Pages**：
   - Source 選 **Deploy from a branch**
   - Branch 選 `main`（或 `gh-pages`），資料夾選 `/`（根目錄）或 `/docs`
3. 儲存後等待 Pages 建置。站台會落在 `https://<user>.github.io/<repo>/`。

請繼續使用相對路徑（本站已如此），不要改成以 `/` 開頭的絕對路徑。

也可改用 GitHub Action `actions/deploy-pages`，同樣不需要 build。

## 部署到 Cloudflare Pages

確認可以發布後：

1. 在 Cloudflare Dashboard 開啟 **Workers & Pages → Create → Pages**。
2. 接上 Git 倉庫，或用 Wrangler 直接上傳本目錄：

   ```bash
   npx wrangler pages deploy . --project-name <project-name>
   ```

3. 建置設定：
   - Build command：留空
   - Build output directory：`/`（專案根目錄）
   - 不需要 Node 版本或套件安裝

4. 自訂網域可之後再加。預設會得到 `*.pages.dev` 網址。

託管方會留下一般存取紀錄。本站不收集你輸入的資料（v1 也沒有貼上對話的欄位）。

## 瀏覽器

現代瀏覽器即可（需支援 `fetch`）。建議用最新版 Chrome、Firefox、Safari 或 Edge。字型使用系統字族，不從外部下載。
