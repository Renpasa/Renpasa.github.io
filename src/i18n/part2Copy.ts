/* Bilingual EN + Traditional Chinese copy for M2 Visual/Tester and Biomedical Story/Lab. */

export const part2En = {
  "m2Bull": {
    "eyebrow": "Bull market vs. backtest",
    "title": "Breakouts looked easy until I tested the rule properly",
    "intro": "From July 2022 to December 2026 the Taiwan index fund 0050.TW more than tripled. P60, a rule that buys new 60-day highs, looked good on the charts. Both curves here come from the frozen backtest below.",
    "stageTitle": "Bull market and backtest",
    "cta": "Inspect all 843 trades",
    "phases": [
      {
        "label": "The bull market",
        "caption": "Holding 0050.TW returned +248.8% (+32.9% a year, Sharpe 1.28). It broke to a fresh 60-session high 16 times after at least 15 quiet sessions."
      },
      {
        "label": "Four problems in the backtest",
        "caption": "A data hole, a biased sample, a −42.6% drawdown and a replacement rule that lost less only by skipping 97 cases."
      },
      {
        "label": "The result",
        "caption": "P60 returned +113.6% (+18.9% a year, Sharpe 0.78). It lost to the index fund on every measure here."
      }
    ],
    "scoreboard": [
      "Total return",
      "Yearly return (CAGR)",
      "Sharpe ratio",
      "Max drawdown"
    ],
    "canvas": {
      "dividends": "0050.TW, dividends included",
      "newHighShort": "▲ new 60-session high",
      "newHighLong": "▲ new 60-session high after a quiet stretch",
      "cagrSharpe": "+32.9% a year   Sharpe 1.28",
      "breakoutLevel": "breakout level",
      "worst0050": "0050 worst",
      "skipped": "97 no-price",
      "traded": "41 priced",
      "headline": "headline",
      "problems": [
        {
          "title": "symbols came back empty",
          "body": "The provider returned nulls for 2025-08-01, a day the market traded."
        },
        {
          "title": "of breakout attempts were missing",
          "body": "2,428 of 5,394 broke out intraday, failed by the close and were never counted."
        },
        {
          "title": "from peak to trough",
          "body": "P60 took 14 months to reach bottom. The index fund's worst drop was −27.5%."
        },
        {
          "title": "was not a real improvement",
          "body": "R2T gave no entry price on 97 cases (fills fell 56 → 22). The 41 priced cases did 2.39R worse vs. P60."
        }
      ],
      "p60LastLed": "P60 last led",
      "shorterBetter": "shorter is better",
      "finishedBehind": "P60 finished 135.2 points behind."
    }
  },
  "m2Tester": {
    "eyebrow": "Live Frozen Backtest Demo · P60 Daily Scan vs. 0050.TW",
    "title": "843 Trades, Full Equity Curve & Per-Trade K-Line Explorer",
    "badge": "LOST TO 0050.TW INDEX · NO EDGE CLAIMED",
    "body": "This is the actual frozen P60 strategy backtest page straight from Q_bridge M2—100% static, no backend. It replays 843 Taiwan equity trades from a sealed ledger against 0050.TW (with equity curve, drawdown, per-trade max gain/loss excursions, monthly returns, and clickable candlestick charts for every trade). Even in a roaring bull market, the rule lost to the index fund.",
    "metrics": [
      {
        "label": "Total Return",
        "note": "2022-07-21 → 2026-12-10"
      },
      {
        "label": "Annualized (CAGR)",
        "note": "P60 lagged buy-and-hold"
      },
      {
        "label": "Sharpe Ratio",
        "note": "Lower risk-adjusted return"
      },
      {
        "label": "Max Drawdown",
        "note": "Deeper peak-to-trough pain"
      },
      {
        "label": "Trades · Win Rate · PF",
        "bench": "7 / 200 order runs beat 0050",
        "note": "Avg win +17.0% vs avg loss −7.2%"
      }
    ],
    "openFull": "Open Full 843-Trade Backtest Page",
    "hideInline": "Hide Inline Preview",
    "showInline": "Preview Interactive Backtest Here",
    "footnote": "History was seen during research · delisted stocks missing · no real orders",
    "inlineHeader": "Inline preview · Q_bridge M2 P60 Frozen Backtest (843 trades vs. 0050.TW)",
    "openFullScreen": "Open full screen"
  },
  "bioStory": {
    "eyebrow": "How the thesis works",
    "title": "From four noisy signals to a prediction I can explain",
    "intro": "My master's thesis reads a person's physiological state from brain, heart, breathing and skin signals. Two parts took the most work: cleaning the recordings without damaging them, and getting an honest test out of a small dataset.",
    "stageTitle": "Thesis pipeline",
    "disclaimer": "Synthetic illustration. The waveforms, counts, scores and SHAP values are made up to show the method. None of them come from a real recording or from the thesis results.",
    "phases": [
      {
        "label": "Record four signals together",
        "caption": "Brain, heart, breathing and skin, all on one clock. Blinks, muscle noise, drift and movement get recorded too."
      },
      {
        "label": "Remove noise, keep the peaks",
        "caption": "I compared filters side by side. The right one clears the noise and leaves the R-peaks and alpha waves standing."
      },
      {
        "label": "Test on data the model never saw",
        "caption": "Three checks pick the features. Leave-one-out rounds then compare six classifiers, which guards a small dataset against overfitting."
      },
      {
        "label": "Ask why it made that prediction",
        "caption": "SHAP splits one prediction into a signed push from each signal, plus what breathing and heart rhythm add as a pair."
      }
    ],
    "canvas": {
      "sources": [
        "Brain rhythms",
        "Heartbeats",
        "Breathing",
        "Skin conductance"
      ],
      "artifacts": {
        "blink": "blink",
        "baselineDrift": "baseline drift",
        "muscleNoise": "muscle noise",
        "movement": "movement",
        "sensorBump": "sensor bump"
      },
      "cleanLeftShort": "left clean, right raw",
      "cleanLeftLong": "clean to the left of the line, raw to the right",
      "thinTrue": "thin line: true signal",
      "panels": [
        {
          "name": "Too gentle",
          "verdict": "Noise is still in there"
        },
        {
          "name": "Balanced",
          "verdict": "Noise down, shape intact"
        },
        {
          "name": "Too strong",
          "verdict": "Smooth, but the peaks went too"
        }
      ],
      "keptShort": "{n}% kept",
      "keptLong": "{n}% of height kept",
      "keeps": [
        "ECG R-peak",
        "EEG Alpha"
      ],
      "candidates": "Candidates",
      "effectLong": "Effect size",
      "effectShort": "Effect",
      "loocvShort": "each row is one round",
      "loocvLong": "each row is one round, each column one recording",
      "roundTrain": "Round {n}: train",
      "testLeftOut": "test on the one left out",
      "gridSearch": "grid search",
      "thesisBeat": "In the thesis, all four signals together beat every single-signal model.",
      "workingPair": "working as a pair",
      "pushNotes": [
        "Heart rhythm pushed the score up the most.",
        "Alpha waves at the back of the head pushed it up.",
        "Small skin responses pushed it back down.",
        "Breath spacing alone added a little.",
        "Breathing and heart rhythm added this only together."
      ],
      "baseValue": "Base value",
      "prediction": "Prediction",
      "whyPair": "Why those two work as a pair",
      "breathing": "Breathing",
      "shadedBreathIn": "shaded: breath in",
      "heartbeats": "Heartbeats",
      "rsaShort": "Beats bunch up on each breath in (RSA).",
      "rsaLong": "Beats bunch up on each breath in and spread out on each breath out. That is respiratory sinus arrhythmia (RSA).",
      "syntheticShort": "synthetic",
      "syntheticLong": "synthetic example"
    }
  },
  "bioLab": {
    "eyebrow": "Advanced Interactive Showcase",
    "title": "Denoising & SHAP Deep-Dive Lab",
    "intro": "Now you hold the controls. Break the signal with a bad filter, or move one input and see the explanation change. Everything here runs on synthetic data in your browser.",
    "tracks": [
      {
        "tag": "Track A",
        "title": "Master's Thesis · 4-Modality Fusion + SHAP"
      },
      {
        "tag": "Track B",
        "title": "Wearable PPG · Fine Hand Motion & Force · Random Forest"
      }
    ],
    "strengths": [
      "Raw",
      "Gentle",
      "Balanced",
      "Aggressive"
    ],
    "filterHeading": "Find the filter that keeps the feature",
    "filterIntro": "Each channel has its own noise and its own detail to protect. Pick one, then try all four settings. The percentages are measured on the synthetic signal you see.",
    "rawPrefix": "Raw",
    "noFilter": "No filter",
    "filterSuffix": "filter",
    "thinShort": "thin: true signal",
    "thinLong": "thin line: true signal",
    "syntheticCaption": "Synthetic waveform, no real recording",
    "noiseLeft": "Noise left",
    "signals": [
      {
        "keeps": "R-peak height",
        "noiseLabel": "baseline drift and muscle noise"
      },
      {
        "keeps": "Alpha wave height",
        "noiseLabel": "eye blinks and muscle noise"
      },
      {
        "keeps": "Breath height",
        "noiseLabel": "movement, drift and heartbeat ripple"
      },
      {
        "keeps": "Small skin response",
        "noiseLabel": "sensor bumps, jitter and drift"
      }
    ],
    "ppgSignal": {
      "name": "Wrist PPG",
      "keeps": "Pulse height",
      "noiseLabel": "hand motion, larger than the pulse"
    },
    "verdicts": [
      "Nothing is removed yet. A feature computed here mostly measures the noise.",
      "The shape is safe, but the noise that is left still moves every feature.",
      "This is the trade I look for: most of the noise is gone and the feature is still there.",
      "This looks the cleanest and is the wrong choice. The filter removed the feature along with the noise."
    ],
    "shapHeading": "SHAP Game-Theoretic Attribution Explorer",
    "shapIntro": "Drag a signal above or below its average and see which way it pushes the score. This is a small teaching model with weights I made up. It shows how Shapley attribution works and is not the thesis model or anyone's data.",
    "presets": [
      "Slow, steady breathing",
      "Quick breathing, active skin",
      "Average on everything"
    ],
    "levels": {
      "avg": "average",
      "above": "above average",
      "below": "below average"
    },
    "shapExplain": "Shapley values come from game theory. Let the four features join the model in every possible order, all 24 of them. Record how far each one moves the score as it joins, then take the average. The bars are computed that way as you drag.",
    "waterfallTitle": "Toy model score, from 0 to 1",
    "waterfallNote": "Illustrative values, no real data",
    "baseValue": "Base value",
    "prediction": "Prediction",
    "pairDetailSplit": "the pair",
    "pairDetailShared": "shared above",
    "pairTitle": "RES × HRV: the pair effect",
    "pairDesc": "The heart speeds up on each breath in and slows on each breath out. This is respiratory sinus arrhythmia (RSA), so the two channels carry linked information.",
    "pairButton": "Show the pair as its own bar",
    "hrvAlone": "HRV alone",
    "resAlone": "RES alone",
    "extraBoth": "Extra when both are known",
    "bothTogether": "Both together",
    "ppgHeading": "Read grip force through hand motion",
    "ppgIntro": "In this toy version a firmer grip means a smaller pulse. Choose a grip, then change the filter and watch the votes.",
    "forces": [
      "Rest",
      "Light grip",
      "Firm grip"
    ],
    "forestTitle": "What a small forest would vote",
    "forestDesc": "Toy version: nine trees, each reading the pulse height of one beat from the filtered trace.",
    "forestResult": "Actual: {actual}. Forest says: {predicted}.",
    "ppgNotes": [
      {
        "term": "Goal",
        "detail": "Recognise fine hand gestures and discrete force levels from an optical wrist sensor."
      },
      {
        "term": "Hard part",
        "detail": "Moving the hand changes the light reading more than the pulse does, so filtering comes first."
      },
      {
        "term": "Model",
        "detail": "Random Forest on features computed from the filtered time series."
      }
    ]
  }
} as const;

