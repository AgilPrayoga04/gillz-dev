import {
  SITE_META,
  ABOUT_PROFILE,
  CURRENT_FOCUS,
  JOURNEY_TIMELINE,
  PIPELINE_STEPS,
  ECOSYSTEM_LINKS,
  TOOLKIT_GROUPS,
  COMPLETED_PROJECTS,
  ROADMAP_PROJECTS,
  COLLAB_SLOT,
} from "../data/projects.js?v=20261231c";
import { ALBUM_ITEMS } from "../data/album.js?v=20261231c";
import { I18N } from "../data/i18n.js?v=20261231c";
import { iconSvg, getTechIconName, getSocialIconName } from "./icons.js?v=20261231c";

/* ==========================================================================
   Global State & Helpers
   ========================================================================== */
const state = {
  lang: "id", // "id" | "en"
  heroPhase: "problem",
  pipelineIndex: 0,
  workViewMode: "cards", // "cards" | "list"
  roadmapFilter: "all",
  albumViewMode: "spiral", // "spiral" | "grid"
  lightboxIndex: 0,
  lastFocusedEl: null,
};

const ALL_PROJECTS = [...COMPLETED_PROJECTS, ...ROADMAP_PROJECTS];
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function calcProgress(checklist = []) {
  const total = checklist.length;
  if (!total) return { done: 0, total: 0, percent: 0 };
  const done = checklist.filter((item) => item.done).length;
  return { done, total, percent: Math.round((done / total) * 100) };
}

function getStatusBadgeClass(status = "") {
  const key = status.toLowerCase().replace(/\s+/g, "");
  if (key.includes("live") || key.includes("done")) return "status-badge--live";
  if (key.includes("build") || key.includes("show")) return "status-badge--building";
  if (key.includes("design") || key.includes("collab")) return "status-badge--indesign";
  return "status-badge--blueprint";
}

function renderMicroBar(url, label = "Open", copyOverride = null) {
  const safeUrl = escapeHtml(url);
  const safeCopy = escapeHtml(copyOverride || url);
  const cleanLabel = escapeHtml(label.replace(/\s*↗$/, ""));
  const isMailto = String(url).startsWith("mailto:");
  const targetAttr = isMailto ? "" : ' target="_blank" rel="noopener noreferrer"';
  return `
    <div class="micro-bar">
      <button type="button" class="micro-btn" data-copy-btn="${safeCopy}">
        ${iconSvg("copy", "icon-svg icon-svg--xs")}
        <span>Copy</span>
      </button>
      <span class="micro-sep" aria-hidden="true">•</span>
      <a href="${safeUrl}"${targetAttr} class="micro-btn">
        <span>${cleanLabel}</span>
        ${iconSvg("external", "icon-svg icon-svg--xs")}
      </a>
    </div>
  `;
}

function renderTechPill(label, includeDataTool = false) {
  const iconName = getTechIconName(label);
  const attr = includeDataTool ? ` data-tool="${escapeHtml(label)}"` : "";
  return `<span class="tech-pill"${attr}>${iconSvg(iconName, "icon-svg icon-svg--tech")}<span>${escapeHtml(label)}</span></span>`;
}

function hydrateStaticIcons() {
  document.querySelectorAll("[data-icon-slot]").forEach((el) => {
    el.innerHTML = iconSvg(el.dataset.iconSlot, "icon-svg icon-svg--md");
  });
  document.querySelectorAll("[data-icon-prefix]").forEach((el) => {
    el.insertAdjacentHTML("afterbegin", iconSvg(el.dataset.iconPrefix, "icon-svg icon-svg--sm"));
  });
  document.querySelectorAll("[data-icon-suffix]").forEach((el) => {
    el.insertAdjacentHTML("beforeend", iconSvg(el.dataset.iconSuffix, "icon-svg icon-svg--xs"));
  });
}

/* ==========================================================================
   1. HERO: Interactive 3D Isometric System Architecture + Current Focus Strip
   ========================================================================== */
const ISO_NODES = {
  erd: {
    pill: "erd_core.die",
    calloutPos: "translate(318, 78)",
    glowPos: { cx: 300, cy: 172 },
    title: "Core ERD Silicon Die",
    desc: "Pemodelan entitas, DFD & relasi kunci (PK/FK) sebagai fondasi utama sebelum menulis kode.",
  },
  mysql: {
    pill: "mysql_hbm.db",
    calloutPos: "translate(74, 128)",
    glowPos: { cx: 222, cy: 214 },
    title: "MySQL Storage Stack Die",
    desc: "Struktur tabel ternormalisasi 3NF berlapis dengan indeks cepat & validasi anti-double-booking.",
  },
  logic: {
    pill: "php_alu.core",
    calloutPos: "translate(358, 226)",
    glowPos: { cx: 300, cy: 262 },
    title: "PHP & Modular Logic ALU",
    desc: "Inti pemrosesan backend 4-core untuk wizard booking, pembayaran QRIS/COD, dan pelacakan status.",
  },
  webui: {
    pill: "dn360_ui.die",
    calloutPos: "translate(382, 126)",
    glowPos: { cx: 378, cy: 217 },
    title: "DN360 Responsive Web UI Die",
    desc: "Antarmuka ringan mobile-first berbasis HTML5, CSS3 & JS yang cepat di jaringan seluler.",
  },
};

function setupHeroIsometric() {
  const modules = Array.from(document.querySelectorAll("[data-iso-node]"));
  const chips = Array.from(document.querySelectorAll("[data-iso-select]"));
  const callout = document.getElementById("isoCallout");
  const calloutText = document.getElementById("isoCalloutText");
  const readout = document.getElementById("isoReadout");
  const glowPool = document.getElementById("isoGlowPool");
  if (!modules.length) return;

  const selectNode = (key) => {
    const info = ISO_NODES[key];
    if (!info) return;

    modules.forEach((mod) => {
      mod.classList.toggle("is-active", mod.dataset.isoNode === key);
    });
    chips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.isoSelect === key);
    });

    if (callout) callout.setAttribute("transform", info.calloutPos);
    if (calloutText) calloutText.textContent = info.pill;
    if (glowPool) {
      glowPool.setAttribute("cx", String(info.glowPos.cx));
      glowPool.setAttribute("cy", String(info.glowPos.cy));
    }
    if (readout) {
      readout.innerHTML = `<strong>${escapeHtml(info.title)}:</strong> ${escapeHtml(info.desc)}`;
    }
  };

  const nodeOrder = ["erd", "mysql", "logic", "webui"];
  let activeIdx = 0;
  let autoCycleTimer = null;
  let isPaused = false;

  const activateByKey = (key, resetTimer = false) => {
    const idx = nodeOrder.indexOf(key);
    if (idx !== -1) activeIdx = idx;
    selectNode(key);
    if (resetTimer) restartCycle();
  };

  const stopCycle = () => {
    if (autoCycleTimer) {
      clearInterval(autoCycleTimer);
      autoCycleTimer = null;
    }
  };

  const startCycle = () => {
    if (prefersReducedMotion || isPaused) return;
    stopCycle();
    autoCycleTimer = setInterval(() => {
      activeIdx = (activeIdx + 1) % nodeOrder.length;
      selectNode(nodeOrder[activeIdx]);
    }, 2800);
  };

  const restartCycle = () => {
    stopCycle();
    startCycle();
  };

  const stage = modules[0].closest(".iso-stage, .hero-visual, svg");
  if (stage) {
    stage.addEventListener("pointerenter", () => {
      isPaused = true;
      stopCycle();
    });
    stage.addEventListener("pointerleave", () => {
      isPaused = false;
      startCycle();
    });
  }

  modules.forEach((mod) => {
    mod.addEventListener("click", () => activateByKey(mod.dataset.isoNode, true));
    if (isFinePointer) {
      mod.addEventListener("pointerenter", () => activateByKey(mod.dataset.isoNode));
    }
    mod.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateByKey(mod.dataset.isoNode, true);
      }
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => activateByKey(chip.dataset.isoSelect, true));
  });

  selectNode(nodeOrder[0]);
  startCycle();
}

