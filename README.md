# 行業探索教材

這是可直接部署到 GitHub Pages 的靜態網站。根網址會前往 `catalog.html` 行業目錄；半導體教材位於 `chip.html`，其他行業教材則由目錄進入。不需要網站伺服器程式或建置步驟。

## 程式結構

- `modules/reading-map.js`、`reading-map.css`：目錄、入門、發展、深入及學科共用的圖解和章節切換。原有章節與引用仍以網址片段定位，同頁切換保留當次操作和答題。
- `modules/inline-industry-diagram.js`、`data/diagram-*.js`：37 個入門頁的原地圖解動畫。每個行業指定自己的流程、分支或回饋循環；太陽能圖可切換日照。
- `modules/chip-packaging-game.js`：晶片第 09 步的封裝試玩。開始後才載入 3D 模型，無法使用 WebGL 2 時使用相同的 2D 組裝題。Three.js 的版本與授權放在 `vendor/three-r183/`。

- `data/industries.json`：已上線行業的導覽清單；同步與檢查工具共用這份清單。
- `data/taxonomy.json`：目錄的教學大類與子類；一個行業可列於多個子類。
- `modules/industry-progress.js`、`learning-path.js`：記錄並顯示三層學習路線的完成狀態。
- `modules/theme.js`：主題設定和切換；由 `studio-shell.js` 或 `catalog-theme.js` 接入各頁。
- `modules/sector-practice.js`、`sector-practice.css`：一般工序可將圖中物件拖到目標，或以按鈕選取物件和目標。操作位置控制圖形變化，放錯位置不記錄完成，演示可獨立播放。
- `modules/sector-physical-motion.js`、`modules/sector-material-motion.js`、`modules/sector-visuals.js`：繪製工序內的物料、工具和資料變化。
- `modules/solar-assembly-practice.js`：太陽能第 04 步的裝片、接線與加保護層練習。
- `data/challenges-*.js`、`modules/industry-challenge-lab.js`、`industry-challenge.css`：每個入門工序的常見錯誤、可觀察後果及修正挑戰。太陽能第 04 步用獨立工作台，以測試燈顯示指定串聯路徑未閉合或接通的結果。
- `modules/sector-interactions.js`、`sector-scenario-motion.css`：36 個行業的特色情境可在圖上組裝、排序、選路或調整條件。
- `modules/chip-micro-lab.js`：晶片十步可拖動工具或零件，並提供滑桿、按鈕和示範。光刻在顯影後記錄完成。
- `modules/development-render.js`：行業發展專題的畫面；`development-app.js` 負責互動。
- `data/perspectives-first.js`、`data/perspectives-second.js`：各行業商業模式、運作關係和決策情境；`modules/industry-perspectives.js` 與 `perspectives.css` 負責呈現及互動。
- `data/angles-*.js`：各行業七個觀察角度；`modules/industry-angles.js` 和 `industry-angles.css` 負責呈現，來源連結為相關背景資料。
- `data/angle-cases-*.js`：各角度的延伸解說、具日期的真實案例、解讀及原始來源。
- `data/advanced-angle-data.js`、`modules/industry-advanced-angles.js` 和 `advanced-angles.css`：在七個基礎角度之後，為每個行業加入八個進階角度。每張卡有客戶旅程、價值鏈、地理基礎設施、人才、標準、生命週期、資本週期或數據治理問題、2–4 個指標、三門學科連結、具日期的 HTTPS 原始案例及假設取捨練習。重用的真實事件會標為背景素材，來源未必直接回答本角度的所有問題；晶片的標準及倫理角度使用直接相關來源。
- `data/human-perspectives.js`、`modules/industry-human-perspective.js` 和 `human-perspective.css`：每個行業的第九角度「人的角度」，用使用者／客戶、前線工作者、受影響社區及未被服務群體四類人物，沿五步旅程互動閱讀；每類人物各有一宗具日期、地區、限制及 HTTPS 原始來源的案例。
- `subjects.html`、`subjects-app.js`、`subjects.css` 和 `data/subjects-*.js`：從中學基礎至大學概念及專業實務入門的行業學科教材；每個行業三門學科，各層包含核心知識點、例子及練習。
- `quiz-ui.js`：共用測驗介面，由各頁傳入題目及推薦資料。
- `deep-data/<ID>.js`、`deep-app.js` 和 `deep.css`：各行業的深入教材資料與共用頁面；行業資料、資料來源和圖解分開維護。
- 各行業資料夾的 `data.js`、`development.js` 和 `company-data/`：教材、發展和公司內容；半導體教材在根目錄的 `chip.html`，是既有例外。
- `scripts/`：同步行業側欄及檢查資料、頁面與資源；`tests/`：互動測試。

模組以一般瀏覽器腳本載入，HTML 中的載入次序是必要的。這維持靜態網站的使用方式，並非 JavaScript ES modules；教材資料仍使用各頁的資料物件。

## 檢查與維護

安裝 Node.js 後，執行 `npm ci` 安裝測試依賴，再執行 `npm test`。瀏覽器排版、鍵盤焦點及跳題另用 `npm run test:browser` 檢查（本機使用 Chrome；GitHub Actions 會安裝 Chromium）。發布工作流程會先執行兩組測試，成功後才部署。修改行業清單後，可執行 `npm run nav:sync` 更新靜態側欄，再執行測試。完整新增步驟見 [新增行業的維護方法](docs/新增行業.md)。

修改教學分類後執行 `npm run taxonomy:sync` 更新目錄；一個行業的側欄主要分類須與目錄中的其中一個大類一致。學習者答完該層測驗並查看成績後，完成狀態才記在瀏覽器本機；不保存答案或分數，不會跨裝置同步。可在頁尾清除本機所有行業的進度。

學科練習採自行展開答案，與三層行業測驗的完成狀態分開，不記錄學科答案或成績。學科頁需透過 HTTP 載入行業清單；本機預覽應使用 HTTP 伺服器，GitHub Pages 則可直接使用。

公司消息和來源是附查閱日期的靜態內容，需定期人工核實更新。`work/` 下的舊整合工具是一次性工作檔，不應重跑。
