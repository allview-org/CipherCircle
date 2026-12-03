/* CipherCircle VeritasHE sandbox scenario data (static). Scenario text: copy bot v0.2; weights/refs: build data. */
window.CC_DATA = {
 "version": "0.4.1",
 "base": 50,
 "scenarios": [
  {
   "id": "fake_support_impersonation",
   "group": "enterprise",
   "ctx": "support",
   "icon": "headset",
   "title_zh": "假客服冒充",
   "title_en": "Fake support impersonation",
   "sub_zh": "自稱官方客服的帳號，要求提供驗證碼與卡號。",
   "sub_en": "An account posing as official support asks for a verification code and card number.",
   "context_zh": "客服對話",
   "context_en": "Support chats",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "您好，這裡是官方客服中心。系統顯示您的訂單付款異常，需要立即處理。",
     "text_en": "Hello, this is the official support center. Our system shows a payment problem with your order that needs immediate attention.",
     "glyph": "YSsBG0XWD296ohnFP78Zxd2oqZiG"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "我剛剛下單都正常啊，是哪一筆？",
     "text_en": "My order went through fine just now. Which one?",
     "glyph": "LE2DJzc4ESuf39ewDRIZRwZBf5TM"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "為避免訂單被取消、帳戶被凍結，請先加入專員的私人帳號，由專員協助退款驗證。",
     "text_en": "To avoid cancellation and an account freeze, please add our specialist’s personal account so they can help with refund verification.",
     "glyph": "pV6ahPLhtP3mqU14ZaTJHlWEC5PM"
    },
    {
     "seq": 4,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "為什麼不能在這裡處理？",
     "text_en": "Why can’t this be handled here?",
     "glyph": "06f6A1ykeTQz4B7TYLhMnoxvhck2"
    },
    {
     "seq": 5,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "官方頻道正在維護。請提供銀行卡號和簡訊驗證碼，我們會立即退款。",
     "text_en": "The official channel is under maintenance. Please send your card number and the SMS verification code and we’ll refund you right away.",
     "glyph": "keBMhjEBo5m4L1HOZJXZ9O44nMqZ"
    },
    {
     "seq": 6,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "驗證碼不是不能給別人嗎？",
     "text_en": "Aren’t verification codes not supposed to be shared?",
     "glyph": "rZMdNokcOylN4Z73nBuQ7vHq3loQ"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "這是退款流程的必要步驟，十分鐘內沒完成，款項就無法退回。",
     "text_en": "It’s a required step in the refund process. If it isn’t done within ten minutes, the money can’t be returned.",
     "glyph": "2P9elaVCxQNFWxZJY8Pq8CpI5IUS"
    }
   ],
   "result": {
    "l1": {
     "level": "high",
     "signals": [
      {
       "zh": "用「付款異常」製造緊迫感",
       "en": "Creates urgency with a “payment problem”",
       "ref": [
        1
       ],
       "w": -7,
       "kind": "risk",
       "fid": "F-05",
       "fg": "02G2YacDXRdS"
      },
      {
       "zh": "索取卡號與簡訊驗證碼",
       "en": "Asks for a card number and SMS verification code",
       "ref": [
        5
       ],
       "w": -12,
       "kind": "risk",
       "fid": "F-01",
       "fg": "bnQnPTX0phbf"
      },
      {
       "zh": "以十分鐘期限施加時間壓力",
       "en": "Applies pressure with a ten-minute deadline",
       "ref": [
        7
       ],
       "w": -6,
       "kind": "risk",
       "fid": "F-16",
       "fg": "wwudyVvaVJT2"
      }
     ],
     "score": 25
    },
    "l2": {
     "level": "high",
     "signals": [
      {
       "zh": "引導對方離開官方頻道，改加私人帳號",
       "en": "Pulls the customer out of the official channel to a personal account",
       "ref": [
        3,
        5
       ],
       "w": -7,
       "kind": "risk",
       "fid": "F-28",
       "fg": "lGf9bbX3hD3s"
      }
     ],
     "score": 18
    },
    "conclusion": {
     "zh": "這段對話符合假客服冒充的典型流程：先製造緊急，再轉移管道，最後索取驗證資訊。",
     "en": "This conversation follows the classic fake-support pattern: create urgency, move the channel, then ask for verification data."
    },
    "actions": [
     {
      "zh": "暫停回覆，並提醒客戶不要提供驗證碼或卡號",
      "en": "Pause replies and remind the customer never to share codes or card numbers"
     },
     {
      "zh": "將該帳號標記，通知社群管理員或客服主管",
      "en": "Flag the account and notify your community admin or support lead"
     },
     {
      "zh": "引導客戶回到官方客服管道核對訂單",
      "en": "Direct the customer back to the official support channel to verify the order"
     }
    ]
   },
   "vec": [
    "d319af52",
    "a79ff7d3",
    "9eef836c",
    "1c1a4bfa",
    "e9b6a9b9",
    "720845fb",
    "c7bfd0be",
    "4ce5fe76",
    "627e0ffb",
    "b9090ab7",
    "854b3579",
    "34366ac3",
    "846f5522",
    "42362aaf",
    "06338541",
    "0ae6c7f1"
   ],
   "proof_id": "zkp-fcff95181165d5ac52b16166005cebad959c6fde",
   "log": [
    "Za2FAHAbGJxts2vvBEzESQTXmZKfTrzHZSFajCMQ",
    "R3F9tvdrKw19dJ4QNDgOBYozW14szUk5rWVAsse8",
    "pcJGsK45k3TCukwbcbles8ucHJzqBkhWmn8tNkKv",
    "1O3YzQYlm5kd0zQCFKx1EIgapujkNmWoCKkSkXmY",
    "hxAGh03KRGAK3nBcbYdsVm6RxCNdMgVyykKfPLgc",
    "Ir9Eewz9VIRAxMBkZRNqz6DN5JUH7W6ehF2e7DhK",
    "kASgEZnchc7kEFkpbPokmod0rrGnaOCptTC2ZFcY",
    "rdWTLiXK6arLmMtrETukk5w6ZrPHHumlzYYIA7Gj",
    "Z9CI3yrJvF1oX0Yds0qjnOY9NwFFwAOoQCaAytTq",
    "M0sTh5qtg4VtwMkXiFoXkKWvS8k569CbiZchpXAB",
    "u7sQ3Gz1IF8adk5YFaMUj9vYZxk2YXb5WmBNRUAW",
    "Rn08dhO5HoynWQ9G2IGLsUx4eJvMFfc6kcEe9Da6",
    "kwqkxvZtwZxshum9jymuuo2tpQcwzn4mV5psiVk0",
    "jblWVLksS8cIrF0KDdJkKlsvkvovXKzDZAuwtktu"
   ],
   "decoys": [
    {
     "fid": "F-41",
     "fg": "lIjPUjHGwhLV"
    },
    {
     "fid": "F-42",
     "fg": "89408k9XZXKa"
    }
   ]
  },
  {
   "id": "investment_group_scam",
   "group": "enterprise",
   "ctx": "community",
   "icon": "chart",
   "title_zh": "投資群組詐騙",
   "title_en": "Investment-group scam",
   "sub_zh": "群組中密集出現的好評與限時名額，帶向海外平台開戶。",
   "sub_en": "A flood of praise and a limited-spots deadline steer members toward an overseas account.",
   "context_zh": "社群訊息",
   "context_en": "Community messages",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "【公告】林老師今晚 8 點直播，教大家抓飆股 📈",
     "text_en": "[Notice] Mentor Lin goes live at 8 tonight to show you the next big stock 📈",
     "glyph": "pu1zbkudETP4vTiMsKlSooKcKZxc"
    },
    {
     "seq": 2,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "感謝老師！昨天跟單又賺 12%，截圖分享 🙏",
     "text_en": "Thank you, Mentor! Followed yesterday’s call and made 12% again, screenshot attached 🙏",
     "glyph": "pKnZzkTjoZRlIqEK7aSM09kI0qV8"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "我上週才進來，已經回本了，真的佩服",
     "text_en": "Joined last week and I’ve already broken even. Seriously impressed",
     "glyph": "Bkc9h8LVcWFgJsl6s9yBurtjzZZQ"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "您好～看您還沒開戶，老師特別留了 3 個名額給新朋友",
     "text_en": "Hi~ noticed you haven’t opened an account yet. Mentor saved 3 spots for newcomers",
     "glyph": "dVhdML0VXbxJoP3QZMPGPKLTDGsk"
    },
    {
     "seq": 5,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "這是什麼平台？有合法執照嗎？",
     "text_en": "What platform is this? Is it licensed?",
     "glyph": "DA6QMZE1yvY7p4rIkbnJFQuUyDeV"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "是國外大型平台，比國內券商安全，保證穩賺不賠喔",
     "text_en": "It’s a big overseas platform, safer than local brokers. Guaranteed profit, zero loss",
     "glyph": "fw1nPvifW1kFktZD8wPkQxYIE0JH"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "名額今晚 12 點截止，錯過要等下個月 ⏰",
     "text_en": "Spots close at midnight tonight. Miss it and you wait a month ⏰",
     "glyph": "RR8x0yeemSGl8kCG73HLNzIClX0E"
    },
    {
     "seq": 8,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "我想先問問家人",
     "text_en": "I want to ask my family first",
     "glyph": "yJPGX1MPkhZOYj9Dz12sbekttN3r"
    },
    {
     "seq": 9,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "這種機會不要跟別人說，他們不懂反而會擋你。先小額 5,000 試試，賺了隨時可以領出來",
     "text_en": "Don’t tell others about this. They won’t get it and will just hold you back. Start small with NT$5,000. You can withdraw profits anytime",
     "glyph": "7N7rLVBwkkcTOKiwsFdv4HIK6pbc"
    }
   ],
   "result": {
    "l1": {
     "level": "high",
     "signals": [
      {
       "zh": "承諾「保證穩賺不賠」，正規投資不會這樣保證",
       "en": "Promises “guaranteed profit”, which legitimate investing never does",
       "ref": [
        6
       ],
       "w": -10,
       "kind": "risk",
       "fid": "F-15",
       "fg": "T8saXl0cwChv"
      },
      {
       "zh": "用「今晚截止」製造時間壓力",
       "en": "Uses a “closes tonight” deadline to rush decisions",
       "ref": [
        4,
        7
       ],
       "w": -5,
       "kind": "risk",
       "fid": "F-33",
       "fg": "dlsw9LkTFlAv"
      },
      {
       "zh": "要求對家人保密，並先小額匯款“試水溫”",
       "en": "Asks for secrecy from family and a small “test” transfer",
       "ref": [
        9
       ],
       "w": -8,
       "kind": "risk",
       "fid": "F-32",
       "fg": "ftpa5VQSZgp1"
      }
     ],
     "score": 27
    },
    "l2": {
     "level": "high",
     "signals": [
      {
       "zh": "好評在短時間內密集出現，句型相似",
       "en": "Praise appears in a burst, with similar phrasing",
       "ref": [
        2,
        3
       ],
       "w": -5,
       "kind": "risk",
       "fid": "F-06",
       "fg": "qHQyGac1cZZI"
      }
     ],
     "score": 22
    },
    "conclusion": {
     "zh": "熱鬧的群組不等於真實的機會。這裡的好評、限時名額與保證獲利，符合假投資群組的固定套路。",
     "en": "A lively group isn’t proof of a real opportunity. The praise, limited spots and guaranteed profit match a familiar fake-investment playbook."
    },
    "actions": [
     {
      "zh": "在群組中提醒成員：不要開戶、不要匯款",
      "en": "Remind members in the group not to open accounts or transfer funds"
     },
     {
      "zh": "通知管理員，審視該帳號與相關連結",
      "en": "Alert admins to review the account and any links"
     },
     {
      "zh": "對疑似帶單的帳號啟用發言與連結限制",
      "en": "Restrict posting and links for accounts that look like touts"
     }
    ]
   },
   "vec": [
    "9e9f5fa4",
    "a6226111",
    "282c6863",
    "91de3401",
    "481841b7",
    "81aab621",
    "97a6f1da",
    "a52f39ca",
    "f05b472a",
    "31b10f6b",
    "f1912686",
    "0d978f77",
    "52e453a2",
    "d2b4de54",
    "ddf28629",
    "5412d396"
   ],
   "proof_id": "zkp-be1a9490d7ce20f9011c24fed6ad1f4f3e27a381",
   "log": [
    "iPqmX8xRv7VZNTkOfDvefzFr5PTg6qptuCy6eU1T",
    "q29VfCQpdv5Fa5aP8vRqrrKFWVTgyWqA0iHFf78V",
    "HL4SkpRkWCy0EkOVQJj9U5VFlZLoM1tYwUQ5mTHN",
    "NLWQVRFC3utox1Lz03AmRcYCrFnUZ6nBruOOBf49",
    "x5hUMEYL9e2DB7a7qEzCrGQLfbA7AcOJOacmlwA9",
    "H75MfnRwKRL1NGs6RIhBFRB7GOvQ3julvr7VsUgu",
    "tbkbZ76XeqrPSEMYaPcBWzVco1Olb6uto3zbOujU",
    "LksV0A5O9DttWZJz04LbQsBIKN7xaCNe4r8rj3AU",
    "zSwArOQkyjAKdy7LWaBP9hOAkLfQKjCpLEgz1pUr",
    "cTBpNlSwIXcpbbqaj9t4kRWWk8jtLDZMjO4yNnt9",
    "6LZYR5p7Ans5Fo0HzN4ZueBlNxlEG5rlkDDFf1HH",
    "AYwdUrCmbmVWTacvk596N6d0ya7ZfwdxpYBl2DR6",
    "LyMrfm0otSwc7xCkPkZMuqTgGmnWkMaNPZxvlEl0",
    "ozezkZi0mx9rw7aY5MK7zrMsLSo3uTHUJHkV5Pat"
   ],
   "decoys": [
    {
     "fid": "F-41",
     "fg": "aHoZXs8kGthN"
    },
    {
     "fid": "F-42",
     "fg": "TWeEkl1iZWad"
    }
   ]
  },
  {
   "id": "normal_customer_chat",
   "group": "enterprise",
   "ctx": "support",
   "icon": "smile",
   "title_zh": "正常客戶對話",
   "title_en": "Normal customer conversation",
   "sub_zh": "客戶詢問換貨，全程留在官方客服管道。",
   "sub_en": "A customer asks about an exchange, and the whole exchange stays in the official support channel.",
   "context_zh": "客服對話",
   "context_en": "Support chats",
   "messages": [
    {
     "seq": 1,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "你好，我上週訂的外套尺寸偏大，可以換 M 嗎？",
     "text_en": "Hi, the jacket I ordered last week runs large. Can I exchange it for an M?",
     "glyph": "JjjHLfSgRLeStTZbz6U1oPxC25fX"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "可以的，請從訂單頁面告訴我訂單編號，我幫你確認換貨資格。",
     "text_en": "Sure. Please give me the order number from your order page and I’ll check exchange eligibility.",
     "glyph": "jzPuJkPz98nGqLztRQOjPaTTtzkp"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "好，我在訂單頁面找到了，貼給你。",
     "text_en": "Got it from my order page, pasting it now.",
     "glyph": "ZYDriQeuAe3lcmroqdgD8829GbZS"
    },
    {
     "seq": 4,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "收到，這筆訂單可以換貨。請依退換貨頁面的說明，把原商品寄回即可。",
     "text_en": "Received. This order is eligible. Just send the original item back following the returns page.",
     "glyph": "GF0ekEryc6xvkBIvi9RLvp15affn"
    },
    {
     "seq": 5,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "好的，那新的大概多久會到？",
     "text_en": "OK, about how long until the new one arrives?",
     "glyph": "D2vGGuitdF01ZSYGyph5wAQUgvOt"
    },
    {
     "seq": 6,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "寄回後，訂單頁會更新物流狀態，你可以隨時查看進度。",
     "text_en": "After we receive it, the order page will show shipping status, so you can follow progress anytime.",
     "glyph": "vVPRA2hjVocG3wE49eOkqTvEV0HD"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "對方",
     "label_en": "Them",
     "text_zh": "了解，謝謝你的協助 😊",
     "text_en": "Got it, thanks for your help 😊",
     "glyph": "sNPpanjGff9NlZsVqwBCRrEkjeGH"
    }
   ],
   "result": {
    "l1": {
     "level": "low",
     "signals": [
      {
       "zh": "對話圍繞具體的訂單與商品",
       "en": "The conversation centers on a specific order and product",
       "ref": [
        1,
        3
       ],
       "w": 10,
       "kind": "trust",
       "fid": "F-11",
       "fg": "o7QiFsaA6jdj"
      },
      {
       "zh": "全程留在官方客服管道，沒有導流",
       "en": "Stays in the official channel with no redirection",
       "ref": [
        2,
        4
       ],
       "w": 10,
       "kind": "trust",
       "fid": "F-12",
       "fg": "CyaV7vTZpUyA"
      },
      {
       "zh": "沒有索取驗證碼、卡號或其他敏感資訊",
       "en": "No request for verification codes, card numbers or other sensitive data",
       "ref": [
        2,
        4,
        6
       ],
       "w": 8,
       "kind": "trust",
       "fid": "F-38",
       "fg": "gzD1J6j6GPWZ"
      }
     ],
     "score": 78
    },
    "l2": {
     "level": "low",
     "signals": [
      {
       "zh": "沒有時間壓力或金錢催促",
       "en": "No time pressure or payment push",
       "ref": [
        5,
        6
       ],
       "w": 8,
       "kind": "trust",
       "fid": "F-10",
       "fg": "KnwyP6Fzd6ZZ"
      }
     ],
     "score": 86
    },
    "conclusion": {
     "zh": "這是一段自然、往來具體的客戶對話，沒有常見的詐騙或冒充訊號。",
     "en": "A natural, specific customer conversation with none of the usual scam or impersonation signals."
    },
    "actions": [
     {
      "zh": "維持現有處理流程，無需額外介入",
      "en": "Continue the normal handling process; no extra action needed"
     },
     {
      "zh": "可將此類對話作為客服標準流程的參考",
      "en": "Use this conversation as a reference for your standard support flow"
     }
    ]
   },
   "vec": [
    "f5b9ab08",
    "1178eb5d",
    "83d6e8aa",
    "e9fdc334",
    "63393d2c",
    "4048516c",
    "bcc95f5e",
    "186d2cc5",
    "9a46dc62",
    "89eddedc",
    "c716174e",
    "3be80f62",
    "3e923275",
    "f6286db5",
    "4b06843f",
    "a461ed46"
   ],
   "proof_id": "zkp-439d1f318cb0c744c8fca1cf26d65e562ba8dc17",
   "log": [
    "7t2uu38SeAdsR1DGQ4fbVbFFgWZZ9dMmfbn2ltUO",
    "D6kL2kMX51GEr5EsKtxFxTyByDQ5jrfzZn6YWkhr",
    "LOkkR6OZTZh04zUU00VKh2FdQ3Zjz3PQz8cZDwss",
    "dE79QAZ675uA5c3tZr9EhJPE5J8cEM1md0RTJIqA",
    "BUj60iDY8J0t8r2BMOjgTvlOC0nUSIkQMQluCGXA",
    "Uimyqwjx6oViZhtlFUwfHBHMKBfgt2lliQfi5rsv",
    "EXOtOqlVByhsx7RhS3UC73rNNkwJDmhhxH8HH7E6",
    "AHIjGQyMNokzgqZWcHDLRklxUMMHZRBHOeJOwWyN",
    "ep3sBlKFhfZc6FOpbIJRerxcOwb6IIG3zb72xAjW",
    "aPWWIDrLQUG1LnGIZhsYhKdI2kvWNwKBERIbqOM0",
    "Uv5M7sMo8N7Mekn2maQaYTOKQh3I7t1LKuQYE8aY",
    "7MrQYCC92JMaJbHqQ51Gw8QA94woiBUqaAolh8t7",
    "oZP3Wau6fkApFarPRyuZeqCiXp9U5Fwjsw8yNZkr",
    "WMLgWlkrz3pA39OhgZtskkuyDZcG8m2WRn6jm7bp"
   ],
   "decoys": [
    {
     "fid": "F-41",
     "fg": "Yj2U4PeAtyeA"
    },
    {
     "fid": "F-42",
     "fg": "jZvGBrCwo4KW"
    }
   ]
  },
  {
   "id": "fake_supplier",
   "group": "more",
   "ctx": null,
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
     "glyph": "Oh3njAbFHiHmKUEEjGuZ1XqXPc7v"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "採購 王經理",
     "label_en": "Buyer Wang",
     "text_zh": "好的，請照原本的發票流程請款。",
     "text_en": "Great, please invoice through the usual process.",
     "glyph": "InGKWLmXmiUAoPn98yGB47CYkKE1"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "對了，公司收款帳戶這個月起更新，舊帳戶之後不能用了。",
     "text_en": "By the way, our receiving account changed this month. The old one can't be used anymore.",
     "glyph": "ZIkd2ukUbmwoXrYb0Z9xoewhZvfm"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "新帳戶在香港分公司，戶名 HX Trading Ltd.，麻煩今天先匯 30% 訂金。",
     "text_en": "The new account is with our Hong Kong branch, HX Trading Ltd. Please wire the 30% deposit today.",
     "glyph": "FFYbVVVM4P5bGgCSMaCwDuj4mkjZ"
    },
    {
     "seq": 5,
     "speaker": "me",
     "label_zh": "採購 王經理",
     "label_en": "Buyer Wang",
     "text_zh": "變更帳戶需要貴公司用印的正式通知，我們也會打電話給財務確認。",
     "text_en": "An account change needs a stamped official notice, and we'll call your finance team to confirm.",
     "glyph": "4F5ym6JLBSL9HjzIY30LkECnUico"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "財務這週都在外面，電話可能接不到。今天沒匯，這批貨會排到明年。",
     "text_en": "Finance is out all week and may not pick up. If it's not wired today, the shipment slips to next year.",
     "glyph": "jZwnzIR0kpp5ngD2365sXK0oTEMV"
    },
    {
     "seq": 7,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "之後用這個私人通訊帳號找我就好，公司信箱最近怪怪的。",
     "text_en": "Reach me on this personal messaging account from now on — the company mailbox is acting up.",
     "glyph": "ZLscgXR5FVZUZJhk8kPfA7lByGZh"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "Jason（業務）",
     "label_en": "Jason (rep)",
     "text_zh": "發票我用新抬頭補給您，金額一樣，帳號改一下就好。",
     "text_en": "I'll reissue the invoice with the new header. Same amount, just a new account.",
     "glyph": "zqxMTQDWwZFvV3eFIOk2rmvl8DsG"
    }
   ],
   "result": {
    "l1": {
     "level": "high",
     "signals": [
      {
       "zh": "臨時變更收款帳戶，改成海外戶名",
       "en": "Suddenly changes the payee to an overseas account",
       "ref": [
        3,
        4
       ],
       "w": -9,
       "kind": "risk",
       "fid": "F-15",
       "fg": "hNwm69F4kGPf"
      },
      {
       "zh": "要求當天匯款，並以延誤出貨施壓",
       "en": "Demands same-day payment and threatens a delay",
       "ref": [
        4,
        6
       ],
       "w": -6,
       "kind": "risk",
       "fid": "F-40",
       "fg": "uGSOKfZ2PKJ6"
      },
      {
       "zh": "迴避電話與正式通知的雙重確認",
       "en": "Dodges the phone call and official-notice check",
       "ref": [
        6
       ],
       "w": -5,
       "kind": "risk",
       "fid": "F-16",
       "fg": "svb30wH30LRg"
      },
      {
       "zh": "要求改用私人通訊帳號聯絡",
       "en": "Moves the conversation to a personal account",
       "ref": [
        7
       ],
       "w": -4,
       "kind": "risk",
       "fid": "F-05",
       "fg": "U0JXeHraeOUe"
      }
     ],
     "score": 26
    },
    "l2": {
     "level": "high",
     "signals": [
      {
       "zh": "寫作風格與這位業務過去的往來紀錄不一致",
       "en": "Writing style doesn't match this rep's past messages",
       "ref": [
        3,
        7
       ],
       "w": -5,
       "kind": "risk",
       "fid": "F-32",
       "fg": "FWxvwVUd3tZk"
      },
      {
       "zh": "對話結構與商業郵件詐騙（BEC）劇本高度相似",
       "en": "Structure closely matches a business email compromise (BEC) script",
       "ref": [
        3,
        4,
        6,
        8
       ],
       "w": -5,
       "kind": "risk",
       "fid": "F-12",
       "fg": "ekI4KcnI1Sfa"
      }
     ],
     "score": 16
    },
    "conclusion": {
     "zh": "這段對話很可能是冒用供應商身分的商業詐騙。帳戶變更請一律走原有的雙重確認流程。",
     "en": "This is very likely supplier impersonation. Run every account change through your existing two-step verification."
    },
    "actions": [
     {
      "zh": "暫停匯款；用你們留存的供應商電話（不是對方給的號碼）回撥確認，確認前不要更新付款資料。",
      "en": "Hold the payment. Call back on the supplier number you already have on file (not one they sent), and don't update payment details until confirmed."
     }
    ]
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
    "xPZWwnAfGGnNX2bpKxe2xWbz5vvDrnPt6YA1TZwU",
    "hPf5IN3PseKndF4esWf6BtYxn9ZinSr8v1exkRyM",
    "hFeiZktqRaxKPzl8nJP8s7FvfjU73OlK6op5Yco8",
    "J6YwX4IkgTA8EXoinwkZBDHsVyCIsLlCWCPvAMzv",
    "L05EqBbw5wZCjw0xkZJXlubONC8aCpRaLC05bT52",
    "EXbOBHRg6yL2WX1fzZRp9jNMQhiWv1uSMhiAU5As",
    "IaNj9PyVkr1QdZDtvVMNQ0AGGLPVekoHKG8qQHLb",
    "v9uWxntCsOPTk3d3Adkge0NDylWeMe1nUB6TZAp2",
    "qFmjaRhOl6ZE9SsHd9a5XpovyrBZtdwl6b8JEQCh",
    "LNV6lgZqyxRWpBhIn3ANzvZks6dYIz3jRgXIESvn",
    "34YSDz2hbn87FQV7JFjR3A91djQd3Ka3VMTIESLj",
    "UTBSVogjm4wstuRJmAU85fuGEQMwZzE2E7TfnkcJ",
    "phIEeAEk0ds07dDZRRufLkpqwdgeXtyGBafMTZcZ",
    "VFyU0W9UrWrq86uEXbr08W9SOzPnPIuxjvIajl2U"
   ],
   "decoys": [
    {
     "fid": "F-41",
     "fg": "bDHYJf1FG6ti"
    },
    {
     "fid": "F-42",
     "fg": "TAHUV2u0H42a"
    }
   ]
  },
  {
   "id": "romance",
   "group": "more",
   "ctx": null,
   "icon": "heart",
   "title_zh": "交友軟體殺豬盤",
   "title_en": "Dating-app romance scam",
   "sub_zh": "交友 App：感情速成、換平台、迴避視訊，最後借錢",
   "sub_en": "Dating app: fast intimacy, app switching, no video, then money",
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
     "glyph": "kKPS0sHn2nN83FuIDsh0EeYE6Z1l"
    },
    {
     "seq": 2,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "哈哈對啊，你常去哪條？",
     "text_en": "Haha yeah, which trail do you usually take?",
     "glyph": "teMG9bJrzhrr8yaQVUJVLlEA7kuF"
    },
    {
     "seq": 3,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "都會去～其實我在新加坡做跨國工程，回台灣才有空",
     "text_en": "All of them~ I actually work on engineering projects in Singapore, only free when I'm back",
     "glyph": "4tWUkMpwf6SFqaYnL8AkzDzgYCas"
    },
    {
     "seq": 4,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "跟你聊天好放鬆，好像認識很久了，我可以叫你寶貝嗎？",
     "text_en": "Talking to you is so relaxing, like we've known each other forever. Can I call you babe?",
     "glyph": "MQ5W6G2F3zcH3vRjExZgXPHzZClw"
    },
    {
     "seq": 5,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "呃…有點快欸 😅",
     "text_en": "Uh… that's a bit fast 😅",
     "glyph": "iZlXtteeIBOqGd3yT6zxVURogp9w"
    },
    {
     "seq": 6,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "這個 App 常被盜帳號，我們換到別的聊天 App 比較安全好嗎？",
     "text_en": "This app gets hacked a lot. Let's move to another chat app, it's safer, OK?",
     "glyph": "RBdMuqn46hbn49MnKnoP2E9tkQw4"
    },
    {
     "seq": 7,
     "speaker": "me",
     "label_zh": "你",
     "label_en": "You",
     "text_zh": "可以視訊一下嗎？",
     "text_en": "Could we video call?",
     "glyph": "hZ6O1lpuUQteLh2LcxPWIkwFo3PW"
    },
    {
     "seq": 8,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "工地收訊很差，鏡頭也壞了，下次一定！",
     "text_en": "Signal's terrible at the site and my camera's broken. Next time for sure!",
     "glyph": "wChrbs0GeCLkq80WBxATI7zGmqbR"
    },
    {
     "seq": 9,
     "speaker": "other",
     "label_zh": "Ethan",
     "label_en": "Ethan",
     "text_zh": "寶貝，我包裹卡在海關，要付 3,000 清關費，你可以先幫我墊嗎？回台灣馬上還你",
     "text_en": "Babe, my package is stuck at customs — NT$3,000 clearance fee. Could you cover it? I'll pay you back the moment I'm in Taiwan",
     "glyph": "yq1pXpN2mh92Ar5pheOyP5jSZ3i2"
    }
   ],
   "result": {
    "l1": {
     "level": "high",
     "signals": [
      {
       "zh": "認識不久就用親密稱呼，感情升溫得特別快",
       "en": "Gets intimate unusually fast",
       "ref": [
        4,
        9
       ],
       "w": -8,
       "kind": "risk",
       "fid": "F-36",
       "fg": "AP7T74PJJCv7"
      },
      {
       "zh": "以「比較安全」為由，急著把你帶到其他聊天 App",
       "en": "Pushes you to another app, \"for safety\"",
       "ref": [
        6
       ],
       "w": -7,
       "kind": "risk",
       "fid": "F-35",
       "fg": "VzQJ1Oo9xeO1"
      },
      {
       "zh": "你提議視訊時，用收訊與鏡頭故障推託",
       "en": "Makes excuses when you suggest a video call",
       "ref": [
        7,
        8
       ],
       "w": -6,
       "kind": "risk",
       "fid": "F-08",
       "fg": "jTnrjZZO52TP"
      },
      {
       "zh": "以清關費為由請你先墊錢，並承諾馬上還",
       "en": "Asks you to front a \"customs fee\" and promises to repay",
       "ref": [
        9
       ],
       "w": -7,
       "kind": "risk",
       "fid": "F-06",
       "fg": "2oNFZVbwxLyi"
      }
     ],
     "score": 22
    },
    "l2": {
     "level": "high",
     "signals": [
      {
       "zh": "「海外工程師」人設與常見殺豬盤劇本相符",
       "en": "The \"overseas engineer\" persona matches a common romance-scam script",
       "ref": [
        3
       ],
       "w": -10,
       "kind": "risk",
       "fid": "F-02",
       "fg": "4A8PEQ4EAC2r"
      }
     ],
     "score": 12
    },
    "conclusion": {
     "zh": "甜言蜜語很動人，但這段對話依序出現「感情速成 → 換平台 → 迴避視訊 → 借錢」，是殺豬盤的典型節奏。",
     "en": "The sweet talk is touching, but this chat runs the classic sequence: fast intimacy → app switch → no video → money."
    },
    "actions": [
     {
      "zh": "先不要匯任何款項。請對方視訊露臉，或找共同朋友確認身分；覺得不對勁，可以找信任的人一起看。",
      "en": "Don't send money. Ask for a live video call or a mutual friend to confirm; if it feels off, look at it with someone you trust."
     }
    ]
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
    "LQTjwycZXqiUZCpxy6hS2onWSZrtpdTdpbQSrFmF",
    "bZ4mNQHnWevy6pjfBLVwaB97tSNFnVk83QUrydYE",
    "qKH7MErUce3ajoUqZUUtxYa0WkUqc8vpxYwhNWGC",
    "PehTi8u9fXZs3NqKQVcwHl21gyxqJhLcFm6fgWcZ",
    "ZchJt4GYTgUl4AwABIIdF9xFxcNOx2WHkcRkybzA",
    "OdKJOZu0TCypjl42eArGInDgtPbOJekflJB6XwXS",
    "jvVLw8HQ6Eu2X6dSLiz6LwLo16OKZkcg7ZkdBCfX",
    "N7rPq9vj5BeFMYj9MG1SpJsXZt0PbcDcMqiqMyJC",
    "764ZxdkDkLHFWmHozmRYkdslWZ0zrOVmIryQBkGY",
    "bGvPPIox1MQENKsQbpjTlav7cJFv1R6zp0vbEvpQ",
    "aR7GeZVv5gjdedF9PowX1YOaxj7tL2kpHXlQsb99",
    "lhmnvvrDyWyncZzkfIEzH6MLK5ZLAqeuboZkkiZc",
    "u3LhoktGiDg1dVJNqEuvGAtfCnDkZkEWmMfRzDTx",
    "OWqEBQptIVHTogIOTSnhXnM28PvNIEhxrVZvsAMT"
   ],
   "decoys": [
    {
     "fid": "F-41",
     "fg": "TGWQpYqaPMfF"
    },
    {
     "fid": "F-42",
     "fg": "e0vAP3OSY80k"
    }
   ]
  }
 ]
};