function renderCurrentFocus() {
  const container = document.getElementById("currentFocusStrip");
  if (!container) return;

  container.innerHTML = CURRENT_FOCUS.map(
    (item) => `
      <div class="focus-cell">
        <span class="focus-label">
          ${item.accent === "live" ? '<span class="live-tiny-dot" aria-hidden="true"></span>' : ""}
          ${escapeHtml(item.label)}
        </span>
        <span class="focus-value">${escapeHtml(item.value)}</span>
      </div>
    `
  ).join("");
}

/* ==========================================================================
   1.5 ABOUT, EDUCATION, CV SLOT & ID / EN BILINGUAL SWITCHER
   ========================================================================== */
function renderAboutSection() {
  const summaryEl = document.getElementById("aboutSummaryText");
  const cardsEl = document.getElementById("aboutCards");
  const certsEl = document.getElementById("aboutCerts");
  const isEn = state.lang === "en";

  if (summaryEl) {
    summaryEl.textContent = isEn ? ABOUT_PROFILE.summaryEn : ABOUT_PROFILE.summaryId;
  }

  if (cardsEl) {
    cardsEl.innerHTML = ABOUT_PROFILE.highlights
      .map(
        (item) => `
          <article class="about-card">
            <span class="about-card-label">${escapeHtml(isEn ? item.labelEn : item.labelId)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(isEn ? item.subEn : item.subId)}</p>
          </article>
        `
      )
      .join("");
  }

  if (certsEl && ABOUT_PROFILE.certifications?.length) {
    certsEl.innerHTML = ABOUT_PROFILE.certifications
      .map(
        (cert) => `
          <article class="cert-card">
            <div>
              <div class="cert-top">
                <span class="cert-issuer-wrap">${iconSvg("award", "icon-svg icon-svg--xs")}<span>${escapeHtml(cert.issuer)}</span></span>
                <span>${escapeHtml(cert.date)}</span>
              </div>
              <h4 class="cert-title">${escapeHtml(cert.title)}</h4>
            </div>
            <div class="cert-foot">
              <span>ID: ${escapeHtml(cert.credentialId)}</span>
              <button type="button" class="micro-btn" data-copy-btn="${escapeHtml(cert.credentialId)}">
                ${iconSvg("copy", "icon-svg icon-svg--xs")}
                <span>Copy ID</span>
              </button>
            </div>
          </article>
        `
      )
      .join("");
  }
}

function setupCvDownload() {
  const cvBtn = document.getElementById("downloadCvBtn");
  if (!cvBtn) return;

  cvBtn.addEventListener("click", () => {
    if (SITE_META.cvReady && SITE_META.cvPath) {
      const a = document.createElement("a");
      a.href = SITE_META.cvPath;
      a.download = "CV-Agil-Prayoga.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast(state.lang === "en" ? "Downloading CV PDF..." : "Mengunduh CV PDF...");
    } else {
      showToast(
        state.lang === "en"
          ? "CV PDF coming soon · Reach out via Email / LinkedIn"
          : "CV PDF segera tersedia · Hubungi via Email / LinkedIn"
      );
    }
  });
}

function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "id";
  const dict = I18N[state.lang] || I18N.id;
  document.documentElement.lang = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.dataset.langBtn === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  renderAboutSection();
  renderJourneyTimeline();
  renderCompletedProjects();
  renderRoadmapProjects();
  renderContactDirectory();
  bindCardHoverEffects();
  refreshScrollTriggers();
}

function setupLanguageSwitcher() {
  try {
    const saved = localStorage.getItem("gillz_lang");
    if (saved === "id" || saved === "en") state.lang = saved;
  } catch {
    // Ignore
  }

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.langBtn;
      if (next === state.lang) return;
      try {
        localStorage.setItem("gillz_lang", next);
      } catch {
        // Ignore
      }
      applyLanguage(next);
    });
  });

  applyLanguage(state.lang);
}

function renderJourneyTimeline() {
  const list = document.getElementById("journeyList");
  if (!list || !JOURNEY_TIMELINE?.length) return;
  const isEn = state.lang === "en";

  list.innerHTML = JOURNEY_TIMELINE.map(
    (item, idx) => `
      <li class="journey-step ${idx === 0 ? "is-active is-reached" : ""}" data-journey-step="${idx}">
        <span class="journey-step-dot" aria-hidden="true"></span>
        <div class="journey-step-meta">
          <span class="journey-step-num">${escapeHtml(item.step)}</span>
          <span class="journey-step-period">${escapeHtml(item.period)}</span>
          <span class="journey-step-tag">${escapeHtml(isEn ? item.tagEn : item.tag)}</span>
        </div>
        <h3 class="journey-step-title">${escapeHtml(isEn ? item.titleEn : item.title)}</h3>
        <p class="journey-step-summary">${escapeHtml(isEn ? item.summaryEn : item.summary)}</p>
      </li>
    `
  ).join("");
}

function setupJourneyTimelineScroll() {
  const wrap = document.getElementById("journeyTrackWrap");
  const fill = document.getElementById("journeyRailFill");
  if (!wrap || !fill) return;

  if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
    fill.style.transform = "scaleY(1)";
    wrap.querySelectorAll(".journey-step").forEach((el) => el.classList.add("is-reached"));
    return;
  }

  window.ScrollTrigger.create({
    trigger: wrap,
    start: "top 72%",
    end: "bottom 68%",
    scrub: 0.25,
    onUpdate: (self) => {
      const p = self.progress;
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      const steps = wrap.querySelectorAll(".journey-step");
      const count = steps.length;
      if (!count) return;
      const activeIdx = Math.min(count - 1, Math.floor(p * count));
      steps.forEach((stepEl, i) => {
        const reached = i <= activeIdx || p >= 0.98;
        const active = i === activeIdx;
        stepEl.classList.toggle("is-reached", reached);
        stepEl.classList.toggle("is-active", active);
        if (active) {
          stepEl.setAttribute("aria-current", "step");
        } else {
          stepEl.removeAttribute("aria-current");
        }
      });
    },
  });
}

/* ==========================================================================
   2. INTERACTIVE SYSTEM PIPELINE + SYNCHRONIZED TOOLKIT
   ========================================================================== */
function renderPipelineVisual(type) {
  if (type === "discovery") {
    return `
      <ul class="console-list">
        <li><span>Actor Map: Penyewa · Admin · Owner</span><span class="console-pill console-pill--warm">3 ROLES</span></li>
        <li><span>Core Constraint: Anti-Double-Booking</span><span class="console-pill console-pill--ok">DEFINED</span></li>
      </ul>
    `;
  }
  if (type === "modeling") {
    return `
      <ul class="console-list">
        <li><span>DFD Level 0 → 1 · Activity Diagram</span><span class="console-pill console-pill--warm">VERIFIED</span></li>
        <li><span>Normalisasi 3NF · Index &amp; Foreign Key</span><span class="console-pill console-pill--ok">ERD READY</span></li>
      </ul>
    `;
  }
  if (type === "engineering") {
    return `
      <ul class="console-list">
        <li><span>Figma Component System → Mobile UI</span><span class="console-pill console-pill--warm">RESPONSIVE</span></li>
        <li><span>PHP + MySQL Prepared Validation</span><span class="console-pill console-pill--ok">CLEAN CODE</span></li>
      </ul>
    `;
  }
  return `
    <ul class="console-list">
      <li><span>Device QA: HP Seluler &amp; Desktop</span><span class="console-pill console-pill--ok">PASSED</span></li>
      <li><span>GitHub Docs + @solvatechno Showcase</span><span class="console-pill console-pill--warm">SHIPPED</span></li>
    </ul>
  `;
}

function renderToolkit() {
  const container = document.getElementById("toolkitStrip");
  if (!container) return;

  container.innerHTML = TOOLKIT_GROUPS.map(
    (group) => `
      <div class="toolkit-group">
        <span class="toolkit-label">${escapeHtml(group.category)}</span>
        <div class="toolkit-tags">
          ${group.items.map((item) => renderTechPill(item, true)).join("")}
        </div>
      </div>
    `
  ).join("");
}

