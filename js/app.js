/**
 * Personal portfolio & resume script for Abishek S.
 * Keeps dynamic filtering, cross-linking, local editing, Ctrl+K quick menu,
 * printable resume sheet, and interactive project previews without clutter.
 */
(function () {
  const STORAGE_PREFS_KEY = "abishek_portfolio_prefs_v2";

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="8"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };

  function icon(name) {
    return `<span class="icon-svg" aria-hidden="true">${ICONS[name] || ""}</span>`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    const trimmed = String(url || "").trim();
    if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed) || /^tel:/i.test(trimmed)) {
      return trimmed;
    }
    return "#";
  }

  function loadPrefs() {
    const defaults = { theme: "light", projectView: "full" };
    try {
      const raw = window.localStorage.getItem(STORAGE_PREFS_KEY);
      if (raw) return { ...defaults, ...JSON.parse(raw) };
    } catch (_) {}
    return defaults;
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(STORAGE_PREFS_KEY, JSON.stringify(state.prefs));
    } catch (_) {}
  }

  const state = {
    data: window.DEFAULT_PORTFOLIO_DATA,
    prefs: loadPrefs(),
    selectedSkillId: null,
    projectDomain: "All",
    projectQuery: "",
    activeProjectId: null,
    activeProjectTab: "overview",
    cmdActiveIndex: 0
  };

  function toast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      window.setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast(`Copied ${label.toLowerCase()}: ${text}`);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast(`Copied ${label.toLowerCase()}: ${text}`);
      } catch (__) {
        toast(`Copy manually: ${text}`);
      }
      ta.remove();
    }
  }

  function applyPrefs() {
    document.documentElement.setAttribute("data-theme", state.prefs.theme);
    const themeIcon = document.getElementById("theme-icon");
    if (themeIcon) {
      themeIcon.innerHTML = state.prefs.theme === "dark" ? ICONS.sun : ICONS.moon;
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.prefs.theme === "dark" ? "#161513" : "#f8f6f2");
    }
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  function renderBrand() {
    const { profile } = state.data;
    const brand = document.getElementById("brand-link");
    if (brand) brand.textContent = profile.fullName;
    document.title = `${profile.fullName} — Portfolio & Resume`;
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    const mount = document.getElementById("hero-mount");
    if (!mount) return;
    const { profile } = state.data;
    const intro = profile.shortIntro || profile.careerObjective;

    mount.innerHTML = `
      <div class="hero-copy">
        <p class="hero-place">${esc(profile.location)} · ${esc(profile.availability)}</p>
        <h1 class="hero-title">Hi, I'm ${esc(profile.fullName)}</h1>
        <p class="hero-intro">${esc(intro)}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary btn-sm">See my projects</a>
          <button type="button" class="link-btn" id="hero-open-resume">View resume</button>
          <a href="${safeUrl(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="link-underline">LinkedIn ↗</a>
<<<<<<< HEAD
          ${profile.github ? `<a href="${safeUrl(profile.github)}" target="_blank" rel="noopener noreferrer" class="link-underline">GitHub ↗</a>` : ""}
=======
>>>>>>> 45b66d36e608eb739fb24baa0783d0e3b5a73b45
        </div>
      </div>
    `;

    mount.querySelector("#hero-open-resume")?.addEventListener("click", openResumeModal);
  }

  /* ---------- Project Quiet Paper Sketches ---------- */
  function renderProjectVisual(project) {
    if (project.demoType === "tracker") {
      return `
        <div class="sketch-phone" aria-hidden="true">
          <div class="sketch-bar"></div>
          <div class="sketch-title-row">
            <span>Screen time</span>
            <span style="color:var(--accent);font-weight:500;">Focus on</span>
          </div>
          <div class="sketch-stat">
            <div class="sketch-stat-num">2h 43m</div>
            <div class="sketch-stat-sub">Daily limit · SQLite + Firestore</div>
          </div>
          <div class="sketch-meter">
            <div class="sketch-meter-row"><span>Social</span><div class="sketch-track"><div class="sketch-fill is-warn" style="width:84%"></div></div></div>
            <div class="sketch-meter-row"><span>Video</span><div class="sketch-track"><div class="sketch-fill" style="width:62%"></div></div></div>
            <div class="sketch-meter-row"><span>Study</span><div class="sketch-track"><div class="sketch-fill" style="width:40%"></div></div></div>
          </div>
        </div>
      `;
    }

    if (project.demoType === "lab") {
      return `
        <div class="sketch-window" aria-hidden="true">
          <div class="sketch-win-top">
            <span>Lab Appointments</span>
            <span>GlassFish · MySQL</span>
          </div>
          <div class="sketch-win-body">
            <div class="sketch-table-row">
              <span><strong>Blood Count</strong> · 10:00 AM</span>
              <span class="sketch-status">Approved</span>
            </div>
            <div class="sketch-table-row">
              <span><strong>Lipid Profile</strong> · 11:30 AM</span>
              <span class="sketch-status is-wait">Pending</span>
            </div>
            <div class="sketch-table-row">
              <span><strong>Glucose Test</strong> · 02:30 PM</span>
              <span class="sketch-status is-wait">Pending</span>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="sketch-custom" aria-hidden="true">
        <div>${esc(project.title)}</div>
        <div style="font-family:var(--font-mono);font-size:0.72rem;margin-top:6px;">
          ${esc((project.techStack || []).slice(0, 3).join(" · "))}
        </div>
      </div>
    `;
  }

  /* ---------- Projects ---------- */
  function renderProjects() {
    const mount = document.getElementById("projects-mount");
    if (!mount) return;
    const { projects } = state.data;
    const domains = ["All", ...new Set(projects.map((p) => p.domain).filter(Boolean))];
    if (!domains.includes(state.projectDomain)) state.projectDomain = "All";

    const q = state.projectQuery.trim().toLowerCase();
    const filtered = projects.filter((p) => {
      const okDomain = state.projectDomain === "All" || p.domain === state.projectDomain;
      const blob = [p.title, p.subtitle, p.kind, p.summary, ...(p.techStack || [])].join(" ").toLowerCase();
      return okDomain && (!q || blob.includes(q));
    });

    const isCompact = state.prefs.projectView === "compact";

    mount.innerHTML = `
      <div class="section-top reveal is-visible">
        <div>
          <h2 class="section-title">Projects</h2>
          <p class="section-note">Open any project to read the notes or click through a small browser preview.</p>
        </div>
      </div>

      <div class="inline-controls reveal is-visible">
        <div class="tab-strip" role="tablist" aria-label="Filter projects">
          ${domains
            .map(
              (dom) => `
              <button type="button" class="tab-btn ${state.projectDomain === dom ? "is-active" : ""}" data-project-domain="${esc(dom)}">
                ${esc(dom)}
              </button>
            `
            )
            .join("")}
        </div>

        <div class="search-row">
          <input
            type="search"
            id="project-search"
            class="search-input"
            placeholder="Filter by tech or title"
            value="${esc(state.projectQuery)}"
            aria-label="Filter projects"
          />
          <button type="button" class="view-link ${!isCompact ? "is-active" : ""}" data-project-view="full">full</button>
          <button type="button" class="view-link ${isCompact ? "is-active" : ""}" data-project-view="compact">list</button>
        </div>
      </div>

      <div class="project-list ${isCompact ? "is-compact" : ""}">
        ${
          filtered.length
            ? filtered
                .map((p, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  const highlighted = state.selectedSkillId && (p.skillIds || []).includes(state.selectedSkillId);
                  return `
                    <article class="project-row ${highlighted ? "is-highlighted" : ""}">
                      ${
                        isCompact
                          ? `<div class="project-compact-meta">${num} · ${esc(p.domain)}</div>`
                          : `<div class="project-visual">${renderProjectVisual(p)}</div>`
                      }
                      <div>
                        <div class="project-num-line">
                          <span>${num}</span>
                          <span>·</span>
                          <span>${esc(p.kind)}</span>
                          ${highlighted ? `<span class="badge badge-accent">uses selected skill</span>` : ""}
                        </div>
                        <h3 class="project-title">${esc(p.title)}</h3>
                        <p class="project-desc">${esc(p.summary)}</p>
                        <p class="project-stack">${esc((p.techStack || []).join(" · "))}</p>
                        <div class="project-links">
                          <button type="button" class="link-btn is-primary" data-open-project="${esc(p.id)}" data-open-tab="overview">
                            Read notes →
                          </button>
                          <button type="button" class="link-btn" data-open-project="${esc(p.id)}" data-open-tab="demo">
                            Try preview
                          </button>
                        </div>
                      </div>
                    </article>
                  `;
                })
                .join("")
            : `
              <div class="empty-state">
                Nothing matched "${esc(state.projectQuery)}".
                <button type="button" class="link-btn" id="btn-reset-proj-filter" style="margin-left:8px;">Reset</button>
              </div>
            `
        }
      </div>
    `;

    mount.querySelectorAll("[data-project-domain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectDomain = btn.getAttribute("data-project-domain");
        renderProjects();
      });
    });

    const searchInput = mount.querySelector("#project-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.projectQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderProjects();
        const next = document.getElementById("project-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    mount.querySelectorAll("[data-project-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.prefs.projectView = btn.getAttribute("data-project-view");
        savePrefs();
        renderProjects();
      });
    });

    mount.querySelector("#btn-reset-proj-filter")?.addEventListener("click", () => {
      state.projectDomain = "All";
      state.projectQuery = "";
      renderProjects();
    });

    mount.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-open-project"), btn.getAttribute("data-open-tab"));
      });
    });
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const mount = document.getElementById("about-mount");
    if (!mount) return;
    const { profile } = state.data;

    mount.innerHTML = `
      <div class="split-section reveal">
        <h2 class="section-title">About</h2>
        <div class="about-body">
          <p>
            After finishing my BCA at Sri Ramakrishna College of Arts and Science in 2025, I started my MCA at Bharathiar University here in Coimbatore.
            Most of my hands-on learning comes from building practical projects — from tracking daily phone habits on Android to handling lab test bookings with Java Servlets and MySQL.
          </p>
          <p>
            From my resume, here is my career objective:
          </p>
          <blockquote class="about-quote">${esc(profile.careerObjective)}</blockquote>
        </div>
      </div>
    `;
  }

  /* ---------- Skills ---------- */
  function selectSkill(skillId, scrollToSkills) {
    if (state.selectedSkillId === skillId && !scrollToSkills) {
      state.selectedSkillId = null;
    } else {
      state.selectedSkillId = skillId;
    }
    renderSkills();
    renderProjects();
    renderEducation();
    ["skills-mount", "projects-mount", "education-mount"].forEach((id) => {
      document.getElementById(id)?.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-visible"));
    });
    if (scrollToSkills) {
      document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderSkills() {
    const mount = document.getElementById("skills-mount");
    if (!mount) return;
    const { skillCategories, skills, projects, certifications } = state.data;
    const selected = skills.find((s) => s.id === state.selectedSkillId) || null;
    const pMatches = selected ? projects.filter((p) => (p.skillIds || []).includes(selected.id)) : [];
    const cMatches = selected ? certifications.filter((c) => (c.skillIds || []).includes(selected.id)) : [];

    mount.innerHTML = `
      <div class="section-top reveal">
        <div>
          <h2 class="section-title">Skills &amp; tools</h2>
          <p class="section-note">Select a skill to highlight matching projects and certificates.</p>
        </div>
      </div>

      ${
        selected
          ? `
          <div class="skills-notice">
            <span>
              <strong>${esc(selected.name)}</strong> — ${esc(selected.description)}
              (${pMatches.length} project${pMatches.length === 1 ? "" : "s"}, ${cMatches.length} cert${cMatches.length === 1 ? "" : "s"})
            </span>
            <button type="button" class="link-btn" id="btn-clear-skill">Clear</button>
          </div>
          `
          : ""
      }

      <div class="skills-table reveal">
        ${skillCategories
          .map((cat) => {
            const list = skills.filter((s) => s.category === cat.id);
            if (!list.length) return "";
            return `
              <div class="skill-group-row">
                <div class="skill-group-label">
                  ${esc(cat.label)}
                  ${cat.id === "Applied" ? `<span class="skill-group-sub">Used in projects &amp; objective</span>` : ""}
                </div>
                <div class="skill-items">
                  ${list
                    .map(
                      (s) => `
                      <button
                        type="button"
                        class="skill-pill ${state.selectedSkillId === s.id ? "is-selected" : ""}"
                        data-skill-id="${esc(s.id)}"
                        aria-pressed="${state.selectedSkillId === s.id}"
                      >
                        ${esc(s.name)}
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    mount.querySelectorAll("[data-skill-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectSkill(btn.getAttribute("data-skill-id"), false));
    });
    mount.querySelector("#btn-clear-skill")?.addEventListener("click", () => {
      state.selectedSkillId = null;
      renderSkills();
      renderProjects();
      renderEducation();
      ["skills-mount", "projects-mount", "education-mount"].forEach((id) => {
        document.getElementById(id)?.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-visible"));
      });
    });
  }

  /* ---------- Education & Certifications ---------- */
  function renderEducation() {
    const mount = document.getElementById("education-mount");
    if (!mount) return;
    const { education, certifications, skills } = state.data;

    mount.innerHTML = `
      <div class="section-top reveal">
        <div>
          <h2 class="section-title">Education &amp; certificates</h2>
        </div>
      </div>

      <div class="ledger reveal">
        ${education
          .map(
            (ed) => `
            <article class="ledger-row">
              <div class="ledger-date">${esc(ed.period)}</div>
              <div>
                <h3 class="ledger-heading">
                  ${esc(ed.degree)}
                  <span class="score-inline">${esc(ed.scoreLabel)}</span>
                </h3>
                <p class="ledger-sub">${esc(ed.institution)} · ${esc(ed.location)}</p>
                ${ed.note ? `<p class="ledger-note">${esc(ed.note)}</p>` : ""}
              </div>
            </article>
          `
          )
          .join("")}
      </div>

      <div class="cert-subblock reveal">
        <h3 class="sub-heading">Certifications</h3>
        <div class="ledger">
          ${certifications
            .map((cert) => {
              const highlighted = state.selectedSkillId && (cert.skillIds || []).includes(state.selectedSkillId);
              const linked = (cert.skillIds || [])
                .map((id) => skills.find((s) => s.id === id))
                .filter(Boolean);
              return `
                <article class="ledger-row ${highlighted ? "is-highlighted" : ""}">
                  <div class="ledger-date">${esc(cert.category)}</div>
                  <div>
                    <h4 class="ledger-heading">${esc(cert.title)}</h4>
                    <p class="ledger-sub">${esc(cert.issuer)}</p>
                    <p class="ledger-note">
                      ${esc(cert.summary)}
                      ${
                        linked.length
                          ? ` · ${linked
                              .map(
                                (sk) => `<button type="button" class="copy-mini" data-cert-skill="${esc(sk.id)}">${esc(sk.name)}</button>`
                              )
                              .join(", ")}`
                          : ""
                      }
                    </p>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-cert-skill]").forEach((btn) => {
      btn.addEventListener("click", () => selectSkill(btn.getAttribute("data-cert-skill"), true));
    });
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const mount = document.getElementById("contact-mount");
    if (!mount) return;
    const { profile } = state.data;

    mount.innerHTML = `
      <div class="section-top reveal">
        <div>
          <h2 class="section-title">Contact</h2>
          <p class="section-note">Feel free to email or call about software development roles, internships, or projects.</p>
        </div>
      </div>

      <div class="contact-layout reveal">
        <div class="contact-list">
          <div class="contact-row">
            <span class="contact-row-label">Email</span>
            <span class="contact-row-val">
              <a href="mailto:${esc(profile.email)}" class="link-underline">${esc(profile.email)}</a>
              <button type="button" class="copy-mini" data-copy-val="${esc(profile.email)}" data-copy-lbl="Email">copy</button>
            </span>
          </div>
          <div class="contact-row">
            <span class="contact-row-label">Phone</span>
            <span class="contact-row-val">
              <a href="tel:${esc(profile.phone.replace(/\s+/g, ""))}" class="link-underline">${esc(profile.phone)}</a>
              <button type="button" class="copy-mini" data-copy-val="${esc(profile.phone)}" data-copy-lbl="Phone">copy</button>
            </span>
          </div>
          <div class="contact-row">
            <span class="contact-row-label">LinkedIn</span>
            <span class="contact-row-val">
              <a href="${safeUrl(profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="link-underline">
                ${esc(profile.linkedinLabel || profile.linkedin)} ↗
              </a>
            </span>
          </div>
<<<<<<< HEAD
          ${
            profile.github
              ? `
          <div class="contact-row">
            <span class="contact-row-label">GitHub</span>
            <span class="contact-row-val">
              <a href="${safeUrl(profile.github)}" target="_blank" rel="noopener noreferrer" class="link-underline">
                ${esc(profile.githubLabel || profile.github)} ↗
              </a>
            </span>
          </div>
          `
              : ""
          }
=======
>>>>>>> 45b66d36e608eb739fb24baa0783d0e3b5a73b45
          <div class="contact-row">
            <span class="contact-row-label">Based in</span>
            <span class="contact-row-val">${esc(profile.location)} (IST)</span>
          </div>
        </div>

        <form id="contact-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label for="c-name">Name</label>
              <input class="input" id="c-name" required placeholder="Your name" />
            </div>
            <div class="field">
              <label for="c-email">Email</label>
              <input class="input" id="c-email" type="email" required placeholder="you@example.com" />
            </div>
          </div>
          <div class="field">
            <label for="c-topic">Topic</label>
            <select class="select" id="c-topic">
              <option>Job opportunity</option>
              <option>Internship</option>
              <option>Project / collaboration</option>
              <option>Just saying hi</option>
            </select>
          </div>
          <div class="field">
            <label for="c-message">Message</label>
            <textarea class="textarea" id="c-message" required placeholder="Write a short note..."></textarea>
          </div>
          <p class="form-note">Opens a pre-filled draft in your email app, or copy it to send anywhere.</p>
          <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-sm">Open email draft</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-message">Copy text</button>
          </div>
        </form>
      </div>
    `;

    mount.querySelectorAll("[data-copy-val]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy-val"), btn.getAttribute("data-copy-lbl")));
    });

    function buildMessage() {
      const name = document.getElementById("c-name").value.trim();
      const from = document.getElementById("c-email").value.trim();
      const topic = document.getElementById("c-topic").value;
      const msg = document.getElementById("c-message").value.trim();
      const subject = `${topic}${name ? " — " + name : ""}`;
      const body = `Hi ${profile.fullName},\n\n${msg}\n\n— ${name || "Visitor"}${from ? ` (${from})` : ""}`;
      return { subject, body };
    }

    mount.querySelector("#contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = buildMessage();
      window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast("Opening email draft...");
    });

    mount.querySelector("#btn-copy-message")?.addEventListener("click", () => {
      const { subject, body } = buildMessage();
      copyText(`To: ${profile.email}\nSubject: ${subject}\n\n${body}`, "Message");
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const mount = document.getElementById("footer-mount");
    if (!mount) return;
    const { meta } = state.data;
    mount.innerHTML = `
      <div class="container footer-inner">
        <p class="declaration-note">
          ${esc(meta.declaration)} — ${esc(meta.declarationPlace)}, ${esc(meta.declarationName)}.
        </p>
        <div class="footer-links">
          <button type="button" class="footer-link-btn" id="footer-open-resume">Print resume</button>
          <button type="button" class="footer-link-btn" id="footer-open-cmd">Quick menu (Ctrl+K)</button>
          <a href="#top">Top ↑</a>
        </div>
      </div>
    `;
    mount.querySelector("#footer-open-resume")?.addEventListener("click", openResumeModal);
    mount.querySelector("#footer-open-cmd")?.addEventListener("click", openCmdPalette);
  }

  /* ---------- Printable Resume Sheet ---------- */
  function buildResumeSheetHtml() {
    const { profile, education, certifications, skills, projects, meta } = state.data;
    const langSkills = skills.filter((s) => s.category === "Languages").map((s) => s.name);
    const webSkills = skills.filter((s) => s.category === "Web").map((s) => s.name);
    const dbSkills = skills.filter((s) => s.category === "Databases").map((s) => s.name);
    const appliedSkills = skills.filter((s) => s.category === "Applied").map((s) => s.name);

    return `
      <div class="ats-head">
        <h2 class="ats-name">${esc(profile.fullName)}</h2>
        <div class="ats-contact">
          ${esc(profile.email)} &nbsp;|&nbsp; ${esc(profile.phone)} &nbsp;|&nbsp; ${esc(profile.location)}<br />
<<<<<<< HEAD
          ${esc(profile.linkedin)}${profile.github ? ` &nbsp;|&nbsp; ${esc(profile.githubLabel || profile.github)}` : ""}
=======
          ${esc(profile.linkedin)}
>>>>>>> 45b66d36e608eb739fb24baa0783d0e3b5a73b45
        </div>
      </div>

      <div class="ats-section">
        <h3 class="ats-section-title">Career Objective</h3>
        <p style="margin:0;">${esc(profile.careerObjective)}</p>
      </div>

      <div class="ats-section">
        <h3 class="ats-section-title">Academic Qualification</h3>
        ${education
          .map(
            (e) => `
            <div class="ats-item">
              <div class="ats-item-top">
                <span>${esc(e.degree)}</span>
                <span>${esc(e.period)} | ${esc(e.location)}</span>
              </div>
              <div class="ats-item-sub">${esc(e.institution)} | ${esc(e.status === "Graduated" ? "Graduated with " + e.scoreLabel : e.scoreLabel === "Currently Pursuing" ? e.status : "Score: " + e.scoreLabel)}</div>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="ats-section">
        <h3 class="ats-section-title">Certifications</h3>
        <ul class="ats-list">
          ${certifications.map((c) => `<li>${esc(c.issuer)} – ${esc(c.title)}</li>`).join("")}
        </ul>
      </div>

      <div class="ats-section">
        <h3 class="ats-section-title">Technical Skills</h3>
        <div class="ats-item-sub">
          ${langSkills.length ? `<div><strong>Programming Languages:</strong> ${esc(langSkills.join(", "))}</div>` : ""}
          ${webSkills.length ? `<div><strong>Web Technologies:</strong> ${esc(webSkills.join(", "))}</div>` : ""}
          ${dbSkills.length ? `<div><strong>Database Systems:</strong> ${esc(dbSkills.join(", "))}</div>` : ""}
          ${appliedSkills.length ? `<div><strong>Also Used in Projects:</strong> ${esc(appliedSkills.join(", "))}</div>` : ""}
        </div>
      </div>

      <div class="ats-section">
        <h3 class="ats-section-title">Projects</h3>
        ${projects
          .map(
            (p) => `
            <div class="ats-item">
              <div class="ats-item-top">
                <span>${esc(p.title)} | ${esc(p.kind)}</span>
                <span>${esc((p.techStack || []).join(", "))}</span>
              </div>
              <p style="margin:3px 0 0;">${esc(p.summary)}</p>
            </div>
          `
          )
          .join("")}
      </div>

      <div class="ats-section" style="margin-bottom:0;">
        <h3 class="ats-section-title">Declaration</h3>
        <p style="margin:0;">${esc(meta.declaration)}</p>
        <div class="ats-decl-sign">
          <span>Place: ${esc(meta.declarationPlace)}</span>
          <span>${esc(meta.declarationName)}</span>
        </div>
      </div>
    `;
  }

  function renderResumeMirrors() {
    const html = buildResumeSheetHtml();
    const preview = document.getElementById("resume-preview-sheet");
    const printEl = document.getElementById("print-resume-mount");
    if (preview) preview.innerHTML = html;
    if (printEl) printEl.innerHTML = `<article class="ats-resume-sheet">${html}</article>`;
  }

  /* ---------- Modals ---------- */
  function syncBodyLock() {
    const anyOpen = ["project-modal", "resume-modal", "cmd-modal"].some((id) => {
      const el = document.getElementById(id);
      return el && !el.hidden;
    });
    document.body.classList.toggle("modal-open", anyOpen);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    syncBodyLock();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "project-modal") window.PORTFOLIO_DEMOS.cleanup();
    el.hidden = true;
    syncBodyLock();
  }

  function openProjectModal(projectId, tab) {
    const project = state.data.projects.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;
    state.activeProjectTab = tab || "overview";

    document.getElementById("project-modal-kind").textContent = `${project.kind} · ${project.domain}`;
    document.getElementById("project-modal-title").textContent = project.title;
    renderProjectModalBody(project);
    openModal("project-modal");
  }

  function renderProjectModalBody(project) {
    document.querySelectorAll("[data-modal-tab]").forEach((t) => {
      const active = t.getAttribute("data-modal-tab") === state.activeProjectTab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    const body = document.getElementById("project-modal-body");
    if (!body) return;

    if (state.activeProjectTab === "demo") {
      window.PORTFOLIO_DEMOS.mount(body, project);
      return;
    }

    window.PORTFOLIO_DEMOS.cleanup();
    body.innerHTML = `
      <p style="margin:0;color:var(--ink-body);font-size:1rem;line-height:1.7;">${esc(project.summary)}</p>

      <div class="case-grid-2">
        <div class="case-box">
          <h4>What I wanted to solve</h4>
          <p>${esc(project.problem || project.summary)}</p>
        </div>
        <div class="case-box">
          <h4>What I built</h4>
          <p>${esc(project.solution || project.summary)}</p>
        </div>
      </div>

      ${
        project.architecture && project.architecture.length
          ? `
          <div>
            <h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:1.18rem;font-weight:500;">How it fits together</h3>
            <div class="arch-flow">
              ${project.architecture
                .map(
                  (node, idx) => `
                  <div class="arch-node">
                    <div class="arch-step">${idx + 1}.</div>
                    <div class="arch-label">${esc(node.label)}</div>
                    <p class="arch-detail">${esc(node.detail)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
          `
          : ""
      }

      ${
        project.highlights && project.highlights.length
          ? `
          <div>
            <h3 style="margin:0 0 10px;font-family:var(--font-serif);font-size:1.18rem;font-weight:500;">Main features</h3>
            <ul class="case-highlights">
              ${project.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
          </div>
          `
          : ""
      }

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;padding-top:14px;border-top:1px solid var(--rule);">
        <span class="meta-line">Built with: ${esc((project.techStack || []).join(" · "))}</span>
        <button type="button" class="btn btn-primary btn-sm" id="case-switch-demo">Try preview</button>
      </div>
    `;

    body.querySelector("#case-switch-demo")?.addEventListener("click", () => {
      state.activeProjectTab = "demo";
      renderProjectModalBody(project);
    });
  }

  function openResumeModal() {
    renderResumeMirrors();
    openModal("resume-modal");
  }

  function refreshAll() {
    renderBrand();
    renderHero();
    renderProjects();
    renderAbout();
    renderSkills();
    renderEducation();
    renderContact();
    renderFooter();
    renderResumeMirrors();
    observeReveals();
  }

  /* ---------- Quick Menu (Ctrl+K) ---------- */
  function buildCommands() {
    const cmds = [
      { label: "Projects", cat: "Section", run: () => (location.hash = "#projects") },
      { label: "About", cat: "Section", run: () => (location.hash = "#about") },
      { label: "Skills & tools", cat: "Section", run: () => (location.hash = "#skills") },
      { label: "Education & certificates", cat: "Section", run: () => (location.hash = "#education") },
      { label: "Contact", cat: "Section", run: () => (location.hash = "#contact") },
      { label: "View / print resume", cat: "Action", run: openResumeModal },
      {
        label: state.prefs.theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        cat: "Theme",
        run: () => {
          state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
          savePrefs();
          applyPrefs();
        }
      },
      { label: `Copy email (${state.data.profile.email})`, cat: "Contact", run: () => copyText(state.data.profile.email, "Email") },
      { label: `Copy phone (${state.data.profile.phone})`, cat: "Contact", run: () => copyText(state.data.profile.phone, "Phone") }
    ];
    state.data.projects.forEach((p) => {
      cmds.push({ label: `${p.title} — notes`, cat: "Project", run: () => openProjectModal(p.id, "overview") });
      cmds.push({ label: `${p.title} — preview`, cat: "Preview", run: () => openProjectModal(p.id, "demo") });
    });
    state.data.skills.forEach((s) => {
      cmds.push({ label: `Highlight skill: ${s.name}`, cat: "Skill", run: () => selectSkill(s.id, true) });
    });
    return cmds;
  }

  let currentCmds = [];

  function renderCmdList(query) {
    const list = document.getElementById("cmd-list");
    if (!list) return;
    const q = (query || "").trim().toLowerCase();
    const all = buildCommands();
    currentCmds = q ? all.filter((c) => c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)) : all;
    if (state.cmdActiveIndex >= currentCmds.length) state.cmdActiveIndex = 0;

    list.innerHTML = currentCmds.length
      ? currentCmds
          .map(
            (c, i) => `
            <li>
              <button type="button" role="option" aria-selected="${i === state.cmdActiveIndex}" class="cmd-option ${i === state.cmdActiveIndex ? "is-active" : ""}" data-cmd-idx="${i}">
                <span>${esc(c.label)}</span>
                <span class="cmd-option-cat">${esc(c.cat)}</span>
              </button>
            </li>
          `
          )
          .join("")
      : `<li style="padding:14px;text-align:center;color:var(--ink-muted);font-size:0.86rem;">No matches.</li>`;

    list.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-cmd-idx"));
        closeModal("cmd-modal");
        currentCmds[i]?.run();
      });
    });
  }

  function openCmdPalette() {
    state.cmdActiveIndex = 0;
    const input = document.getElementById("cmd-input");
    if (input) input.value = "";
    renderCmdList("");
    openModal("cmd-modal");
    window.setTimeout(() => input?.focus(), 20);
  }

  /* ---------- Reveals & Scroll Spy ---------- */
  let revealObserver = null;
  function observeReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }
    els.forEach((el) => {
      if (!el.classList.contains("is-visible")) revealObserver.observe(el);
    });
  }

  function setupScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks.map((l) => document.getElementById(l.getAttribute("data-section"))).filter(Boolean);
    function onScroll() {
      let current = "";
      for (const sec of sections) {
        if (window.scrollY + 130 >= sec.offsetTop) current = sec.id;
      }
      navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("data-section") === current));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    document.getElementById("btn-theme")?.addEventListener("click", () => {
      state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
      savePrefs();
      applyPrefs();
    });

    document.getElementById("btn-resume-top")?.addEventListener("click", openResumeModal);
    document.getElementById("btn-resume-mobile")?.addEventListener("click", () => {
      toggleMobileMenu(false);
      openResumeModal();
    });
    document.getElementById("btn-print-resume")?.addEventListener("click", () => {
      renderResumeMirrors();
      window.print();
    });

    const mobileBtn = document.getElementById("btn-mobile-menu");
    const mobileNav = document.getElementById("mobile-nav");
    const mobileIcon = document.getElementById("mobile-menu-icon");

    function toggleMobileMenu(force) {
      const open = typeof force === "boolean" ? force : mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
      mobileIcon.innerHTML = open ? ICONS.x : ICONS.menu;
    }

    mobileBtn?.addEventListener("click", () => toggleMobileMenu());
    mobileNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMobileMenu(false)));

    document.querySelectorAll("[data-modal-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeProjectTab = tab.getAttribute("data-modal-tab");
        const proj = state.data.projects.find((p) => p.id === state.activeProjectId);
        if (proj) renderProjectModalBody(proj);
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });
    ["project-modal", "resume-modal", "cmd-modal"].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener("click", (e) => {
        if (e.target === el) closeModal(id);
      });
    });

    const cmdInput = document.getElementById("cmd-input");
    cmdInput?.addEventListener("input", (e) => {
      state.cmdActiveIndex = 0;
      renderCmdList(e.target.value);
    });
    cmdInput?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdActiveIndex = Math.min(currentCmds.length - 1, state.cmdActiveIndex + 1);
        renderCmdList(cmdInput.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdActiveIndex = Math.max(0, state.cmdActiveIndex - 1);
        renderCmdList(cmdInput.value);
      } else if (e.key === "Enter" && currentCmds[state.cmdActiveIndex]) {
        e.preventDefault();
        const cmd = currentCmds[state.cmdActiveIndex];
        closeModal("cmd-modal");
        cmd.run();
      }
    });

    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const modal = document.getElementById("cmd-modal");
        if (modal.hidden) openCmdPalette();
        else closeModal("cmd-modal");
      } else if (e.key === "Escape") {
        ["cmd-modal", "project-modal", "resume-modal"].forEach((id) => {
          const el = document.getElementById(id);
          if (el && !el.hidden) closeModal(id);
        });
      }
    });

    window.addEventListener("beforeprint", renderResumeMirrors);
  }

  function init() {
    hydrateStaticIcons();
    applyPrefs();
    refreshAll();
    bindEvents();
    setupScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
