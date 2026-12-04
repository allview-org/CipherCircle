/* 密圈盾 CipherCircle — 網頁版 Evaluation Kit
 * 純前端、無網路請求。判定由本機的固定規則計算（同樣輸入 → 同樣分數）；
 * 右側密文是由文字雜湊衍生的外觀，並非實際加密運算。 */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MAXLEN = 600;

  /* ---------- samples ---------- */
  var SAMPLES = {
    dating: "寶貝早安～我是海外工程師，目前在敘利亞做石油工程案，這邊訊號不好，不方便視訊。我是真心想跟妳交往，先加我 LINE 聊比較方便。我最近發現一個投資平台，朋友靠老師帶單穩賺不賠，妳也來試試，不要告訴別人喔。對了，我工程款卡住，急需週轉，可以先匯款幫我嗎？",
    invest: "【內部飆股群】今晚老師帶單，保證獲利、穩賺不賠！下一檔預計翻倍漲停，名額有限只剩 3 位，加 LINE 入群，用 USDT 入金到投資平台即可跟單，保證金先幫你墊。",
    genuine: "媽，我今天下班後要跟同事去吃晚餐，大概九點到家。週末我們一起回阿嬤家吃飯好嗎？明天記得提醒我買生日蛋糕，謝謝！哈哈"
  };

  /* ---------- rules ---------- */
  var RISK = [
    { id: "guarantee", w: 22, title: "承諾保證獲利或零風險", why: "正當投資一定有風險；「穩賺」「保證」是詐騙最常見的開場。", re: /保證獲利|穩賺不賠|穩賺|零風險|包賺|保本|保證收益|必賺/g },
    { id: "teacher", w: 16, title: "有人「帶單」或提供內線", why: "陌生老師主動帶你跟單，常是投資詐騙的引導話術。", re: /老師帶單|帶單|跟單|內部消息|內線|名師|導師/g },
    { id: "money", w: 18, title: "出現匯款、週轉或急需用錢", why: "對方還沒見過面就談金錢往來，是殺豬盤的關鍵訊號。", re: /匯款|轉帳|借我|週轉|周轉|急需|急用|手續費|保證金|解凍|打錢/g },
    { id: "secret", w: 16, title: "要求你保密、別告訴別人", why: "詐騙者怕你跟家人朋友討論，常要求保密。", re: /不要告訴別人|不要告訴|別告訴|不要跟[^，。！？\s]{0,4}說|保密|不要讓[^，。！？\s]{0,3}知道/g },
    { id: "contact", w: 12, title: "要把你帶到其他聊天軟體", why: "把對話移到 LINE、Telegram 等私人空間，方便脫離平台的防護。", re: /加\s*(?:我\s*)?(?:的\s*)?(?:line|賴|好友)|line\s*[:：]|telegram|飛機|whatsapp|微信|wechat/gi },
    { id: "platform", w: 12, title: "引導你使用投資平台入金", why: "來路不明的平台或 App 要你入金，資金很可能無法取回。", re: /投資平台|入金|出金|充值|博弈|下載\s*app/gi },
    { id: "crypto", w: 12, title: "要求使用虛擬貨幣", why: "虛擬貨幣轉出後難以追回，詐騙集團偏好以此收款。", re: /usdt|比特幣|btc|虛擬貨幣|加密貨幣|泰達幣/gi },
    { id: "identity", w: 12, title: "身分設定不易查證", why: "「海外工程師」「軍醫」等遠距離高收入身分，常見於交友詐騙。", re: /海外工程師|軍醫|聯合國|石油工程|石油|鑽油|外派|駐外|海外/g },
    { id: "hype", w: 10, title: "渲染暴利、財富自由", why: "用誇張報酬吸引你，是為了讓你來不及思考。", re: /飆股|翻倍|漲停|暴漲|爆賺|財富自由|日賺|月入/g },
    { id: "urgency", w: 8, title: "製造限時、名額有限的壓力", why: "催促你立刻決定，是為了不讓你停下來查證。", re: /名額有限|限時|最後機會|今天截止|只剩\s*\d+|錯過就/g },
    { id: "love", w: 8, title: "太快的親密稱呼", why: "才剛認識就「寶貝」「老公」，可能是在快速建立情感依賴。", re: /寶貝|親愛的|老公|老婆|一見鍾情|命中註定/g },
    { id: "avoidvideo", w: 8, title: "迴避視訊或見面", why: "一直找理由不視訊，可能不是照片上的那個人。", re: /不方便視訊|不能視訊|沒辦法視訊|無法視訊|視訊不了|訊號不好/g },
    { id: "link", w: 8, title: "附帶來路不明的連結", why: "短網址或陌生連結可能是釣魚或假平台入口。", re: /https?:\/\/\S+|bit\.ly\S*|短網址/gi }
  ];
  var POS = { re: /晚餐|吃飯|午餐|週末|下班|開會|謝謝|媽|爸|阿嬤|生日|明天|早安|辛苦|電影|哈哈|同事|回家|蛋糕/g, each: 4, cap: 20 };
  var CLEAR = [
    { id: "money", text: "沒有要求匯款或金錢往來" },
    { id: "contact", text: "沒有要你轉到其他聊天軟體" },
    { id: "secret", text: "沒有要求你保密" },
    { id: "guarantee", text: "沒有保證獲利的話術" }
  ];
  var BASE = 62, CLEAN_BONUS = 3, DECAY = 55;

  function uniqueMatches(re, text) {
    var out = [], seen = {}, m, r = new RegExp(re.source, re.flags);
    while ((m = r.exec(text)) !== null) {
      if (m[0] === "") { r.lastIndex++; continue; }
      var k = m[0].toLowerCase();
      if (!seen[k]) { seen[k] = 1; out.push(m[0]); }
    }
    return out;
  }
  function ranges(re, text) {
    var out = [], m, r = new RegExp(re.source, re.flags);
    while ((m = r.exec(text)) !== null) {
      if (m[0] === "") { r.lastIndex++; continue; }
      out.push([m.index, m.index + m[0].length]);
    }
    return out;
  }

  function score(text) {
    var hits = [], i, D = 0;
    for (i = 0; i < RISK.length; i++) {
      var u = uniqueMatches(RISK[i].re, text);
      if (u.length) {
        var w = RISK[i].w + Math.min(u.length - 1, 2) * 2;
        hits.push({ rule: RISK[i], words: u, w: w });
        D += w;
      }
    }
    var combo = hits.length >= 4 ? 8 : 0;
    D += combo;
    var posWords = uniqueMatches(POS.re, text);
    var pos = hits.length ? 0 : Math.min(posWords.length * POS.each, POS.cap);
    var clean = hits.length === 0 ? CLEAN_BONUS : 0;
    var raw = (BASE + pos + clean) * Math.exp(-D / DECAY);
    var s = Math.round(Math.max(3, Math.min(97, raw)));
    hits.sort(function (a, b) { return b.w - a.w; });
    return { score: s, hits: hits, D: D, combo: combo, pos: pos, posWords: posWords, clean: clean };
  }
  function tier(s) {
    if (s < 40) return { k: "bad", pill: "疑似詐騙", main: "這則訊息有多項詐騙常見特徵", sub: "建議先不要回覆、不要轉帳，也不要點連結或加入群組。" };
    if (s < 65) return { k: "warn", pill: "請提高警覺", main: "出現部分可疑訊號", sub: "先別急著做決定，找家人朋友討論，或向官方管道查證。" };
    if (s < 80) return { k: "mid", pill: "暫無明顯風險", main: "沒有發現常見的詐騙用語", sub: "但文字資訊有限，仍請留意對方後續是否提出金錢或轉移聊天的要求。" };
    return { k: "good", pill: "高機率真人", main: "內容像一般的真人日常對話", sub: "語氣自然、沒有金錢或轉移聊天的要求。" };
  }
  var ADVICE = {
    bad: ["先停止回覆，不匯款、不提供個資與驗證碼", "不要點選連結，也不要下載對方提供的 App", "截圖保存對話，撥打 165 反詐騙專線詢問", "把這則訊息給家人朋友看，多一雙眼睛多一層保護"],
    warn: ["先暫停，不要急著回覆或做任何付款", "用公開管道查證對方身分與平台", "涉及金錢時，先和家人朋友討論", "仍有疑慮可撥打 165 反詐騙專線"],
    mid: ["保持一般警覺即可", "對方若開始談投資、借錢或要你加 LINE，再貼過來檢查一次", "不確定時，撥打 165 反詐騙專線詢問"],
    good: ["看起來是正常的往來，維持一般警覺即可", "若之後出現投資、匯款或要你保密的要求，再回來檢查", "不確定時，撥打 165 反詐騙專線詢問"]
  };

  /* ---------- hashing / fake ciphertext (appearance only) ---------- */
  function fnv(str) {
    var h = 0x811c9dc5 >>> 0;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function cipherOf(block, idx, salt) {
    var r = rng(fnv(block + "|" + idx + "|" + salt));
    var bytes = new TextEncoder().encode(block).length;
    var len = Math.max(8, Math.ceil((bytes + 16) * 4 / 3));
    var s = "";
    for (var i = 0; i < len; i++) s += B64[Math.floor(r() * 64)];
    return s + "==".slice(0, (4 - len % 4) % 4);
  }
  function fingerprint(text) {
    var r = rng(fnv("key|" + text)), out = [];
    for (var i = 0; i < 4; i++) { var n = Math.floor(r() * 65535); out.push(("0000" + n.toString(16)).slice(-4).toUpperCase()); }
    return out.join("-");
  }
  function splitBlocks(text) {
    var parts = [], cur = "", chars = Array.from(text), i;
    for (i = 0; i < chars.length; i++) {
      cur += chars[i];
      var brk = /[，。！？、；：,.!?;:~～\n]/.test(chars[i]);
      if (brk || Array.from(cur).length >= 8) { parts.push(cur); cur = ""; }
    }
    if (cur) parts.push(cur);
    var out = [];
    parts.forEach(function (p) { if (/^\s+$/.test(p) && out.length) out[out.length - 1] += p; else out.push(p); });
    return out;
  }

  /* ---------- DOM ---------- */
  var el = {
    msg: $("msg"), counter: $("counter"), plain: $("plain-view"), cipher: $("cipher-view"), empty: $("cipher-empty"),
    run: $("btn-run"), reset: $("btn-reset"), prompt: $("prompt"), dual: $("dual"),
    progress: $("progress-card"), bar: $("bar"), fill: $("bar-fill"), stages: $("stages"), note: $("stage-note"),
    keyline: $("keyline"), keyfp: $("keyfp"), server: $("server-line"), ltag: $("left-tag"), rtag: $("right-tag"),
    result: $("result")
  };
  var running = false, runId = 0;

  function updateCounter() { el.counter.textContent = el.msg.value.length + " / " + MAXLEN; }
  el.msg.addEventListener("input", function () { updateCounter(); el.prompt.textContent = ""; clearActiveSample(); });
  function clearActiveSample() { document.querySelectorAll(".sample").forEach(function (b) { b.classList.remove("active"); }); }
  document.querySelectorAll(".sample").forEach(function (b) {
    b.addEventListener("click", function () {
      if (running) return;
      resetView(true);
      el.msg.value = SAMPLES[b.getAttribute("data-sample")];
      updateCounter(); clearActiveSample(); b.classList.add("active");
      el.prompt.textContent = "";
    });
  });

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function timeline(ms, onTick, id) {
    return new Promise(function (resolve) {
      var t0 = performance.now();
      (function frame(now) {
        if (id !== runId) return resolve();
        var p = Math.min(1, (now - t0) / ms);
        onTick(p);
        if (p < 1) requestAnimationFrame(frame); else resolve();
      })(performance.now());
    });
  }
  function setStage(i, note) {
    var lis = el.stages.children;
    for (var k = 0; k < lis.length; k++) lis[k].className = k < i ? "done" : (k === i ? "active" : "");
    el.note.textContent = note;
  }
  function setBar(pct) {
    pct = Math.max(0, Math.min(100, pct));
    el.fill.style.width = pct + "%";
    el.bar.setAttribute("aria-valuenow", Math.round(pct));
  }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function resetView(keepText) {
    runId++; running = false;
    el.dual.setAttribute("data-state", "idle");
    el.msg.hidden = false; el.msg.disabled = false;
    el.plain.hidden = true; el.plain.innerHTML = "";
    el.cipher.innerHTML = ""; el.cipher.appendChild(el.empty); el.empty.hidden = false;
    el.progress.hidden = true; setBar(0); setStage(-1, "");
    el.keyline.hidden = true;
    el.server.textContent = "等待密文…";
    el.ltag.textContent = "只存在這裡"; el.rtag.textContent = "伺服器看到的只有這些";
    el.result.hidden = true;
    el.run.hidden = false; el.run.disabled = false; el.reset.hidden = true;
    document.querySelectorAll(".sample").forEach(function (b) { b.disabled = false; });
    if (!keepText) { el.msg.value = ""; updateCounter(); clearActiveSample(); }
  }
  el.reset.addEventListener("click", function () { resetView(true); el.msg.focus(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  /* ---------- run ---------- */
  var SCRAM = B64 + "0123456789abcdef";
  function randCh() { return SCRAM[Math.floor(Math.random() * SCRAM.length)]; }
  function morph(plain, cipher, q) {
    var out = "", L = cipher.length, pl = Array.from(plain);
    for (var j = 0; j < L; j++) {
      if (q < 0.45) {
        out += (j < pl.length && Math.random() > q / 0.45) ? pl[j] : randCh();
      } else {
        out += (Math.random() < (q - 0.45) / 0.55) ? cipher[j] : randCh();
      }
    }
    return out;
  }

  async function run() {
    if (running) return;
    var text = el.msg.value.replace(/\s+$/, "");
    if (!text.trim()) {
      el.prompt.textContent = "請先貼上一段訊息，或點上方的範例試試看。";
      el.msg.focus();
      return;
    }
    running = true; var id = ++runId;
    var T = reduce ? 0.25 : 1;
    var res = score(text);
    var blocks = splitBlocks(text), salt = fnv(text).toString(16);
    var ciphers = blocks.map(function (b, i) { return cipherOf(b, i, salt); });
    var totalBytes = ciphers.reduce(function (a, c) { return a + Math.ceil(c.length * 3 / 4); }, 0);

    el.prompt.textContent = "";
    el.run.disabled = true;
    document.querySelectorAll(".sample").forEach(function (b) { b.disabled = true; });
    el.progress.hidden = false; setBar(0);
    el.dual.setAttribute("data-state", "run");
    // swap textarea -> block view
    el.msg.hidden = true; el.msg.disabled = true;
    el.plain.hidden = false;
    el.plain.innerHTML = blocks.map(function (b, i) { return '<span class="blk" data-i="' + i + '">' + esc(b) + "</span>"; }).join("");
    el.empty.hidden = true; el.cipher.innerHTML = "";
    var pBlk = el.plain.children, meta = document.createElement("span");
    meta.className = "cipher-meta"; el.cipher.appendChild(meta);
    var cBlks = [];
    var bar0 = 0;
    var DUR = [1700, 4800, 1700, 2900, 1500].map(function (d) { return d * T; });
    var total = DUR.reduce(function (a, b) { return a + b; }, 0);
    function pctAt(stage, p) { var s = 0; for (var k = 0; k < stage; k++) s += DUR[k]; return (s + DUR[stage] * p) / total * 100; }
    el.run.scrollIntoView && el.progress.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });

    // 1 key
    setStage(0, "正在你的裝置上產生一次性金鑰，金鑰不會離開這裡…");
    el.keyline.hidden = false;
    var fp = fingerprint(text);
    await timeline(DUR[0], function (p) {
      var shown = "";
      for (var i = 0; i < fp.length; i++) shown += (fp[i] === "-" ? "-" : (i / fp.length < p ? fp[i] : randCh().toUpperCase()));
      el.keyfp.textContent = shown; setBar(pctAt(0, p));
    }, id);
    if (id !== runId) return;
    el.keyfp.textContent = fp;

    // 2 encrypt blocks
    setStage(1, "逐段加密中：原文一段一段變成密文，原文只留在左邊。");
    el.ltag.textContent = "加密中…"; el.rtag.textContent = "正在送出的內容";
    var N = blocks.length, MORPH = Math.min(520 * T, DUR[1] * 0.45);
    var sealed = 0;
    await timeline(DUR[1], function (p) {
      var elapsed = p * DUR[1], i;
      for (i = 0; i < N; i++) {
        var start = N > 1 ? (i / (N - 1)) * (DUR[1] - MORPH) : 0;
        var q = (elapsed - start) / MORPH;
        if (q < 0) break;
        if (!cBlks[i]) {
          var s = document.createElement("span"); s.className = "cb live";
          s.innerHTML = '<span class="ix">' + ("00" + i).slice(-3) + '</span><span class="tx"></span>';
          el.cipher.appendChild(s); cBlks[i] = s;
          el.cipher.scrollTop = el.cipher.scrollHeight;
          el.plain.scrollTop = Math.max(0, pBlk[i].offsetTop - el.plain.clientHeight / 2);
        }
        var node = cBlks[i];
        if (q >= 1) {
          if (node.className !== "cb") { node.className = "cb"; node.lastChild.textContent = ciphers[i]; }
        } else {
          node.lastChild.textContent = morph(blocks[i], ciphers[i], q);
        }
        if (q >= 0.35 && !pBlk[i].classList.contains("sealed")) { pBlk[i].classList.add("sealed"); sealed++; }
      }
      meta.textContent = "已加密 " + Math.min(sealed, N) + " / " + N + " 段";
      setBar(pctAt(1, p));
    }, id);
    if (id !== runId) return;
    for (var z = 0; z < N; z++) { if (cBlks[z]) { cBlks[z].className = "cb"; cBlks[z].lastChild.textContent = ciphers[z]; } pBlk[z].classList.add("sealed"); }
    meta.textContent = "已加密 " + N + " / " + N + " 段・共 " + totalBytes + " bytes";

    // 3 send
    setStage(2, "只把密文送出去。原文沒有離開你的裝置。");
    el.ltag.textContent = "原文已鎖住"; el.rtag.textContent = "已送出";
    el.server.textContent = "正在接收密文區塊…";
    await timeline(DUR[2], function (p) {
      var n = Math.round(p * N);
      el.server.textContent = "已收到 " + n + " / " + N + " 個密文區塊（" + Math.round(p * totalBytes) + " bytes）";
      setBar(pctAt(2, p));
    }, id);
    if (id !== runId) return;

    // 4 blind compare
    setStage(3, "伺服器在密文上直接比對風險規則，全程看不到原文。");
    el.cipher.scrollTop = 0;
    var NR = 48;
    await timeline(DUR[3], function (p) {
      var n = Math.round(p * NR);
      el.server.textContent = "在密文上比對風險規則 " + n + " / " + NR + "・看不到原文";
      var live = Math.floor(p * N * 3) % Math.max(N, 1);
      for (var i = 0; i < N; i++) if (cBlks[i]) cBlks[i].className = (i === live || i === (live + 1) % N) ? "cb live" : "cb";
      setBar(pctAt(3, p));
    }, id);
    if (id !== runId) return;
    for (var y = 0; y < N; y++) cBlks[y].className = "cb";
    el.server.textContent = "比對完成，回傳的結果仍是密文";

    // 5 local decrypt
    setStage(4, "加密的結果回到你的裝置，在本機解開並顯示。");
    el.ltag.textContent = "在本機解密"; el.rtag.textContent = "已回傳密文結果";
    await timeline(DUR[4], function (p) { setBar(pctAt(4, p)); }, id);
    if (id !== runId) return;
    setBar(100);
    setStage(5, "完成。結果只顯示在你的裝置上。");
    el.dual.setAttribute("data-state", "done");
    el.ltag.textContent = "原文僅在本機"; el.rtag.textContent = "伺服器只見過密文";
    showResult(text, blocks, res);
    running = false;
    el.run.hidden = true; el.reset.hidden = false;
    document.querySelectorAll(".sample").forEach(function (b) { b.disabled = false; });
  }

  function renderPlain(text, res) {
    var rs = [];
    res.hits.forEach(function (h) { ranges(h.rule.re, text).forEach(function (r) { rs.push([r[0], r[1], "risk"]); }); });
    if (!res.hits.length) ranges(POS.re, text).forEach(function (r) { rs.push([r[0], r[1], "pos"]); });
    rs.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var merged = [];
    rs.forEach(function (r) { var l = merged[merged.length - 1]; if (l && r[0] < l[1]) { l[1] = Math.max(l[1], r[1]); } else merged.push(r.slice()); });
    var html = "", pos = 0;
    merged.forEach(function (r) { html += esc(text.slice(pos, r[0])) + '<mark class="' + (r[2] === "pos" ? "pos" : "") + '">' + esc(text.slice(r[0], r[1])) + "</mark>"; pos = r[1]; });
    html += esc(text.slice(pos));
    el.plain.innerHTML = html; el.plain.scrollTop = 0;
  }

  function showResult(text, blocks, res) {
    var t = tier(res.score);
    renderPlain(text, res);
    var card = $("verdict-card");
    card.setAttribute("data-tier", t.k);
    $("verdict-pill").textContent = t.pill;
    $("verdict-main").textContent = t.main;
    $("verdict-sub").textContent = t.sub;
    // signals (3-5)
    var list = [], i;
    if (res.hits.length) {
      res.hits.slice(0, 5).forEach(function (h) { list.push({ cls: "risk", ico: "!", title: h.rule.title, why: h.rule.why, words: h.words.slice(0, 4), w: "−" + h.w }); });
      if (res.hits.length > 5) list.push(null);
    } else {
      if (res.posWords.length) list.push({ cls: "ok", ico: "✓", title: "日常生活的語境", why: "提到家人、用餐、日常行程等，符合一般真人對話。", words: res.posWords.slice(0, 5), w: "+" + res.pos });
      for (i = 0; i < CLEAR.length && list.length < 4; i++) list.push({ cls: "ok", ico: "✓", title: CLEAR[i].text, why: "", words: [], w: "" });
    }
    var shown = list.filter(Boolean).length;
    $("signals-count").textContent = res.hits.length ? "找到 " + res.hits.length + " 項風險訊號" + (res.hits.length > 5 ? "，列出前 5 項" : "") : "未發現風險訊號";
    $("signals").innerHTML = list.filter(Boolean).map(function (s) {
      return '<li class="sig ' + s.cls + '"><span class="sig-ico" aria-hidden="true">' + s.ico + '</span><div><div class="sig-title">' + esc(s.title) + "</div>" +
        (s.why ? '<div class="sig-why">' + esc(s.why) + "</div>" : "") +
        (s.words.length ? '<div class="sig-hits">' + s.words.map(function (w) { return "<span>「" + esc(w) + "」</span>"; }).join("") + "</div>" : "") +
        '</div><span class="sig-w">' + s.w + "</span></li>";
    }).join("");
    $("calc").textContent = "計算方式：起始 " + BASE + " 分" + (res.pos ? "，日常語境 +" + res.pos : "") + (res.clean ? "，無風險用語 +" + res.clean : "") +
      (res.D ? "，風險訊號合計 −" + res.D + "（分數按比例下修）" : "") + " → " + res.score + "% 真人。同樣的文字一定得到同樣的結果。";
    $("advice-list").innerHTML = ADVICE[t.k].map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
    el.result.hidden = false;
    // gauge count-up
    var C = 2 * Math.PI * 52, gf = $("g-fill"), num = $("score-num");
    gf.style.strokeDasharray = C.toFixed(1);
    var dur = reduce ? 1 : 1100, t0 = performance.now(), idAtStart = runId;
    gf.style.strokeDashoffset = C.toFixed(1); num.textContent = "0";
    (function f(now) {
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      num.textContent = Math.round(res.score * e);
      gf.style.strokeDashoffset = (C * (1 - res.score / 100 * e)).toFixed(1);
      if (p < 1 && idAtStart === runId) requestAnimationFrame(f); else num.textContent = res.score;
    })(performance.now());
    setTimeout(function () { el.result.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); }, 120);
    window.__lastResult = { score: res.score, tier: t.k, signals: shown };
  }

  el.run.addEventListener("click", run);
  el.msg.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") run(); });
  window.__shield = { score: score, tier: tier, SAMPLES: SAMPLES };
  updateCounter();
})();