export type Part2Copy = typeof part2En;

export const part2Zh: Part2Copy = {
  "m2Bull": {
    "eyebrow": "多頭行情 vs. 回測",
    "title": "突破看起來很容易，直到我認真回測這條規則",
    "intro": "從 2022 年 7 月到 2026 年 12 月，台灣指數基金 0050.TW 漲到超過三倍。P60 這條買進 60 日新高的規則，在走勢圖上看起來很漂亮。這裡的兩條曲線都來自下方那份凍結回測。",
    "stageTitle": "多頭行情與回測",
    "cta": "查看全部 843 筆交易",
    "phases": [
      {
        "label": "多頭行情",
        "caption": "持有 0050.TW 的報酬為 +248.8%（年化 +32.9%，Sharpe 1.28）。期間沉寂至少 15 個交易日後再創 60 日新高，共 16 次。"
      },
      {
        "label": "回測裡的四個問題",
        "caption": "一個資料缺口、一份有偏誤的樣本、一次 −42.6% 的回撤，以及一條靠 97 個案例沒給價才少賠的替代規則。"
      },
      {
        "label": "結果",
        "caption": "P60 的報酬是 +113.6%（年化 +18.9%，Sharpe 0.78）。在這裡的每一項指標上，它都輸給指數基金。"
      }
    ],
    "scoreboard": [
      "總報酬",
      "年化報酬（CAGR）",
      "Sharpe 比率（夏普值）",
      "最大回撤"
    ],
    "canvas": {
      "dividends": "0050.TW，含股利",
      "newHighShort": "▲ 60 日新高",
      "newHighLong": "▲ 沉寂後再創 60 日新高",
      "cagrSharpe": "年化 +32.9%   Sharpe 1.28",
      "breakoutLevel": "突破價位",
      "worst0050": "0050 最差",
      "skipped": "97 筆無價位",
      "traded": "41 筆有價位",
      "headline": "主要數字",
      "problems": [
        {
          "title": "股票代號回傳空白",
          "body": "資料供應商在 2025-08-01 回傳 null，但當天市場有交易。"
        },
        {
          "title": "的突破嘗試被漏算",
          "body": "5,394 次中有 2,428 次盤中突破後、收盤前失敗，完全沒被計入。"
        },
        {
          "title": "從高點到谷底",
          "body": "P60 花了 14 個月才見底。指數基金最慘的跌幅是 −27.5%。"
        },
        {
          "title": "並不是真正的改善",
          "body": "R2T 在 97 個案例未給價（實際成交從 56 筆降到 22 筆），其餘 41 個有給價的案例比舊規則差了 2.39R。"
        }
      ],
      "p60LastLed": "P60 最後一次領先",
      "shorterBetter": "越短越好",
      "finishedBehind": "P60 最終落後 135.2 個百分點。"
    }
  },
  "m2Tester": {
    "eyebrow": "凍結回測互動展示 · P60 每日掃描 vs. 0050.TW",
    "title": "843 筆交易、完整資金曲線與逐筆 K 線探索器",
    "badge": "輸給 0050.TW 指數 · 不宣稱有優勢",
    "body": "這就是直接來自 Q_bridge M2 的 P60 策略凍結回測頁面——100% 靜態，沒有後端。它從封存帳本重播 843 筆台股交易，並與 0050.TW 對照（包含資金曲線、回撤、每筆最大浮虧／最大浮盈、月報酬，以及每筆交易都能點開的 K 線圖）。就算在大多頭行情裡，這條規則還是輸給了指數基金。",
    "metrics": [
      {
        "label": "總報酬",
        "note": "2022-07-21 → 2026-12-10"
      },
      {
        "label": "年化報酬（CAGR）",
        "note": "P60 落後買進持有"
      },
      {
        "label": "Sharpe 比率（夏普值）",
        "note": "風險調整後報酬較低"
      },
      {
        "label": "最大回撤",
        "note": "從高點到谷底的跌幅更深"
      },
      {
        "label": "交易數 · 勝率 · 獲利因子（PF）",
        "bench": "7 / 200 次排序測試贏過 0050",
        "note": "平均獲利 +17.0%，平均虧損 −7.2%"
      }
    ],
    "openFull": "開啟完整 843 筆交易回測頁面",
    "hideInline": "隱藏內嵌預覽",
    "showInline": "在這裡預覽互動回測",
    "footnote": "研究時已看過歷史資料 · 缺少下市股票 · 沒有真實下單",
    "inlineHeader": "內嵌預覽 · Q_bridge M2 P60 凍結回測（843 筆交易 vs. 0050.TW）",
    "openFullScreen": "開啟全螢幕"
  },
  "bioStory": {
    "eyebrow": "論文如何運作",
    "title": "從四路帶雜訊的訊號，到一個我能解釋的預測",
    "intro": "我的碩士論文從腦、心臟、呼吸與皮膚訊號，判讀一個人的生理狀態。最花工夫的有兩部分：在不傷到訊號的前提下清理紀錄，以及在小型資料集上做出誠實的測試。",
    "stageTitle": "論文處理流程",
    "disclaimer": "合成示意。波形、計數、分數與 SHAP 值都是為了展示方法而虛構的，沒有一項來自真實紀錄或論文結果。",
    "phases": [
      {
        "label": "同步記錄四路訊號",
        "caption": "腦、心臟、呼吸與皮膚，全都對在同一個時間基準上。眨眼、肌電雜訊、基線漂移和動作也一併被記錄下來。"
      },
      {
        "label": "移除雜訊，保留峰值",
        "caption": "我把濾波器並排比較。對的濾波器能清掉雜訊，讓 R-peaks 和 Alpha 波完整保留下來。"
      },
      {
        "label": "在模型沒看過的資料上測試",
        "caption": "三道檢查先挑出特徵。接著用留一法交叉驗證回合比較六個分類器，避免小型資料集過度擬合。"
      },
      {
        "label": "追問模型為什麼做出這個預測",
        "caption": "SHAP 把單一預測拆成每路訊號帶正負號的推力，再加上呼吸與心跳節律成對時額外多出的貢獻。"
      }
    ],
    "canvas": {
      "sources": [
        "腦波節律",
        "心跳",
        "呼吸",
        "皮膚電導"
      ],
      "artifacts": {
        "blink": "眨眼",
        "baselineDrift": "基線漂移",
        "muscleNoise": "肌電雜訊",
        "movement": "動作",
        "sensorBump": "感測器突波"
      },
      "cleanLeftShort": "左乾淨，右原始",
      "cleanLeftLong": "線的左邊是清理後訊號，右邊是原始訊號",
      "thinTrue": "細線：真實訊號",
      "panels": [
        {
          "name": "太溫和",
          "verdict": "雜訊還在裡面"
        },
        {
          "name": "均衡",
          "verdict": "雜訊降低，波形完整"
        },
        {
          "name": "太強",
          "verdict": "變平滑了，但峰值也不見了"
        }
      ],
      "keptShort": "保留 {n}%",
      "keptLong": "保留原始高度的 {n}%",
      "keeps": [
        "ECG R-peak",
        "EEG Alpha"
      ],
      "candidates": "候選特徵",
      "effectLong": "效果量",
      "effectShort": "效果",
      "loocvShort": "每列是一回合",
      "loocvLong": "每列是一回合，每欄是一筆紀錄",
      "roundTrain": "第 {n} 回合：訓練",
      "testLeftOut": "用被留下的那一筆測試",
      "gridSearch": "網格搜尋",
      "thesisBeat": "在論文裡，四路訊號合在一起，贏過每一個單一訊號模型。",
      "workingPair": "成對運作",
      "pushNotes": [
        "心跳節律把分數往上推得最多。",
        "後腦的 Alpha 波把分數往上推。",
        "小幅度的皮膚反應把分數往下推。",
        "單看呼吸間隔，只多加了一點點。",
        "呼吸和心跳節律只有一起出現時，才加進這一份貢獻。"
      ],
      "baseValue": "基準值",
      "prediction": "預測值",
      "whyPair": "為什麼這兩路能成對運作",
      "breathing": "呼吸",
      "shadedBreathIn": "陰影：吸氣",
      "heartbeats": "心跳",
      "rsaShort": "每次吸氣，心跳就變密（RSA）。",
      "rsaLong": "吸氣時心跳變密，呼氣時散開。這就是呼吸性竇性心律變異（RSA）。",
      "syntheticShort": "合成",
      "syntheticLong": "合成範例"
    }
  },
  "bioLab": {
    "eyebrow": "進階互動展示",
    "title": "降噪與 SHAP 深度探索實驗室",
    "intro": "現在控制器在你手上。用一個不合適的濾波器把訊號弄壞，或拖動某個輸入，看看解釋怎麼變。這裡全部都用合成資料，直接在瀏覽器裡執行。",
    "tracks": [
      {
        "tag": "Track A",
        "title": "碩士論文 · 四模態融合 + SHAP"
      },
      {
        "tag": "Track B",
        "title": "穿戴式 PPG · 手部精細動作與施力 · Random Forest"
      }
    ],
    "strengths": [
      "原始",
      "溫和",
      "均衡",
      "強力"
    ],
    "filterHeading": "找出能保留特徵的濾波器",
    "filterIntro": "每個通道都有自己的雜訊，也有各自要保護的細節。選一個通道，再把四種設定都試一遍。百分比是直接在你看到的合成訊號上量出來的。",
    "rawPrefix": "原始",
    "noFilter": "不濾波",
    "filterSuffix": "濾波",
    "thinShort": "細線：真實訊號",
    "thinLong": "細線代表真實訊號",
    "syntheticCaption": "合成波形，非真實紀錄",
    "noiseLeft": "剩餘雜訊",
    "signals": [
      {
        "keeps": "R-peak 高度",
        "noiseLabel": "基線漂移與肌電雜訊"
      },
      {
        "keeps": "Alpha 波高度",
        "noiseLabel": "眨眼與肌電雜訊"
      },
      {
        "keeps": "呼吸波高度",
        "noiseLabel": "動作、漂移與心跳漣波"
      },
      {
        "keeps": "皮膚小幅反應",
        "noiseLabel": "感測器突波、抖動與漂移"
      }
    ],
    "ppgSignal": {
      "name": "手腕 PPG",
      "keeps": "脈搏高度",
      "noiseLabel": "手部動作，幅度比脈搏還大"
    },
    "verdicts": [
      "目前什麼都還沒移除。在這裡算出來的特徵，量到的大多是雜訊。",
      "波形保住了，但剩下的雜訊還是會讓每個特徵跟著晃。",
      "這正是我在找的取捨：大部分雜訊不見了，特徵還留在原地。",
      "這看起來最乾淨，卻是最錯的選擇。濾波器把特徵連同雜訊一起移除了。"
    ],
    "shapHeading": "SHAP 博弈論歸因探索器",
    "shapIntro": "把某路訊號拖到平均之上或之下，看看它把分數往哪邊推。這是一個小型教學模型，權重是我自己編的。它用來展示 Shapley 歸因怎麼運作，不是論文模型，也不是任何人的資料。",
    "presets": [
      "慢而穩定的呼吸",
      "呼吸急促，皮膚反應活躍",
      "全部設在平均值"
    ],
    "levels": {
      "avg": "平均",
      "above": "高於平均",
      "below": "低於平均"
    },
    "shapExplain": "Shapley 值來自博弈論。讓四個特徵用所有可能的順序加入模型，總共 24 種。記錄每個特徵加入時把分數推動了多少，再取平均。你拖曳時，長條就是這樣算出來的。",
    "waterfallTitle": "玩具模型分數，從 0 到 1",
    "waterfallNote": "示意數值，非真實資料",
    "baseValue": "基準值",
    "prediction": "預測值",
    "pairDetailSplit": "成對部分",
    "pairDetailShared": "共用部分見上方",
    "pairTitle": "RES × HRV：成對效應",
    "pairDesc": "吸氣時心跳加快，呼氣時變慢。這就是呼吸性竇性心律變異（RSA），所以這兩個通道帶著彼此連動的資訊。",
    "pairButton": "把這組配對顯示成獨立長條",
    "hrvAlone": "單獨看 HRV",
    "resAlone": "單獨看 RES",
    "extraBoth": "兩者都知道時多出的部分",
    "bothTogether": "兩者一起",
    "ppgHeading": "從手部動作讀出握力",
    "ppgIntro": "在這個玩具版本裡，握得越緊，脈搏越小。選一個握力，再切換濾波器，看投票怎麼變。",
    "forces": [
      "放鬆",
      "輕握",
      "緊握"
    ],
    "forestTitle": "一座小森林會怎麼投票",
    "forestDesc": "玩具版：九棵樹，每一棵都從濾波後的波形讀取一次心跳的脈搏高度。",
    "forestResult": "實際：{actual}。森林說：{predicted}。",
    "ppgNotes": [
      {
        "term": "目標",
        "detail": "用光學手腕感測器辨識細微手勢與離散的施力等級。"
      },
      {
        "term": "難處",
        "detail": "手部移動造成的光學讀值變化，比脈搏本身還大，所以濾波得先做。"
      },
      {
        "term": "模型",
        "detail": "用濾波後時間序列算出的特徵跑 Random Forest。"
      }
    ]
  }
} as unknown as Part2Copy;
