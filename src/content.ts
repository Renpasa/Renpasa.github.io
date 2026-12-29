export type Locale = "en" | "zh";

export interface NavCopy {
  home: string;
  work: string;
  research: string;
  contact: string;
  menu: string;
  skip: string;
  switchToZh: string;
  switchToEn: string;
}

export interface HeroCopy {
  eyebrow: string;
  name: string;
  title: string;
  body: string;
  primary: string;
  thesisCta: string;
  secondary: string;
}

export interface WorkCard {
  index: string;
  label: string;
  title: string;
  summary: string;
  evidence: string;
  cta: string;
  href: string;
}

export interface WorkCopy {
  label: string;
  cards: WorkCard[];
}

export interface ResearchItem {
  tag: string;
  title: string;
  body: string;
  href?: string;
  cta?: string;
}

export interface ResearchCopy {
  label: string;
  badge: string;
  items: ResearchItem[];
  disclaimer: string;
}

export interface ContactCopy {
  label: string;
  body: string;
  githubLabel: string;
  copyEmail: string;
  copied: string;
  copyFailed: string;
  resumePrimaryLabel: string;
  resumePrimaryHref: string;
  resumeAltLabel: string;
  resumeAltHref: string;
  status: string;
  mailSubject: string;
}

export interface FooterCopy {
  note: string;
  copyright: string;
}

export interface CaseMeta {
  role: string;
  timeframe: string;
  stack: string;
  evidence: string;
}

export interface Contribution {
  human: string;
  agent: string;
  outcome: string;
}

export interface CaseCopy {
  eyebrow: string;
  title: string;
  deck: string;
  meta: CaseMeta;
  limits: string[];
  contribution: Contribution;
  next: { label: string; href: string };
}

export interface PageCopy {
  back: string;
  meta: {
    role: string;
    timeframe: string;
    stack: string;
    evidence: string;
  };
  limits: string;
  contributionLabel: string;
  human: string;
  agent: string;
  outcome: string;
  privateSourceNotes: {
    ae: string;
    m1: string;
    m2: string;
  };
  notFoundEyebrow: string;
  notFoundTitle: string;
  notFoundBody: string;
  notFoundCta: string;
  titles: {
    home: string;
    ae: string;
    m1: string;
    m2: string;
    testbed: string;
    bio: string;
    notFound: string;
  };
}

export interface Copy {
  nav: NavCopy;
  hero: HeroCopy;
  work: WorkCopy;
  research: ResearchCopy;
  contact: ContactCopy;
  footer: FooterCopy;
  page: PageCopy;
  cases: {
    ae: CaseCopy;
    m1: CaseCopy;
    m2: CaseCopy;
    testbed: CaseCopy;
    bio: CaseCopy;
  };
}

