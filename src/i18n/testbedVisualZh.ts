/* Traditional Chinese copy for FactoryTestbedVisual.tsx */

export const testbedVisualZh = {
  "eyebrow": "測試場的運作方式",
  "title": "ASpot、avalon-ai 與 WP：同一個交付測試場",
  "intro": "ASpot、avalon-ai 與 wealth-path-spa 最初都是個人專案。我用它們來驗證：在 token 預算吃緊時，一個獨立開發者能從大型 AI 開發工廠保留哪些做法。",
  "stageTitle": "工廠測試場",
  "description": "以四個步驟呈現的動畫故事。第一步，畫出三個個人專案：拍照景點地圖 ASpot、由 Gemini 擔任各座位的 Avalon 瀏覽器遊戲 avalon-ai，以及 600 個月模擬器 wealth-path-spa。最初使用 Google 程式代理 Jules（Pro 方案每日 100 次 session），福利結束後轉成定期維護流程，再參考開源 Agent 技能套件 pstack 的 AI Factory 做法。第二步，用兩列比較供給：pstack 有大量回報 bug 的真實使用者和充裕的 token 預算，而單人開發者只有少數使用者，額度很快就用完。第三步，用便宜的本機環境、CI 與測試先擋掉壞改動，再讓 Agent 花 token 協助修正與審查，產生的 PR 依 repo 列出。第四步，三種不同架構並排在共用的交付框架上，涵蓋 ASpot 的 Docker，以及三個 repo 共有的 CI、測試與易讀 PR。",
  "phases": [
    {
      "label": "三個個人專案變成一個測試場",
      "caption": "一開始靠 Google 程式代理 Jules（Pro 方案每天 100 次 session），後來這項福利沒了，便改走定期維護流程並研究 pstack（開源 Agent 技能套件）的 AI Factory。"
    },
    {
      "label": "pstack 有、我沒有的東西",
      "caption": "真實使用者整天幫 pstack 找 bug，它也有 token 養一整隊 Agent。我的使用者少、額度又緊，直接照抄只會很快把額度燒光。"
    },
    {
      "label": "先做便宜檢查，最後才花 token",
      "caption": "先靠本機環境、單次 CI 與單元測試把壞改動擋下來，最後才把 token 花在 AI 審查或修正上。"
    },
    {
      "label": "一套可重複使用的交付框架",
      "caption": "三種不同架構——全端地圖 app、狀態機遊戲，以及純前端理財模擬器——全都跑在同一套 CI、測試與易讀 PR 軌道上（ASpot 另含 Docker）。"
    }
  ],
  "canvas": {
    "apps": [
      {
        "name": "ASpot",
        "short": "ASpot",
        "about": "拍照景點地圖，附每張照片的拍法建議",
        "stack": "React/TS, Express, Prisma, PostgreSQL, Docker Compose"
      },
      {
        "name": "avalon-ai",
        "short": "avalon-ai",
        "about": "瀏覽器版 Avalon，AI 座位由 Gemini 擔任",
        "stack": "座位專屬提示詞、確定性規則引擎"
      },
      {
        "name": "wealth-path-spa",
        "short": "wealth-path",
        "about": "FIRE 模擬器，往後推算 600 個月",
        "stack": "完全在瀏覽器端執行"
      }
    ],
    "art": {
      "rules": "規則引擎",
      "income": "被動收入",
      "expenses": "支出",
      "firstMonth": "0",
      "lastMonth": "600 個月",
      "month": "第 {n} 個月"
    },
    "start": {
      "heading": "個人專案",
      "testbed": "一個測試場",
      "methods": "工作怎麼演進",
      "steps": [
        {
          "name": "Jules（Google）",
          "note": "當時 Pro 每天 100 次，福利後停服"
        },
        {
          "name": "定期維護流程",
          "note": "定時巡檢與收斂專案"
        },
        {
          "name": "pstack AI Factory",
          "note": "開源 Agent 技能套件，實測地雷"
        }
      ]
    },
    "gap": {
      "heading": "相同機制，不同補給",
      "headingShort": "相同機制",
      "illustrative": "示意圖，非實測",
      "columns": [
        "真實使用者",
        "Agent",
        "Token 額度"
      ],
      "columnsShort": [
        "使用者",
        "Agent",
        "Token"
      ],
      "rows": [
        {
          "name": "pstack 的工廠",
          "note": "使用者持續回報 bug，Agent 團隊永遠有活可做。",
          "budget": "可養一整隊 Agent"
        },
        {
          "name": "單一開發者",
          "note": "使用者少、回報少，Agent 只好自己找事做。",
          "budget": "額度吃緊"
        }
      ],
      "spent": "額度用完",
      "closing": "直接照抄，只會忙著找沒人回報的 bug，把額度燒光。"
    },
    "checks": {
      "heading": "每次改動要過哪些關卡",
      "stopped": "紅燈：在花 AI token 前就被擋下",
      "stations": [
        {
          "name": "Docker",
          "short": "Docker",
          "note": "Compose, Postgres 15"
        },
        {
          "name": "CI",
          "short": "CI",
          "note": "單次流程，新 push 取消舊的"
        },
        {
          "name": "Tests",
          "short": "Tests",
          "note": "單元與契約測試"
        },
        {
          "name": "Agent",
          "short": "Agent",
          "note": "token 從這裡開始花"
        },
        {
          "name": "PR",
          "short": "PR",
          "note": "由人閱讀"
        }
      ],
      "noTokens": "不花 token",
      "tokens": "token",
      "pulls": [
        [
          {
            "id": "#43",
            "what": "?spot= 連結會開啟正確景點",
            "cut": false
          },
          {
            "id": "#44",
            "what": "所選景點的詳細面板",
            "cut": false
          },
          {
            "id": "#52",
            "what": "註解減 63%，補上精簡文件",
            "cut": true
          }
        ],
        [
          {
            "id": "#6",
            "what": "只有湖中女神持有者知道結果",
            "cut": false
          },
          {
            "id": "#8",
            "what": "刺客與目標驗證修正",
            "cut": false
          },
          {
            "id": "#13",
            "what": "精簡註解，補齊文件與架構紀錄",
            "cut": true
          }
        ],
        [
          {
            "id": "#24",
            "what": "固定分期不再膨脹",
            "cut": false
          },
          {
            "id": "#22",
            "what": "註解減 59%，補文件與 3 份架構紀錄",
            "cut": true
          }
        ]
      ],
      "closing": "便宜的確定性檢查先擋，最後才把 token 花在刀口上。"
    },
    "audit": {
      "heading": "各 repo 交付與共用的內容",
      "verdicts": [
        {
          "status": "全端骨架",
          "body": "React 地圖介面、?spot= 深層連結、Express/Prisma API，以及透過 Compose 啟動的 Postgres 15。"
        },
        {
          "status": "確定性規則",
          "body": "隱藏角色狀態機、依座位隔離的提示詞，以及通過契約測試的遊戲階段。"
        },
        {
          "status": "純前端模擬",
          "body": "600 個月的瀏覽器推估、CSV 匯入，以及固定分期貸款計算。"
        }
      ],
      "harness": "交付框架",
      "rails": [
        "Docker",
        "CI",
        "測試",
        "可讀的 PR"
      ],
      "noDatabase": "不用跑資料庫",
      "closing": "三種不同架構，一套可重複使用的交付框架。"
    }
  }
} as const;
