(function () {
  "use strict";

  const DATA = window.QUIZ_DATA || {};
  const CARDS = window.FLASHCARD_DATA || {};
  const ACRONYMS = window.ACRONYM_DATA || {};
  const app = document.getElementById("app");

  // Flashcards and Acronyms share the same picker, card, and results screens.
  // Each "deck" has its own data and remembers its own section selection.
  const DECKS = {
    cards: {
      data: CARDS,
      storageKey: "secplus.flashSections",
      priorityKey: "secplus.flashPriorities",
      title: "Flashcards",
      unit: "cards",
      noun: "card",
      revealLabel: "See Answer",
      subtitle: "Pick sections from the study notes. Tick a domain or an objective (1.1, 1.2, ...) to take all of it, or expand a domain to choose individual sections.",
    },
    acronyms: {
      data: ACRONYMS,
      storageKey: "secplus.acronymSections",
      priorityKey: "secplus.acronymPriorities",
      title: "Acronyms",
      unit: "acronyms",
      noun: "acronym",
      revealLabel: "Show Me",
      subtitle: "Every acronym the Messer notes spell out, filed under the section where it's explained, plus an Additional Acronyms list. See the acronym, say what it stands for, then check yourself.",
    },
  };
  for (const d of Object.values(DECKS)) {
    d.selected = new Set(loadFlashSelection(d));
    d.priorities = new Set(loadPriorities(d)); // empty = every priority
    d.mode = "sections"; // what to study: sections | all | weakest | mastered
  }

  const state = {
    screen: "home",
    selected: new Set(),
    includeBonus: true,
    quiz: null, // { items: [...], index, score: {correct, wrong} }
    deck: "cards", // which flashcard deck is active: "cards" or "acronyms"
    flashShuffle: true,
    flashBatch: 20, // cards per session (0 = all)
    flash: null, // review session: { cards, queue, perCard, masteredIds, attempts, revealed, undo }
  };

  function deck() {
    return DECKS[state.deck];
  }

  // ---------- helpers ----------

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Page numbers refer to the "Course Notes - Page N" footer in the Messer PDF
  function pageLabel(page) {
    if (!page) return "";
    return `Messer notes ${String(page).includes("-") ? "pp." : "p."} ${escapeHtml(page)}`;
  }

  // Official CompTIA SY0-701 exam objective titles. Sections are keyed like
  // "1.2 - Zero Trust", so the objective is the number before " - ".
  const OBJECTIVES = {
    "1.1": "Compare and contrast various types of security controls",
    "1.2": "Summarize fundamental security concepts",
    "1.3": "Explain the importance of change management processes and the impact to security",
    "1.4": "Explain the importance of using appropriate cryptographic solutions",
    "2.1": "Compare and contrast common threat actors and motivations",
    "2.2": "Explain common threat vectors and attack surfaces",
    "2.3": "Explain various types of vulnerabilities",
    "2.4": "Given a scenario, analyze indicators of malicious activity",
    "2.5": "Explain the purpose of mitigation techniques used to secure the enterprise",
    "3.1": "Compare and contrast security implications of different architecture models",
    "3.2": "Given a scenario, apply security principles to secure enterprise infrastructure",
    "3.3": "Compare and contrast concepts and strategies to protect data",
    "3.4": "Explain the importance of resilience and recovery in security architecture",
    "4.1": "Given a scenario, apply common security techniques to computing resources",
    "4.2": "Explain the security implications of proper hardware, software, and data asset management",
    "4.3": "Explain various activities associated with vulnerability management",
    "4.4": "Explain security alerting and monitoring concepts and tools",
    "4.5": "Given a scenario, modify enterprise capabilities to enhance security",
    "4.6": "Given a scenario, implement and maintain identity and access management",
    "4.7": "Explain the importance of automation and orchestration related to secure operations",
    "4.8": "Explain appropriate incident response activities",
    "4.9": "Given a scenario, use data sources to support an investigation",
    "5.1": "Summarize elements of effective security governance",
    "5.2": "Explain elements of the risk management process",
    "5.3": "Explain the processes associated with third-party risk assessment and management",
    "5.4": "Summarize elements of effective security compliance",
    "5.5": "Explain types and purposes of audits and assessments",
    "5.6": "Given a scenario, implement security awareness practices",
  };

  function objectiveOf(section) {
    return section.split(" - ")[0];
  }

  function objectiveLabel(section) {
    const o = objectiveOf(section);
    return OBJECTIVES[o] ? `${o} ${OBJECTIVES[o]}` : o;
  }

  function sectionTitle(section) {
    const i = section.indexOf(" - ");
    return i < 0 ? section : section.slice(i + 3);
  }

  // Section checkboxes grouped under objective headers (1.1, 1.2, ...).
  // Each objective header has its own checkbox that selects all of its sections.
  function objectiveGroupsHtml(names, isSelected, countFor, unit, sectionAttr, objectiveAttr) {
    const byObjective = new Map();
    for (const n of names) {
      const o = objectiveOf(n);
      if (!byObjective.has(o)) byObjective.set(o, []);
      byObjective.get(o).push(n);
    }
    let html = "";
    for (const [o, objNames] of byObjective) {
      const sel = objNames.filter(isSelected).length;
      const total = objNames.reduce((s, n) => s + countFor(n), 0);
      html += `
        <div class="objective-group">
          <div class="objective-row">
            <label>
              <input type="checkbox" ${objectiveAttr}="${escapeHtml(o)}" ${sel === objNames.length ? "checked" : ""}
                ${sel > 0 && sel < objNames.length ? "data-partial" : ""}>
              <span class="objective-title">${escapeHtml(objectiveLabel(objNames[0]))}</span>
            </label>
            <span class="count">${total} ${unit}</span>
          </div>`;
      // A section with no objective number (e.g. "Additional Acronyms") is its own header
      if (objNames.length === 1 && objNames[0] === o) {
        html += `</div>`;
        continue;
      }
      for (const n of objNames) {
        html += `
          <div class="section-row">
            <label>
              <input type="checkbox" ${sectionAttr}="${escapeHtml(n)}" ${isSelected(n) ? "checked" : ""}>
              <span>${escapeHtml(n)}</span>
            </label>
            <span class="count">${countFor(n)} ${unit}</span>
          </div>`;
      }
      html += `</div>`;
    }
    return html;
  }

  // Wire objective header checkboxes; partially selected objectives show as indeterminate
  function wireObjectiveBoxes(objectiveAttr, allNames, selectedSet, onChange) {
    app.querySelectorAll(`input[${objectiveAttr}]`).forEach((cb) => {
      if (cb.hasAttribute("data-partial")) cb.indeterminate = true;
      cb.addEventListener("change", (e) => {
        const o = e.target.getAttribute(objectiveAttr);
        allNames
          .filter((n) => objectiveOf(n) === o)
          .forEach((n) => (e.target.checked ? selectedSet.add(n) : selectedSet.delete(n)));
        onChange();
      });
    });
  }

  function sectionsGroupedByDomain() {
    const groups = new Map(); // domain -> [sectionName,...]
    for (const [name, v] of Object.entries(DATA)) {
      if (!groups.has(v.domain)) groups.set(v.domain, []);
      groups.get(v.domain).push(name);
    }
    return groups;
  }

  function sectionQuestionCount(name) {
    const v = DATA[name];
    return v.questions.length + (state.includeBonus ? v.bonusQuestions.length : 0);
  }

  // Build the randomized quiz item list from currently selected sections
  function buildQuizItems() {
    let pool = [];
    for (const name of state.selected) {
      const v = DATA[name];
      for (const q of v.questions) {
        pool.push({ section: name, domain: v.domain, page: q.page || v.page, scenario: false, source: q });
      }
      // bonusQuestions holds the scenario-style ("which is BEST") questions
      if (state.includeBonus) {
        for (const q of v.bonusQuestions) {
          pool.push({ section: name, domain: v.domain, page: q.page || v.page, scenario: true, source: q });
        }
      }
    }
    pool = shuffle(pool);

    return pool.map((item) => {
      const q = item.source;
      const wrongCount = Math.min(3, q.incorrectAnswers.length);
      const wrongs = shuffle(q.incorrectAnswers).slice(0, wrongCount);
      const options = shuffle([q.correctAnswer, ...wrongs]);
      return {
        section: item.section,
        domain: item.domain,
        page: item.page,
        scenario: item.scenario,
        question: q.question,
        explanation: q.explanation,
        correctAnswer: q.correctAnswer,
        options,
        selected: null,
      };
    });
  }

  // ---------- rendering: setup screen ----------

  function renderSetup() {
    const groups = sectionsGroupedByDomain();
    const allNames = Object.keys(DATA);
    const allSelected = allNames.every((n) => state.selected.has(n));
    const hasBonus = allNames.some((n) => DATA[n].bonusQuestions.length > 0);

    let groupsHtml = "";
    for (const [domain, names] of groups) {
      groupsHtml += `<div class="domain-group">
        <div class="domain-title">${escapeHtml(domain)}</div>
        ${objectiveGroupsHtml(names, (n) => state.selected.has(n), sectionQuestionCount, "q", "data-section", "data-objective")}
      </div>`;
    }

    const totalSelected = [...state.selected].reduce(
      (sum, n) => sum + sectionQuestionCount(n),
      0
    );

    app.innerHTML = `
      <button class="link" id="btn-home">&larr; Home</button>
      <h1>Security+ Study Quiz</h1>
      <p class="subtitle">Pick one or more sections, then test yourself. Questions and answer order are randomized every time.</p>

      <div class="panel">
        <h2>Choose Sections</h2>
        <div class="toolbar">
          <button id="btn-select-all">${allSelected ? "Clear All" : "Select All"}</button>
        </div>
        ${groupsHtml}
        <div class="controls-row">
          ${hasBonus ? `<label class="toggle-row">
            <input type="checkbox" id="chk-bonus" ${state.includeBonus ? "checked" : ""}>
            Include scenario questions
          </label>` : "<span></span>"}
          <div>
            <button class="primary" id="btn-start" ${totalSelected === 0 ? "disabled" : ""}>
              Start Test (${totalSelected} question${totalSelected === 1 ? "" : "s"})
            </button>
          </div>
        </div>
        ${totalSelected === 0 ? '<div class="error">Select at least one section to begin.</div>' : ""}
      </div>
    `;

    app.querySelectorAll("input[data-section]").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const name = e.target.getAttribute("data-section");
        if (e.target.checked) state.selected.add(name);
        else state.selected.delete(name);
        renderSetup();
      });
    });

    wireObjectiveBoxes("data-objective", allNames, state.selected, renderSetup);

    document.getElementById("btn-home").addEventListener("click", renderHome);

    document.getElementById("btn-select-all").addEventListener("click", () => {
      if (allSelected) state.selected.clear();
      else allNames.forEach((n) => state.selected.add(n));
      renderSetup();
    });

    if (hasBonus) {
      document.getElementById("chk-bonus").addEventListener("change", (e) => {
        state.includeBonus = e.target.checked;
        renderSetup();
      });
    }

    const startBtn = document.getElementById("btn-start");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        const items = buildQuizItems();
        if (items.length === 0) return;
        state.quiz = { items, index: 0, score: { correct: 0, wrong: 0 } };
        state.screen = "quiz";
        renderQuiz();
      });
    }
  }

  // ---------- rendering: quiz screen ----------

  function renderQuiz() {
    const quiz = state.quiz;
    const item = quiz.items[quiz.index];
    const total = quiz.items.length;
    const answered = item.selected !== null;

    const pct = Math.round((quiz.index / total) * 100);

    let optionsHtml = "";
    item.options.forEach((opt, i) => {
      let cls = "option";
      if (answered) {
        if (opt === item.correctAnswer) cls += " correct";
        else if (opt === item.selected) cls += " incorrect";
      }
      optionsHtml += `<button class="${cls}" data-opt="${i}" ${answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
    });

    let feedbackHtml = "";
    let explanationHtml = "";
    if (answered) {
      const wasCorrect = item.selected === item.correctAnswer;
      feedbackHtml = `<div class="feedback-banner ${wasCorrect ? "correct" : "incorrect"}">${wasCorrect ? "Correct!" : "Incorrect."}</div>`;
      explanationHtml = `<div class="explanation"><strong>Explanation:</strong> ${escapeHtml(item.explanation)}</div>`;
    }

    const isLast = quiz.index === total - 1;

    app.innerHTML = `
      <div class="quiz-header">
        <span>Question ${quiz.index + 1} of ${total}</span>
        <span>${escapeHtml(item.section)}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>

      <div class="panel">
        <div class="question-domain">${escapeHtml(item.domain)} &rsaquo; ${escapeHtml(objectiveLabel(item.section))}${item.scenario ? ' <span class="scenario-tag">Scenario</span>' : ""}</div>
        <div class="question-text">${escapeHtml(item.question)}</div>
        <div class="page-ref">${pageLabel(item.page)}</div>
        <div class="options">${optionsHtml}</div>
        ${feedbackHtml}
        ${explanationHtml}
        <div class="quiz-actions">
          <span class="score-live">Score so far: ${quiz.score.correct} correct / ${quiz.score.wrong} wrong</span>
          <div>
            ${answered ? `<button class="primary" id="btn-next">${isLast ? "See Results" : "Next Question"}</button>` : ""}
          </div>
        </div>
      </div>
      <button class="link" id="btn-abandon">Cancel test &amp; return to section picker</button>
    `;

    if (!answered) {
      app.querySelectorAll(".option").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt"));
          const chosen = item.options[idx];
          item.selected = chosen;
          if (chosen === item.correctAnswer) quiz.score.correct++;
          else quiz.score.wrong++;
          renderQuiz();
        });
      });
    } else {
      document.getElementById("btn-next").addEventListener("click", () => {
        if (isLast) {
          state.screen = "results";
          renderResults();
        } else {
          quiz.index++;
          renderQuiz();
        }
      });
    }

    document.getElementById("btn-abandon").addEventListener("click", () => {
      state.quiz = null;
      state.screen = "setup";
      renderSetup();
    });
  }

  // ---------- rendering: results screen ----------

  function renderResults() {
    const quiz = state.quiz;
    const total = quiz.items.length;
    const correct = quiz.score.correct;
    const wrong = quiz.score.wrong;
    const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
    const passClass = pct >= 80 ? "pass" : "fail";

    const wrongItems = quiz.items.filter((it) => it.selected !== it.correctAnswer);

    let reviewHtml = "";
    if (wrongItems.length > 0) {
      reviewHtml = `<details class="review-details">
        <summary>Review ${wrongItems.length} missed question${wrongItems.length === 1 ? "" : "s"}</summary>`;
      for (const it of wrongItems) {
        reviewHtml += `
          <div class="review-item wrong">
            <div class="review-q">${escapeHtml(it.question)}</div>
            <div class="review-line your-wrong">Your answer: ${escapeHtml(it.selected)}</div>
            <div class="review-line correct-answer">Correct answer: ${escapeHtml(it.correctAnswer)}</div>
            <div class="review-line">${escapeHtml(it.explanation)}</div>
            <div class="review-line">${escapeHtml(it.section)} &middot; ${pageLabel(it.page)}</div>
          </div>`;
      }
      reviewHtml += `</details>`;
    }

    app.innerHTML = `
      <h1>Results</h1>
      <div class="panel">
        <div class="results-score ${passClass}">${pct}%</div>
        <div class="results-sub">${correct} of ${total} correct</div>
        <div class="results-grid">
          <div class="stat-box"><div class="num" style="color:var(--good)">${correct}</div><div class="label">Correct</div></div>
          <div class="stat-box"><div class="num" style="color:var(--bad)">${wrong}</div><div class="label">Wrong</div></div>
        </div>
        ${reviewHtml}
        <div class="controls-row">
          <button class="primary" id="btn-retake">Retake This Test</button>
          <button id="btn-new-selection">Choose Different Sections</button>
        </div>
      </div>
    `;

    document.getElementById("btn-retake").addEventListener("click", () => {
      const items = buildQuizItems(); // rebuild = re-shuffle order + option positions
      state.quiz = { items, index: 0, score: { correct: 0, wrong: 0 } };
      state.screen = "quiz";
      renderQuiz();
    });

    document.getElementById("btn-new-selection").addEventListener("click", () => {
      state.quiz = null;
      state.screen = "setup";
      renderSetup();
    });
  }

  // ---------- rendering: home screen ----------

  function renderHome() {
    state.screen = "home";
    const quizCount = Object.values(DATA).reduce(
      (sum, v) => sum + v.questions.length + v.bonusQuestions.length,
      0
    );
    const cardCount = Object.values(CARDS).reduce((sum, v) => sum + v.cards.length, 0);
    const acronymCount = Object.values(ACRONYMS).reduce((sum, v) => sum + v.cards.length, 0);

    app.innerHTML = `
      <h1>Security+ Study</h1>
      <p class="subtitle">Choose how you want to study.</p>
      <div class="mode-grid">
        <button class="mode-card" id="btn-mode-quiz">
          <span class="mode-title">Multiple-Choice Quiz</span>
          <span class="mode-desc">Pick sections and answer randomized multiple-choice questions with explanations.</span>
          <span class="mode-meta">${quizCount} questions</span>
        </button>
        <button class="mode-card" id="btn-mode-flash">
          <span class="mode-title">Flashcards</span>
          <span class="mode-desc">Short questions from the study notes. Answer in your head, then flip to check. Missed cards come back until you know them.</span>
          <span class="mode-meta">${cardCount} cards</span>
        </button>
        <button class="mode-card" id="btn-mode-acronyms">
          <span class="mode-title">Acronyms</span>
          <span class="mode-desc">See an acronym, say what it stands for, then reveal the answer, what it does, and where it's found. Missed ones come back until you know them.</span>
          <span class="mode-meta">${acronymCount} acronyms</span>
        </button>
      </div>
    `;

    document.getElementById("btn-mode-quiz").addEventListener("click", () => {
      trackMode("quiz", "Multiple-Choice Quiz");
      state.screen = "setup";
      renderSetup();
    });
    document.getElementById("btn-mode-flash").addEventListener("click", () => {
      trackMode("flashcards", "Flashcards");
      state.deck = "cards";
      renderFlashSetup();
    });
    document.getElementById("btn-mode-acronyms").addEventListener("click", () => {
      trackMode("acronyms", "Acronyms");
      state.deck = "acronyms";
      renderFlashSetup();
    });
  }

  // Record which mode was picked as a GoatCounter event. Does nothing if the
  // GoatCounter script hasn't loaded yet or was blocked.
  function trackMode(path, title) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "mode-" + path, title: title, event: true });
    }
  }
  // ---------- flashcards: helpers ----------

  function loadFlashSelection(d) {
    try {
      const saved = JSON.parse(localStorage.getItem(d.storageKey) || "[]");
      return Array.isArray(saved) ? saved.filter((n) => n in d.data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFlashSelection() {
    try {
      localStorage.setItem(deck().storageKey, JSON.stringify([...deck().selected]));
    } catch (e) {
      // storage unavailable - selection just won't be remembered
    }
  }

  function loadPriorities(d) {
    try {
      const saved = JSON.parse(localStorage.getItem(d.priorityKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (e) {
      return [];
    }
  }

  function savePriorities() {
    try {
      localStorage.setItem(deck().priorityKey, JSON.stringify([...deck().priorities]));
    } catch (e) {
      // storage unavailable - selection just won't be remembered
    }
  }

  function flashSectionsGroupedByDomain() {
    const groups = new Map(); // domain -> [sectionName,...]
    for (const [name, v] of Object.entries(deck().data)) {
      if (!groups.has(v.domain)) groups.set(v.domain, []);
      groups.get(v.domain).push(name);
    }
    return groups;
  }

  // ---------- flashcards & acronyms: round-based review ----------
  //
  // Cards come back until you know them. After revealing the answer:
  //   Missed it  -> back into the queue 3 cards later
  //   Struggled  -> back into the queue 7 cards later
  //   Got it     -> mastered: leaves the session, and later sessions skip it
  // A session ends once you've got every card. Mastered cards only come back in
  // a Mastered session, where missing or struggling with one un-masters it.
  // Per-card stats are kept in localStorage (this browser only; export/import moves them).

  const REINSERT = { missed: 3, struggled: 7 };
  const UPCOMING_SHOWN = 6;
  // Memory-hook techniques, as tagged on each acronym's "hook" in Acronyms.json
  const HOOK_TYPES = {
    sound: "Sound association",
    phrase: "Funny phrase",
    image: "Mental image",
    meaning: "Meaning association",
  };
  const PROGRESS_KEY = "secplus.progress.v1";

  const STUDY_MODES = [
    { key: "sections", label: "By section", desc: "Pick sections from the notes below." },
    { key: "all", label: "Everything", desc: "Randomized across every section, skipping what you've mastered." },
    { key: "weakest", label: "Weakest", desc: "The ones you've missed or struggled with most." },
    { key: "mastered", label: "Mastered", desc: "Check that you still remember them." },
  ];

  // Values of a card's "priority" in the JSON, in display order. Anything else
  // (or a card with no priority) is grouped under NO_PRIORITY.
  const PRIORITIES = ["High", "Medium", "Low"];
  const NO_PRIORITY = "Not set";

  function priorityOf(card) {
    const p = String(card.priority || "").trim().toLowerCase();
    return PRIORITIES.find((x) => x.toLowerCase() === p) || NO_PRIORITY;
  }

  const BATCH_SIZES = [
    { value: 10, label: "10", hint: "Quick" },
    { value: 20, label: "20", hint: "Standard" },
    { value: 50, label: "50", hint: "Intensive" },
    { value: 0, label: "All", hint: "Comprehensive" },
  ];

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  // ----- card catalog (built once per deck) -----
  // Every card has a stable "id" (fc-0001, ac-0001, ...) assigned by build_data.py;
  // progress is saved against it, so editing a card's text keeps its history.

  function deckItems(key = state.deck) {
    const d = DECKS[key];
    if (!d.items) {
      d.items = [];
      d.byId = new Map();
      for (const [name, v] of Object.entries(d.data)) {
        for (const c of v.cards) {
          const id = c.id;
          const item = { id, section: name, domain: v.domain, page: c.page || v.page, q: c.q, a: c.a, detail: c.detail, hook: c.hook, priority: priorityOf(c) };
          d.items.push(item);
          d.byId.set(id, item);
        }
      }
    }
    return d.items;
  }

  function itemById(id) {
    deckItems();
    return deck().byId.get(id);
  }

  // ----- saved progress -----

  function plainObject(v) {
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  }

  function loadProgress() {
    try {
      const p = plainObject(JSON.parse(localStorage.getItem(PROGRESS_KEY)));
      return { cards: plainObject(p.cards), acronyms: plainObject(p.acronyms) };
    } catch (e) {
      return { cards: {}, acronyms: {} };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {
      // storage unavailable - progress just won't be remembered
    }
  }

  const EMPTY_STAT = Object.freeze({
    timesCorrect: 0,
    timesMissed: 0,
    timesStruggled: 0,
    consecutiveCorrect: 0,
    mastered: false,
  });

  function getStat(id) {
    return progress[state.deck][id] || EMPTY_STAT;
  }

  function mutableStat(id) {
    const p = progress[state.deck];
    if (!p[id]) p[id] = { ...EMPTY_STAT };
    return p[id];
  }

  function attemptsOf(s) {
    return s.timesCorrect + s.timesMissed + s.timesStruggled;
  }

  function weakness(s) {
    const n = attemptsOf(s);
    return n === 0 ? 0 : (2 * s.timesMissed + s.timesStruggled) / n;
  }

  const isWeak = (it) => {
    const s = getStat(it.id);
    return s.timesMissed + s.timesStruggled > 0;
  };
  // consecutiveCorrect covers progress saved when mastering took 3 in a row: a
  // card whose last answer was "Got it" counts as mastered now.
  const isMastered = (it) => {
    const s = getStat(it.id);
    return s.mastered || s.consecutiveCorrect > 0;
  };

  // ----- building a session -----

  // Priorities this deck actually uses; empty if none of its cards have one
  function deckPriorities() {
    const used = new Set(deckItems().map((it) => it.priority));
    const list = [...PRIORITIES, NO_PRIORITY].filter((p) => used.has(p));
    return list.some((p) => p !== NO_PRIORITY) ? list : [];
  }

  // Chosen priorities that exist in this deck; empty means every priority
  function activePriorities() {
    return deckPriorities().filter((p) => deck().priorities.has(p));
  }

  function poolFor(mode, priorities = activePriorities()) {
    const items = deckItems().filter((it) => priorities.length === 0 || priorities.includes(it.priority));
    if (mode === "mastered") return items.filter(isMastered);
    const todo = items.filter((it) => !isMastered(it));
    switch (mode) {
      case "sections":
        return todo.filter((it) => deck().selected.has(it.section));
      case "all":
        return todo;
      case "weakest":
        return todo.filter(isWeak);
      default:
        return [];
    }
  }

  function batchCount(poolSize) {
    return state.flashBatch > 0 ? Math.min(state.flashBatch, poolSize) : poolSize;
  }

  function pickBatch() {
    let pool = poolFor(deck().mode);
    if (deck().mode === "weakest") {
      // Weakest first; random tie-break so repeated sessions vary
      pool = shuffle(pool).sort((a, b) => weakness(getStat(b.id)) - weakness(getStat(a.id)));
    } else if (state.flashShuffle || deck().mode !== "sections") {
      pool = shuffle(pool);
    }
    const batch = pool.slice(0, batchCount(pool.length));
    return state.flashShuffle ? shuffle(batch) : batch;
  }

  function startFlash(items) {
    if (items.length === 0) return;
    state.flash = {
      cards: items.slice(),
      queue: items.map((it) => it.id),
      perCard: {}, // id -> { missed, struggled, got }
      masteredIds: [],
      attempts: 0,
      revealed: false,
      hinted: false, // hint shown for the current card
      undo: null,
    };
    state.screen = "flash";
    renderFlash();
  }

  // ---------- flashcards: setup screen ----------

  function sectionPickerHtml(groups) {
    let groupsHtml = "";
    for (const [domain, names] of groups) {
      const selCount = names.filter((n) => deck().selected.has(n)).length;
      const domainChecked = selCount === names.length ? "checked" : "";
      const cardTotal = names.reduce((s, n) => s + deck().data[n].cards.length, 0);
      const open = state.flashOpenDomains && state.flashOpenDomains.has(domain) ? "open" : "";

      const rows = objectiveGroupsHtml(
        names,
        (n) => deck().selected.has(n),
        (n) => deck().data[n].cards.length,
        deck().unit,
        "data-flash-section",
        "data-flash-objective"
      );

      groupsHtml += `
        <details class="domain-details" data-domain="${escapeHtml(domain)}" ${open}>
          <summary>
            <input type="checkbox" data-flash-domain="${escapeHtml(domain)}" ${domainChecked}
              ${selCount > 0 && selCount < names.length ? "data-partial" : ""}
              aria-label="Select all of ${escapeHtml(domain)}">
            <span class="domain-title">${escapeHtml(domain)}</span>
            <span class="count">${selCount}/${names.length} sections &middot; ${cardTotal} ${deck().unit}</span>
          </summary>
          <div class="domain-body">${rows}</div>
        </details>`;
    }
    const allNames = Object.keys(deck().data);
    const allSelected = allNames.length > 0 && allNames.every((n) => deck().selected.has(n));
    return `
      <div class="section-picker">
        <div class="toolbar">
          <button id="btn-flash-all">${allSelected ? "Clear All" : "Select All"}</button>
        </div>
        ${groupsHtml}
      </div>`;
  }

  function renderFlashSetup() {
    state.screen = "flash-setup";
    const groups = flashSectionsGroupedByDomain();
    const allNames = Object.keys(deck().data);
    const items = deckItems();

    const counts = {};
    for (const m of STUDY_MODES) counts[m.key] = poolFor(m.key).length;

    const modesHtml = STUDY_MODES.map((m) => {
      const checked = deck().mode === m.key;
      const countLabel = m.key === "sections" ? `${counts.sections} selected` : `${counts[m.key]}`;
      return `
        <label class="study-option ${checked ? "active" : ""}">
          <input type="radio" name="flash-mode" value="${m.key}" ${checked ? "checked" : ""}>
          <span class="study-option-text">
            <span class="study-option-label">${m.label}</span>
            <span class="study-option-desc">${m.desc}</span>
          </span>
          <span class="count">${countLabel}</span>
        </label>${m.key === "sections" && checked ? sectionPickerHtml(groups) : ""}`;
    }).join("");

    const batchHtml = BATCH_SIZES.map(
      (b) => `
        <button class="seg ${state.flashBatch === b.value ? "active" : ""}" data-batch="${b.value}">
          <span class="seg-label">${b.label}</span><span class="seg-hint">${b.hint}</span>
        </button>`
    ).join("");

    const chosen = activePriorities();
    const prioritySeg = (value, label, active, n) => `
        <button class="seg ${active ? "active" : ""}" data-priority="${value}" aria-pressed="${active}">
          <span class="seg-label">${label}</span><span class="seg-hint">${n} ${deck().mode === "mastered" ? "mastered" : "left"}</span>
        </button>`;
    const priorityHtml = deckPriorities().length
      ? `<h2>Priority</h2>
        <div class="segmented priorities">
          ${prioritySeg("", "All", chosen.length === 0, poolFor(deck().mode, []).length)}
          ${deckPriorities().map((p) => prioritySeg(p, p, chosen.includes(p), poolFor(deck().mode, [p]).length)).join("")}
        </div>`
      : "";

    const poolSize = counts[deck().mode];
    const sessionSize = batchCount(poolSize);
    const atPriority = chosen.length ? ` at ${chosen.join(" or ")} priority` : "";
    const emptyMsg =
      poolSize > 0
        ? ""
        : {
            sections: deck().selected.size
              ? `Nothing left to review in these sections${atPriority}. Pick more sections, or use Mastered to check you still know them.`
              : "Select at least one section to begin.",
            weakest: `Nothing here${atPriority}. ${deck().title} you miss or struggle with show up here until you get them.`,
            mastered: `Nothing mastered yet${atPriority}. ${deck().title} you mark "Got it" go here.`,
            all: `You've mastered everything${atPriority}. Use Mastered to check you still know them.`,
          }[deck().mode];

    const mastered = items.filter(isMastered).length;
    const seen = items.filter((it) => attemptsOf(getStat(it.id)) > 0).length;
    const pct = items.length ? Math.round((mastered / items.length) * 100) : 0;

    app.innerHTML = `
      <button class="link" id="btn-home">&larr; Home</button>
      <h1>${deck().title}</h1>
      <p class="subtitle">${deck().subtitle} ${deck().title} you miss come back until you get them. Once you mark one "Got it", it's mastered and left out of future reviews.</p>

      <div class="panel">
        ${priorityHtml}
        <h2${priorityHtml ? ' class="mt"' : ""}>What to study</h2>
        <div class="study-options">${modesHtml}</div>

        <h2 class="mt">How many at once</h2>
        <div class="segmented">${batchHtml}</div>

        <div class="controls-row">
          <label class="toggle-row">
            <input type="checkbox" id="chk-flash-shuffle" ${state.flashShuffle ? "checked" : ""}>
            Shuffle
          </label>
          <button class="primary" id="btn-flash-start" ${poolSize === 0 ? "disabled" : ""}>
            Start (${plural(sessionSize, deck().noun, deck().unit)})
          </button>
        </div>
        ${emptyMsg ? `<div class="error">${emptyMsg}</div>` : ""}
      </div>

      <div class="panel">
        <h2>Your progress</h2>
        <div class="progress-bar"><div class="progress-fill good" style="width:${pct}%"></div></div>
        <div class="results-grid three">
          <div class="stat-box"><div class="num" style="color:var(--good)">${mastered}</div><div class="label">Mastered</div></div>
          <div class="stat-box"><div class="num">${seen - mastered}</div><div class="label">Learning</div></div>
          <div class="stat-box"><div class="num" style="color:var(--muted)">${items.length - seen}</div><div class="label">Not seen</div></div>
        </div>
        <p class="note">Progress is saved in this browser only. Export it to move it to another browser or device. The file holds both Flashcards and Acronyms.</p>
        <div class="toolbar no-margin">
          <button id="btn-export">Export progress</button>
          <button id="btn-import">Import progress</button>
          <button id="btn-reset" class="danger">Reset ${deck().title} progress</button>
          <input type="file" id="file-import" accept="application/json,.json" hidden>
        </div>
      </div>
    `;

    app.querySelectorAll('input[name="flash-mode"]').forEach((r) =>
      r.addEventListener("change", (e) => {
        deck().mode = e.target.value;
        renderFlashSetup();
      })
    );

    app.querySelectorAll("[data-batch]").forEach((b) =>
      b.addEventListener("click", () => {
        state.flashBatch = Number(b.getAttribute("data-batch"));
        renderFlashSetup();
      })
    );

    app.querySelectorAll("[data-priority]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = b.getAttribute("data-priority");
        if (!p) deck().priorities.clear();
        else if (!deck().priorities.delete(p)) deck().priorities.add(p);
        savePriorities();
        renderFlashSetup();
      })
    );

    if (deck().mode === "sections") wireSectionPicker(groups, allNames);

    document.getElementById("btn-home").addEventListener("click", renderHome);

    document.getElementById("chk-flash-shuffle").addEventListener("change", (e) => {
      state.flashShuffle = e.target.checked;
    });

    document.getElementById("btn-flash-start").addEventListener("click", () => {
      startFlash(pickBatch());
    });

    document.getElementById("btn-export").addEventListener("click", exportProgress);
    const fileInput = document.getElementById("file-import");
    document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      if (fileInput.files[0]) importProgress(fileInput.files[0]);
    });
    document.getElementById("btn-reset").addEventListener("click", () => {
      if (!confirm(`Reset all ${deck().title} progress? This can't be undone. Export first if you want a backup.`)) return;
      progress[state.deck] = {};
      saveProgress();
      renderFlashSetup();
    });
  }

  function wireSectionPicker(groups, allNames) {
    // Remember which domains are expanded so re-renders don't collapse them
    app.querySelectorAll("details.domain-details").forEach((d) => {
      d.addEventListener("toggle", () => {
        if (!state.flashOpenDomains) state.flashOpenDomains = new Set();
        const domain = d.getAttribute("data-domain");
        if (d.open) state.flashOpenDomains.add(domain);
        else state.flashOpenDomains.delete(domain);
      });
    });

    wireObjectiveBoxes("data-flash-objective", allNames, deck().selected, () => {
      saveFlashSelection();
      renderFlashSetup();
    });

    app.querySelectorAll("input[data-flash-domain]").forEach((cb) => {
      if (cb.hasAttribute("data-partial")) cb.indeterminate = true;
      // Clicking the checkbox inside <summary> shouldn't toggle the details open/closed
      cb.addEventListener("click", (e) => e.stopPropagation());
      cb.addEventListener("change", (e) => {
        const names = groups.get(e.target.getAttribute("data-flash-domain"));
        names.forEach((n) => (e.target.checked ? deck().selected.add(n) : deck().selected.delete(n)));
        saveFlashSelection();
        renderFlashSetup();
      });
    });

    app.querySelectorAll("input[data-flash-section]").forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const name = e.target.getAttribute("data-flash-section");
        if (e.target.checked) deck().selected.add(name);
        else deck().selected.delete(name);
        saveFlashSelection();
        renderFlashSetup();
      });
    });

    document.getElementById("btn-flash-all").addEventListener("click", () => {
      const allSelected = allNames.every((n) => deck().selected.has(n));
      if (allSelected) deck().selected.clear();
      else allNames.forEach((n) => deck().selected.add(n));
      saveFlashSelection();
      renderFlashSetup();
    });
  }

  function exportProgress() {
    const payload = { app: "secplus-study", version: 1, exportedAt: new Date().toISOString(), progress };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `secplus-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try {
        parsed = JSON.parse(reader.result);
      } catch (e) {
        alert("That file isn't valid JSON.");
        return;
      }
      const incoming = parsed && plainObject(parsed.progress);
      if (!incoming || (!incoming.cards && !incoming.acronyms)) {
        alert("That file doesn't look like a progress export from this app.");
        return;
      }
      const num = (v) => (Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0);
      const clean = { cards: {}, acronyms: {} };
      let total = 0;
      for (const key of Object.keys(clean)) {
        deckItems(key);
        for (const [id, s] of Object.entries(plainObject(incoming[key]))) {
          if (!DECKS[key].byId.has(id) || !s || typeof s !== "object") continue;
          clean[key][id] = {
            timesCorrect: num(s.timesCorrect),
            timesMissed: num(s.timesMissed),
            timesStruggled: num(s.timesStruggled),
            consecutiveCorrect: num(s.consecutiveCorrect),
            mastered: s.mastered === true,
          };
          total++;
        }
      }
      if (!confirm(`Replace your current Flashcards and Acronyms progress with ${plural(total, "card", "cards")} from this file?`)) return;
      progress = clean;
      saveProgress();
      renderFlashSetup();
    };
    reader.readAsText(file);
  }

  // ---------- flashcards: card screen ----------

  function revealFlash() {
    if (state.screen !== "flash" || state.flash.revealed) return;
    state.flash.revealed = true;
    renderFlash();
  }

  function showHint() {
    const s = state.flash;
    if (state.screen !== "flash" || s.revealed || s.hinted || !itemById(s.queue[0]).hook) return;
    s.hinted = true;
    renderFlash();
  }

  function gradeFlash(result) {
    const s = state.flash;
    if (state.screen !== "flash" || !s.revealed || s.queue.length === 0) return;

    const id = s.queue[0];
    const stat = mutableStat(id);

    // Snapshot for one-step undo
    s.undo = {
      queue: s.queue.slice(),
      perCard: JSON.parse(JSON.stringify(s.perCard)),
      masteredIds: s.masteredIds.slice(),
      attempts: s.attempts,
      id,
      stat: progress[state.deck][id] ? { ...progress[state.deck][id] } : null,
    };

    s.queue.shift();
    s.attempts++;
    const pc = (s.perCard[id] = s.perCard[id] || { missed: 0, struggled: 0, got: 0 });

    if (result === "got") {
      pc.got++;
      stat.timesCorrect++;
      stat.consecutiveCorrect++;
      stat.mastered = true;
      s.masteredIds.push(id);
    } else {
      if (result === "missed") {
        pc.missed++;
        stat.timesMissed++;
      } else {
        pc.struggled++;
        stat.timesStruggled++;
      }
      stat.consecutiveCorrect = 0;
      stat.mastered = false;
      s.queue.splice(Math.min(REINSERT[result], s.queue.length), 0, id);
    }

    saveProgress();
    s.revealed = false;
    s.hinted = false;
    if (s.queue.length === 0) renderFlashResults();
    else renderFlash();
  }

  function undoFlash() {
    const s = state.flash;
    if (!s || !s.undo || (state.screen !== "flash" && state.screen !== "flash-results")) return;
    const u = s.undo;
    s.queue = u.queue;
    s.perCard = u.perCard;
    s.masteredIds = u.masteredIds;
    s.attempts = u.attempts;
    if (u.stat) progress[state.deck][u.id] = u.stat;
    else delete progress[state.deck][u.id];
    saveProgress();
    s.undo = null;
    s.revealed = true; // back on the graded card with its answer showing
    state.screen = "flash";
    renderFlash();
  }

  function renderFlash() {
    state.screen = "flash";
    const s = state.flash;
    const item = itemById(s.queue[0]);
    const total = s.cards.length;
    const masteredCount = s.masteredIds.length;
    const pct = Math.round((masteredCount / total) * 100);

    const isAcronym = state.deck === "acronyms";
    const location =
      objectiveOf(item.section) === item.section
        ? escapeHtml(item.section)
        : `${escapeHtml(objectiveLabel(item.section))} &rsaquo; ${escapeHtml(sectionTitle(item.section))}`;
    const where = [location, pageLabel(item.page)].filter(Boolean).join(" &middot; ");

    // Memory hook: offered as a hint before reveal, and always shown with the answer
    const hook = isAcronym && item.hook ? item.hook : null;
    const hookHtml = hook
      ? `<div class="memory-hook">
           <div class="memory-hook-type">${escapeHtml(HOOK_TYPES[hook.type] || "Memory hook")}</div>
           <div>${escapeHtml(hook.text)}</div>
         </div>`
      : "";

    // Acronym cards hide the section until reveal so it doesn't give the answer away
    const answerBody = isAcronym
      ? `<div class="acronym-stands">${escapeHtml(item.a)}</div>
         <div class="acronym-detail">${escapeHtml(item.detail || "")}</div>
         ${hookHtml}
         <div class="page-ref">Found in: ${where}</div>`
      : `${escapeHtml(item.a)}${item.page ? `<div class="page-ref">${pageLabel(item.page)}</div>` : ""}`;

    const answerHtml = s.revealed
      ? `<div class="flash-answer">${answerBody}</div>
         <div class="flash-actions three">
           <button class="grade bad" id="btn-missed">Missed it</button>
           <button class="grade warn" id="btn-struggled">Struggled</button>
           <button class="grade good" id="btn-got">Got it</button>
         </div>`
      : `${s.hinted ? hookHtml : ""}
         <div class="flash-actions">
           ${hook && !s.hinted ? `<button id="btn-hint" title="Shortcut: H">Show hint</button>` : ""}
           <button class="primary" id="btn-reveal">${deck().revealLabel}</button>
         </div>`;

    // Upcoming acronyms are short enough to preview; flashcard questions aren't
    let upcomingHtml = "";
    if (isAcronym) {
      const next = s.queue.slice(1, 1 + UPCOMING_SHOWN);
      const extra = s.queue.length - 1 - next.length;
      upcomingHtml = `
        <div class="panel upcoming">
          <div class="upcoming-title">Up next</div>
          <div class="chips">
            ${next.length
              ? next.map((id) => `<span class="chip">${escapeHtml(itemById(id).q)}</span>`).join("") +
                (extra > 0 ? `<span class="chip more">+${extra}</span>` : "")
              : `<span class="note">This is the last one.</span>`}
          </div>
        </div>`;
    }

    app.innerHTML = `
      <div class="quiz-header">
        <span>${plural(s.attempts, "attempt", "attempts")} &middot; ${s.queue.length} left in the queue</span>
        <span>Mastered ${masteredCount} of ${total}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill good" style="width:${pct}%"></div></div>

      <div class="panel flash-card">
        <div class="question-domain">${isAcronym ? `${escapeHtml(item.domain)} &middot; What does this stand for?` : location}</div>
        <div class="flash-question${isAcronym ? " acronym-question" : ""}">${escapeHtml(item.q)}</div>
        ${item.priority !== NO_PRIORITY
          ? `<div class="priority-row"><span class="priority-badge ${item.priority.toLowerCase()}">${item.priority} priority</span></div>`
          : ""}
        ${answerHtml}
      </div>
      ${upcomingHtml}
      <div class="session-actions">
        <button class="link" id="btn-flash-undo" ${s.undo ? "" : "disabled"}>Undo last answer</button>
        <button class="link" id="btn-flash-restart">Restart session</button>
        <button class="link" id="btn-flash-quit">End session &amp; see results</button>
      </div>
    `;

    if (s.revealed) {
      document.getElementById("btn-got").addEventListener("click", () => gradeFlash("got"));
      document.getElementById("btn-struggled").addEventListener("click", () => gradeFlash("struggled"));
      document.getElementById("btn-missed").addEventListener("click", () => gradeFlash("missed"));
    } else {
      document.getElementById("btn-reveal").addEventListener("click", revealFlash);
      const hintBtn = document.getElementById("btn-hint");
      if (hintBtn) hintBtn.addEventListener("click", showHint);
    }

    document.getElementById("btn-flash-undo").addEventListener("click", undoFlash);
    document.getElementById("btn-flash-restart").addEventListener("click", () => {
      if (s.attempts === 0 || confirm("Restart this session? You'll go through all of the same cards again, including the ones you got. Saved progress is kept.")) {
        startFlash(state.flashShuffle ? shuffle(s.cards) : s.cards);
      }
    });
    document.getElementById("btn-flash-quit").addEventListener("click", renderFlashResults);
  }

  // ---------- flashcards: results screen ----------

  function renderFlashResults() {
    state.screen = "flash-results";
    const s = state.flash;
    const total = s.cards.length;
    const masteredCount = s.masteredIds.length;
    const complete = s.queue.length === 0;
    let missed = 0;
    let struggled = 0;
    for (const pc of Object.values(s.perCard)) {
      missed += pc.missed;
      struggled += pc.struggled;
    }

    const score = (pc) => 2 * pc.missed + pc.struggled;
    const hardest = Object.entries(s.perCard)
      .filter(([, pc]) => score(pc) > 0)
      .sort(([, a], [, b]) => score(b) - score(a))
      .map(([id, pc]) => ({ item: itemById(id), pc }));

    let reviewHtml = "";
    if (hardest.length > 0) {
      reviewHtml = `<details class="review-details" open>
        <summary>Hardest ${hardest.length === 1 ? deck().noun : deck().unit} this session (${hardest.length})</summary>`;
      for (const { item: it, pc } of hardest) {
        const bits = [];
        if (pc.missed) bits.push(`missed ${pc.missed}&times;`);
        if (pc.struggled) bits.push(`struggled ${pc.struggled}&times;`);
        reviewHtml += `
          <div class="review-item wrong">
            <div class="review-q">${escapeHtml(it.q)}</div>
            <div class="review-line correct-answer">${escapeHtml(it.a)}</div>
            ${it.detail ? `<div class="review-line">${escapeHtml(it.detail)}</div>` : ""}
            <div class="review-line">${[bits.join(", "), escapeHtml(it.section), pageLabel(it.page)].filter(Boolean).join(" &middot; ")}</div>
          </div>`;
      }
      reviewHtml += `</details>`;
    }

    const Unit = deck().title === "Acronyms" ? "Acronyms" : "Cards";

    app.innerHTML = `
      <h1>${deck().title}: ${complete ? "Session Complete" : "Session Ended"}</h1>
      <div class="panel">
        <div class="results-score ${complete ? "pass" : "fail"}">${masteredCount} / ${total}</div>
        <div class="results-sub">${complete
          ? `You got every ${deck().noun}. They're mastered and won't come up in your next review.`
          : `${deck().unit} mastered before you ended the session (${s.queue.length} still in the queue).`}</div>
        <div class="results-grid three">
          <div class="stat-box"><div class="num">${s.attempts}</div><div class="label">Attempts</div></div>
          <div class="stat-box"><div class="num" style="color:var(--bad)">${missed}</div><div class="label">Missed</div></div>
          <div class="stat-box"><div class="num" style="color:var(--warn)">${struggled}</div><div class="label">Struggled</div></div>
        </div>
        ${reviewHtml}
        <div class="controls-row">
          ${!complete ? `<button class="primary" id="btn-flash-resume">Resume Session</button>` : ""}
          <button ${complete ? 'class="primary"' : ""} id="btn-flash-next">Study Another Batch</button>
          ${hardest.length > 0 ? `<button id="btn-flash-hardest">Study Hardest ${Unit} (${hardest.length})</button>` : ""}
          <button id="btn-flash-repeat">Repeat These ${Unit}</button>
          <button id="btn-flash-sections">Change What to Study</button>
          <button id="btn-home">Home</button>
        </div>
      </div>
    `;

    const resume = document.getElementById("btn-flash-resume");
    if (resume) resume.addEventListener("click", renderFlash);
    document.getElementById("btn-flash-next").addEventListener("click", () => {
      const batch = pickBatch();
      if (batch.length) startFlash(batch);
      else renderFlashSetup();
    });
    const hardestBtn = document.getElementById("btn-flash-hardest");
    if (hardestBtn) {
      const items = hardest.map((h) => h.item);
      hardestBtn.addEventListener("click", () => startFlash(state.flashShuffle ? shuffle(items) : items));
    }
    document.getElementById("btn-flash-repeat").addEventListener("click", () =>
      startFlash(state.flashShuffle ? shuffle(s.cards) : s.cards)
    );
    document.getElementById("btn-flash-sections").addEventListener("click", renderFlashSetup);
    document.getElementById("btn-home").addEventListener("click", renderHome);
  }

  // Keyboard shortcuts on the flashcard screen:
  // Space/Enter = reveal, H = hint (acronyms), 1 = got it, 2 = missed it, 3 = struggled, U = undo
  document.addEventListener("keydown", (e) => {
    if (state.screen !== "flash" || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (!state.flash.revealed && (e.key === " " || e.key === "Enter")) {
      e.preventDefault();
      revealFlash();
    } else if (!state.flash.revealed && (e.key === "h" || e.key === "H")) {
      showHint();
    } else if (state.flash.revealed && e.key === "1") {
      gradeFlash("got");
    } else if (state.flash.revealed && e.key === "2") {
      gradeFlash("missed");
    } else if (state.flash.revealed && e.key === "3") {
      gradeFlash("struggled");
    } else if (e.key === "u" || e.key === "U") {
      undoFlash();
    }
  });

  // ---------- boot ----------

  if (!window.QUIZ_DATA || !window.FLASHCARD_DATA || !window.ACRONYM_DATA) {
    app.innerHTML = `<div class="panel error">Could not find questions-data.js, flashcards-data.js, or acronyms-data.js. Run "python build_data.py" to generate them from Questions.json, Flashcards.json, and Acronyms.json.</div>`;
  } else {
    renderHome();
  }
})();