export const en: Copy = {
  nav: {
    home: "Home",
    work: "Work",
    research: "Thesis & Notes",
    contact: "Contact",
    menu: "Menu",
    skip: "Skip to content",
    switchToZh: "Switch language to Chinese",
    switchToEn: "Switch language to English",
  },
  hero: {
    eyebrow: "Software Engineer · Data Pipelines & AI Tooling · Taipei",
    name: "Yang-Hao Li",
    title: "Yang-Hao Li",
    body: "I build practical tools around noisy data and AI workflows—keeping multi-model agent setups reproducible, condensing 20+ daily finance episodes into cited digests, and pressure-testing quantitative rules so bad data or hindsight doesn't slip through. Earlier, my graduate thesis focused on multimodal biomedical signal processing (EEG, heart-rate variability, respiration, skin conductance) and explainable ML with SHAP.",
    primary: "Explore the work",
    thesisCta: "Thesis methodology",
    secondary: "Contact",
  },
  work: {
    label: "Systems I built",
    cards: [
      {
        index: "01",
        label: "AE Factory · Portable AI practice",
        title: "AE Factory: a portable AI workflow shaped by real pitfalls",
        summary:
          "Started because I wanted a portable setup for coding rules and skills—then hardened the skill supply chain, trimmed bloated rules with ablation and a controlled paired test, cut copy-paste review loops, and sped up verification.",
        evidence: "5 system changes · paired takeover (n=1/arm)",
        cta: "Walk through AE Factory",
        href: "/cases/ae-factory",
      },
      {
        index: "02",
        label: "Q_bridge M1 · Daily market reader",
        title:
          "Q_bridge M1: turning 20+ daily finance episodes into one readable, cited digest",
        summary:
          "Built because there were too many daily finance episodes to watch manually, and naive AI summaries blurred who said what. Includes the 2026-12-21 interactive daily demo (22/22 episodes), a full single-day audit, and open gaps.",
        evidence: "2026-12-21 demo (22/22 eps) · 2026-12-01 audit (36/36 clauses)",
        cta: "Open case & daily demo",
        href: "/cases/qbridge-m1",
      },
      {
        index: "03",
        label: "Q_bridge M2 · Strategy research lab",
        title:
          "Q_bridge M2: catching bad data, broken proxies, and a strategy that lost to 0050",
        summary:
          "Built on open-source backtest tooling and public Taiwan market data. Includes the 843-trade P60 backtest (+113.6% / 0.78 Sharpe vs. 0050's +248.8% / 1.28 Sharpe) plus the data-hole and proxy audits that exposed why the rule fell short.",
        evidence: "843-trade live demo · lost to 0050 · 45% bias caught · R2T rejected",
        cta: "Open backtest & lab audit",
        href: "/cases/qbridge-m2",
      },
      {
        index: "04",
        label: "Automation testbed · Side projects",
        title: "ASpot · avalon-ai · WP",
        summary:
          "Started with Google's coding agent Jules (100 daily sessions on Pro before it wound down) and studying pstack's AI Factory, using three side projects to test Docker Compose, GitHub Actions CI, and readable PRs under tight token caps—with interactive browser demos inside.",
        evidence: "3 browser demos (ASpot · Avalon · WP) · CI/tests · real PR fixes",
        cta: "Open ASpot · Avalon · WP",
        href: "/cases/factory-testbed",
      },
    ],
  },
  research: {
    label: "Graduate research",
    badge: "Methods only",
    items: [
      {
        tag: "4-step story + interactive lab",
        title: "Biomedical signal processing (EEG/HRV & wearable PPG)",
        body: "How raw, noisy physiological recordings go through bandpass filtering, artifact rejection, feature extraction, and Random Forest + SHAP checks so the model doesn't cheat on muscle or motion noise.",
        href: "/cases/biomedical-signals",
        cta: "Open thesis story & interactive lab",
      },
      {
        tag: "Carry-over habit",
        title: "The habit that stayed with me",
        body: "Working with messy physiological signals taught me to check the sensor before trusting the score—the exact same reflex behind M2's data audits and AE Factory's paired checks.",
      },
    ],
    disclaimer:
      "Methods and engineering walkthrough only—no patient data, no clinical claims, and no financial advice.",
  },
  contact: {
    label: "Contact",
    body: "Happy to talk shop about agent workflows, data pipelines, or signal processing—email is fastest, or grab my resume PDF directly below.",
    githubLabel: "GitHub",
    copyEmail: "Copy email",
    copied: "Email copied.",
    copyFailed: "Copy failed — the address is shown above.",
    resumePrimaryLabel: "Resume PDF (EN)",
    resumePrimaryHref: "/resume/Yang-Hao-Li-Resume-EN.pdf",
    resumeAltLabel: "中文版 PDF",
    resumeAltHref: "/resume/Yang-Hao-Li-Resume-ZH.pdf",
    status: "Resume PDF (V2.4) · opens directly in browser for preview or download",
    mailSubject: "Hi Yang-Hao — saw your portfolio",
  },
  footer: {
    note: "100% static build · no analytics, no backend",
    copyright: "© 2026 Yang-Hao Li",
  },
  page: {
    back: "Back to home",
    meta: {
      role: "Focus",
      timeframe: "Timeframe",
      stack: "Stack",
      evidence: "Proof point",
    },
    limits: "Scope & limits",
    contributionLabel: "Human vs. agent split",
    human: "My calls",
    agent: "Agent execution",
    outcome: "What shipped",
    privateSourceNotes: {
      ae: "Private source code and internal run logs are not published here.",
      m1: "Private source code and raw transcripts are not published here. Public YouTube links and single-day snapshot receipts only.",
      m2: "Private source code is not published here. Public market data and aggregate checks only—no private holdings or live P&L.",
    },
    notFoundEyebrow: "404",
    notFoundTitle: "Nothing at this URL.",
    notFoundBody:
      "The route may have moved or been mistyped. Head back to the overview to pick a case.",
    notFoundCta: "Back to home",
    titles: {
      home: "Yang-Hao Li — Software Engineer",
      ae: "AE Factory — Yang-Hao Li",
      m1: "Q_bridge M1 — Yang-Hao Li",
      m2: "Q_bridge M2 — Yang-Hao Li",
      testbed: "ASpot · avalon-ai · WP — Yang-Hao Li",
      bio: "Biomedical Signals — Yang-Hao Li",
      notFound: "404 — Yang-Hao Li",
    },
  },
  cases: {
    ae: {
      eyebrow: "Case 01 · AE Factory",
      title: "Building a portable AI coding practice by fixing real bottlenecks",
      deck: "AE Factory started because I wanted a portable environment for my coding rules and skills—and every piece since was added (or cut) after running straight into a real bottleneck.",
      meta: {
        role: "Workflow design · tooling · evaluation",
        timeframe: "2026",
        stack: "TypeScript · Python · Git worktrees · CI",
        evidence: "5 system changes · paired takeover (n=1/arm)",
      },
      limits: [
        "The paired takeover test below is n=1 per arm—useful signal, not a universal speedup guarantee.",
        "Self-reported context size is labeled as self-reported; tool calls, tokens, and wall time come from run receipts.",
        "Actual billed cost on subscription plans is unknown; the list-price estimate is reference math only.",
        "The harness automates checks and receipts, while merge and release calls stay strictly human.",
      ],
      contribution: {
        human:
          "Defined the workflow boundaries, cut bloated rules, and kept final acceptance and merge authority.",
        agent:
          "Ran isolated baseline and candidate arms on the same model setting and returned structured run receipts.",
        outcome:
          "A leaner portable setup backed by a paired check instead of gut feel.",
      },
      next: { label: "Next · Q_bridge M1", href: "/cases/qbridge-m1" },
    },
    m1: {
      eyebrow: "Case 02 · Q_bridge M1",
      title: "Turning 20+ daily finance episodes into one readable, cited daily",
      deck: "I couldn't watch hours of finance channels every night, and throwing transcripts at an LLM just scrambled who said what. So I built a daily pipeline that keeps every claim tied to its video—and then rebuilt the reader so a human actually wants to open it.",
      meta: {
        role: "Pipeline engineering · verification · reader UX",
        timeframe: "2026",
        stack: "Python · static HTML reader · frozen JSON",
        evidence: "2026-12-21 demo (22/22) · 2026-12-01 audit (21/21)",
      },
      limits: [
        "The 2026-12-21 demo and 2026-12-01 audit are single-day snapshots; RSS feeds alone don't guarantee a 100% channel census (16 candidates remained unresolved on 12/01).",
        "On the 12/01 audit edition, clause verification was self-check only (one soft flag on clause c07 remains visible).",
        "All video links point to public YouTube URLs; AI summaries defer to the original video, and any source can request removal.",
        "The 12/12 double-count catch and 12/15 offline fallback demonstrate pipeline reliability, not market predictions.",
      ],
      contribution: {
        human:
          "Chose the reader-first layout after rejecting unreadable cited walls of text, and kept open gaps visible.",
        agent:
          "Built the decoupled ingestion/synthesis stages, verification scripts, and static daily HTML generator.",
        outcome:
          "A static 22-episode daily demo you can click through right here, plus a verifiable audit trail and offline fallback.",
      },
      next: { label: "Next · Q_bridge M2", href: "/cases/qbridge-m2" },
    },
    m2: {
      eyebrow: "Case 03 · Q_bridge M2 · Strategy Research Lab",
      title:
        "Even in a +248.8% bull market, my breakout rule still lost to the index",
      deck: "M2 integrates open-source Python backtesting tools with public Taiwan market data. Start with the 843-trade P60 backtest (+113.6% vs. 0050.TW's +248.8%), then inspect the four data and proxy traps I hit along the way.",
      meta: {
        role: "Research engineering · data hygiene · falsification",
        timeframe: "2026",
        stack: "Python · open-source tools · TradingView Lightweight Charts",
        evidence: "843-trade backtest · 45% bias catch · R2T rejected",
      },
      limits: [
        "Historical research only—not financial advice, no live orders, and P60 lost to 0050.TW.",
        "The backtest window was seen during research and delisted stocks are missing.",
        "I rejected broken proxies and R2T's illusory improvement—not VCP as a trading method.",
        "Only public OHLCV arrays and aggregate audit numbers are published here.",
      ],
      contribution: {
        human:
          "Challenged flattering backtest numbers, insisted on checking charts by eye, and separated proxy failure from method failure.",
        agent:
          "Built the data-hygiene audits, outcome-free breakout ledgers, 843-trade replay page, and R2T decomposition.",
        outcome:
          "Published an 843-trade backtest against 0050.TW and caught a 1,967-symbol data hole, 45% close-only selection bias, and R2T's illusory +7.01R reduction in loss.",
      },
      next: { label: "Next · ASpot · avalon-ai · WP", href: "/cases/factory-testbed" },
    },
    testbed: {
      eyebrow: "Case 04 · Automation Testbed",
      title: "ASpot · avalon-ai · WP",
      deck: "ASpot, avalon-ai, and wealth-path-spa started as side projects. I began automating upkeep with Google's coding agent Jules (100 daily sessions on Pro); when that perk wound down, I studied pstack's AI Factory and used these three repos to test Docker Compose, CI, deterministic checks, and readable PRs under tight token caps.",
      meta: {
        role: "Automation testbed · Docker · CI/CD · full-stack upkeep",
        timeframe: "2026",
        stack: "React · TypeScript · Express · Prisma · PostgreSQL · Docker Compose · GitHub Actions",
        evidence: "3 browser demos (ASpot · Avalon · WP) · CI/tests · merged PR fixes",
      },
      limits: [
        "These three projects are smaller in scope than Q_bridge and AE Factory—included to show delivery hygiene (CI, tests, Docker Compose on ASpot) and working browser demos.",
        "avalon-ai and wealth-path-spa are actual static builds from their repos (avalon-ai offline Mock mode, WP synthetic data); ASpot is a standalone offline frontend showcase with AI-generated sample photos (full React + Google Maps + Express/Postgres stack lives in the repo).",
      ],
      contribution: {
        human:
          "Picked the three repos as testbeds, diagnosed the token-budget gap vs. pstack, set CI/upkeep gates, and reviewed changes before merging.",
        agent:
          "Scouted issues, wired CI workflows, trimmed code comments while adding concise docs/ADRs, and shipped bounded bug fixes with tests.",
        outcome:
          "Repeatable CI/test hygiene across all three repos (plus Docker Compose on ASpot), real domain bug fixes (#24, #6, #43/#44), and three interactive browser demos.",
      },
      next: { label: "Next · Graduate Thesis Signals", href: "/cases/biomedical-signals" },
    },
    bio: {
      eyebrow: "Graduate Thesis · Signal Processing",
      title: "Biomedical signal denoising and explainable ML with SHAP",
      deck: "My master's thesis fused four physiological channels (EEG, ECG/HRV, respiration, skin conductance) with Leave-One-Out validation (LOOCV) and game-theoretic SHAP so classification didn't stop at a black-box accuracy score. Alongside that, I built a wearable PPG hand-motion classifier where motion-noise filtering was the main engineering bottleneck.",
      meta: {
        role: "Graduate researcher · signal processing & XAI",
        timeframe: "Master's thesis",
        stack: "Python · DSP filtering · Leave-One-Out CV · CatBoost · Random Forest · SHAP",
        evidence: "4-channel thesis pipeline + wearable PPG method walkthrough",
      },
      limits: [
        "Waveforms and SHAP numbers on this page are synthetic illustrations of the processing stages.",
        "No patient records, hospital cohorts, or clinical efficacy claims are published here.",
        "Focused on data hygiene, denoising comparison, and game-theoretic SHAP interpretability.",
      ],
      contribution: {
        human:
          "Built the thesis preprocessing, denoising comparison, LOOCV feature-selection pipeline, and SHAP interpretability analysis.",
        agent:
          "Packaged the methodology into an interactive browser walkthrough with accessible controls.",
        outcome:
          "A clear method walkthrough grounded in the thesis pipeline.",
      },
      next: { label: "Back to home", href: "/" },
    },
  },
};

