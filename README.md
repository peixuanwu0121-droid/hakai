# HakkaPulse

為都會年輕上班族設計的客語微學習 Web App。以每日 3 分鐘為節奏，提供生活與職場情境卡、客語發音、歌詞互動、通勤安靜模式、跟讀錄音，以及 streak／XP 練習紀錄。介面採手機優先設計，支援 PWA 加入主畫面。

## 專案目錄

```text
HakkaPulse/
├── app/
│   ├── api/
│   │   ├── cards/route.ts          # 課程卡片 API
│   │   ├── preferences/route.ts    # 腔調與提醒偏好 API
│   │   └── progress/route.ts       # 完成課程、更新 XP 與 streak
│   ├── globals.css
│   ├── layout.tsx
│   ├── manifest.json/route.ts      # PWA manifest
│   └── page.tsx                    # 微學習、影音、測驗首頁
├── lib/prisma.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   ├── icon.svg
│   └── sw.js
├── .env.example
├── package.json
├── render.yaml
└── README.md
```

## 本機開發

需求：Node.js 20 或更新版本，以及可連線的 PostgreSQL。

1. 安裝依賴：`npm install`
2. 複製 `.env.example` 為 `.env`，設定 `DATABASE_URL`。
3. 建立資料表：`npx prisma db push`
4. 載入範例內容：`npx prisma db seed`
5. 啟動開發伺服器：`npm run dev`
6. 瀏覽 `http://localhost:3000`。

`npm start` 會先執行冪等種子資料，再啟動 Next.js。頁面在 API／資料庫不可用時仍會顯示內建的課程範例；進度與設定要有資料庫連線才會持久保存。

## GitHub 與 Render 部署

1. 將專案推送至 GitHub repository。
2. 在 Render 選擇 **New → Blueprint**，連結該 GitHub repository。
3. Render 讀取 `render.yaml`，建立 `hakkapulse` Web Service 與 `hakkapulse-db` PostgreSQL，並自動將資料庫連線字串注入 `DATABASE_URL`。
4. 確認 Blueprint 變更並部署。Build command 會執行 `npx prisma generate && npx prisma db push && next build`；啟動時會寫入課程種子資料。
5. 部署完成後開啟 Render 提供的網址，可測試每日卡片、偏好設定、歌詞互動與測驗。

Render Web Service 設定使用 `npm install && npm run build` 建置、`npm start` 啟動。推送到 GitHub 後，Render 會依 Blueprint 設定自動重新部署。注意：Render Free PostgreSQL 有 1 GB 容量限制，建立 30 天後會到期；需要長期保存練習資料時，請在到期前升級為付費方案。詳見 [Render Free 方案說明](https://render.com/docs/free)。

## MVP 說明

- 登入／個人帳號目前以 `DEMO_EMAIL` 環境變數指定的單一示範使用者代表，尚未加入正式註冊、JWT 或多使用者隔離。
- Web Speech API 朗讀使用裝置提供的中文語音作為示範；要使用自然客語語音，請串接客語 TTS 或自行提供 `audioUrl`。
- 媒體播放器及同步歌詞是互動範例。請將示範 YouTube ID 與歌詞替換為已取得授權的客家音樂內容；範例歌詞並非實際歌曲逐字稿。
- 錄音功能會要求瀏覽器麥克風權限並模擬錄音狀態，MVP 尚未上傳音訊或提供語音評分。
- 每日提醒時間目前只儲存偏好；瀏覽器關閉時不會自行推播提醒。
- Service Worker 快取基本頁面以利重訪；動態 API 與外部 YouTube 內容需要網路。

## 技術

Next.js App Router、React、Tailwind CSS、Lucide、Web Audio／MediaRecorder、Prisma ORM、PostgreSQL 與 Render Blueprint。
