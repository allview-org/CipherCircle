(function () {
  "use strict";

  const DATA_URL = "data/evaluation-kit-scripts.v0.2.json";
  const DEMO_SECONDS = 30;
  const LOCK_MS = 2000;
  const MATCH_MS = 3000;
  const SCENARIO_EMOJI = {
    romance_pig_butchering: "💘",
    investment_group_scam: "📈",
    real_human_control: "🙂",
  };

  const params = new URLSearchParams(location.search);
  const FAST = params.get("fast") === "1";
  const timeScale = FAST ? 0.2 : 1;

  const state = {
    lang: "zh",
    screen: "landing",
    kit: null,
    scenarioId: null,
    timers: [],
    raf: 0,
    startedAt: 0,
    durationMs: DEMO_SECONDS * 1000,
    running: false,
    phase: "idle",
  };

  const $ = (id) => document.getElementById(id);

  function t(key) {
    const pack = window.CC_COPY[state.lang] || window.CC_COPY.zh;
    return pack[key] != null ? pack[key] : window.CC_COPY.zh[key] || key;
  }

  function uxStep(n) {
    const steps = (state.kit && state.kit.ux_steps) || [];
    return steps.find((s) => s.step === n) || null;
  }

  function stepText(step, field) {
    if (!step) return "";
    const overrides = (window.CC_COPY.stepOverrides || {})[step.step] || {};
    const langKey = state.lang === "en" ? field.replace(/_zh$/, "_en") : field;
    return overrides[langKey] || overrides[field] || step[langKey] || step[field] || "";
  }

  function glyphFor(seq) {
    const pack = window.CC_PREBAKED && window.CC_PREBAKED.messages;
    const row = pack && pack[state.scenarioId] && pack[state.scenarioId][String(seq)];
    return row || { b64: "••••••••", hex: "00000000", preview: "00000000" };
  }

  function applyCopy() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
    document.title = t("metaTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (value != null) el.textContent = value;
    });
    $("btn-zh").setAttribute("aria-pressed", state.lang === "zh" ? "true" : "false");
    $("btn-en").setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    if (state.kit) {
      renderScenarioPick();
      refreshStepCopy(currentStepNumber());
      if (state.screen === "demo") updateCountdownDisplay(remainingMs());
      if (state.screen === "result" && state.scenarioId) fillResult(getScenario(state.scenarioId), false);
    }
  }

  function currentStepNumber() {
    if (state.phase === "play") return 1;
    if (state.phase === "lock") return 2;
    if (state.phase === "match") return 3;
    if (state.phase === "result" || state.screen === "result") return 4;
    return 1;
  }

  function setPhase(phase) {
    state.phase = phase;
    const demo = $("screen-demo");
    if (demo) demo.setAttribute("data-phase", phase);
    const lockBadge = $("lock-sim-badge");
    if (lockBadge) {
      const on = phase === "lock" || phase === "match";
      lockBadge.hidden = !on;
    }
  }

  function showScreen(name) {
    state.screen = name;
    document.querySelectorAll(".screen").forEach((el) => {
      const on = el.dataset.screen === name;
      el.classList.toggle("active", on);
      if (on) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    });
    window.scrollTo(0, 0);
  }

  function clearTimers() {
    state.timers.forEach((id) => clearTimeout(id));
    state.timers = [];
    if (state.raf) cancelAnimationFrame(state.raf);
    state.raf = 0;
    state.running = false;
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms * timeScale);
    state.timers.push(id);
    return id;
  }

  function remainingMs() {
    return Math.max(0, state.durationMs - (performance.now() - state.startedAt));
  }

  function updateCountdownDisplay(ms) {
    const sec = Math.ceil(ms / 1000);
    const pct = 1 - ms / state.durationMs;
    $("demo-ring").style.setProperty("--p", String(Math.min(100, Math.max(0, pct * 100))));
    $("demo-ring-num").textContent = String(sec);
    $("demo-countdown").textContent = t("demoSecondsLeft").replace("{n}", String(sec));
  }

  function tick() {
    if (!state.running) return;
    const ms = remainingMs();
    updateCountdownDisplay(ms);
    if (ms <= 0) {
      state.running = false;
      return;
    }
    state.raf = requestAnimationFrame(tick);
  }

  function getScenario(id) {
    return ((state.kit && state.kit.scenarios) || []).find((s) => s.id === id);
  }

  function scenarioTitle(sc) {
    return state.lang === "en" ? sc.title_en : sc.title_zh;
  }

  function msgText(msg) {
    return state.lang === "en" ? msg.text_en : msg.text_zh;
  }

  function speakerLabel(msg) {
    if (msg.speaker === "me") return t("youLabel");
    return msg.speaker_label_zh || t("peerLabel");
  }

  function renderScenarioPick() {
    if (!state.kit) return;
    const s1 = uxStep(1);
    if (s1) {
      $("pick-title").textContent = state.lang === "en" ? "Choose a scenario" : s1.title_zh;
      $("pick-micro").textContent = stepText(s1, "microcopy_zh");
      $("pick-sub").textContent = stepText(s1, "subcopy_zh");
    }
    const grid = $("choice-grid");
    grid.innerHTML = "";
    state.kit.scenarios.forEach((sc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.scenario = sc.id;
      const emoji = document.createElement("span");
      emoji.className = "emoji";
      emoji.textContent = SCENARIO_EMOJI[sc.id] || "💬";
      const h3 = document.createElement("h3");
      h3.textContent = scenarioTitle(sc);
      const tag = document.createElement("span");
      tag.className = "meta";
      tag.textContent = sc.tag || t("demoDataBadge");
      btn.appendChild(emoji);
      btn.appendChild(h3);
      btn.appendChild(tag);
      btn.addEventListener("click", () => startDemo(sc.id));
      grid.appendChild(btn);
    });
  }

  function resetDemoLogs() {
    $("chat-left").innerHTML = "";
    $("chat-right").innerHTML = "";
    $("log-left").innerHTML = '<div class="log-title"></div>';
    $("log-right").innerHTML = '<div class="log-title"></div>';
    $("log-left").querySelector(".log-title").textContent = t("leftServerLog");
    $("log-right").querySelector(".log-title").textContent = t("rightServerLog");
    $("vec-a").innerHTML = "";
    $("vec-b").innerHTML = "";
    $("matching-score").hidden = true;
    $("matching-score").textContent = "";
    $("btn-result").hidden = true;
    $("matching-panel").hidden = true;
    $("matching-panel").classList.remove("is-live");
    $("btn-skip").hidden = false;
    setMatchingStatus("matchingStatusIdle");
  }

  function setStep(n) {
    document.querySelectorAll("#step-bar li").forEach((li) => {
      li.classList.toggle("is-on", Number(li.dataset.step) === n);
    });
    document.querySelectorAll("[data-step-label]").forEach((span) => {
      const step = uxStep(Number(span.getAttribute("data-step-label")));
      if (step) span.textContent = step.title_zh;
    });
    refreshStepCopy(n);
  }

  function refreshStepCopy(n) {
    const step = uxStep(n);
    if (!step) return;
    $("step-micro").textContent = stepText(step, "microcopy_zh");
    $("step-sub").textContent = stepText(step, "subcopy_zh");
  }

  function setMatchingStatus(key) {
    const el = $("matching-status");
    el.dataset.key = key;
    el.textContent = t(key);
  }

  async function startDemo(scenarioId) {
    clearTimers();
    const scenario = getScenario(scenarioId);
    if (!scenario) return;
    state.scenarioId = scenarioId;
    setPhase("play");
    resetDemoLogs();
    showScreen("demo");
    setStep(1);
    state.startedAt = performance.now();
    state.durationMs = DEMO_SECONDS * 1000 * timeScale;
    state.running = true;
    updateCountdownDisplay(state.durationMs);
    state.raf = requestAnimationFrame(tick);

    let acc = 0;
    scenario.messages.forEach((msg) => {
      acc += msg.delay_ms || 1300;
      later(() => playMessage(msg), acc);
    });
    later(() => runLock(scenario), acc + 200);
  }

  function messageAlreadyShown(msg) {
    return !!$("chat-right").querySelector('.bubble[data-seq="' + msg.seq + '"]');
  }

  function playMessage(msg) {
    if (state.screen !== "demo") return;
    if (state.phase !== "play" && state.phase !== "lock") return;
    if (messageAlreadyShown(msg)) return;
    const text = msgText(msg);
    const from = msg.speaker === "me" ? "you" : "peer";
    appendBubble($("chat-left"), from, text, msg, false);
    appendBubble($("chat-right"), from, text, msg, true);
    appendLog($("log-left"), "plain", text);
  }

  function appendBubble(chatEl, from, text, msg, track) {
    const div = document.createElement("div");
    div.className = "bubble " + (from === "you" ? "you" : "peer");
    if (track && msg) div.dataset.seq = String(msg.seq);
    const who = document.createElement("span");
    who.className = "who";
    who.textContent = speakerLabel(msg);
    div.appendChild(who);
    const body = document.createElement("span");
    body.className = "bubble-text";
    body.textContent = text;
    div.appendChild(body);
    chatEl.appendChild(div);
    chatEl.scrollTop = chatEl.scrollHeight;
    return div;
  }

  function appendLog(logEl, kind, text) {
    const line = document.createElement("div");
    line.className = "log-line " + kind + " is-new";
    const time = document.createElement("time");
    const d = new Date();
    time.textContent =
      String(d.getHours()).padStart(2, "0") +
      ":" +
      String(d.getMinutes()).padStart(2, "0") +
      ":" +
      String(d.getSeconds()).padStart(2, "0");
    const body = document.createElement("span");
    body.textContent = text;
    line.appendChild(time);
    line.appendChild(body);
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
    later(() => line.classList.remove("is-new"), 1200);
  }

  function ensureAllMessages(scenario) {
    scenario.messages.forEach((msg) => playMessage(msg));
  }

  function runLock(scenario) {
    if (state.screen !== "demo") return;
    setPhase("lock");
    $("btn-skip").hidden = true;
    setStep(2);
    ensureAllMessages(scenario);
    $("chat-left").scrollTop = 0;
    $("chat-right").scrollTop = 0;
    const bubbles = Array.from($("chat-right").querySelectorAll(".bubble[data-seq]"));
    const slot = bubbles.length ? LOCK_MS / bubbles.length : LOCK_MS;
    bubbles.forEach((bubble, i) => {
      later(() => {
        const seq = bubble.dataset.seq;
        const glyph = glyphFor(seq);
        const body = bubble.querySelector(".bubble-text");
        if (body) body.textContent = "🔒 " + glyph.b64 + "…";
        bubble.classList.add("locked-bubble");
        appendLog($("log-right"), "cipher", t("glyphLabel") + "  " + glyph.b64.slice(0, 44) + "…");
      }, slot * i);
    });
    later(() => runMatching(scenario), LOCK_MS + 80);
  }

  function fillVector(el, previews) {
    el.innerHTML = "";
    previews.forEach((hex) => {
      const cell = document.createElement("div");
      cell.className = "cell locked";
      cell.textContent = hex;
      el.appendChild(cell);
    });
  }

  function runMatching(scenario) {
    if (state.screen !== "demo") return;
    setPhase("match");
    setStep(3);
    $("matching-panel").hidden = false;
    $("matching-panel").classList.add("is-live");
    setMatchingStatus("matchingStatusRun");

    const baked = window.CC_PREBAKED && window.CC_PREBAKED.vectors;
    const previewsA = (baked && baked.a) || ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"];
    const previewsB =
      (baked && baked.b && baked.b[scenario.id]) || ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"];
    fillVector($("vec-a"), previewsA);
    fillVector($("vec-b"), previewsB);

    const score = scenario.result_card.score;
    const cellMs = MATCH_MS / 9;
    for (let i = 0; i < 8; i += 1) {
      later(() => {
        if (state.screen !== "demo") return;
        const a = $("vec-a").children[i];
        const b = $("vec-b").children[i];
        if (!a || !b) return;
        a.classList.add("compare");
        b.classList.add("compare");
        const cls = score >= 70 ? "match-hi" : "match-lo";
        a.classList.add(cls);
        b.classList.add(cls);
      }, cellMs * (i + 1));
    }

    later(() => {
      if (state.screen !== "demo") return;
      setMatchingStatus("matchingStatusDone");
      $("btn-result").hidden = false;
    }, MATCH_MS);

    later(() => {
      if (state.screen === "demo") goResult();
    }, MATCH_MS + 400);
  }

  function goResult() {
    clearTimers();
    const scenario = getScenario(state.scenarioId);
    if (!scenario) return;
    setPhase("result");
    showScreen("result");
    fillResult(scenario, true);
  }

  function fillResult(scenario, animate) {
    const card = scenario.result_card;
    const score = card.score;
    const gauge = $("score-gauge");
    const color = score >= 70 ? "#7fd6cb" : score >= 45 ? "#f4a261" : "#e07a5f";
    gauge.style.setProperty("--gauge", color);
    if (animate) {
      gauge.style.setProperty("--p", "0");
      $("score-num").textContent = "0";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gauge.style.setProperty("--p", String(score));
          $("score-num").textContent = String(score);
        });
      });
    } else {
      gauge.style.setProperty("--p", String(score));
      $("score-num").textContent = String(score);
    }

    $("demo-value-badge").textContent = card.score_label || t("demoValueBadge");
    const badge = $("result-badge");
    const badgeText = (card.badge_icon || "") + " " + (state.lang === "en" ? card.badge_en : card.badge_zh);
    badge.textContent = badgeText.trim();
    badge.style.color = score >= 70 ? "#7fd6cb" : "#f0b4a4";

    const list = $("signal-list");
    list.innerHTML = "";
    (card.signals || []).forEach((sig) => {
      const li = document.createElement("li");
      li.textContent = state.lang === "en" ? sig.en : sig.zh;
      list.appendChild(li);
    });

    $("result-conclusion").textContent = state.lang === "en" ? card.conclusion_en : card.conclusion_zh;
    $("result-next").textContent = card.next_step
      ? state.lang === "en"
        ? card.next_step.en
        : card.next_step.zh
      : "";
    $("result-privacy").textContent = card.privacy_note
      ? state.lang === "en"
        ? card.privacy_note.en
        : card.privacy_note.zh
      : "";
    const extra = card.note ? (state.lang === "en" ? card.note.en : card.note.zh) : "";
    $("result-note-extra").textContent = extra;
    const footer = state.kit && state.kit.meta && state.kit.meta.card_footer;
    $("card-footer").textContent = footer ? (state.lang === "en" ? footer.en : footer.zh) : "";
  }

  function otherScenario() {
    const ids = ((state.kit && state.kit.scenarios) || []).map((s) => s.id);
    const i = ids.indexOf(state.scenarioId);
    return ids[(i + 1) % ids.length];
  }

  function skipToAnalysis() {
    const scenario = getScenario(state.scenarioId);
    if (!scenario || state.phase !== "play") return;
    const startedAt = state.startedAt;
    const durationMs = state.durationMs;
    clearTimers();
    state.startedAt = startedAt;
    state.durationMs = durationMs;
    state.running = true;
    state.raf = requestAnimationFrame(tick);
    runLock(scenario);
  }

  $("cta-trial").addEventListener("click", () => {
    clearTimers();
    showScreen("scenario");
    renderScenarioPick();
  });
  $("btn-back-landing").addEventListener("click", () => {
    clearTimers();
    showScreen("landing");
  });
  $("btn-skip").addEventListener("click", () => skipToAnalysis());
  $("btn-result").addEventListener("click", goResult);
  $("btn-replay").addEventListener("click", () => startDemo(state.scenarioId));
  $("btn-other").addEventListener("click", () => startDemo(otherScenario()));
  $("btn-home").addEventListener("click", () => {
    clearTimers();
    state.scenarioId = null;
    setPhase("idle");
    showScreen("landing");
  });
  $("btn-zh").addEventListener("click", () => {
    state.lang = "zh";
    applyCopy();
  });
  $("btn-en").addEventListener("click", () => {
    state.lang = "en";
    applyCopy();
  });

  applyCopy();

  fetch(DATA_URL)
    .then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then((kit) => {
      state.kit = kit;
      renderScenarioPick();
    })
    .catch((err) => {
      const el = document.querySelector(".hero") || document.getElementById("main");
      const p = document.createElement("p");
      p.className = "fine-print";
      p.textContent = t("loadError") + " " + (err && err.message ? err.message : "");
      el.appendChild(p);
    });
})();
