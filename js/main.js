/**
 * Logika interaktif utama untuk Website Edukasi Pancasila.
 * Mengelola Bangun Perisai Pancasila (5 tantangan & Kartu Janji Pancasilaku),
 * progres belajar, pengantar visual, hotspot Garuda, Lima Sila, linimasa, dan kuis.
 */

(function () {
  "use strict";

  const DATA = window.PANCASILA_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. STATE & PELACAK PROGRES
     ======================================================================== */
  const state = {
    moralValues: {
      "t-ketuhanan": 3,
      "t-kemanusiaan": 3,
      "t-persatuan": 3,
      "t-kerakyatan": 3
    },
    moralTouched: new Set(),
    simPresetsTried: new Set(["preset-bias-kecil"]),
    dilemaCompleted: new Set(),
    activeDilemaIdx: 0,
    dilemaStageIdx: 0,
    dilemaScores: [60, 60, 60, 60, 60],
    dilemaTrail: [],
    dilemaChosenInStage: false,
    perisaiUnlocked: new Set(),
    activeChallengeIdx: 0,
    sila1SelectedId: null,
    sila2Linked: new Set(),
    sila3Planted: new Set(),
    sila4Heard: new Set(),
    sila4DecisionId: null,
    sila5Alloc: {
      "w-sari": { padi: 0, kapas: 0 },
      "w-dito": { padi: 0, kapas: 0 },
      "w-harun": { padi: 0, kapas: 0 }
    },
    videoExplored: false,
    garudaExplored: new Set(["sayap"]),
    silaExplored: new Set([1]),
    jejaringExplored: new Set(["kasus-banjir"]),
    activeJejaringCaseIdx: 0,
    jejaringActiveSilas: new Set([1, 2, 3, 4, 5]),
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
    moralCount: document.getElementById("trackMoralCount"),
    simulasiCount: document.getElementById("trackSimulasiCount"),
    dilemaCount: document.getElementById("trackDilemaCount"),
    perisaiCount: document.getElementById("trackPerisaiCount"),
    garudaCount: document.getElementById("trackGarudaCount"),
    silaCount: document.getElementById("trackSilaCount"),
    jejaringCount: document.getElementById("trackJejaringCount"),
    timelineCount: document.getElementById("trackTimelineCount")
  };

  function updateExplorationProgress() {
    const totalUnits =
      DATA.moralCompass.tensions.length +
      DATA.simulasiBhinneka.presets.length +
      DATA.dilemmaScenarios.length +
      DATA.perisaiChallenges.challenges.length +
      1 +
      DATA.garudaHotspots.length +
      DATA.sila.length +
      DATA.jejaringCases.length +
      DATA.timeline.length +
      1;

    const doneUnits =
      state.moralTouched.size +
      state.simPresetsTried.size +
      state.dilemaCompleted.size +
      state.perisaiUnlocked.size +
      (state.videoExplored ? 1 : 0) +
      state.garudaExplored.size +
      state.silaExplored.size +
      state.jejaringExplored.size +
      state.timelineExplored.size +
      (state.quizCompleted ? 1 : 0);

    const pct = Math.round((doneUnits / totalUnits) * 100);
    const circumference = 94.25;
    const offset = circumference - (pct / 100) * circumference;

    if (progressEls.percentText) progressEls.percentText.textContent = `${pct}%`;
    if (progressEls.ringFill) progressEls.ringFill.style.strokeDashoffset = String(offset);

    if (progressEls.moralCount) {
      progressEls.moralCount.textContent = `${state.moralTouched.size}/${DATA.moralCompass.tensions.length}`;
    }
    if (progressEls.simulasiCount) {
      progressEls.simulasiCount.textContent = `${state.simPresetsTried.size}/${DATA.simulasiBhinneka.presets.length}`;
    }
    if (progressEls.dilemaCount) {
      progressEls.dilemaCount.textContent = `${state.dilemaCompleted.size}/${DATA.dilemmaScenarios.length}`;
    }
    if (progressEls.perisaiCount) {
      progressEls.perisaiCount.textContent = `${state.perisaiUnlocked.size}/5`;
    }
    if (progressEls.garudaCount) {
      progressEls.garudaCount.textContent = `${state.garudaExplored.size}/${DATA.garudaHotspots.length}`;
    }
    if (progressEls.silaCount) {
      progressEls.silaCount.textContent = `${state.silaExplored.size}/${DATA.sila.length}`;
    }
    if (progressEls.jejaringCount) {
      progressEls.jejaringCount.textContent = `${state.jejaringExplored.size}/${DATA.jejaringCases.length}`;
    }
    if (progressEls.timelineCount) {
      progressEls.timelineCount.textContent = `${state.timelineExplored.size}/${DATA.timeline.length}`;
    }

    const markItem = (track, isDone) => {
      const li = progressEls.checklist?.querySelector(`[data-track="${track}"]`);
      if (li) li.classList.toggle("completed", isDone);
    };

    markItem("moral", state.moralTouched.size === DATA.moralCompass.tensions.length);
    markItem("simulasi", state.simPresetsTried.size === DATA.simulasiBhinneka.presets.length);
    markItem("dilema", state.dilemaCompleted.size === DATA.dilemmaScenarios.length);
    markItem("perisai", state.perisaiUnlocked.size === 5);
    markItem("video", state.videoExplored);
    markItem("garuda", state.garudaExplored.size === DATA.garudaHotspots.length);
    markItem("sila", state.silaExplored.size === DATA.sila.length);
    markItem("jejaring", state.jejaringExplored.size === DATA.jejaringCases.length);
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

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !popover.hidden) {
        togglePopover(false);
        pillBtn.focus();
      }
    });
  }

  /* ========================================================================
     1B. PENGATURAN MODE TERANG & MODE GELAP
     ======================================================================== */
  function initThemeToggle() {
    const btn = document.getElementById("themeToggleBtn");
    const label = document.getElementById("themeToggleLabel");
    if (!btn) return;

    const iconMoon = btn.querySelector(".icon-moon");
    const iconSun = btn.querySelector(".icon-sun");

    const applyTheme = (theme) => {
      const isDark = theme === "dark";
      document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
      btn.setAttribute("title", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
      if (iconMoon) iconMoon.hidden = isDark;
      if (iconSun) iconSun.hidden = !isDark;
      if (label) label.textContent = isDark ? "Terang" : "Gelap";
    };

    let initialTheme = document.documentElement.getAttribute("data-theme");
    if (!initialTheme) {
      try {
        initialTheme = localStorage.getItem("pancasila-theme") || "light";
      } catch (e) {
        initialTheme = "light";
      }
    }
    applyTheme(initialTheme);

    btn.addEventListener("click", () => {
      const isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = isCurrentlyDark ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("pancasila-theme", nextTheme);
      } catch (e) {}
    });
  }

  /* ========================================================================
     2. NAVIGASI, MENU SELULER & SCROLL SPY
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

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && !drawer.hidden) {
        setDrawerOpen(false);
        menuBtn?.focus();
      }
    });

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
        { rootMargin: "-30% 0px -60% 0px" }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  /* ========================================================================
     3. PEMUTAR PENGANTAR VISUAL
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
    let userToggledMute = false;
    const hasVideoSource = Boolean(video.querySelector("source")?.getAttribute("src"));

    const storyboardSlides = [
      { step: "Bab 01 · Pengantar", title: "PANCASILA", desc: "Memahami Pancasila Lewat Keputusan Nyata" },
      { step: "Bab 02 · Kompas Moral", title: "Kalibrasi Nurani & Titik Buta", desc: "Prinsip Kritis vs Harmoni · Aturan vs Empati" },
      { step: "Bab 03–04 · Dilema & Jejaring", title: "Radar 5 Sila & Efek Tersembunyi", desc: "Bagaimana Jika Satu Sila Diabaikan?" },
      { step: "Bab 05–06 · Perisai & Garuda", title: "Rakit Perisai & Kartu Janji", desc: "Tantangan 5 Sila · Anatomi Garuda 17-8-19-45" },
      { step: "Bab 07–08 · Sila & Sejarah", title: "Makna Sila & Jejak BPUPKI–PPKI", desc: "29 Mei · 1 Juni · 22 Juni · 18 Agustus 1945" },
      { step: "Bab 09 · Kuis Refleksi", title: "Uji Pemahamanmu Sekarang", desc: "Buka Kompas Moral · Uji Dilema · Bangun Perisai" }
    ];

    const sbDuration = 24;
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
      frame.classList.add("has-started");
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
        if (!userToggledMute) {
          video.muted = false;
          video.volume = 0.75;
          syncMuteUI();
        }
        frame.classList.add("has-started");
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
        if (sbStage) sbStage.hidden = true;
        frame.classList.add("has-started");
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
        const dur = video.duration || 24;
        const pct = (video.currentTime / dur) * 100;
        if (scrubber) scrubber.value = String(pct);
        if (timeDisplay) timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(dur)}`;
      });
      video.addEventListener("error", () => {
        if (fallback) fallback.hidden = false;
      });
      video.querySelector("source")?.addEventListener("error", () => {
        if (fallback) fallback.hidden = false;
      });
    }

    scrubber?.addEventListener("input", () => {
      frame.classList.add("has-started");
      if (!hasVideoSource) {
        if (sbStage) sbStage.hidden = false;
        renderStoryboardAt((Number(scrubber.value) / 100) * sbDuration);
        return;
      }
      const dur = video.duration || 24;
      const targetTime = (Number(scrubber.value) / 100) * dur;
      video.currentTime = targetTime;
      if (timeDisplay) timeDisplay.textContent = `${formatTime(targetTime)} / ${formatTime(dur)}`;
    });

    muteBtn?.addEventListener("click", () => {
      userToggledMute = true;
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
     3A. KOMPAS MORAL PANCASILA (KALIBRASI NURANI & TITIK BUTA)
     ======================================================================== */
  function initKompasMoral() {
    const compass = DATA.moralCompass;
    const listWrap = document.getElementById("moralTensionsList");
    const needleGroup = document.getElementById("moralNeedleGroup");
    const plotDot = document.getElementById("moralPlotDot");
    const orientasiBadge = document.getElementById("moralOrientasiBadge");
    const archTitle = document.getElementById("moralArchTitle");
    const archStrength = document.getElementById("moralArchStrength");
    const archBlindspot = document.getElementById("moralArchBlindspot");
    const archBalancer = document.getElementById("moralArchBalancer");
    const thinkerQuote = document.getElementById("moralThinkerQuote");
    const resetBtn = document.getElementById("moralResetBtn");

    if (!listWrap || !compass) return;

    const updateCompass = () => {
      // Hitung vektor X (Prinsip Kritis -1 <-> Harmoni Sosial +1)
      // dan vektor Y (Aturan Baku -1 <-> Empati & Inklusi +1)
      const v1 = (state.moralValues["t-ketuhanan"] - 3) / 2;
      const v3 = (state.moralValues["t-persatuan"] - 3) / 2;
      const v2 = (state.moralValues["t-kemanusiaan"] - 3) / 2;
      const v4 = (state.moralValues["t-kerakyatan"] - 3) / 2;

      const dx = (v1 + v3) / 2;
      const dy = (v2 + v4) / 2;
      const mag = Math.hypot(dx, dy);

      // Pindahkan titik posisi di piringan (radius maks 105px dari 190,190)
      const maxPlotR = 105;
      const px = +(190 + dx * maxPlotR).toFixed(1);
      const py = +(190 + dy * maxPlotR).toFixed(1);
      if (plotDot) {
        plotDot.setAttribute("cx", String(px));
        plotDot.setAttribute("cy", String(py));
      }

      // Putar jarum kompas (0 deg = menunjuk ke atas/utara)
      const angleDeg = mag < 0.08 ? 0 : Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90);
      if (needleGroup) {
        needleGroup.setAttribute("transform", `rotate(${angleDeg} 190 190)`);
      }

      // Tentukan arketipe moral
      let key = "balanced";
      if (mag >= 0.2) {
        if (dx <= 0 && dy <= 0) key = "topLeft";
        else if (dx > 0 && dy <= 0) key = "topRight";
        else if (dx <= 0 && dy > 0) key = "bottomLeft";
        else key = "bottomRight";
      }

      const arch = compass.archetypes[key];
      if (orientasiBadge) orientasiBadge.textContent = arch.orientasi;
      if (archTitle) archTitle.textContent = arch.title;
      if (archStrength) archStrength.textContent = arch.strength;
      if (archBlindspot) archBlindspot.textContent = arch.blindSpot;
      if (archBalancer) archBalancer.textContent = arch.balancer;
      if (thinkerQuote) thinkerQuote.textContent = arch.thinkerQuote;
    };

    const renderTensions = () => {
      listWrap.innerHTML = "";
      compass.tensions.forEach((t) => {
        const currentVal = state.moralValues[t.id];
        const card = document.createElement("div");
        card.className = "tension-card";

        const kicker = document.createElement("span");
        kicker.className = "tension-kicker";
        kicker.textContent = t.silaLabel;

        const q = document.createElement("p");
        q.className = "tension-question";
        q.textContent = t.question;

        const poles = document.createElement("div");
        poles.className = "tension-poles";
        poles.innerHTML = `<span>1: ${t.leftPole}</span><span>5: ${t.rightPole}</span>`;

        const scaleRow = document.createElement("div");
        scaleRow.className = "tension-scale-row";
        scaleRow.setAttribute("role", "radiogroup");
        scaleRow.setAttribute("aria-label", t.silaLabel);

        const currentLabel = document.createElement("p");
        currentLabel.className = "tension-current-label";
        currentLabel.textContent = `Posisi saat ini: ${currentVal} — ${t.scaleLabels[currentVal - 1]}`;

        for (let val = 1; val <= 5; val++) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `tension-step-btn${currentVal === val ? " active" : ""}`;
          btn.setAttribute("role", "radio");
          btn.setAttribute("aria-checked", String(currentVal === val));
          btn.setAttribute("aria-label", `${val} (${t.scaleLabels[val - 1]})`);
          btn.textContent = String(val);

          btn.addEventListener("click", () => {
            state.moralValues[t.id] = val;
            state.moralTouched.add(t.id);
            updateExplorationProgress();

            scaleRow.querySelectorAll(".tension-step-btn").forEach((b, idx) => {
              const active = idx + 1 === val;
              b.classList.toggle("active", active);
              b.setAttribute("aria-checked", String(active));
            });
            currentLabel.textContent = `Posisi saat ini: ${val} — ${t.scaleLabels[val - 1]}`;
            updateCompass();
          });

          scaleRow.appendChild(btn);
        }

        card.appendChild(kicker);
        card.appendChild(q);
        card.appendChild(poles);
        card.appendChild(scaleRow);
        card.appendChild(currentLabel);
        listWrap.appendChild(card);
      });
    };

    resetBtn?.addEventListener("click", () => {
      Object.keys(state.moralValues).forEach((k) => {
        state.moralValues[k] = 3;
      });
      renderTensions();
      updateCompass();
    });

    renderTensions();
    updateCompass();
  }

  /* ========================================================================
     3B. SIMULASI KAMPUNG BHINNEKA (EXPLORABLE EXPLANATION)
     ======================================================================== */
  function initSimulasiBhinneka() {
    const simData = DATA.simulasiBhinneka;
    const presetsWrap = document.getElementById("simPresets");
    const gridEl = document.getElementById("simGrid");
    const stepBadge = document.getElementById("simStepBadge");
    const mixingPctEl = document.getElementById("simMixingPct");
    const happyCountEl = document.getElementById("simHappyCount");
    const trustPctEl = document.getElementById("simTrustPct");
    const thresholdRange = document.getElementById("simThresholdRange");
    const thresholdVal = document.getElementById("simThresholdVal");
    const sharedBtn = document.getElementById("simSharedToggleBtn");
    const sharedPill = document.getElementById("simSharedPill");
    const stepBtn = document.getElementById("simStepBtn");
    const autoBtn = document.getElementById("simAutoBtn");
    const resetBtn = document.getElementById("simResetBtn");
    const insightText = document.getElementById("simInsightText");
    const tapHint = document.getElementById("simTapHint");

    if (!gridEl || !presetsWrap || !simData) return;

    const SIZE = 6;
    let board = [];
    let threshold = 50;
    let sharedSpace = false;
    let stepCount = 0;
    let selectedCellIdx = null;
    let autoTimer = null;

    const makeBoard = () => {
      // 10 Warga A ("A"), 9 Warga B ("B"), 9 Warga C ("C"), 8 Kosong (null) = 36
      const pool = [
        ...Array(10).fill("A"),
        ...Array(9).fill("B"),
        ...Array(9).fill("C"),
        ...Array(8).fill(null)
      ];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      board = pool;
      stepCount = 0;
      selectedCellIdx = null;
    };

    const getNeighbors = (idx) => {
      const r = Math.floor(idx / SIZE);
      const c = idx % SIZE;
      const list = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) {
            const nVal = board[nr * SIZE + nc];
            if (nVal !== null) list.push(nVal);
          }
        }
      }
      return list;
    };

    const isCellHappy = (idx) => {
      const val = board[idx];
      if (!val) return true;
      const neighbors = getNeighbors(idx);
      if (neighbors.length === 0) return true;
      const sameCount = neighbors.filter((n) => n === val).length;
      const sameRatio = (sameCount / neighbors.length) * 100;
      const effectiveThreshold = Math.max(0, threshold - (sharedSpace ? 25 : 0));
      return sameRatio >= effectiveThreshold;
    };

    const computeMetrics = () => {
      let citizens = 0;
      let happy = 0;
      let mixedPairs = 0;
      let totalPairs = 0;

      for (let i = 0; i < board.length; i++) {
        if (!board[i]) continue;
        citizens++;
        if (isCellHappy(i)) happy++;
        const neighbors = getNeighbors(i);
        neighbors.forEach((n) => {
          totalPairs++;
          if (n !== board[i]) mixedPairs++;
        });
      }

      const mixingPct = totalPairs > 0 ? Math.round((mixedPairs / totalPairs) * 100) : 0;
      const happyRatio = citizens > 0 ? happy / citizens : 1;
      const trustPct = Math.round((mixingPct * 0.5 + happyRatio * 100 * 0.5) + (sharedSpace ? 10 : 0));
      return {
        citizens,
        happy,
        unhappy: citizens - happy,
        mixingPct,
        trustPct: Math.min(100, trustPct)
      };
    };

    const getShapeSvg = (type) => {
      if (type === "A") {
        return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#B3261E"/></svg>`;
      }
      if (type === "B") {
        return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="#2F6B4F"/></svg>`;
      }
      if (type === "C") {
        return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><polygon points="12,3 21,20 3,20" fill="#D99A2B"/></svg>`;
      }
      return "";
    };

    const render = (customInsight) => {
      const m = computeMetrics();
      if (stepBadge) stepBadge.textContent = `Langkah ${stepCount} · ${m.unhappy === 0 ? "Stabil" : `${m.unhappy} gelisah`}`;
      if (mixingPctEl) mixingPctEl.textContent = `${m.mixingPct}%`;
      if (happyCountEl) happyCountEl.textContent = `${m.happy} / ${m.citizens}`;
      if (trustPctEl) trustPctEl.textContent = `${m.trustPct}%`;
      if (thresholdVal) thresholdVal.textContent = `${threshold}%`;
      if (thresholdRange) thresholdRange.value = String(threshold);
      if (sharedBtn) sharedBtn.setAttribute("aria-pressed", String(sharedSpace));
      if (sharedPill) sharedPill.textContent = sharedSpace ? "Aktif" : "Nonaktif";

      if (insightText) {
        if (customInsight) {
          insightText.textContent = customInsight;
        } else if (m.unhappy === 0 && m.mixingPct < 45) {
          insightText.textContent =
            "Semua warga kini tenang, tetapi kampung terpecah menjadi kantong-kantong terpisah (Pembauran hanya " +
            m.mixingPct +
            "%). Tanpa ruang bersama, preferensi kecil saja menghasilkan pemisahan!";
        } else if (m.unhappy === 0 && m.mixingPct >= 55) {
          insightText.textContent =
            "Kampung stabil dan membaur (" +
            m.mixingPct +
            "% pembauran)! Warga dari beragam latar tinggal berdampingan dengan kepercayaan sosial tinggi (" +
            m.trustPct +
            "%).";
        } else {
          insightText.textContent =
            `Masih ada ${m.unhappy} warga merasa kurang cocok di petaknya (garis putus merah). Jalankan langkah simulasi atau aktifkan Ruang Musyawarah untuk melihat perubahan.`;
        }
      }

      gridEl.innerHTML = "";
      board.forEach((val, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const happy = isCellHappy(idx);
        btn.className = "sim-cell";
        if (val === null) btn.classList.add("is-empty");
        else if (!happy) btn.classList.add("is-unhappy");
        if (selectedCellIdx === idx) btn.classList.add("is-selected");

        btn.setAttribute(
          "aria-label",
          val === null
            ? `Lahan kosong petak ${idx + 1}`
            : `Warga ${val} di petak ${idx + 1}, ${happy ? "nyaman" : "gelisah"}`
        );
        btn.innerHTML = getShapeSvg(val);

        btn.addEventListener("click", () => {
          if (val !== null) {
            selectedCellIdx = selectedCellIdx === idx ? null : idx;
            if (tapHint) {
              tapHint.textContent =
                selectedCellIdx !== null
                  ? `Warga ${val} dipilih. Sekarang ketuk salah satu Lahan Kosong untuk memindahkannya.`
                  : "Tips: Kamu juga bisa mengetuk warga yang gelisah, lalu ketuk Lahan Kosong untuk memindahkannya.";
            }
            render();
          } else if (selectedCellIdx !== null) {
            board[idx] = board[selectedCellIdx];
            board[selectedCellIdx] = null;
            selectedCellIdx = null;
            stepCount++;
            if (tapHint) {
              tapHint.textContent = "Warga berhasil dipindahkan! Amati perubahan pembauran dan kenyamanan tetangga.";
            }
            render();
          }
        });

        gridEl.appendChild(btn);
      });
    };

    const runOneStep = () => {
      const unhappyIndices = [];
      const emptyIndices = [];
      for (let i = 0; i < board.length; i++) {
        if (board[i] === null) emptyIndices.push(i);
        else if (!isCellHappy(i)) unhappyIndices.push(i);
      }

      if (unhappyIndices.length === 0 || emptyIndices.length === 0) {
        stopAuto();
        render();
        return false;
      }

      // Move up to 4 unhappy citizens per step to random empty spots
      const moves = Math.min(4, unhappyIndices.length, emptyIndices.length);
      for (let k = 0; k < moves; k++) {
        const uPos = Math.floor(Math.random() * unhappyIndices.length);
        const ePos = Math.floor(Math.random() * emptyIndices.length);
        const fromIdx = unhappyIndices.splice(uPos, 1)[0];
        const toIdx = emptyIndices.splice(ePos, 1)[0];
        board[toIdx] = board[fromIdx];
        board[fromIdx] = null;
      }
      stepCount++;
      render();
      return true;
    };

    const stopAuto = () => {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
      if (autoBtn) {
        autoBtn.textContent = "Jalankan Otomatis";
        autoBtn.setAttribute("aria-pressed", "false");
      }
    };

    // Preset buttons
    simData.presets.forEach((p, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `sim-preset-btn${idx === 0 ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        stopAuto();
        presetsWrap.querySelectorAll(".sim-preset-btn").forEach((b, bIdx) => {
          b.classList.toggle("active", bIdx === idx);
          b.setAttribute("aria-selected", String(bIdx === idx));
        });
        threshold = p.threshold;
        sharedSpace = p.sharedSpace;
        state.simPresetsTried.add(p.id);
        updateExplorationProgress();
        makeBoard();
        render(p.insight);
      });
      presetsWrap.appendChild(btn);
    });

    thresholdRange?.addEventListener("input", () => {
      threshold = Number(thresholdRange.value);
      render();
    });

    sharedBtn?.addEventListener("click", () => {
      sharedSpace = !sharedSpace;
      render();
    });

    stepBtn?.addEventListener("click", () => {
      stopAuto();
      runOneStep();
    });

    autoBtn?.addEventListener("click", () => {
      if (autoTimer) {
        stopAuto();
      } else {
        autoBtn.textContent = "Hentikan Simulasi";
        autoBtn.setAttribute("aria-pressed", "true");
        autoTimer = window.setInterval(() => {
          const moved = runOneStep();
          if (!moved || stepCount >= 25) stopAuto();
        }, 420);
      }
    });

    resetBtn?.addEventListener("click", () => {
      stopAuto();
      makeBoard();
      render();
    });

    makeBoard();
    render(simData.presets[0].insight);
  }

  /* ========================================================================
     3C. KOMPAS DILEMA NUSANTARA (RADAR 5 SILA)
     ======================================================================== */
  function initKompasDilema() {
    const scenarios = DATA.dilemmaScenarios;
    const tabsWrap = document.getElementById("dilemmaTabs");
    const stageTag = document.getElementById("radarStageTag");
    const userPoly = document.getElementById("radarUserPoly");
    const scoresList = document.getElementById("radarScoresList");
    const roleEl = document.getElementById("dilemmaRole");
    const titleEl = document.getElementById("dilemmaTitle");
    const introEl = document.getElementById("dilemmaIntro");
    const playView = document.getElementById("dilemmaPlayView");
    const summaryView = document.getElementById("dilemmaSummaryView");
    const babakLabel = document.getElementById("dilemmaBabakLabel");
    const situationEl = document.getElementById("dilemmaSituation");
    const choicesWrap = document.getElementById("dilemmaChoices");
    const impactBox = document.getElementById("dilemmaImpact");
    const impactText = document.getElementById("dilemmaImpactText");
    const impactRipple = document.getElementById("dilemmaImpactRipple");
    const impactReflection = document.getElementById("dilemmaImpactReflection");
    const resetBtn = document.getElementById("dilemmaResetBtn");
    const nextBtn = document.getElementById("dilemmaNextBtn");
    const profileTitle = document.getElementById("dilemmaProfileTitle");
    const profileDesc = document.getElementById("dilemmaProfileDesc");
    const trailList = document.getElementById("dilemmaTrailList");
    const replayBtn = document.getElementById("dilemmaReplayBtn");

    if (!tabsWrap || !choicesWrap || !scenarios?.length) return;

    const axisNames = [
      "I · Ketuhanan",
      "II · Kemanusiaan",
      "III · Persatuan",
      "IV · Kerakyatan",
      "V · Keadilan Sosial"
    ];

    const cx = 190;
    const cy = 175;
    const maxR = 117;
    const anglesDeg = [-90, -18, 54, 126, 198];

    const updateRadar = () => {
      const pts = state.dilemaScores.map((score, i) => {
        const rad = (anglesDeg[i] * Math.PI) / 180;
        const r = (score / 100) * maxR;
        const x = +(cx + Math.cos(rad) * r).toFixed(1);
        const y = +(cy + Math.sin(rad) * r).toFixed(1);
        const dot = document.getElementById(`radarDot${i + 1}`);
        if (dot) {
          dot.setAttribute("cx", String(x));
          dot.setAttribute("cy", String(y));
        }
        return `${x},${y}`;
      });

      if (userPoly) userPoly.setAttribute("points", pts.join(" "));

      if (scoresList) {
        scoresList.innerHTML = state.dilemaScores
          .map(
            (val, i) => `<li>
              <span>${axisNames[i]}</span>
              <span class="radar-score-bar-wrap" aria-hidden="true">
                <span class="radar-score-bar" style="width:${val}%"></span>
              </span>
              <span class="radar-score-val">${val}</span>
            </li>`
          )
          .join("");
      }
    };

    const showFinalProfile = () => {
      const current = scenarios[state.activeDilemaIdx];
      state.dilemaCompleted.add(current.id);
      updateExplorationProgress();

      if (playView) playView.hidden = true;
      if (summaryView) summaryView.hidden = false;
      if (stageTag) stageTag.textContent = "Selesai · 3 / 3";

      const scores = state.dilemaScores;
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      const minVal = Math.min(...scores);
      const minIdx = scores.indexOf(minVal);

      let pTitle = "Pemimpin Penyeimbang Pancasila";
      let pDesc =
        "Keputusanmu menjaga kelima sumbu nilai tetap seimbang. Kamu tidak mengorbankan martabat pihak lemah ataupun kerukunan demi jalan pintas.";

      if (minVal < 45) {
        pTitle = "Cepat Mengambil Sikap, Perlu Menguatkan Keseimbangan";
        pDesc = `Pada simulasi ini, sumbu ${axisNames[minIdx]} turun paling jauh (${minVal}/100). Ini menunjukkan bahwa solusi praktis terkadang mengorbankan satu kelompok jika tidak disertai dialog dan pemerataan.`;
      } else if (avg < 72) {
        pTitle = "Pencari Jalan Aman";
        pDesc = `Pendekatanmu cukup berhati-hati (rata-rata ${Math.round(avg)}/100), namun beberapa masalah masih menyisakan ruang untuk dialog yang lebih berani dan adil.`;
      }

      if (profileTitle) profileTitle.textContent = pTitle;
      if (profileDesc) profileDesc.textContent = pDesc;

      if (trailList) {
        trailList.innerHTML = state.dilemaTrail
          .map((item) => `<li><strong>${item.babak}:</strong> ${item.label}</li>`)
          .join("");
      }
    };

    const renderStage = () => {
      const current = scenarios[state.activeDilemaIdx];
      const stage = current.stages[state.dilemaStageIdx];

      if (roleEl) roleEl.textContent = current.role;
      if (titleEl) titleEl.textContent = current.title;
      if (introEl) introEl.textContent = current.intro;
      if (stageTag) stageTag.textContent = `Babak ${state.dilemaStageIdx + 1} / ${current.stages.length}`;

      if (playView) playView.hidden = false;
      if (summaryView) summaryView.hidden = true;

      if (babakLabel) babakLabel.textContent = stage.babak;
      if (situationEl) situationEl.textContent = stage.situation;
      if (impactBox) impactBox.hidden = true;

      state.dilemaChosenInStage = false;
      if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.textContent =
          state.dilemaStageIdx === current.stages.length - 1
            ? "Lihat Peta Keputusan Akhir →"
            : "Lanjut ke Babak Berikutnya →";
      }

      choicesWrap.innerHTML = "";
      stage.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dilemma-choice-btn";
        btn.innerHTML = `<strong>${choice.label}</strong><span>${choice.text}</span>`;

        btn.addEventListener("click", () => {
          if (state.dilemaChosenInStage) return;
          state.dilemaChosenInStage = true;

          choicesWrap.querySelectorAll(".dilemma-choice-btn").forEach((b) => {
            b.disabled = true;
            b.classList.toggle("is-chosen", b === btn);
          });

          state.dilemaScores = state.dilemaScores.map((val, i) =>
            Math.max(20, Math.min(100, val + choice.delta[i]))
          );
          state.dilemaTrail.push({
            babak: `Babak ${state.dilemaStageIdx + 1}`,
            label: choice.label
          });

          updateRadar();

          if (impactBox && impactText) {
            impactBox.hidden = false;
            impactText.textContent = choice.impact;
            if (impactRipple) impactRipple.textContent = choice.hiddenRipple || "";
            if (impactReflection) impactReflection.textContent = choice.reflection || "";
          }
          if (nextBtn) nextBtn.disabled = false;
        });

        choicesWrap.appendChild(btn);
      });

      updateRadar();
    };

    const startScenario = (idx) => {
      state.activeDilemaIdx = idx;
      state.dilemaStageIdx = 0;
      state.dilemaScores = [60, 60, 60, 60, 60];
      state.dilemaTrail = [];

      tabsWrap.querySelectorAll(".dilemma-tab").forEach((tab, tIdx) => {
        tab.classList.toggle("active", tIdx === idx);
        tab.setAttribute("aria-selected", String(tIdx === idx));
      });

      renderStage();
    };

    scenarios.forEach((sc, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "dilemma-tab";
      tab.setAttribute("role", "tab");
      tab.textContent = sc.tabLabel;
      tab.addEventListener("click", () => startScenario(idx));
      tabsWrap.appendChild(tab);
    });

    nextBtn?.addEventListener("click", () => {
      const current = scenarios[state.activeDilemaIdx];
      if (state.dilemaStageIdx < current.stages.length - 1) {
        state.dilemaStageIdx += 1;
        renderStage();
      } else {
        showFinalProfile();
      }
    });

    resetBtn?.addEventListener("click", () => startScenario(state.activeDilemaIdx));
    replayBtn?.addEventListener("click", () => startScenario(state.activeDilemaIdx));

    startScenario(0);
  }

  /* ========================================================================
     4. FITUR BANGUN PERISAI PANCASILA & KARTU JANJI PANCASILAKU
     ======================================================================== */
  function initPerisaiBuilder() {
    const challenges = DATA.perisaiChallenges.challenges;
    const tabsWrap = document.getElementById("challengeTabs");
    const tagEl = document.getElementById("challengeTag");
    const stateLabelEl = document.getElementById("challengeStateLabel");
    const titleEl = document.getElementById("challengeTitle");
    const promptEl = document.getElementById("challengePrompt");
    const bodyEl = document.getElementById("challengeBody");
    const feedbackEl = document.getElementById("challengeFeedback");
    const feedbackTitleEl = document.getElementById("challengeFeedbackTitle");
    const feedbackTextEl = document.getElementById("challengeFeedbackText");
    const prevBtn = document.getElementById("challengePrevBtn");
    const nextBtn = document.getElementById("challengeNextBtn");
    const progressTextEl = document.getElementById("perisaiProgressText");

    const promiseSection = document.getElementById("promiseSection");
    const promiseForm = document.getElementById("promiseForm");
    const nameInput = document.getElementById("visitorNameInput");
    const promiseInput = document.getElementById("visitorPromiseInput");
    const suggestionButtons = document.getElementById("suggestionButtons");
    const formError = document.getElementById("promiseFormError");
    const cardWrap = document.getElementById("promiseCardWrap");
    const pcName = document.getElementById("pcName");
    const pcPromise = document.getElementById("pcPromise");
    const pcDate = document.getElementById("pcDate");
    const editPromiseBtn = document.getElementById("editPromiseBtn");
    const printPromiseBtn = document.getElementById("printPromiseBtn");

    if (!tabsWrap || !bodyEl) return;

    const showFeedback = (isSuccess, title, text) => {
      if (!feedbackEl || !feedbackTitleEl || !feedbackTextEl) return;
      feedbackEl.hidden = false;
      feedbackEl.classList.toggle("is-success", isSuccess);
      feedbackEl.classList.toggle("is-retry", !isSuccess);
      feedbackTitleEl.textContent = title;
      feedbackTextEl.textContent = text;
    };

    const hideFeedback = () => {
      if (!feedbackEl) return;
      feedbackEl.hidden = true;
      feedbackEl.classList.remove("is-success", "is-retry");
    };

    const syncShieldVisuals = () => {
      const unlockedCount = state.perisaiUnlocked.size;
      if (progressTextEl) {
        progressTextEl.textContent = `${unlockedCount} dari 5 lambang terpasang`;
      }

      challenges.forEach((ch, idx) => {
        const region = document.getElementById(`shieldRegion${ch.sila}`);
        if (region) {
          region.classList.toggle("is-unlocked", state.perisaiUnlocked.has(ch.sila));
          region.classList.toggle("is-active", idx === state.activeChallengeIdx);
        }
      });

      tabsWrap.querySelectorAll(".ch-tab").forEach((tab, idx) => {
        const silaNum = challenges[idx].sila;
        const isActive = idx === state.activeChallengeIdx;
        const isDone = state.perisaiUnlocked.has(silaNum);
        tab.classList.toggle("active", isActive);
        tab.classList.toggle("done", isDone);
        tab.setAttribute("aria-selected", String(isActive));
      });

      if (unlockedCount === 5 && promiseSection) {
        promiseSection.hidden = false;
      }
      updateExplorationProgress();
    };

    const completeChallenge = (silaNum, title, message) => {
      state.perisaiUnlocked.add(silaNum);
      if (stateLabelEl) {
        stateLabelEl.textContent = "Lambang terpasang";
        stateLabelEl.classList.add("is-done");
      }
      showFeedback(true, title, message);
      syncShieldVisuals();
    };

    /* --- Render per tipe tantangan --- */
    const renderSila1 = (ch) => {
      ch.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        if (state.sila1SelectedId === opt.id) {
          btn.classList.add(opt.isCorrect ? "is-correct" : "is-try-again");
        }
        btn.textContent = opt.text;
        btn.addEventListener("click", () => {
          state.sila1SelectedId = opt.id;
          bodyEl.querySelectorAll(".choice-btn").forEach((b) => {
            b.classList.remove("is-correct", "is-try-again");
          });
          if (opt.isCorrect) {
            btn.classList.add("is-correct");
            completeChallenge(1, "Bintang terpasang di tengah perisai!", opt.feedback);
          } else {
            btn.classList.add("is-try-again");
            showFeedback(false, "Yuk, pertimbangkan lagi", opt.feedback);
          }
        });
        bodyEl.appendChild(btn);
      });
    };

    const renderSila2 = (ch) => {
      const chainVisual = document.createElement("div");
      chainVisual.className = "chain-visual";
      chainVisual.setAttribute("aria-label", `Mata rantai tersambung ${state.sila2Linked.size} dari 3`);

      const updateChainVisual = () => {
        chainVisual.innerHTML = "";
        ch.steps.forEach((st, idx) => {
          const linked = state.sila2Linked.has(st.id);
          const node = document.createElement("span");
          node.className = `chain-link-node${linked ? " is-linked" : ""}`;
          node.textContent = linked ? `Kait ${idx + 1}` : `Putus ${idx + 1}`;
          chainVisual.appendChild(node);

          if (idx < ch.steps.length - 1) {
            const conn = document.createElement("span");
            conn.className = `chain-connector${linked && state.sila2Linked.has(ch.steps[idx + 1].id) ? " is-linked" : ""}`;
            conn.setAttribute("aria-hidden", "true");
            chainVisual.appendChild(conn);
          }
        });
      };

      updateChainVisual();
      bodyEl.appendChild(chainVisual);

      ch.steps.forEach((st) => {
        const card = document.createElement("div");
        card.className = "chain-step-card";
        const p = document.createElement("p");
        p.textContent = st.situation;
        card.appendChild(p);

        const actions = document.createElement("div");
        actions.className = "chain-step-actions";

        st.choices.forEach((c) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          if (state.sila2Linked.has(st.id) && c.isCorrect) {
            btn.classList.add("is-correct");
          }
          btn.textContent = c.text;
          btn.addEventListener("click", () => {
            actions.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-correct", "is-try-again"));
            if (c.isCorrect) {
              btn.classList.add("is-correct");
              state.sila2Linked.add(st.id);
              updateChainVisual();
              if (state.sila2Linked.size === ch.steps.length) {
                completeChallenge(2, "Rantai tersambung di kanan bawah perisai!", c.feedback);
              } else {
                showFeedback(true, `Kaitan bertambah (${state.sila2Linked.size}/3)`, c.feedback);
              }
            } else {
              btn.classList.add("is-try-again");
              showFeedback(false, "Mari sambungkan rantai dengan kepedulian", c.feedback);
            }
          });
          actions.appendChild(btn);
        });

        card.appendChild(actions);
        bodyEl.appendChild(card);
      });
    };

    const renderSila3 = (ch) => {
      const totalNeeded = ch.items.filter((i) => i.isUnifying).length;
      const dropzone = document.createElement("div");
      dropzone.className = "roots-dropzone";

      const updateDropzoneText = () => {
        dropzone.innerHTML = `<strong>Akar Pohon Beringin (${state.sila3Planted.size} / ${totalNeeded} tumbuh)</strong>
          <span>Seret sikap di bawah ke kotak ini, atau tekan tombol "Satukan ke Akar".</span>`;
      };
      updateDropzoneText();
      bodyEl.appendChild(dropzone);

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "roots-items";

      const handlePlantItem = (item, rowEl, btnEl) => {
        if (item.isUnifying) {
          state.sila3Planted.add(item.id);
          rowEl.classList.add("is-planted");
          if (btnEl) {
            btnEl.textContent = "Sudah Menyatu";
            btnEl.disabled = true;
          }
          updateDropzoneText();
          if (state.sila3Planted.size === totalNeeded) {
            completeChallenge(3, "Pohon Beringin tumbuh di kanan atas perisai!", item.feedback);
          } else {
            showFeedback(true, `Akar persatuan tumbuh (${state.sila3Planted.size}/${totalNeeded})`, item.feedback);
          }
        } else {
          showFeedback(false, "Sikap ini dapat melemahkan persatuan", item.feedback);
        }
      };

      dropzone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
      dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragover"));
      dropzone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
        const droppedId = e.dataTransfer?.getData("text/plain");
        const item = ch.items.find((i) => i.id === droppedId);
        if (item) {
          const row = itemsWrap.querySelector(`[data-root-id="${item.id}"]`);
          const btn = row?.querySelector("button");
          handlePlantItem(item, row, btn);
        }
      });

      ch.items.forEach((item) => {
        const isPlanted = state.sila3Planted.has(item.id);
        const row = document.createElement("div");
        row.className = `root-item-row${isPlanted ? " is-planted" : ""}`;
        row.dataset.rootId = item.id;
        row.setAttribute("draggable", String(!isPlanted));
        row.addEventListener("dragstart", (e) => {
          e.dataTransfer?.setData("text/plain", item.id);
        });

        const textSpan = document.createElement("span");
        textSpan.className = "root-item-text";
        textSpan.textContent = item.label;

        const tapBtn = document.createElement("button");
        tapBtn.type = "button";
        tapBtn.className = "btn btn-outline";
        tapBtn.textContent = isPlanted ? "Sudah Menyatu" : "Satukan ke Akar";
        tapBtn.disabled = isPlanted;
        tapBtn.addEventListener("click", () => handlePlantItem(item, row, tapBtn));

        row.appendChild(textSpan);
        row.appendChild(tapBtn);
        itemsWrap.appendChild(row);
      });

      bodyEl.appendChild(itemsWrap);
    };

    const renderSila4 = (ch) => {
      const heardLabel = document.createElement("div");
      heardLabel.className = "challenge-state";
      const updateHeardLabel = () => {
        heardLabel.textContent = `Langkah 1 · Dengarkan pendapat teman (${state.sila4Heard.size}/${ch.voices.length} didengarkan)`;
      };
      updateHeardLabel();
      bodyEl.appendChild(heardLabel);

      const voicesWrap = document.createElement("div");
      voicesWrap.className = "voices-list";

      ch.voices.forEach((v) => {
        const isHeard = state.sila4Heard.has(v.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `voice-btn${isHeard ? " is-heard" : ""}`;

        const head = document.createElement("div");
        head.className = "voice-head";
        head.innerHTML = `<strong>${v.speaker} (${v.role})</strong>`;

        const status = document.createElement("span");
        status.className = "voice-status";
        status.textContent = isHeard ? "Sudah didengarkan" : "Ketuk untuk mendengar";
        head.appendChild(status);

        const opinion = document.createElement("span");
        opinion.textContent = isHeard ? `"${v.opinion}"` : "Ketuk tombol ini untuk menyimak usulan temanmu.";

        btn.appendChild(head);
        btn.appendChild(opinion);

        btn.addEventListener("click", () => {
          state.sila4Heard.add(v.id);
          btn.classList.add("is-heard");
          status.textContent = "Sudah didengarkan";
          opinion.textContent = `"${v.opinion}"`;
          updateHeardLabel();
        });

        voicesWrap.appendChild(btn);
      });
      bodyEl.appendChild(voicesWrap);

      const decWrap = document.createElement("div");
      decWrap.className = "delib-decisions";
      const decTitle = document.createElement("strong");
      decTitle.textContent = "Langkah 2 · Pilih cara mengambil keputusan:";
      decWrap.appendChild(decTitle);

      ch.decisions.forEach((dec) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        if (state.sila4DecisionId === dec.id) {
          btn.classList.add(dec.isMufakat ? "is-correct" : "is-try-again");
        }
        btn.innerHTML = `<strong>${dec.label}:</strong> ${dec.text}`;
        btn.addEventListener("click", () => {
          if (state.sila4Heard.size < ch.voices.length) {
            showFeedback(
              false,
              "Dengarkan semua teman terlebih dahulu",
              `Masih ada ${ch.voices.length - state.sila4Heard.size} pendapat teman yang belum disimak. Dalam musyawarah, setiap suara berhak didengar sebelum keputusan diambil.`
            );
            return;
          }
          state.sila4DecisionId = dec.id;
          decWrap.querySelectorAll(".choice-btn").forEach((b) => b.classList.remove("is-correct", "is-try-again"));
          if (dec.isMufakat) {
            btn.classList.add("is-correct");
            completeChallenge(4, "Kepala Banteng terpasang di kiri atas perisai!", `${dec.consequence} ${dec.feedback}`);
          } else {
            btn.classList.add("is-try-again");
            showFeedback(false, `Akibat dari "${dec.label}"`, `${dec.consequence} ${dec.feedback}`);
          }
        });
        decWrap.appendChild(btn);
      });
      bodyEl.appendChild(decWrap);
    };

    const renderSila5 = (ch) => {
      const stockBar = document.createElement("div");
      stockBar.className = "dist-stock-bar";

      const getUsed = () => {
        let padi = 0;
        let kapas = 0;
        Object.values(state.sila5Alloc).forEach((a) => {
          padi += a.padi;
          kapas += a.kapas;
        });
        return { padi, kapas };
      };

      const renderStock = () => {
        const used = getUsed();
        stockBar.innerHTML = `
          <span>Sisa Padi (Pangan): <strong>${ch.totalPadi - used.padi} / ${ch.totalPadi}</strong></span>
          <span>Sisa Kapas (Sandang): <strong>${ch.totalKapas - used.kapas} / ${ch.totalKapas}</strong></span>
        `;
      };

      renderStock();
      bodyEl.appendChild(stockBar);

      const citizensWrap = document.createElement("div");
      citizensWrap.className = "roots-items";

      const refreshCitizens = () => {
        citizensWrap.innerHTML = "";
        ch.citizens.forEach((cit) => {
          const alloc = state.sila5Alloc[cit.id];
          const row = document.createElement("div");
          row.className = "dist-citizen-row";

          const info = document.createElement("div");
          info.className = "dist-citizen-info";
          info.innerHTML = `<strong>${cit.name}</strong><p>${cit.needDesc}</p>`;

          const controls = document.createElement("div");
          controls.className = "dist-controls";

          const makeStepper = (labelText, key, maxTotal) => {
            const grp = document.createElement("div");
            grp.className = "stepper-group";

            const lbl = document.createElement("span");
            lbl.className = "stepper-label";
            lbl.textContent = labelText;

            const minusBtn = document.createElement("button");
            minusBtn.type = "button";
            minusBtn.className = "stepper-btn";
            minusBtn.textContent = "−";
            minusBtn.setAttribute("aria-label", `Kurangi ${labelText} untuk ${cit.name}`);

            const valSpan = document.createElement("span");
            valSpan.className = "stepper-val";
            valSpan.textContent = String(alloc[key]);

            const plusBtn = document.createElement("button");
            plusBtn.type = "button";
            plusBtn.className = "stepper-btn";
            plusBtn.textContent = "+";
            plusBtn.setAttribute("aria-label", `Tambah ${labelText} untuk ${cit.name}`);

            minusBtn.addEventListener("click", () => {
              if (alloc[key] > 0) {
                alloc[key] -= 1;
                renderStock();
                refreshCitizens();
              }
            });

            plusBtn.addEventListener("click", () => {
              const used = getUsed();
              if (used[key] < maxTotal) {
                alloc[key] += 1;
                renderStock();
                refreshCitizens();
              }
            });

            grp.appendChild(lbl);
            grp.appendChild(minusBtn);
            grp.appendChild(valSpan);
            grp.appendChild(plusBtn);
            return grp;
          };

          controls.appendChild(makeStepper("Padi", "padi", ch.totalPadi));
          controls.appendChild(makeStepper("Kapas", "kapas", ch.totalKapas));

          row.appendChild(info);
          row.appendChild(controls);
          citizensWrap.appendChild(row);
        });
      };

      refreshCitizens();
      bodyEl.appendChild(citizensWrap);

      const actionsRow = document.createElement("div");
      actionsRow.className = "dist-actions";

      const equalBtn = document.createElement("button");
      equalBtn.type = "button";
      equalBtn.className = "btn btn-outline";
      equalBtn.textContent = "Coba Bagi Sama Rata (1, 1)";
      equalBtn.addEventListener("click", () => {
        ch.citizens.forEach((cit) => {
          state.sila5Alloc[cit.id] = { padi: 1, kapas: 1 };
        });
        renderStock();
        refreshCitizens();
        showFeedback(false, "Mengapa sama rata belum tentu adil?", ch.equalFeedback);
      });

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "btn btn-primary";
      checkBtn.textContent = "Periksa Pembagian";
      checkBtn.addEventListener("click", () => {
        const isEqualAll = ch.citizens.every((cit) => {
          const a = state.sila5Alloc[cit.id];
          return a.padi === 1 && a.kapas === 1;
        });
        if (isEqualAll) {
          showFeedback(false, "Sama rata belum sesuai kebutuhan", ch.equalFeedback);
          return;
        }
        const isMatch = ch.citizens.every((cit) => {
          const a = state.sila5Alloc[cit.id];
          return a.padi === cit.targetPadi && a.kapas === cit.targetKapas;
        });
        if (isMatch) {
          completeChallenge(5, "Padi dan Kapas terpasang di kiri bawah perisai!", ch.successFeedback);
        } else {
          showFeedback(false, "Mari sesuaikan kembali bantuannya", ch.mismatchFeedback);
        }
      });

      actionsRow.appendChild(equalBtn);
      actionsRow.appendChild(checkBtn);
      bodyEl.appendChild(actionsRow);
    };

    const selectChallenge = (index) => {
      const safeIdx = (index + challenges.length) % challenges.length;
      state.activeChallengeIdx = safeIdx;
      const ch = challenges[safeIdx];

      if (tagEl) tagEl.textContent = `Sila ${ch.sila} · ${ch.positionLabel}`;
      if (titleEl) titleEl.textContent = ch.title;
      if (promptEl) promptEl.textContent = ch.prompt;

      const isDone = state.perisaiUnlocked.has(ch.sila);
      if (stateLabelEl) {
        stateLabelEl.textContent = isDone ? "Lambang terpasang" : "Belum selesai";
        stateLabelEl.classList.toggle("is-done", isDone);
      }

      bodyEl.innerHTML = "";
      hideFeedback();

      if (ch.type === "choice") renderSila1(ch);
      else if (ch.type === "chain") renderSila2(ch);
      else if (ch.type === "roots") renderSila3(ch);
      else if (ch.type === "deliberation") renderSila4(ch);
      else if (ch.type === "distribution") renderSila5(ch);

      syncShieldVisuals();
    };

    // Buat tab Sila 1 - 5 dengan navigasi keyboard panah
    challenges.forEach((ch, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "ch-tab";
      tab.setAttribute("role", "tab");
      tab.innerHTML = `<span class="ch-tab-dot" aria-hidden="true"></span><span>Sila ${ch.sila}</span>`;
      tab.addEventListener("click", () => selectChallenge(idx));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") selectChallenge(idx + 1);
        if (e.key === "ArrowLeft") selectChallenge(idx - 1);
      });
      tabsWrap.appendChild(tab);
    });

    // Klik atau Enter/Space langsung pada bagian perisai SVG
    challenges.forEach((ch, idx) => {
      const region = document.getElementById(`shieldRegion${ch.sila}`);
      if (!region) return;
      region.addEventListener("click", () => selectChallenge(idx));
      region.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectChallenge(idx);
        }
      });
    });

    prevBtn?.addEventListener("click", () => selectChallenge(state.activeChallengeIdx - 1));
    nextBtn?.addEventListener("click", () => selectChallenge(state.activeChallengeIdx + 1));

    // Saran janji & Formulir Kartu Janji Pancasilaku
    if (suggestionButtons && promiseInput) {
      DATA.perisaiChallenges.promiseSuggestions.forEach((text) => {
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "suggestion-btn";
        sBtn.textContent = text;
        sBtn.addEventListener("click", () => {
          promiseInput.value = text;
          promiseInput.focus();
        });
        suggestionButtons.appendChild(sBtn);
      });
    }

    promiseForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = nameInput?.value.trim() || "";
      const promiseVal = promiseInput?.value.trim() || "";

      if (!nameVal || !promiseVal) {
        if (formError) {
          formError.hidden = false;
          formError.textContent = "Silakan isi nama dan satu janji kecilmu terlebih dahulu.";
        }
        return;
      }

      if (formError) formError.hidden = true;
      if (pcName) pcName.textContent = nameVal;
      if (pcPromise) pcPromise.textContent = `"${promiseVal}"`;
      if (pcDate) {
        pcDate.textContent = new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      }

      promiseForm.hidden = true;
      if (cardWrap) cardWrap.hidden = false;
    });

    editPromiseBtn?.addEventListener("click", () => {
      if (cardWrap) cardWrap.hidden = true;
      if (promiseForm) promiseForm.hidden = false;
      nameInput?.focus();
    });

    printPromiseBtn?.addEventListener("click", () => {
      window.print();
    });

    selectChallenge(0);
  }

  /* ========================================================================
     5. EKSPLORASI GARUDA PANCASILA HOTSPOT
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

      if (badgeEl) badgeEl.textContent = item.badge;
      if (titleEl) titleEl.textContent = item.title;
      if (summaryEl) summaryEl.textContent = item.summary;
      if (detailEl) detailEl.textContent = item.detail;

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

      svgParts.forEach((part) => {
        const match = part.dataset.part === item.id;
        part.classList.toggle("is-highlighted", match);
        part.classList.toggle("is-dimmed", !match);
      });
    };

    hotspots.forEach((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hotspot-dot";
      dot.style.left = `${item.coords.x}%`;
      dot.style.top = `${item.coords.y}%`;
      dot.innerHTML = `<span class="hotspot-dot-badge">${idx + 1}</span>`;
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
     6. EKSPLORASI LIMA SILA
     ======================================================================== */
  function getSilaEmblemSvg(silaNumber) {
    const n = [1, 2, 3, 4, 5].includes(silaNumber) ? silaNumber : 1;
    return `<svg viewBox="0 0 120 120" aria-hidden="true"><use href="#pancasila-emblem-${n}" width="120" height="120"/></svg>`;
  }

  function initSilaExplorer() {
    const selector = document.getElementById("silaSelector");
    const panel = document.getElementById("silaContentPanel");
    const emblemSvg = document.getElementById("silaEmblemSvg");
    const symbolName = document.getElementById("silaSymbolName");
    const numberBadge = document.getElementById("silaNumberBadge");
    const bunyiEl = document.getElementById("silaBunyi");
    const maknaEl = document.getElementById("silaMakna");
    const valuesList = document.getElementById("silaValuesGrid");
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

      selector.querySelectorAll(".sila-tab").forEach((btn, idx) => {
        btn.classList.toggle("active", idx === safeIdx);
        btn.setAttribute("aria-selected", String(idx === safeIdx));
      });

      const applyContent = () => {
        if (emblemSvg) emblemSvg.innerHTML = getSilaEmblemSvg(item.number);
        if (symbolName) symbolName.textContent = item.symbolName;
        if (numberBadge) numberBadge.textContent = `Sila Ke-${item.number} (${item.roman})`;
        if (bunyiEl) bunyiEl.textContent = item.bunyi;
        if (maknaEl) maknaEl.textContent = item.makna;
        if (stepIndicator) stepIndicator.textContent = `${item.number} / ${silas.length}`;

        if (valuesList) {
          valuesList.innerHTML = item.nilai
            .map((v) => `<li><strong>${v.judul}</strong><span>${v.desc}</span></li>`)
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
        }, 120);
      }
    };

    silas.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sila-tab";
      btn.setAttribute("role", "tab");
      btn.innerHTML = `<span class="sila-tab-num">Sila ${item.roman}</span><span class="sila-tab-title">${item.shortTitle}</span>`;
      btn.addEventListener("click", () => selectSila(idx));
      selector.appendChild(btn);
    });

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
     7. JEJARING KESEIMBANGAN LIMA SILA (KONSEP BARU)
     ======================================================================== */
  function initJejaringSila() {
    const cases = DATA.jejaringCases;
    const tabsWrap = document.getElementById("jejaringCaseTabs");
    const statusBadge = document.getElementById("jejaringStatusBadge");
    const centerLabel = document.getElementById("jCenterLabel");
    const balancePct = document.getElementById("jejaringBalancePct");
    const meterFill = document.getElementById("jejaringMeterFill");
    const caseTitle = document.getElementById("jejaringCaseTitle");
    const caseContext = document.getElementById("jejaringCaseContext");
    const togglesWrap = document.getElementById("jejaringToggles");
    const outcomeBox = document.getElementById("jejaringOutcome");
    const resetBtn = document.getElementById("jejaringResetBtn");

    if (!tabsWrap || !togglesWrap || !cases?.length) return;

    const silaTitles = [
      "Sila 1 · Ketuhanan",
      "Sila 2 · Kemanusiaan",
      "Sila 3 · Persatuan",
      "Sila 4 · Kerakyatan",
      "Sila 5 · Keadilan Sosial"
    ];

    const renderState = () => {
      const currentCase = cases[state.activeJejaringCaseIdx];
      const activeCount = state.jejaringActiveSilas.size;
      const pct = Math.round((activeCount / 5) * 100);

      if (centerLabel) {
        const words = currentCase.centerLabel.split(" ");
        if (words.length >= 2) {
          centerLabel.innerHTML = `<tspan x="180" dy="0">${words[0]}</tspan><tspan x="180" dy="18">${words.slice(1).join(" ")}</tspan>`;
        } else {
          centerLabel.textContent = currentCase.centerLabel;
        }
      }
      if (caseTitle) caseTitle.textContent = currentCase.title;
      if (caseContext) caseContext.textContent = currentCase.context;
      if (balancePct) balancePct.textContent = `${pct}%`;

      if (statusBadge) {
        statusBadge.textContent = activeCount === 5 ? "Seimbang · 5/5 Aktif" : `Terganggu · ${activeCount}/5 Aktif`;
        statusBadge.className = activeCount === 5 ? "status-balanced" : "status-broken";
      }

      if (meterFill) {
        meterFill.style.width = `${pct}%`;
        meterFill.classList.toggle("is-warning", activeCount >= 3 && activeCount < 5);
        meterFill.classList.toggle("is-critical", activeCount < 3);
      }

      if (resetBtn) resetBtn.disabled = activeCount === 5;

      // Sync SVG nodes & lines
      for (let s = 1; s <= 5; s++) {
        const isOn = state.jejaringActiveSilas.has(s);
        const node = document.getElementById(`jNode${s}`);
        const line = document.getElementById(`jLine${s}`);
        if (node) {
          node.classList.toggle("is-on", isOn);
          node.classList.toggle("is-off", !isOn);
          node.setAttribute("aria-pressed", String(isOn));
          node.setAttribute(
            "aria-label",
            `Sila ${s} ${isOn ? "aktif" : "diabaikan"}, tekan untuk mengubah`
          );
        }
        if (line) {
          line.classList.toggle("is-on", isOn);
          line.classList.toggle("is-off", !isOn);
        }
      }

      // Sync 5 toggle buttons
      togglesWrap.innerHTML = "";
      for (let s = 1; s <= 5; s++) {
        const isOn = state.jejaringActiveSilas.has(s);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `j-toggle-btn ${isOn ? "is-on" : "is-off"}`;
        btn.setAttribute("aria-pressed", String(isOn));
        btn.innerHTML = `<span>${silaTitles[s - 1]}</span><span class="j-toggle-pill">${isOn ? "Aktif" : "Diabaikan"}</span>`;
        btn.addEventListener("click", () => toggleSila(s));
        togglesWrap.appendChild(btn);
      }

      // Sync outcome box
      if (outcomeBox) {
        if (activeCount === 5) {
          outcomeBox.classList.remove("is-broken");
          outcomeBox.innerHTML = `<strong>Kondisi Harmonis (5/5 Sila Berjalan)</strong>
            <p>${currentCase.harmonyOutcome}</p>`;
        } else {
          outcomeBox.classList.add("is-broken");
          const offList = [];
          for (let s = 1; s <= 5; s++) {
            if (!state.jejaringActiveSilas.has(s)) {
              offList.push(`<li>${currentCase.impactsWhenOff[s]}</li>`);
            }
          }
          outcomeBox.innerHTML = `<strong>Dampak Saat ${5 - activeCount} Sila Diabaikan</strong>
            <p>Begitu satu atau beberapa sila dilepas, masalah muncul di lapangan karena sila-sila Pancasila saling menopang:</p>
            <ul class="jejaring-impact-list">${offList.join("")}</ul>`;
        }
      }
    };

    const toggleSila = (silaNum) => {
      if (state.jejaringActiveSilas.has(silaNum)) {
        state.jejaringActiveSilas.delete(silaNum);
      } else {
        state.jejaringActiveSilas.add(silaNum);
      }
      renderState();
    };

    const selectCase = (idx) => {
      state.activeJejaringCaseIdx = idx;
      state.jejaringExplored.add(cases[idx].id);
      updateExplorationProgress();

      tabsWrap.querySelectorAll(".j-case-tab").forEach((tab, tIdx) => {
        tab.classList.toggle("active", tIdx === idx);
        tab.setAttribute("aria-selected", String(tIdx === idx));
      });
      renderState();
    };

    cases.forEach((c, idx) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "j-case-tab";
      tab.setAttribute("role", "tab");
      tab.textContent = c.tabLabel;
      tab.addEventListener("click", () => selectCase(idx));
      tabsWrap.appendChild(tab);
    });

    for (let s = 1; s <= 5; s++) {
      const node = document.getElementById(`jNode${s}`);
      if (!node) continue;
      node.addEventListener("click", () => toggleSila(s));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSila(s);
        }
      });
    }

    resetBtn?.addEventListener("click", () => {
      state.jejaringActiveSilas = new Set([1, 2, 3, 4, 5]);
      renderState();
    });

    selectCase(0);
  }

  /* ========================================================================
     8. LINIMASA SEJARAH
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
     8. KUIS INTERAKTIF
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
        feedbackTitle.textContent = isCorrect ? "Tepat sekali." : "Belum tepat, mari simak penjelasannya.";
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
      let msg = "Terima kasih sudah mencoba. Kamu bisa membaca ulang bagian Lima Sila atau mencoba Bangun Perisai lagi.";

      if (ratio >= 0.8) {
        badge = "Pemahaman Sangat Baik";
        msg = "Pemahamanmu mengenai simbol, sejarah, dan penerapan nilai-nilai Pancasila sudah sangat baik.";
      } else if (ratio >= 0.5) {
        badge = "Pemahaman Cukup Baik";
        msg = "Kamu sudah memahami sebagian besar pokok Pancasila. Coba periksa kembali bagian yang terlewat.";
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
     9. ANIMASI REVEAL YANG RINGAN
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
  }

  /* ========================================================================
     INISIALISASI
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initNavigation();
    initProgressPopover();
    initVideoPlayer();
    initKompasMoral();
    initSimulasiBhinneka();
    initKompasDilema();
    initJejaringSila();
    initPerisaiBuilder();
    initGarudaExplorer();
    initSilaExplorer();
    initTimeline();
    initQuiz();
    initScrollAnimations();
    updateExplorationProgress();
  });
})();
