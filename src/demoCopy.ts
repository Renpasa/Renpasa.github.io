export interface AEFactoryCopy {
  architecture: {
    eyebrow: string;
    title: string;
    note: string;
    footer: string;
    stages: Array<{
      step: string;
      label: string;
      title: string;
      body: string;
      risk: string;
    }>;
  };
  eyebrow: string;
  title: string;
  note: string;
  stepCounter: string;
  selectedStepLabel: string;
  prev: string;
  next: string;
  steps: Array<{ title: string; body: string }>;
  stepLabels: {
    task: string;
    runs: string;
    model: string;
    reasoningSetting: string;
    sameGithubState: string;
    isolatedCopies: string;
    authority: string;
    beforeArm: string;
    afterArm: string;
    wallTime: string;
    toolCalls: string;
    inputTokens: string;
    outputTokens: string;
    selfReportedContext: string;
    billedCost: string;
    outcome: string;
    measuredCandidate: string;
    finalHead: string;
  };
  values: {
    freshTakeover: string;
    twoCopies: string;
    correctAuthority: string;
    reasoningMax: string;
    merged: string;
    finalHeadNote: string;
    unknown: string;
    yes: string;
    no: string;
  };
  comparison: {
    label: string;
    title: string;
    note: string;
    nValue: string;
    costValue: string;
    beforeLabel: string;
    afterLabel: string;
    metrics: {
      selfReportedContext: string;
      toolCalls: string;
      inputTokens: string;
      outputTokens: string;
      wallTime: string;
      listPrice: string;
    };
    deltasTitle: string;
    reportedDeltas: Array<{ label: string; value: string }>;
    costNote: string;
    sourceNote: string;
  };
}

export interface M1Copy {
  origin: {
    eyebrow: string;
    title: string;
    story: string;
    pivots: Array<{ title: string; body: string }>;
  };
  liveDemo: {
    eyebrow: string;
    badge: string;
    title: string;
    body: string;
    highlights: string[];
    openCta: string;
    showPreview: string;
    hidePreview: string;
    note: string;
    iframeLabel: string;
    iframeTitle: string;
  };
  roadmap: {
    eyebrow: string;
    title: string;
    note: string;
    items: Array<{ title: string; body: string }>;
  };
  pipeline: {
    eyebrow: string;
    title: string;
    note: string;
    footer: string;
    stages: Array<{
      index: string;
      label: string;
      title: string;
      body: string;
      metricLabel: string;
    }>;
  };
  report: {
    eyebrow: string;
    title: string;
    note: string;
    digestTitle: string;
    digestHeadline: string;
    digestBody: string;
    sampleLabel: string;
    publicLabel: string;
    scaleContext: string;
    episodesLabel: string;
    episodesNote: string;
    clausesLabel: string;
    clausesNote: string;
    tickersLabel: string;
    tickersNote: string;
    tsmcLabel: string;
    tsmcNote: string;
    scanLimit: string;
    reviewNote: string;
  };
  reference: {
    label: string;
    title: string;
    note: string;
  };
  episodes: {
    title: string;
    note: string;
    searchLabel: string;
    searchPlaceholder: string;
    programLabel: string;
    allPrograms: string;
    reset: string;
    results: string;
    noResults: string;
    watch: string;
    citations: string;
    ref: string;
    minutes: string;
    status: Record<"PROVISIONAL" | "REPORT_READY", string>;
    public: string;
  };
  tickers: {
    title: string;
    note: string;
    caption: string;
    ticker: string;
    name: string;
    views: string;
    independent: string;
    relay: string;
    channels: string;
    clauses: string;
    none: string;
  };
  tsmc: {
    title: string;
    note: string;
    calloutTitle: string;
    calloutBody: string;
    selectorLabel: string;
    summaryLabel: string;
    sourceExcerptLabel: string;
    verificationLabel: string;
    publishedClausesLabel: string;
    watchSource: string;
    indexRowNote: string;
    programs: Record<
      "xie" | "hidden" | "guo" | "ebc",
      {
        short: string;
        summary: string;
        badge: string;
        evidenceNote: string;
      }
    >;
  };
  rigor: {
    eyebrow: string;
    title: string;
    note: string;
    attribution: {
      label: string;
      title: string;
      statLabel: string;
      statNote: string;
      callout: string;
      body: string;
      reviewTitle: string;
      articleBody: string;
      editionOverall: string;
      invented: string;
      finding: string;
    };
    fallback: {
      label: string;
      title: string;
      statLabel: string;
      statNote: string;
      body: string;
      invariantsTitle: string;
      invariants: {
        provider: string;
        normalized: string;
        sdkProbe: string;
        network: string;
        frozen: string;
      };
      yes: string;
      no: string;
      readerSummary: string;
      sandboxTitle: string;
      sandboxBody: string;
    };
  };
}

export interface M2Copy {
  disclaimer: string;
  sourceLine: string;
  overview: {
    labEyebrow: string;
    labTitle: string;
    labIntro: string;
    toolingLabel: string;
    toolingBody: string;
    gatesLabel: string;
    gates: Array<{
      step: string;
      tag: string;
      title: string;
      body: string;
      facts: string[];
    }>;
    label: string;
    title: string;
    note: string;
    plainLabel: string;
    plainTitle: string;
    plainPoints: string[];
    quantLabel: string;
    quantTitle: string;
    auditTitle: string;
    auditNote: string;
    frozenRowsLabel: string;
    visualCasesLabel: string;
    excludedLabel: string;
    alignmentLabel: string;
    tqcLabel: string;
    decompositionTitle: string;
    decompositionNote: string;
    noPriceLabel: string;
    stillPricedLabel: string;
    netLabel: string;
    decompositionCasesLabel: string;
    heldBarsLabel: string;
    fillsLabel: string;
    perSlotLabel: string;
    verdictLabel: string;
    verdictTitle: string;
    verdictBody: string;
  };
  replay: {
    label: string;
    title: string;
    note: string;
  };
  tickerLabel: string;
  lookbackLabel: string;
  sessions: string;
  chart: {
    instructions: string;
    ariaLabel: string;
    pivotNotSet: string;
    pivotSet: string;
    sliderLabel: string;
    rangeNote: string;
    reveal: string;
    hide: string;
    reset: string;
    zoomHint: string;
    hiddenNote: string;
    legend: {
      pivot: string;
      p60: string;
      r2t: string;
      band: string;
      up: string;
      down: string;
    };
    tableSummary: string;
    tableNote: string;
    date: string;
    open: string;
    high: string;
    low: string;
    close: string;
    nonTqc: string;
    levelsTitle: string;
    latestBarsTitle: string;
  };
  details: {
    p60Title: string;
    r2tTitle: string;
    bandTitle: string;
    caseTitle: string;
    noR2tBand: string;
    noVisualBand: string;
    trigger: string;
    floor: string;
    reason: string;
    known: string;
    resetDate: string;
    date: string;
    state: string;
    structure: string;
    confidence: string;
    triggerWhy: string;
    slot: string;
    outcome: string;
    old: string;
    new: string;
    delta: string;
    tqc: string;
    T: string;
    close: string;
  };
}

export interface DemoCopy {
  aeFactory: AEFactoryCopy;
  m1: M1Copy;
  m2: M2Copy;
}

