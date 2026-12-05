// ChemSheet Studio — Unified Multi-Chapter Controller (บทที่ 4 & บทที่ 5), Quick-Jump Popup & Local PDF Export

(function () {
  const CHAPTERS = window.CHEM_CHAPTERS || {};

  const CHAPTER_META = {
    ch4: {
      id: "ch4",
      number: 4,
      shortName: "บทที่ 4: โมลและสูตรเคมี",
      pageTitle: "ChemSheet Studio — แบบฝึกหัดเคมี ม.4 บทที่ 4 โมลและสูตรเคมี",
      brandSub: "เคมี ม.4 • บทที่ 4 โมลและสูตรเคมี",
      pdfFilenamePrefix: "เคมี_ม4_บทที่4_โมลและสูตรเคมี",
      defaultSet: "new",
      setOrder: ["new", "original"],
      setButtons: {
        new: {
          label: "ชุดแบบฝึกหัดใหม่",
          hint: "โจทย์ใหม่ครบทุกหัวข้อตามรูปแบบไฟล์ เคมี (1).pdf เหมาะสำหรับฝึกทำและสอนพิเศษ",
          fileTag: "ชุดใหม่"
        },
        original: {
          label: "ชุดต้นฉบับ PDF",
          hint: "โจทย์จากเอกสารต้นฉบับ เคมี (1).pdf พิมพ์ใหม่สะอาดด้วย LaTeX พร้อมแก้ไขเฉลยถูกต้องครบทุกข้อ",
          fileTag: "ชุดต้นฉบับ"
        }
      },
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาเคมี",
        docOrg: "ชุดแบบฝึกหัดเสริมทักษะ • เรียงตามลำดับหัวข้อ",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 | บทที่ 4 เรื่อง โมลและสูตรเคมี"
      }
    },
    ch5: {
      id: "ch5",
      number: 5,
      shortName: "บทที่ 5: สารละลาย",
      pageTitle: "ChemSheet Studio — แบบฝึกหัดเคมี ม.4 บทที่ 5 สารละลาย",
      brandSub: "เคมี ม.4 • บทที่ 5 สารละลาย",
      pdfFilenamePrefix: "เคมี_ม4_บทที่5_สารละลาย",
      defaultSet: "practice",
      setOrder: ["practice", "exam"],
      setButtons: {
        practice: {
          label: "ชุดพื้นฐาน สสวท.",
          hint: "โจทย์พื้นฐานเรียงตามลำดับหลักสูตร สสวท. ม.4 ภาคเรียนที่ 2 ครบทุกหัวข้อบทที่ 5",
          fileTag: "ชุดพื้นฐาน"
        },
        exam: {
          label: "ชุดติวสอบประยุกต์",
          hint: "โจทย์ประยุกต์ แปลงหน่วยความเข้มข้น กรดเข้มข้น และแนวข้อสอบเคมี ม.4 / A-Level",
          fileTag: "ชุดติวสอบ"
        }
      },
      defaults: {
        docTitle: "เอกสารประกอบการเรียนวิชาเคมี",
        docOrg: "ชุดแบบฝึกหัดเสริมทักษะ • หลักสูตร สสวท. ม.4 เทอม 2",
        docSub: "ชั้นมัธยมศึกษาปีที่ 4 | บทที่ 5 เรื่อง สารละลาย"
      }
    }
  };

  function getChapterData(chapterId) {
    return CHAPTERS[chapterId] || { sections: [], sets: {} };
  }

  function getChapterMeta(chapterId) {
    return CHAPTER_META[chapterId] || CHAPTER_META.ch4;
  }

  function createChapterState(chapterId) {
    const meta = getChapterMeta(chapterId);
    const data = getChapterData(chapterId);
    const sections = data.sections || [];
    return {
      activeSet: meta.defaultSet,
      selectedTopics: sections.map((s) => s.id),
      showNotes: true,
      showProblems: true,
      showLines: true,
      showSolutions: false,
      pageBreakTopics: false,
      showStudentBar: true,
      docTitle: meta.defaults.docTitle,
      docOrg: meta.defaults.docOrg,
      docSub: meta.defaults.docSub
    };
  }

  // Independent per-chapter state store
  const chapterStates = {
    ch4: createChapterState("ch4"),
    ch5: createChapterState("ch5")
  };

  let activeChapter = "ch4";
  let printMode = false;
  let serverPdfAvailable = false;
  let quickJumpOpen = false;
  let quickJumpViewChapter = "ch4";
  let activeScrollSectionId = "";
  let scrollSpyObserver = null;
  let jumpHighlightTimer = null;

  function getState(chapterId = activeChapter) {
    return chapterStates[chapterId] || chapterStates.ch4;
  }

  // Hydrate state from URL query params (used for chapter windows & headless Chrome PDF renderer)
  function loadStateFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const requestedChapter = params.get("chapter");
    if (requestedChapter && CHAPTER_META[requestedChapter] && CHAPTERS[requestedChapter]) {
      activeChapter = requestedChapter;
    }
    quickJumpViewChapter = activeChapter;

    if (params.get("printMode") === "1") {
      printMode = true;
      document.body.classList.add("print-mode");
    }

    const st = getState();
    const data = getChapterData(activeChapter);

    if (params.has("set") && data.sets && data.sets[params.get("set")]) {
      st.activeSet = params.get("set");
    }
    if (params.has("topics")) {
      const validIds = new Set((data.sections || []).map((s) => s.id));
      const list = params
        .get("topics")
        .split(",")
        .filter((id) => Boolean(id) && validIds.has(id));
      if (list.length > 0) st.selectedTopics = list;
    }
    if (params.has("notes")) st.showNotes = params.get("notes") === "1";
    if (params.has("problems")) st.showProblems = params.get("problems") === "1";
    if (params.has("lines")) st.showLines = params.get("lines") === "1";
    if (params.has("solutions")) st.showSolutions = params.get("solutions") === "1";
    if (params.has("pageBreak")) st.pageBreakTopics = params.get("pageBreak") === "1";
    if (params.has("studentBar")) st.showStudentBar = params.get("studentBar") === "1";
    if (params.has("title")) st.docTitle = params.get("title");
    if (params.has("org")) st.docOrg = params.get("org");
    if (params.has("sub")) st.docSub = params.get("sub");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildAnswerLines(count, st) {
    if (!st.showLines || st.showSolutions || !count) return "";
    let html = '<div class="answer-lines">';
    for (let i = 0; i < count; i++) {
      html += '<div class="answer-line"></div>';
    }
    html += "</div>";
    return html;
  }

  function renderProblem(p, st) {
    const badgeHtml = p.badge ? `<span class="problem-badge">${escapeHtml(p.badge)}</span>` : "";

    if (p.type === "inline-list") {
      const colClass = p.cols === 1 ? " single-col" : "";
      const itemsHtml = p.items
        .map((it) => {
          const rightPart = st.showSolutions
            ? `<span class="inline-item-sol">${it.answer}</span>`
            : `<span class="inline-item-blank"></span>`;
          return `<div class="inline-list-item"><span class="inline-item-label">${it.label}</span>${rightPart}</div>`;
        })
        .join("");

      return `
        <div class="problem-card">
          <div class="problem-prompt">
            <span class="problem-num">${p.num}.</span>
            <div>${badgeHtml}${p.prompt}</div>
          </div>
          <div class="inline-list-grid${colClass}">${itemsHtml}</div>
        </div>
      `;
    }

    if (p.type === "sub-calc") {
      const subsHtml = p.subItems
        .map((sub) => {
          const solHtml = st.showSolutions
            ? `<div class="solution-box"><span class="sol-tag">เฉลย</span><div>${sub.solution}</div></div>`
            : buildAnswerLines(sub.lines || 2, st);
          return `
            <div class="sub-calc-item">
              <div class="sub-calc-label">${sub.label}</div>
              ${solHtml}
            </div>
          `;
        })
        .join("");

      return `
        <div class="problem-card">
          <div class="problem-prompt">
            <span class="problem-num">${p.num}.</span>
            <div>${badgeHtml}${p.prompt}</div>
          </div>
          <div class="sub-calc-list">${subsHtml}</div>
        </div>
      `;
    }

    if (p.type === "fill-table") {
      const thHtml = p.headers.map((h) => `<th>${h}</th>`).join("");
      const trHtml = p.rows
        .map((row) => {
          const tds = row
            .map((cell) => {
              if (cell.given) return `<td>${cell.text}</td>`;
              if (st.showSolutions) return `<td class="cell-sol">${cell.text}</td>`;
              return `<td></td>`;
            })
            .join("");
          return `<tr>${tds}</tr>`;
        })
        .join("");

      return `
        <div class="problem-card">
          <div class="problem-prompt">
            <span class="problem-num">${p.num}.</span>
            <div>${badgeHtml}${p.prompt}</div>
          </div>
          <table class="exercise-table">
            <thead><tr>${thHtml}</tr></thead>
            <tbody>${trHtml}</tbody>
          </table>
        </div>
      `;
    }

    if (p.type === "exp-table-calc") {
      const thHtml = p.headers.map((h) => `<th>${h}</th>`).join("");
      const trHtml = p.rows
        .map((row) => {
          const tds = row
            .map((cell) => {
              if (cell.given) return `<td>${cell.text}</td>`;
              if (st.showSolutions) return `<td class="cell-sol">${cell.text}</td>`;
              return `<td></td>`;
            })
            .join("");
          return `<tr>${tds}</tr>`;
        })
        .join("");

      const subsHtml = p.subItems
        .map((sub) => {
          const solHtml = st.showSolutions
            ? `<div class="solution-box"><span class="sol-tag">เฉลย</span><div>${sub.solution}</div></div>`
            : buildAnswerLines(sub.lines || 2, st);
          return `
            <div class="sub-calc-item">
              <div class="sub-calc-label">${sub.label}</div>
              ${solHtml}
            </div>
          `;
        })
        .join("");

      return `
        <div class="problem-card">
          <div class="problem-prompt">
            <span class="problem-num">${p.num}.</span>
            <div>${badgeHtml}${p.prompt}</div>
          </div>
          <table class="exercise-table">
            <thead><tr>${thHtml}</tr></thead>
            <tbody>${trHtml}</tbody>
          </table>
          <div class="sub-calc-list">${subsHtml}</div>
        </div>
      `;
    }

    if (p.type === "mcq") {
      const choicesHtml = p.choices.map((c) => `<div>${c}</div>`).join("");
      const solHtml = st.showSolutions
        ? `<div class="solution-box"><span class="sol-tag">เฉลยและวิธีทำ</span><div>${p.solution}</div></div>`
        : buildAnswerLines(p.lines || 3, st);

      return `
        <div class="problem-card">
          <div class="problem-prompt">
            <span class="problem-num">${p.num}.</span>
            <div>${badgeHtml}${p.prompt}</div>
          </div>
          <div class="mcq-grid">${choicesHtml}</div>
          ${solHtml}
        </div>
      `;
    }

    // Default: standard calculation problem ("calc")
    const solHtml = st.showSolutions
      ? `<div class="solution-box"><span class="sol-tag">เฉลยและวิธีทำ</span><div>${p.solution}</div></div>`
      : buildAnswerLines(p.lines || 4, st);

    return `
      <div class="problem-card">
        <div class="problem-prompt">
          <span class="problem-num">${p.num}.</span>
          <div>${badgeHtml}${p.prompt}</div>
        </div>
        ${solHtml}
      </div>
    `;
  }

  function renderWorksheet() {
    const root = document.getElementById("worksheetRoot");
    if (!root) return;

    const st = getState();
    const meta = getChapterMeta(activeChapter);
    const data = getChapterData(activeChapter);
    const sections = data.sections || [];
    const sets = data.sets || {};
    const activeSetObj = sets[st.activeSet] || sets[meta.defaultSet] || Object.values(sets)[0];
    const selectedSections = sections.filter((s) => st.selectedTopics.includes(s.id));

    let totalProblems = 0;
    selectedSections.forEach((sec) => {
      const setData = activeSetObj && activeSetObj.sections ? activeSetObj.sections[sec.id] : null;
      if (setData && st.showProblems) {
        totalProblems += setData.problems.length;
      }
    });

    const statsEl = document.getElementById("docStats");
    const badgeEl = document.getElementById("activeSetBadge");
    if (statsEl) {
      statsEl.textContent = `${selectedSections.length} หัวข้อ • ${totalProblems} ข้อคำถาม`;
    }
    if (badgeEl && activeSetObj) {
      badgeEl.textContent = activeSetObj.badge;
    }

    const modeRibbonHtml = st.showSolutions
      ? `<div class="doc-mode-ribbon teacher">ฉบับเฉลยละเอียด (Teacher Key)</div>`
      : `<div class="doc-mode-ribbon student">${st.showProblems ? "ฉบับแบบฝึกหัดนักเรียน" : "ฉบับสรุปเนื้อหาและสูตร"}</div>`;

    const subLines = st.docSub
      .split("|")
      .map((s) => `<div>${escapeHtml(s.trim())}</div>`)
      .join("");

    let html = `
      <header class="doc-header-box">
        <div class="doc-header-left">
          <div class="doc-emblem" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1e293b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 3h6M10 3v6.5L5.2 17.8A2 2 0 0 0 6.9 21h10.2a2 2 0 0 0 1.7-3.2L14 9.5V3"/>
              <path d="M7.5 15.5h9"/>
            </svg>
          </div>
          <div>
            <h1 class="doc-title-main">${escapeHtml(st.docTitle)}</h1>
            <p class="doc-title-org">${escapeHtml(st.docOrg)}</p>
          </div>
        </div>
        <div class="doc-header-right">
          ${subLines}
          ${modeRibbonHtml}
        </div>
      </header>
    `;

    if (st.showStudentBar) {
      html += `
        <div class="student-info-bar">
          <span class="student-field grow">ชื่อ–นามสกุล <span class="dotted-fill"></span></span>
          <span class="student-field">ชั้น <span class="dotted-fill short"></span></span>
          <span class="student-field">เลขที่ <span class="dotted-fill short"></span></span>
        </div>
      `;
    }

    if (selectedSections.length === 0) {
      html += `
        <div class="empty-state">
          <h3>ยังไม่ได้เลือกหัวข้อ</h3>
          <p>กรุณาเลือกอย่างน้อย 1 หัวข้อจากแถบด้านซ้าย หรือเปิดแถบ "เลือกเรื่อง" เพื่อข้ามไปหัวข้อที่ต้องการ</p>
        </div>
      `;
    } else {
      selectedSections.forEach((sec, idx) => {
        const setSec = activeSetObj && activeSetObj.sections ? activeSetObj.sections[sec.id] : null;
        const breakClass = st.pageBreakTopics && idx > 0 ? " force-page-break" : "";

        html += `<section class="topic-section${breakClass}" id="sec-${sec.id}" data-topic-id="${sec.id}">`;
        html += `
          <div class="topic-banner">
            <h2>${sec.title}</h2>
            <span class="topic-subtitle">${sec.subtitle}</span>
          </div>
        `;

        if (st.showNotes) {
          html += `
            <div class="notes-card">
              <div class="notes-card-header">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                <span>สรุปเนื้อหาและสมการที่จำเป็น</span>
              </div>
              ${sec.notesHtml}
            </div>
          `;
        }

        if (st.showProblems && setSec) {
          html += `<div class="exercise-block-title">${setSec.exerciseHeading}</div>`;
          html += setSec.problems.map((p) => renderProblem(p, st)).join("");
        }

        html += `</section>`;
      });
    }

    window.__CHEM_RENDER_READY = false;
    root.innerHTML = html;
    renderAllMath(root);

    if (!printMode) {
      if (selectedSections.length > 0) {
        if (!selectedSections.some((s) => s.id === activeScrollSectionId)) {
          setActiveScrollSection(selectedSections[0].id);
        }
      } else {
        setActiveScrollSection("");
      }
      setupScrollSpy();
      renderQuickJumpList();
    }
  }

  // Render KaTeX equations cleanly (waits briefly if deferred KaTeX script is still loading)
  function renderAllMath(container, attempt = 0) {
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
        window.__CHEM_RENDER_READY = true;
      } catch (err) {
        console.error("KaTeX render error:", err);
        window.__CHEM_RENDER_READY = true;
      }
      return;
    }

    if (attempt < 40) {
      setTimeout(() => renderAllMath(container, attempt + 1), 100);
    } else {
      applyOfflineLatexFallback(container);
      window.__CHEM_RENDER_READY = true;
    }
  }

  function applyOfflineLatexFallback(el) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes("$")) nodes.push(n);
    }
    nodes.forEach((node) => {
      const span = document.createElement("span");
      let txt = node.nodeValue;
      txt = txt.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => `<div style="text-align:center;font-weight:600;margin:4px 0;">${prettyFallbackExpr(expr)}</div>`);
      txt = txt.replace(/\$([^$]+?)\$/g, (_, expr) => `<span style="font-weight:500;">${prettyFallbackExpr(expr)}</span>`);
      span.innerHTML = txt;
      node.parentNode.replaceChild(span, node);
    });
  }

  function prettyFallbackExpr(expr) {
    return expr
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, "($1) / ($2)")
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1) / ($2)")
      .replace(/\\times/g, "×")
      .replace(/\\approx/g, "≈")
      .replace(/\\Longrightarrow/g, "⇒")
      .replace(/\\longrightarrow/g, "→")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\mu/g, "μ")
      .replace(/\\circ/g, "°")
      .replace(/\\sum/g, "Σ")
      .replace(/\\div/g, "÷")
      .replace(/\\cdot/g, "·")
      .replace(/\\quad|\\qquad|\\;|\\,/g, " ")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^([0-9+-])/g, "<sup>$1</sup>")
      .replace(/_([0-9])/g, "<sub>$1</sub>");
  }

  // Build Chapter-Specific Exercise Set Switcher
  function buildSetSwitcher() {
    const container = document.getElementById("setSwitcher");
    if (!container) return;

    const meta = getChapterMeta(activeChapter);
    const st = getState();

    container.innerHTML = meta.setOrder
      .map((setKey) => {
        const cfg = meta.setButtons[setKey];
        const activeCls = st.activeSet === setKey ? " active" : "";
        return `<button type="button" class="seg-btn${activeCls}" data-set="${setKey}">${escapeHtml(cfg.label)}</button>`;
      })
      .join("");

    container.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        getState().activeSet = btn.dataset.set;
        syncSidebarControls();
        renderWorksheet();
      });
    });
  }

  // Build Sidebar Topic Checklist
  function buildTopicChecklist() {
    const container = document.getElementById("topicChecklist");
    if (!container) return;

    const st = getState();
    const sections = getChapterData(activeChapter).sections || [];

    container.innerHTML = sections
      .map((sec) => {
        const checked = st.selectedTopics.includes(sec.id) ? "checked" : "";
        return `
          <div class="topic-item">
            <input type="checkbox" data-topic="${sec.id}" ${checked} aria-label="${escapeHtml(sec.shortTitle)}" />
            <button type="button" class="topic-jump" data-jump="${sec.id}">${escapeHtml(sec.shortTitle)}</button>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.topic;
        const curr = getState();
        if (cb.checked) {
          if (!curr.selectedTopics.includes(id)) curr.selectedTopics.push(id);
        } else {
          curr.selectedTopics = curr.selectedTopics.filter((t) => t !== id);
        }
        renderWorksheet();
      });
    });

    container.querySelectorAll(".topic-jump").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToTopic(activeChapter, btn.dataset.jump, { closePopup: false });
      });
    });
  }

  function syncChapterUI() {
    const meta = getChapterMeta(activeChapter);
    document.body.dataset.chapter = activeChapter;
    document.title = meta.pageTitle;

    const brandSub = document.getElementById("brandSub");
    if (brandSub) brandSub.textContent = meta.brandSub;

    document.querySelectorAll(".chapter-pill-group, .sidebar-chapter-row").forEach((el) => {
      el.classList.toggle("active", el.dataset.chapterGroup === activeChapter);
    });
  }

  function syncSidebarControls() {
    const st = getState();
    const meta = getChapterMeta(activeChapter);

    const elNotes = document.getElementById("optShowNotes");
    const elProblems = document.getElementById("optShowProblems");
    const elLines = document.getElementById("optShowLines");
    const elSolutions = document.getElementById("optShowSolutions");
    const elPageBreak = document.getElementById("optPageBreak");
    const elStudentBar = document.getElementById("optStudentBar");

    if (elNotes) elNotes.checked = st.showNotes;
    if (elProblems) elProblems.checked = st.showProblems;
    if (elLines) elLines.checked = st.showLines;
    if (elSolutions) elSolutions.checked = st.showSolutions;
    if (elPageBreak) elPageBreak.checked = st.pageBreakTopics;
    if (elStudentBar) elStudentBar.checked = st.showStudentBar;

    const elTitle = document.getElementById("inputDocTitle");
    const elOrg = document.getElementById("inputDocOrg");
    const elSub = document.getElementById("inputDocSub");
    if (elTitle) elTitle.value = st.docTitle;
    if (elOrg) elOrg.value = st.docOrg;
    if (elSub) elSub.value = st.docSub;

    document.querySelectorAll("#setSwitcher .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.set === st.activeSet);
    });

    const quickSolText = document.getElementById("quickSolText");
    if (quickSolText) {
      quickSolText.textContent = st.showSolutions ? "ซ่อนเฉลย" : "เปิดดูเฉลย";
    }

    const hintEl = document.getElementById("setHintText");
    const activeSetCfg = meta.setButtons[st.activeSet] || meta.setButtons[meta.defaultSet];
    if (hintEl && activeSetCfg) {
      hintEl.textContent = activeSetCfg.hint;
    }

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      const p = btn.dataset.preset;
      let isMatch = false;
      if (p === "student") isMatch = st.showNotes && st.showProblems && st.showLines && !st.showSolutions;
      if (p === "teacher") isMatch = st.showNotes && st.showProblems && st.showSolutions;
      if (p === "notes") isMatch = st.showNotes && !st.showProblems;
      btn.classList.toggle("active", isMatch);
    });
  }

  function switchChapter(chapterId, { pushHistory = true, scrollToTop = true } = {}) {
    if (!CHAPTER_META[chapterId] || !CHAPTERS[chapterId]) return;
    if (chapterId === activeChapter && pushHistory) {
      if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    activeChapter = chapterId;
    quickJumpViewChapter = chapterId;

    if (!printMode && pushHistory && window.history && typeof window.history.pushState === "function") {
      const url = new URL(window.location.href);
      url.searchParams.set("chapter", chapterId);
      window.history.pushState({ chapter: chapterId }, "", url.toString());
    }

    syncChapterUI();
    buildSetSwitcher();
    buildTopicChecklist();
    syncSidebarControls();
    renderWorksheet();

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ---------- Quick-Jump Popup & Scrollspy ----------
  function setActiveScrollSection(sectionId) {
    activeScrollSectionId = sectionId || "";
    const codeEl = document.getElementById("quickJumpCurrentCode");
    if (codeEl) {
      if (activeScrollSectionId) {
        codeEl.textContent = activeScrollSectionId;
      } else {
        const first = (getChapterData(activeChapter).sections || [])[0];
        codeEl.textContent = first ? first.id : "—";
      }
    }

    const listEl = document.getElementById("quickJumpList");
    if (listEl && quickJumpViewChapter === activeChapter) {
      listEl.querySelectorAll(".qj-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.topicId === activeScrollSectionId);
      });
    }
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }

    const sectionEls = Array.from(document.querySelectorAll("#worksheetRoot .topic-section"));
    if (sectionEls.length === 0) return;

    if ("IntersectionObserver" in window) {
      scrollSpyObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            const id = visible[0].target.dataset.topicId;
            if (id) setActiveScrollSection(id);
          }
        },
        {
          rootMargin: "-95px 0px -60% 0px",
          threshold: 0.01
        }
      );

      sectionEls.forEach((el) => scrollSpyObserver.observe(el));
    }
  }

  function renderQuickJumpList() {
    const listEl = document.getElementById("quickJumpList");
    const searchEl = document.getElementById("quickJumpSearch");
    const popoutLink = document.getElementById("quickJumpPopoutLink");
    if (!listEl) return;

    document.querySelectorAll(".qj-ch-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.qjChapter === quickJumpViewChapter);
    });

    if (popoutLink) {
      popoutLink.href = `?chapter=${quickJumpViewChapter}`;
    }

    const data = getChapterData(quickJumpViewChapter);
    const meta = getChapterMeta(quickJumpViewChapter);
    const st = getState(quickJumpViewChapter);
    const sections = data.sections || [];
    const activeSetObj = (data.sets && (data.sets[st.activeSet] || data.sets[meta.defaultSet])) || null;
    const query = (searchEl ? searchEl.value : "").trim().toLowerCase();

    const filtered = sections.filter((sec) => {
      if (!query) return true;
      const haystack = `${sec.id} ${sec.code} ${sec.shortTitle} ${sec.title} ${sec.subtitle}`.toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="qj-empty">ไม่พบหัวข้อที่ตรงกับ "${escapeHtml(query)}"</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((sec) => {
        const isCurrent = quickJumpViewChapter === activeChapter && sec.id === activeScrollSectionId;
        const isSelected = st.selectedTopics.includes(sec.id);
        const setSec = activeSetObj && activeSetObj.sections ? activeSetObj.sections[sec.id] : null;
        const countText = isSelected
          ? `${setSec ? setSec.problems.length : 0} ข้อ`
          : "ซ่อนอยู่";
        const cls = `qj-item${isCurrent ? " active" : ""}${isSelected ? "" : " is-hidden-topic"}`;

        return `
          <button type="button" class="${cls}" data-chapter="${quickJumpViewChapter}" data-topic-id="${sec.id}" role="listitem">
            <span class="qj-item-code">${escapeHtml(sec.id)}</span>
            <span class="qj-item-body">
              <div class="qj-item-title">${escapeHtml(sec.shortTitle)}</div>
              <div class="qj-item-sub">${escapeHtml(sec.subtitle)}</div>
            </span>
            <span class="qj-item-meta">${escapeHtml(countText)}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".qj-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToTopic(btn.dataset.chapter, btn.dataset.topicId, { closePopup: true });
      });
    });
  }

  function openQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    const searchEl = document.getElementById("quickJumpSearch");
    if (!popup || !fab) return;

    quickJumpOpen = true;
    quickJumpViewChapter = activeChapter;
    if (searchEl) searchEl.value = "";
    renderQuickJumpList();

    popup.classList.add("open");
    popup.setAttribute("aria-hidden", "false");
    fab.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    if (topBtn) {
      topBtn.classList.add("active");
      topBtn.setAttribute("aria-expanded", "true");
    }

    const activeItem = popup.querySelector(".qj-item.active");
    if (activeItem && typeof activeItem.scrollIntoView === "function") {
      activeItem.scrollIntoView({ block: "nearest" });
    }
    if (searchEl) {
      setTimeout(() => searchEl.focus(), 40);
    }
  }

  function closeQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    if (!popup || !fab) return;

    quickJumpOpen = false;
    popup.classList.remove("open");
    popup.setAttribute("aria-hidden", "true");
    fab.classList.remove("open");
    fab.setAttribute("aria-expanded", "false");
    if (topBtn) {
      topBtn.classList.remove("active");
      topBtn.setAttribute("aria-expanded", "false");
    }
  }

  function toggleQuickJump() {
    if (quickJumpOpen) {
      closeQuickJump();
    } else {
      openQuickJump();
    }
  }

  function jumpToTopic(chapterId, topicId, { closePopup = true } = {}) {
    if (chapterId !== activeChapter) {
      switchChapter(chapterId, { pushHistory: true, scrollToTop: false });
    }

    const st = getState(chapterId);
    if (!st.selectedTopics.includes(topicId)) {
      st.selectedTopics.push(topicId);
      buildTopicChecklist();
      renderWorksheet();
      showToast(`เปิดแสดงหัวข้อ ${topicId} แล้ว`);
    }

    const target = document.getElementById(`sec-${topicId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveScrollSection(topicId);

      document.querySelectorAll("#worksheetRoot .topic-section.jump-highlight").forEach((el) => {
        el.classList.remove("jump-highlight");
      });
      void target.offsetWidth;
      target.classList.add("jump-highlight");
      clearTimeout(jumpHighlightTimer);
      jumpHighlightTimer = setTimeout(() => {
        target.classList.remove("jump-highlight");
      }, 1600);
    }

    if (closePopup && quickJumpOpen) {
      closeQuickJump();
    }
  }

  // ---------- Toast & Server Health / PDF Export ----------
  function showToast(message, type = "") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast no-print show ${type}`;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3600);
  }

  async function checkServerHealth() {
    const statusEl = document.getElementById("serverStatus");
    try {
      const res = await fetch("/api/health");
      if (!res.ok) throw new Error("not ok");
      const data = await res.json();
      serverPdfAvailable = Boolean(data.pdfEngine);
      if (statusEl) {
        if (serverPdfAvailable) {
          statusEl.textContent = `● Local PDF Engine พร้อมใช้งาน (${data.browserName})`;
          statusEl.classList.add("ok");
        } else {
          statusEl.textContent = "● พร้อม Export ผ่านเบราว์เซอร์ (Print to PDF)";
        }
      }
    } catch {
      serverPdfAvailable = false;
      if (statusEl) {
        statusEl.textContent = "● โหมดไฟล์โลคอล — ใช้ปุ่มพิมพ์ / Save as PDF";
      }
    }
  }

  async function exportPdf() {
    const st = getState();
    const meta = getChapterMeta(activeChapter);

    if (st.selectedTopics.length === 0) {
      showToast("กรุณาเลือกอย่างน้อย 1 หัวข้อก่อน Export PDF", "error");
      return;
    }

    if (!serverPdfAvailable) {
      window.print();
      return;
    }

    const btn = document.getElementById("btnExportPdf");
    const label = document.getElementById("btnExportLabel");
    if (btn) btn.disabled = true;
    if (label) label.textContent = "กำลังสร้างไฟล์ PDF...";
    showToast("กำลังเรนเดอร์สมการ LaTeX และสร้างไฟล์ A4 PDF...");

    try {
      const payload = {
        chapter: activeChapter,
        set: st.activeSet,
        topics: st.selectedTopics,
        notes: st.showNotes,
        problems: st.showProblems,
        lines: st.showLines,
        solutions: st.showSolutions,
        pageBreak: st.pageBreakTopics,
        studentBar: st.showStudentBar,
        title: st.docTitle,
        org: st.docOrg,
        sub: st.docSub
      };

      const res = await fetch("/api/export-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Export failed");
      }

      const blob = await res.blob();
      const suffix = st.showSolutions ? "เฉลยครู" : st.showProblems ? "แบบฝึกหัด" : "สรุปสูตร";
      const setCfg = meta.setButtons[st.activeSet] || meta.setButtons[meta.defaultSet];
      const setTag = setCfg ? setCfg.fileTag : st.activeSet;
      const filename = `${meta.pdfFilenamePrefix}_${setTag}_${suffix}.pdf`;

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast("Export PDF สำเร็จ! ดาวน์โหลดไฟล์เรียบร้อยแล้ว", "success");
    } catch (err) {
      console.error("PDF export error:", err);
      showToast("ไม่สามารถสร้าง PDF จากเซิร์ฟเวอร์ได้ กำลังเปิดหน้าต่าง Save as PDF...", "error");
      setTimeout(() => window.print(), 500);
    } finally {
      if (btn) btn.disabled = false;
      if (label) label.textContent = "Export เป็น PDF (.pdf)";
    }
  }

  function bindEvents() {
    // Chapter Switcher Buttons (Topbar & Sidebar)
    document.querySelectorAll(".chapter-tab, .sidebar-chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchChapter(btn.dataset.chapter);
      });
    });

    // Browser Back/Forward chapter sync
    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(window.location.search);
      const ch = params.get("chapter") || "ch4";
      if (CHAPTER_META[ch] && CHAPTERS[ch]) {
        switchChapter(ch, { pushHistory: false, scrollToTop: false });
      }
    });

    // Quick Mode Presets
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = getState();
        const preset = btn.dataset.preset;
        if (preset === "student") {
          st.showNotes = true;
          st.showProblems = true;
          st.showLines = true;
          st.showSolutions = false;
          st.showStudentBar = true;
        } else if (preset === "teacher") {
          st.showNotes = true;
          st.showProblems = true;
          st.showLines = false;
          st.showSolutions = true;
          st.showStudentBar = false;
        } else if (preset === "notes") {
          st.showNotes = true;
          st.showProblems = false;
          st.showLines = false;
          st.showSolutions = false;
          st.showStudentBar = false;
        }
        syncSidebarControls();
        renderWorksheet();
      });
    });

    // Option Checkboxes
    const bindToggle = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", () => {
        getState()[key] = el.checked;
        syncSidebarControls();
        renderWorksheet();
      });
    };

    bindToggle("optShowNotes", "showNotes");
    bindToggle("optShowProblems", "showProblems");
    bindToggle("optShowLines", "showLines");
    bindToggle("optShowSolutions", "showSolutions");
    bindToggle("optPageBreak", "pageBreakTopics");
    bindToggle("optStudentBar", "showStudentBar");

    // Select All / Clear Topics
    const btnAll = document.getElementById("btnSelectAll");
    const btnNone = document.getElementById("btnSelectNone");
    if (btnAll) {
      btnAll.addEventListener("click", () => {
        const sections = getChapterData(activeChapter).sections || [];
        getState().selectedTopics = sections.map((s) => s.id);
        buildTopicChecklist();
        renderWorksheet();
      });
    }
    if (btnNone) {
      btnNone.addEventListener("click", () => {
        getState().selectedTopics = [];
        buildTopicChecklist();
        renderWorksheet();
      });
    }

    // Header Inputs
    const bindText = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        getState()[key] = el.value;
        renderWorksheet();
      });
    };
    bindText("inputDocTitle", "docTitle");
    bindText("inputDocOrg", "docOrg");
    bindText("inputDocSub", "docSub");

    // Export & Print Buttons
    const btnExport = document.getElementById("btnExportPdf");
    const btnTopExport = document.getElementById("btnTopExport");
    const btnPrint = document.getElementById("btnBrowserPrint");
    const btnQuickSol = document.getElementById("btnQuickToggleSol");

    if (btnExport) btnExport.addEventListener("click", exportPdf);
    if (btnTopExport) btnTopExport.addEventListener("click", exportPdf);
    if (btnPrint) btnPrint.addEventListener("click", () => window.print());
    if (btnQuickSol) {
      btnQuickSol.addEventListener("click", () => {
        const st = getState();
        st.showSolutions = !st.showSolutions;
        if (st.showSolutions) st.showProblems = true;
        syncSidebarControls();
        renderWorksheet();
      });
    }

    // Quick-Jump Popup Events
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    const closeBtn = document.getElementById("btnCloseQuickJump");
    const searchEl = document.getElementById("quickJumpSearch");
    const scrollTopBtn = document.getElementById("btnScrollTop");
    const widget = document.getElementById("quickJumpWidget");

    if (fab) fab.addEventListener("click", toggleQuickJump);
    if (topBtn) topBtn.addEventListener("click", toggleQuickJump);
    if (closeBtn) closeBtn.addEventListener("click", closeQuickJump);

    document.querySelectorAll(".qj-ch-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        quickJumpViewChapter = tab.dataset.qjChapter;
        renderQuickJumpList();
      });
    });

    if (searchEl) {
      searchEl.addEventListener("input", renderQuickJumpList);
    }

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        closeQuickJump();
      });
    }

    // Click outside popup to close
    document.addEventListener("click", (e) => {
      if (!quickJumpOpen) return;
      const inWidget = widget && widget.contains(e.target);
      const inTopBtn = topBtn && topBtn.contains(e.target);
      if (!inWidget && !inTopBtn) {
        closeQuickJump();
      }
    });

    // Keyboard shortcuts: Escape closes, Ctrl/Cmd + K toggles quick-jump popup
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && quickJumpOpen) {
        closeQuickJump();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleQuickJump();
      }
    });
  }

  // Initialize
  window.addEventListener("DOMContentLoaded", () => {
    loadStateFromQuery();
    syncChapterUI();
    if (!printMode) {
      buildSetSwitcher();
      buildTopicChecklist();
      syncSidebarControls();
      bindEvents();
      checkServerHealth();
    }
    renderWorksheet();
  });
})();