function highlightToolkit(tools = []) {
  const toolSet = new Set(tools.map((t) => t.toLowerCase()));
  document.querySelectorAll("#toolkitStrip [data-tool]").forEach((pill) => {
    pill.classList.toggle("is-highlighted", toolSet.has(pill.dataset.tool.toLowerCase()));
  });
}

function setupSystemPipeline() {
  const rail = document.getElementById("pipelineRail");
  const inspector = document.getElementById("pipelineInspector");
  if (!rail || !inspector) return;

  rail.innerHTML = PIPELINE_STEPS.map(
    (item, idx) => `
      <button
        type="button"
        class="pipeline-step-btn ${idx === 0 ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === 0 ? "true" : "false"}"
        data-pipeline-idx="${idx}"
      >
        <span class="pipeline-step-num">${escapeHtml(item.step)}</span>
        <div class="pipeline-step-text">
          <h3>${escapeHtml(item.label)}</h3>
          <p>${escapeHtml(item.shortDesc)}</p>
        </div>
        <span class="pipeline-step-arrow" aria-hidden="true">→</span>
      </button>
    `
  ).join("");

  const selectStep = (idx) => {
    const step = PIPELINE_STEPS[idx];
    if (!step) return;
    state.pipelineIndex = idx;

    rail.querySelectorAll(".pipeline-step-btn").forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    inspector.innerHTML = `
      <div>
        <div class="inspector-top">
          <span class="inspector-file">
            <span class="md-file-dot" aria-hidden="true"></span>
            <span>${escapeHtml(step.artifactFile)}</span>
          </span>
          <span class="mono-muted">STEP ${escapeHtml(step.step)} / 04</span>
        </div>

        <h3 class="inspector-title">${escapeHtml(step.title)}</h3>
        <p class="inspector-summary">${escapeHtml(step.summary)}</p>
      </div>

      <div class="inspector-visual">
        ${renderPipelineVisual(step.visualType)}
      </div>

      <div>
        <span class="toolkit-label">Deliverable Utama</span>
        <ul class="inspector-outputs">
          ${step.outputs.map((out) => `<li>${escapeHtml(out)}</li>`).join("")}
        </ul>
      </div>
    `;

    highlightToolkit(step.tools);
  };

  rail.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pipeline-idx]");
    if (!btn) return;
    selectStep(Number(btn.dataset.pipelineIdx));
  });

  selectStep(0);
}

/* ==========================================================================
   3. PROJECTS & PUBLIC ROADMAP (Cards • List + Floating Hover Preview)
   ========================================================================== */
function renderCompletedProjects() {
  const container = document.getElementById("completedContainer");
  const countEl = document.getElementById("completedCount");
  if (!container) return;

  if (countEl) countEl.textContent = String(COMPLETED_PROJECTS.length).padStart(2, "0");

  const isList = state.workViewMode === "list";
  container.classList.toggle("view-cards", !isList);
  container.classList.toggle("view-list", isList);

  if (isList) {
    container.innerHTML = COMPLETED_PROJECTS.map((project) => {
      const progress = calcProgress(project.checklist);
      return `
        <article class="project-row" data-project-card="${escapeHtml(project.id)}" data-hover-preview="${escapeHtml(project.id)}" tabindex="0" role="button" aria-label="Buka studi kasus ${escapeHtml(project.title)}">
          <span class="row-year">${escapeHtml(project.year)}</span>
          <div class="row-main">
            <h4 class="row-title">${escapeHtml(project.title)}</h4>
            <p class="row-sub">${escapeHtml(project.subtitle)}</p>
          </div>
          <span class="status-badge ${getStatusBadgeClass(project.status)}">${escapeHtml(project.status)}</span>
          <div class="row-progress" aria-label="Progres ${progress.percent}%">
            <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
            <span>${progress.percent}%</span>
          </div>
          <span class="row-action">Studi Kasus .md →</span>
        </article>
      `;
    }).join("");
    return;
  }

  container.innerHTML = COMPLETED_PROJECTS.map((project) => {
    const badgeClass = getStatusBadgeClass(project.status);
    const liveUrl = project.links?.live;
    const githubUrl = project.links?.github;

    return `
      <article class="project-card project-card--featured" data-tilt-card>
        <div class="featured-body">
          <div>
            <div class="featured-top-meta">
              ${project.sticker ? `<span class="retro-sticker">${escapeHtml(project.sticker)}</span>` : ""}
              <span class="status-badge ${badgeClass}">${escapeHtml(project.status)}</span>
              <span class="mono-muted">${escapeHtml(project.year)}</span>
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-summary">${escapeHtml(project.summary)}</p>

            <ul class="featured-highlights">
              ${project.highlights.slice(0, 3).map((hl) => `<li>${escapeHtml(hl)}</li>`).join("")}
            </ul>
          </div>

          <div class="project-tags">
            ${project.techStack.map((tech) => renderTechPill(tech)).join("")}
          </div>

          <div class="featured-actions">
            <button type="button" class="btn-case" data-open-project="${escapeHtml(project.id)}">
              ${iconSvg("markdown", "icon-svg icon-svg--sm")}
              <span>${escapeHtml(I18N[state.lang]?.caseStudyBtn || "Baca Studi Kasus .md")}</span>
              <span aria-hidden="true">→</span>
            </button>
            ${liveUrl ? renderMicroBar(liveUrl, "Live") : ""}
            ${githubUrl ? renderMicroBar(githubUrl, "GitHub") : ""}
          </div>
        </div>

        ${
          project.screenshots?.length
            ? `
        <div class="browser-showcase" data-shot-showcase="${escapeHtml(project.id)}">
          <div class="browser-chrome">
            <div class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="browser-address" data-shot-url>${escapeHtml(project.screenshots[0].urlPath)}</span>
            <span class="browser-live-tag">● LIVE</span>
          </div>

          <a
            href="${escapeHtml(liveUrl || "#")}"
            target="_blank"
            rel="noopener noreferrer"
            class="browser-viewport"
            aria-label="Buka situs live ${escapeHtml(project.title)}"
          >
            <img
              class="browser-shot-img"
              data-shot-img
              src="${escapeHtml(project.screenshots[0].src)}"
              alt="${escapeHtml(project.screenshots[0].alt)}"
              loading="lazy"
            />
            <span class="browser-hover-pill">
              <span>Buka Live Web</span>
              ${iconSvg("external", "icon-svg icon-svg--xs")}
            </span>
          </a>

          ${
            project.screenshots.length > 1
              ? `
          <div class="browser-tabs" role="tablist" aria-label="Ganti tampilan screenshot ${escapeHtml(project.title)}">
            ${project.screenshots
              .map(
                (shot, idx) => `
              <button
                type="button"
                class="browser-tab ${idx === 0 ? "is-active" : ""}"
                role="tab"
                aria-selected="${idx === 0 ? "true" : "false"}"
                data-shot-tab="${idx}"
                data-shot-project="${escapeHtml(project.id)}"
              >
                ${escapeHtml(shot.label)}
              </button>
            `
              )
              .join("")}
          </div>
          `
              : ""
          }
        </div>
        `
            : `
        <div class="featured-visual" aria-hidden="true">
          <div class="preview-topbar">
            <span>${escapeHtml(project.title)}</span>
            <span class="preview-url-pill">${escapeHtml(project.status)}</span>
          </div>
        </div>
        `
        }
      </article>
    `;
  }).join("");
}

