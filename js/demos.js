/**
 * Interactive preview widgets inside the project modal.
 * Uses simple dummy records so visitors can try the main ideas in the browser.
 */
(function () {
  let activeTimerId = null;

  function clearActiveTimer() {
    if (activeTimerId !== null) {
      window.clearInterval(activeTimerId);
      activeTimerId = null;
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function mountTrackerDemo(container) {
    clearActiveTimer();

    const state = {
      dailyLimitMin: 180,
      apps: [
        { id: "social", name: "Social Feed", usedMin: 74, limitMin: 60, blocked: false },
        { id: "video", name: "Short Video", usedMin: 52, limitMin: 45, blocked: false },
        { id: "chat", name: "Messaging", usedMin: 36, limitMin: 60, blocked: false },
        { id: "study", name: "Study Docs", usedMin: 41, limitMin: 120, blocked: false }
      ],
      pomoSeconds: 25 * 60,
      pomoRunning: false,
      xp: 140,
      streak: 4
    };

    function formatClock(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    }

    function render() {
      const totalUsed = state.apps.reduce((sum, a) => sum + a.usedMin, 0);
      const overLimit = totalUsed > state.dailyLimitMin;
      const pctOfDay = Math.min(100, Math.round((totalUsed / state.dailyLimitMin) * 100));
      const level = Math.floor(state.xp / 100) + 1;
      const xpPct = state.xp % 100;

      container.innerHTML = `
        <p class="demo-note">
          Sample preview using dummy data — nothing is sent anywhere.
        </p>
        <div class="demo-layout">
          <div class="demo-card">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
              <div>
                <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">Daily screen-time limits</h3>
                <p id="tracker-daily-summary" style="margin:2px 0 0;font-size:0.84rem;color:var(--ink-muted);">
                  Today: <strong>${totalUsed} min</strong> of ${state.dailyLimitMin} min (${pctOfDay}%)
                </p>
              </div>
              <span id="tracker-status-badge" class="badge ${overLimit ? "badge-warn" : "badge-success"}">
                ${overLimit ? "Over limit" : "Within limit"}
              </span>
            </div>

            <div class="field">
              <label for="tracker-limit-range">Daily limit: <strong>${state.dailyLimitMin} min</strong></label>
              <input
                type="range"
                id="tracker-limit-range"
                min="90"
                max="300"
                step="15"
                value="${state.dailyLimitMin}"
                style="width:100%;accent-color:var(--accent);"
              />
            </div>

            <div>
              ${state.apps
                .map((app) => {
                  const pct = Math.min(100, Math.round((app.usedMin / app.limitMin) * 100));
                  const exceeded = app.usedMin >= app.limitMin;
                  const isBlocked = app.blocked || exceeded;
                  return `
                    <div class="demo-app-row">
                      <div class="demo-app-top">
                        <span><strong>${esc(app.name)}</strong> · ${app.usedMin} / ${app.limitMin} min</span>
                        <button
                          type="button"
                          class="btn btn-sm ${isBlocked ? "btn-danger" : "btn-secondary"}"
                          data-toggle-block="${esc(app.id)}"
                          style="padding:3px 9px;font-size:0.75rem;"
                        >
                          ${app.blocked ? "Unblock" : exceeded ? "Limit hit" : "Block"}
                        </button>
                      </div>
                      <div class="demo-app-bar">
                        <div class="demo-app-fill ${isBlocked ? "is-blocked" : ""}" style="width:${pct}%"></div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>

            <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);">
              Data stays fast locally in SQLite and syncs with Firebase Firestore.
            </p>
          </div>

          <div class="demo-card">
            <div>
              <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">Pomodoro timer</h3>
              <p style="margin:2px 0 0;font-size:0.84rem;color:var(--ink-muted);">Finish a focus block to earn points.</p>
            </div>

            <div class="pomo-display">
              <div class="pomo-time" id="pomo-clock">${formatClock(state.pomoSeconds)}</div>
              <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:4px;">
                ${state.pomoRunning ? "Session running" : "Ready when you are"}
              </div>
              <div class="pomo-controls">
                <button type="button" class="btn btn-sm btn-primary" id="pomo-toggle">
                  ${state.pomoRunning ? "Pause" : "Start"}
                </button>
                <button type="button" class="btn btn-sm btn-secondary" id="pomo-reset">Reset</button>
                <button type="button" class="btn btn-sm btn-secondary" id="pomo-complete">+25 XP</button>
              </div>
            </div>

            <div style="display:grid;gap:7px;">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
                <span>Level ${level}</span>
                <span style="color:var(--ink-muted);font-family:var(--font-mono);font-size:0.78rem;">${state.xp} XP · ${state.streak}d streak</span>
              </div>
              <div class="xp-bar">
                <div class="xp-fill" style="width:${xpPct}%"></div>
              </div>
              <span style="font-size:0.78rem;color:var(--ink-muted);">${100 - xpPct} XP to level ${level + 1}</span>
            </div>
          </div>
        </div>
      `;

      const range = container.querySelector("#tracker-limit-range");
      if (range) {
        range.addEventListener("input", (e) => {
          state.dailyLimitMin = Number(e.target.value);
          const sum = state.apps.reduce((acc, a) => acc + a.usedMin, 0);
          const over = sum > state.dailyLimitMin;
          const pct = Math.min(100, Math.round((sum / state.dailyLimitMin) * 100));
          const lbl = container.querySelector('label[for="tracker-limit-range"] strong');
          if (lbl) lbl.textContent = `${state.dailyLimitMin} min`;
          const sub = container.querySelector("#tracker-daily-summary");
          if (sub) sub.innerHTML = `Today: <strong>${sum} min</strong> of ${state.dailyLimitMin} min (${pct}%)`;
          const badge = container.querySelector("#tracker-status-badge");
          if (badge) {
            badge.className = `badge ${over ? "badge-warn" : "badge-success"}`;
            badge.textContent = over ? "Over limit" : "Within limit";
          }
        });
      }

      container.querySelectorAll("[data-toggle-block]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-toggle-block");
          const app = state.apps.find((a) => a.id === id);
          if (app) {
            app.blocked = !app.blocked;
            render();
          }
        });
      });

      const toggleBtn = container.querySelector("#pomo-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          state.pomoRunning = !state.pomoRunning;
          if (state.pomoRunning) {
            clearActiveTimer();
            activeTimerId = window.setInterval(() => {
              if (state.pomoSeconds > 0) {
                state.pomoSeconds -= 1;
                const el = container.querySelector("#pomo-clock");
                if (el) el.textContent = formatClock(state.pomoSeconds);
              } else {
                clearActiveTimer();
                state.pomoRunning = false;
                state.xp += 25;
                state.streak += 1;
                state.pomoSeconds = 25 * 60;
                render();
              }
            }, 1000);
          } else {
            clearActiveTimer();
          }
          render();
        });
      }

      container.querySelector("#pomo-reset")?.addEventListener("click", () => {
        clearActiveTimer();
        state.pomoRunning = false;
        state.pomoSeconds = 25 * 60;
        render();
      });

      container.querySelector("#pomo-complete")?.addEventListener("click", () => {
        state.xp += 25;
        render();
      });
    }

    render();
  }

  function mountLabDemo(container) {
    clearActiveTimer();

    const state = {
      role: "user",
      nextId: 103,
      appointments: [
        { id: "LAB-101", patient: "Sample User A", test: "Complete Blood Count", slot: "22 Dec · 10:00 AM", status: "Approved" },
        { id: "LAB-102", patient: "Sample User B", test: "Lipid Profile", slot: "22 Dec · 11:30 AM", status: "Pending" }
      ],
      notifications: [
        "LAB-101 was approved by the technician.",
        "LAB-102 is waiting for technician review."
      ]
    };

    function badgeClass(status) {
      if (status === "Approved") return "badge-success";
      if (status === "Rejected") return "badge-warn";
      return "badge-accent";
    }

    function render() {
      const pendingCount = state.appointments.filter((a) => a.status === "Pending").length;

      container.innerHTML = `
        <p class="demo-note">
          Sample workflow using dummy entries — no backend or GlassFish server runs in the browser.
        </p>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div class="role-switch" role="group" aria-label="Switch view">
            <button type="button" class="role-btn ${state.role === "user" ? "is-active" : ""}" data-lab-role="user">
              User view
            </button>
            <button type="button" class="role-btn ${state.role === "tech" ? "is-active" : ""}" data-lab-role="tech">
              Technician (${pendingCount} waiting)
            </button>
          </div>
          <span class="meta-line">JSP/Servlets · MySQL · GlassFish</span>
        </div>

        <div class="demo-layout">
          <div class="demo-card">
            ${
              state.role === "user"
                ? `
                <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">Book a lab test</h3>
                <form id="lab-book-form" class="form-grid">
                  <div class="field">
                    <label for="lab-patient">Name</label>
                    <input class="input" id="lab-patient" required placeholder="Sample name" value="Sample User C" />
                  </div>
                  <div class="form-row-2">
                    <div class="field">
                      <label for="lab-test">Test</label>
                      <select class="select" id="lab-test">
                        <option>Complete Blood Count</option>
                        <option>Thyroid Panel</option>
                        <option>Blood Glucose</option>
                        <option>Lipid Profile</option>
                      </select>
                    </div>
                    <div class="field">
                      <label for="lab-slot">Slot</label>
                      <select class="select" id="lab-slot">
                        <option>23 Dec · 09:00 AM</option>
                        <option>23 Dec · 11:00 AM</option>
                        <option>24 Dec · 02:30 PM</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-sm btn-primary" style="justify-self:start;">
                    Submit request
                  </button>
                </form>
                `
                : `
                <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">Pending requests</h3>
                <p style="margin:0;font-size:0.84rem;color:var(--ink-muted);">
                  Approve or reject incoming requests to notify the user.
                </p>
                `
            }

            <div>
              ${state.appointments
                .map(
                  (item) => `
                  <div class="lab-queue-item">
                    <div>
                      <div style="font-size:0.88rem;font-weight:600;">${esc(item.id)} · ${esc(item.test)}</div>
                      <div style="font-size:0.78rem;color:var(--ink-muted);">${esc(item.patient)} — ${esc(item.slot)}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <span class="badge ${badgeClass(item.status)}">${esc(item.status)}</span>
                      ${
                        state.role === "tech" && item.status === "Pending"
                          ? `
                          <button type="button" class="btn btn-sm btn-primary" style="padding:3px 9px;font-size:0.75rem;" data-lab-action="Approved" data-lab-id="${esc(item.id)}">Approve</button>
                          <button type="button" class="btn btn-sm btn-danger" style="padding:3px 9px;font-size:0.75rem;" data-lab-action="Rejected" data-lab-id="${esc(item.id)}">Reject</button>
                          `
                          : ""
                      }
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="demo-card">
            <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">Updates</h3>
            <p style="margin:0;font-size:0.82rem;color:var(--ink-muted);">Notifications triggered as requests move through review.</p>
            <div class="notif-feed">
              ${state.notifications.map((n) => `<div class="notif-item">${esc(n)}</div>`).join("")}
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-lab-role]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.role = btn.getAttribute("data-lab-role");
          render();
        });
      });

      container.querySelector("#lab-book-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const patient = container.querySelector("#lab-patient").value.trim() || "Guest";
        const test = container.querySelector("#lab-test").value;
        const slot = container.querySelector("#lab-slot").value;
        const id = `LAB-${state.nextId++}`;
        state.appointments.unshift({ id, patient, test, slot, status: "Pending" });
        state.notifications.unshift(`${id} booked for ${test} (${slot}) — waiting for approval.`);
        render();
      });

      container.querySelectorAll("[data-lab-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-lab-id");
          const action = btn.getAttribute("data-lab-action");
          const appt = state.appointments.find((a) => a.id === id);
          if (!appt) return;
          appt.status = action;
          state.notifications.unshift(`${id} (${appt.test}) marked ${action.toLowerCase()} by the technician.`);
          render();
        });
      });
    }

    render();
  }

  function mountGenericDemo(container, project) {
    clearActiveTimer();
    container.innerHTML = `
      <p class="demo-note">No interactive mockup is attached to this entry yet — here is its outline:</p>
      <div class="arch-flow">
        ${(project.architecture && project.architecture.length
          ? project.architecture
          : [{ label: "Overview", detail: project.summary }]
        )
          .map(
            (step, idx) => `
            <div class="arch-node">
              <div class="arch-step">${idx + 1}.</div>
              <div class="arch-label">${esc(step.label)}</div>
              <p class="arch-detail">${esc(step.detail)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  window.PORTFOLIO_DEMOS = {
    mount(container, project) {
      if (project.demoType === "tracker") mountTrackerDemo(container);
      else if (project.demoType === "lab") mountLabDemo(container);
      else mountGenericDemo(container, project);
    },
    cleanup: clearActiveTimer
  };
})();

