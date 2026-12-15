/* FocusGuard Showcase — Vanilla JS Interactions */

(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 1. Theme Toggle (Dark Aurora <-> Light Mindful)
  // -------------------------------------------------------------------------
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      themeIcon.textContent = "☾";
      themeLabel.textContent = "Dark";
    } else {
      root.removeAttribute("data-theme");
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Light";
    }
    try {
      localStorage.setItem("focusguard_showcase_theme", theme);
    } catch (_) {}
  }

  let initialTheme = "dark";
  try {
    const saved = localStorage.getItem("focusguard_showcase_theme");
    if (saved === "light" || saved === "dark") initialTheme = saved;
  } catch (_) {}
  applyTheme(initialTheme);

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
  });

  // -------------------------------------------------------------------------
  // 2. Hero Phone Preview Switcher
  // -------------------------------------------------------------------------
  const screenCaptions = {
    today: "Today Dashboard: Track your daily target progress, total opens, and tap the ring for top apps.",
    "top-apps": "Most Used Today: Tapping the balance ring opens a stacked share sheet ranked by foreground usage.",
    limits: "Apps & Limits: Customize daily boundaries, 80% heads-up warnings, and linked focus schedules.",
    focus: "Focus Sanctuary: Dedicated timer windows paired with synthesized on-device ambient soundscapes.",
    settings: "Privacy & Control: Verify permissions, export JSON/CSV locally, or wipe all on-device history."
  };

  const tabButtons = document.querySelectorAll(".screen-tab");
  const phoneViews = document.querySelectorAll(".phone-view");
  const phoneCaption = document.getElementById("phone-caption");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.screen;
      tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
      phoneViews.forEach((v) => v.classList.toggle("active", v.dataset.view === target));
      if (phoneCaption && screenCaptions[target]) {
        phoneCaption.textContent = screenCaptions[target];
      }
    });
  });

  // -------------------------------------------------------------------------
  // 3. Architecture Pipeline Selector
  // -------------------------------------------------------------------------
  const stages = [
    {
      title: "01. UsageEvents Stream (AndroidUsageStatsDataSource)",
      desc: "Every 15 seconds while the screen is interactive, FocusGuard reads local Android foreground/background events for user-enabled apps—filtering out built-in utilities like Clock or Calculator.",
      tag: "Local Only • Screen-On Adaptive"
    },
    {
      title: "02. Session Reconciler & Daily Aggregator (Room SQLite)",
      desc: "Pairs raw activity events cleanly across midnight boundaries and short screen-off intervals into deterministic UsageSession and DailyAppUsage records stored strictly on-device.",
      tag: "Room DB v2 • Deterministic"
    },
    {
      title: "03. Goal & Schedule Policy Engine (GoalPolicyEngine)",
      desc: "Evaluates active daily screen-time targets, per-app limits, 80% warning thresholds, active reminder schedules (Deep Work / Bedtime Wind-Down), and snooze windows.",
      tag: "Custom Thresholds • Scheduled"
    },
    {
      title: "04. Calm Alerts & 3-Second Pause (Mindful Interventions)",
      desc: "Delivers high-visibility gentle drawer notifications, in-app alert banners, persistent limit notices, or an intentional 3-second breathing check-in—never forcibly killing apps.",
      tag: "Non-Judgmental Guidance"
    }
  ];

  const pipelineNodes = document.querySelectorAll(".pipeline-node");
  const stageTitle = document.getElementById("stage-title");
  const stageDesc = document.getElementById("stage-desc");
  const stageTag = document.getElementById("stage-tag");

  pipelineNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = Number(node.dataset.stage || 0);
      pipelineNodes.forEach((n) => n.classList.toggle("active", n === node));
      const item = stages[idx];
      if (item && stageTitle && stageDesc && stageTag) {
        stageTitle.textContent = item.title;
        stageDesc.textContent = item.desc;
        stageTag.textContent = item.tag;
      }
    });
  });

  // -------------------------------------------------------------------------
  // 4. Interactive Weekly & Monthly Insights Demo
  // -------------------------------------------------------------------------
  const TARGET_MINS = 120;

  function formatDuration(mins) {
    if (mins <= 0) return "0m";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h`;
    return `${m}m`;
  }

  function makeDayDetails(label, subLabel, mins, opens, longest, longestApp, rhythm, apps) {
    return { label, subLabel, mins, opens, longest, longestApp, rhythm, apps };
  }

  const weeklyDays = [
    makeDayDetails("Mon, Dec 7", "M", 104, 41, "19m", "Chrome", [28, 44, 32], [
      ["Chrome Browser", 48, 46],
      ["YouTube", 31, 30],
      ["WhatsApp", 25, 24]
    ]),
    makeDayDetails("Tue, Dec 8", "T", 156, 62, "34m", "YouTube", [40, 68, 48], [
      ["YouTube", 72, 46],
      ["Chrome Browser", 51, 33],
      ["WhatsApp", 33, 21]
    ]),
    makeDayDetails("Wed, Dec 9", "W", 92, 35, "17m", "Chrome", [24, 38, 30], [
      ["Chrome Browser", 44, 48],
      ["WhatsApp", 27, 29],
      ["Maps", 21, 23]
    ]),
    makeDayDetails("Thu, Dec 10", "T", 174, 71, "38m", "Clash Royale", [36, 76, 62], [
      ["Clash Royale", 69, 40],
      ["YouTube", 58, 33],
      ["Chrome Browser", 47, 27]
    ]),
    makeDayDetails("Fri, Dec 11", "F", 114, 48, "24m", "Chrome", [31, 49, 34], [
      ["Chrome Browser", 52, 46],
      ["YouTube", 36, 32],
      ["WhatsApp", 26, 22]
    ]),
    makeDayDetails("Sat, Dec 12", "S", 84, 29, "18m", "YouTube", [22, 34, 28], [
      ["YouTube", 41, 49],
      ["WhatsApp", 24, 29],
      ["Maps", 19, 22]
    ]),
    makeDayDetails("Sun, Dec 13", "S", 68, 22, "14m", "WhatsApp", [18, 26, 24], [
      ["WhatsApp", 30, 44],
      ["Chrome Browser", 22, 32],
      ["YouTube", 16, 24]
    ])
  ];

  const monthlyDays = Array.from({ length: 31 }, (_, i) => {
    const dayNum = i + 1;
    const isFuture = dayNum > 11;
    const mins = isFuture ? 0 : [96, 138, 112, 148, 86, 108, 104, 156, 92, 174, 114][dayNum - 1];
    const opens = isFuture ? 0 : Math.round(mins * 0.41);
    const weekdays = ["T", "W", "T", "F", "S", "S", "M"];
    const wShort = ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"][i % 7];
    const morning = Math.round(mins * 0.27);
    const midday = Math.round(mins * 0.43);
    const evening = Math.max(0, mins - morning - midday);
    const topApp = dayNum % 2 === 0 ? "YouTube" : "Chrome Browser";
    return makeDayDetails(
      `${wShort}, Dec ${dayNum}`,
      String(dayNum),
      mins,
      opens,
      mins > 0 ? `${Math.max(11, Math.round(mins * 0.22))}m` : "0m",
      mins > 0 ? topApp.split(" ")[0] : "None",
      [morning, midday, evening],
      mins > 0
        ? [
            [topApp, Math.round(mins * 0.46), 46],
            ["WhatsApp", Math.round(mins * 0.31), 31],
            ["Maps", Math.max(1, mins - Math.round(mins * 0.77)), 23]
          ]
        : [],
      weekdays[i % 7]
    );
  });

  // Preserve weekday caption cleanly on monthly objects
  monthlyDays.forEach((d, i) => {
    d.weekChar = ["T", "W", "T", "F", "S", "S", "M"][i % 7];
  });

  let currentRange = "weekly";
  let selectedIdx = 4; // Initial entry selects Today (Fri, Dec 11)
  let arrowHideTimer = null;

  const barsTrack = document.getElementById("bars-track");
  const chartViewport = document.getElementById("chart-viewport");
  const scrollLeftBtn = document.getElementById("scroll-left-btn");
  const scrollRightBtn = document.getElementById("scroll-right-btn");
  const rangeButtons = document.querySelectorAll(".toggle-btn");
  const rangePill = document.getElementById("demo-range-pill");
  const avgTimeEl = document.getElementById("demo-avg-time");
  const balanceDaysEl = document.getElementById("demo-balance-days");
  const dateReadout = document.getElementById("selected-date-readout");
  const dateStatus = document.getElementById("selected-date-status");
  const breakdownDateBadge = document.getElementById("breakdown-date-badge");
  const microAvg = document.getElementById("micro-avg");
  const microOpens = document.getElementById("micro-opens");
  const microLongest = document.getElementById("micro-longest");
  const microLongestApp = document.getElementById("micro-longest-app");
  const rhythmList = document.getElementById("rhythm-list");
  const engagementList = document.getElementById("engagement-list");

  function updateArrowStates() {
    if (!barsTrack || !scrollLeftBtn || !scrollRightBtn) return;
    if (currentRange !== "monthly") {
      scrollLeftBtn.classList.remove("can-scroll");
      scrollRightBtn.classList.remove("can-scroll");
      return;
    }
    const canBack = barsTrack.scrollLeft > 4;
    const canFwd = barsTrack.scrollLeft + barsTrack.clientWidth < barsTrack.scrollWidth - 4;
    scrollLeftBtn.classList.toggle("can-scroll", canBack);
    scrollRightBtn.classList.toggle("can-scroll", canFwd);
  }

  function revealArrowsTemporarily() {
    if (!chartViewport || currentRange !== "monthly") return;
    updateArrowStates();
    chartViewport.classList.add("arrows-visible");
    clearTimeout(arrowHideTimer);
    arrowHideTimer = setTimeout(() => {
      chartViewport.classList.remove("arrows-visible");
    }, 2400);
  }

  function renderSelectedDayPanel(day) {
    if (!day) return;
    if (dateReadout) dateReadout.textContent = `${day.label} • ${formatDuration(day.mins)}`;
    if (dateStatus) {
      if (day.mins === 0) {
        dateStatus.textContent = "No activity";
        dateStatus.style.color = "var(--text-muted)";
      } else if (day.mins <= TARGET_MINS) {
        dateStatus.textContent = "Within balance";
        dateStatus.style.color = "var(--accent-mint)";
      } else {
        dateStatus.textContent = "Over target";
        dateStatus.style.color = "var(--accent-coral)";
      }
    }
    if (breakdownDateBadge) breakdownDateBadge.textContent = day.label;

    const avgSec = day.opens > 0 ? Math.round((day.mins * 60) / day.opens) : 0;
    const avgMinPart = Math.floor(avgSec / 60);
    const avgSecPart = avgSec % 60;
    if (microAvg) microAvg.textContent = day.opens > 0 ? `${avgMinPart}m ${avgSecPart}s` : "0m";
    if (microOpens) microOpens.textContent = day.opens > 999 ? "999+" : String(day.opens);
    if (microLongest) microLongest.textContent = day.longest;
    if (microLongestApp) microLongestApp.textContent = day.longestApp;

    const windows = [
      { name: "Morning (6 AM – 12 PM)", val: day.rhythm[0] },
      { name: "Midday (12 PM – 6 PM)", val: day.rhythm[1] },
      { name: "Evening (6 PM – 12 AM)", val: day.rhythm[2] }
    ];
    const maxW = Math.max(...windows.map((w) => w.val), 1);

    if (rhythmList) {
      rhythmList.innerHTML = windows
        .map((w) => {
          const pct = day.mins > 0 ? Math.max(8, Math.round((w.val / maxW) * 100)) : 8;
          return `
            <div>
              <div class="progress-item-top">
                <span>${w.name}</span>
                <strong>${formatDuration(w.val)}</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%;"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    if (engagementList) {
      if (day.apps.length === 0) {
        engagementList.innerHTML = `<div style="font-size:0.86rem;color:var(--text-muted);">No app usage recorded on ${day.label}.</div>`;
      } else {
        engagementList.innerHTML = day.apps
          .map(
            ([app, m, pct]) => `
            <div>
              <div class="progress-item-top">
                <span>${app}</span>
                <strong>${formatDuration(m)} (${pct}%)</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%;"></div>
              </div>
            </div>
          `
          )
          .join("");
      }
    }
  }

  function renderChart() {
    if (!barsTrack) return;
    const list = currentRange === "weekly" ? weeklyDays : monthlyDays;
    selectedIdx = Math.max(0, Math.min(selectedIdx, list.length - 1));

    barsTrack.className = `bars-track ${currentRange}`;
    const maxMins = Math.max(...list.map((d) => d.mins), TARGET_MINS, 60);

    barsTrack.innerHTML = list
      .map((day, idx) => {
        const isSel = idx === selectedIdx;
        const over = day.mins > TARGET_MINS;
        const barH = Math.max(8, Math.round((day.mins / maxMins) * 124));
        return `
          <button class="bar-slot ${isSel ? "selected" : ""} ${over ? "over" : ""}" data-idx="${idx}" type="button" aria-label="${day.label}: ${formatDuration(day.mins)}">
            ${isSel ? `<span class="bar-pill-tip">${formatDuration(day.mins)}</span>` : ""}
            <span class="bar-column" style="height:${barH}px;${day.mins === 0 && !isSel ? "opacity:0.28;" : ""}"></span>
            <span class="bar-label">${day.subLabel}</span>
            ${day.weekChar ? `<span class="bar-sub">${day.weekChar}</span>` : ""}
          </button>
        `;
      })
      .join("");

    barsTrack.querySelectorAll(".bar-slot").forEach((slot) => {
      slot.addEventListener("click", () => {
        // Always keep a date selected — tapping again keeps it selected
        selectedIdx = Number(slot.dataset.idx);
        renderChart();
        if (currentRange === "monthly") revealArrowsTemporarily();
      });
    });

    const activeCount = list.length;
    const totalMins = list.reduce((acc, d) => acc + d.mins, 0);
    const balanced = list.filter((d) => d.mins <= TARGET_MINS).length;

    if (rangePill) rangePill.textContent = currentRange === "weekly" ? "Dec 7 – Dec 13" : "Dec 1 – Dec 31";
    if (avgTimeEl) avgTimeEl.textContent = formatDuration(Math.round(totalMins / activeCount));
    if (balanceDaysEl) balanceDaysEl.textContent = `${balanced} of ${activeCount} days`;

    renderSelectedDayPanel(list[selectedIdx]);
    updateArrowStates();
  }

  rangeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.range;
      if (next === currentRange) return;
      currentRange = next;
      // Matches app rule: filtering defaults to starting date of filtered range
      selectedIdx = 0;
      rangeButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderChart();
      if (barsTrack) barsTrack.scrollLeft = 0;
      if (currentRange === "monthly") revealArrowsTemporarily();
    });
  });

  scrollLeftBtn?.addEventListener("click", () => {
    if (!barsTrack) return;
    barsTrack.scrollBy({ left: -240, behavior: "smooth" });
    revealArrowsTemporarily();
  });

  scrollRightBtn?.addEventListener("click", () => {
    if (!barsTrack) return;
    barsTrack.scrollBy({ left: 240, behavior: "smooth" });
    revealArrowsTemporarily();
  });

  barsTrack?.addEventListener("scroll", updateArrowStates);
  chartViewport?.addEventListener("mouseenter", revealArrowsTemporarily);
  chartViewport?.addEventListener("touchstart", revealArrowsTemporarily, { passive: true });
  chartViewport?.addEventListener("pointerdown", revealArrowsTemporarily);

  renderChart();

  // -------------------------------------------------------------------------
  // 5. Swappable Screenshot Placeholder Detection
  // -------------------------------------------------------------------------
  document.querySelectorAll(".shot-frame[data-screenshot]").forEach((frame) => {
    const src = frame.getAttribute("data-screenshot");
    const imgEl = frame.querySelector("img.real-shot");
    if (!src || !imgEl) return;

    const probe = new Image();
    probe.onload = () => {
      imgEl.src = src;
      frame.classList.add("has-image");
    };
    probe.onerror = () => {
      frame.classList.remove("has-image");
    };
    probe.src = src;
  });

  // -------------------------------------------------------------------------
  // 6. Interactive 3-Second Mindful Breath Pause Modal
  // -------------------------------------------------------------------------
  const modal = document.getElementById("pause-modal");
  const openPauseBtn = document.getElementById("open-pause-btn");
  const closePauseBtn = document.getElementById("close-pause-btn");
  const restartPauseBtn = document.getElementById("restart-pause-btn");
  const breathCircle = document.getElementById("breath-circle");
  const breathStatus = document.getElementById("breath-status");
  let pauseTimer = null;

  function startBreathCycle() {
    clearInterval(pauseTimer);
    if (!breathCircle || !breathStatus) return;

    let remaining = 3;
    breathCircle.textContent = String(remaining);
    breathStatus.textContent = "Breathe in gently...";
    breathCircle.classList.add("inhale");

    pauseTimer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        breathCircle.textContent = String(remaining);
        breathStatus.textContent = remaining === 1 ? "Exhale slowly..." : "Steady breath...";
        breathCircle.classList.toggle("inhale");
      } else {
        clearInterval(pauseTimer);
        breathCircle.textContent = "✓";
        breathCircle.classList.remove("inhale");
        breathStatus.textContent = "Ready to choose mindfully.";
      }
    }, 1000);
  }

  function openPauseModal() {
    modal?.classList.add("open");
    startBreathCycle();
  }

  function closePauseModal() {
    modal?.classList.remove("open");
    clearInterval(pauseTimer);
    breathCircle?.classList.remove("inhale");
  }

  openPauseBtn?.addEventListener("click", openPauseModal);
  closePauseBtn?.addEventListener("click", closePauseModal);
  restartPauseBtn?.addEventListener("click", startBreathCycle);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closePauseModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closePauseModal();
    }
  });

  // -------------------------------------------------------------------------
  // 7. Scroll Reveal Observer
  // -------------------------------------------------------------------------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