function renderRoadmapProjects() {
  const container = document.getElementById("roadmapContainer");
  const countEl = document.getElementById("roadmapCount");
  if (!container) return;

  const filtered =
    state.roadmapFilter === "all"
      ? ROADMAP_PROJECTS
      : ROADMAP_PROJECTS.filter((p) => p.status === state.roadmapFilter);

  if (countEl) countEl.textContent = String(filtered.length).padStart(2, "0");

  const isList = state.workViewMode === "list";
  container.classList.toggle("view-cards", !isList);
  container.classList.toggle("view-list", isList);

  if (!filtered.length) {
    container.innerHTML = `<p class="group-note">Belum ada item roadmap dengan status "${escapeHtml(state.roadmapFilter)}".</p>`;
    return;
  }

  if (isList) {
    container.innerHTML = filtered
      .map((project) => {
        const progress = calcProgress(project.checklist);
        return `
          <article class="project-row" data-project-card="${escapeHtml(project.id)}" data-hover-preview="${escapeHtml(project.id)}" tabindex="0" role="button" aria-label="Buka blueprint ${escapeHtml(project.title)}">
            <span class="row-year">${escapeHtml(project.year)}</span>
            <div class="row-main">
              <h4 class="row-title">${escapeHtml(project.title)}</h4>
              <p class="row-sub">${escapeHtml(project.subtitle)}</p>
            </div>
            <span class="status-badge ${getStatusBadgeClass(project.status)}">${escapeHtml(project.status)}</span>
            <div class="row-progress" aria-label="Progres ${progress.percent}%">
              <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
              <span>${progress.done}/${progress.total} · ${progress.percent}%</span>
            </div>
            <span class="row-action">Buka .md →</span>
          </article>
        `;
      })
      .join("");
    return;
  }

  container.innerHTML = filtered
    .map((project) => {
      const progress = calcProgress(project.checklist);
      return `
        <article
          class="project-card project-card--roadmap"
          data-project-card="${escapeHtml(project.id)}"
          data-tilt-card
          tabindex="0"
          role="button"
          aria-label="Buka blueprint ${escapeHtml(project.title)}"
        >
          <div>
            <div class="roadmap-card-head">
              <span class="status-badge ${getStatusBadgeClass(project.status)}">${escapeHtml(project.status)}</span>
              <span class="roadmap-slug">${escapeHtml(project.slug)}</span>
            </div>
            <h4 class="roadmap-card-title">${escapeHtml(project.title)}</h4>
            <p class="roadmap-card-sub">${escapeHtml(project.subtitle)}</p>
            <p class="roadmap-card-summary">${escapeHtml(project.summary)}</p>
          </div>

          <div class="progress-block">
            <div class="progress-meta">
              <span>Checklist: ${progress.done}/${progress.total}</span>
              <span>${progress.percent}%</span>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${progress.percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-fill" style="width: ${progress.percent}%"></div>
            </div>
          </div>

          <div class="project-tags">
            ${project.techStack.slice(0, 4).map((tech) => renderTechPill(tech)).join("")}
          </div>

          <div class="roadmap-card-foot">
            <span class="roadmap-foot-label">${iconSvg("markdown", "icon-svg icon-svg--sm")}<span>${escapeHtml(I18N[state.lang]?.roadmapOpenBtn || "Buka Blueprint & Checklist")}</span></span>
            <span class="arrow" aria-hidden="true">→</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function setupWorkControls() {
  const cardsBtn = document.getElementById("viewCardsBtn");
  const listBtn = document.getElementById("viewListBtn");
  const hoverPreview = document.getElementById("listHoverPreview");

  try {
    const saved = localStorage.getItem("gillz_work_view");
    if (saved === "cards" || saved === "list") state.workViewMode = saved;
  } catch {
    // Ignore
  }

  const sync = () => {
    cardsBtn?.classList.toggle("is-active", state.workViewMode === "cards");
    listBtn?.classList.toggle("is-active", state.workViewMode === "list");
    cardsBtn?.setAttribute("aria-pressed", String(state.workViewMode === "cards"));
    listBtn?.setAttribute("aria-pressed", String(state.workViewMode === "list"));
    hoverPreview?.classList.remove("is-visible");
    renderCompletedProjects();
    renderRoadmapProjects();
    bindCardHoverEffects();
    refreshScrollTriggers();
  };

  const setMode = (mode) => {
    if (state.workViewMode === mode) return;
    state.workViewMode = mode;
    try {
      localStorage.setItem("gillz_work_view", mode);
    } catch {
      // Ignore
    }
    sync();
  };

  cardsBtn?.addEventListener("click", () => setMode("cards"));
  listBtn?.addEventListener("click", () => setMode("list"));

  const filterWrap = document.getElementById("roadmapFilters");
  filterWrap?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-filter]");
    if (!chip) return;
    state.roadmapFilter = chip.dataset.filter || "all";
    filterWrap.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn === chip);
    });
    renderRoadmapProjects();
    bindCardHoverEffects();
    refreshScrollTriggers();
  });

  sync();
}

function setupListHoverPreview() {
  if (!isFinePointer || prefersReducedMotion) return;
  const preview = document.getElementById("listHoverPreview");
  if (!preview) return;

  let currentId = null;

  document.addEventListener("pointerover", (e) => {
    if (state.workViewMode !== "list") return;
    const row = e.target.closest("[data-hover-preview]");
    if (!row) return;

    const id = row.dataset.hoverPreview;
    if (id !== currentId) {
      currentId = id;
      const project = ALL_PROJECTS.find((p) => p.id === id);
      if (!project) return;
      const progress = calcProgress(project.checklist);
      const firstShot = project.screenshots?.[0];
      preview.innerHTML = `
        ${firstShot ? `<img class="list-preview-img" src="${escapeHtml(firstShot.src)}" alt="${escapeHtml(firstShot.alt)}" />` : ""}
        <span class="status-badge ${getStatusBadgeClass(project.status)}">${escapeHtml(project.status)}</span>
        <h5>${escapeHtml(project.title)}</h5>
        <p>${escapeHtml(project.summary.slice(0, 118))}…</p>
        <div class="progress-track"><div class="progress-fill" style="width:${progress.percent}%"></div></div>
      `;
    }
    preview.classList.add("is-visible");
  });

  document.addEventListener("pointermove", (e) => {
    if (!preview.classList.contains("is-visible")) return;
    const x = Math.min(e.clientX + 24, window.innerWidth - 290);
    const y = Math.max(16, Math.min(e.clientY - 70, window.innerHeight - 190));
    preview.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1)`;
  });

  document.addEventListener("pointerout", (e) => {
    const leavingRow = e.target.closest("[data-hover-preview]");
    const enteringRow = e.relatedTarget?.closest?.("[data-hover-preview]");
    if (leavingRow && !enteringRow) {
      preview.classList.remove("is-visible");
      currentId = null;
    }
  });
}

