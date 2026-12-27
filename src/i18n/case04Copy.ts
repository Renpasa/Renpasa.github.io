/* Bilingual EN + Traditional Chinese copy for Case 04 (ASpot · avalon-ai · WP). */

export const case04En = {
  "demo": {
    "apps": {
      "eyebrow": "Try in the browser",
      "title": "Try ASpot, avalon-ai, and WP directly",
      "intro": "avalon-ai and wealth-path-spa are actual static builds from their repos; ASpot is a standalone offline frontend showcase with AI-generated sample photos (the full React + Google Maps + Express/Postgres stack lives in the repo).",
      "chooseLabel": "Choose a testbed project",
      "originLabel": "Why I originally built it",
      "tryLabel": "What you can try in this browser demo",
      "infraLabel": "Docker, CI/CD & PR receipts",
      "openDemo": "Open full-screen demo",
      "showInline": "Preview interactive demo here",
      "hideInline": "Hide inline preview",
      "viewRepo": "View public GitHub repo",
      "items": [
        {
          "id": "aspot",
          "tab": "ASpot",
          "tag": "Offline UI showcase · Public repo",
          "title": "ASpot: Taiwan photo-spot map (Express, PostgreSQL, Prisma & Docker Compose in repo)",
          "origin": "I like photography and wanted a map showing framing references and golden-hour timing when visiting a new spot.",
          "tryNote": "Standalone offline UI showcase built for this portfolio with AI-generated sample Taiwan photos (no fake user stats). Click map pins, toggle Rule-of-Thirds grids, copy ?spot=<id> deep links, or drop a custom pin; the full React + Google Maps + Express/Postgres codebase lives in the public repo.",
          "demoBadge": "Offline UI showcase · AI-generated sample photos · Full stack in repo",
          "inlineHeader": "Inline preview · ASpot offline UI showcase (AI-generated sample photos)",
          "receipts": [
            "docker-compose.yml: spins up postgres:15-alpine with persistent volume for local Express + Prisma API development.",
            "GitHub Actions main.yml: parallel backend-checks (prisma generate + Jest + build) and frontend-checks (ESLint + Vite build).",
            "PR #40, #43, #44, #52: untracked committed Vite cache, added ?spot=<id> deep-link sync + Copy link + detail sidebar, and trimmed code comments by 63% while adding concise docs."
          ]
        },
        {
          "id": "avalon",
          "tab": "avalon-ai",
          "tag": "Actual static build · Public repo",
          "title": "Avalon AI: multiplayer social deduction with seat-scoped AI",
          "origin": "I enjoy playing Avalon with friends, so wiring AI players into the table was a fun excuse to build a deterministic hidden-role state machine.",
          "tryNote": "Actual repo build. Enable Developer Mock Mode on the start screen (no API key needed) to inspect strict turn phases, Lake of the Lady private checks, and assassination-before-good-victory rules.",
          "demoBadge": "Actual static build · Enable Mock Mode (no API key needed)",
          "inlineHeader": "Inline preview · avalon-ai (turn on Developer Mock Mode to play with zero API key)",
          "receipts": [
            "GitHub Actions ci.yml: Node 24 + pnpm build + deterministic game-loop contract tests (concurrency cancel-in-progress).",
            "PR #6 & #8: enforced Lake of the Lady holder permissions, private inspection boundaries, and assassin/target validation fixes.",
            "PR #4 & #13: assassination-before-good-victory regression tests, comment cleanup with concise docs/ADRs, and CI config noting 4 remaining lint errors."
          ]
        },
        {
          "id": "wp",
          "tab": "wealth-path-spa",
          "tag": "Actual static build · Client-only SPA",
          "title": "Wealth Path (WP): 600-month personal finance & FIRE simulator",
          "origin": "Built as a focused single-page tool to import CSV assets and cashflows and run 600-month projections in localStorage with zero backend.",
          "tryNote": "Actual repo build with synthetic sample data. Adjust income, expenses, loan installments, and return assumptions across 600 months directly in the browser.",
          "demoBadge": "Actual static build · Runs locally in browser (synthetic sample data)",
          "inlineHeader": "Inline preview · wealth-path-spa (600-month FIRE simulator, 100% client-side)",
          "receipts": [
            "PR #24 (domain bug fix): stopped fixed-amount loan installments from erroneously growing with annual inflation.",
            "PR #23: deduplicated GitHub Actions ci.yml (Node 22, lint + build + Vitest) with concurrency groups so every change runs once.",
            "PR #22: trimmed code comments by 59% and added concise docs plus three architecture decision records (client-only localStorage, 600-month model) with no behavior change."
          ]
        }
      ]
    }
  }
} as const;

export type Case04Copy = typeof case04En;

