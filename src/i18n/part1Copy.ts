/* Bilingual EN + Traditional Chinese copy for AE Lab, AE Scenes, and M1 Story. */

export const part1En = {
  "aeLab": {
    "eyebrow": "Optimization lab",
    "title": "Five changes to AE Factory, and what each one measured",
    "intro": "Pick an experiment to read the problem, the method and the result. The animation replays how each change works. All five are compared in the table at the end.",
    "chooseLabel": "Choose an experiment",
    "problem": "Problem",
    "whatIDid": "What I did",
    "before": "Before",
    "after": "After",
    "limit": "Limit.",
    "summaryTitle": "All five, side by side",
    "experimentCol": "Experiment",
    "summaryCols": [
      "Test",
      "Before",
      "After",
      "Limit"
    ],
    "experiments": [
      {
        "id": "supply-chain",
        "tab": "Skill supply chain",
        "headline": "0 unreviewed installs",
        "title": "Closing the public skill registry route",
        "problem": "My agents could run npx skills add -g -y and place any registry package in the global skill path. In December 2026 JFrog disclosed about 9,100 malicious skills.sh packages. 4,164 of them carried loaders that looked for the Windows C: drive from inside WSL, which is how my machine is set up.",
        "method": "I audited every local skill path, removed the install command and moved to a commit-pinned library. Skills are reviewed before they go in, including Chrome's modern-web-guidance@1.0.3 and Google's official Stitch design skills. Every handback records which skills were read and which were actually used.",
        "measurements": [
          {
            "name": "Install source",
            "before": "Public registry",
            "after": "Local library, commit-pinned"
          },
          {
            "name": "Unreviewed registry installs",
            "before": "Possible in any run",
            "after": "0"
          },
          {
            "name": "Evidence of use",
            "before": "None",
            "after": "Receipt in each handback"
          }
        ],
        "limit": "Pinning and CI checks lower the risk. They do not replace reading a skill before it goes in.",
        "summary": {
          "test": "Audit of all local skill paths",
          "before": "Open registry install command",
          "after": "0 unreviewed registry installs",
          "limit": "A person still reviews each skill"
        }
      },
      {
        "id": "ablation",
        "tab": "Playbook ablation",
        "headline": "−33% input tokens",
        "title": "Cutting playbook text that did not change decisions",
        "problem": "Agents spent a large share of their context reading workflow rules. I wanted to know which rules helped before cutting any. On the same model (DeepSeek), the full playbook scored 0.031 below the core version (p = 0.33) and 0.011 above no playbook at all (p = 0.73). Neither difference is distinguishable from noise.",
        "method": "I cut the playbook from 735 to 565 lines, then ran the same takeover task on two isolated repo copies with the same model. Tokens, tool calls and time come from the run receipts. Context size is what the agent reported.",
        "measurements": [
          {
            "name": "Playbook length",
            "before": "735 lines",
            "after": "565 lines",
            "change": "−23%"
          },
          {
            "name": "Self-reported context",
            "before": "~232K chars",
            "after": "~100K chars",
            "change": "−57%"
          },
          {
            "name": "Uncached input tokens",
            "before": "117,451",
            "after": "78,964",
            "change": "−33%"
          },
          {
            "name": "Tool calls",
            "before": "52",
            "after": "44",
            "change": "−15%"
          },
          {
            "name": "Wall time",
            "before": "587 s",
            "after": "621 s",
            "change": "+6%"
          }
        ],
        "limit": "One run per arm shows a direction, not a general effect. The shorter playbook was also slightly slower. Actual billed cost is UNKNOWN.",
        "summary": {
          "test": "Ablation, then a paired takeover (n = 1 per arm)",
          "before": "735 lines, 117,451 uncached input tokens",
          "after": "565 lines, 78,964 tokens (−33%), wall time +6%",
          "limit": "Single pair; billed cost UNKNOWN"
        }
      },
      {
        "id": "relay",
        "tab": "Context and review",
        "headline": "1 private review URL",
        "title": "Taking myself out of the copy-paste loop",
        "problem": "Raw test logs filled the chat context. I was copying prompts, logs and reports between web chats and local coders, and opening old HTML files from the desktop without knowing which one was current.",
        "method": "A log-summarization wrapper (context-mode) now keeps long output on disk and returns a short summary. Each active writer gets its own git worktree. Finished work goes to a local Review Portal reachable only from my own devices, pins each artifact by SHA-256 and retires the card it replaces.",
        "measurements": [
          {
            "name": "Test logs",
            "before": "Pasted into chat",
            "after": "On disk, summary in chat"
          },
          {
            "name": "Parallel writers",
            "before": "Shared checkout",
            "after": "One worktree each"
          },
          {
            "name": "Where I review",
            "before": "Scattered HTML files",
            "after": "1 private URL across repos"
          }
        ],
        "limit": "No time saving is claimed here. GitHub is still where changes are approved and merged.",
        "summary": {
          "test": "Used across active repos",
          "before": "Manual relay and loose HTML files",
          "after": "1 private review URL across repos",
          "limit": "No time saving is claimed"
        }
      },
      {
        "id": "bench",
        "tab": "Regression bench",
        "headline": "3-run baseline",
        "title": "Separating regressions from run-to-run noise",
        "problem": "The same model can score differently on the same task twice. When I changed a prompt, a skill or a model tier, a single spot check could not tell me whether the change caused the drop.",
        "method": "I froze the regression suite in git and ported it to Inspect AI 0.3.298 (an open-source LLM evaluation framework), so each model arm gets identical specs. Three baseline runs set the normal range. A grading page hides which arm produced each answer.",
        "measurements": [
          {
            "name": "Specs",
            "before": "Ad hoc, host-only paths",
            "after": "Frozen in git"
          },
          {
            "name": "Baseline",
            "before": "Single run",
            "after": "3 runs"
          },
          {
            "name": "Grading",
            "before": "Arm names visible",
            "after": "Blind"
          }
        ],
        "limit": "A calibrated bench catches known failure types. Changes still get a trial run in a real repo.",
        "summary": {
          "test": "Same specs across model arms in Inspect AI",
          "before": "Single-run spot checks",
          "after": "3-run baseline with blind grading",
          "limit": "Covers known failure types only"
        }
      },
      {
        "id": "speed",
        "tab": "Verification speed",
        "headline": "337 s → ~95 s",
        "title": "Making the full test suite quick enough to run every time",
        "problem": "The full local suite took 337 seconds. That is long enough to interrupt every iteration, and it gave agents a reason to skip the full check.",
        "method": "I confirmed that a set of old one-off scripts had no external callers and deleted 2,908 lines, adding 33. The remaining tests run across four workers. The security history scan was rewritten to go faster and to check removed lines as well as added ones.",
        "measurements": [
          {
            "name": "Full suite",
            "before": "337 s",
            "after": "~95 s",
            "change": "~3.5×"
          },
          {
            "name": "Security scan",
            "before": "9.2 s",
            "after": "1.8 s",
            "change": "~5×"
          },
          {
            "name": "Unused code",
            "before": "2,908 lines",
            "after": "Removed, +33 added"
          }
        ],
        "limit": "Timed on my WSL workstation. CI times depend on the runner.",
        "summary": {
          "test": "Timed full runs on one workstation",
          "before": "Suite 337 s, scan 9.2 s",
          "after": "Suite ~95 s, scan 1.8 s, 2,908 lines removed",
          "limit": "CI times will differ"
        }
      }
    ]
  },
  "aeScenes": {
    "phases": {
      "supply-chain": {
        "title": "Skill install route",
        "items": [
          {
            "label": "Open route",
            "caption": "One command could put any package in the global skill path."
          },
          {
            "label": "Route removed",
            "caption": "The install command is gone, so the registry has no way in."
          },
          {
            "label": "Pinned and receipted",
            "caption": "Reviewed skills enter at a fixed commit. Each run reports what it used."
          }
        ]
      },
      "ablation": {
        "title": "Playbook ablation",
        "items": [
          {
            "label": "Ablate",
            "caption": "Full playbook against a core version and against none."
          },
          {
            "label": "Cut",
            "caption": "170 lines leave the file, including the changelog."
          },
          {
            "label": "Paired takeover",
            "caption": "Same task and model on two isolated copies, one run each."
          }
        ]
      },
      "relay": {
        "title": "Review handoffs",
        "items": [
          {
            "label": "Copy-paste relay",
            "caption": "I carried every log, prompt and report between tools by hand."
          },
          {
            "label": "Split the work",
            "caption": "One worktree per writer. Long logs become short summaries."
          },
          {
            "label": "One portal",
            "caption": "Each artifact is pinned by hash, and the old card retires."
          }
        ]
      },
      "bench": {
        "title": "Regression bench",
        "items": [
          {
            "label": "Single run",
            "caption": "Any score below the one baseline run looks like a regression."
          },
          {
            "label": "Three-run baseline",
            "caption": "Repeat runs show the normal range. Only one spec falls outside."
          },
          {
            "label": "Blind grading",
            "caption": "Names stay hidden until both answers are graded."
          }
        ]
      },
      "speed": {
        "title": "Verification speed",
        "items": [
          {
            "label": "Suite race",
            "caption": "Both runs share one clock. Totals are measured, block sizes are not."
          },
          {
            "label": "Security scan",
            "caption": "9.2 s to 1.8 s, and it now checks deleted lines too."
          },
          {
            "label": "Lines removed",
            "caption": "2,908 lines had no callers. The change added 33."
          }
        ]
      }
    },
    "canvas": {
      "publicRegistry": "PUBLIC REGISTRY",
      "malicious": "~9,100 malicious",
      "loaders": "4,164 with C: loaders",
      "oneDot": "1 dot = 100 packages",
      "skillPath": "AGENT SKILL PATH",
      "skillPathShort": "SKILL PATH",
      "unreviewed": "unreviewed",
      "route": "route",
      "removed": "removed",
      "installs": "installs",
      "pinnedLib": "PINNED LIBRARY",
      "reviewPin": "review + pin",
      "receipt": "RECEIPT",
      "receiptLong": "RECEIPT IN HANDBACK",
      "linesUnit": "lines",
      "ablationTitle": "ABLATION: SCORE DIFFERENCE",
      "fullCore": "full − core",
      "fullNone": "full − none",
      "noGain": "The full text gave no measurable gain",
      "pairedShort": "PAIRED RUN, n = 1 PER ARM",
      "pairedLong": "PAIRED TAKEOVER, n = 1 PER ARM",
      "ctxChars": "Self-reported context, chars",
      "uncachedTok": "Uncached input tokens",
      "toolCalls": "Tool calls",
      "wallTime": "Wall time",
      "relayBefore": "EVERY HANDOFF GOES THROUGH ME",
      "relayAfter": "ONE DIRECTION, ONE REVIEW LINK",
      "me": "Me",
      "webChat": "Web chat",
      "rawLogs": "Raw logs",
      "desktopHtml": "Desktop HTML",
      "shortSummary": "Short summary",
      "reviewPortal": "Review Portal",
      "fullLogsDisk1": "full logs",
      "fullLogsDisk2": "stay on disk",
      "iDecide": "I decide",
      "tailnetOnly": "Private devices only",
      "retired": "retired",
      "benchTitle": "SAME FROZEN SPECS, TWO ARMS",
      "schematic": "Schematic scores",
      "baselineRun": "baseline run",
      "candidateRun": "candidate run",
      "answerX": "Answer X",
      "answerY": "Answer Y",
      "namesShown": "Names shown after grading",
      "namesHidden": "Graded with names hidden",
      "fullSuite": "FULL TEST SUITE",
      "before1w": "Before: 1 worker",
      "after4w": "After: 4 workers",
      "done95": "done at ~95 s",
      "readyShort": "ready for the next change",
      "readyLong": "ready for the next change while the old run continues",
      "faster35": "~3.5× faster",
      "secScan": "SECURITY HISTORY SCAN",
      "scanAfter": "1.8 s, removed lines included",
      "unusedCode": "UNUSED CODE, LINES TO SCALE",
      "removedCount": "removed",
      "addedCount": "added"
    }
  },
  "m1Story": {
    "eyebrow": "How M1 works",
    "title": "From 22 videos a day to records I can check",
    "intro": "This replays the 21 December 2026 edition with its real channels, stock records and citation numbers. The last step is what I want to build next: a history of what each channel said, checked against what happened.",
    "stageTitle": "M1 from video to record",
    "plannedTag": "(planned)",
    "stances": {
      "bull": "Bullish",
      "bear": "Bearish",
      "split": "Split",
      "wait": "Hold off"
    },
    "records": [
      {
        "name": "TSMC",
        "level": "Buy ≤ 2,080, target 3,000"
      },
      {
        "name": "MediaTek",
        "level": "Support 3,200–3,300"
      },
      {
        "name": "Alchip",
        "level": "Target 4,500–5,000"
      },
      {
        "name": "GlobalWafers",
        "level": "Buy ≤ 640, stop 530"
      },
      {
        "name": "NVIDIA",
        "level": "Support US$125"
      },
      {
        "name": "Oracle",
        "level": "No price level given"
      },
      {
        "name": "Nanya Tech",
        "level": "Trim on a rebound"
      },
      {
        "name": "Advantech",
        "level": "No chasing near 1,000"
      }
    ],
    "measures": [
      {
        "short": "Consistency",
        "long": "Does the stance hold, or change with a reason?"
      },
      {
        "short": "Attribution",
        "long": "Did this channel say it, at the cited moment?"
      },
      {
        "short": "Outcome",
        "long": "What happened after the level or date it gave?"
      }
    ],
    "phases": [
      {
        "label": "Collect the episodes",
        "caption": "22 public videos from 17 channels in one day, with overlapping and conflicting opinions."
      },
      {
        "label": "Split into cited records",
        "caption": "Each record holds a ticker, a stance, a price level and links to the episodes behind it."
      },
      {
        "label": "Track each channel over time",
        "caption": "On the roadmap: follow every channel's calls across days. No scores have been published."
      }
    ],
    "canvas": {
      "ofEpisodes": "{arrived} of {total} episodes",
      "date": "21 Dec 2026",
      "dateShort": "21 Dec",
      "eps": "Eps",
      "episodes": "Episodes",
      "stockRecords": "Stock records",
      "shownShort": "8 shown",
      "shownLong": "8 of the edition's records shown",
      "ticker": "Ticker",
      "stance": "Stance",
      "priceCond": "Price or condition",
      "citedEps": "Cited episodes",
      "oneRow": "One row per channel",
      "roadmapShort": "Roadmap, no scores",
      "roadmapLong": "Roadmap: no scores exist yet",
      "laterShort": "later editions",
      "laterLong": "later daily editions"
    }
  }
} as const;