export const zh: Copy = {
  nav: {
    home: "首頁",
    work: "作品案例",
    research: "研究所與筆記",
    contact: "聯絡",
    menu: "選單",
    skip: "跳至主要內容",
    switchToZh: "切換為繁體中文",
    switchToEn: "切換為英文",
  },
  hero: {
    eyebrow: "軟體工程師 · 資料管線與 AI 開發工具 · 台北",
    name: "李洋昊",
    title: "李洋昊",
    body: "我主要做跟雜訊資料與 AI 工作流有關的工程工具：把多模型開發環境整理成可重現的流程、把每天二十幾集財經節目整理成可溯源日報，並搭一套回測實驗室抓出髒資料與假改善。研究所時期做的是多模態生醫訊號（腦波 EEG、心率變異 HRV、呼吸、皮膚導電 GSR）與 SHAP 可解釋分析。",
    primary: "看作品案例",
    thesisCta: "研究所訊號方法",
    secondary: "聯絡",
  },
  work: {
    label: "做過的系統",
    cards: [
      {
        index: "01",
        label: "AE Factory · 可攜式 AI 開發實踐",
        title: "AE Factory：一路踩坑長出來的可攜式 AI 工作流",
        summary:
          "一開始只是想把開發規範與技能打包帶著走，後來補上 skill 供應鏈安全、用消融與受控配對實測砍掉肥大規則、消滅手動複製貼上，並把完整驗證套件壓到百秒內。",
        evidence: "五項系統改動 · 受控配對接手（每組 1 次）",
        cta: "看 AE Factory 怎麼演進",
        href: "/cases/ae-factory",
      },
      {
        index: "02",
        label: "Q_bridge M1 · 每日市場精讀",
        title: "Q_bridge M1：把每天二十幾集節目，整理成可溯源日報",
        summary:
          "起點很單純：每天節目太多看不完，直接丟給 AI 又常把講者觀點混在一起。這頁紀錄架構怎麼轉彎、還有哪些待解問題，也附上 2026-12-21 示範日報（22/22 集）給你實際滑看看。",
        evidence: "2026-12-21 示範日報（22/22 集）· 12/01 稽核樣本（36/36 條）",
        cta: "看案例與示範日報",
        href: "/cases/qbridge-m1",
      },
      {
        index: "03",
        label: "Q_bridge M2 · 策略研究實驗室",
        title: "Q_bridge M2：抓出壞資料、失效的替代指標，以及輸給 0050 的策略",
        summary:
          "建立在開源回測工具與公開台股資料上。內容包含 843 筆交易 P60 回測（+113.6% / Sharpe 0.78，對比 0050 的 +248.8% / Sharpe 1.28），以及抓出資料缺口與替代指標失真的四道稽核。",
        evidence: "843 筆交易現場示範 · 輸給 0050 · 抓出 45% 選樣偏差 · 否決 R2T",
        cta: "看回測與四道稽核關卡",
        href: "/cases/qbridge-m2",
      },
      {
        index: "04",
        label: "自動化測試場 · 個人專案",
        title: "ASpot · avalon-ai · WP",
        summary:
          "從 Google 程式代理 Jules 方案每天 100 次 session 起步，後來這項福利停了才轉向研究 pstack 的 AI Factory，用三個個人專案實戰 Docker Compose、GitHub Actions CI 與清楚易讀的 PR——頁內附三個瀏覽器互動 Demo。",
        evidence: "3 個瀏覽器互動 Demo（ASpot · Avalon · WP）· CI/測試 · 真實 PR 修正",
        cta: "開啟 ASpot · Avalon · WP",
        href: "/cases/factory-testbed",
      },
    ],
  },
  research: {
    label: "研究所訓練",
    badge: "方法與工具",
    items: [
      {
        tag: "互動式解說 · 4 個步驟 + 實驗室",
        title: "生醫訊號處理（EEG/HRV 放鬆分析 & 穿戴式 PPG 動作分析）",
        body: "帶你看一筆充滿雜訊的原始訊號，怎麼經過濾波去偽影、特徵擷取，最後用 Random Forest + SHAP 檢查模型是不是真的抓到生理特徵，而不是偷看肌電或晃動雜訊。",
        href: "/cases/biomedical-signals",
        cta: "開啟論文故事與互動實驗室",
      },
      {
        tag: "延續下來的工程直覺",
        title: "先懷疑感測器，再相信分數",
        body: "做生醫訊號最怕把雜訊當訊號——這份直覺後來一路帶到 Q_bridge M2 抓資料黑洞、以及 AE Factory 用配對實驗取代體感判斷。",
      },
    ],
    disclaimer: "僅分享研究方法與工程流程，不含任何病人資料，也不做臨床或投資建議。",
  },
  contact: {
    label: "聯絡",
    body: "想聊 AI 開發工作流、資料管線或訊號處理，歡迎直接寫信給我；履歷 PDF 也可以直接點擊下方預覽或下載。",
    githubLabel: "GitHub",
    copyEmail: "複製 email",
    copied: "已複製 email。",
    copyFailed: "複製失敗，可以直接抄上方信箱。",
    resumePrimaryLabel: "履歷 PDF（中文）",
    resumePrimaryHref: "/resume/Yang-Hao-Li-Resume-ZH.pdf",
    resumeAltLabel: "English PDF",
    resumeAltHref: "/resume/Yang-Hao-Li-Resume-EN.pdf",
    status: "履歷 PDF（V2.4）· 直接開啟預覽或下載",
    mailSubject: "Hi 洋昊 — 看了你的作品集",
  },
  footer: {
    note: "純靜態網站 · 不追蹤、無後端",
    copyright: "© 2026 李洋昊",
  },
  page: {
    back: "回首頁",
    meta: {
      role: "角色與重點",
      timeframe: "時間",
      stack: "技術架構",
      evidence: "主要佐證",
    },
    limits: "範圍與限制",
    contributionLabel: "人與 AI 的分工",
    human: "我負責的判斷",
    agent: "Agent 執行",
    outcome: "實際交付",
    privateSourceNotes: {
      ae: "原始碼與內部執行紀錄不公開。",
      m1: "原始碼與原始逐字稿不公開，這裡僅保留公開 YouTube 連結與單日稽核紀錄。",
      m2: "原始碼不公開。這裡只放公開市場資料與彙總證據，不含私人部位或實盤損益。",
    },
    notFoundEyebrow: "404",
    notFoundTitle: "這個網址目前沒有東西。",
    notFoundBody: "連結可能舊了或打錯字，回首頁重新挑一個案例看就好。",
    notFoundCta: "回首頁",
    titles: {
      home: "李洋昊 — 軟體工程師",
      ae: "AE Factory — 李洋昊",
      m1: "Q_bridge M1 — 李洋昊",
      m2: "Q_bridge M2 — 李洋昊",
      testbed: "ASpot · avalon-ai · WP — 李洋昊",
      bio: "生醫訊號互動介紹 — 李洋昊",
      notFound: "找不到頁面 — 李洋昊",
    },
  },
  cases: {
    ae: {
      eyebrow: "案例 01 · AE Factory",
      title: "一路踩坑整理出來的可攜式 AI 開發工作流",
      deck: "AE Factory 的起點只是想把開發規範和 skills 打包帶著走。後面每一道改動——skill 供應鏈安全、消融瘦身、消滅複製貼上、回歸測試台與加速驗證——都是撞到真實瓶頸後補起來的。",
      meta: {
        role: "工作流設計 · 工具鏈 · 評估實測",
        timeframe: "2026",
        stack: "TypeScript · Python · Git worktrees · CI",
        evidence: "五項系統改動 · 受控配對接手（每組 1 次）",
      },
      limits: [
        "下方的受控配對實測每組只跑一次，是方向性訊號，不是全面加速保證。",
        "自我回報的上下文字元數有清楚標示；工具呼叫、token 與耗時來自實際執行紀錄。",
        "訂閱制實際帳單未知，官方牌價估算僅供量級參考。",
        "工具負責驗證邊界與留下紀錄，合併與公開發布仍完全由人把關。",
      ],
      contribution: {
        human: "設定工作流邊界、把膨脹的規則砍掉，並保留最終驗收與合併決定權。",
        agent: "在相同模型與設定下跑隔離對照組，並回傳可檢查的執行紀錄。",
        outcome: "更輕量的可攜式流程，用配對紀錄而不是體感確認改動有效。",
      },
      next: { label: "下一個案例 · Q_bridge M1", href: "/cases/qbridge-m1" },
    },
    m1: {
      eyebrow: "案例 02 · Q_bridge M1",
      title: "每天二十幾集財經節目，怎麼做成讀得下去的溯源日報？",
      deck: "每天要追的財經頻道太多、根本看不完；直接叫 AI 整理又常把不同講者的話混成一團。所以我先做了嚴格溯源管線，踩到「有引用但超難讀」的坑之後，再重構出現在這個能直接掃讀的互動日報介面。",
      meta: {
        role: "資料管線工程 · 核查機制 · 閱讀介面",
        timeframe: "2026",
        stack: "Python · 靜態日報介面 · 凍結 JSON",
        evidence: "2026-12-21 示範日報（22/22 集）· 12/01 稽核（21/21 集）",
      },
      limits: [
        "2026-12-21 示範日報與 2026-12-01 稽核樣本都是單日切片；只靠 RSS 無法保證 100% 頻道普查（12/01 仍有 16 筆候選頻道待確認）。",
        "12/01 展示版的逐條核查為自我檢查（第 7 條 c07 的提醒標記保留在畫面上）。",
        "所有影片連結都指回公開 YouTube 原片；內容為 AI 摘要、以原片為準，來源若要求可隨時移除。",
        "12/12 重複計算抓錯與 12/15 離線降級屬於管線可靠度證據，不是市場方向建議。",
      ],
      contribution: {
        human: "否決掉「有引用但讀不下去」的舊版摘要，重新定義閱讀介面，並把未解問題攤開在畫面上。",
        agent: "實作解耦的擷取／彙整／核查管線，並產出可離線開啟的靜態日報介面。",
        outcome: "一份可直接點開操作的 22 集示範日報，加上可追溯的抓錯與離線降級紀錄。",
      },
      next: { label: "下一個案例 · Q_bridge M2", href: "/cases/qbridge-m2" },
    },
    m2: {
      eyebrow: "案例 03 · Q_bridge M2 · 策略研究實驗室",
      title: "大盤漲了 248.8%，我的突破策略還是輸了",
      deck: "M2 整合開源 Python 回測工具與公開的台灣市場資料。先看 843 筆交易的 P60 回測（報酬 +113.6%，仍輸給 0050.TW 的 +248.8%），再檢視我一路遇到的四個資料與替代指標陷阱。",
      meta: {
        role: "研究工程 · 資料稽核 · 假設否證",
        timeframe: "2026",
        stack: "Python · 開源工具鏈 · TradingView Lightweight Charts",
        evidence: "843 筆交易回測 · 抓出 45% 選樣偏差 · 否決 R2T",
      },
      limits: [
        "僅供歷史研究——不構成投資建議、不執行實盤下單，且 P60 輸給 0050.TW。",
        "回測區間在研究時已經看過，且缺少已下市股票。",
        "我否決的是失效的替代指標與 R2T 的假改善，並沒有否定 VCP 這個方法本身。",
        "這裡只公開 OHLCV 陣列與彙總稽核數字。",
      ],
      contribution: {
        human: "對漂亮的回測數字保持懷疑、堅持用眼睛核對 K 線圖，並把「替代指標寫壞」與「方法無效」分開。",
        agent: "建立資料衛生稽核、不看後續結果的突破紀錄、843 筆交易重播頁面，以及 R2T 拆解。",
        outcome: "公開一份對照 0050.TW 的 843 筆交易回測，並抓出 1,967 檔個股的資料缺口、45% 收盤確認選樣偏差，以及 R2T 表面少賠 7.01R 的假象。",
      },
      next: { label: "下一個案例 · ASpot · avalon-ai · WP", href: "/cases/factory-testbed" },
    },
    testbed: {
      eyebrow: "案例 04 · 自動化測試場",
      title: "ASpot · avalon-ai · WP",
      deck: "ASpot、avalon-ai 與 wealth-path-spa 最初都是個人專案。我先用 Google 程式代理 Jules（當時 Pro 方案每天有 100 次 session）試跑自動維護，後來這項福利沒了，便轉向研究 pstack 的 AI Factory，用這三個 repo 測試 Docker Compose、CI、確定性檢查，以及在 token 額度吃緊時如何寫出易讀的 PR。",
      meta: {
        role: "自動化測試場 · Docker · CI/CD · 全端維護",
        timeframe: "2026",
        stack: "React · TypeScript · Express · Prisma · PostgreSQL · Docker Compose · GitHub Actions",
        evidence: "3 個瀏覽器互動 Demo（ASpot · Avalon · WP）· CI/測試 · 實際合併的 PR 修正",
      },
      limits: [
        "這三個專案規模比 Q_bridge 與 AE Factory 小，放在這裡是為了展示交付流程（CI、測試、ASpot 的 Docker Compose）與可直接操作的瀏覽器 Demo。",
        "avalon-ai 與 wealth-path-spa 是專案本身的靜態建置版（avalon-ai 離線 Mock 模式、WP 使用合成範例資料）；ASpot 則是為了離線展示重做的前端示範，照片為 AI 生成示意圖（完整 React + Google Maps + Express/Postgres 架構在 repo 裡）。",
      ],
      contribution: {
        human: "挑選這三個 repo 作為測試場、診斷出與 pstack 的 token 額度落差、訂下 CI 與維護門檻，並在合併前檢視變更。",
        agent: "盤點 issue、串接 CI workflow、精簡程式碼註解並補上精簡文件與架構決策紀錄，並交付附有測試的 bug 修正。",
        outcome: "三個 repo 都建立可重複套用的 CI／測試規範（ASpot 另含 Docker Compose）、修正真實業務邏輯的 bug（#24、#6、#43/#44），並整理三個互動 Demo。",
      },
      next: { label: "下一個案例 · 研究所生醫訊號", href: "/cases/biomedical-signals" },
    },
    bio: {
      eyebrow: "研究所論文 · 生醫訊號處理",
      title: "生理訊號降噪與可解釋機器學習",
      deck: "我的碩士論文融合四個生理訊號通道（EEG、ECG/HRV、呼吸、皮膚導電 GSR），採用留一法交叉驗證（LOOCV）與賽局理論 SHAP，讓分類不只停在黑箱準確率分數。除此之外，我也做了穿戴式 PPG 手部動作分類器，其中動作雜訊濾波是主要的工程瓶頸。",
      meta: {
        role: "碩士研究 · 訊號處理與可解釋機器學習",
        timeframe: "研究所時期",
        stack: "Python · DSP 濾波 · 留一法（LOOCV）· CatBoost · Random Forest · SHAP",
        evidence: "四通道論文流程 + 穿戴式 PPG 方法導覽",
      },
      limits: [
        "此頁的波形與 SHAP 數值皆為展示方法用的合成示意。",
        "此處不公開任何病患紀錄、醫院收案資料或臨床療效宣稱。",
        "聚焦於資料衛生、去噪比較，以及賽局理論 SHAP 可解釋性。",
      ],
      contribution: {
        human: "建立論文前處理、去噪比較、留一法特徵選擇流程，以及 SHAP 可解釋性分析。",
        agent: "把這套方法整理成瀏覽器可直接操作、支援無障礙控制的互動說明頁。",
        outcome: "一份立基於論文流程的簡明方法導覽。",
      },
      next: { label: "回首頁", href: "/" },
    },
  },
};