function renderCollabSlot() {
  const container = document.getElementById("collabContainer");
  if (!container) return;

  container.innerHTML = `
    <div class="collab-card">
      <div class="collab-info">
        <span class="retro-sticker">${escapeHtml(COLLAB_SLOT.badge)}</span>
        <h3>${escapeHtml(COLLAB_SLOT.title)}</h3>
        <p><strong>${escapeHtml(COLLAB_SLOT.subtitle)}</strong> ${escapeHtml(COLLAB_SLOT.description)}</p>
        <div class="collab-tags">
          ${COLLAB_SLOT.tags.map((tag) => `<span class="tech-pill">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </div>

      <a href="#contact" class="btn btn-primary">
        <span>${escapeHtml(COLLAB_SLOT.ctaLabel)}</span>
        <span class="btn-icon-box" aria-hidden="true">→</span>
      </a>
    </div>
  `;
}

/* ==========================================================================
   4. VISUAL ALBUM: INTERACTIVE 3D SPIRAL + GRID + PHOTO LIGHTBOX
   ========================================================================== */
const spiralEngine = {
  angle: 0,
  targetAngle: null,
  velocity: 0,
  autoSpin: !prefersReducedMotion,
  isDragging: false,
  isHovering: false,
  dragMoved: 0,
  lastX: 0,
  tiltX: 0,
  tiltY: 0,
  activeIndex: 0,
  cardEls: [],
  dotEls: [],
  rafId: null,
  lastFrameTime: 0,
};

function renderAlbumSpiralAndGrid() {
  const orbit = document.getElementById("spiralOrbit");
  const dots = document.getElementById("spiralDots");
  const grid = document.getElementById("albumGridWrap");
  if (!orbit || !dots || !grid) return;

  orbit.innerHTML = ALBUM_ITEMS.map(
    (photo, idx) => `
      <figure
        class="spiral-photo-card"
        data-spiral-index="${idx}"
        role="button"
        tabindex="0"
        aria-label="Foto ${escapeHtml(photo.title)} (${escapeHtml(photo.frame)})"
      >
        <img
          class="spiral-photo-img"
          src="${escapeHtml(photo.image)}"
          alt="${escapeHtml(photo.title)}"
          loading="lazy"
          draggable="false"
        />
        <figcaption class="spiral-photo-overlay">
          <div class="photo-overlay-top">
            <span class="photo-frame-pill">${escapeHtml(photo.frame)}</span>
            <span class="photo-tag-pill">${escapeHtml(photo.tag)}</span>
          </div>
          <div class="photo-overlay-bottom">
            <h4>${escapeHtml(photo.title)}</h4>
            <span>${escapeHtml(photo.location)} · ${escapeHtml(photo.date)}</span>
          </div>
        </figcaption>
      </figure>
    `
  ).join("");

  dots.innerHTML = ALBUM_ITEMS.map(
    (photo, idx) => `
      <button
        type="button"
        class="spiral-dot-btn ${idx === 0 ? "is-active" : ""}"
        data-spiral-dot="${idx}"
        aria-label="Putar ke ${escapeHtml(photo.title)}"
      ></button>
    `
  ).join("");

  grid.innerHTML = ALBUM_ITEMS.map(
    (photo, idx) => `
      <article class="album-grid-card" data-open-lightbox="${idx}" tabindex="0" role="button" aria-label="Lihat foto ${escapeHtml(photo.title)}">
        <div class="album-grid-media">
          <img src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.title)}" loading="lazy" />
        </div>
        <div class="album-grid-body">
          <div class="album-grid-meta">
            <span>${escapeHtml(photo.frame)} · ${escapeHtml(photo.tag)}</span>
            <span>${escapeHtml(photo.date)}</span>
          </div>
          <h4>${escapeHtml(photo.title)}</h4>
          <p>${escapeHtml(photo.caption)}</p>
        </div>
      </article>
    `
  ).join("");

  spiralEngine.cardEls = Array.from(orbit.querySelectorAll(".spiral-photo-card"));
  spiralEngine.dotEls = Array.from(dots.querySelectorAll(".spiral-dot-btn"));
  updateAlbumHud(0);
}

function updateAlbumHud(index) {
  const photo = ALBUM_ITEMS[index];
  const infoEl = document.getElementById("spiralHudInfo");
  if (!photo || !infoEl) return;

  infoEl.innerHTML = `
    <div class="spiral-hud-top">
      <span class="status-badge status-badge--building">${escapeHtml(photo.tag)}</span>
      <h3 class="spiral-hud-title">${escapeHtml(photo.title)}</h3>
      <span class="mono-muted">${escapeHtml(photo.location)} · ${escapeHtml(photo.date)}</span>
    </div>
    <p class="spiral-hud-desc">${escapeHtml(photo.caption)}</p>
  `;

  spiralEngine.dotEls.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === index);
  });
}

function snapSpiralToIndex(targetIdx) {
  const count = ALBUM_ITEMS.length;
  const step = (Math.PI * 2) / count;
  const desiredBase = -targetIdx * step;
  const twoPi = Math.PI * 2;

  let delta = (desiredBase - spiralEngine.angle) % twoPi;
  if (delta > Math.PI) delta -= twoPi;
  if (delta < -Math.PI) delta += twoPi;

  spiralEngine.targetAngle = spiralEngine.angle + delta;
  spiralEngine.velocity = 0;
}

function layoutSpiralFrame() {
  const stage = document.getElementById("spiralStage");
  if (!stage || !spiralEngine.cardEls.length) return;

  const width = stage.clientWidth || 900;
  const isCompact = width < 520;
  const count = ALBUM_ITEMS.length;
  const step = (Math.PI * 2) / count;

  const radiusX = isCompact
    ? Math.max(width * 0.44, 132)
    : Math.min(Math.max(width * 0.34, 175), 360);
  const radiusZ = isCompact
    ? 175
    : Math.min(Math.max(width * 0.25, 145), 265);
  const spiralLiftY = isCompact
    ? 32
    : Math.min(Math.max(width * 0.08, 42), 74);

  let closestIndex = 0;
  let highestDepth = -Infinity;

  spiralEngine.cardEls.forEach((el, idx) => {
    const theta = spiralEngine.angle + idx * step;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    const x = sinT * radiusX;
    const z = cosT * radiusZ;
    const y = Math.sin(theta - 0.55) * spiralLiftY + spiralEngine.tiltY * 14;

    const depth = (cosT + 1) * 0.5;
    const scale = isCompact ? 0.56 + depth * 0.44 : 0.65 + depth * 0.43;
    const opacity = isCompact
      ? cosT < 0.05
        ? 0.08 + Math.max(0, depth) * 0.14
        : 0.32 + cosT * 0.68
      : 0.28 + depth * 0.72;
    const blur = depth > 0.76 ? 0 : (0.76 - depth) * (isCompact ? 2.8 : 2.2);

    const rotY = -sinT * (isCompact ? 42 : 34) + spiralEngine.tiltX * 9;
    const rotX = -sinT * (isCompact ? 4 : 6) - spiralEngine.tiltY * 6;
    const rotZ = sinT * (isCompact ? 2.5 : 3.5);

    el.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) ` +
      `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) ` +
      `scale(${scale.toFixed(3)})`;
    el.style.opacity = opacity.toFixed(3);
    el.style.zIndex = String(Math.round(depth * 100));
    el.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : "none";

    if (cosT > highestDepth) {
      highestDepth = cosT;
      closestIndex = idx;
    }
  });

  if (closestIndex !== spiralEngine.activeIndex) {
    spiralEngine.activeIndex = closestIndex;
    updateAlbumHud(closestIndex);
  }

  spiralEngine.cardEls.forEach((el, idx) => {
    el.classList.toggle("is-front", idx === spiralEngine.activeIndex);
  });
}

function tickSpiral(timestamp) {
  if (state.albumViewMode !== "spiral") {
    spiralEngine.rafId = null;
    return;
  }

  const dt = spiralEngine.lastFrameTime
    ? Math.min((timestamp - spiralEngine.lastFrameTime) / 1000, 0.05)
    : 0.016;
  spiralEngine.lastFrameTime = timestamp;

  if (spiralEngine.targetAngle !== null) {
    const diff = spiralEngine.targetAngle - spiralEngine.angle;
    if (Math.abs(diff) < 0.002) {
      spiralEngine.angle = spiralEngine.targetAngle;
      spiralEngine.targetAngle = null;
    } else {
      spiralEngine.angle += diff * Math.min(dt * 8.5, 0.25);
    }
  } else if (!spiralEngine.isDragging) {
    if (Math.abs(spiralEngine.velocity) > 0.0005) {
      spiralEngine.angle += spiralEngine.velocity;
      spiralEngine.velocity *= Math.pow(0.92, dt * 60);
    } else {
      spiralEngine.velocity = 0;
      if (spiralEngine.autoSpin && !spiralEngine.isHovering) {
        spiralEngine.angle -= dt * 0.24;
      }
    }
  }

  layoutSpiralFrame();
  spiralEngine.rafId = requestAnimationFrame(tickSpiral);
}

function startSpiralLoop() {
  if (spiralEngine.rafId) return;
  spiralEngine.lastFrameTime = 0;
  spiralEngine.rafId = requestAnimationFrame(tickSpiral);
}

function stopSpiralLoop() {
  if (spiralEngine.rafId) {
    cancelAnimationFrame(spiralEngine.rafId);
    spiralEngine.rafId = null;
  }
}

