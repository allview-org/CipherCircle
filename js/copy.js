/**
 * 密圈（CipherCircle）Evaluation Kit — 介面文案（單一替換檔）
 *
 * 情境對白、報告卡、ux_steps 主資料：
 *   data/evaluation-kit-scripts.v0.2.json
 *   複製自 /workspace/ciphercircle-copy/evaluation-kit-scripts.v0.2.json
 *   （密圈文案 Bot v0.2，草稿，待主 PMO 人工審核）
 *
 * UX 用詞與時長見：
 *   /workspace/ciphercircle-copy/02-EvaluationKit-UX流程與腳本-v0.2.md
 * 首屏見：
 *   /workspace/ciphercircle-copy/01-密圈-Phase1-核心敘事與網站文案-v0.2.md
 *
 * 英文名依主 PMO 2026-11-30 決策全面使用 CipherCircle。
 * 步驟 ②、③ 為預錄示意動畫。畫面不宣稱本沙盒執行實際上鎖或密態運算。
 */
(function (root) {
  "use strict";

  const zh = {
    metaTitle: "密圈（CipherCircle）Evaluation Kit｜互動沙盒（草案）",
    brand: "密圈（CipherCircle）",
    kitName: "Evaluation Kit 互動沙盒",
    kitVersion: "第一版原型",
    draftBadge: "草案",
    demoDataBadge: "示範資料",
    demoValueBadge: "示範值",
    simBadge: "示意動畫（模擬密態運算）",
    simBadgeLock: "示意動畫",
    siteBanner: "內部原型｜文案草稿待審核",
    langZh: "繁中",
    langEn: "EN",
    skipToContent: "跳至主要內容",

    heroKicker: "隱私優先｜Evaluation Kit",
    heroTitle: "不交出聊天紀錄，也能看清對面是不是真人。",
    heroLead:
      "當詐騙集團開始用 AI 偽裝成靈魂伴侶、投資導師，你不必把私密聊天紀錄交給任何第三方審查。密圈（CipherCircle）設計上把對話先在你的裝置上加密，再以加密運算分析，讓伺服器不必解開原文，就能幫你辨識可疑帳號與常見詐騙劇本。",
    trustLine:
      "上鎖與分析過程為示意動畫・示範對話為預先寫好的內容，不收集你的資料",
    heroNote:
      "標題暫用文案 Bot v0.2 替代 B；副標採 §1.1 保守版（草案，待主 PMO 審核）。本頁不是已上線產品，也不構成開通或功能承諾。目前未提供認證或合規聲明。價格與上線時間目前尚未公布。",

    ctaTrial: "立即免註冊試玩 Evaluation Kit →",
    ctaHint: "約 30 秒走完本頁示範流程，無需註冊。此為評估套件沙盒，不是產品上線或開通試用。",

    feature1Title: "① 選情境，看雙視角",
    feature1Body:
      "交友軟體殺豬盤、投資群組詐騙、真實人類對照組，皆為預先寫好的模擬對話；v1 不開放貼上你自己的對話。同一段對話左側是傳統平台視角（明文對伺服器可見），右側是密圈（CipherCircle）視角。",
    feature2Title: "② 示意動畫：模擬上鎖",
    feature2Body:
      "步驟②約 2 秒，標示「示意動畫」。對話泡泡逐一變成鎖頭與亂碼方塊；亂碼是預先準備的示意字串，不是加密結果。",
    feature3Title: "③④ 示意動畫：模擬盲測，揭曉示範結果",
    feature3Body:
      "步驟③約 3 秒，標示「示意動畫（模擬密態運算）」，為預錄動畫，沒有執行密態運算。步驟④揭曉示範結果：真人可信度報告卡；分數均為示範值。",

    pickBack: "返回",
    startScenario: "開始示範",
    skipToAnalysis: "跳到分析",

    demoProgressLabel: "示範進度",
    demoSecondsLeft: "剩餘約 {n} 秒",
    demoDurationNote: "此倒數只表示本沙盒流程長度，不是產品效能或服務承諾。",
    leftTitle: "傳統平台視角",
    leftSubtitle: "明文對話對平台／伺服器可見，資料暴露",
    leftServerLog: "平台伺服器日誌（明文）",
    leftExposed: "資料已暴露",
    rightTitle: "密圈（CipherCircle）視角",
    rightSubtitle: "示意動畫：模擬對話上鎖後的樣貌；畫面上的亂碼是示意，不是加密結果",
    rightServerLog: "示意：模擬伺服器所見（預錄亂碼）",
    rightLocal: "示意動畫",
    clientCaption: "播放時氣泡是可讀的示範對白；上鎖步驟改為鎖頭與亂碼示意。",
    glyphLabel: "示意亂碼",
    youLabel: "你",
    peerLabel: "對方",
    matchingTitle: "密態盲測運算",
    matchingLead:
      "以下為預錄示意動畫（模擬密態運算）：以亂碼方塊示意比對過程。本步驟沒有執行密態運算，也不是產品能力證明。結果是預先設定的示範值。",
    matchingVecA: "示意特徵向量 A（示範）",
    matchingVecB: "示意特徵向量 B（示範）",
    matchingStatusIdle: "等待對話與上鎖示意結束…",
    matchingStatusRun: "示意動畫：模擬比對中…",
    matchingStatusDone: "示意比對完成（示範）",
    matchingSimilarity: "示範相似度",
    viewResult: "揭曉示範結果",

    resultKicker: "揭曉示範結果",
    resultTitle: "真人可信度分數",
    resultOutOf: "／100",
    resultDisclaimer:
      "此分數與訊號由腳本預先設定，僅供介面示範，不是對真實對話的判斷、鑒定或保證。前兩步為示意動畫。",
    signalsLabel: "各項訊號",
    conclusionLabel: "結論文字",
    nextStepLabel: "建議下一步",
    tryOther: "改看其他情境",
    replay: "重播此情境",
    backHome: "回到首頁",

    footerDraft:
      "文案為草案（密圈文案 Bot v0.2，待主 PMO 審核）。介面字串在 js/copy.js，對白與報告卡在 data/evaluation-kit-scripts.v0.2.json。請勿當成已定稿對外發布。",
    footerLegal:
      "本頁為靜態評估套件原型，無分析追蹤、無外部字型或腳本請求。上鎖與分析過程為示意動畫。目前未提供認證或合規聲明。",
    footerNoDeploy: "尚未部署；任何上線須另經確認。",
    loadError: "無法載入示範資料。請以 http 或 https 開啟本頁（不要用 file://）。",
  };

  const en = {
    metaTitle: "密圈 (CipherCircle) Evaluation Kit | Interactive sandbox (draft)",
    brand: "密圈 (CipherCircle)",
    kitName: "Evaluation Kit sandbox",
    kitVersion: "Prototype v1",
    draftBadge: "Draft",
    demoDataBadge: "Demo data",
    demoValueBadge: "Demo value",
    simBadge: "Illustrative animation (simulated encrypted compute)",
    simBadgeLock: "Illustrative animation",
    siteBanner: "Internal prototype | Copy draft pending review",
    langZh: "繁中",
    langEn: "EN",
    skipToContent: "Skip to content",

    heroKicker: "Privacy-first | Evaluation Kit",
    heroTitle:
      "Without handing over your chat history, you can still see whether the person on the other side is real.",
    heroLead:
      "Scammers now use AI to pose as soulmates and investment mentors. You shouldn’t have to hand your private chats to a third party just to look more closely. CipherCircle is designed to encrypt your chat on your device first, then analyze it with encrypted computation, so our servers never need to decrypt the original to flag suspicious accounts and common scam scripts.",
    trustLine:
      "Locking and analysis are illustrative animations · Sample chats are pre-written, and we don't collect your data",
    heroNote:
      "Headline uses copy-bot v0.2 alternative B; the lead uses the conservative §1.1 subheadline (draft, pending lead PMO review). This page is not a live product and is not an access grant or feature commitment. No certification or compliance statement is provided. Price and launch timing have not been announced.",

    ctaTrial: "Try the Evaluation Kit — no sign-up →",
    ctaHint:
      "About a 30-second walkthrough of this page. No account needed. This is an evaluation-kit sandbox, not a live product trial.",

    feature1Title: "① Pick a scenario, two views",
    feature1Body:
      "Dating-app romance scam, investment-group scam, and a real-human control — all pre-written sample chats. Pasting your own chats isn't available in v1. The same script: left is a conventional platform view (plaintext visible to the server); right is the CipherCircle view.",
    feature2Title: "② Illustrative animation: simulated lock",
    feature2Body:
      "Step ② is about 2 seconds and is labeled “illustrative animation.” Bubbles turn into lock icons and scrambled blocks. The scrambled text is a pre-made illustration, not the result of encryption.",
    feature3Title: "③④ Illustrative animation, then the demo result",
    feature3Body:
      "Step ③ is about 3 seconds and is labeled “illustrative animation (simulated encrypted compute).” It is a pre-recorded animation; no encrypted computation runs. Step ④ reveals the demo result: a human-authenticity report card. Scores are demo values.",

    pickBack: "Back",
    startScenario: "Start demo",
    skipToAnalysis: "Skip to analysis",

    demoProgressLabel: "Demo progress",
    demoSecondsLeft: "About {n}s left",
    demoDurationNote:
      "This countdown is only the length of this sandbox walkthrough. It is not a performance or service commitment.",
    leftTitle: "Conventional platform view",
    leftSubtitle: "Plaintext is visible to the platform / server; data is exposed",
    leftServerLog: "Platform server log (plaintext)",
    leftExposed: "Data exposed",
    rightTitle: "CipherCircle view",
    rightSubtitle:
      "Illustrative animation: how a locked chat might look. The scrambled text is for illustration, not the result of encryption.",
    rightServerLog: "Illustration: simulated server view (pre-recorded glyphs)",
    rightLocal: "Illustrative animation",
    clientCaption:
      "During playback, bubbles are the readable sample chat; the lock step switches them to lock icons and scrambled illustration.",
    glyphLabel: "Illustrated glyphs",
    youLabel: "You",
    peerLabel: "Other person",
    matchingTitle: "Encrypted blind test",
    matchingLead:
      "This is a pre-recorded illustrative animation (simulated encrypted compute): scrambled blocks suggest a comparison. No encrypted computation runs in this step, and this is not proof of a product capability. Results are preset demo values.",
    matchingVecA: "Illustrated feature vector A (demo)",
    matchingVecB: "Illustrated feature vector B (demo)",
    matchingStatusIdle: "Waiting for the chat and lock animation to finish…",
    matchingStatusRun: "Illustrative animation: simulated comparison…",
    matchingStatusDone: "Illustration complete (demo)",
    matchingSimilarity: "Demo similarity",
    viewResult: "Reveal the demo result",

    resultKicker: "Demo result",
    resultTitle: "Human authenticity score",
    resultOutOf: "/100",
    resultDisclaimer:
      "The score and signals are pre-scripted for this interface demo. They are not a judgment, identification, or guarantee about a real conversation. The previous two steps are illustrative animations.",
    signalsLabel: "Signals",
    conclusionLabel: "Conclusion",
    nextStepLabel: "Suggested next step",
    tryOther: "Try another scenario",
    replay: "Replay this scenario",
    backHome: "Back to home",

    footerDraft:
      "Copy is draft (密圈 copy bot v0.2, pending lead PMO review). UI strings live in js/copy.js; scripts and report cards live in data/evaluation-kit-scripts.v0.2.json. Do not treat this as final or publish it as approved.",
    footerLegal:
      "Static evaluation-kit prototype. No analytics, no external font or script requests. Locking and analysis are illustrative animations. No certification or compliance statement is provided.",
    footerNoDeploy: "Not deployed. Any launch needs a separate confirmation.",
    loadError: "Could not load the demo data. Open this page over http or https (not file://).",
  };

  const stepOverrides = {};

  root.CC_COPY = { zh, en, stepOverrides, defaultLang: "zh" };
})(window);
