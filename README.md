# 小滿手作蛋糕 Siu Mun Patisserie — 靜態網站專案說明

純 HTML / CSS / JavaScript 製作的三頁式香港特色蛋糕小店網站，無需任何編譯工具（無 React / Node.js 依賴），可直接上傳至 Vercel 並綁定自訂域名。

## 檔案結構

```text
siu-mun-patisserie/
├── index.html          # 首頁（品牌主張、精選蛋糕、預訂流程）
├── products.html       # 產品頁（6 款特色蛋糕、分類篩選、預訂須知）
├── about.html          # 自我介紹（主理人故事、食材介紹、大角咀自取資訊）
├── css/
│   └── style.css       # 全站共用的響應式樣式表
├── js/
│   └── main.js         # 手機選單、產品篩選、GTM dataLayer 事件追蹤
├── images/             # 蛋糕與店面實拍圖片
├── sitemap.xml         # 搜尋引擎網站地圖
├── robots.txt          # 爬蟲規則
└── vercel.json         # Vercel 部署與靜態資源快取設定
```

---

## 上線前 3 項必改設定

### 1. 換成你的真實 WhatsApp 電話號碼
在整個資料夾全域搜尋 `8526542xxxx` 及 `6542-xxxx`，替換成你的實際 8 位香港電話號碼（例如 `85265421234`）。

### 2. 換成你的自訂網址（SEO / Canonical / Sitemap）
在 `index.html`、`products.html`、`about.html`、`sitemap.xml` 及 `robots.txt` 內，全域搜尋：
`https://www.siumunpatisserie.hk`
並替換成你綁定到 Vercel 的正式網址（例如 `https://www.yourbakery.hk`）。

### 3. 接駁 Google Tag Manager (GTM) 與 GA4 `whatsapp_click` 事件
1. 在 `index.html`、`products.html`、`about.html` 的 `<head>` 與 `<body>` 開頭，將 `GTM-XXXXXXX` 換成你的 GTM 容器 ID。
2. 所有 WhatsApp 落單連結均已透過 `js/main.js` 自動推送以下事件至 `window.dataLayer`：
   ```javascript
   {
     event: "whatsapp_click",
     ga4_event_name: "whatsapp_click",
     button_location: "products_grid", // header_cta / hero_cta / home_featured_card / products_grid / floating_button / footer
     product_name: "宇治焙茶麻糬巴斯克",
     product_price_hkd: "268",
     page_path: "/products.html",
     page_title: "...",
     link_url: "https://wa.me/..."
   }
   ```
3. **GTM 後台設定建議**：
   - 新增「觸發條件 (Trigger)」：類型選 **自訂事件 (Custom Event)**，事件名稱填 `whatsapp_click`。
   - 新增「代碼 (Tag)」：類型選 **Google Analytics：GA4 事件**，事件名稱填 `whatsapp_click`，並可選擇性新增資料層變數 `button_location` 及 `product_name` 作為事件參數。

---

## 部署至 Vercel 步驟
1. 將整個 `siu-mun-patisserie` 資料夾推上 GitHub Repository（或直接於本機執行 `npx vercel`）。
2. 登入 [Vercel](https://vercel.com/) → **Add New Project** → 匯入你的 Repository。
3. Framework Preset 保持 **Other**，Build Command 留空，Output Directory 留空（根目錄即可），按 **Deploy**。
4. 於 Project 的 **Settings → Domains** 加入你的自訂網址，並按指示於域名商設定 DNS（`A` 或 `CNAME` 記錄）即可完成。