function setupAlbumControls() {
  const stage = document.getElementById("spiralStage");
  const prevBtn = document.getElementById("spiralPrevBtn");
  const nextBtn = document.getElementById("spiralNextBtn");
  const autoBtn = document.getElementById("spiralAutoBtn");
  const openActiveBtn = document.getElementById("spiralOpenActiveBtn");
  const dotsWrap = document.getElementById("spiralDots");
  const spiralViewBtn = document.getElementById("albumSpiralBtn");
  const gridViewBtn = document.getElementById("albumGridBtn");
  const spiralWrap = document.getElementById("albumSpiralWrap");
  const gridWrap = document.getElementById("albumGridWrap");
  if (!stage) return;

  const setAlbumView = (mode) => {
    state.albumViewMode = mode;
    const isSpiral = mode === "spiral";
    spiralViewBtn?.classList.toggle("is-active", isSpiral);
    gridViewBtn?.classList.toggle("is-active", !isSpiral);
    spiralViewBtn?.setAttribute("aria-pressed", String(isSpiral));
    gridViewBtn?.setAttribute("aria-pressed", String(!isSpiral));
    spiralWrap?.classList.toggle("is-hidden", !isSpiral);
    gridWrap?.classList.toggle("is-hidden", isSpiral);

    if (isSpiral) {
      layoutSpiralFrame();
      startSpiralLoop();
    } else {
      stopSpiralLoop();
    }
    refreshScrollTriggers();
  };

  spiralViewBtn?.addEventListener("click", () => setAlbumView("spiral"));
  gridViewBtn?.addEventListener("click", () => setAlbumView("grid"));

  // Pointer drag (desktop mouse + mobile touch swipe)
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    spiralEngine.isDragging = true;
    spiralEngine.targetAngle = null;
    spiralEngine.velocity = 0;
    spiralEngine.dragMoved = 0;
    spiralEngine.lastX = e.clientX;
    stage.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!spiralEngine.isDragging) return;
    const dx = e.clientX - spiralEngine.lastX;
    spiralEngine.lastX = e.clientX;
    spiralEngine.dragMoved += Math.abs(dx);
    const deltaRad = dx * 0.0068;
    spiralEngine.angle += deltaRad;
    spiralEngine.velocity = deltaRad * 0.85;
  });

  const endDrag = () => {
    if (!spiralEngine.isDragging) return;
    spiralEngine.isDragging = false;
    stage.classList.remove("is-dragging");
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

  if (isFinePointer && !prefersReducedMotion) {
    stage.addEventListener("pointerenter", () => {
      spiralEngine.isHovering = true;
    });
    stage.addEventListener("pointerleave", () => {
      spiralEngine.isHovering = false;
      spiralEngine.tiltX = 0;
      spiralEngine.tiltY = 0;
    });
    stage.addEventListener("pointermove", (e) => {
      if (spiralEngine.isDragging) return;
      const rect = stage.getBoundingClientRect();
      spiralEngine.tiltX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      spiralEngine.tiltY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
  }

  stage.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        const delta = (e.deltaX || e.deltaY) * -0.0022;
        spiralEngine.targetAngle = null;
        spiralEngine.angle += delta;
        spiralEngine.velocity = delta * 0.45;
      }
    },
    { passive: false }
  );

  stage.addEventListener("click", (e) => {
    if (spiralEngine.dragMoved > 8) return;
    const card = e.target.closest("[data-spiral-index]");
    if (!card) return;
    const idx = Number(card.dataset.spiralIndex);
    if (idx === spiralEngine.activeIndex) {
      openLightbox(idx, card);
    } else {
      snapSpiralToIndex(idx);
    }
  });

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      snapSpiralToIndex((spiralEngine.activeIndex + 1) % ALBUM_ITEMS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      snapSpiralToIndex((spiralEngine.activeIndex - 1 + ALBUM_ITEMS.length) % ALBUM_ITEMS.length);
    }
  });

  prevBtn?.addEventListener("click", () => {
    snapSpiralToIndex((spiralEngine.activeIndex - 1 + ALBUM_ITEMS.length) % ALBUM_ITEMS.length);
  });
  nextBtn?.addEventListener("click", () => {
    snapSpiralToIndex((spiralEngine.activeIndex + 1) % ALBUM_ITEMS.length);
  });

  if (autoBtn) {
    const syncAuto = () => {
      autoBtn.setAttribute("aria-pressed", String(spiralEngine.autoSpin));
      autoBtn.textContent = spiralEngine.autoSpin ? "Auto: ON" : "Auto: OFF";
    };
    syncAuto();
    autoBtn.addEventListener("click", () => {
      spiralEngine.autoSpin = !spiralEngine.autoSpin;
      syncAuto();
    });
  }

  openActiveBtn?.addEventListener("click", () => openLightbox(spiralEngine.activeIndex, openActiveBtn));

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-spiral-dot]");
    if (dot) snapSpiralToIndex(Number(dot.dataset.spiralDot));
  });

  window.addEventListener("resize", () => {
    if (state.albumViewMode === "spiral") layoutSpiralFrame();
  });

  setAlbumView("spiral");

  // Pause 3D spiral RAF loop whenever #album is off-screen to keep page scrolling 60fps
  if ("IntersectionObserver" in window) {
    const albumSec = document.getElementById("album");
    if (albumSec) {
      const spiralObs = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting;
          if (visible && state.albumViewMode === "spiral") {
            startSpiralLoop();
          } else {
            stopSpiralLoop();
          }
        },
        { rootMargin: "120px 0px" }
      );
      spiralObs.observe(albumSec);
    }
  }
}

/* ==========================================================================
   PHOTO LIGHTBOX MODAL
   ========================================================================== */
const lightboxEl = document.getElementById("albumLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxFrame = document.getElementById("lightboxFrame");
const lightboxTag = document.getElementById("lightboxTag");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxMeta = document.getElementById("lightboxMeta");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

function renderLightboxContent(idx) {
  const safeIdx = (idx + ALBUM_ITEMS.length) % ALBUM_ITEMS.length;
  state.lightboxIndex = safeIdx;
  const photo = ALBUM_ITEMS[safeIdx];
  if (!photo) return;

  lightboxImg.src = photo.image;
  lightboxImg.alt = photo.title;
  lightboxFrame.textContent = photo.frame;
  lightboxTag.textContent = photo.tag;
  lightboxTitle.textContent = photo.title;
  lightboxMeta.textContent = `${photo.location} · ${photo.date}`;
  lightboxCaption.textContent = photo.caption;
  lightboxCounter.textContent = `${String(safeIdx + 1).padStart(2, "0")} / ${String(ALBUM_ITEMS.length).padStart(2, "0")}`;
}

function openLightbox(idx, triggerEl = null) {
  if (!lightboxEl) return;
  state.lastFocusedEl = triggerEl || document.activeElement;
  renderLightboxContent(idx);
  lightboxEl.classList.add("is-open");
  lightboxEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  lenisInstance?.stop();
  lightboxCloseBtn?.focus();
}

function closeLightbox() {
  if (!lightboxEl?.classList.contains("is-open")) return;
  lightboxEl.classList.remove("is-open");
  lightboxEl.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  lenisInstance?.start();
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

function setupLightbox() {
  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxEl?.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });
  document.getElementById("lightboxPrevBtn")?.addEventListener("click", () => {
    renderLightboxContent(state.lightboxIndex - 1);
  });
  document.getElementById("lightboxNextBtn")?.addEventListener("click", () => {
    renderLightboxContent(state.lightboxIndex + 1);
  });
}

/* ==========================================================================
   5. CONTACT GRID + MARKDOWN PROJECT MODAL + COPY MICRO-UI
   ========================================================================== */
