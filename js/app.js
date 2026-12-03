(function () {
  "use strict";
  const DATA = window.CC_DATA;
  const COPY = window.CC_COPY;
  const params = new URLSearchParams(location.search);
  const SCALE = params.get("fast") === "1" ? 0.15 : 1;
  const T = { msg: 850, lockEach: 170, lockTail: 700, l1: 2800, l2Rail: 1700, l3: 3000, stamp: 700, toResult: 900 };
  const ORDER = ["l1", "l2", "l3"];
  const STEPS = [
    { key: "scenario", label: "stepScenario" },
    { key: "lock", label: "stepLock" },
    { key: "l1", label: "stepL1" },
    { key: "l2", label: "stepL2" },
    { key: "l3", label: "stepL3", gold: true },
    { key: "result", label: "stepResult" },
  ];
  const state = { lang: "zh", screen: "landing", scenarioId: "cs_refund", tier: "l1", done: {}, target: "l1", timers: [], phase: "idle", runToken: 0 };
  const $ = (id) => document.getElementById(id);
  const t = (k) => { const p = COPY[state.lang] || COPY.zh; return p[k] != null ? p[k] : COPY.zh[k] != null ? COPY.zh[k] : k; };
  const L = (obj, base) => obj[base + "_" + state.lang] != null ? obj[base + "_" + state.lang] : obj[base + "_zh"];
  const LL = (o) => (o && (o[state.lang] || o.zh)) || "";
  const scn = (id) => DATA.scenarios.find((s) => s.id === (id || state.scenarioId));
  const icon = (name, cls) => '<svg aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + '><use href="#i-' + name + '"/></svg>';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function later(fn, ms) { const tok = state.runToken; const id = setTimeout(() => { if (tok === state.runToken) fn(); }, ms * SCALE); state.timers.push(id); return id; }
  function clearTimers() { state.timers.forEach(clearTimeout); state.timers = []; state.runToken++; }

  function applyCopy() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant-TW";
    document.title = t("metaTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))));
    $("btn-zh").setAttribute("aria-pressed", String(state.lang === "zh"));
    $("btn-en").setAttribute("aria-pressed", String(state.lang === "en"));
    renderTeasers(); renderChoices(); renderTierHint();
    if (state.screen === "run") { renderRunHead(); renderSteps(); setPhaseText(state.phase); rerenderChat(); }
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
  function renderChoices() {
    const mk = (group, el) => {
      el.innerHTML = DATA.scenarios.filter((s) => s.group === group).map((s) =>
        '<button type="button" role="radio" class="choice" data-id="' + s.id + '" aria-checked="' + (s.id === state.scenarioId) + '"><span class="ic">' + icon(s.icon) + "</span><strong>" + esc(L(s, "title")) + '</strong><span class="sub">' + esc(L(s, "sub")) + "</span></button>").join("");
      el.querySelectorAll(".choice").forEach((b) => b.addEventListener("click", () => { state.scenarioId = b.dataset.id; renderChoices(); }));
    };
    mk("enterprise", $("choice-enterprise"));
    mk("consumer", $("choice-consumer"));
    document.querySelectorAll("#tier-seg button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.tier === state.tier)));
  }
  function renderTierHint() {
    const map = { l1: "tierHintL1", l2: "tierHintL2", l3: "tierHintL3", auto: "tierHintAuto" };
    $("tier-hint").textContent = t(map[state.tier]);
  }
  function openPick() { clearTimers(); showScreen("pick"); renderChoices(); renderTierHint(); }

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
      else if (i < idx || (state.phase === "done" && i <= idx)) cls.push("is-done");
      else if (i === idx) cls.push("is-on");
      if (s.gold) cls.push("gold");
      return '<li data-n="' + (i + 1) + '" class="' + cls.join(" ") + '"' + (i === idx ? ' aria-current="step"' : "") + (!en[s.key] ? ' title="' + esc(t("stepOff")) + '" aria-disabled="true"' : "") + ">" + esc(t(s.label)) + "</li>";
    }).join("");
  }
  const PHASE_TEXT = { play: ["phasePlay", "phasePlaySub"], lock: ["phaseLock", "phaseLockSub"], l1: ["phaseL1", "phaseL1Sub"], l2: ["phaseL2", "phaseL2Sub"], l3: ["phaseL3", "phaseL3Sub"], done: ["phaseDone", ""] };
  function setPhaseText(p) {
    const pt = PHASE_TEXT[p] || ["", ""];
    $("phase-title").textContent = pt[0] ? t(pt[0]) : "";
    $("phase-sub").textContent = pt[1] ? t(pt[1]) : "";
  }
  function setPhase(p) {
    state.phase = p;
    $("screen-run").dataset.phase = p;
    setPhaseText(p); renderSteps();
    ["l1", "l2", "l3"].forEach((k) => { $("stage-" + k).hidden = k !== p; });
    renderStageDone();
  }
  function renderStageDone() {
    const s = scn();
    const names = { l1: "L1", l2: "L2 FHE", l3: "L3 ZKP" };
    $("stage-done").innerHTML = ORDER.filter((k) => state.done[k]).map((k) =>
      '<span class="chip' + (k === "l3" ? " chip-gold" : "") + '">✓ ' + names[k] + "</span>").join("");
    const showInterim = state.done.l1 && !state.done.l2 && (state.phase === "l2" || state.phase === "l3");
    $("interim").hidden = !showInterim;
    if (showInterim) $("interim").innerHTML = esc(t("l1Interim")) + "<b>" + s.result.l1.score + "</b>" + esc(t("outOf"));
  }
  function bubbleHTML(m, locked) {
    return '<div class="msg ' + (m.speaker === "me" ? "me" : "other") + (locked ? " locked" : "") + '" data-seq="' + m.seq + '"><span class="who">' + esc(L(m, "label")) + '</span><span class="txt">' + esc(L(m, "text")) + '</span><span class="gly">' + icon("lock") + esc(m.glyph) + "</span></div>";
  }
  function rerenderChat() {
    const s = scn();
    $("chat").querySelectorAll(".msg").forEach((el) => {
      const m = s.messages.find((x) => x.seq === +el.dataset.seq);
      el.querySelector(".who").textContent = L(m, "label");
      el.querySelector(".txt").textContent = L(m, "text");
    });
  }
  function logRow(text) {
    const rows = $("log-rows");
    const d = new Date();
    const ts = [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
    const div = document.createElement("div");
    div.innerHTML = "<time>" + ts + "</time>" + esc(text);
    rows.appendChild(div);
    while (rows.children.length > 7) rows.removeChild(rows.firstChild);
  }
  function resetAnalyzer() {
    const s = scn();
    $("log-rows").innerHTML = "";
    $("vec-a").innerHTML = s.vec.slice(0, 8).map((v) => "<span>" + v + "</span>").join("");
    $("vec-b").innerHTML = s.vec.slice(8).map((v) => "<span>" + v + "</span>").join("");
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

  function startRun(target, fromStage) {
    clearTimers();
    state.target = target === "auto" ? "l3" : target;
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
      s.log.slice(0, 6).forEach((g) => logRow(g));
      runStage(fromStage);
    }
  }
  function runLock() {
    const s = scn();
    setPhase("lock");
    const els = Array.from($("chat").querySelectorAll(".msg"));
    els.forEach((el, i) => later(() => {
      el.classList.add("locking");
      later(() => { el.classList.add("locked"); el.classList.remove("locking"); logRow(s.log[i % s.log.length]); }, 260);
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
    const finish = () => { state.done[stage] = true; renderStageDone(); const n = nextAfter(stage); later(() => (n ? runStage(n) : finishRun()), 350); };
    if (stage === "l1") {
      const a = $("vec-a").children, b = $("vec-b").children;
      for (let i = 0; i < 8; i++) later(() => { a[i].classList.add("on"); b[i].classList.add("on"); if (i % 3 === 1 && s.result.l1.level === "high") { a[i].classList.add("hit"); } if (i % 2 === 0) logRow(s.log[(i + 6) % s.log.length]); }, i * (T.l1 / 9));
      later(finish, T.l1);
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
      later(finish, rails.length * T.l2Rail + 100);
    } else if (stage === "l3") {
      for (let c = 0; c < 5; c++) later(() => { $("circuit").querySelectorAll('[data-c="' + c + '"]').forEach((el) => el.classList.add("on")); }, c * (T.l3 / 5));
      later(() => $("proof-stamp").classList.add("show"), T.l3);
      later(finish, T.l3 + T.stamp);
    }
  }
  function finishRun() {
    setPhase("done");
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
    if (animate) {
      fill.style.transition = "none"; fill.style.strokeDashoffset = C;
      requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.transition = ""; fill.style.strokeDashoffset = C * (1 - score / 100); }));
      const num = $("score-num"); const t0 = performance.now(); const dur = 1100 * SCALE;
      const step = (now) => { const p = Math.min(1, (now - t0) / dur); num.textContent = Math.round(score * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    } else { fill.style.strokeDashoffset = C * (1 - score / 100); $("score-num").textContent = score; }
    const lv = $("result-level");
    lv.className = "level " + level;
    lv.textContent = t(level === "high" ? "levelHigh" : level === "mid" ? "levelMid" : "levelLow");
    const tiers = [["l1", "L1"], ["l2", "L2 FHE"], ["l3", "L3 ZKP"]];
    $("tier-chips").innerHTML = tiers.map(([k, n]) => '<li class="' + (state.done[k] ? "done" : "") + (k === "l3" ? " gold" : "") + '">' + (state.done[k] ? "✓ " : "") + n + "</li>").join("");
    const chipCls = level === "low" ? "low" : "high";
    const labels = r.l1.labels.map((x) => ({ x, d: false })).concat(deep ? r.l2.labels.map((x) => ({ x, d: true })) : []);
    $("risk-chips").innerHTML = labels.map((o) => '<li class="' + chipCls + '">' + esc(LL(o.x)) + (o.d ? " <em>L2</em>" : "") + "</li>").join("");
    const sigs = r.l1.signals.map((x) => ({ x, d: false })).concat(deep ? r.l2.signals.map((x) => ({ x, d: true })) : []);
    $("signal-list").innerHTML = sigs.map((o, i) => {
      const ref = o.x.ref && o.x.ref.length ? "<small>" + esc(t("refPrefix")) + o.x.ref.join(state.lang === "en" ? ", " : "、") + esc(t("refSuffix")) + "</small>" : "";
      return '<li style="animation-delay:' + (animate ? i * 0.12 : 0) + 's">' + (o.d ? "<em>L2</em> " : "") + "<span>" + esc(LL(o.x)) + "</span>" + ref + "</li>";
    }).join("");
    $("result-conclusion").textContent = LL(r.conclusion);
    $("result-next").textContent = LL(r.next);
    const badge = $("zkp-badge");
    const on = !!state.done.l3;
    badge.classList.toggle("active", on);
    $("zkp-badge-label").textContent = on ? t("zkpBadge") : t("zkpBadgeOff");
    $("zkp-badge-hint").textContent = on ? t("zkpBadgeHint") : t("tierOptL3");
    badge.setAttribute("aria-haspopup", on ? "dialog" : "false");
    $("zkp-id").textContent = s.proof_id;
    const up = $("upgrade-row");
    up.innerHTML = "";
    if (!state.done.l2) up.insertAdjacentHTML("beforeend", '<button type="button" class="btn btn-upgrade" data-up="l2">' + icon("layers") + esc(t("upgradeL2")) + "</button>");
    if (!state.done.l3) up.insertAdjacentHTML("beforeend", '<button type="button" class="btn btn-upgrade gold" data-up="l3">' + esc(t("addL3")) + "</button>");
    up.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => upgrade(b.dataset.up)));
    up.querySelectorAll("svg").forEach((s2) => { s2.style.width = "20px"; s2.style.height = "20px"; });
  }
  function upgrade(to) { startRun(to, state.done.l2 ? "l3" : "l2"); }

  /* events */
  $("cta-start").addEventListener("click", openPick);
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
    clearTimers();
    ORDER.slice(0, ORDER.indexOf(state.target) + 1).forEach((k) => (state.done[k] = true));
    showScreen("result"); fillResult(true);
  });
  $("btn-replay").addEventListener("click", () => startRun(state.target, null));
  $("btn-other").addEventListener("click", () => openPick());
  $("btn-home").addEventListener("click", () => { clearTimers(); showScreen("landing"); });
  $("zkp-badge").addEventListener("click", () => {
    if (state.done.l3) { $("zkp-dialog").showModal(); $("zkp-close").focus(); }
    else upgrade("l3");
  });
  $("btn-zh").addEventListener("click", () => { state.lang = "zh"; applyCopy(); });
  $("btn-en").addEventListener("click", () => { state.lang = "en"; applyCopy(); });

  document.body.dataset.screen = "landing";
  applyCopy();
  window.__cc = { state, startRun, openPick, fillResult, showScreen };
})();
