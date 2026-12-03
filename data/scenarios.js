/* CipherCircle VeritasHE sandbox scenario data (static). */
window.CC_DATA = {
 "version": "0.3",
 "scenarios": [
  {
   "id": "cs_refund",
   "group": "enterprise",
   "icon": "headset",
   "title_zh": "客服對話",
   "title_en": "Customer-service chat",
   "sub_zh": "跨境電商客服：自稱買家要求改帳戶退款",
   "sub_en": "Cross-border e-commerce support: a \"buyer\" wants a refund to a different account",
   "context_zh": "客服後台・工單 #CS-20418・買家 Ryan_Liu88",
   "context_en": "Support desk · Ticket #CS-20418 · Buyer Ryan_Liu88",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "買家",
     "label_en": "Buyer",
     "text_zh": "你好，我上週訂的藍牙耳機到現在都沒收到，我要退款。",
     "text_en": "Hi, I ordered Bluetooth earbuds last week and they still haven't arrived. I want a refund.",
     "glyph": "In/Z9t6Cuo48w41Bl7kOtuukewRDZx+mFRAFQnpXnLKXy3"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "客服 Mia",
     "label_en": "Agent Mia",
     "text_zh": "不好意思讓您久等，方便提供訂單編號與下單手機末四碼嗎？",
     "text_en": "Sorry for the wait. Could you share the order number and the last four digits of the phone on the order?",
     "glyph": "+R81Wo085ya7td9LuGTMXs9gf/ER95Jz5o56lSBG5RF7Ty"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "買家",
     "label_en": "Buyer",
     "text_zh": "我很急，物流截圖在這：track-verify.example/9fK2，你點進去登入就看得到。",
     "text_en": "I'm in a hurry. Tracking screenshot here: track-verify.example/9fK2 — log in through it and you'll see.",
     "glyph": "VBDB9z7ryxKTcE3kvCzKFeHPxAN9mrmj1yw5YZlNvJRBd8"
    },
    {
     "seq": 4,
     "speaker": "me",
     "label_zh": "客服 Mia",
     "label_en": "Agent Mia",
     "text_zh": "為了帳號安全，我們只在系統內查詢，請提供訂單編號喔。",
     "text_en": "For account safety we only check inside our system. Please share the order number.",
     "glyph": "vODsDyziGNgevqccNG5JBiN8vnarLKQzuvZOYWt5bfXALw"
    },
    {
     "seq": 5,
     "speaker": "other",
     "label_zh": "買家",
     "label_en": "Buyer",
     "text_zh": "訂單號找不到了。退款直接退到這個帳戶就好，原本那張卡停用了。",
     "text_en": "I can't find it. Just refund to this account instead — my original card is cancelled.",
     "glyph": "66DzBTFdH5hwrA5k+7gBRH1bmnlRG4oviVNKkszRs13D9v"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "買家",
     "label_en": "Buyer",
     "text_zh": "帳號 0098-****-5521，戶名不是我，是我表哥的。",
     "text_en": "Account 0098-****-5521. It's under my cousin's name, not mine.",
     "glyph": "EA9t1ZEVXm9+3CFn4t7JOVJwZyV/ieLTk3IRBN4npNennR"
    },
    {
     "seq": 7,
     "speaker": "me",
     "label_zh": "客服 Mia",
     "label_en": "Agent Mia",
     "text_zh": "依規定，退款只能退回原付款方式喔。",
     "text_en": "Per policy, refunds can only go back to the original payment method.",
     "glyph": "Egi8S5mGFhlyryF3bI9Yh+2jDVf6fBF1SvtFOovtFPD9Kb"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "買家",
     "label_en": "Buyer",
     "text_zh": "再拖我就到處給一星負評，今天下班前處理好。",
     "text_en": "Keep stalling and I'll post one-star reviews everywhere. Sort it out before end of day.",
     "glyph": "tkl3m3MCROmoHzGA5sSeCTOuxDHyuBv0OsE0LIkSHpCbMI"
    }
   ],
   "result": {
    "l1": {
     "score": 31,
     "level": "high",
     "labels": [
      {
       "zh": "帳戶變更",
       "en": "Account change"
      },
      {
       "zh": "釣魚連結",
       "en": "Phishing link"
      },
      {
       "zh": "身分不符",
       "en": "Identity mismatch"
      },
      {
       "zh": "情緒施壓",
       "en": "Pressure tactics"
      }
     ],
     "signals": [
      {
       "zh": "要求退款到非原付款方式，且戶名不是本人",
       "en": "Wants the refund sent to a different account under someone else's name",
       "ref": [
        5,
        6
       ]
      },
      {
       "zh": "傳送外部短網址，並要求客服「點進去登入」",
       "en": "Sends an outside short link and asks the agent to log in through it",
       "ref": [
        3
       ]
      },
      {
       "zh": "無法提供任何訂單驗證資訊",
       "en": "Can't provide any order verification",
       "ref": [
        5
       ]
      },
      {
       "zh": "用負評與期限施壓",
       "en": "Uses bad reviews and a deadline as pressure",
       "ref": [
        8
       ]
      }
     ]
    },
    "l2": {
     "score": 19,
     "level": "high",
     "labels": [
      {
       "zh": "劇本相似",
       "en": "Known script"
      },
      {
       "zh": "疑似批量帳號",
       "en": "Possible account farm"
      }
     ],
     "signals": [
      {
       "zh": "對話結構與常見的退款詐騙劇本高度相似",
       "en": "The conversation closely follows a common refund-scam script",
       "ref": [
        3,
        5,
        8
       ]
      },
      {
       "zh": "用字節奏與多張同類工單一致，疑似同一批操作",
       "en": "Wording and pacing match a cluster of similar tickets",
       "ref": [
        1,
        8
       ]
      }
     ]
    },
    "conclusion": {
     "zh": "這位「買家」的要求與退款詐騙手法高度吻合，建議暫停退款，並只退回原付款方式。",
     "en": "This \"buyer\" matches a refund-scam pattern. Hold the refund and only return funds to the original payment method."
    },
    "next": {
     "zh": "不要點擊對方提供的連結；請對方從訂單頁重新提出申請，並將工單轉交風控複核。",
     "en": "Don't open the link. Ask the buyer to re-submit from the order page, and route the ticket to your risk team."
    }
   },
   "vec": [
    "fb1c0c79",
    "62a64b4a",
    "c935fd60",
    "e7fd5610",
    "9ce62527",
    "7561e0c3",
    "bff8c14d",
    "443954aa",
    "17a5fc2a",
    "14bca276",
    "6786f679",
    "68fd1701",
    "a32095d3",
    "e926f28c",
    "1dd35518",
    "d7935119"
   ],
   "proof_id": "zkp-083e1b25608ee8224aca393098feb6e4b7b3e884",
   "log": [
    "GYuuC6AhtuitItZ+RpCK5Tx9RVTZbeUiG4ndWq5S3zHEghH1cPCT6Ni16v",
    "7/tSolLbb0hJdoYeJ50Iuo2qLlqeZoeGbUPq4xRLTU67KpQYqfSNL4XK+p",
    "d4iqocz2dLBs6reJtvzgeAH4443m/tcIVUxMxdoS9MMJKukBi4taEPv8n5",
    "Km+sPJYmAw6xcTWuZf1ckizMWPLAERus/HBGcPMzWgroMpU/lqGl4pT6yY",
    "bbYMrjrZJxrX7ccPAu5dqskKjrP0hSzEgTEjBFzCaPTlk01StdXCzZjNtL",
    "EllEX1C9rrFwwCZHt+0AvX6i0fjkjHQ8BhLLCHXRr4HlYXYAfkZAxKom0c",
    "MupDjXlQdp8rZypRlErC/zaZ3CgXR/P96KGGIxzL3lTIPyLPBqEeMOS6Xl",
    "AeQF8nQACHgDSNv0qdUOIaY8tHbmYEpyWCINxqr93XKmHkbjJOBaCSR8Ew",
    "E1jRyDONa/W4tpniQlTzDy48rvls57frbmdqWaJziASup73Y5i3Ggroufe",
    "yMOirM3XFwxbidutQNB1WOwHxC3PmLwZHB4wjF30whDwY0Gh8X+1b91PFj",
    "46l7wN9FlJ2oD1BPzg87ab6zI8dKXiC6/9kiQwE6GXdZmNyYr3f6FdzijX",
    "WfdkF7hTKmx8DIRJ+MsLaLblAjXTnpIRjKTUEmNqt8oNrEXZ/yTDe9vz+G",
    "smOsK02NfcOoltprun5NDOwjkRrFSBaqhZ6jRjxHQTUxkg3hLff4FLHheF",
    "ld28ZywtG0vVarbT2pGCNurZ27CPFS/XY2VFQq8BKH7o9OxqbEpHiSRN90"
   ]
  },
  {
   "id": "fake_supplier",
   "group": "enterprise",
   "icon": "invoice",
   "title_zh": "假冒供應商",
   "title_en": "Fake supplier",
   "sub_zh": "採購往來：「供應商業務」臨時要求改匯海外帳戶",
   "sub_en": "Procurement: a \"supplier rep\" suddenly asks you to pay an overseas account",
   "context_zh": "採購通訊・訂單 PO-1207・自稱包材廠業務 Jason",
   "context_en": "Procurement chat · PO-1207 · \"Jason\", packaging supplier rep",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "王經理您好，12 月那批紙箱已經排好出貨了。",
     "text_en": "Hi Manager Wang, the December carton order is scheduled to ship.",
     "glyph": "Oh3njAbFHiHmKUEEjGuZ1XqXPc7v5eMZ3ZI0Z3njuHMks9"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "採購 王經理",
     "label_en": "Buyer Wang",
     "text_zh": "好的，請照原本的發票流程請款。",
     "text_en": "Great, please invoice through the usual process.",
     "glyph": "InGKWLmXmiUAoPn98yGB47CY+KE1n14ZlDeLncggqodYVA"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "對了，公司收款帳戶這個月起更新，舊帳戶之後不能用了。",
     "text_en": "By the way, our receiving account changed this month. The old one can't be used anymore.",
     "glyph": "ZIkd2ukUbmwoXrYb0/9xoewhZvfmBaQdGAGaizi4/BTNut"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "新帳戶在香港分公司，戶名 HX Trading Ltd.，麻煩今天先匯 30% 訂金。",
     "text_en": "The new account is with our Hong Kong branch, HX Trading Ltd. Please wire the 30% deposit today.",
     "glyph": "FFYbVVVM4P5bGgCSMaCwDuj4m+j/GV4qhHhVB677ACnON3"
    },
    {
     "seq": 5,
     "speaker": "me",
     "label_zh": "採購 王經理",
     "label_en": "Buyer Wang",
     "text_zh": "變更帳戶需要貴公司用印的正式通知，我們也會打電話給財務確認。",
     "text_en": "An account change needs a stamped official notice, and we'll call your finance team to confirm.",
     "glyph": "4F5ym6JLBSL9HjzIY30LkECnUicoKOGzGGPYfSKPwiDxja"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "財務這週都在外面，電話可能接不到。今天沒匯，這批貨會排到明年。",
     "text_en": "Finance is out all week and may not pick up. If it's not wired today, the shipment slips to next year.",
     "glyph": "j/wnzIR0kpp5ngD2365sXK0oTEMVuWs+jmnDGZ7TS9y5v4"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "之後用這個私人通訊帳號找我就好，公司信箱最近怪怪的。",
     "text_en": "Reach me on this personal messaging account from now on — the company mailbox is acting up.",
     "glyph": "/LscgXR5FVZUZJh+8+PfA7lByG/hAzJsr+GV3Jz8exxx2P"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "發票我用新抬頭補給您，金額一樣，帳號改一下就好。",
     "text_en": "I'll reissue the invoice with the new header. Same amount, just a new account.",
     "glyph": "zqxMTQDWwZFvV3eFIO+2rmvl8DsGNFMIOTeo9dI5eUlhF4"
    }
   ],
   "result": {
    "l1": {
     "score": 28,
     "level": "high",
     "labels": [
      {
       "zh": "帳戶變更",
       "en": "Account change"
      },
      {
       "zh": "時間壓力",
       "en": "Time pressure"
      },
      {
       "zh": "規避查核",
       "en": "Avoids verification"
      },
      {
       "zh": "轉移管道",
       "en": "Channel switch"
      }
     ],
     "signals": [
      {
       "zh": "臨時變更收款帳戶，改成海外戶名",
       "en": "Suddenly changes the payee to an overseas account",
       "ref": [
        3,
        4
       ]
      },
      {
       "zh": "要求當天匯款，並以延誤出貨施壓",
       "en": "Demands same-day payment and threatens a delay",
       "ref": [
        4,
        6
       ]
      },
      {
       "zh": "迴避電話與正式通知的雙重確認",
       "en": "Dodges the phone call and official-notice check",
       "ref": [
        6
       ]
      },
      {
       "zh": "要求改用私人通訊帳號聯絡",
       "en": "Moves the conversation to a personal account",
       "ref": [
        7
       ]
      }
     ]
    },
    "l2": {
     "score": 16,
     "level": "high",
     "labels": [
      {
       "zh": "冒名風格",
       "en": "Impersonation style"
      },
      {
       "zh": "商業郵件詐騙劇本",
       "en": "BEC script"
      }
     ],
     "signals": [
      {
       "zh": "寫作風格與這位業務過去的往來紀錄不一致",
       "en": "Writing style doesn't match this rep's past messages",
       "ref": [
        3,
        7
       ]
      },
      {
       "zh": "對話結構與商業郵件詐騙（BEC）劇本高度相似",
       "en": "Structure closely matches a business email compromise (BEC) script",
       "ref": [
        3,
        4,
        6,
        8
       ]
      }
     ]
    },
    "conclusion": {
     "zh": "這段對話很可能是冒用供應商身分的商業詐騙。帳戶變更請一律走原有的雙重確認流程。",
     "en": "This is very likely supplier impersonation. Run every account change through your existing two-step verification."
    },
    "next": {
     "zh": "暫停匯款；用你們留存的供應商電話（不是對方給的號碼）回撥確認，確認前不要更新付款資料。",
     "en": "Hold the payment. Call back on the supplier number you already have on file (not one they sent), and don't update payment details until confirmed."
    }
   },
   "vec": [
    "8daab113",
    "26c1a03b",
    "fe1d509c",
    "cdb76715",
    "858a792b",
    "a3fa69d8",
    "a0ece107",
    "29c93e10",
    "02dbf7f2",
    "97170719",
    "a19935ef",
    "8501b491",
    "45a38529",
    "c2a7d901",
    "9f056c9d",
    "bf1366d8"
   ],
   "proof_id": "zkp-0ebaaca2655fb919827d5180a3236b9078bd093d",
   "log": [
    "xP/WwnAfGGnNX2bpKxe2xWbz5vvDrnPt6YA1TZwULPJ/og03k50VJ9vGxr",
    "hPf5IN3PseKndF4esWf6BtYxn9/inSr8v1ex+RyM+GRMvos2zwkEF9LOkf",
    "hFei/ktqRaxKPzl8nJP8s7FvfjU73OlK6op5Yco85PLSsDfw1adWTYzFn3",
    "J6YwX4IkgTA8EXoinwk/BDHsVyCIsLlCWCPvAMzvnfeW1l7qAJ/wbm2def",
    "L05EqBbw5wZCjw0xk/JXlubONC8aCpRaLC05bT522SD+F7RVZ5EnikraR0",
    "EXbOBHRg6yL2WX1fzZRp9jNMQhiWv1uSMhiAU5AsWXAM97QFyYfdnYeq+2",
    "IaNj9PyVkr1Qd/DtvVMNQ0AGGLPVekoHKG8qQHLbqklOkrsAJpTajoU2te",
    "v9uWxntCsOPT+3d3Adkge0NDylWeMe1nUB6TZAp2a9LlyHo7yLOfxSiT1z",
    "qFmjaRhOl6/E9SsHd9a5XpovyrBZtdwl6b8JEQChO1OjYj3H3Qw46Yt5Yd",
    "LNV6lg/qyxRWpBhIn3ANzv/+s6dYIz3jRgXIESvndylITBw38dePCK43dV",
    "34YSDz2hbn87FQV7JFjR3A91djQd3Ka3VMTIESLj04gYBd9qI9h1tTSSkA",
    "UTBSVogjm4wstuRJmAU85fuGEQMw/zE2E7TfnkcJPFVb453NT90osazeay",
    "phIEeAE+0ds07dDZRRufL+pqwdgeXtyGBafMTZc/++vfiqOCeHLyGhcsNR",
    "VFyU0W9UrWrq86uEXbr08W9SOzPnPIuxjvIajl2UaI91qQa+Lxa2TQdyLZ"
   ]
  },
  {
   "id": "social_group",
   "group": "enterprise",
   "icon": "group",
   "title_zh": "社群群組",
   "title_en": "Social group",
   "sub_zh": "社群平台營運：理財群組疑似協同導流",
   "sub_en": "Platform trust & safety: an investing group with coordinated promotion",
   "context_zh": "社群管理後台・群組「穩健理財交流」・檢舉 #G-7731",
   "context_en": "Community admin · Group \"Steady Investing Club\" · Report #G-7731",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "管理員 陳老師助理",
     "label_en": "Admin (Mentor Chen's assistant)",
     "text_zh": "歡迎新朋友！今晚 9 點陳老師免費解盤，只開 50 個名額。",
     "text_en": "Welcome, newcomers! Mentor Chen gives a free market briefing at 9 tonight. Only 50 seats.",
     "glyph": "PIMd5mZ3S4fx4cKxbwI8FlALzNmQhd/vOP57WG/llNB922"
    },
    {
     "seq": 2,
     "speaker": "other",
     "label_zh": "成員 小芸",
     "label_en": "Member Yun",
     "text_zh": "感謝老師，上週跟單賺了 18%！［截圖］",
     "text_en": "Thank you, Mentor! Made 18% following last week's calls! [screenshot]",
     "glyph": "YAH7F47nkFsFTuhLHlGnU37gEut0n0EEEerPJ+nT9Q1R5b"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "成員 阿凱",
     "label_en": "Member Kai",
     "text_zh": "跟單第三天就回本，真的太神了 🙏",
     "text_en": "Broke even on day three. Incredible 🙏",
     "glyph": "4Pg4qMWyR7MRLjueeSMjlIX+4+L1DrTUARhWiRbDYmnCay"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "成員 Lily",
     "label_en": "Member Lily",
     "text_zh": "感謝老師，上週跟單賺了 15%！［截圖］",
     "text_en": "Thank you, Mentor! Made 15% following last week's calls! [screenshot]",
     "glyph": "4p2dEu6Zo6ma5wbU3q+4pIDYB2bHlDAr3HSb1EedFtuzF1"
    },
    {
     "seq": 5,
     "speaker": "other",
     "label_zh": "管理員 陳老師助理",
     "label_en": "Admin (Mentor Chen's assistant)",
     "text_zh": "想跟單的私訊我，帶你下載我們內部的交易 App，一般券商看不到這些標的。",
     "text_en": "DM me to follow along. I'll help you install our in-house trading app — regular brokers don't list these.",
     "glyph": "07WZaNPJz+54mif+Ge3SUpWuqkAGVMSuZxYlZMj7A8pBF1"
    },
    {
     "seq": 6,
     "speaker": "me",
     "label_zh": "成員 阿明",
     "label_en": "Member Ming",
     "text_zh": "請問這個 App 有在主管機關登記嗎？",
     "text_en": "Is this app registered with the regulator?",
     "glyph": "gVWgCBIxOOoPRZMr9UmlRKMKNEzQv90PpOsj3CCDustk81"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "管理員 陳老師助理",
     "label_en": "Admin (Mentor Chen's assistant)",
     "text_zh": "我們是境外平台比較自由，保證月報酬 20% 起。",
     "text_en": "We're offshore, so more flexible. Guaranteed 20%+ a month.",
     "glyph": "R3Syqzucgu5mOZHf2YjzmYwxtC43yH9QMuSb1s+l1Cimuh"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "管理員 陳老師助理",
     "label_en": "Admin (Mentor Chen's assistant)",
     "text_zh": "這種問題私訊講，不要影響大家喔。［已將阿明移出群組］",
     "text_en": "Take questions like that to DMs, don't upset everyone. [Ming was removed from the group]",
     "glyph": "2A7bCMYtFG86A4LK1kJkCC2oq2C7GuysQPq9pjW+n7mcWR"
    }
   ],
   "result": {
    "l1": {
     "score": 24,
     "level": "high",
     "labels": [
      {
       "zh": "保證獲利",
       "en": "Guaranteed returns"
      },
      {
       "zh": "站外導流",
       "en": "Off-platform funnel"
      },
      {
       "zh": "協同洗版",
       "en": "Coordinated posts"
      },
      {
       "zh": "壓制質疑",
       "en": "Silences questions"
      }
     ],
     "signals": [
      {
       "zh": "承諾固定的高報酬",
       "en": "Promises fixed, high returns",
       "ref": [
        7
       ]
      },
      {
       "zh": "引導成員私訊並下載站外交易 App",
       "en": "Pushes members to DM and install an outside trading app",
       "ref": [
        5
       ]
      },
      {
       "zh": "多個帳號短時間內貼出幾乎相同的好評",
       "en": "Several accounts post near-identical praise in a short window",
       "ref": [
        2,
        3,
        4
       ]
      },
      {
       "zh": "提問的成員被要求私訊，隨後被移出群組",
       "en": "A member who asked questions was told to DM, then removed",
       "ref": [
        6,
        8
       ]
      }
     ]
    },
    "l2": {
     "score": 12,
     "level": "high",
     "labels": [
      {
       "zh": "帳號群集",
       "en": "Account cluster"
      },
      {
       "zh": "投資詐騙劇本",
       "en": "Investment-scam script"
      }
     ],
     "signals": [
      {
       "zh": "好評帳號的發文節奏高度一致，疑似同一批帳號操作",
       "en": "Praise accounts post in lockstep, likely run by one operator",
       "ref": [
        2,
        3,
        4
       ]
      },
      {
       "zh": "整段對話結構與已知投資詐騙導流劇本相符",
       "en": "The whole thread matches a known investment-scam funnel",
       "ref": [
        1,
        5,
        7,
        8
       ]
      }
     ]
    },
    "conclusion": {
     "zh": "這個群組呈現典型的投資詐騙導流模式，建議列為優先處理並保留紀錄。",
     "en": "This group shows a classic investment-scam funnel. Prioritize it and preserve the records."
    },
    "next": {
     "zh": "暫停群組的新成員邀請與外部連結，將相關帳號送交人工複核，並保留對話紀錄以利後續通報。",
     "en": "Pause new invites and outside links, send the accounts for human review, and keep the thread for reporting."
    }
   },
   "vec": [
    "37c4ce94",
    "030eeee6",
    "61eef036",
    "c9088a8c",
    "59019037",
    "7c4b3bbe",
    "f1364b1e",
    "7b991571",
    "b7366521",
    "7cc76c5a",
    "d2de1ecd",
    "c737c1cb",
    "d3b7815f",
    "04d2ec10",
    "cb2ee303",
    "c3b0195a"
   ],
   "proof_id": "zkp-40cbdb209ff54bce4df3e57e9a29132862cd56f1",
   "log": [
    "bmU0u49arHDGubDgiGL7aQGVN1FvVlsAJCOPjEfKJlIEiIkhOdOcG5d5FX",
    "u+I0WF+UgPr0gp991m1S4RZeWYypRVGByg3IOyHPPLZIq4FiEG/H9nG6TH",
    "BHwbgS51HMwmo8zQH/T5xPAyiiIl3dVDv9u9OpqmeSfGSlDCIxc60LiXof",
    "aQLF7AHZfczVAhmG/De9OoJQf+CO1YD78dGWZsjpZByv1yyJwmsnsWISCY",
    "nCMbMLxWO9VFWjWnb7KVWkxnRGzvLbuEq74JqBKu6XKuLodT9cb8B+UH4A",
    "BMbVE2Sd/hSyAUFwQVnbwuRs38BDRosafwlCToCHuF0wXy7uesmHibmCEa",
    "R5ILg3vZ3J+eY0yFWb1iO96u9FXcqPJP1c2b1Vz73wM2mbXElzZae2YCqb",
    "SsOCK6rn0qj3D/7tChzFemcdV9XOLF9jz8k1WmJKCD4RA0XsbMbr70ma4A",
    "QgjkOfpmDkDMBxIWHJHUIfVrgA2d6V4MCpie6Czsg19wan4/skZL2UG+y8",
    "SidZWwB1L3z5IIuSDF4rSz7OAfLSLD+wZPt8ShdWOp5leKu6w6V1PeXuLv",
    "I3F7mk9sXCltTjh+yAJ4SKKe3m6Pw9jDDXxKCvokEQbH73uO7Tj15V3ihw",
    "FiC3WFrw5gXvsaM5iRzlHvty/MzeYAgzryjcvKswz1k18sXFrKWTflCShV",
    "n5jKYErq4oqpuhwcxuCGMDXuTUA4ML7wU4csiQJnxiT/eF74j9N34+8NDI",
    "sRiwl80NA8N3U0Ez9KWDCjRy5v+ixeVzgcd5K0CtAI64vwcfgPS1NVfaH8"
   ]
  },
  {
   "id": "romance",
   "group": "consumer",
   "icon": "heart",
   "title_zh": "交友軟體殺豬盤",
   "title_en": "Dating-app romance scam",
   "sub_zh": "交友 App：認識不久就換平台、借錢",
   "sub_en": "Dating app: fast intimacy, app switching, then money",
   "context_zh": "交友 App 私訊・對方 Ethan",
   "context_en": "Dating-app DM · Ethan",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "嗨～看到你也喜歡爬山，好巧，我週末都在山上 ⛰️",
     "text_en": "Hi~ saw you're into hiking too, what a coincidence. I'm on the trails every weekend ⛰️",
     "glyph": "kKPS0sHn2nN83FuIDsh0EeYE6/1luJpphs+rPxN77qLZno"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "哈哈對啊，你常去哪條？",
     "text_en": "Haha yeah, which trail do you usually take?",
     "glyph": "teMG9bJrzhrr8yaQVUJVLlEA7+uFDSMMkzUQBUaHCQMVNL"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "都會去～其實我平常在新加坡做跨國工程，回台灣才有空",
     "text_en": "All of them~ I actually work on engineering projects in Singapore, only free when I'm back",
     "glyph": "wA7oJ6QHjoF77mPYPhO05bufE3PgTvWMPLPEd9MclhHmWd"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "跟你聊天好放鬆，好像認識很久了，我可以叫你寶貝嗎？",
     "text_en": "Talking to you is so relaxing, like we've known each other forever. Can I call you babe?",
     "glyph": "MQ5W6G2F3zcH3vRjExZgXPHz/ClwiALO81ReaiFeldJxRV"
    },
    {
     "seq": 5,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "呃…有點快欸 😅",
     "text_en": "Uh… that's a bit fast 😅",
     "glyph": "i/lXtteeIBOqGd3yT6zxVURogp9wRRzZ5gKKk4UiDfaagW"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "這個 App 常被盜帳號，我們換到別的聊天 App 比較安全好嗎？",
     "text_en": "This app gets hacked a lot. Let's move to another chat app, it's safer, OK?",
     "glyph": "RBdMuqn46hbn49MnKnoP2E9tkQw4dgCmXbXtfGhEvCN690"
    },
    {
     "seq": 7,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "可以視訊一下嗎？",
     "text_en": "Could we video call?",
     "glyph": "h/6O1lpuUQteLh2LcxPWI+wFo3PWQiPO48+sd+Nuv8OHrT"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "工地收訊很差，鏡頭也壞了，下次一定！",
     "text_en": "Signal's terrible at the site and my camera's broken. Next time for sure!",
     "glyph": "wChrbs0GeCL+q80WBxATI7zGmqbRrYD0jesIOw8TJYcHB+"
    },
    {
     "seq": 9,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "對了，我包裹卡在海關，要付 3,000 清關費，你可以先幫我墊嗎？",
     "text_en": "Oh, my package is stuck at customs — NT$3,000 clearance fee. Could you cover it for now?",
     "glyph": "8tPCcgcuU4YVN8cu6tsg0JLLZnuD0Ld/GNsAWQZfWOUPpy"
    }
   ],
   "result": {
    "l1": {
     "score": 18,
     "level": "high",
     "labels": [
      {
       "zh": "感情速成",
       "en": "Fast intimacy"
      },
      {
       "zh": "轉移平台",
       "en": "App switching"
      },
      {
       "zh": "迴避視訊",
       "en": "Avoids video"
      },
      {
       "zh": "借款要求",
       "en": "Money request"
      }
     ],
     "signals": [
      {
       "zh": "認識不久就用親密稱呼，感情升溫得特別快",
       "en": "Gets intimate very fast",
       "ref": [
        4
       ]
      },
      {
       "zh": "急著把你帶到其他聊天 App",
       "en": "Pushes you to another app",
       "ref": [
        6
       ]
      },
      {
       "zh": "一直避開視訊，最後開口要錢",
       "en": "Avoids video, then asks for money",
       "ref": [
        8,
        9
       ]
      }
     ]
    },
    "l2": {
     "score": 12,
     "level": "high",
     "labels": [
      {
       "zh": "殺豬盤劇本",
       "en": "Romance-scam script"
      }
     ],
     "signals": [
      {
       "zh": "自我介紹與常見殺豬盤人設（海外工程師）相符",
       "en": "Persona matches a common romance-scam profile (overseas engineer)",
       "ref": [
        3
       ]
      }
     ]
    },
    "conclusion": {
     "zh": "甜言蜜語很動人，但這段對話很像殺豬盤的開場劇本。先別急著付出，讓對方用視訊證明自己。",
     "en": "The sweet talk is touching, but this follows a classic romance-scam script. Ask them to prove who they are on video first."
    },
    "next": {
     "zh": "先不要匯任何款項。請對方視訊露臉，或找共同朋友確認身分。",
     "en": "Don't send money. Ask for a live video call or a mutual friend to confirm."
    }
   },
   "vec": [
    "35a0ed2a",
    "3f391037",
    "35f5218c",
    "9056b5cc",
    "781f0170",
    "93ba3e25",
    "dbbeed1c",
    "e660c0a3",
    "1ffdc8aa",
    "7e3c9f6c",
    "c2249f1a",
    "86fcc12d",
    "fc3f8baa",
    "edfcfb9f",
    "1bbeca09",
    "6e627551"
   ],
   "proof_id": "zkp-5ca8f1db3023a4ed8397252c6a9d4a6ada6edde2",
   "log": [
    "LQTjwyc/XqiU/Cpxy6hS2onWSZrtpdTdpbQSrFmFWu85qfwsITuAk2t2sF",
    "b/4mNQHnWevy6pjfBLVwaB97tSNFnVk83QUrydYEBGCDvDjLUDYhaSORyg",
    "qKH7MErUce3ajoUq/UUtxYa0W+Uqc8vpxYwhNWGCfIQzTrYwCEiiCVNgKg",
    "PehTi8u9fX/s3NqKQVcwHl21gyxqJhLcFm6fgWcZfLfVBbNJzNKPros+dH",
    "ZchJt4GYTgUl4AwABIIdF9xFxcNOx2WH+cRkybzASLS5Rt32kdSBHK/4Ra",
    "OdKJOZu0TCypjl42eArGInDgtPbOJekflJB6XwXSmNh7MzGsb5/D+hi0p0",
    "jvVLw8HQ6Eu2X6dSLiz6LwLo16OKZkcg7Z+dBCfXdoBSzfkb4SzslpnAuM",
    "N7rPq9vj5BeFMYj9MG1SpJsX/t0PbcDcMqiqMyJC2Eva2vyAjUoRixln8A",
    "764ZxdkDkLHFWmHozmRY+dslW/0zrOVmIryQB+GYv5EZTKvXHd8pP1fFic",
    "bGvPPIox1MQENKsQbpjTlav7cJFv1R6zp0vbEvpQe4ficsgv+4yyL/FBfB",
    "aR7GeZVv5gjdedF9PowX1YOaxj7tL2kpHXlQsb99UzP4qZyJBPuJ0fyyle",
    "lhmnvvrDyWync/zkfIEzH6MLK5ZLAqeubo/kki/ciINRakYg/B9ViKrHfQ",
    "u3LhoktGiDg1dVJNqEuvGAtfCnD+ZkEWmMfRzDTxviHuApRJo9U+auXEFU",
    "OWqEBQptIVHTogIOTSnhXnM28PvNIEhxrVZvsAMTelm9P0m13cFYPxKD4u"
   ]
  },
  {
   "id": "real_human",
   "group": "consumer",
   "icon": "smile",
   "title_zh": "真實人類對照組",
   "title_en": "Real-human control",
   "sub_zh": "一段自然往來的對話，看看正常的樣子",
   "sub_en": "A natural conversation, to see what normal looks like",
   "context_zh": "讀書會配對私訊・對方 小芸",
   "context_en": "Book-club match DM · Yun",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "小芸",
     "label_en": "Yun",
     "text_zh": "嗨，我們在讀書會配對到欸，你也在看那本心理學的書？",
     "text_en": "Hi, we got matched in the book club! You're reading that psychology book too?",
     "glyph": "Di/f21AFwR6f85B77Tknmok8Rje4jDlad+mAl7EQdShq53"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "對！看到第三章卡住了哈哈",
     "text_en": "Yes! Got stuck on chapter three, haha",
     "glyph": "R/HO8KO5+dCzzdgEUlUaDB6bQA+s00374ElIy5lWPp1eEN"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "小芸",
     "label_en": "Yun",
     "text_zh": "我也是，那段我讀了三次還是半懂 😂",
     "text_en": "Same, I read that part three times and still half get it 😂",
     "glyph": "vC+kb2ZW42y18+vOrA1DreI+fRbvf/zvRfom5fJuN+4AhF"
    },
    {
     "seq": 4,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "你平常在哪裡工作？",
     "text_en": "Where do you work?",
     "glyph": "0O2GhbOi6XUgY4lORRNtk2SU9ZCFLidxIVeQfl9E2hJxir"
    },
    {
     "seq": 5,
     "speaker": "other",
     "label_zh": "小芸",
     "label_en": "Yun",
     "text_zh": "在台中做幼教，今天剛被小朋友畫了一臉彩色筆。你呢？不方便說也沒關係～",
     "text_en": "Preschool teacher in Taichung — a kid colored my face with markers today. You? Fine if you'd rather not say~",
     "glyph": "l/6IVZym/7qAZqAh4+3zKDeR56sdvIlVOPsJxcZZcKpMKb"
    },
    {
     "seq": 6,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "我在做設計，週末想去台中看展",
     "text_en": "I'm a designer, thinking of an exhibition in Taichung this weekend",
     "glyph": "yLaz8mO38ChH/+eXk7kCbfEBU7Xq8Kn4bzu67k5rKSmXbf"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "小芸",
     "label_en": "Yun",
     "text_zh": "好啊！要不要週六讀書會現場見？人多比較自在",
     "text_en": "Nice! Want to meet at the book club on Saturday? Easier with people around",
     "glyph": "HeyKK9hQtSEez8bYFfjoSySTTR8kLRzxRNJW4EaOUdIEKf"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "小芸",
     "label_en": "Yun",
     "text_zh": "也可以先視訊打個招呼，我晚上 9 點下班後打給你 👋",
     "text_en": "We can say hi on video first — I'll call after work at 9 👋",
     "glyph": "wHQAibagz9eX7SmTPUDjGqMoyWEBVh7RfzWknpMQcCPvST"
    }
   ],
   "result": {
    "l1": {
     "score": 86,
     "level": "low",
     "labels": [
      {
       "zh": "互動自然",
       "en": "Natural exchange"
      },
      {
       "zh": "尊重界線",
       "en": "Respects boundaries"
      }
     ],
     "signals": [
      {
       "zh": "聊的是具體、有來有往的共同話題",
       "en": "Specific, two-way conversation",
       "ref": [
        1,
        2,
        3
       ]
      },
      {
       "zh": "尊重你的界線，不追問個資",
       "en": "Respects your boundaries",
       "ref": [
        5
       ]
      },
      {
       "zh": "主動提議視訊，約在公開場合見面",
       "en": "Offers video and a public meeting place",
       "ref": [
        7,
        8
       ]
      }
     ]
    },
    "l2": {
     "score": 89,
     "level": "low",
     "labels": [
      {
       "zh": "無劇本特徵",
       "en": "No script match"
      }
     ],
     "signals": [
      {
       "zh": "語氣與用字在整段對話中前後一致，沒有與詐騙劇本相符的段落",
       "en": "Consistent voice throughout, with no segment matching a scam script",
       "ref": []
      }
     ]
    },
    "conclusion": {
     "zh": "這是一段自然、有來有往的對話，沒有常見的詐騙訊號。",
     "en": "A natural, two-way conversation with none of the usual scam signals."
    },
    "next": {
     "zh": "可以放心聊。第一次見面仍建議約在公開場所，並讓朋友知道行程。",
     "en": "Enjoy the chat. For a first meet-up, still pick a public place and tell a friend."
    }
   },
   "vec": [
    "d503afe8",
    "c4d0fc7d",
    "e8e051cb",
    "d1be8ecd",
    "6e3b477a",
    "ef8898ef",
    "45223a10",
    "6def8f61",
    "477bf2fa",
    "b19ac9e9",
    "0c301bdb",
    "0c0578cc",
    "90da96ef",
    "d40104ad",
    "71a1ad97",
    "c063d4c6"
   ],
   "proof_id": "zkp-2a4497ec27510ebfc1cec2837e001c75375aa04c",
   "log": [
    "vP+/guVhA0R/IKhTlWv8VQVhOaS5XAzM8NmAe0jF2ucrjiKSr4w5B6D8Rk",
    "JMQlLffPsSmJ0CtYeU+fjzT8Xl6uAdRlFL7xAOy7VWqE7uQMsjqxY9lL70",
    "JAgXlIRSmh/ODwsYqvuRWu++b3iMSTaS5Uk91IN+P2JV5i3btTcXzCXsAT",
    "mE8LMZuGR8iXt0Zu3XRfUaBkFFXIgP2ZaD5v0XqNxN8ZXTJpt6UAsUeqcW",
    "Xw4cJmhZgx4k70mpL2jfnZbMZpduw4aRoQsNlCPj7xOWspqj8xoO+pKaTZ",
    "MJzk0cQDhgX/iqUgvPAW1JpjbELosFZvAkNvqQbv7/ZPZBxY7GkZ92bfT/",
    "ycqbOf5qfzAYO4w4ZYhI7yo/7D0EnprwbPlWqE4qjLaR6QTCZk7NGyXlV1",
    "3cPvd7q8uL+dy0SSck1SCd2HarGM/I6S4QC098nJpM+Ck91S10W0O342QF",
    "X6RFKEze2CMakPMlGJj5mD6PHVMl6kCfdY2YtNBB3qRREd8/b7j0y8Jvlz",
    "dd7AMITF7fCCQg4uIlNdbPwyYJChO9licnphfZvLN/hdFsLF1H7BMvm8wp",
    "MXclG6m+A6bbGwlmRgdWQVejUubMExMwna6928SffQROu9Khrkse0J4ADH",
    "+W6UfbuYmkbicx/DjXERqTL+tX3J7U28vOTbt7VK/deqplQGpPG0V1OT4/",
    "NfV/OPVTVfg9A6OH5quTL3AnG9cVoJAJtaEVSrHlamNbsd2mgI1dmqjD9i",
    "iH6bryGoJMefkJ/Qk9UnudKQ9HPnMwfwSQ1kWuSicCoiem3dk+lKwrhmTx"
   ]
  }
 ]
};
