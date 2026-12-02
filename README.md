# 羊肝的作品集

[lambliver.dev](https://lambliver.dev/) 展示羊肝的網站、瀏覽器工具與 Android App。首頁提供精選案例與聯絡入口，專案頁整理背景、實作、畫面與使用方式。

使用 Next.js 16 App Router、React 19 與 Tailwind CSS 4。案例、公開連結與精選順序由 [lib/projects.ts](lib/projects.ts) 管理。

## 本機開發

使用 Node.js 24.x。

```bash
npm ci
npm run dev
npm run lint
npm run build
```

`npm run build` 會先執行 Vitest，再用 webpack 建置。更新案例後可用 `npm run check:project-links` 驗證公開站點、範例與 App 下載入口。Vercel 從 `main` 建置正式站。

[維護指南](docs/README.md) · [開發紀錄](docs/development-retrospective.md)