export const demoEn: DemoCopy = {
  aeFactory: {
    architecture: {
      eyebrow: "How AE Factory actually evolved",
      title: "Five pitfalls that turned a config folder into a portable AI practice.",
      note: "I didn't sit down to design an agent platform. I just kept hitting annoying failure modes across my own repos—and fixed one bottleneck at a time.",
      footer:
        "Even with all five layers in place, human acceptance stays outside the harness: the tools produce receipts, and I decide what ships.",
      stages: [
        {
          step: "01",
          label: "Portable env",
          title: "Docker-like rules & skills library",
          body: "Switching machines or repos meant repeating the same instructions every morning. I pulled shared skills, hooks, and workflow rules into one versioned repo with a single sync script.",
          risk: "Pitfall hit: copying playbooks into each repo made them drift stale within a week.",
        },
        {
          step: "02",
          label: "Quota routing",
          title: "Multi-model routing without surprise bills",
          body: "Running everything on one frontier model hit subscription caps fast. I split work into tiers by remaining quota and task size, and added hard stops against silent upgrades or pay-as-you-go.",
          risk: "Pitfall hit: letting an agent escalate its own model quietly burned through weekly headroom.",
        },
        {
          step: "03",
          label: "Kill relays",
          title: "Stopping myself from acting as a human router",
          body: "I was wasting half my time copy-pasting messages between web planning chats and local coding agents. Moving execution local-first—with isolated worktrees, compact handoffs, and one local Review Portal—cut the relay loop.",
          risk: "Pitfall hit: overlapping writers and stale tabs leaked old state across tasks.",
        },
        {
          step: "04",
          label: "Cut bloat",
          title: "Trimming rules that ate the context window",
          body: "After weeks of retros, the playbook got too heavy—agents burned huge context just reading startup instructions. I moved mechanical checks into CI scripts and switched to situational routing.",
          risk: "Pitfall hit: 'feels cleaner' is easy to believe and hard to verify.",
        },
        {
          step: "05",
          label: "Paired test",
          title: "Controlled paired verification",
          body: "To find out if trimming actually helped, I ran baseline and candidate on two isolated copies of the same repo state, same model, same reasoning setting, and compared the receipts.",
          risk: "Honest ceiling: n=1 per arm is a directional check, never a blanket speedup claim.",
        },
      ],
    },
    eyebrow: "One concrete proof point",
    title: "Six checks, one controlled paired takeover.",
    note: "Click through how the paired check was set up, then inspect the exact numbers from the baseline vs. trimmed candidate run.",
    stepCounter: "Step {n} of {total}",
    selectedStepLabel: "Selected step details",
    prev: "Previous",
    next: "Next",
    steps: [
      {
        title: "Freeze the takeover task",
        body: "Lock the exact task before touching the agent so both arms solve the same real handoff with the same authority boundary.",
      },
      {
        title: "Hold every condition equal",
        body: "Same model, same reasoning setting, same GitHub state, and two isolated copies without local history. Change one variable and the comparison breaks.",
      },
      {
        title: "Run both arms separately",
        body: "Execute baseline and candidate in separate directories so files, caches, or partial logs never bleed across runs.",
      },
      {
        title: "Read receipts, not impressions",
        body: "Pull tool calls, input/output tokens, and wall time directly from run logs. Keep self-reported context counts explicitly labeled.",
      },
      {
        title: "Check deltas & cost ceiling",
        body: "Look at what actually moved—and keep n=1/arm and unknown subscription billing visible right next to the numbers.",
      },
      {
        title: "Human call on keeping it",
        body: "Review the receipts, decide whether to merge the leaner setup, and note where later review fixes landed.",
      },
    ],
    stepLabels: {
      task: "Task",
      runs: "Runs",
      model: "Model",
      reasoningSetting: "Reasoning setting",
      sameGithubState: "Same GitHub state",
      isolatedCopies: "Isolated copies",
      authority: "Matching authority",
      beforeArm: "Baseline arm",
      afterArm: "Candidate arm",
      wallTime: "Wall time",
      toolCalls: "Tool calls",
      inputTokens: "Input tokens",
      outputTokens: "Output tokens",
      selfReportedContext: "Self-reported context",
      billedCost: "Actual billed cost",
      outcome: "Outcome",
      measuredCandidate: "Measured candidate",
      finalHead: "Final reviewed head",
    },
    values: {
      freshTakeover: "Fresh repository takeover task",
      twoCopies: "2 isolated copies without local history",
      correctAuthority: "Matching authority in both arms",
      reasoningMax: "Max",
      merged: "Merged",
      finalHeadNote:
        "Final reviewed head includes later review fixes; it wasn't a fresh takeover rerun.",
      unknown: "UNKNOWN",
      yes: "Yes",
      no: "No",
    },
    comparison: {
      label: "Controlled paired takeover",
      title: "Controlled Paired Takeover Study",
      note: "Same model, same reasoning setting, same GitHub state, two isolated copies, one run per arm.",
      nValue: "n=1 / arm",
      costValue: "Actual billed cost: UNKNOWN",
      beforeLabel: "Before trimming (735 lines)",
      afterLabel: "After trimming (565 lines)",
      metrics: {
        selfReportedContext: "Self-reported context",
        toolCalls: "Tool calls",
        inputTokens: "Uncached input tokens",
        outputTokens: "Output tokens",
        wallTime: "Wall time",
        listPrice: "Official list-price estimate (reference only, not billed)",
      },
      deltasTitle: "Observed deltas",
      reportedDeltas: [
        { label: "Self-reported context", value: "-57% (approx.)" },
        { label: "Tool calls", value: "-15%" },
        { label: "Uncached input tokens", value: "-33%" },
        { label: "Wall time", value: "+6%" },
      ],
      costNote:
        "Both runs used subscription routes with no itemized invoice; the list-price row is reference math only.",
      sourceNote:
        "Measured on the trimmed playbook candidate; later review polish landed without re-running the fresh takeover.",
    },
  },
  m1: {
    origin: {
      eyebrow: "Why M1 exists",
      title: "Too many daily market videos, and naive AI summaries weren't trustworthy.",
      story:
        "I wanted to keep up with 20+ daily Taiwan and US market YouTube episodes without spending three hours watching video every night. Throwing raw transcripts into a single prompt failed fast: it blended speakers together, invented clean consensus where hosts actually disagreed, and left no way to verify a bold claim.",
      pivots: [
        {
          title: "Pivot 1 · Cited walls of text → readable daily edition",
          body: "Our early verified summaries were technically accurate and densely cited—and nobody wanted to read them. We redesigned the output around sentiment bars, price ladders, an event calendar, and a scannable stock table.",
        },
        {
          title: "Pivot 2 · Monolithic script → decoupled pipeline + offline fallback",
          body: "When an upstream provider hiccupped, the whole daily broke. Splitting intake, episode reports, synthesis, and verification lets the reader rebuild offline from stored episodes when live calls fail.",
        },
      ],
    },
    liveDemo: {
      eyebrow: "2026-12-21 sample M1 reader · Interactive demo",
      badge: "2026-12-21 · 22/22 episodes · 100% static",
      title: "Click through the 2026-12-21 sample daily reader.",
      body: "Bundled right into this static site with zero backend (Traditional Chinese daily edition). Citation numbers jump to the source list at the bottom, where every link goes straight to the public YouTube episode.",
      highlights: [
        "22/22 public episodes synthesized into one scannable page",
        "Topic sentiment bars, price-level ladders & upcoming event calendar",
        "Per-ticker stance table with citation links to the reference list",
        "100% static HTML · zero external scripts or CDN calls",
      ],
      openCta: "Open full 2026-12-21 M1 reader",
      showPreview: "Preview inline here",
      hidePreview: "Hide inline preview",
      note: "Static 2026-12-21 sample edition (Traditional Chinese). AI summary—defer to the original YouTube videos; sources can request removal.",
      iframeLabel: "Inline preview · Q_bridge M1 Daily 2026-12-21 (22/22 episodes)",
      iframeTitle: "Q_bridge M1 2026-12-21 interactive daily report preview",
    },
    roadmap: {
      eyebrow: "Open gaps",
      title: "What's still on the list for M1.",
      note: "Shipping a clean reader doesn't mean the pipeline is finished. These are the real gaps still left to solve:",
      items: [
        {
          title: "Closing the RSS census gap",
          body: "RSS feeds miss occasional uploads or member-only edge cases; I still need a clean reconciliation pass so 'included' vs. 'missed' is provable, not assumed.",
        },
        {
          title: "Automated independent QA across editions",
          body: "Moving clause-level verification from self-check to routine independent checks on every daily edition without blowing the token budget.",
        },
        {
          title: "Cross-day speaker & topic tracking",
          body: "Linking how a channel's stance shifts across weeks instead of reading each trading day in isolation.",
        },
        {
          title: "Tighter mobile reading for dense stock tables",
          body: "Refining wide multi-column ticker tables on 390px screens while keeping source citations and removal disclaimers clear.",
        },
      ],
    },
    pipeline: {
      eyebrow: "Under the hood · pipeline architecture",
      title: "From 42 configured channels to a verifiable daily edition.",
      note: "Here is the four-stage pipeline running behind the reader, shown alongside the audited 2026-12-01 full-day showcase dataset.",
      footer:
        "Built for repeatable daily runs; RSS observation still doesn't claim a 100% historical census.",
      stages: [
        {
          index: "01",
          label: "Ingest",
          title: "42-channel intake",
          body: "Poll 42 configured RSS feeds, track active uploaders (27 observed on 12/01), and log every candidate row—including 16 unresolved items left visible.",
          metricLabel: "channels configured · 27 observed uploaders",
        },
        {
          index: "02",
          label: "Synthesize",
          title: "Daily synthesis",
          body: "Turn eligible episodes into one structured daily edition with a ticker index and side-by-side viewpoints.",
          metricLabel: "eligible episodes included (12/01 sample)",
        },
        {
          index: "03",
          label: "Verify",
          title: "Clause verification",
          body: "Bind published clauses back to source spans and keep soft flags attached rather than silently dropping awkward caveats.",
          metricLabel: "clauses supported (self-check)",
        },
        {
          index: "04",
          label: "Fallback",
          title: "Offline decoupling",
          body: "Rebuild the exact same normalized daily output offline from stored inputs with zero live provider calls.",
          metricLabel: "provider-stage violations",
        },
      ],
    },
    report: {
      eyebrow: "Audited showcase sample · 2026-12-01",
      title: "Walking through one audited day (including a real split on TSMC).",
      note: "Alongside the newer 12/21 reader above, this 12/01 dataset preserves our full clause audit, four-program TSMC comparison, and bug-catch receipts.",
      digestTitle: "Audited daily snapshot",
      digestHeadline: "19 programs, 21 public episodes, 36 source-bound clauses.",
      digestBody:
        "On 2026-12-01, the biggest split was TSMC (2330): three programs floated 3,000–3,500 targets while one warned about portfolio concentration. Keeping those views separated—and noting which ones made the published article vs. single-episode reports—is the whole point of M1.",
      sampleLabel: "2026-12-01 · audited showcase",
      publicLabel: "Public YouTube URLs verified",
      scaleContext: "98 candidate rows · 396 episode citations · 21 episode reports",
      episodesLabel: "public episodes included",
      episodesNote: "19 programs · 0 pending · 669.5 min (11.2h) of audio",
      clausesLabel: "clauses supported",
      clausesNote: "26 article · 10 index · self-check · 1 soft flag (c07)",
      tickersLabel: "tickers indexed",
      tickersNote: "Reconciles independent sources, relays, and citation numbers",
      tsmcLabel: "TSMC program views",
      tsmcNote: "3 bullish targets (3,000–3,500) · 1 concentration warning",
      scanLimit:
        "RSS check limit: 0 complete-scan receipts and 16 candidate rows stayed unresolved.",
      reviewNote:
        "Self-check only on 12/01: one soft flag on c07 (price levels 42,000 / 43,000 / 45,000 not verbatim in cited spans) stays visible.",
    },
    reference: {
      label: "Source appendix",
      title: "12/01 episode & ticker reference list",
      note: "Collapsed by default so it stays out of your way. Open to search all 21 public episodes or inspect the 10-ticker reconciliation table.",
    },
    episodes: {
      title: "21 public episodes (2026-12-01)",
      note: "Search by channel, program, title, or clause. Every link opens the original public YouTube video.",
      searchLabel: "Filter episodes",
      searchPlaceholder: "Channel, program, title, clause...",
      programLabel: "Program",
      allPrograms: "All 19 programs",
      reset: "Reset",
      results: "{shown} of {total} episodes",
      noResults: "No episodes match that filter.",
      watch: "Watch on YouTube",
      citations: "{n} citations",
      ref: "Ref #{n}",
      minutes: "{n} min",
      status: {
        PROVISIONAL: "Provisional",
        REPORT_READY: "Report ready",
      },
      public: "Public",
    },
    tickers: {
      title: "10-ticker index (2026-12-01)",
      note: "Separates independent channel views from relayed recaps so one quote isn't counted three times.",
      caption: "10-ticker index for 2026-12-01",
      ticker: "Ticker",
      name: "Name",
      views: "Views",
      independent: "independent",
      relay: "relay",
      channels: "Channel(s) & stance",
      clauses: "Citations",
      none: "None",
    },
    tsmc: {
      title: "TSMC (2330) · four programs side by side",
      note: "Compare how four shows talked about the exact same stock on the same day—without blending them into fake consensus.",
      calloutTitle: "Why the badge matters",
      calloutBody:
        "Only 股市隱者's concentration warning entered the published article clauses (c24, c34) and the 2330 index row. The 3,000–3,500 targets stayed at single-episode report level.",
      selectorLabel: "Pick a program",
      summaryLabel: "Takeaway",
      sourceExcerptLabel: "Original excerpt",
      verificationLabel: "Verification note & clause text",
      publishedClausesLabel: "Published article clauses",
      watchSource: "Watch on YouTube",
      indexRowNote: "Index row TWSE:2330 records 1 view (股市隱者).",
      programs: {
        xie: {
          short: "Long-term hold · NT$3,500 target",
          summary:
            "Uses TSMC ADR for long-term exposure and says not to sell before NT$3,500 (TWSE equivalent); short-term traders facing the quarterly moving average and an upper wick may trim.",
          badge: "Episode report + article context",
          evidenceNote:
            "The NT$3,500 target lives in the episode report; clause c06 is broader market context.",
        },
        hidden: {
          short: "Concentration risk · check overlap",
          summary:
            "Likes TSMC long-term but warns that TSMC + AI can silently dominate a Taiwan portfolio. Heavy TSMC/0050 holders should check overlap; empty-hand buyers can accumulate slowly.",
          badge: "Published article clauses",
          evidenceNote:
            "c24 and c34 are SUPPORTED published clauses reflected in the TWSE:2330 index row.",
        },
        guo: {
          short: "V-shaped rally · NT$3,000 target",
          summary:
            "Calls the rebound a V-shaped reversal and repeats the slogan 'Taiex 50,000, TSMC NT$3,000'. Kept at episode-report level.",
          badge: "Episode report + article context",
          evidenceNote:
            "The NT$3,000 target stays in the episode report; clause c05 covers broader market tone.",
        },
        ebc: {
          short: "EPS 150 × 20× → NT$3,000",
          summary:
            "Applies 20× P/E to next-year EPS of 150 to reach NT$3,000 (and Taiex 54,000 long-term). Kept at episode-report level.",
          badge: "Episode report + article context",
          evidenceNote:
            "The NT$3,000 target stays in the episode report; clause c03 covers foreign flows vs. money supply.",
        },
      },
    },
    rigor: {
      eyebrow: "Two bugs caught in real runs",
      title: "Stopping double-counts and proving the offline fallback.",
      note: "From two separate runs: an independent review caught an index double-count, and an offline rerun proved the reader doesn't collapse when live providers are cut off.",
      attribution: {
        label: "12/12 · Attribution bug catch",
        title: "AVGO views: 8 → 6 after fixing a double-count",
        statLabel: "AVGO index views",
        statNote: "Delta -2 after removing cross-show synthesis duplication",
        callout: "6 views ≠ 6 independent votes—a system-generated summary sentence was counted under two channels.",
        body: "A cross-show synthesis sentence written by the pipeline got filed under two separate channels as independent medium-term views. Fixing the index rule stopped synthesized recaps from inflating conviction counts.",
        reviewTitle: "Independent review score",
        articleBody: "Article body",
        editionOverall: "Edition overall",
        invented: "Invented claims",
        finding:
          "Article prose passed cleanly; the dip under 90% overall pointed straight to the index generator.",
      },
      fallback: {
        label: "12/15 · Offline decoupling proof",
        title: "0 provider-stage violations on offline rebuild",
        statLabel: "Provider-stage violations",
        statNote: "Delivered cleanly via offline fallback (exit 0) on the 12/16 rerun",
        body: "Recomputed the exact normalized daily table from stored inputs after a reader fix—zero network discovery calls, zero live provider dependencies.",
        invariantsTitle: "Checked invariants",
        invariants: {
          provider: "Provider-stage violations",
          normalized: "Normalized daily identical (baseline vs. candidate)",
          sdkProbe: "Unexpected SDK calls",
          network: "Network discovery calls",
          frozen: "Stored inputs untouched",
        },
        yes: "Yes",
        no: "No",
        readerSummary: "",
        sandboxTitle: "Scope of this proof",
        sandboxBody:
          "Verified the static build root offline; live server readback and downstream provider stages are tested separately.",
      },
    },
  },
  m2: {
    disclaimer:
      "Strategy research lab evidence on public OHLCV arrays—not financial advice, no live trading, and no strategy recommendation.",
    sourceLine:
      "Frozen Q_bridge M2 study · 260-session OHLCV arrays · 3 real cases · TradingView Lightweight Charts (bundled locally).",
    overview: {
      labEyebrow: "Strategy research lab · Proxy vs. construct",
      labTitle:
        "Open-source backtest tools already exist—the hard part is data and definitions",
      labIntro:
        "Before asking 'does this strategy make money?', I hit a harder engineering problem: is the code actually measuring Volatility Contraction Pattern (VCP) and its Pivot breakout point—or am I just backtesting dirty data and a broken proxy?",
      toolingLabel: "Open-source foundation (not a custom backtest engine)",
      toolingBody:
        "Q_bridge M2 integrates existing open-source Python backtesting & data tooling with public Taiwan market sources (FinMind, Yahoo Finance, official TWSE/TPEx session calendars). I didn't reinvent an execution engine—I built the research guardrails around it so bad data and hindsight illusions couldn't slip past unnoticed.",
      gatesLabel: "Four verified gates before trusting any number",
      gates: [
        {
          step: "01",
          tag: "Data integrity first",
          title: "Is the market data even clean?",
          body: "Before touching strategy logic, audits proved that missing provider rows are NOT market holidays—and silently backfilling a mutable cache corrupts past experiments.",
          facts: [
            "2025-08-01 provider hole: 1,967 / 1,984 symbols returned null while TAIEX (23,434.38), TPEx (234.03), and 3 symbols actually traded.",
            "Calendar & historical gaps: fixed 2023-01-17 mislabeled closed (TWSE last session before Lunar New Year); flagged old Saturday make-up sessions missing ~92–94% of Yahoo bars.",
            "Expanded panel 244 → 1,236 sessions instead of shrinking pattern rules to fit bad data; reconciled corporate-action rebasing and split mutable daily caches from immutable research snapshots.",
          ],
        },
        {
          step: "02",
          tag: "Denominator bias",
          title: "Are we silently dropping the failures?",
          body: "First mistake: jumping into ML before clearly defining the target. Second mistake: close-confirmed breakout sampling looked clean only because it hid intraday failures.",
          facts: [
            "An outcome-free point-in-time audit showed close-confirmed sampling silently dropped 45.0% (2,428 of 5,394) of intraday breakout attempts.",
            "That's ~0.82 invisible failed breakouts for every confirmed close—enough to make a mediocre proxy look great on paper.",
          ],
        },
        {
          step: "03",
          tag: "Construct vs. proxy",
          title: "Is the code actually capturing VCP & Pivot?",
          body: "Turning visual chart intuition into deterministic rules exposed how easily code latches onto the wrong geometry—and how easily an AI assistant rationalizes an illusory gain.",
          facts: [
            "Rigid 15/15/15-day window slicing turned ordinary single selloffs into fake multi-stage contractions.",
            "P60 (60-day high) latched onto isolated upper wicks; replacing it with R2T (a two-test resistance rule) actually lowered visual-band alignment (26.8% → 24.6%).",
            "Across 138 TQC (Tight Qualifying Contraction) cases, R2T lost 7.01R less overall (R = preset initial stop-loss risk): 97 cases had no entry price (+9.40R delta vs. old rule), while the 41 still-priced cases performed 2.39R worse and actual fills fell 56 → 22 (R/100 held bars worsened −3.22R → −4.63R).",
          ],
        },
        {
          step: "04",
          tag: "What was actually rejected",
          title: "I rejected broken proxies—not VCP itself",
          body: "Keeping negative results visible isn't about claiming technical patterns don't work. It's about catching when a proxy rule fails to represent the real visual setup.",
          facts: [
            "Verdict: rejected R2T and frozen broken proxies, keeping natural VCP explicitly unproven rather than claiming it's disproven.",
            "Goal of this case: showing how to catch data holes, selection bias, and hindsight backtest illusions—not sharing a trading signal.",
          ],
        },
      ],
      label: "Frozen cohort audit · 972 cases",
      title: "The R2T illusion, laid out in plain language and exact numbers.",
      note: "Both the quick takeaway and the full quant breakdown sit right here.",
      plainLabel: "Plain-language version",
      plainTitle: "Why 'losing less' was just trading less.",
      plainPoints: [
        "Charts lie in hindsight: once you see a winner, your eye edits out the messy failed setups that looked identical the day before.",
        "If you don't freeze the candidate list upfront, broken cases vanish and selection bias makes any rule look smarter than it is.",
        "Across 972 visual cases (981 frozen rows, 9 non-tradable), the proposed R2T rule looked 7.01R less bad on the surface.",
        "Decomposing the 138 TQC cases exposed why: 97 cases simply got no entry price (+9.40R delta), while the 41 still-priced cases did 2.39R worse vs. the old rule and fills dropped 56 → 22. Less exposure isn't better detection—so I rejected R2T.",
      ],
      quantLabel: "Quant audit & attribution",
      quantTitle: "Frozen cohort numbers & 138-case split.",
      auditTitle: "Frozen sample audit",
      auditNote:
        "981 frozen scan rows minus 9 non-tradable = 972 visual cases read across two scan dates. The 399 valid unbroken alignment cohort and the 138 TQC (Tight Qualifying Contraction) cases come from the primary 9/30 scan.",
      frozenRowsLabel: "frozen scan rows",
      visualCasesLabel: "visual cases read",
      excludedLabel: "non-tradable excluded",
      alignmentLabel: "alignment cohort (valid & unbroken)",
      tqcLabel: "TQC qualifying cases",
      decompositionTitle: "138-case TQC decomposition",
      decompositionNote:
        "R = one preset initial stop-loss risk unit. Across 138 cases, 97 got no entry price (+9.40R delta) while 41 still-priced cases did 2.39R worse vs. P60 → 7.01R less loss overall, with actual fills falling 56 → 22 and R/100 held bars worsening.",
      noPriceLabel: "no-price cases",
      stillPricedLabel: "still-priced cases",
      netLabel: "net loss delta",
      decompositionCasesLabel: "TQC cases",
      heldBarsLabel: "R / 100 held bars (worse)",
      fillsLabel: "Actual fills",
      perSlotLabel: "Per-slot avg R",
      verdictLabel: "Lab verdict",
      verdictTitle: "Reject R2T (broken proxy, not VCP).",
      verdictBody:
        "Losing 7.01R less came from giving no entry price on 97 cases (cutting actual fills 56 → 22), not better Pivot detection; R per 100 held bars worsened from −3.22R to −4.63R.",
    },
    replay: {
      label: "Hands-on chart replay",
      title: "Try spotting the Pivot yourself on three real charts.",
      note: "Start with 1416.TW (or switch to 1560.TW / 2881.TW), drop a Pivot line where your eye sees resistance, then reveal P60, R2T, and the visual resistance band to compare.",
    },
    tickerLabel: "Pick a case",
    lookbackLabel: "Sessions shown",
    sessions: "{n} sessions",
    chart: {
      instructions:
        "Click the chart or drag the slider to place your own Pivot. Scroll/pinch to zoom, drag to pan, double-click the price axis to reset.",
      ariaLabel:
        "Candlestick chart for {symbol}. Click to mark a pivot price. Current pivot: {pivot}.",
      pivotNotSet: "Not set",
      pivotSet: "Pivot {price} · {date}",
      sliderLabel: "Your pivot",
      rangeNote: "Latest {shown} of {total} sessions through {T}.",
      reveal: "Reveal P60, R2T & visual band",
      hide: "Hide overlays",
      reset: "Reset",
      zoomHint: "Wheel or pinch to zoom; drag to pan.",
      hiddenNote:
        "Placing a pivot is optional—hit Reveal anytime to compare P60, R2T, and the visual resistance band.",
      legend: {
        pivot: "Your pivot",
        p60: "P60",
        r2t: "R2T band",
        band: "Visual resistance band",
        up: "Up candle",
        down: "Down candle",
      },
      tableSummary: "OHLCV summary & levels (accessible text)",
      tableNote:
        "Latest 10 of 260 sessions shown here; the chart renders the selected lookback.",
      date: "Date",
      open: "Open",
      high: "High",
      low: "Low",
      close: "Close",
      nonTqc: "non-TQC",
      levelsTitle: "Revealed levels",
      latestBarsTitle: "Latest 10 sessions",
    },
    details: {
      p60Title: "P60",
      r2tTitle: "R2T",
      bandTitle: "Visual resistance band",
      caseTitle: "Case snapshot",
      noR2tBand: "No R2T pair",
      noVisualBand: "No valid visual band",
      trigger: "Trigger",
      floor: "Floor",
      reason: "Reason",
      known: "Known",
      resetDate: "Reset",
      date: "Date",
      state: "State at T",
      structure: "Structure",
      confidence: "Confidence",
      triggerWhy: "Why",
      slot: "Slot",
      outcome: "Outcome",
      old: "Old rule",
      new: "New rule",
      delta: "Delta",
      tqc: "TQC",
      T: "T",
      close: "Close",
    },
  },
};