export const case04Zh: Case04Copy = {
  "demo": {
    "apps": {
      "eyebrow": "直接在瀏覽器試用",
      "title": "直接試用 ASpot、avalon-ai 與 WP",
      "intro": "avalon-ai 與 WP 是專案本身的靜態建置版；ASpot 則是為了離線展示重做的前端示範（照片為 AI 生成示意圖，完整 React + Google Maps + Express/Postgres 架構在 repo 裡）。",
      "chooseLabel": "選擇一個測試專案",
      "originLabel": "最初為什麼要做它",
      "tryLabel": "這個瀏覽器 Demo 可以試什麼",
      "infraLabel": "Docker、CI/CD 與 PR 佐證",
      "openDemo": "全螢幕開啟 Demo",
      "showInline": "在此預覽互動 Demo",
      "hideInline": "收合內嵌預覽",
      "viewRepo": "查看公開的 GitHub repo",
      "items": [
        {
          "id": "aspot",
          "tab": "ASpot",
          "tag": "離線前端示範 · 公開 repo",
          "title": "ASpot：台灣拍照景點地圖（repo 含 Express、PostgreSQL、Prisma 與 Docker Compose）",
          "origin": "我喜歡攝影，希望造訪新景點時，地圖上就能看到構圖參考與黃金時刻時間。",
          "tryNote": "為本網站離線展示重做的前端示範（6 張台灣景點與人像為 AI 生成示意圖，不含假帳號與假讚數）。可點選地圖標記、開關三分法格線、複製 ?spot=<id> 連結或新增地標；完整 React + Google Maps + Express/Postgres 原始碼在公開 repo。",
          "demoBadge": "離線前端示範 · AI 生成示意圖 · 完整全端在 repo",
          "inlineHeader": "內嵌預覽 · ASpot 離線前端示範（AI 生成示意圖）",
          "receipts": [
            "docker-compose.yml：啟動帶持久化 volume 的 postgres:15-alpine，供本機 Express + Prisma API 開發使用。",
            "GitHub Actions main.yml：平行執行 backend-checks（prisma generate + Jest + build）與 frontend-checks（ESLint + Vite build）。",
            "PR #40、#43、#44、#52：取消追蹤誤提交的 Vite 快取、加入 ?spot=<id> 深層連結同步、複製連結與詳情側邊欄，並將程式碼註解減少 63%、補上精簡文件。"
          ]
        },
        {
          "id": "avalon",
          "tab": "avalon-ai",
          "tag": "專案實建靜態版 · 公開 repo",
          "title": "Avalon AI：為每個座位隔離 AI 的多人社交推理遊戲",
          "origin": "我很喜歡跟朋友玩 Avalon，所以把 AI 玩家接進牌桌，剛好拿來做一套確定性的隱藏角色狀態機。",
          "tryNote": "專案本身的靜態建置版。開始前請先勾選「啟用開發者 Mock 模式」（完全不需要 API key），即可體驗回合階段、湖中女神私密查驗與「好人陣營勝利前先觸發刺殺」規則。",
          "demoBadge": "專案實建版 · 勾選開發者 Mock 模式即可玩（不需 API key）",
          "inlineHeader": "內嵌預覽 · avalon-ai（請先啟用開發者 Mock 模式，不需 API key）",
          "receipts": [
            "GitHub Actions ci.yml：Node 24 + pnpm build + 確定性的遊戲迴圈契約測試（concurrency 設定為 cancel-in-progress）。",
            "PR #6 與 #8：強制落實湖中女神持有者權限、私人查驗資訊邊界，以及刺客與目標驗證修正。",
            "PR #4 與 #13：補上「好人勝利前先刺殺」回歸測試、精簡註解並補齊文件與架構決策紀錄；CI 設定檔註明還有 4 個 lint 錯誤待清。"
          ]
        },
        {
          "id": "wp",
          "tab": "wealth-path-spa",
          "tag": "專案實建靜態版 · 純前端 SPA",
          "title": "Wealth Path（WP）：600 個月的個人理財與 FIRE 模擬器",
          "origin": "作為專注的單頁工具打造，可匯入 CSV 資產與現金流，並在 localStorage 中進行 600 個月的推估，完全不需要後端。",
          "tryNote": "專案本身的靜態建置版（使用合成範例資料）。即時調整收入、支出、貸款分期與報酬假設，在瀏覽器端跑完 600 個月推估。",
          "demoBadge": "專案實建版 · 瀏覽器本機執行（合成範例資料）",
          "inlineHeader": "內嵌預覽 · wealth-path-spa（600 個月 FIRE 模擬器，100% 純前端）",
          "receipts": [
            "PR #24（業務邏輯 bug 修正）：讓固定金額的貸款分期不再因年度通膨而錯誤增加。",
            "PR #23：以 concurrency groups 替 GitHub Actions ci.yml（Node 22、lint + build + Vitest）去重，確保每次變更只執行一次。",
            "PR #22：程式碼註解減少 59%，補上一套精簡文件與三份架構決策紀錄（純前端 localStorage、600 個月模型），產品行為不變。"
          ]
        }
      ]
    }
  }
} as unknown as Case04Copy;