function renderContactDirectory() {
  const container = document.getElementById("contactDirectory");
  if (!container) return;

  const items = ECOSYSTEM_LINKS.filter((item) => item.id !== "email");
  container.innerHTML = items
    .map(
      (item) => `
        <div class="dir-row">
          <div class="dir-left">
            <span class="dir-icon">${iconSvg(getSocialIconName(item.id), "icon-svg icon-svg--sm")}</span>
            <div class="dir-name-wrap">
              <div class="dir-name-top">
                <span class="dir-name">${escapeHtml(item.label)}</span>
                <span class="dir-role">${escapeHtml(item.badge)}</span>
              </div>
              <span class="dir-handle">${escapeHtml(item.handle)}</span>
            </div>
          </div>

          <div class="dir-actions">
            <button type="button" class="dir-icon-btn" data-copy-btn="${escapeHtml(item.copyValue)}" title="Copy ${escapeHtml(item.label)}">
              ${iconSvg("copy", "icon-svg icon-svg--xs")}
              <span>Copy</span>
            </button>
            <a
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="dir-icon-btn"
              title="Buka ${escapeHtml(item.label)}"
            >
              ${iconSvg("external", "icon-svg icon-svg--xs")}
            </a>
          </div>
        </div>
      `
    )
    .join("");
}

