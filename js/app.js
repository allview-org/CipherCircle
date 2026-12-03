(function () {
  "use strict";
  const DATA = window.CC_DATA;
  const COPY = window.CC_COPY;
  const params = new URLSearchParams(location.search);
  const SCALE = params.get("fast") === "1" ? 0.15 : 1;
  const T = { msg: 800, lockEach: 230, lockSweep: 300, lockTail: 500, cmpRow: 430, cmpReveal: 250, cmpTail: 650, l2Rail: 1700, l3: 3000, stamp: 700, toResult: 900 };
  const mqReduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let REDUCED = !!(mqReduce && mqReduce.matches);
  if (mqReduce && mqReduce.addEventListener) mqReduce.addEventListener("change", (e) => { REDUCED = e.matches; });
  const isNarrow = () => window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
  const TRY_IDS = ["fake_support_impersonation", "investment_group_scam", "normal_customer_chat"];
  const BASE = DATA.base || 50;
  const AUD = (new URLSearchParams(location.search).get("aud") || "").toUpperCase();
  const ORDER = ["l1", "l2", "l3"];
  const CTX_IDS = ["community", "support"];
  const STEPS = [
    { key: "scenario", label: "stepScenario" },
    { key: "lock", label: "stepLock" },
    { key: "l1", label: "stepL1" },
    { key: "l2", label: "stepL2" },
    { key: "result", label: "stepResult" },
    { key: "l3", label: "stepL3", gold: true },
  ];
  const state = { lang: "zh", screen: "landing", scenarioId: "fake_support_impersonation", tryId: "fake_support_impersonation", ctx: "support", tier: "l2", runStart: 0, elapsedMs: 0, tick: null, done: {}, target: "l1", timers: [], phase: "idle", runToken: 0 };
  const $ = (id) => document.getElementById(id);
  const t = (k) => { const p = COPY[state.lang] || COPY.zh; return p[k] != null ? p[k] : COPY.zh[k] != null ? COPY.zh[k] : k; };
  const L = (obj, base) => obj[base + "_" + state.lang] != null ? obj[base + "_" + state.lang] : obj[base + "_zh"];
  const LL = (o) => (o && (o[state.lang] || o.zh)) || "";
  const scn = (id) => DATA.scenarios.find((s) => s.id === (id || state.scenarioId));
  const icon = (name, cls) => '<svg aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + '><use href="#i-' + name + '"/></svg>';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function later(fn, ms) { const tok = state.runToken; const id = setTimeout(() => { if (tok === state.runToken) { try { fn(); } catch (e) { console.warn(e); showError("errGeneric"); } } }, ms * SCALE); state.timers.push(id); return id; }
  function clearTimers() { state.timers.forEach(clearTimeout); state.timers = []; state.runToken++; }

  function applyCopy() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant-TW";
    document.title = t("metaTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    const av = window.CC_VH.hero.audiences, ak = { A: "A_community_enterprise", B: "B_ecommerce_owner", C: "C_platform" }[AUD];
    if (ak && av[ak]) { document.querySelector('[data-i18n="heroTitle"]').textContent = LL(av[ak].headline); document.querySelector('[data-i18n="heroLead"]').textContent = LL(av[ak].subheadline); }
    $("zkp-points").innerHTML = (t("zkpPoints") || []).map((x) => "<li>" + esc(x) + "</li>").join("");
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));
    $("btn-zh").setAttribute("aria-pressed", String(state.lang === "zh"));
    $("btn-en").setAttribute("aria-pressed", String(state.lang === "en"));
    renderTeasers(); renderChoices(); renderTierHint(); renderTryChips(); if (!$("err-banner").hidden) showError(state.errKey);
    if (state.screen === "run") { renderRunHead(); renderSteps(); setPhaseText(state.phase); setLeftSub(); rerenderChat(); renderCmpText(); updateElapsed(); }
    if (state.screen === "result") fillResult(false);
  }

  function showScreen(name) {
    state.screen = name;
    document.body.dataset.screen = name;
    document.querySelectorAll(".screen").forEach((el) => { const on = el.dataset.screen === name; el.hidden = !on; el.classList.toggle("active", on); });
    window.scrollTo(0, 0);
  }

  /* landing + pick */
  function renderTeasers() {
    const box = $("scenario-teasers");
    box.innerHTML = DATA.scenarios.filter((s) => s.group === "enterprise").map((s) =>
      '<button type="button" class="teaser" data-id="' + s.id + '"><span class="ic">' + icon(s.icon) + "</span><strong>" + esc(L(s, "title")) + "</strong><span>" + esc(L(s, "sub")) + "</span></button>").join("");
    box.querySelectorAll(".teaser").forEach((b) => b.addEventListener("click", () => { state.scenarioId = b.dataset.id; openPick(); }));
  }
  function renderTryChips() {
    const box = $("try-chips");
    box.innerHTML = TRY_IDS.map((id) => { const s = scn(id); return '<button type="button" role="radio" class="try-chip" data-id="' + id + '" aria-checked="' + (id === state.tryId) + '">' + icon(s.icon) + esc(L(s, "title")) + "</button>"; }).join("");
    box.querySelectorAll(".try-chip").forEach((b) => b.addEventListener("click", () => { state.tryId = b.dataset.id; renderTryChips(); }));
    $("cta-try-scn").textContent = L(scn(state.tryId), "title") + "・L1 + L2";
  }
  function quickTry() { state.scenarioId = state.tryId; state.tier = "l2"; startRun("l2", null); }
  function ctxName(id) { const i = CTX_IDS.indexOf(id); return LL(window.CC_VH.flow_steps.find((x) => x.id === "scenario").contexts[i]); }
  function renderChoices() {
    const cur = scn();
    if (cur && cur.group === "enterprise") state.ctx = cur.ctx;
    $("ctx-tabs").innerHTML = CTX_IDS.map((id) => '<button type="button" role="radio" class="ctx-tab" data-ctx="' + id + '" aria-checked="' + (id === state.ctx) + '">' + esc(ctxName(id)) + "</button>").join("");
    $("ctx-tabs").querySelectorAll(".ctx-tab").forEach((b) => b.addEventListener("click", () => {
      state.ctx = b.dataset.ctx;
      const first = DATA.scenarios.find((s) => s.group === "enterprise" && s.ctx === state.ctx);
      if (first && !(cur && cur.group === "enterprise" && cur.ctx === state.ctx)) state.scenarioId = first.id;
      renderChoices();
    }));
    const mk = (list, el) => {
      el.innerHTML = list.map((s) =>
        '<button type="button" role="radio" class="choice" data-id="' + s.id + '" aria-checked="' + (s.id === state.scenarioId) + '"><span class="ic">' + icon(s.icon) + "</span><strong>" + esc(L(s, "title")) + '</strong><span class="sub">' + esc(L(s, "sub")) + "</span></button>").join("");
      el.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", () => { state.scenarioId = b.dataset.id; renderChoices(); }));
    };
    mk(DATA.scenarios.filter((s) => s.group === "enterprise" && s.ctx === state.ctx), $("choice-enterprise"));
    mk(DATA.scenarios.filter((s) => s.group === "more"), $("choice-consumer"));
    document.querySelectorAll("#tier-seg button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.tier === state.tier)));
    const ok = !!scn(); $("pick-empty").hidden = ok; $("btn-start").disabled = !ok;
  }
  function renderTierHint() {
    const map = { l1: "tierHintL1", l2: "tierHintL2" };
    $("tier-hint").textContent = t(map[state.tier]);
  }
  function openPick() { clearTimers(); stopClock(); hideError(); showScreen("pick"); renderChoices(); renderTierHint(); }

  /* run screen */
  function renderRunHead() {
    const s = scn();
    $("run-icon").innerHTML = icon(s.icon);
    $("run-title").textContent = L(s, "title");
    $("run-context").textContent = L(s, "context");
    $("context-bar").textContent = L(s, "context");
  }
  function enabledSteps() {
    const tgt = state.target;
    return { scenario: 1, lock: 1, l1: 1, l2: tgt !== "l1", l3: tgt === "l3", result: 1 };
  }
  function renderSteps() {
    const en = enabledSteps();
    const cur = state.phase === "play" ? "scenario" : state.phase === "done" ? "result" : state.phase;
    const idx = STEPS.findIndex((s) => s.key === cur);
    $("step-bar").innerHTML = STEPS.map((s, i) => {
      const cls = [];
      if (!en[s.key]) cls.push("is-off");
      else if (i < idx || (state.phase === "done" && (i <= idx || (s.key === "l3" && state.done.l3)))) cls.push("is-done");
      else if (i === idx) cls.push("is-on");
      if (s.gold) cls.push("gold");
      return '<li data-n="' + (i + 1) + '" class="' + cls.join(" ") + '"' + (i === idx ? ' aria-current="step"' : "") + (!en[s.key] ? ' aria-disabled="true"' : "") + ">" + esc(t(s.label)) + "</li>";
    }).join("");
  }
  const PHASE_TEXT = { lock: ["phaseLock", "phaseLockSub"], l1: ["phaseL1", "phaseL1Sub"], l2: ["phaseL2", "phaseL2Sub"], l3: ["phaseL3", "phaseL3Sub"] };
  function setPhaseText(p) {
    const s = scn();
    if (p === "play") { $("phase-title").textContent = L(s, "title"); $("phase-sub").textContent = L(s, "sub"); return; }
    if (p === "done") { $("phase-title").textContent = t(state.done.l3 ? "proofDone" : state.done.l2 ? "l2Done" : "l1Done"); $("phase-sub").textContent = ""; return; }
    const pt = PHASE_TEXT[p] || ["", ""];
    $("phase-title").textContent = pt[0] ? t(pt[0]) : "";
    $("phase-sub").textContent = pt[1] ? t(pt[1]) : "";
  }
  function setLeftSub() { $("left-sub").textContent = t(["l1", "l2", "l3", "done"].indexOf(state.phase) >= 0 ? "leftDone" : "leftSub"); }
  function setPhase(p) {
    state.phase = p;
    $("screen-run").dataset.phase = p;
    setLeftSub();
    setPhaseText(p); renderSteps();
    ["l1", "l2", "l3"].forEach((k) => { $("stage-" + k).hidden = k !== p; });
    renderStageDone();
  }
  function renderStageDone() {
    const s = scn();
    const names = { l1: "L1", l2: "L2 FHE", l3: "L3 ZKP" };
    $("stage-done").innerHTML = ORDER.filter((k) => state.done[k]).map((k) =>
      '<span class="chip' + (k === "l3" ? " chip-gold" : "") + '">✓ ' + names[k] + "</span>").join("");
    const showInterim = state.done.l1 && !state.done.l2 && (state.phase === "l1" || state.phase === "l2" || state.phase === "l3");
    $("interim").hidden = !showInterim;
    if (showInterim) {
      const n = s.result.l1.signals.filter((x) => x.kind !== "trust").length;
      $("interim").innerHTML = esc(n ? t("resultLine").replace("{n}", n) : t("emptySignals")) + " · " + esc(t("resultTitle")) + "<b>" + s.result.l1.score + "</b>" + esc(t("outOf"));
    }
  }
  const groupGlyph = (g) => (g.match(/.{1,4}/g) || []).join(" ");
  function bubbleHTML(m, locked) {
    return '<div class="msg ' + (m.speaker === "me" ? "me" : "other") + (locked ? " locked" : "") + '" data-seq="' + m.seq + '" tabindex="0"><span class="who"><span class="num">#' + m.seq + "</span>" + '<span class="who-name">' + esc(L(m, "label")) + '</span></span><span class="txt">' + esc(L(m, "text")) + '</span><span class="gly">' + icon("lock") + esc(groupGlyph(m.glyph)) + "</span></div>";
  }
  function setHL(seqs) {
    const set = new Set((seqs || []).map(Number));
    document.querySelectorAll("#chat .msg, #log-rows [data-seq]").forEach((el) => el.classList.toggle("hl", set.has(+el.dataset.seq)));
  }
  function bindSync(container) {
    const pick = (e) => { const el = e.target.closest("[data-seq]"); return el ? [+el.dataset.seq] : null; };
    container.addEventListener("mouseover", (e) => { const q = pick(e); if (q) setHL(q); });
    container.addEventListener("focusin", (e) => { const q = pick(e); if (q) setHL(q); });
    container.addEventListener("mouseleave", () => setHL([]));
    container.addEventListener("focusout", () => setHL([]));
  }
  function rerenderChat() {
    const s = scn();
    $("chat").querySelectorAll(".msg").forEach((el) => {
      const m = s.messages.find((x) => x.seq === +el.dataset.seq);
      el.querySelector(".who-name").textContent = L(m, "label");
      el.querySelector(".txt").textContent = L(m, "text");
    });
  }
  function logRow(text, seq) {
    const rows = $("log-rows");
    const d = new Date();
    const ts = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
    const div = document.createElement("div");
    if (seq) { div.dataset.seq = seq; div.tabIndex = 0; }
    div.innerHTML = "<time>" + ts + "</time>" + (seq ? '<span class="num">#' + seq + "</span>" : "") + esc(groupGlyph(text));
    rows.appendChild(div);
    while (rows.children.length > 10) rows.removeChild(rows.firstChild);
    rows.scrollTop = rows.scrollHeight;
  }
  function sevOf(sg) { return sg.kind === "trust" ? "trust" : Math.abs(sg.w) >= 10 ? "high" : Math.abs(sg.w) >= 7 ? "mid" : "low"; }
  function cmpItems() {
    const s = scn();
    const items = s.result.l1.signals.map((sg) => ({ fid: sg.fid, fg: sg.fg, ref: sg.ref, st: sg.kind === "trust" ? "trust" : "hit" }));
    const d = s.decoys.map((x) => ({ fid: x.fid, fg: x.fg, ref: [], st: "miss" }));
    items.splice(1, 0, d[0]);
    items.splice(Math.min(items.length, 4), 0, d[1]);
    return items;
  }
  function renderCmpText() {
    document.querySelectorAll("#cmp-rows .cmp-row").forEach((r) => {
      const st = r.dataset.st;
      const key = { wait: "", pending: "cmpPending", hit: "cmpHit", miss: "cmpMiss", trust: "sevTrust" }[st];
      r.querySelector(".res").textContent = key ? t(key) : "—";
      const all = r.querySelector(".seqs .all"); if (all) all.textContent = t("cmpAll");
    });
    const sv = $("cmp-score-val"); if (sv && sv.dataset.sealed) sv.title = t("cmpScoreSealed");
  }
  function resetAnalyzer() {
    const s = scn();
    $("log-rows").innerHTML = "";
    $("cmp-rows").innerHTML = cmpItems().map((it, i) =>
      '<div class="cmp-row" data-i="' + i + '" data-st="wait" data-ref="' + it.ref.join(",") + '" data-final="' + it.st + '"><code class="fid">' + it.fid + ' <i>' + esc(groupGlyph(it.fg)) + '</i></code><span class="ar" aria-hidden="true">⇄</span><span class="seqs">' +
      (it.ref.length ? it.ref.map((n) => '<span class="num">#' + n + "</span>").join("") : '<span class="all"></span>') + '</span><b class="res"></b></div>').join("");
    $("cmp-score").classList.remove("show");
    const sv = $("cmp-score-val"); sv.textContent = groupGlyph(s.vec.slice(0, 3).join("").slice(0, 16)); delete sv.dataset.sealed;
    renderCmpText();
    $("queue").innerHTML = "<span></span>".repeat(6);
    document.querySelectorAll(".rail").forEach((r) => { r.classList.remove("on", "done"); const i = r.querySelector("i"); i.style.transition = "none"; i.style.width = "0"; });
    buildCircuit();
    $("proof-stamp").classList.remove("show");
  }
  function buildCircuit() {
    const svg = $("circuit");
    const cols = [20, 75, 130, 185, 240];
    const nodes = [];
    cols.forEach((x, ci) => { const n = ci === 0 || ci === 4 ? 2 : 3; for (let r = 0; r < n; r++) nodes.push({ x, y: n === 2 ? 35 + r * 40 : 18 + r * 37, c: ci }); });
    let lines = "";
    nodes.forEach((a, i) => nodes.forEach((b, j) => { if (b.c === a.c + 1 && (i + j) % 2 === 0) lines += '<line data-c="' + a.c + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>'; }));
    svg.innerHTML = lines + nodes.map((n) => '<circle data-c="' + n.c + '" cx="' + n.x + '" cy="' + n.y + '" r="7"/>').join("");
  }

  function updateElapsed() {
    const el = $("elapsed"); if (!el) return;
    el.textContent = "⏱ " + t("elapsed") + " " + (state.elapsedMs / 1000).toFixed(1) + t("seconds");
  }
  function startClock() {
    stopClock(); state.runStart = performance.now(); state.elapsedMs = 0; updateElapsed();
    state.tick = setInterval(() => { state.elapsedMs = performance.now() - state.runStart; updateElapsed(); }, 100);
  }
  function stopClock() { if (state.tick) { clearInterval(state.tick); state.tick = null; if (state.runStart) state.elapsedMs = performance.now() - state.runStart; } }
  function startRun(target, fromStage) {
    clearTimers(); startClock();
    state.target = target;
    const s = scn();
    showScreen("run");
    renderRunHead();
    resetAnalyzer();
    const chat = $("chat");
    if (!fromStage) {
      state.done = {};
      chat.innerHTML = "";
      setPhase("play");
      s.messages.forEach((m, i) => later(() => { chat.insertAdjacentHTML("beforeend", bubbleHTML(m, false)); chat.scrollTop = chat.scrollHeight; }, i * T.msg));
      later(() => runLock(), s.messages.length * T.msg + 300);
    } else {
      chat.innerHTML = s.messages.map((m) => bubbleHTML(m, true)).join("");
      s.messages.forEach((m) => logRow(m.glyph, m.seq));
      s.result.l1.signals.forEach((sg) => sg.ref.forEach((n) => document.querySelectorAll('#chat .msg[data-seq="' + n + '"], #log-rows [data-seq="' + n + '"]').forEach((el) => el.classList.add(sg.kind === "trust" ? "ok" : "hit"))));
      runStage(fromStage);
    }
  }
  function runLock() {
    const s = scn();
    setPhase("lock");
    const els = Array.from($("chat").querySelectorAll(".msg"));
    els.forEach((el, i) => later(() => {
      const m = s.messages[i];
      if (!REDUCED) el.classList.add("locking");
      later(() => { el.classList.add("locked"); el.classList.remove("locking"); logRow(m.glyph, m.seq); }, REDUCED ? 0 : T.lockSweep);
    }, i * T.lockEach));
    later(() => runStage("l1"), els.length * T.lockEach + T.lockTail);
  }
  function nextAfter(stage) {
    const i = ORDER.indexOf(stage);
    const tgtI = ORDER.indexOf(state.target);
    return i < tgtI ? ORDER[i + 1] : null;
  }
  function runStage(stage) {
    if (stage === "l1" && state.done.l1) return runStage("l2");
    if (stage === "l2" && !state.done.l1) return runStage("l1");
    setPhase(stage);
    const s = scn();
    const finish = () => { state.done[stage] = true; renderStageDone(); const n = nextAfter(stage); if (stage === "l1") $("phase-sub").textContent = t("l1Done"); later(() => (n ? runStage(n) : finishRun()), stage === "l1" && n ? 1000 : 350); };
    if (stage === "l1") {
      if (isNarrow()) { const st = $("stage-l1"); later(() => st.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" }), 0); }
      const rows = Array.from($("cmp-rows").children);
      const chat = $("chat");
      rows.forEach((r, i) => later(() => {
        rows.forEach((x) => x.classList.remove("cur"));
        r.classList.add("cur"); r.dataset.st = "pending"; renderCmpText();
        later(() => {
          r.dataset.st = r.dataset.final; renderCmpText();
          const ref = r.dataset.ref ? r.dataset.ref.split(",").map(Number) : [];
          setHL(ref);
          if (r.dataset.final === "hit") ref.forEach((n) => document.querySelectorAll('#chat .msg[data-seq="' + n + '"], #log-rows [data-seq="' + n + '"]').forEach((el) => el.classList.add("hit")));
          if (r.dataset.final === "trust") ref.forEach((n) => document.querySelectorAll('#chat .msg[data-seq="' + n + '"]').forEach((el) => el.classList.add("ok")));
          const first = ref.length && chat.querySelector('.msg[data-seq="' + ref[0] + '"]');
          if (first) chat.scrollTop += first.getBoundingClientRect().top - chat.getBoundingClientRect().top - 24;
        }, T.cmpReveal);
      }, i * T.cmpRow));
      const endAt = rows.length * T.cmpRow;
      later(() => { rows.forEach((x) => x.classList.remove("cur")); setHL([]); $("cmp-score").classList.add("show"); const sv = $("cmp-score-val"); sv.dataset.sealed = "1"; renderCmpText(); }, endAt);
      later(finish, endAt + T.cmpTail);
    } else if (stage === "l2") {
      const rails = document.querySelectorAll(".rail");
      const q = $("queue").children;
      rails.forEach((r, i) => later(() => {
        r.classList.add("on");
        const bar = r.querySelector("i");
        bar.style.transition = "width " + (T.l2Rail * SCALE) + "ms linear";
        requestAnimationFrame(() => { bar.style.width = "100%"; });
        if (q[i * 2]) q[i * 2].classList.add("gone");
        later(() => { if (q[i * 2 + 1]) q[i * 2 + 1].classList.add("gone"); logRow(s.log[(i + 9) % s.log.length]); }, T.l2Rail / 2);
        later(() => { r.classList.remove("on"); r.classList.add("done"); }, T.l2Rail);
      }, i * T.l2Rail));
      later(() => {
        s.result.l2.signals.forEach((sg) => sg.ref.forEach((n) => document.querySelectorAll('#chat .msg[data-seq="' + n + '"], #log-rows [data-seq="' + n + '"]').forEach((el) => el.classList.add(sg.kind === "trust" ? "ok" : "hit"))));
      }, rails.length * T.l2Rail);
      later(finish, rails.length * T.l2Rail + 100);
    } else if (stage === "l3") {
      for (let c = 0; c < 5; c++) later(() => { $("circuit").querySelectorAll('[data-c="' + c + '"]').forEach((el) => el.classList.add("on")); }, c * (T.l3 / 5));
      later(() => $("proof-stamp").classList.add("show"), T.l3);
      later(finish, T.l3 + T.stamp);
    }
  }
  function finishRun() {
    setPhase("done"); stopClock(); updateElapsed();
    later(() => { showScreen("result"); fillResult(true); }, T.toResult);
  }

  /* result */
  function fillResult(animate) {
    const s = scn();
    const r = s.result;
    const deep = !!state.done.l2;
    const score = deep ? r.l2.score : r.l1.score;
    const level = deep ? r.l2.level : r.l1.level;
    $("result-scn").textContent = L(s, "title") + "・" + L(s, "context");
    const fill = $("gauge-fill");
    const C = 527.8;
    fill.style.stroke = level === "high" ? "var(--risk-high)" : level === "mid" ? "var(--risk-mid)" : "var(--risk-low)";
    if (animate && !REDUCED) {
      fill.style.transition = "none"; fill.style.strokeDashoffset = C;
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.transition = ""; fill.style.strokeDashoffset = C * (1 - score / 100); }));
      const num = $("score-num"); const t0 = performance.now(); const dur = 1100 * SCALE;
      const step = (now) => { const p = Math.min(1, (now - t0) / dur); num.textContent = Math.round(score * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    } else { fill.style.strokeDashoffset = C * (1 - score / 100); $("score-num").textContent = score; }
    const lv = $("result-level");
    lv.className = "level " + level;
    lv.textContent = t(level === "high" ? "levelHigh" : level === "mid" ? "levelMid" : "levelLow");
    const names = [["l1", "doneL1"], ["l2", "doneL2"], ["l3", "doneL3"]].filter(([k]) => state.done[k]).map(([, n]) => t(n));
    $("layers-done").textContent = t("doneLabel") + names.join(" · ");
    const sigs = r.l1.signals.map((x) => ({ x, d: false })).concat(deep ? r.l2.signals.map((x) => ({ x, d: true })) : []);
    const sevKey = { high: "sevHigh", mid: "sevMid", low: "sevLow", trust: "sevTrust" };
    const ordered = sigs.slice().sort((p1, p2) => Math.abs(p2.x.w || 0) - Math.abs(p1.x.w || 0));
    const qtext = (n) => { const m = s.messages.find((x) => x.seq === n); if (!m) return ""; const tx = L(m, "text"); return tx.length > 34 ? tx.slice(0, 33) + "…" : tx; };
    $("signal-list").innerHTML = ordered.length ? ordered.map((o, i) => {
      const sv = sevOf(o.x);
      const q = o.x.ref && o.x.ref.length ? '<span class="quotes">' + o.x.ref.slice(0, 3).map((n) => "<q>" + esc(qtext(n)) + '<span class="num">#' + n + "</span></q>").join("") + (o.x.ref.length > 3 ? "<small>＋" + (o.x.ref.length - 3) + "</small>" : "") + "</span>" : "";
      return '<li class="sev-' + sv + '" style="animation-delay:' + (animate && !REDUCED ? i * 0.1 : 0) + 's"><span class="sev">' + esc(t(sevKey[sv])) + "</span>" + (o.d ? "<em>L2</em> " : "") + '<span class="sig-txt">' + esc(LL(o.x)) + "</span>" + q + "</li>";
    }).join("") : "<li>" + esc(t("emptySignals")) + "</li>";
    const rowsBD = sigs.filter((o) => o.x.w);
    $("breakdown").innerHTML = '<div class="bd-row base"><span class="bd-lab">' + esc(t("breakdownBase")) + '</span><span class="bd-bar"></span><b>' + BASE + "</b></div>" +
      rowsBD.map((o) => { const sv = sevOf(o.x); const w = o.x.w; return '<div class="bd-row sev-' + sv + '"><span class="bd-lab">' + esc(LL(o.x)) + (o.d ? " <em>L2</em>" : "") + '</span><span class="bd-bar"><i style="width:' + Math.min(100, Math.abs(w) / 14 * 100) + '%"></i></span><b>' + (w < 0 ? "−" + -w : "+" + w) + "</b></div>"; }).join("") +
      '<div class="bd-row final"><span class="bd-lab">' + esc(t("resultTitle")) + (deep ? " (L1 + L2)" : " (L1)") + '</span><span class="bd-bar"></span><b>= ' + score + "</b></div>" +
      '<p class="bd-note">' + esc(t("breakdownNote")) + "</p>";
    let rt = $("result-time");
    if (!rt) { rt = document.createElement("p"); rt.id = "result-time"; rt.className = "result-time"; $("result-scn").after(rt); }
    rt.textContent = state.elapsedMs ? "⏱ " + t("elapsed") + " " + (state.elapsedMs / 1000).toFixed(1) + t("seconds") : "";
    $("result-conclusion").textContent = LL(r.conclusion);
    $("result-next").innerHTML = r.actions.map((x) => "<li>" + esc(LL(x)) + "</li>").join("");
    const badge = $("zkp-badge");
    const on = !!state.done.l3;
    badge.classList.toggle("active", on);
    $("zkp-badge-label").textContent = on ? t("zkpBadge") : t("zkpBadgeOff");
    $("zkp-badge-hint").textContent = on ? t("zkpBadgeHint") : t("zkpBadgeOffHint");
    badge.setAttribute("aria-haspopup", on ? "dialog" : "false");
    if (on) { badge.removeAttribute("role"); badge.removeAttribute("aria-checked"); badge.title = t("zkpBadgeHint"); }
    else { badge.setAttribute("role", "switch"); badge.setAttribute("aria-checked", "false"); badge.removeAttribute("title"); }
    $("zkp-id").textContent = s.proof_id;
    const up = $("upgrade-row");
    up.innerHTML = "";
    if (!state.done.l2) up.insertAdjacentHTML("beforeend", '<button type="button" class="btn btn-upgrade" data-up="l2">' + icon("layers") + esc(t("upgradeL2")) + "</button>");
    if (!state.done.l3) up.insertAdjacentHTML("beforeend", '<button type="button" class="btn btn-upgrade gold" data-up="l3">' + esc(t("addL3")) + "</button>");
    up.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => upgrade(b.dataset.up)));
    up.querySelectorAll("svg").forEach((s2) => { s2.style.width = "20px"; s2.style.height = "20px"; });
  }
  function upgrade(to) { startRun(to, state.done.l2 ? "l3" : "l2"); }

  /* error / empty states (copy bot ui_states) */
  function showError(key) {
    state.errKey = key; $("err-text").textContent = t(key); $("err-banner").hidden = false;
  }
  function hideError() { $("err-banner").hidden = true; state.errKey = null; }
  $("err-retry").addEventListener("click", () => { hideError(); startRun(state.target === "l3" ? "l2" : state.target, null); });
  $("err-back").addEventListener("click", () => { hideError(); openPick(); });

  /* events */
  $("cta-start").addEventListener("click", openPick);
  $("cta-try").addEventListener("click", quickTry);
  bindSync($("chat")); bindSync($("log-rows"));
  $("nav-sandbox").addEventListener("click", openPick);
  $("btn-pick-back").addEventListener("click", () => showScreen("landing"));
  document.querySelectorAll("#tier-seg button").forEach((b) => b.addEventListener("click", () => { state.tier = b.dataset.tier; renderChoices(); renderTierHint(); }));
  $("tier-seg").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const btns = Array.from(document.querySelectorAll("#tier-seg button"));
    let i = btns.findIndex((b) => b.dataset.tier === state.tier) + (e.key === "ArrowRight" ? 1 : -1);
    i = (i + btns.length) % btns.length; state.tier = btns[i].dataset.tier; renderChoices(); renderTierHint(); btns[i].focus();
  });
  $("btn-start").addEventListener("click", () => startRun(state.tier, null));
  $("btn-skip").addEventListener("click", () => {
    clearTimers(); stopClock();
    ORDER.slice(0, ORDER.indexOf(state.target) + 1).forEach((k) => (state.done[k] = true));
    showScreen("result"); fillResult(true);
  });
  $("btn-replay").addEventListener("click", () => startRun(state.target, null));
  $("btn-other").addEventListener("click", () => openPick());
  $("btn-home").addEventListener("click", () => { clearTimers(); stopClock(); showScreen("landing"); });
  $("zkp-badge").addEventListener("click", () => {
    if (state.done.l3) { $("zkp-dialog").showModal(); $("zkp-close").focus(); }
    else upgrade("l3");
  });
  $("btn-zh").addEventListener("click", () => { state.lang = "zh"; applyCopy(); });
  $("btn-en").addEventListener("click", () => { state.lang = "en"; applyCopy(); });

  document.body.dataset.screen = "landing";
  applyCopy();
  if (typeof HTMLDialogElement === "undefined" || !("showModal" in HTMLDialogElement.prototype)) showError("errBrowser");
  window.__cc = { state, startRun, openPick, fillResult, showScreen, quickTry, showError };
})();
