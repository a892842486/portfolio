# Bamu 個人作品集

以 HTML、CSS 與原生 JavaScript 製作的純靜態繁體中文作品集，沒有後端或套件建置流程。作品資料取自 `reference/seeds.rb`；原始圖片保存在 `reference/images/`，網站使用的副本放在 `assets/images/`。

## 本機預覽

可以直接用瀏覽器開啟 `index.html`，或在專案根目錄啟動任一靜態檔案伺服器，例如：

```sh
python -m http.server 8000
```

接著瀏覽 `http://localhost:8000`。

## 建置與部署

本專案沒有編譯步驟。將 `index.html`、`styles.css`、`script.js` 與 `assets/` 一起部署至靜態網站平台即可。

GitHub Pages：把專案推送至 GitHub，進入 **Settings → Pages**，選擇部署來源分支與根目錄（或 `/docs`，若將整站放在該資料夾），儲存後等待 Pages 發佈。所有網站資源皆使用相對路徑，可由專案根目錄部署。

## 資料補充

作品展示順序依目前提供的實際完成順序排列。Reading Blog 以 Bamu Portfolio 的延伸功能呈現，不另計作品數。星星晚安與富甲天下3骰子賭場的卡片使用 `assets/images/star-game.webp` 與 `assets/images/fujia-casino.webp`；若檔案未提供，會顯示作品截圖佔位樣式。