export const demoZh: DemoCopy = {
  aeFactory: {
    architecture: {
      eyebrow: "AE Factory 的真實演進",
      title: "五個踩過的坑，把設定檔整理成可攜式 AI 開發實踐。",
      note: "我不是一開始就想設計什麼 AI 平台，純粹是在自己幾個 repo 裡反覆撞牆，每次痛到受不了就補一道機制——太肥了再自己砍掉。",
      footer: "就算五層都到位，最後驗收還是留在工具之外：系統產出執行紀錄，留不留由我拍板。",
      stages: [
        {
          step: "01",
          label: "可攜環境",
          title: "像 Docker 一樣打包規則與 Skills",
          body: "換一台電腦或切一個 repo，每天都要重講一次規則太煩了。所以我把共用 skills、hooks 與開發規範抽進單一版本控管 repo，用腳本同步帶著走。",
          risk: "踩過的坑：把 playbook 直接複製貼到各 repo，不到一週就各自過期打架。",
        },
        {
          step: "02",
          label: "額度分流",
          title: "撞到訂閱上限後的多模型路由",
          body: "全部任務都塞給最強模型很快就會撞到額度天花板。後來依剩餘額度與任務大小分層派工，並設硬性鎖死——禁止 Agent 自己偷升階或走按量付費。",
          risk: "踩過的坑：沒鎖住路由時，Agent 自己升階很快就把一週額度燒乾。",
        },
        {
          step: "03",
          label: "消滅傳聲筒",
          title: "別再當網頁對話和本機終端之間的人肉複製機",
          body: "之前一半時間都在幫 Web 規劃和本機寫程式互相貼訊息。改成 Local-first、隔離 worktree、精簡交接格式，外加單一 Review Portal，人只在真正要做決定時介入。",
          risk: "踩過的坑：多個 Agent 共用目錄或沒關舊分頁，狀態會互相汙染。",
        },
        {
          step: "04",
          label: "規則瘦身",
          title: "砍掉吃光 Context 的肥大流程",
          body: "跑了幾輪復盤後，規則書越疊越厚，Agent 光讀開場規範就吃掉大半額度。後來把機器能檢查的都丟進 CI guard，其餘改成依情境觸發。",
          risk: "踩過的坑：「感覺變清爽了」很容易自嗨，沒有數據其實不知道有沒有變好。",
        },
        {
          step: "05",
          label: "配對驗證",
          title: "用受控配對實測確認改動真的有效",
          body: "為了驗證瘦身到底有沒有幫上忙，拿同一時間點的 repo 狀態、兩份隔離副本、同一個模型與設定跑對照組，直接看紀錄而不看體感。",
          risk: "講清楚上限：每組只跑 1 次（n=1/arm），是方向性訊號，不是全面加速保證。",
        },
      ],
    },
    eyebrow: "具體佐證 · 受控實測",
    title: "六道檢查，一組受控配對接手實測。",
    note: "點下面六個步驟看實測怎麼對齊條件，再直接看基準組與瘦身候選組的實際紀錄。",
    stepCounter: "第 {n} / {total} 步",
    selectedStepLabel: "目前步驟內容",
    prev: "上一步",
    next: "下一步",
    steps: [
      {
        title: "先鎖定同一個接手任務",
        body: "動手前先固定任務範圍，確定兩組解決的是同一件真實交接、權限邊界完全一致。",
      },
      {
        title: "把所有外在條件壓平",
        body: "相同模型、相同推理設定、相同 GitHub 狀態，外加兩份沒有本機歷史的隔離副本。只要漏對齊一項，對照就不算數。",
      },
      {
        title: "兩組完全分開跑",
        body: "基準版和候選版在不同資料夾各自跑完，避免快取、檔案或殘留紀錄互相干擾。",
      },
      {
        title: "看執行紀錄，不靠印象",
        body: "工具呼叫次數、輸入／輸出 token 和實際耗時都從執行紀錄抓；自我回報的字元數也另外標出來，不混在一起。",
      },
      {
        title: "比對差異並保留成本上限",
        body: "攤開增減幅度時，把 n=1/arm 與訂閱制帳單未知擺在旁邊，不把單次觀察膨脹成全面結論。",
      },
      {
        title: "最後由人決定要不要留",
        body: "讀完紀錄決定合併瘦身版，並註記後續 review 修復落在哪個 commit，不假裝重跑過。",
      },
    ],
    stepLabels: {
      task: "任務",
      runs: "執行次數",
      model: "模型",
      reasoningSetting: "推理設定",
      sameGithubState: "相同 GitHub 狀態",
      isolatedCopies: "隔離副本",
      authority: "兩組權限一致",
      beforeArm: "基準組",
      afterArm: "候選組",
      wallTime: "實際耗時",
      toolCalls: "工具呼叫",
      inputTokens: "輸入 token",
      outputTokens: "輸出 token",
      selfReportedContext: "自我回報上下文",
      billedCost: "實際帳單成本",
      outcome: "結果",
      measuredCandidate: "實際量測候選",
      finalHead: "最終審查提交",
    },
    values: {
      freshTakeover: "全新儲存庫接手任務",
      twoCopies: "2 份不含本機歷史的隔離副本",
      correctAuthority: "兩組權限一致",
      reasoningMax: "Max",
      merged: "已合併",
      finalHeadNote: "最終審查提交含後續 review 修復，不是重新跑過一輪接手實驗。",
      unknown: "未知",
      yes: "是",
      no: "否",
    },
    comparison: {
      label: "原始對照紀錄",
      title: "受控配對接手實測",
      note: "同模型、同推理設定、同 GitHub 狀態、兩份隔離副本，每組各跑一次。",
      nValue: "每組 1 次執行",
      costValue: "實際帳單成本：未知",
      beforeLabel: "瘦身前（735 行）",
      afterLabel: "瘦身後（565 行）",
      metrics: {
        selfReportedContext: "自我回報上下文",
        toolCalls: "工具呼叫",
        inputTokens: "未快取輸入 token",
        outputTokens: "輸出 token",
        wallTime: "實際耗時",
        listPrice: "官方牌價估算（僅供參考，非實際帳單）",
      },
      deltasTitle: "觀察到的差異",
      reportedDeltas: [
        { label: "自我回報上下文", value: "-57%（約估）" },
        { label: "工具呼叫", value: "-15%" },
        { label: "未快取輸入 token", value: "-33%" },
        { label: "實際耗時", value: "+6%" },
      ],
      costNote: "兩組都走訂閱制、沒有逐筆帳單；官方牌價只是換算量級參考。",
      sourceNote:
        "以上數據量測自規則瘦身版本；後續 review 微調並未重跑一輪接手測試。",
    },
  },
  m1: {
    origin: {
      eyebrow: "為什麼要做 M1",
      title: "每天財經節目多到看不完，直接叫 AI 總結又很容易歪掉。",
      story:
        "我本來只是想把每天二十幾集台美股財經節目快速消化完，不想每晚花三小時開兩倍速硬追。但把逐字稿直接丟給 LLM 馬上撞牆：它會把不同講者的立場攪在一起、把少數看法講成市場共識，而且你想回頭查某句話到底誰說的還查不到。",
      pivots: [
        {
          title: "轉彎 1 · 從「有引用但超難讀」改版成精讀日報介面",
          body: "早期版本每句都有引用編號、非常嚴謹，但密密麻麻連我自己都不想點開。後來重設計成情緒光譜條、價位階梯、事件日曆與個股總表，先讓眼睛 30 秒掃完重點，需要再跳回原片。",
        },
        {
          title: "轉彎 2 · 從單體腳本改成解耦管線＋離線降級",
          body: "只要某個上游 API 抽風，整份日報就跟著掛掉。把擷取、單集整理、彙整、核查拆開之後，就算斷開線上供應商也能靠既有存檔重產同一份日報。",
        },
      ],
    },
    liveDemo: {
      eyebrow: "2026-12-21 示範日報 · 可直接操作",
      badge: "2026-12-21 · 22/22 集 · 純靜態",
      title: "直接點開 2026-12-21 示範精讀日報。",
      body: "完整打包為純靜態頁、不依賴任何後端。句末引用編號會先跳到文末來源清單，再直接連回原始公開 YouTube 影片。",
      highlights: [
        "完整彙整 2026-12-21 共 22/22 集公開節目",
        "內建主題多空光譜條、個股價位階梯與事件日曆",
        "個股觀點總表，點擊引用編號跳到來源清單查證",
        "100% 純靜態單頁，零外部 CDN 與後端依賴",
      ],
      openCta: "另開 2026-12-21 完整示範日報",
      showPreview: "直接在此頁內嵌預覽",
      hidePreview: "收合內嵌預覽",
      note: "2026-12-21 示範日報（繁體中文）。內容為 AI 摘要、以原片為準，來源若要求可隨時移除。",
      iframeLabel: "站內即時預覽 · Q_bridge M1 精讀日報 2026-12-21（22/22 集）",
      iframeTitle: "Q_bridge M1 2026-12-21 互動精讀日報預覽",
    },
    roadmap: {
      eyebrow: "未來待完成事項",
      title: "M1 還有哪些事沒做完？",
      note: "新版閱讀介面能順暢操作了，但這條管線還在持續打磨，以下是目前還沒解決的清單：",
      items: [
        {
          title: "補齊 RSS 頻道普查缺口",
          body: "光靠 RSS 還是會有漏抓或時差問題，後續要補上完整的對帳機制，讓「收錄了幾集、漏了幾集」有明確收據。",
        },
        {
          title: "把獨立審查做成每日例行機制",
          body: "目前單日展示版多半還是自我檢查；下一步是在不爆 token 預算的前提下，讓獨立檢核常態跑在每一期日報上。",
        },
        {
          title: "跨日觀點與講者追蹤",
          body: "目前以單日橫切為主；後續想把同一個主題或講者跨週的立場變化串起來，避免只看單日雜音。",
        },
        {
          title: "行動版個股總表排版最佳化",
          body: "持續壓緊手機 390px 寬度下多欄個股表格的掃讀體驗，同時維持清楚的來源引用與下架說明。",
        },
      ],
    },
    pipeline: {
      eyebrow: "管線架構 · 0 → 1",
      title: "從 42 個追蹤頻道，走到可核查的每日輸出。",
      note: "上面是最新的閱讀介面；下面是背後的四階段資料管線，搭配 2026-12-01 完整稽核樣本的實際數字。",
      footer: "管線設計成每個交易日可重複執行；只看 RSS 仍不宣稱 100% 頻道普查。",
      stages: [
        {
          index: "01",
          label: "接收",
          title: "42 頻道 RSS 接收",
          body: "讀取 42 個設定頻道（12/01 觀察到 27 個有更新），把 98 筆候選列全部記錄下來，未確認的 16 筆也誠實留在畫面上。",
          metricLabel: "設定頻道 · 27 個當日有更新",
        },
        {
          index: "02",
          label: "彙整",
          title: "結構化日報與索引",
          body: "把符合條件的公開節目整理成單一日報，抽出個股索引與跨節目觀點對照。",
          metricLabel: "納入彙整集數（12/01 樣本）",
        },
        {
          index: "03",
          label: "核查",
          title: "逐條綁回來源",
          body: "核對每條條文和來源片段的對應關係；有提醒註記就留著，不偷偷刪掉粉飾太平。",
          metricLabel: "條文獲證據支持（自我檢查）",
        },
        {
          index: "04",
          label: "降級",
          title: "離線解耦保底",
          body: "從已保存的基準／候選檔案離線重算同一張表，確認不連線上供應商也能跑出一致結果。",
          metricLabel: "供應商階段違規",
        },
      ],
    },
    report: {
      eyebrow: "2026-12-01 稽核樣本",
      title: "拿一天完整樣本解剖：當四個節目對台積電看法分歧時。",
      note: "除了上面最新的 12/21 精讀介面，這份 12/01 樣本完整保留了逐條驗證、台積電四節目對照與抓錯紀錄。",
      digestTitle: "2026-12-01 稽核快照",
      digestHeadline: "19 個節目、21 集公開影片、36 條有來源綁定的條文。",
      digestBody:
        "那天討論最熱的是台積電（2330）：三個節目喊到 3,000–3,500，一個節目提醒持股過度集中。把不同立場拆開擺、並標清楚哪一句進了日報正文、哪一句只留在單集筆記，就是這條管線的核心價值。",
      sampleLabel: "2026-12-01 · 稽核樣本",
      publicLabel: "已驗證公開 YouTube 連結",
      scaleContext: "98 筆候選 · 396 個單集引用 · 21 份單集報告",
      episodesLabel: "集公開節目彙整",
      episodesNote: "19 個節目 · 0 筆待處理 · 總時長 669.5 分鐘（11.2 小時）",
      clausesLabel: "條條文獲證據支持",
      clausesNote: "26 條正文 · 10 條索引 · 自我檢查 · 1 項提醒（c07）",
      tickersLabel: "檔個股索引",
      tickersNote: "區分獨立頻道與轉述次數，不把同一句話算兩次",
      tsmcLabel: "個台積電節目觀點",
      tsmcNote: "3 個看多目標（3,000–3,500）· 1 個集中度提醒",
      scanLimit: "RSS 掃描上限：0 份完整普查收據，另有 16 筆候選頻道未確認。",
      reviewNote:
        "12/01 樣本僅做自我檢查：c07 有一項提醒（42,000 / 43,000 / 45,000 未逐字出現在引用片段），如實保留標記。",
    },
    reference: {
      label: "來源附錄",
      title: "12/01 原始節目與個股參考清單",
      note: "預設折疊不佔版面；需要核對來源時再展開搜尋 21 集影片或看 10 檔索引表。",
    },
    episodes: {
      title: "21 集公開節目（2026-12-01）",
      note: "可依節目或關鍵字篩選，每個連結都直接連到公開 YouTube 影片。",
      searchLabel: "篩選節目",
      searchPlaceholder: "頻道、節目名稱、標題、條文編號...",
      programLabel: "節目",
      allPrograms: "全部 19 個節目",
      reset: "清除篩選",
      results: "顯示 {shown} / {total} 集",
      noResults: "找不到符合條件的節目。",
      watch: "前往 YouTube 觀看",
      citations: "{n} 個引用",
      ref: "參考 #{n}",
      minutes: "{n} 分鐘",
      status: {
        PROVISIONAL: "暫定",
        REPORT_READY: "報告就緒",
      },
      public: "公開",
    },
    tickers: {
      title: "10 檔個股索引（2026-12-01）",
      note: "把獨立來源和轉述分開計數，避免一個觀點被重複灌水。",
      caption: "2026-12-01 十檔個股索引",
      ticker: "代號",
      name: "名稱",
      views: "觀點數",
      independent: "獨立來源",
      relay: "轉述",
      channels: "頻道與立場",
      clauses: "引用條文",
      none: "無",
    },
    tsmc: {
      title: "台積電（2330）· 四個節目並列對照",
      note: "同一天、同一檔股票，看四個節目各自講了什麼，不幫它們硬湊共識。",
      calloutTitle: "證據層級差異",
      calloutBody:
        "只有「股市隱者」的集中度提醒進到已發布正文條文（c24、c34）與 2330 索引列；另外三個 3,000–3,500 目標價都維持在單集報告層級。",
      selectorLabel: "點選節目對照",
      summaryLabel: "觀點整理",
      sourceExcerptLabel: "原始節目摘錄",
      verificationLabel: "核查說明與條文原文",
      publishedClausesLabel: "已發布正文條文",
      watchSource: "看 YouTube 原片",
      indexRowNote: "個股索引列 TWSE:2330 記錄 1 則觀點（股市隱者）。",
      programs: {
        xie: {
          short: "長抱 ADR · 目標 $3,500",
          summary:
            "以台積電 ADR 做長線配置，主張 3,500 元之前不賣；短線面對季線與長上影線則可適度減碼。",
          badge: "單集報告＋正文背景",
          evidenceNote: "3,500 元目標屬於單集報告證據；正文條文 c06 是大盤三項檢查背景。",
        },
        hidden: {
          short: "提醒集中度風險 · 檢視重疊",
          summary:
            "肯定台積電長期競爭力，但提醒台股投資人買台積電＋0050＋AI 容易過度集中，建議檢視重疊比例；空手者可逢回佈局。",
          badge: "已發布正文條文",
          evidenceNote: "c24 與 c34 皆為已發布且有證據支持的條文，並對應索引列 TWSE:2330。",
        },
        guo: {
          short: "V 型反轉 · 目標 $3,000",
          summary:
            "把反彈定位成 V 型反轉並重申「大盤五萬、台積電三千」，直接目標價保留在單集報告層級。",
          badge: "單集報告＋正文背景",
          evidenceNote: "3,000 元目標屬於單集報告證據；正文條文 c05 為整體偏多敘事。",
        },
        ebc: {
          short: "EPS 150 × 20 倍 → $3,000",
          summary:
            "以明年 EPS 150 元乘 20 倍本益比推算 3,000 元與大盤 54,000 點，維持在單集報告層級。",
          badge: "單集報告＋正文背景",
          evidenceNote: "3,000 元目標屬於單集報告證據；正文條文 c03 討論外資買超與資金面。",
        },
      },
    },
    rigor: {
      eyebrow: "實際抓過的兩個工程問題",
      title: "抓出重複計算，也驗證離線能撐得住。",
      note: "來自不同日期的兩筆實戰紀錄：12/12 獨立審查抓出索引重複歸因，12/15 離線測試證實斷開供應商也能重現結果。",
      attribution: {
        label: "12/12 · 歸因抓錯",
        title: "AVGO 觀點數：修正重複計算後 8 → 6",
        statLabel: "AVGO 索引觀點數",
        statNote: "移除跨節目整理重複歸類後減少 2 筆",
        callout: "6 則觀點不等於 6 票——系統自己寫的跨節目彙整句被重複記在兩個頻道名下。",
        body: "管線產出的一句涵蓋三檔節目的彙整句，同時被當成中期觀點記進「視野」和「貝拉」。修完規則後，跨節目彙整句不再被當成各頻道獨立觀點。",
        reviewTitle: "獨立審查結果",
        articleBody: "文章正文",
        editionOverall: "整期綜合",
        invented: "無中生有主張",
        finding: "文章正文過關，整期略低於 90% 門檻正好幫我抓出索引生成器 bug。",
      },
      fallback: {
        label: "12/15 · 離線降級驗證",
        title: "0 次供應商違規，離線重算一致",
        statLabel: "供應商階段違規",
        statNote: "12/16 重跑已用離線備援完成交付（exit 0）",
        body: "修完閱讀器紀錄列問題後，直接用本地存檔離線重算，零網路探索呼叫、零線上供應商依賴，結果與基準完全一致。",
        invariantsTitle: "已驗證不變量",
        invariants: {
          provider: "供應商階段違規",
          normalized: "基準與候選的正規化日報完全一致",
          sdkProbe: "非預期 SDK 呼叫",
          network: "網路探索呼叫",
          frozen: "既有輸入檔保持未動",
        },
        yes: "是",
        no: "否",
        readerSummary: "",
        sandboxTitle: "這份驗證的邊界",
        sandboxBody: "驗證的是靜態建置目錄；線上伺服器回讀與下游供應商階段由另外的整合測試涵蓋。",
      },
    },
  },
  m2: {
    disclaimer:
      "這裡展示的是公開 OHLCV 上的策略研究實驗室證據，不是投資建議，沒有實盤下單，也不宣稱找到必勝策略。",
    sourceLine:
      "凍結 Q_bridge M2 研究資料 · 260 交易日 OHLCV · 3 個真實案例 · 本機打包 TradingView Lightweight Charts。",
    overview: {
      labEyebrow: "策略研究實驗室 · 替代指標 vs. 真實構念",
      labTitle: "回測工具是現成的，難的是資料與定義",
      labIntro:
        "在問「這個策略到底會不會賺錢」之前，還有一個更硬的問題得先解掉：程式碼算出來那條線，到底是不是我眼睛看到的波動收斂型態（VCP）與關鍵突破價（Pivot）——還是我一直在回測髒資料和寫壞的替代指標？",
      toolingLabel: "站在開源工具上（不是從零重刻回測引擎）",
      toolingBody:
        "Q_bridge M2 直接整合既有的 Python 開源回測／分析工具與公開台股資料源（FinMind、Yahoo Finance、證交所／櫃買中心官方交易日曆）。我沒有去重造輪子寫商業引擎，而是把心力花在資料防呆、樣本分母稽核，以及戳破回測幻覺。",
      gatesLabel: "相信任何回測數字之前，先過這四道關卡",
      gates: [
        {
          step: "01",
          tag: "先看資料乾不乾淨",
          title: "資料正確性與衛生：缺資料不等於休市",
          body: "還沒寫策略之前，我先被資料坑了好幾輪——供應商缺一整天、交易日曆標錯、或是後面補資料不小心改寫歷史快取，都會讓回測結果悄悄失真。",
          facts: [
            "2025-08-01 供應商大缺口：1,967 / 1,984 檔回傳空值，但加權指數（23,434.38）、櫃買指數（234.03）和 3 檔個股當天明明有正常交易。",
            "日曆與補班日缺口：修正本地日曆把 2023-01-17（農曆年前封關日）誤標休市的問題；同時揭露早期週六補交易日在 Yahoo 缺了約 92–94% 的 K 棒。",
            "把資料視窗從 244 天拉長到 1,236 個交易日（不再為了遷就薄資料縮短型態規則），核對除權息還原與成交量重編，並把「每日會更新的快取」跟「不可變的凍結研究快照」徹底切開。",
          ],
        },
        {
          step: "02",
          tag: "再看分母偏不偏",
          title: "收盤確認抽樣，偷偷吃掉 45% 盤中失敗突破",
          body: "最早的坑是還沒把目標定義清楚就急著丟 ML；接著用不看後續結果的當下時點帳本一查，才發現光靠收盤確認篩事件，樣本分母早就歪了。",
          facts: [
            "當下時點稽核證實：只看收盤確認的抽樣，無聲無息丟掉了 45.0%（5,394 次裡有 2,428 次）盤中衝過 Pivot 卻失敗收黑的嘗試。",
            "等於每次收盤成功背後，都藏著約 0.82 次看不見的盤中失敗——分母不補回來，回測看起來永遠比現實漂亮。",
          ],
        },
        {
          step: "03",
          tag: "核對替代指標是否失真",
          title: "程式碼真的抓到我眼睛看到的型態跟 Pivot 嗎？",
          body: "把看圖直覺寫成規則時，最容易踩到「替代指標看似合理、其實跟眼睛看完全不同」的坑，連 AI 也很容易替漂亮數字編出合理說法。",
          facts: [
            "硬切 15/15/15 天視窗，會把同一段單邊下跌硬拆成看似收斂的假結構。",
            "舊規則 P60（60 日高點）容易抓到孤立的長上影線；換成雙測試壓力規則 R2T 後，和人工視覺壓力帶的對齊率反而掉下來（26.8% → 24.6%）。",
            "在 138 個符合緊密收斂條件（TQC）的案例中，R2T 表面少賠 7.01R（R＝單筆預設停損風險）：其中 97 個案例根本沒給進場價（比舊規則少賠 +9.40R），其餘 41 個有給價的案例反比舊規則差 2.39R，實際成交筆數從 56 筆掉到 22 筆（每持有 100 根 K 棒由 −3.22R 惡化到 −4.63R）。",
          ],
        },
        {
          step: "04",
          tag: "我到底否決了什麼？",
          title: "否決的是寫壞的替代規則（R2T），不是 VCP 方法本身",
          body: "留下負面結果不是為了說「技術型態沒用」，而是為了搞清楚：現在測出來的失敗，是方法本身不行，還是寫出來的替代指標跟不上肉眼定義。",
          facts: [
            "研究結論：明確否決 R2T 與失真的替代規則；自然 VCP 本身維持「尚未證實」，不隨便下定論。",
            "這頁想分享的是怎麼抓出資料缺口、選樣偏差與回測幻覺，不是公開交易訊號。",
          ],
        },
      ],
      label: "972 案凍結審計 · R2T 假改善拆解",
      title: "不用先點圖，白話結論跟量化數字直接攤在這裡。",
      note: "給非量化背景看白話邏輯，給量化工程師看完整群組分母與 138 案歸因。",
      plainLabel: "白話重點",
      plainTitle: "為什麼「少賠」只是因為少做交易？",
      plainPoints: [
        "事後看 K 線圖一定特別準：因為你已經知道哪裡漲起來了，眼睛會自動忽略當時一樣好看但後來跌爛的案例。",
        "如果不在看結果前把候選清單凍結起來，破掉的案例會悄悄消失，選樣偏差會讓任何規則看起來都很神。",
        "在 972 個凍結的真實視覺案例裡（981 筆掃描扣掉 9 筆不可交易），新規則 R2T 表面上看起來少賠了 7.01R。",
        "把 138 個 TQC 案例拆開就破功了：其中 97 個案例根本沒給進場價（+9.40R 差額），其餘 41 個案例反比舊規則差 2.39R，實際成交從 56 筆降到 22 筆。少出手不等於辨識變準，所以我直接否決 R2T。",
      ],
      quantLabel: "量化審計與歸因",
      quantTitle: "凍結樣本分母與 138 案拆解。",
      auditTitle: "凍結樣本審計",
      auditNote:
        "兩次掃描共 981 筆凍結列，扣除 9 筆不可交易後共讀完 972 個視覺案例；399 個有效未破壞對齊群組與 138 個 TQC（緊密收斂合格）案例皆來自 9/30 主掃描。",
      frozenRowsLabel: "凍結掃描列",
      visualCasesLabel: "實際讀完視覺案例",
      excludedLabel: "不可交易排除",
      alignmentLabel: "有效未破壞對齊群組",
      tqcLabel: "TQC 緊密收斂案例",
      decompositionTitle: "138 案例 TQC 拆解",
      decompositionNote:
        "R＝單筆交易預先設定的最大停損風險。138 個案例中，R2T 在 97 個案例沒有給出進場價（貢獻 +9.40R 差額），其餘 41 個案例比舊規則差 2.39R，整體少賠 7.01R；實際成交從 56 筆降到 22 筆，且每百根持倉 K 棒表現惡化。",
      noPriceLabel: "未給價案例數",
      stillPricedLabel: "仍有給價案例數",
      netLabel: "整體少賠差額",
      decompositionCasesLabel: "個 TQC 案例",
      heldBarsLabel: "每持有 100 根 K 棒 R（惡化）",
      fillsLabel: "實際成交筆數",
      perSlotLabel: "每槽位平均 R",
      verdictLabel: "實驗室結論",
      verdictTitle: "否決 R2T（否決失真替代指標，不否定 VCP）。",
      verdictBody:
        "表面少賠 7.01R 是靠 97 個案例未給價（實際成交從 56 筆降到 22 筆）換來的，不是 Pivot 抓得更準；每持有 100 根 K 棒的 R 從 −3.22R 惡化到 −4.63R。",
    },
    replay: {
      label: "親手滑滑看 · TradingView K 線重播",
      title: "挑三檔真實案例，體會把「眼睛看到的壓力」寫成程式碼有多難。",
      note: "先從 1416.TW 開始（也可切 1560.TW、2881.TW），在 260 個交易日的本機 TradingView K 線圖上縮放、試著標出你覺得合理的 Pivot，再揭曉 P60、R2T 與視覺壓力帶對照看看。",
    },
    tickerLabel: "選擇案例",
    lookbackLabel: "顯示交易日數",
    sessions: "{n} 個交易日",
    chart: {
      instructions:
        "點擊圖表或拉動滑桿標出你的 Pivot；滾輪／雙指可縮放，拖曳可平移，雙擊右側價格軸可重設視角。",
      ariaLabel: "{symbol} K 線圖。點擊可標記關鍵價。目前關鍵價：{pivot}。",
      pivotNotSet: "尚未標記",
      pivotSet: "關鍵價 {price} · {date}",
      sliderLabel: "你標記的關鍵價",
      rangeNote: "顯示至 {T} 的最近 {shown} / {total} 個交易日。",
      reveal: "揭曉 P60、R2T 與視覺壓力帶",
      hide: "隱藏疊層",
      reset: "重設",
      zoomHint: "滾輪或雙指縮放，拖曳平移。",
      hiddenNote: "不一定要先標記關鍵價，隨時都可以直接點「揭曉」看三條線的落差。",
      legend: {
        pivot: "你的關鍵價",
        p60: "P60",
        r2t: "R2T 區間",
        band: "視覺壓力帶",
        up: "上漲 K 棒",
        down: "下跌 K 棒",
      },
      tableSummary: "OHLCV 摘要與價位（無障礙文字表）",
      tableNote: "此表列出最近 10 個交易日；上方圖表會依你選的區間顯示完整 K 線。",
      date: "日期",
      open: "開盤",
      high: "最高",
      low: "最低",
      close: "收盤",
      nonTqc: "非 TQC",
      levelsTitle: "揭曉價位",
      latestBarsTitle: "最近 10 個交易日",
    },
    details: {
      p60Title: "P60",
      r2tTitle: "R2T",
      bandTitle: "視覺壓力帶",
      caseTitle: "案例摘要",
      noR2tBand: "無 R2T 配對",
      noVisualBand: "無有效視覺壓力帶",
      trigger: "觸發價",
      floor: "下緣",
      reason: "原因",
      known: "已知日",
      resetDate: "重設日",
      date: "日期",
      state: "T 日狀態",
      structure: "結構",
      confidence: "信心",
      triggerWhy: "判讀依據",
      slot: "槽位",
      outcome: "結果",
      old: "舊規則",
      new: "新規則",
      delta: "差異",
      tqc: "TQC",
      T: "基準日 T",
      close: "收盤",
    },
  },
};
