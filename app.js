(() => {
  "use strict";

  const STORAGE_KEY = "ktct_sp1033_progress_v1";
  const THEME_KEY = "ktct_sp1033_theme";
  const SELECTION_KEY = "ktct_sp1033_selected_sets";

  const SETS = Array.isArray(window.KTCT_SETS) ? window.KTCT_SETS : [];
  const ALL_ITEMS = [];
  const ITEM_BY_ID = new Map();

  for (const ds of SETS) {
    for (const q of ds.questions || []) {
      const normalized = {
        ...q,
        setId: ds.id,
        setTitle: ds.shortTitle || ds.title,
        type: ds.type || "mcq",
      };
      ALL_ITEMS.push(normalized);
      ITEM_BY_ID.set(normalized.id, normalized);
    }
  }

  let progress = loadProgress();
  let selectedSetIds = loadSelection();
  let currentView = "home";
  let session = null;

  const $ = (id) => document.getElementById(id);

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues
    }
  }

  function loadSelection() {
    try {
      const raw = localStorage.getItem(SELECTION_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) {
          const valid = arr.filter((id) => SETS.some((s) => s.id === id));
          if (valid.length > 0) return new Set(valid);
        }
      }
    } catch {
      // Fallback below
    }
    return new Set(SETS.length > 0 ? [SETS[0].id] : []);
  }

  function saveSelection() {
    try {
      localStorage.setItem(SELECTION_KEY, JSON.stringify([...selectedSetIds]));
    } catch {
      // Ignore
    }
  }

  function getRecord(id) {
    return progress[id] || { mastered: false, wrong: 0, starred: false };
  }

  function setRecord(id, patch) {
    const prev = getRecord(id);
    const next = { ...prev, ...patch };
    if (!next.mastered && !next.wrong && !next.starred) {
      delete progress[id];
    } else {
      progress[id] = next;
    }
    saveProgress();
    return next;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fallbackMathToHtml(tex) {
    let s = tex
      .replace(/\\text\{([^{}]*)\}/g, "$1")
      .replace(/\\mathbf\{([^{}]*)\}/g, "<strong>$1</strong>")
      .replace(/\\bar\{([^{}]*)\}/g, "$1̄")
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)")
      .replace(/\\times/g, "×")
      .replace(/\\cdot/g, "·")
      .replace(/\\rightarrow/g, "→")
      .replace(/\\Rightarrow/g, "⇒")
      .replace(/\\approx/g, "≈")
      .replace(/\\le/g, "≤")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\dots/g, "...")
      .replace(/\\%/g, "%")
      .replace(/\{,\}/g, ",");
    return `<span class="math-fallback">${s}</span>`;
  }

  function renderMathSpan(tex) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          throwOnError: false,
          strict: false,
        });
      } catch {
        return fallbackMathToHtml(escapeHtml(tex));
      }
    }
    return fallbackMathToHtml(escapeHtml(tex));
  }

  function renderRichText(raw) {
    if (!raw) return "";
    const paragraphs = String(raw).split("\n");
    return paragraphs
      .map((line) => {
        const parts = line.split(/(\$[^$]+\$)/g);
        const html = parts
          .map((part) => {
            if (part.startsWith("$") && part.endsWith("$") && part.length >= 2) {
              return renderMathSpan(part.slice(1, -1));
            }
            let safe = escapeHtml(part);
            safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
            safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
            safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
            return safe;
          })
          .join("");
        return `<p>${html}</p>`;
      })
      .join("");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* Theme */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(THEME_KEY, mode);
    $("iconSun").classList.toggle("hidden", mode === "dark");
    $("iconMoon").classList.toggle("hidden", mode !== "dark");
  }

  /* Navigation */
  function showView(name) {
    currentView = name;
    $("viewHome").classList.toggle("hidden", name !== "home");
    $("viewLearn").classList.toggle("hidden", name !== "learn");
    $("viewBank").classList.toggle("hidden", name !== "bank");
    $("tabHome").classList.toggle("active", name === "home" || name === "learn");
    $("tabBank").classList.toggle("active", name === "bank");

    if (name === "home") {
      renderHome();
    } else if (name === "bank") {
      renderBank();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* Home View */
  function getFilteredPool(setIds, scope) {
    const items = ALL_ITEMS.filter((it) => setIds.has(it.setId));
    if (scope === "unmastered") {
      return items.filter((it) => !getRecord(it.id).mastered);
    }
    if (scope === "wrong") {
      return items.filter((it) => getRecord(it.id).wrong > 0);
    }
    if (scope === "starred") {
      return items.filter((it) => getRecord(it.id).starred);
    }
    return items;
  }

  function updateStartButton() {
    const scope = $("optScope").value;
    const pool = getFilteredPool(selectedSetIds, scope);
    const batch = parseInt($("optBatch").value, 10) || 0;
    const count = batch > 0 ? Math.min(batch, pool.length) : pool.length;
    const btn = $("btnStartLearn");

    if (selectedSetIds.size === 0) {
      btn.disabled = true;
      btn.textContent = "Chọn ít nhất 1 bộ câu hỏi";
    } else if (pool.length === 0) {
      btn.disabled = true;
      btn.textContent =
        scope === "unmastered"
          ? "Đã thuộc hết bộ đã chọn!"
          : "Không có câu nào khớp bộ lọc";
    } else {
      btn.disabled = false;
      btn.textContent = `Bắt đầu học (${count}/${pool.length} câu)`;
    }
  }

  function renderHome() {
    let masteredTotal = 0;
    let wrongTotal = 0;
    let starredTotal = 0;

    for (const it of ALL_ITEMS) {
      const rec = getRecord(it.id);
      if (rec.mastered) masteredTotal++;
      if (rec.wrong > 0) wrongTotal++;
      if (rec.starred) starredTotal++;
    }

    const total = ALL_ITEMS.length;
    $("statMastered").textContent = `${masteredTotal} / ${total}`;
    $("statMasteredBar").style.width = total ? `${(masteredTotal / total) * 100}%` : "0%";
    $("statWrong").textContent = String(wrongTotal);
    $("statStarred").textContent = String(starredTotal);
    $("quickWrongBtn").disabled = wrongTotal === 0;
    $("quickStarBtn").disabled = starredTotal === 0;

    const groups = new Map();
    for (const ds of SETS) {
      const g = ds.group || "Khác";
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(ds);
    }

    const wrap = $("datasetGroups");
    wrap.innerHTML = "";

    for (const [groupName, datasets] of groups.entries()) {
      const section = document.createElement("div");
      section.innerHTML = `<div class="group-label">${escapeHtml(groupName)}</div>`;
      const grid = document.createElement("div");
      grid.className = "dataset-grid";

      for (const ds of datasets) {
        const qs = ds.questions || [];
        const masteredCount = qs.filter((q) => getRecord(q.id).mastered).length;
        const pct = qs.length ? Math.round((masteredCount / qs.length) * 100) : 0;
        const isSelected = selectedSetIds.has(ds.id);

        const card = document.createElement("div");
        card.className = `set-card${isSelected ? " selected" : ""}`;
        card.innerHTML = `
          <div class="set-card-top">
            <input type="checkbox" class="set-check" ${isSelected ? "checked" : ""} aria-label="Chọn ${escapeHtml(ds.title)}">
            <div class="set-info">
              <div class="set-title">${escapeHtml(ds.title)}</div>
              <div class="set-meta">
                <span>${masteredCount}/${qs.length} đã thuộc (${pct}%)</span>
                ${
                  masteredCount > 0
                    ? `<button type="button" class="set-reset-btn" data-reset="${escapeHtml(ds.id)}">Học lại</button>`
                    : `<span>${ds.type === "essay" ? "Tự luận" : "Trắc nghiệm"}</span>`
                }
              </div>
              <div class="set-mini-bar">
                <div class="set-mini-bar-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </div>
        `;

        card.addEventListener("click", (e) => {
          const resetBtn = e.target.closest("[data-reset]");
          if (resetBtn) {
            e.stopPropagation();
            if (confirm(`Đặt lại tiến độ "Đã thuộc" cho ${ds.shortTitle || ds.title}?`)) {
              for (const q of qs) {
                setRecord(q.id, { mastered: false });
              }
              renderHome();
            }
            return;
          }
          if (selectedSetIds.has(ds.id)) {
            selectedSetIds.delete(ds.id);
          } else {
            selectedSetIds.add(ds.id);
          }
          saveSelection();
          card.classList.toggle("selected", selectedSetIds.has(ds.id));
          card.querySelector(".set-check").checked = selectedSetIds.has(ds.id);
          updateStartButton();
        });

        grid.appendChild(card);
      }

      section.appendChild(grid);
      wrap.appendChild(section);
    }

    updateStartButton();
  }

  /* Quizlet Learn Session */
  function startSession(customConfig) {
    const setIds = customConfig?.setIds || new Set(selectedSetIds);
    const scope = customConfig?.scope || $("optScope").value;
    const batch = customConfig?.batch ?? (parseInt($("optBatch").value, 10) || 0);
    const shuffleQ = customConfig?.shuffleQ ?? $("optShuffleQ").checked;
    const shuffleO = customConfig?.shuffleO ?? $("optShuffleO").checked;

    let pool = getFilteredPool(setIds, scope);
    if (pool.length === 0) return;

    if (shuffleQ) {
      pool = shuffle(pool);
    }

    const roundItems = batch > 0 ? pool.slice(0, batch) : pool;

    session = {
      config: { setIds, scope, batch, shuffleQ, shuffleO },
      queue: roundItems.map((item) => ({ item, retried: false })),
      current: null,
      answered: false,
      currentOptions: [],
      totalInRound: roundItems.length,
      masteredInRound: 0,
      firstTryRight: 0,
      streak: 0,
      missedMap: new Map(),
    };

    $("learnCardWrap").classList.remove("hidden");
    $("summaryCard").classList.add("hidden");
    showView("learn");
    nextCard();
  }

  function updateLearnHeader() {
    if (!session) return;
    const pct = session.totalInRound
      ? Math.round((session.masteredInRound / session.totalInRound) * 100)
      : 0;
    $("learnCountText").textContent = `${session.masteredInRound} / ${session.totalInRound} đã thuộc vòng này`;
    $("learnProgressBar").style.width = `${pct}%`;

    const streakEl = $("learnStreakText");
    if (session.streak >= 2) {
      streakEl.textContent = `🔥 ${session.streak} đúng liên tiếp`;
      streakEl.classList.remove("hidden");
    } else {
      streakEl.classList.add("hidden");
    }

    if (session.current) {
      const rec = getRecord(session.current.item.id);
      $("btnStarCurrent").classList.toggle("starred", !!rec.starred);
    }
  }

  function nextCard() {
    if (!session) return;
    if (session.queue.length === 0) {
      showSummary();
      return;
    }

    session.current = session.queue.shift();
    session.answered = false;

    const { item, retried } = session.current;
    updateLearnHeader();

    $("cardSource").textContent = item.setTitle;
    $("cardRetryBadge").classList.toggle("hidden", !retried);

    if (item.tag) {
      $("cardTag").innerHTML = renderRichText(item.tag).replace(/^<p>|<\/p>$/g, "");
      $("cardTag").classList.remove("hidden");
    } else {
      $("cardTag").classList.add("hidden");
    }

    $("questionText").innerHTML = renderRichText(item.question);
    $("feedbackBox").classList.add("hidden");
    $("feedbackBox").classList.remove("is-correct", "is-wrong");
    $("learnFooterDock").classList.add("hidden");

    if (item.type === "essay") {
      $("optionsList").classList.add("hidden");
      $("essayControls").classList.remove("hidden");
      $("btnRevealSolution").classList.remove("hidden");
      $("solutionBox").classList.add("hidden");
      $("solutionBox").innerHTML = "";
      $("essayGradeRow").classList.add("hidden");
    } else {
      $("essayControls").classList.add("hidden");
      $("optionsList").classList.remove("hidden");
      renderMcqOptions(item);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMcqOptions(item) {
    const indexed = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.answer,
    }));
    const ordered = session.config.shuffleO ? shuffle(indexed) : indexed;
    session.currentOptions = ordered;

    const letters = ["A", "B", "C", "D"];
    const list = $("optionsList");
    list.innerHTML = "";

    ordered.forEach((opt, displayIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.idx = String(displayIdx);
      btn.innerHTML = `
        <span class="opt-key">${letters[displayIdx] || displayIdx + 1}</span>
        <span class="opt-body">${renderRichText(opt.text)}</span>
      `;
      btn.addEventListener("click", () => handleMcqAnswer(displayIdx));
      list.appendChild(btn);
    });
  }

  function handleMcqAnswer(selectedIdx) {
    if (!session || session.answered || !session.current) return;
    session.answered = true;

    const { item, retried } = session.current;
    const chosen = session.currentOptions[selectedIdx];
    const isCorrect = Boolean(chosen && chosen.isCorrect);

    const buttons = $("optionsList").querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = session.currentOptions[idx];
      if (opt.isCorrect) {
        btn.classList.add("correct");
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    const fb = $("feedbackBox");
    fb.classList.remove("hidden", "is-correct", "is-wrong");

    if (isCorrect) {
      fb.classList.add("is-correct");
      $("feedbackTitle").textContent = retried
        ? "Chính xác! Bạn đã chinh phục lại câu này."
        : "Chính xác!";
      setRecord(item.id, { mastered: true });
      session.masteredInRound++;
      session.streak++;
      if (!retried) session.firstTryRight++;
    } else {
      fb.classList.add("is-wrong");
      $("feedbackTitle").textContent = "Chưa chính xác — câu này sẽ lặp lại để bạn nhớ kỹ.";
      const prev = getRecord(item.id);
      setRecord(item.id, { mastered: false, wrong: (prev.wrong || 0) + 1 });
      session.streak = 0;
      session.missedMap.set(item.id, item);
      requeueCurrent(item);
    }

    $("feedbackExplanation").innerHTML = item.explanation
      ? renderRichText(item.explanation)
      : "<p>Xem đáp án được đánh dấu màu xanh ở trên.</p>";

    updateLearnHeader();
    $("learnFooterDock").classList.remove("hidden");
  }

  function requeueCurrent(item) {
    const insertAt = Math.min(session.queue.length, 3);
    session.queue.splice(insertAt, 0, { item, retried: true });
  }

  function handleEssayReveal() {
    if (!session || !session.current) return;
    const { item } = session.current;
    $("btnRevealSolution").classList.add("hidden");
    $("solutionBox").innerHTML = renderRichText(item.solution || "");
    $("solutionBox").classList.remove("hidden");
    $("essayGradeRow").classList.remove("hidden");
  }

  function handleEssayGrade(known) {
    if (!session || !session.current) return;
    const { item, retried } = session.current;
    if (known) {
      setRecord(item.id, { mastered: true });
      session.masteredInRound++;
      session.streak++;
      if (!retried) session.firstTryRight++;
    } else {
      const prev = getRecord(item.id);
      setRecord(item.id, { mastered: false, wrong: (prev.wrong || 0) + 1 });
      session.streak = 0;
      session.missedMap.set(item.id, item);
      requeueCurrent(item);
    }
    nextCard();
  }

  function showSummary() {
    $("learnCardWrap").classList.add("hidden");
    $("learnFooterDock").classList.add("hidden");
    $("summaryCard").classList.remove("hidden");

    const firstPct = session.totalInRound
      ? Math.round((session.firstTryRight / session.totalInRound) * 100)
      : 100;
    const missedArr = [...session.missedMap.values()];

    $("sumMastered").textContent = String(session.totalInRound);
    $("sumFirstTry").textContent = `${firstPct}%`;
    $("sumMissed").textContent = String(missedArr.length);

    const remainingUnmastered = getFilteredPool(session.config.setIds, "unmastered").length;
    $("summarySub").textContent =
      remainingUnmastered > 0
        ? `Còn ${remainingUnmastered} câu chưa thuộc trong các bộ đang chọn.`
        : "Bạn đã thuộc toàn bộ câu hỏi trong các bộ đang chọn!";

    $("btnContinueNext").classList.toggle("hidden", remainingUnmastered === 0);

    const missedWrap = $("summaryMissedWrap");
    const missedList = $("summaryMissedList");
    missedList.innerHTML = "";

    if (missedArr.length > 0) {
      missedWrap.classList.remove("hidden");
      for (const item of missedArr) {
        const div = document.createElement("div");
        div.className = "missed-item";
        const ansHtml =
          item.type === "essay"
            ? renderRichText(item.solution || "")
            : `<div class="missed-a">Đáp án: ${renderRichText(item.options[item.answer]).replace(/^<p>|<\/p>$/g, "")}</div>` +
              (item.explanation ? `<div class="missed-e">${renderRichText(item.explanation)}</div>` : "");
        div.innerHTML = `<div class="missed-q">${renderRichText(item.question)}</div>${ansHtml}`;
        missedList.appendChild(div);
      }
    } else {
      missedWrap.classList.add("hidden");
    }

    updateLearnHeader();
  }

  /* Bank View */
  function populateBankSetFilter() {
    const sel = $("bankSetFilter");
    sel.innerHTML = `<option value="all">Tất cả bộ câu hỏi (${ALL_ITEMS.length})</option>`;
    for (const ds of SETS) {
      const opt = document.createElement("option");
      opt.value = ds.id;
      opt.textContent = `${ds.shortTitle || ds.title} (${(ds.questions || []).length})`;
      sel.appendChild(opt);
    }
  }

  function renderBank() {
    const query = ($("bankSearch").value || "").trim().toLowerCase();
    const setFilter = $("bankSetFilter").value;
    const statusFilter = $("bankStatusFilter").value;
    const showAns = $("bankShowAns").checked;

    const filtered = ALL_ITEMS.filter((item) => {
      if (setFilter !== "all" && item.setId !== setFilter) return false;
      const rec = getRecord(item.id);
      if (statusFilter === "mastered" && !rec.mastered) return false;
      if (statusFilter === "unmastered" && rec.mastered) return false;
      if (statusFilter === "wrong" && !(rec.wrong > 0)) return false;
      if (statusFilter === "starred" && !rec.starred) return false;

      if (query) {
        const hay = [
          item.question,
          item.explanation || "",
          item.solution || "",
          item.tag || "",
          ...(item.options || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    $("bankMeta").textContent = `Hiển thị ${filtered.length} / ${ALL_ITEMS.length} mục`;
    const list = $("bankList");
    list.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    const fragment = document.createDocumentFragment();

    for (const item of filtered) {
      const rec = getRecord(item.id);
      const card = document.createElement("article");
      card.className = "bank-item";

      let bodyHtml = "";
      if (item.type === "essay") {
        bodyHtml = showAns
          ? `<div class="bank-exp">${renderRichText(item.solution || "")}</div>`
          : `<div class="bank-exp"><em>(Đang ẩn lời giải — bật "Hiện đáp án" để xem)</em></div>`;
      } else {
        const optsHtml = (item.options || [])
          .map((opt, idx) => {
            const isAns = showAns && idx === item.answer;
            return `<div class="bank-opt${isAns ? " is-ans" : ""}"><strong>${letters[idx]}.</strong> ${renderRichText(opt).replace(/^<p>|<\/p>$/g, "")}</div>`;
          })
          .join("");
        const expHtml =
          showAns && item.explanation
            ? `<div class="bank-exp">${renderRichText(item.explanation)}</div>`
            : "";
        bodyHtml = `<div class="bank-opts">${optsHtml}</div>${expHtml}`;
      }

      card.innerHTML = `
        <div class="bank-item-head">
          <div class="bank-badges">
            <span class="chip">${escapeHtml(item.setTitle)}</span>
            ${item.tag ? `<span class="chip chip-tag">${renderRichText(item.tag).replace(/^<p>|<\/p>$/g, "")}</span>` : ""}
            ${rec.mastered ? `<span class="chip" style="color:var(--green);border-color:var(--green-border)">Đã thuộc</span>` : ""}
            ${rec.wrong > 0 ? `<span class="chip" style="color:var(--red);border-color:var(--red-border)">Sai ${rec.wrong} lần</span>` : ""}
          </div>
          <button type="button" class="icon-btn star-btn${rec.starred ? " starred" : ""}" data-star="${escapeHtml(item.id)}" aria-label="Gắn sao">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
        </div>
        <div class="bank-q">${renderRichText(item.question)}</div>
        ${bodyHtml}
      `;

      card.querySelector("[data-star]").addEventListener("click", (e) => {
        const btn = e.currentTarget;
        const next = setRecord(item.id, { starred: !getRecord(item.id).starred });
        btn.classList.toggle("starred", !!next.starred);
      });

      fragment.appendChild(card);
    }

    list.appendChild(fragment);
  }

  /* Sync / Backup Modal */
  function showSyncStatus(msg) {
    const el = $("syncStatus");
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function exportPayload() {
    return JSON.stringify({
      app: "ktct-sp1033",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress,
    });
  }

  function importPayload(rawText) {
    try {
      const parsed = JSON.parse(rawText.trim());
      const incoming = parsed.progress && typeof parsed.progress === "object" ? parsed.progress : parsed;
      if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
        throw new Error("invalid");
      }
      progress = incoming;
      saveProgress();
      showSyncStatus("Khôi phục tiến độ thành công!");
      if (currentView === "home") renderHome();
      if (currentView === "bank") renderBank();
    } catch {
      showSyncStatus("Mã hoặc file sao lưu không hợp lệ. Hãy kiểm tra lại.");
    }
  }

  /* Events */
  function bindEvents() {
    $("brandHome").addEventListener("click", () => showView("home"));
    $("tabHome").addEventListener("click", () => showView("home"));
    $("tabBank").addEventListener("click", () => showView("bank"));

    $("btnTheme").addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    $("btnSelectAll").addEventListener("click", () => {
      selectedSetIds = new Set(SETS.map((s) => s.id));
      saveSelection();
      renderHome();
    });

    $("btnClearSel").addEventListener("click", () => {
      selectedSetIds = new Set();
      saveSelection();
      renderHome();
    });

    $("optScope").addEventListener("change", updateStartButton);
    $("optBatch").addEventListener("change", updateStartButton);
    $("btnStartLearn").addEventListener("click", () => startSession());

    $("quickWrongBtn").addEventListener("click", () => {
      startSession({
        setIds: new Set(SETS.map((s) => s.id)),
        scope: "wrong",
        batch: 20,
      });
    });

    $("quickStarBtn").addEventListener("click", () => {
      startSession({
        setIds: new Set(SETS.map((s) => s.id)),
        scope: "starred",
        batch: 20,
      });
    });

    $("btnExitLearn").addEventListener("click", () => showView("home"));
    $("btnNextQuestion").addEventListener("click", () => nextCard());
    $("btnRevealSolution").addEventListener("click", () => handleEssayReveal());
    $("btnEssayAgain").addEventListener("click", () => handleEssayGrade(false));
    $("btnEssayKnown").addEventListener("click", () => handleEssayGrade(true));

    $("btnStarCurrent").addEventListener("click", () => {
      if (!session || !session.current) return;
      const id = session.current.item.id;
      const next = setRecord(id, { starred: !getRecord(id).starred });
      $("btnStarCurrent").classList.toggle("starred", !!next.starred);
    });

    $("btnContinueNext").addEventListener("click", () => {
      if (!session) return;
      startSession({ ...session.config, scope: "unmastered" });
    });

    $("btnReplayRound").addEventListener("click", () => {
      if (!session) return;
      startSession({ ...session.config, scope: "all" });
    });

    $("btnBackHome").addEventListener("click", () => showView("home"));

    /* Bank controls */
    $("bankSearch").addEventListener("input", renderBank);
    $("bankSetFilter").addEventListener("change", renderBank);
    $("bankStatusFilter").addEventListener("change", renderBank);
    $("bankShowAns").addEventListener("change", renderBank);

    /* Sync modal */
    $("btnSync").addEventListener("click", () => {
      $("syncStatus").classList.add("hidden");
      $("importTextarea").value = "";
      $("syncModal").classList.remove("hidden");
    });

    $("btnCloseSync").addEventListener("click", () => $("syncModal").classList.add("hidden"));
    $("syncModal").addEventListener("click", (e) => {
      if (e.target === $("syncModal")) $("syncModal").classList.add("hidden");
    });

    $("btnCopyBackup").addEventListener("click", async () => {
      const data = exportPayload();
      try {
        await navigator.clipboard.writeText(data);
        showSyncStatus("Đã sao chép mã tiến độ! Bạn có thể dán sang điện thoại/máy tính khác.");
      } catch {
        $("importTextarea").value = data;
        $("importTextarea").select();
        showSyncStatus("Đã hiển thị mã trong ô bên dưới — hãy chọn tất cả và sao chép.");
      }
    });

    $("btnDownloadBackup").addEventListener("click", () => {
      const blob = new Blob([exportPayload()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ktct-tien-do-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showSyncStatus("Đã tải xuống file sao lưu .json.");
    });

    $("btnImportText").addEventListener("click", () => {
      importPayload($("importTextarea").value);
    });

    $("importFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => importPayload(String(reader.result || ""));
      reader.readAsText(file);
      e.target.value = "";
    });

    $("btnResetAll").addEventListener("click", () => {
      if (confirm("Xóa toàn bộ tiến độ học, câu hay sai và câu gắn sao trên thiết bị này?")) {
        progress = {};
        saveProgress();
        showSyncStatus("Đã xóa toàn bộ tiến độ.");
        if (currentView === "home") renderHome();
        if (currentView === "bank") renderBank();
      }
    });

    /* Keyboard shortcuts for Learn mode */
    document.addEventListener("keydown", (e) => {
      if (currentView !== "learn" || !session || !session.current) return;
      if (!$("syncModal").classList.contains("hidden")) return;
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const key = e.key.toLowerCase();
      if (key === "s") {
        e.preventDefault();
        $("btnStarCurrent").click();
        return;
      }

      if (session.current.item.type === "essay") {
        if (key === " " || key === "enter") {
          if (!$("btnRevealSolution").classList.contains("hidden")) {
            e.preventDefault();
            handleEssayReveal();
          }
        }
        return;
      }

      if (!session.answered) {
        const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
        if (key in map && map[key] < session.currentOptions.length) {
          e.preventDefault();
          handleMcqAnswer(map[key]);
        }
      } else if (key === "enter" || key === " ") {
        e.preventDefault();
        nextCard();
      }
    });
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  function init() {
    initTheme();
    populateBankSetFilter();
    bindEvents();
    renderHome();
    registerServiceWorker();

    window.addEventListener("load", () => {
      if (currentView === "bank") renderBank();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