export type Part1Copy = typeof part1En;

export const part1Zh: Part1Copy = {
  "aeLab": {
    "eyebrow": "最佳化實驗室",
    "title": "對 AE Factory 做了五項改動，以及每一項量測到什麼",
    "intro": "選一個實驗，閱讀問題、方法與結果。動畫會重播每項改動如何運作。五項實驗最後會在表格中並排比較。",
    "chooseLabel": "選擇實驗",
    "problem": "問題",
    "whatIDid": "我做了什麼",
    "before": "之前",
    "after": "之後",
    "limit": "限制。",
    "summaryTitle": "五項並排比較",
    "experimentCol": "實驗",
    "summaryCols": [
      "測試",
      "之前",
      "之後",
      "限制"
    ],
    "experiments": [
      {
        "id": "supply-chain",
        "tab": "Skill 供應鏈",
        "headline": "0 次未審查安裝",
        "title": "封閉公開 skill registry 的進入路徑",
        "problem": "我的 Agent 原本可以執行 npx skills add -g -y，把任何 registry 套件放進全域 skill 路徑。2026 年 12 月，JFrog 揭露約 9,100 個惡意 skills.sh 套件，其中 4,164 個帶有載入器，會尋找掛載的 Windows C: 磁碟（包含 WSL 環境）。",
        "method": "我稽核了每個本機 skill 路徑，移除安裝指令，並改用鎖定 commit 的程式庫。skill 在放進來之前都會先審查，包括 Chrome 的 modern-web-guidance@1.0.3 與 Google 官方的 Stitch 設計 skill。每次交付都會記錄讀過哪些 skill、實際用了哪些。",
        "measurements": [
          {
            "name": "安裝來源",
            "before": "公開 registry",
            "after": "本機程式庫，鎖定 commit"
          },
          {
            "name": "未審查的 registry 安裝",
            "before": "任何一次執行都可能",
            "after": "0"
          },
          {
            "name": "使用證據",
            "before": "無",
            "after": "每次交付附執行紀錄"
          }
        ],
        "limit": "鎖定版本與 CI 檢查能降低風險，但不能取代在放進來之前先讀過 skill。",
        "summary": {
          "test": "稽核所有本機 skill 路徑",
          "before": "開放的 registry 安裝指令",
          "after": "0 次未審查 registry 安裝",
          "limit": "仍須由人審查每個 skill"
        }
      },
      {
        "id": "ablation",
        "tab": "Playbook 消融",
        "headline": "−33% 輸入 token",
        "title": "刪掉不會改變決策的 playbook 文字",
        "problem": "Agent 花掉很大一部分上下文在閱讀工作流程規則。我想先知道哪些規則有幫助，再開始刪。在同一個模型（DeepSeek）上實測時，完整 playbook 比核心版本低 0.031（p = 0.33），比完全沒有 playbook 高 0.011（p = 0.73）。這兩個差異都無法與雜訊區分。",
        "method": "我把 playbook 從 735 行刪到 565 行，接著在兩份隔離的 repo 複本上，用同一個模型跑同樣的接手任務。token、工具呼叫與時間來自執行紀錄。上下文大小是 Agent 自行回報的。",
        "measurements": [
          {
            "name": "Playbook 長度",
            "before": "735 行",
            "after": "565 行",
            "change": "−23%"
          },
          {
            "name": "自行回報的上下文",
            "before": "~232K 字元",
            "after": "~100K 字元",
            "change": "−57%"
          },
          {
            "name": "未快取輸入 token",
            "before": "117,451",
            "after": "78,964",
            "change": "−33%"
          },
          {
            "name": "工具呼叫",
            "before": "52",
            "after": "44",
            "change": "−15%"
          },
          {
            "name": "實際耗時",
            "before": "587 秒",
            "after": "621 秒",
            "change": "+6%"
          }
        ],
        "limit": "每個分支只跑一次，只能看出方向，不代表普遍效果。較短的 playbook 也稍微慢了一點。實際計費成本為 UNKNOWN。",
        "summary": {
          "test": "消融實驗，接著做配對接手（每組 n = 1）",
          "before": "735 行，117,451 個未快取輸入 token",
          "after": "565 行，78,964 個 token（−33%），實際耗時 +6%",
          "limit": "單一配對；計費成本 UNKNOWN"
        }
      },
      {
        "id": "relay",
        "tab": "上下文與審查",
        "headline": "1 個私人審查 URL",
        "title": "把自己從複製貼上的迴圈裡拿出來",
        "problem": "原始測試紀錄塞滿聊天上下文。我在網頁聊天與本機程式代理之間來回複製提示、紀錄與報告，還會從桌面開啟舊 HTML 檔，卻不知道哪一份才是最新的。",
        "method": "透過紀錄摘要工具（Context-mode）把長輸出留在磁碟上，聊天視窗只回傳簡短摘要。每個進行中的寫入者都有自己的 git worktree。完成的工作會送到只限我自己的裝置連線的 Review Portal，並用 SHA-256 鎖定每份產出物，同時淘汰被取代的卡片。",
        "measurements": [
          {
            "name": "測試紀錄",
            "before": "貼進聊天",
            "after": "留在磁碟，聊天只放摘要"
          },
          {
            "name": "平行寫入者",
            "before": "共用同一份 checkout",
            "after": "各自一個 worktree"
          },
          {
            "name": "我審查的地方",
            "before": "散落各處的 HTML 檔",
            "after": "跨 repo 的 1 個私人 URL"
          }
        ],
        "limit": "這裡不宣稱節省時間。變更的核准與合併仍然在 GitHub 上進行。",
        "summary": {
          "test": "跨多個進行中的 repo 使用",
          "before": "手動轉傳與散落的 HTML 檔",
          "after": "跨 repo 的 1 個私人審查 URL",
          "limit": "不宣稱節省時間"
        }
      },
      {
        "id": "bench",
        "tab": "回歸測試台",
        "headline": "3 次基準執行",
        "title": "把回歸問題跟每次執行的雜訊分開",
        "problem": "同一個模型在同樣任務上跑兩次，分數可能不一樣。當我改了提示、skill 或模型等級，單次抽查無法告訴我分數下滑是不是這項改動造成的。",
        "method": "我把回歸測試套件凍結在 git 裡，並移植到開源 LLM 評測框架 Inspect AI 0.3.298，讓每個模型分支拿到完全相同的規格。三次基準執行建立起正常範圍。評分頁面會隱藏每個答案來自哪個分支。",
        "measurements": [
          {
            "name": "規格",
            "before": "臨時設定，只用主機路徑",
            "after": "凍結在 git"
          },
          {
            "name": "基準",
            "before": "單次執行",
            "after": "3 次執行"
          },
          {
            "name": "評分",
            "before": "分支名稱可見",
            "after": "盲測"
          }
        ],
        "limit": "校準過的測試台能抓出已知失敗類型。改動仍會在真實 repo 裡試跑。",
        "summary": {
          "test": "在 Inspect AI 中讓各模型分支使用相同規格",
          "before": "單次抽查",
          "after": "3 次基準執行與盲測評分",
          "limit": "只涵蓋已知失敗類型"
        }
      },
      {
        "id": "speed",
        "tab": "驗證速度",
        "headline": "337 秒 → ~95 秒",
        "title": "讓完整測試套件快到每次都願意跑",
        "problem": "完整本機測試套件原本要 337 秒。這長到足以打斷每次迭代，也讓代理有理由跳過完整檢查。",
        "method": "我確認一批舊的一次性腳本沒有外部呼叫者，刪掉 2,908 行、新增 33 行。剩下的測試分散到四個 worker 執行。安全歷史掃描也改寫得更快，而且除了新增行，也會檢查被刪掉的行。",
        "measurements": [
          {
            "name": "完整測試套件",
            "before": "337 秒",
            "after": "~95 秒",
            "change": "~3.5×"
          },
          {
            "name": "安全掃描",
            "before": "9.2 秒",
            "after": "1.8 秒",
            "change": "~5×"
          },
          {
            "name": "未使用程式碼",
            "before": "2,908 行",
            "after": "已移除，另新增 33 行"
          }
        ],
        "limit": "在我自己的 WSL 工作站上計時。CI 時間取決於執行器。",
        "summary": {
          "test": "在單一工作站計時完整執行",
          "before": "測試套件 337 秒，掃描 9.2 秒",
          "after": "測試套件 ~95 秒，掃描 1.8 秒，移除 2,908 行",
          "limit": "CI 時間會不同"
        }
      }
    ]
  },
  "aeScenes": {
    "phases": {
      "supply-chain": {
        "title": "Skill 安裝路徑",
        "items": [
          {
            "label": "開放路徑",
            "caption": "一個指令就能把任何套件放進全域 skill 路徑。"
          },
          {
            "label": "路徑已移除",
            "caption": "安裝指令已移除，registry 再也沒有入口。"
          },
          {
            "label": "鎖定並留存紀錄",
            "caption": "審查過的 skill 以固定 commit 進入。每次執行都會回報用了什麼。"
          }
        ]
      },
      "ablation": {
        "title": "Playbook 消融",
        "items": [
          {
            "label": "消融",
            "caption": "完整 playbook 對照核心版本與完全沒有版本。"
          },
          {
            "label": "刪減",
            "caption": "檔案少了 170 行，包括變更紀錄。"
          },
          {
            "label": "配對接手",
            "caption": "同樣任務與模型，在兩份隔離複本上各跑一次。"
          }
        ]
      },
      "relay": {
        "title": "審查交接",
        "items": [
          {
            "label": "複製貼上轉傳",
            "caption": "我手動把每份紀錄、提示與報告在各工具間搬來搬去。"
          },
          {
            "label": "拆分工作",
            "caption": "每個寫入者一個 worktree。長紀錄變成短摘要。"
          },
          {
            "label": "單一入口",
            "caption": "每份產出物都用雜湊鎖定，舊卡片隨即淘汰。"
          }
        ]
      },
      "bench": {
        "title": "回歸測試台",
        "items": [
          {
            "label": "單次執行",
            "caption": "任何低於那次基準執行的分數，看起來都像回歸。"
          },
          {
            "label": "三次基準執行",
            "caption": "重複執行顯示正常範圍。只有一項規格落在範圍外。"
          },
          {
            "label": "盲測評分",
            "caption": "兩個答案都評分完之前，名稱保持隱藏。"
          }
        ]
      },
      "speed": {
        "title": "驗證速度",
        "items": [
          {
            "label": "套件競速",
            "caption": "兩次執行共用同一個時鐘。總時間是量出來的，區塊大小不是。"
          },
          {
            "label": "安全掃描",
            "caption": "9.2 秒降到 1.8 秒，現在也會檢查刪除的行。"
          },
          {
            "label": "移除的行數",
            "caption": "2,908 行沒有任何呼叫者。這次改動新增 33 行。"
          }
        ]
      }
    },
    "canvas": {
      "publicRegistry": "公開 REGISTRY",
      "malicious": "~9,100 惡意",
      "loaders": "4,164 個 C: 載入器",
      "oneDot": "1 點 = 100 個套件",
      "skillPath": "AGENT SKILL 路徑",
      "skillPathShort": "SKILL 路徑",
      "unreviewed": "未審查",
      "route": "路徑",
      "removed": "已移除",
      "installs": "安裝",
      "pinnedLib": "鎖定程式庫",
      "reviewPin": "審查 + 鎖定",
      "receipt": "紀錄",
      "receiptLong": "交付附紀錄",
      "linesUnit": "行",
      "ablationTitle": "消融：分數差異",
      "fullCore": "完整 − 核心",
      "fullNone": "完整 − 無",
      "noGain": "完整文字沒有可量測的增益",
      "pairedShort": "配對執行，n = 1/組",
      "pairedLong": "配對接手，每組 n = 1",
      "ctxChars": "自行回報上下文，字元",
      "uncachedTok": "未快取輸入 token",
      "toolCalls": "工具呼叫",
      "wallTime": "實際耗時",
      "relayBefore": "每次交接都經過我",
      "relayAfter": "單一方向，一個審查連結",
      "me": "我",
      "webChat": "網頁聊天",
      "rawLogs": "原始紀錄",
      "desktopHtml": "桌面 HTML",
      "shortSummary": "簡短摘要",
      "reviewPortal": "Review Portal",
      "fullLogsDisk1": "完整紀錄",
      "fullLogsDisk2": "留在磁碟",
      "iDecide": "由我決定",
      "tailnetOnly": "僅限私人裝置",
      "retired": "已淘汰",
      "benchTitle": "相同凍結規格，兩個分支",
      "schematic": "示意分數",
      "baselineRun": "基準執行",
      "candidateRun": "候選執行",
      "answerX": "答案 X",
      "answerY": "答案 Y",
      "namesShown": "評分後顯示名稱",
      "namesHidden": "盲測評分",
      "fullSuite": "完整測試套件",
      "before1w": "之前：1 個 worker",
      "after4w": "之後：4 個 worker",
      "done95": "~95 秒完成",
      "readyShort": "準備好下一次改動",
      "readyLong": "舊執行還在跑時，就能開始下一次改動",
      "faster35": "快 ~3.5×",
      "secScan": "安全歷史掃描",
      "scanAfter": "1.8 秒，含已刪除行",
      "unusedCode": "未使用程式碼，行數按比例",
      "removedCount": "已移除",
      "addedCount": "已新增"
    }
  },
  "m1Story": {
    "eyebrow": "M1 如何運作",
    "title": "從每天 22 支影片到可查核的紀錄",
    "intro": "這裡重播 2026 年 12 月 21 日的內容，使用真實的頻道、個股紀錄與引用編號。最後一步是我想接下來打造的：每個頻道說過什麼的歷史，並對照後來實際發生的事。",
    "stageTitle": "M1：從影片到紀錄",
    "plannedTag": "（規劃中）",
    "stances": {
      "bull": "偏多",
      "bear": "偏空",
      "split": "分歧",
      "wait": "先觀望"
    },
    "records": [
      {
        "name": "台積電",
        "level": "買 ≤ 2,080，目標 3,000"
      },
      {
        "name": "聯發科",
        "level": "支撐 3,200–3,300"
      },
      {
        "name": "世芯-KY",
        "level": "目標 4,500–5,000"
      },
      {
        "name": "環球晶",
        "level": "買 ≤ 640，停損 530"
      },
      {
        "name": "輝達",
        "level": "支撐 125 美元"
      },
      {
        "name": "甲骨文",
        "level": "未給價格區間"
      },
      {
        "name": "南亞科",
        "level": "反彈時減碼"
      },
      {
        "name": "研華",
        "level": "接近 1,000 不追高"
      }
    ],
    "measures": [
      {
        "short": "一致性",
        "long": "立場是維持不變，還是帶著理由改變？"
      },
      {
        "short": "歸因",
        "long": "這個頻道真的在引用的時刻說過那句話嗎？"
      },
      {
        "short": "結果",
        "long": "在它給出的價位或日期之後，發生了什麼？"
      }
    ],
    "phases": [
      {
        "label": "收集節目",
        "caption": "一天內來自 17 個頻道的 22 支公開影片，意見有重疊也有衝突。"
      },
      {
        "label": "拆成附引用的紀錄",
        "caption": "每筆紀錄包含股票代號、立場、價格區間，以及背後節目的連結。"
      },
      {
        "label": "長期追蹤每個頻道",
        "caption": "規劃中：跨日追蹤每個頻道的判斷。目前尚未發布任何評分。"
      }
    ],
    "canvas": {
      "ofEpisodes": "{arrived} / {total} 集",
      "date": "2026 年 12 月 21 日",
      "dateShort": "12/21",
      "eps": "集",
      "episodes": "節目",
      "stockRecords": "個股紀錄",
      "shownShort": "顯示 8 筆",
      "shownLong": "顯示該日 8 筆紀錄",
      "ticker": "代號",
      "stance": "立場",
      "priceCond": "價格或條件",
      "citedEps": "引用節目",
      "oneRow": "每個頻道一列",
      "roadmapShort": "規劃中，尚無評分",
      "roadmapLong": "規劃中：目前還沒有評分",
      "laterShort": "後續期數",
      "laterLong": "後續每日期數"
    }
  }
} as unknown as Part1Copy;
