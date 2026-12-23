# 迪露露大飯店語言檔

繁體中文用 `zh-TW.json`，英文、日文、韓文分別用 `en.json`、`ja.json`、`ko.json`。缺漏的翻譯會逐條回退到繁中。檔案皆為 UTF-8。

## 翻譯交接

複製繁中檔，保留區域名稱、鍵名和 `note`，只改 `text`。也能交付部分分組，每個鍵只填字串值。鍵名固定，新增內容請給新鍵，勿依次序重新編號。

- `note` 註明畫面、說話者與排版限制。數字鍵如 `line_012` 是固定識別碼。
- 請保留所有半形大括號變數，如 `{name}`、`{count}`、`{time}`、`{title}`。可調整順序。空字串、缺鍵、變數數量或拼字不符時會顯示對應繁中。使用純文字，不加 HTML。
- `tapeVoice` 的每個鍵對應一段有起訖時間的字幕。五卷依序為 laundry、brick、sea、night、roof。語音檔與字幕獨立。
- `radio` 內以 `_original` 結尾的是既有英文廣播稿，供比對原聲。畫面字幕使用 `_caption`。介紹哈瓦那先生的繁中字幕請改 `zh-TW.json` 的 `radio.hotel_1_caption.text`，飯店名為「迪露露大飯店」。重新打包後請執行 `node tests/locales.mjs` 確認仍讀取此鍵。哈瓦那對白另見 havana、pa、dream。
- 薇拉的異象沿用內部代號 `preserve`。電梯模型程式 `vera.js` 沒有玩家文字。查找 `stamp.preserve_name`、`stamp.preserve_place`、`havana.hint_preserve`、`cards.preserve_title`、`cards.preserve_intro`。
- 暱稱「測試」是遊戲的測試存檔口令。公開留言的欄名與是否隱藏等資料判斷也維持原值。
- `share` 控制網頁標題與分享資訊。未執行 JavaScript 的外部爬蟲只讀取 index.html 預填的繁中資料及 og.jpg。各語言若要不同社群預覽，需要另備靜態入口或伺服器輸出。
- 圖中文字、影片、語音與音樂請看 [media-inventory.md](media-inventory.md)。

## 測試

透過 HTTP 開啟遊戲，網址可加 `?lang=en`、`?lang=ja`、`?lang=ko` 或 `?lang=zh-TW`。支援的網址參數優先，其次是瀏覽器記住的設定，首次預設繁中。選單會同步更新現有的 lang 參數，保留其他參數與片段。若瀏覽器禁止儲存，當次仍可切換。

在專案根目錄以 Node 執行 `node tests/locales.mjs`、`node tests/angu.mjs`、`node tests/vera.mjs`。測試會核對鍵名、參數、繁中預設、卡帶時間、成就和既有存檔行為。