function setupPalembangClock() {
  const clockEl = document.getElementById("palembangClock");
  if (!clockEl) return;

  const update = () => {
    try {
      const now = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${now.replace(".", ":")} WIB`;
    } catch {
      clockEl.textContent = "WIB (UTC+7)";
    }
  };

  update();
  setInterval(update, 30000);
}

const modalBackdrop = document.getElementById("projectModal");
const modalFilename = document.getElementById("modalFilename");
const modalStatusBadge = document.getElementById("modalStatusBadge");
const modalBody = document.getElementById("modalBody");
const modalFooter = document.getElementById("modalFooter");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openProjectModal(projectId, triggerEl = null) {
  const project = ALL_PROJECTS.find((p) => p.id === projectId);
  if (!project || !modalBackdrop) return;

  state.lastFocusedEl = triggerEl || document.activeElement;
  const progress = calcProgress(project.checklist);
  const badgeClass = getStatusBadgeClass(project.status);

  modalFilename.textContent = project.slug || `${project.id}.md`;
  modalStatusBadge.className = `status-badge ${badgeClass}`;
  modalStatusBadge.textContent = project.status;

  modalBody.innerHTML = `
    <div>
      <h3 class="md-doc-title" id="modalTitle">
        <span class="md-hash">#</span>${escapeHtml(project.title)}
      </h3>
      <p class="md-doc-sub">${escapeHtml(project.subtitle)}</p>
    </div>

    <div class="md-meta-strip">
      <span><strong>Role:</strong> ${escapeHtml(project.markdown?.role || "System Analyst & Web Dev")}</span>
      <span><strong>Year:</strong> ${escapeHtml(project.year)}</span>
      <span><strong>Progress:</strong> ${progress.done}/${progress.total} (${progress.percent}%)</span>
    </div>

    <div class="md-section">
      <h4>## Overview</h4>
      <p>${escapeHtml(project.markdown?.overview || project.summary)}</p>
    </div>

    ${
      project.screenshots?.length
        ? `
      <div class="md-section">
        <h4>## Live Interface Preview</h4>
        <div class="md-shot-grid">
          ${project.screenshots
            .map(
              (shot) => `
            <figure class="md-shot-card">
              <img src="${escapeHtml(shot.src)}" alt="${escapeHtml(shot.alt)}" loading="lazy" />
              <figcaption>
                <span>${escapeHtml(shot.label)}</span>
                <span class="mono-muted">${escapeHtml(shot.urlPath)}</span>
              </figcaption>
            </figure>
          `
            )
            .join("")}
        </div>
      </div>
    `
        : ""
    }

    <div class="md-section">
      <h4>## Rumusan Masalah</h4>
      <blockquote class="md-blockquote">${escapeHtml(project.markdown?.problem || "")}</blockquote>
    </div>

    <div class="md-section">
      <h4>## Pendekatan Sistem &amp; Solusi</h4>
      <p>${escapeHtml(project.markdown?.solution || "")}</p>
    </div>

    ${
      project.highlights?.length
        ? `
      <div class="md-section">
        <h4>## Fitur &amp; Cakupan Utama</h4>
        <ul class="md-bullets">
          ${project.highlights.map((hl) => `<li>${escapeHtml(hl)}</li>`).join("")}
        </ul>
      </div>
    `
        : ""
    }

    <div class="md-section">
      <h4>## Tech Stack</h4>
      <div class="project-tags">
        ${project.techStack.map((tech) => renderTechPill(tech)).join("")}
      </div>
    </div>

    <div class="md-section">
      <div class="md-checklist-head">
        <h4>## Checklist Breakdown Pengerjaan</h4>
        <span class="mono-muted">${progress.done}/${progress.total} selesai (${progress.percent}%)</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${progress.percent}%"></div>
      </div>
      <ul class="md-checklist">
        ${project.checklist
          .map(
            (item) => `
            <li class="md-check-item ${item.done ? "is-done" : ""}">
              <span class="md-checkbox-token">${item.done ? "[x]" : "[ ]"}</span>
              <span class="md-check-text">${escapeHtml(item.label)}</span>
            </li>
          `
          )
          .join("")}
      </ul>
    </div>
  `;

  const actionBars = [];
  if (project.links?.live) actionBars.push(renderMicroBar(project.links.live, "Live Web ↗"));
  if (project.links?.github) actionBars.push(renderMicroBar(project.links.github, "GitHub ↗"));

  modalFooter.innerHTML = `
    <span class="mono-muted">giilzdev.cv · Case Study &amp; Blueprint</span>
    <div class="md-footer-actions">${actionBars.join("")}</div>
  `;

  modalBackdrop.classList.add("is-open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  lenisInstance?.stop();
  modalBody.scrollTop = 0;
  modalCloseBtn?.focus();
}

function closeProjectModal() {
  if (!modalBackdrop?.classList.contains("is-open")) return;
  modalBackdrop.classList.remove("is-open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  lenisInstance?.start();
  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

/* Copy-to-Clipboard */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("copyToast");
  const text = document.getElementById("copyToastText");
  if (!toast || !text) return;
  text.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2100);
}

async function copyText(value, buttonEl) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      const temp = document.createElement("textarea");
      temp.value = value;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    if (buttonEl) {
      const originalHtml = buttonEl.innerHTML;
      buttonEl.innerHTML = `${iconSvg("check", "icon-svg icon-svg--xs")}<span>Copied</span>`;
      buttonEl.classList.add("is-copied");
      setTimeout(() => {
        buttonEl.innerHTML = originalHtml;
        buttonEl.classList.remove("is-copied");
      }, 1500);
    }
    showToast(`Disalin: ${value.replace(/^https?:\/\//, "")}`);
  } catch {
    showToast("Gagal menyalin tautan");
  }
}

/* ==========================================================================
   Global Event Delegation, Mobile Drawer & Keyboard Shortcuts
   ========================================================================== */
function setupDelegatedInteractions() {
  document.addEventListener("click", (e) => {
    const shotTab = e.target.closest("[data-shot-tab]");
    if (shotTab) {
      e.stopPropagation();
      const idx = Number(shotTab.dataset.shotTab);
      const proj = ALL_PROJECTS.find((p) => p.id === shotTab.dataset.shotProject);
      const wrap = shotTab.closest("[data-shot-showcase]");
      if (proj?.screenshots?.[idx] && wrap) {
        const shot = proj.screenshots[idx];
        const img = wrap.querySelector("[data-shot-img]");
        const urlEl = wrap.querySelector("[data-shot-url]");
        if (img) {
          img.src = shot.src;
          img.alt = shot.alt;
        }
        if (urlEl) urlEl.textContent = shot.urlPath;
        wrap.querySelectorAll("[data-shot-tab]").forEach((btn, i) => {
          btn.classList.toggle("is-active", i === idx);
          btn.setAttribute("aria-selected", String(i === idx));
        });
      }
      return;
    }

    const copyBtn = e.target.closest("[data-copy-btn]");
    if (copyBtn) {
      e.stopPropagation();
      copyText(copyBtn.dataset.copyBtn, copyBtn);
      return;
    }

    const openBtn = e.target.closest("[data-open-project]");
    if (openBtn) {
      e.stopPropagation();
      openProjectModal(openBtn.dataset.openProject, openBtn);
      return;
    }

    const lbTrigger = e.target.closest("[data-open-lightbox]");
    if (lbTrigger) {
      openLightbox(Number(lbTrigger.dataset.openLightbox), lbTrigger);
      return;
    }

    const projectCard = e.target.closest("[data-project-card]");
    if (projectCard && !e.target.closest("a, button")) {
      openProjectModal(projectCard.dataset.projectCard, projectCard);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxEl?.classList.contains("is-open")) {
        closeLightbox();
        return;
      }
      if (modalBackdrop?.classList.contains("is-open")) {
        closeProjectModal();
        return;
      }
    }

    if (lightboxEl?.classList.contains("is-open")) {
      if (e.key === "ArrowRight") renderLightboxContent(state.lightboxIndex + 1);
      if (e.key === "ArrowLeft") renderLightboxContent(state.lightboxIndex - 1);
      return;
    }

    if (e.key === "Enter" || e.key === " ") {
      const projectCard = e.target.closest("[data-project-card]");
      if (projectCard && document.activeElement === projectCard) {
        e.preventDefault();
        openProjectModal(projectCard.dataset.projectCard, projectCard);
        return;
      }
      const lbTrigger = e.target.closest("[data-open-lightbox]");
      if (lbTrigger && document.activeElement === lbTrigger) {
        e.preventDefault();
        openLightbox(Number(lbTrigger.dataset.openLightbox), lbTrigger);
      }
    }
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
}

function setupMobileDrawer() {
  const openBtn = document.getElementById("mobileMenuBtn");
  const closeBtn = document.getElementById("mobileCloseBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!openBtn || !closeBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    lenisInstance?.stop();
    closeBtn.focus();
  };

  const closeDrawer = () => {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    lenisInstance?.start();
    openBtn.focus();
  };

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });

  drawer.querySelectorAll("[data-drawer-link]").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      lenisInstance?.start();
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   Desktop-Only Cursor Glow, Card Tilt, Scroll Spy & Scroll Reveal
   ========================================================================== */
function setupDesktopAtmosphere() {
  if (!isFinePointer || prefersReducedMotion) return;
  document.body.classList.add("has-pointer");
  const root = document.documentElement;
  const isoStage = document.getElementById("isoStage");
  const heroSection = document.getElementById("home");
  let rafId = null;
  let nextX = 0;
  let nextY = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${nextX}px`);
        root.style.setProperty("--my", `${nextY}px`);

        if (isoStage && heroSection) {
          const rect = heroSection.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const normX = (nextX / window.innerWidth - 0.5) * 14;
            const normY = (nextY / window.innerHeight - 0.5) * 10;
            isoStage.style.transform = `translate3d(${normX.toFixed(1)}px, ${normY.toFixed(1)}px, 0)`;
          }
        }
        rafId = null;
      });
    },
    { passive: true }
  );
}

function bindCardHoverEffects() {
  if (!isFinePointer || prefersReducedMotion) return;

  document.querySelectorAll("[data-tilt-card]").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--card-x", `${x}px`);
      card.style.setProperty("--card-y", `${y}px`);

      if (card.classList.contains("project-card--roadmap")) {
        const rotateY = ((x / rect.width) - 0.5) * 4.5;
        const rotateX = ((y / rect.height) - 0.5) * -4.5;
        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("project-card--roadmap")) {
        card.style.transform = "";
      }
    });
  });
}

function setupScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll("#desktopNavLinks .nav-link"));
  const sections = ["home", "about", "pipeline", "projects", "roadmap", "album", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length) return;

  let currentActive = "";
  let rafId = null;

  const setActive = (id) => {
    if (!id || id === currentActive) return;
    currentActive = id;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === id);
    });
  };

  const updateActiveSection = () => {
    rafId = null;

    // If user is at the very bottom of the page, highlight the last nav section ("contact")
    const nearBottom =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 32;
    if (nearBottom) {
      setActive("contact");
      return;
    }

    const triggerY = Math.min(window.innerHeight * 0.34, 240);
    let activeId = sections[0].id;

    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= triggerY) {
        activeId = sec.id;
      }
    }

    setActive(activeId);
  };

  const scheduleUpdate = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(updateActiveSection);
    }
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });

  // Also sync immediately when clicking a nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.dataset.nav) setActive(link.dataset.nav);
    });
  });

  updateActiveSection();
}

let lenisInstance = null;

function refreshScrollTriggers() {
  if (window.ScrollTrigger) {
    requestAnimationFrame(() => window.ScrollTrigger.refresh());
  }
}

function setupSmoothScrollAndMotion() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const Lenis = window.Lenis;
  const targets = Array.from(document.querySelectorAll(".reveal"));

  // Reduced motion or offline/CDN fallback
  if (prefersReducedMotion || !gsap || !ScrollTrigger) {
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("has-gsap-scroll");

  // 1. Lenis Inertial Smooth Scroll synced to GSAP Ticker (snappy & lightweight)
  if (Lenis) {
    lenisInstance = new Lenis({
      duration: 0.72,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.35,
    });

    lenisInstance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor links via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;
        e.preventDefault();
        lenisInstance.scrollTo(targetEl, { offset: -76, duration: 0.75 });
      });
    });
  }

  // 2. Top Scroll Progress Indicator (scrubbed 0 -> 1)
  const progressBar = document.getElementById("scrollProgressBar");
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.18,
      },
    });
  }

  // 3. Hero Entrance Choreography (above the fold)
  const heroReveals = Array.from(document.querySelectorAll("#home .reveal"));
  if (heroReveals.length) {
    gsap.fromTo(
      heroReveals,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        onComplete: () => heroReveals.forEach((el) => el.classList.add("is-visible")),
      }
    );
  }

  // 4. Lightweight Scroll-Scrubbed Depth on Hero 3D Chipset
  const heroIsoWrap = document.querySelector(".hero-iso-wrap");
  if (heroIsoWrap && isFinePointer) {
    gsap.to(heroIsoWrap, {
      y: -36,
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: 0.4,
      },
    });
  }

  // 5. Batched Editorial Reveals for Below-the-Fold Sections
  const belowFoldReveals = targets.filter((el) => !el.closest("#home"));
  if (belowFoldReveals.length) {
    gsap.set(belowFoldReveals, { opacity: 0, y: 28 });

    ScrollTrigger.batch(belowFoldReveals, {
      interval: 0.08,
      batchMax: 4,
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: "power3.out",
          overwrite: true,
          clearProps: "transform",
          onComplete: () => batch.forEach((el) => el.classList.add("is-visible")),
        });
      },
    });
  }

  // 6. Staggered Child Cards on Section Enter (About cards, Certs, Contact links)
  const staggerGroups = [
    { trigger: "#about", selector: ".about-card" },
    { trigger: ".about-certs-block", selector: ".cert-card" },
    { trigger: "#contact", selector: ".dir-row" },
  ];

  staggerGroups.forEach(({ trigger, selector }) => {
    const items = document.querySelectorAll(selector);
    if (!items.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger,
          start: "top 82%",
          once: true,
        },
      }
    );
  });

  // 7. Scroll-Progress Vertical Experience Timeline
  setupJourneyTimelineScroll();

  // Refresh after web fonts & images settle
  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

/* ==========================================================================
   Initialize App
   ========================================================================== */
function init() {
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = SITE_META.year;

  hydrateStaticIcons();
  setupHeroIsometric();
  renderCurrentFocus();
  renderToolkit();
  setupSystemPipeline();

  setupWorkControls();
  renderCollabSlot();
  setupListHoverPreview();

  renderAlbumSpiralAndGrid();
  setupAlbumControls();
  setupLightbox();

  setupCvDownload();
  setupPalembangClock();
  setupLanguageSwitcher();

  setupDelegatedInteractions();
  setupMobileDrawer();
  setupDesktopAtmosphere();
  bindCardHoverEffects();
  setupScrollSpy();
  setupSmoothScrollAndMotion();
}

init();
