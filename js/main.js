/**
 * Logika interaktif utama untuk Website Edukasi Pancasila.
 * Mengelola progres eksplorasi, pemutar video kustom, hotspot Garuda,
 * panggung interaktif Lima Sila, linimasa sejarah, kuis, dan animasi scroll.
 */

(function () {
  "use strict";

  const DATA = window.PANCASILA_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. STATE & PROGRESS TRACKER
     ======================================================================== */
  const state = {
    videoExplored: false,
    garudaExplored: new Set(["sayap"]),
    silaExplored: new Set([1]),
    timelineExplored: new Set(["t1"]),
    quizCompleted: false,
    activeGarudaIdx: 0,
    activeSilaIdx: 0,
    activeSilaContext: "keluarga",
    activeTimelineIdx: 0,
    quizIdx: 0,
    quizScore: 0,
    quizAnswered: false
  };

  const progressEls = {
    pillBtn: document.getElementById("progressPillBtn"),
    popover: document.getElementById("progressPopover"),
    closePopoverBtn: document.getElementById("closePopoverBtn"),
    percentText: document.getElementById("progressPercent"),
    ringFill: document.getElementById("progressRingFill"),
    checklist: document.getElementById("progressChecklist"),
    garudaCount: document.getElementById("trackGarudaCount"),
    silaCount: document.getElementById("trackSilaCount"),
    timelineCount: document.getElementById("trackTimelineCount")
  };

  function updateExplorationProgress() {
    // Total weight: Video (1) + Garuda (6) + Sila (5) + Timeline (5) + Quiz (1) = 18 units
    const totalUnits = 1 + DATA.garudaHotspots.length + DATA.sila.length + DATA.timeline.length + 1;
    const doneUnits =
      (state.videoExplored ? 1 : 0) +
      state.garudaExplored.size +
      state.silaExplored.size +
      state.timelineExplored.size +
      (state.quizCompleted ? 1 : 0);

    const pct = Math.round((doneUnits / totalUnits) * 100);
    const circumference = 94.25; // 2 * pi * 15
    const offset = circumference - (pct / 100) * circumference;

    if (progressEls.percentText) progressEls.percentText.textContent = `${pct}%`;
    if (progressEls.ringFill) progressEls.ringFill.style.strokeDashoffset = String(offset);

    if (progressEls.garudaCount) {
      progressEls.garudaCount.textContent = `${state.garudaExplored.size}/${DATA.garudaHotspots.length}`;
    }
    if (progressEls.silaCount) {
      progressEls.silaCount.textContent = `${state.silaExplored.size}/${DATA.sila.length}`;
    }
    if (progressEls.timelineCount) {
      progressEls.timelineCount.textContent = `${state.timelineExplored.size}/${DATA.timeline.length}`;
    }

    const markItem = (track, isDone) => {
      const li = progressEls.checklist?.querySelector(`[data-track="${track}"]`);
      if (li) li.classList.toggle("completed", isDone);
    };

    markItem("video", state.videoExplored);
    markItem("garuda", state.garudaExplored.size === DATA.garudaHotspots.length);
    markItem("sila", state.silaExplored.size === DATA.sila.length);
    markItem("timeline", state.timelineExplored.size === DATA.timeline.length);
    markItem("quiz", state.quizCompleted);
  }

  function initProgressPopover() {
    const { pillBtn, popover, closePopoverBtn } = progressEls;
    if (!pillBtn || !popover) return;

    const togglePopover = (forceOpen) => {
      const isOpen = typeof forceOpen === "boolean" ? forceOpen : popover.hidden;
      popover.hidden = !isOpen;
      pillBtn.setAttribute("aria-expanded", String(isOpen));
    };

    pillBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePopover();
    });

    closePopoverBtn?.addEventListener("click", () => togglePopover(false));

    document.addEventListener("click", (e) => {
      if (!popover.hidden && !popover.contains(e.target) && !pillBtn.contains(e.target)) {
        togglePopover(false);
      }
    });
  }

  /* ========================================================================
     2. NAVIGATION, MOBILE DRAWER & SCROLL SPY
     ======================================================================== */
  function initNavigation() {
    const menuBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    const scrollBar = document.getElementById("scrollMeterBar");
    const navLinks = document.querySelectorAll(".nav-link");
    const drawerLinks = document.querySelectorAll(".drawer-link");
    const sections = document.querySelectorAll("main section[id]");

    const setDrawerOpen = (open) => {
      if (!drawer || !menuBtn) return;
      drawer.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    menuBtn?.addEventListener("click", () => {
      setDrawerOpen(drawer.hidden);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    // Scroll meter & active section spy
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      if (scrollBar) scrollBar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === id));
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  /* ========================================================================
     3. CUSTOM VIDEO STORYTELLING PLAYER (WITH STORYBOARD FALLBACK)
     ======================================================================== */
  function initVideoPlayer() {
    const frame = document.getElementById("videoFrame");
    const video = document.getElementById("introVideo");
    const centerPlay = document.getElementById("videoCenterPlay");
    const playBtn = document.getElementById("vcPlayBtn");
    const muteBtn = document.getElementById("vcMuteBtn");
    const scrubber = document.getElementById("vcScrubber");
    const timeDisplay = document.getElementById("vcTime");
    const fsBtn = document.getElementById("vcFullscreenBtn");
    const fallback = document.getElementById("videoFallback");
    const retryBtn = document.getElementById("retryVideoBtn");
    const transcriptBtn = document.getElementById("transcriptToggleBtn");
    const transcriptBox = document.getElementById("videoTranscript");
    const sbStage = document.getElementById("storyboardStage");
    const sbStep = document.getElementById("sbStep");
    const sbTitle = document.getElementById("sbTitle");
    const sbDesc = document.getElementById("sbDesc");

    if (!video || !frame) return;

    video.muted = true;
    const hasVideoSource = Boolean(video.querySelector("source")?.getAttribute("src"));

    const storyboardSlides = [
      { step: "Bab 1 / 4", title: "PANCASILA", desc: "Lima Sila · Satu Jiwa Bangsa Indonesia" },
      { step: "Bab 2 / 4", title: "1. Ketuhanan · 2. Kemanusiaan", desc: "3. Persatuan · 4. Kerakyatan · 5. Keadilan Sosial" },
      { step: "Bab 3 / 4", title: "Bhinneka Tunggal Ika", desc: "Berbeda-beda tetapi tetap satu jua" },
      { step: "Bab 4 / 4", title: "Jelajahi Nilai & Maknanya", desc: "Fondasi Hidup Berbangsa dan Bernegara" }
    ];

    const sbDuration = 16;
    let sbCurrentTime = 0;
    let sbPlaying = false;
    let sbTimer = null;
    let lastSlideIdx = -1;

    const formatTime = (sec) => {
      if (!Number.isFinite(sec)) return "0:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${s.toString().padStart(2, "0")}`;
    };

    const syncPlayUI = (isPlaying) => {
      frame.classList.toggle("is-playing", isPlaying);
      const iconPlay = playBtn?.querySelector(".icon-play");
      const iconPause = playBtn?.querySelector(".icon-pause");
      if (iconPlay) iconPlay.hidden = isPlaying;
      if (iconPause) iconPause.hidden = !isPlaying;
      playBtn?.setAttribute("aria-label", isPlaying ? "Jeda video" : "Putar video");
    };

    const renderStoryboardAt = (t) => {
      sbCurrentTime = Math.max(0, Math.min(sbDuration, t));
      const pct = (sbCurrentTime / sbDuration) * 100;
      if (scrubber) scrubber.value = String(pct);
      if (timeDisplay) timeDisplay.textContent = `${formatTime(sbCurrentTime)} / ${formatTime(sbDuration)}`;

      const slideIdx = Math.min(storyboardSlides.length - 1, Math.floor((sbCurrentTime / sbDuration) * storyboardSlides.length));
      if (slideIdx !== lastSlideIdx) {
        lastSlideIdx = slideIdx;
        const s = storyboardSlides[slideIdx];
        if (sbStep) sbStep.textContent = s.step;
        if (sbTitle) sbTitle.textContent = s.title;
        if (sbDesc) sbDesc.textContent = s.desc;
      }
    };

    const stopStoryboard = () => {
      sbPlaying = false;
      if (sbTimer) {
        window.clearInterval(sbTimer);
        sbTimer = null;
      }
      syncPlayUI(false);
    };

    const startStoryboard = () => {
      if (sbCurrentTime >= sbDuration) sbCurrentTime = 0;
      if (sbStage) sbStage.hidden = false;
      sbPlaying = true;
      syncPlayUI(true);
      if (!state.videoExplored) {
        state.videoExplored = true;
        updateExplorationProgress();
      }
      renderStoryboardAt(sbCurrentTime);
      sbTimer = window.setInterval(() => {
        sbCurrentTime += 0.25;
        if (sbCurrentTime >= sbDuration) {
          renderStoryboardAt(sbDuration);
          stopStoryboard();
        } else {
          renderStoryboardAt(sbCurrentTime);
        }
      }, 250);
    };

    const syncMuteUI = () => {
      const muted = video.muted;
      const iconMuted = muteBtn?.querySelector(".icon-muted");
      const iconUnmuted = muteBtn?.querySelector(".icon-unmuted");
      if (iconMuted) iconMuted.hidden = !muted;
      if (iconUnmuted) iconUnmuted.hidden = muted;
      muteBtn?.setAttribute("aria-pressed", String(muted));
      muteBtn?.setAttribute("aria-label", muted ? "Aktifkan suara" : "Matikan suara");
    };

    const togglePlay = () => {
      if (!hasVideoSource) {
        if (sbPlaying) stopStoryboard();
        else startStoryboard();
        return;
      }
      if (video.paused || video.ended) {
        video.play().catch(() => startStoryboard());
      } else {
        video.pause();
      }
    };

    centerPlay?.addEventListener("click", togglePlay);
    playBtn?.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    sbStage?.addEventListener("click", togglePlay);

    if (hasVideoSource) {
      video.addEventListener("play", () => {
        syncPlayUI(true);
        if (!state.videoExplored) {
          state.videoExplored = true;
          updateExplorationProgress();
        }
      });
      video.addEventListener("pause", () => syncPlayUI(false));
      video.addEventListener("ended", () => syncPlayUI(false));
      video.addEventListener("loadedmetadata", () => {
        if (timeDisplay) timeDisplay.textContent = `0:00 / ${formatTime(video.duration)}`;
        if (fallback) fallback.hidden = true;
      });
      video.addEventListener("timeupdate", () => {
        const dur = video.duration || 16;
        const pct = (video.currentTime / dur) * 100;
        if (scrubber) scrubber.value = String(pct);
        if (timeDisplay) timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(dur)}`;
      });
    }

    scrubber?.addEventListener("input", () => {
      if (!hasVideoSource) {
        if (sbStage) sbStage.hidden = false;
        renderStoryboardAt((Number(scrubber.value) / 100) * sbDuration);
        return;
      }
      const dur = video.duration || 16;
      video.currentTime = (Number(scrubber.value) / 100) * dur;
    });

    muteBtn?.addEventListener("click", () => {
      video.muted = !video.muted;
      syncMuteUI();
    });

    fsBtn?.addEventListener("click", () => {
      if (document.fullscreenElement) {
        document.exitFullscreen?.();
      } else {
        frame.requestFullscreen?.();
      }
    });

    const showFallback = () => {
      if (fallback) fallback.hidden = false;
    };

    if (hasVideoSource) {
      video.addEventListener("error", showFallback);
      video.querySelector("source")?.addEventListener("error", showFallback);
    }

    retryBtn?.addEventListener("click", () => {
      if (fallback) fallback.hidden = true;
      if (hasVideoSource) video.load();
    });

    transcriptBtn?.addEventListener("click", () => {
      if (!transcriptBox) return;
      const willOpen = transcriptBox.hidden;
      transcriptBox.hidden = !willOpen;
      transcriptBtn.setAttribute("aria-expanded", String(willOpen));
    });

    syncMuteUI();
    syncPlayUI(false);
  }

  /* ========================================================================
     4. INTERACTIVE GARUDA PANCASILA HOTSPOTS
     ======================================================================== */
  function initGarudaExplorer() {
    const hotspotLayer = document.getElementById("hotspotLayer");
    const pillsWrap = document.getElementById("hotspotPills");
    const svgParts = document.querySelectorAll(".garuda-part");
    const badgeEl = document.getElementById("garudaBadge");
    const titleEl = document.getElementById("garudaTitle");
    const summaryEl = document.getElementById("garudaSummary");
    const detailEl = document.getElementById("garudaDetail");
    const prevBtn = document.getElementById("garudaPrevBtn");
    const nextBtn = document.getElementById("garudaNextBtn");

    const hotspots = DATA.garudaHotspots;
    if (!hotspotLayer || !pillsWrap) return;

    const selectHotspot = (index) => {
      const safeIdx = (index + hotspots.length) % hotspots.length;
      state.activeGarudaIdx = safeIdx;
      const item = hotspots[safeIdx];

      state.garudaExplored.add(item.id);
      updateExplorationProgress();

      // Update panel
      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (summaryEl) summaryEl.textContent = item.summary;
      if (detailEl) detailEl.textContent = item.detail;

      // Update dots & pills
      hotspotLayer.querySelectorAll(".hotspot-dot").forEach((dot, idx) => {
        const hId = hotspots[idx].id;
        dot.classList.toggle("active", idx === safeIdx);
        dot.classList.toggle("explored", state.garudaExplored.has(hId));
        dot.setAttribute("aria-pressed", String(idx === safeIdx));
      });

      pillsWrap.querySelectorAll(".hotspot-pill").forEach((pill, idx) => {
        pill.classList.toggle("active", idx === safeIdx);
        pill.setAttribute("aria-selected", String(idx === safeIdx));
      });

      // Highlight corresponding SVG group
      svgParts.forEach((part) => {
        const match = part.dataset.part === item.id;
        part.classList.toggle("is-highlighted", match);
        part.classList.toggle("is-dimmed", !match);
      });
    };

    // Build hotspot dots & pills
    hotspots.forEach((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hotspot-dot";
      dot.style.left = `${item.coords.x}%`;
      dot.style.top = `${item.coords.y}%`;
      dot.textContent = String(idx + 1);
      dot.setAttribute("aria-label", `Periksa ${item.label}`);
      dot.addEventListener("click", () => selectHotspot(idx));
      hotspotLayer.appendChild(dot);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "hotspot-pill";
      pill.setAttribute("role", "tab");
      pill.textContent = item.label;
      pill.addEventListener("click", () => selectHotspot(idx));
      pillsWrap.appendChild(pill);
    });

    // Clickable SVG parts
    svgParts.forEach((part) => {
      part.addEventListener("click", () => {
        const idx = hotspots.findIndex((h) => h.id === part.dataset.part);
        if (idx !== -1) selectHotspot(idx);
      });
    });

    prevBtn?.addEventListener("click", () => selectHotspot(state.activeGarudaIdx - 1));
    nextBtn?.addEventListener("click", () => selectHotspot(state.activeGarudaIdx + 1));

    selectHotspot(0);
  }

  /* ========================================================================
     5. EKSPLORASI INTERAKTIF LIMA SILA
     ======================================================================== */
  function getSilaEmblemSvg(silaNumber) {
    switch (silaNumber) {
      case 1: // Bintang Emas
        return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <polygon points="60,10 73,42 108,45 81,68 90,102 60,84 30,102 39,68 12,45 47,42" fill="#E0B655" stroke="#FFF4D2" stroke-width="2.5" stroke-linejoin="round"/>
        </svg>`;
      case 2: // Rantai Emas (persegi & lingkaran saling mengait)
        return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="38" stroke="#E0B655" stroke-width="4" stroke-dasharray="12 8"/>
          <rect x="24" y="48" width="22" height="22" rx="4" stroke="#F8F5EE" stroke-width="4" fill="#C42B2B"/>
          <circle cx="60" cy="59" r="12" stroke="#E0B655" stroke-width="4" fill="#181A1F"/>
          <rect x="74" y="48" width="22" height="22" rx="4" stroke="#F8F5EE" stroke-width="4" fill="#C42B2B"/>
          <circle cx="60" cy="24" r="10" stroke="#E0B655" stroke-width="3.5" fill="#181A1F"/>
          <circle cx="60" cy="95" r="10" stroke="#E0B655" stroke-width="3.5" fill="#181A1F"/>
        </svg>`;
      case 3: // Pohon Beringin
        return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M60,16 C34,16 18,34 22,56 C18,68 28,78 44,76 L76,76 C92,78 102,68 98,56 C102,34 86,16 60,16 Z" fill="#2E7D52" stroke="#8AD3A8" stroke-width="2.5"/>
          <path d="M54,70 L54,104 M66,70 L66,104 M42,74 L40,98 M78,74 L80,98" stroke="#C89B3C" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M35,104 L85,104" stroke="#E0B655" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
      case 4: // Kepala Banteng
        return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M20,26 C18,46 28,58 40,60 L44,88 C44,98 76,98 76,88 L80,60 C92,58 102,46 100,26 C92,38 82,42 74,40 L46,40 C38,42 28,38 20,26 Z" fill="#2A2D34" stroke="#E0B655" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="48" cy="60" r="3.5" fill="#E0B655"/>
          <circle cx="72" cy="60" r="3.5" fill="#E0B655"/>
          <path d="M52,82 Q60,88 68,82" stroke="#D66C2C" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
      case 5: // Padi dan Kapas
      default:
        return `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M38,98 C30,72 32,42 48,22" stroke="#E0B655" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="34" cy="40" rx="6" ry="4" transform="rotate(-30 34 40)" fill="#E0B655"/>
          <ellipse cx="31" cy="54" rx="6" ry="4" transform="rotate(-25 31 54)" fill="#E0B655"/>
          <ellipse cx="32" cy="68" rx="6" ry="4" transform="rotate(-15 32 68)" fill="#E0B655"/>
          <path d="M82,98 C90,72 88,42 72,22" stroke="#2E7D52" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="84" cy="40" r="8" fill="#F8F5EE" stroke="#2E7D52" stroke-width="2"/>
          <circle cx="87" cy="57" r="8" fill="#F8F5EE" stroke="#2E7D52" stroke-width="2"/>
          <circle cx="84" cy="74" r="8" fill="#F8F5EE" stroke="#2E7D52" stroke-width="2"/>
        </svg>`;
    }
  }

  function initSilaExplorer() {
    const selector = document.getElementById("silaSelector");
    const panel = document.getElementById("silaContentPanel");
    const emblemRing = document.getElementById("silaEmblemRing");
    const emblemSvg = document.getElementById("silaEmblemSvg");
    const symbolName = document.getElementById("silaSymbolName");
    const numberBadge = document.getElementById("silaNumberBadge");
    const bunyiEl = document.getElementById("silaBunyi");
    const maknaEl = document.getElementById("silaMakna");
    const valuesGrid = document.getElementById("silaValuesGrid");
    const practiceText = document.getElementById("silaPracticeText");
    const ctxTabs = document.getElementById("contextTabs");
    const prevBtn = document.getElementById("silaPrevBtn");
    const nextBtn = document.getElementById("silaNextBtn");
    const stepIndicator = document.getElementById("silaStepIndicator");

    if (!selector || !panel) return;

    const silas = DATA.sila;

    const renderPracticeText = () => {
      const current = silas[state.activeSilaIdx];
      if (practiceText) {
        practiceText.textContent = current.penerapan[state.activeSilaContext];
      }
    };

    const selectSila = (index) => {
      const safeIdx = (index + silas.length) % silas.length;
      state.activeSilaIdx = safeIdx;
      const item = silas[safeIdx];

      state.silaExplored.add(item.number);
      updateExplorationProgress();

      // Update selector buttons
      selector.querySelectorAll(".sila-tab").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === safeIdx);
        btn.setAttribute("aria-selected", String(idx === safeIdx));
      });

      const applyContent = () => {
        if (emblemSvg) emblemSvg.innerHTML = getSilaEmblemSvg(item.number);
        if (emblemRing) emblemRing.style.borderColor = item.color;
        if (symbolName) symbolName.textContent = item.symbolName;
        if (numberBadge) {
          numberBadge.textContent = `Sila Ke-${item.number} (${item.roman})`;
          numberBadge.style.backgroundColor = item.colorSoft;
          numberBadge.style.color = item.color;
        }
        if (bunyiEl) bunyiEl.textContent = item.bunyi;
        if (maknaEl) maknaEl.textContent = item.makna;
        if (stepIndicator) stepIndicator.textContent = `${item.number} / ${silas.length}`;

        if (valuesGrid) {
          valuesGrid.innerHTML = item.nilai
            .map(
              (v) =>
                `<div class="value-card"><strong>${v.judul}</strong><span>${v.desc}</span></div>`
            )
            .join("");
        }

        renderPracticeText();
      };

      if (prefersReducedMotion) {
        applyContent();
      } else {
        panel.classList.add("is-switching");
        window.setTimeout(() => {
          applyContent();
          panel.classList.remove("is-switching");
        }, 140);
      }
    };

    // Build selector tabs
    silas.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sila-tab";
      btn.setAttribute("role", "tab");
      btn.innerHTML = `<span class="sila-tab-num">Sila ${item.roman}</span><span class="sila-tab-title">${item.shortTitle}</span>`;
      btn.addEventListener("click", () => selectSila(idx));
      selector.appendChild(btn);
    });

    // Context tabs
    ctxTabs?.querySelectorAll(".ctx-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeSilaContext = tab.dataset.ctx;
        ctxTabs.querySelectorAll(".ctx-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        renderPracticeText();
      });
    });

    prevBtn?.addEventListener("click", () => selectSila(state.activeSilaIdx - 1));
    nextBtn?.addEventListener("click", () => selectSila(state.activeSilaIdx + 1));

    selectSila(0);
  }

  /* ========================================================================
     6. INTERACTIVE TIMELINE SEJARAH
     ======================================================================== */
  function initTimeline() {
    const track = document.getElementById("timelineTrack");
    const dateEl = document.getElementById("tdDate");
    const phaseEl = document.getElementById("tdPhase");
    const titleEl = document.getElementById("tdTitle");
    const figureEl = document.getElementById("tdFigure");
    const summaryEl = document.getElementById("tdSummary");
    const quoteEl = document.getElementById("tdQuote");
    const sigEl = document.getElementById("tdSignificance");
    const prevBtn = document.getElementById("tlPrevBtn");
    const nextBtn = document.getElementById("tlNextBtn");

    if (!track) return;
    const events = DATA.timeline;

    const selectEvent = (index) => {
      const safeIdx = (index + events.length) % events.length;
      state.activeTimelineIdx = safeIdx;
      const ev = events[safeIdx];

      state.timelineExplored.add(ev.id);
      updateExplorationProgress();

      track.querySelectorAll(".tl-node").forEach((node, idx) => {
        node.classList.toggle("active", idx === safeIdx);
        node.setAttribute("aria-selected", String(idx === safeIdx));
      });

      if (dateEl) dateEl.textContent = ev.date;
      if (phaseEl) phaseEl.textContent = ev.phase;
      if (titleEl) titleEl.textContent = ev.title;
      if (figureEl) figureEl.textContent = ev.figure;
      if (summaryEl) summaryEl.textContent = ev.summary;
      if (quoteEl) quoteEl.textContent = `"${ev.quote}"`;
      if (sigEl) sigEl.textContent = ev.significance;
    };

    events.forEach((ev, idx) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "tl-node";
      node.setAttribute("role", "tab");
      node.innerHTML = `<span class="tl-node-date">${ev.date}</span><span class="tl-node-title">${ev.title}</span>`;
      node.addEventListener("click", () => selectEvent(idx));
      track.appendChild(node);
    });

    prevBtn?.addEventListener("click", () => selectEvent(state.activeTimelineIdx - 1));
    nextBtn?.addEventListener("click", () => selectEvent(state.activeTimelineIdx + 1));

    selectEvent(0);
  }

  /* ========================================================================
     7. KUIS INTERAKTIF
     ======================================================================== */
  function initQuiz() {
    const activeView = document.getElementById("quizActiveView");
    const resultView = document.getElementById("quizResultView");
    const counterEl = document.getElementById("quizCounter");
    const progressFill = document.getElementById("quizProgressFill");
    const questionEl = document.getElementById("quizQuestion");
    const optionsEl = document.getElementById("quizOptions");
    const feedbackEl = document.getElementById("quizFeedback");
    const feedbackTitle = document.getElementById("quizFeedbackTitle");
    const feedbackText = document.getElementById("quizFeedbackText");
    const nextBtn = document.getElementById("quizNextBtn");
    const resultBadge = document.getElementById("resultBadge");
    const resultScore = document.getElementById("resultScore");
    const resultMessage = document.getElementById("resultMessage");
    const retryBtn = document.getElementById("quizRetryBtn");

    if (!activeView || !optionsEl) return;

    const questions = DATA.quiz;
    const keys = ["A", "B", "C", "D"];

    const renderQuestion = () => {
      const q = questions[state.quizIdx];
      state.quizAnswered = false;

      if (counterEl) counterEl.textContent = `Pertanyaan ${state.quizIdx + 1} dari ${questions.length}`;
      if (progressFill) progressFill.style.width = `${((state.quizIdx + 1) / questions.length) * 100}%`;
      if (questionEl) questionEl.textContent = q.question;
      if (feedbackEl) {
        feedbackEl.hidden = true;
        feedbackEl.classList.remove("correct", "wrong");
      }
      if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.textContent = state.quizIdx === questions.length - 1 ? "Lihat Hasil Akhir →" : "Lanjut →";
      }

      optionsEl.innerHTML = "";
      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-option";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", "false");
        btn.innerHTML = `<span class="quiz-option-key">${keys[idx]}</span><span>${opt}</span>`;
        btn.addEventListener("click", () => handleAnswer(idx));
        optionsEl.appendChild(btn);
      });
    };

    const handleAnswer = (chosenIdx) => {
      if (state.quizAnswered) return;
      state.quizAnswered = true;

      const q = questions[state.quizIdx];
      const isCorrect = chosenIdx === q.correctIndex;
      if (isCorrect) state.quizScore += 1;

      const optionBtns = optionsEl.querySelectorAll(".quiz-option");
      optionBtns.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correctIndex) btn.classList.add("is-correct");
        if (idx === chosenIdx && !isCorrect) btn.classList.add("is-wrong");
        if (idx === chosenIdx) btn.setAttribute("aria-checked", "true");
      });

      if (feedbackEl && feedbackTitle && feedbackText) {
        feedbackEl.hidden = false;
        feedbackEl.classList.add(isCorrect ? "correct" : "wrong");
        feedbackTitle.textContent = isCorrect ? "Tepat sekali!" : "Belum tepat.";
        feedbackText.textContent = q.explanation;
      }

      if (nextBtn) nextBtn.disabled = false;
    };

    const showResult = () => {
      activeView.hidden = true;
      if (resultView) resultView.hidden = false;

      state.quizCompleted = true;
      updateExplorationProgress();

      const total = questions.length;
      const ratio = state.quizScore / total;
      let badge = "Terus Belajar";
      let msg = "Anda telah menyelesaikan kuis! Coba telusuri kembali bagian Lima Sila dan Garuda untuk memperdalam pemahaman.";

      if (ratio >= 0.8) {
        badge = "Penjaga Nilai Pancasila";
        msg = "Luar biasa! Pemahaman Anda tentang sejarah, simbol, dan penerapan nilai-nilai Pancasila sangat kuat.";
      } else if (ratio >= 0.5) {
        badge = "Pemahaman Baik";
        msg = "Bagus! Anda sudah memahami sebagian besar konsep inti Pancasila. Ulangi kuis atau eksplorasi ulang bagian yang terlewat.";
      }

      if (resultBadge) resultBadge.textContent = badge;
      if (resultScore) resultScore.textContent = `${state.quizScore} / ${total}`;
      if (resultMessage) resultMessage.textContent = msg;
    };

    nextBtn?.addEventListener("click", () => {
      if (state.quizIdx < questions.length - 1) {
        state.quizIdx += 1;
        renderQuestion();
      } else {
        showResult();
      }
    });

    retryBtn?.addEventListener("click", () => {
      state.quizIdx = 0;
      state.quizScore = 0;
      if (resultView) resultView.hidden = true;
      activeView.hidden = false;
      renderQuestion();
    });

    renderQuestion();
  }

  /* ========================================================================
     8. SCROLL REVEAL & SUBTLE PARALLAX
     ======================================================================== */
  function initScrollAnimations() {
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 100px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Subtle parallax on hero backdrop
    const parallaxEl = document.querySelector("[data-parallax]");
    if (parallaxEl) {
      let ticking = false;
      const speed = Number(parallaxEl.dataset.parallax) || 0.15;
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            window.requestAnimationFrame(() => {
              const y = Math.min(window.scrollY, 600);
              parallaxEl.style.transform = `translate3d(0, ${y * speed}px, 0)`;
              ticking = false;
            });
            ticking = true;
          }
        },
        { passive: true }
      );
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initProgressPopover();
    initVideoPlayer();
    initGarudaExplorer();
    initSilaExplorer();
    initTimeline();
    initQuiz();
    initScrollAnimations();
    updateExplorationProgress();
  });
})();
