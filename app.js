(() => {
  const PROGRAMS = window.PROGRAMS_DATA || [];
  const SLIDES_SYNC = window.SLIDES_SYNC || {};

  let activeCategory = 'all';
  let currentProgram = null;
  let currentVideoId = null;

  // Slide sync state
  let currentSlides = [];
  let currentSlideIdx = 0;
  let autoSyncEnabled = true;
  let syncTimer = null;

  // YouTube IFrame API state
  let ytApiLoaded = false;
  let ytApiReady = false;
  let ytPlayer = null;
  let pendingYtVideoId = null;

  // DOM Elements
  const programListView = document.getElementById('programListView');
  const programDetailView = document.getElementById('programDetailView');
  const filterTabsEl = document.getElementById('filterTabs');
  const programCountText = document.getElementById('programCountText');
  const programGridEl = document.getElementById('programGrid');

  const detailBadge = document.getElementById('detailBadge');
  const detailYear = document.getElementById('detailYear');
  const detailTitle = document.getElementById('detailTitle');
  const detailDesc = document.getElementById('detailDesc');
  const detailCount = document.getElementById('detailCount');
  const lectureGroupsEl = document.getElementById('lectureGroups');

  const playerSection = document.getElementById('playerSection');
  const playerStage = document.getElementById('playerStage');
  const playerFrame = document.getElementById('playerFrame');
  const playerBarTitle = document.getElementById('playerBarTitle');
  const playerBarMeta = document.getElementById('playerBarMeta');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  const slidePanel = document.getElementById('slidePanel');
  const slideStrip = document.getElementById('slideStrip');
  const slideCurrentImg = document.getElementById('slideCurrentImg');
  const slideCounter = document.getElementById('slideCounter');
  const slideTimeBadge = document.getElementById('slideTimeBadge');
  const autoSyncBtn = document.getElementById('autoSyncBtn');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function extractYouTubeId(input) {
    if (!input) return '';
    const trimmed = String(input).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

    try {
      const url = new URL(trimmed);
      if (url.hostname.includes('youtu.be')) {
        return url.pathname.replace('/', '').slice(0, 11);
      }
      if (url.searchParams.get('v')) {
        return url.searchParams.get('v').slice(0, 11);
      }
      const match = url.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[2];
    } catch {
      const fallback = trimmed.match(/([a-zA-Z0-9_-]{11})/);
      if (fallback) return fallback[1];
    }
    return '';
  }

  function getAllVideos(program) {
    return program.groups.flatMap((g) =>
      g.videos.map((v) => ({ ...v, groupName: g.name }))
    );
  }

  function updateHash(programId = null, videoId = null) {
    const params = new URLSearchParams();
    if (programId) params.set('program', programId);
    if (videoId) params.set('video', videoId);
    const nextHash = params.toString() ? `#${params.toString()}` : '';
    if (window.location.hash !== nextHash) {
      history.pushState(null, '', nextHash || window.location.pathname);
    }
  }

  // ---- YouTube IFrame Player API Management ----
  function ensureYouTubeApi() {
    if (ytApiLoaded) return;
    ytApiLoaded = true;
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      ytApiReady = true;
      if (typeof prevCallback === 'function') prevCallback();
      if (pendingYtVideoId) {
        const vid = pendingYtVideoId;
        pendingYtVideoId = null;
        mountYouTubePlayer(vid);
      }
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  function destroyYouTubePlayer() {
    stopSyncLoop();
    pendingYtVideoId = null;
    if (ytPlayer) {
      try {
        ytPlayer.destroy();
      } catch {
        // ignore
      }
      ytPlayer = null;
    }
    playerFrame.innerHTML = '';
  }

  function mountYouTubePlayer(ytId) {
    destroyYouTubePlayer();
    if (!ytApiReady || !window.YT || !window.YT.Player) {
      pendingYtVideoId = ytId;
      ensureYouTubeApi();
      return;
    }

    const mountEl = document.createElement('div');
    mountEl.id = 'ytPlayerMount';
    playerFrame.appendChild(mountEl);

    ytPlayer = new window.YT.Player('ytPlayerMount', {
      host: 'https://www.youtube-nocookie.com',
      videoId: ytId,
      playerVars: {
        rel: 0,
        modestbranding: 1,
        cc_load_policy: 1,
        cc_lang_pref: 'ko'
      },
      events: {
        onReady: () => {
          syncSlideToVideoTime();
        },
        onStateChange: (e) => {
          syncSlideToVideoTime();
          if (e.data === window.YT.PlayerState.PLAYING) {
            startSyncLoop();
          } else {
            stopSyncLoop();
          }
        }
      }
    });
  }

  function syncSlideToVideoTime() {
    if (!autoSyncEnabled || !ytPlayer || typeof ytPlayer.getCurrentTime !== 'function' || currentSlides.length === 0) return;
    const t = ytPlayer.getCurrentTime();
    let matchedIdx = -1;
    let bestTime = -1;
    for (let i = 0; i < currentSlides.length; i++) {
      const st = currentSlides[i].time;
      if (st === null || st === undefined) continue;
      if (st <= t + 0.25 && st > bestTime) {
        bestTime = st;
        matchedIdx = i;
      }
    }
    if (matchedIdx !== -1 && matchedIdx !== currentSlideIdx) {
      setActiveSlide(matchedIdx, false);
    }
  }

  function startSyncLoop() {
    if (syncTimer || currentSlides.length === 0) return;
    syncTimer = setInterval(syncSlideToVideoTime, 250);
  }

  function stopSyncLoop() {
    if (syncTimer) {
      clearInterval(syncTimer);
      syncTimer = null;
    }
  }

  // ---- Slide Viewer Rendering & Sync ----
  function setupSlides(videoId) {
    currentSlides = SLIDES_SYNC[videoId] || [];
    currentSlideIdx = 0;

    if (currentSlides.length === 0) {
      playerStage.classList.remove('has-slides');
      slidePanel.classList.add('hidden');
      slideStrip.classList.add('hidden');
      slideStrip.innerHTML = '';
      return;
    }

    playerStage.classList.add('has-slides');
    slidePanel.classList.remove('hidden');
    slideStrip.classList.remove('hidden');

    slideStrip.innerHTML = currentSlides
      .map(
        (s, i) => `
          <button type="button" class="slide-thumb ${i === 0 ? 'is-active' : ''}" data-slide-idx="${i}">
            <img src="${escapeHtml(s.img)}" alt="슬라이드 ${s.page}" loading="lazy" class="slide-thumb__img" />
            <div class="slide-thumb__meta tabular-nums">
              <span>P.${s.page}</span>
              <span>${s.time !== null && s.time !== undefined ? formatTime(s.time) : '—'}</span>
            </div>
          </button>
        `
      )
      .join('');

    slideStrip.querySelectorAll('.slide-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slideIdx);
        setActiveSlide(idx, true);
      });
    });

    setActiveSlide(0, false);
  }

  function setActiveSlide(idx, seekVideo = false) {
    if (currentSlides.length === 0) return;
    const clamped = Math.max(0, Math.min(currentSlides.length - 1, idx));
    currentSlideIdx = clamped;
    const slide = currentSlides[clamped];

    const hasTime = slide.time !== null && slide.time !== undefined;
    slideCurrentImg.src = slide.img;
    slideCurrentImg.alt = hasTime ? `슬라이드 ${slide.page} (${formatTime(slide.time)})` : `슬라이드 ${slide.page}`;
    slideCounter.textContent = `${slide.page} / ${currentSlides.length}`;
    slideTimeBadge.textContent = hasTime ? formatTime(slide.time) : '참고 슬라이드';

    prevSlideBtn.disabled = clamped <= 0;
    nextSlideBtn.disabled = clamped >= currentSlides.length - 1;

    slideStrip.querySelectorAll('.slide-thumb').forEach((el, i) => {
      const active = i === clamped;
      el.classList.toggle('is-active', active);
      if (active) {
        el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    if (seekVideo && hasTime && ytPlayer && typeof ytPlayer.seekTo === 'function') {
      ytPlayer.seekTo(slide.time, true);
    }
  }

  function updateAutoSyncButton() {
    autoSyncBtn.classList.toggle('is-on', autoSyncEnabled);
    autoSyncBtn.textContent = autoSyncEnabled ? '자동 싱크 ON' : '자동 싱크 OFF';
  }

  // ---- Program & Lecture UI ----
  function renderFilterTabs() {
    const tabs = [
      { id: 'all', label: '전체 프로그램', count: PROGRAMS.length },
      { id: 'course', label: '교과 강좌', count: PROGRAMS.filter((p) => p.category === 'course').length },
      { id: 'ax', label: 'AX Series', count: PROGRAMS.filter((p) => p.category === 'ax').length }
    ];

    filterTabsEl.innerHTML = tabs
      .map(
        (t) => `
          <button
            type="button"
            role="tab"
            aria-selected="${activeCategory === t.id}"
            data-category="${t.id}"
            class="filter-tab ${activeCategory === t.id ? 'is-active' : ''}"
          >
            ${escapeHtml(t.label)}
            <span class="filter-tab__count tabular-nums">${t.count}</span>
          </button>
        `
      )
      .join('');

    filterTabsEl.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilterTabs();
        renderProgramGrid();
      });
    });
  }

  function renderProgramGrid() {
    const list =
      activeCategory === 'all'
        ? PROGRAMS
        : PROGRAMS.filter((p) => p.category === activeCategory);

    programCountText.textContent = `총 ${list.length}개 프로그램`;

    programGridEl.innerHTML = list
      .map((p) => {
        const total = getAllVideos(p).length;
        const isAX = p.category === 'ax';
        return `
          <article class="program-card" data-program-id="${escapeHtml(p.id)}" tabindex="0" role="button">
            <div class="program-card__cover" style="background:${p.coverGradient}">
              <div class="program-card__cover-ring" aria-hidden="true"></div>
              ${
                p.mascot
                  ? `<img src="${escapeHtml(p.mascot)}" alt="" aria-hidden="true" class="program-card__mascot" />`
                  : ''
              }
              <div class="program-card__cover-top">
                <span class="program-card__badge">${escapeHtml(p.categoryLabel)}</span>
                <span class="program-card__total tabular-nums">총 ${total}편</span>
              </div>
              <div class="program-card__cover-bottom">
                <div class="program-card__tag ${isAX ? 'program-card__tag--ax' : ''}">
                  ${escapeHtml(p.coverTag)} · ${escapeHtml(p.year)}
                </div>
                <div class="program-card__subtitle">${escapeHtml(p.subtitle)}</div>
              </div>
            </div>

            <div class="program-card__body">
              <div>
                <h2 class="program-card__title">${escapeHtml(p.title)}</h2>
                <p class="program-card__desc">${escapeHtml(p.description)}</p>
              </div>
              <div class="program-card__cta">
                <span>세부 강의 목록 보기</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    programGridEl.querySelectorAll('.program-card').forEach((card) => {
      const open = () => openProgram(card.dataset.programId, true);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function showPrograms(pushUrl = true) {
    currentProgram = null;
    currentVideoId = null;
    destroyYouTubePlayer();
    setupSlides(null);
    playerSection.classList.add('hidden');
    programDetailView.classList.add('hidden');
    programListView.classList.remove('hidden');

    renderFilterTabs();
    renderProgramGrid();
    if (pushUrl) updateHash();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openProgram(programId, pushUrl = true) {
    const found = PROGRAMS.find((p) => p.id === programId);
    if (!found) {
      showPrograms(pushUrl);
      return;
    }

    currentProgram = found;
    currentVideoId = null;

    const total = getAllVideos(found).length;
    detailBadge.textContent = found.categoryLabel;
    detailYear.textContent = `${found.year}학년도`;
    detailTitle.textContent = found.title;
    detailDesc.textContent = found.description;
    detailCount.textContent = `${total}편`;

    destroyYouTubePlayer();
    setupSlides(null);
    playerSection.classList.add('hidden');
    renderLectureGroups();

    programListView.classList.add('hidden');
    programDetailView.classList.remove('hidden');

    if (pushUrl) updateHash(found.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLectureGroups() {
    if (!currentProgram) return;

    lectureGroupsEl.innerHTML = currentProgram.groups
      .map(
        (group) => `
          <div class="lecture-group">
            <div class="lecture-group__header">
              <h3 class="lecture-group__name">${escapeHtml(group.name)}</h3>
              <span class="lecture-group__count tabular-nums">${group.videos.length}편</span>
            </div>
            <div>
              ${group.videos
                .map((v) => {
                  const isPlaying = currentVideoId === v.id;
                  const metaText = v.duration
                    ? `${group.name} · 재생시간 ${v.duration}`
                    : group.name;
                  return `
                    <button
                      type="button"
                      data-video-id="${escapeHtml(v.id)}"
                      class="lecture-row ${isPlaying ? 'is-playing' : ''}"
                    >
                      <div class="lecture-row__left">
                        <span class="lecture-row__icon" aria-hidden="true">▶</span>
                        <div class="lecture-row__info">
                          <div class="lecture-row__title">
                            ${escapeHtml(v.title)}
                          </div>
                          <div class="lecture-row__sub tabular-nums">${escapeHtml(metaText)}</div>
                        </div>
                      </div>
                      <span class="lecture-row__action">${isPlaying ? '재생 중' : '시청하기'}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
      )
      .join('');

    lectureGroupsEl.querySelectorAll('.lecture-row').forEach((row) => {
      row.addEventListener('click', () => playVideo(row.dataset.videoId, true));
    });
  }

  function playVideo(videoId, pushUrl = true) {
    if (!currentProgram) return;
    const flat = getAllVideos(currentProgram);
    const idx = flat.findIndex((v) => v.id === videoId);
    if (idx === -1) return;

    const v = flat[idx];
    currentVideoId = v.id;

    setupSlides(v.id);

    const ytId = extractYouTubeId(v.youtubeUrl);
    if (ytId) {
      mountYouTubePlayer(ytId);
    } else {
      destroyYouTubePlayer();
      playerFrame.innerHTML = `
        <div class="player-empty">
          <span class="player-empty__badge">${escapeHtml(currentProgram.title)} · ${escapeHtml(v.groupName)}</span>
          <h3 class="player-empty__title">${escapeHtml(v.title)}</h3>
          <p class="player-empty__hint">
            유튜브 영상 링크가 아직 등록되지 않았습니다.<br />
            <code>data/programs.js</code>의 <code>youtubeUrl</code>에 유튜브 주소를 입력하면 우측 슬라이드와 자동 동기화됩니다.
          </p>
        </div>
      `;
    }

    playerBarTitle.textContent = v.title;
    playerBarMeta.textContent = v.duration
      ? `${currentProgram.title} · ${v.groupName} (${v.duration})`
      : `${currentProgram.title} · ${v.groupName}`;

    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= flat.length - 1;

    playerSection.classList.remove('hidden');
    renderLectureGroups();
    if (pushUrl) updateHash(currentProgram.id, v.id);
    playerSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function navigateVideo(delta) {
    if (!currentProgram || !currentVideoId) return;
    const flat = getAllVideos(currentProgram);
    const idx = flat.findIndex((v) => v.id === currentVideoId);
    const next = flat[idx + delta];
    if (next) playVideo(next.id, true);
  }

  function closePlayer() {
    if (document.fullscreenElement === playerSection || document.webkitFullscreenElement === playerSection) {
      exitFullscreen();
    }
    currentVideoId = null;
    destroyYouTubePlayer();
    setupSlides(null);
    playerSection.classList.add('hidden');
    renderLectureGroups();
    if (currentProgram) updateHash(currentProgram.id);
  }

  function isPlayerFullscreen() {
    return document.fullscreenElement === playerSection || document.webkitFullscreenElement === playerSection;
  }

  function exitFullscreen() {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }

  function toggleFullscreen() {
    if (isPlayerFullscreen()) {
      exitFullscreen();
    } else if (playerSection.requestFullscreen) {
      playerSection.requestFullscreen();
    } else if (playerSection.webkitRequestFullscreen) {
      playerSection.webkitRequestFullscreen();
    }
  }

  function updateFullscreenButton() {
    fullscreenBtn.textContent = isPlayerFullscreen() ? '⛶ 전체화면 종료' : '⛶ 전체화면';
  }

  function syncFromHash() {
    const hash = window.location.hash.replace(/^#/, '');
    const params = new URLSearchParams(hash);
    const programId = params.get('program');
    const videoId = params.get('video');

    if (programId) {
      openProgram(programId, false);
      if (videoId) playVideo(videoId, false);
    } else {
      showPrograms(false);
    }
  }

  // Event Bindings
  document.getElementById('homeLogoBtn').addEventListener('click', () => showPrograms(true));
  document.getElementById('backToListBtn').addEventListener('click', () => showPrograms(true));
  prevBtn.addEventListener('click', () => navigateVideo(-1));
  nextBtn.addEventListener('click', () => navigateVideo(1));
  document.getElementById('closePlayerBtn').addEventListener('click', closePlayer);
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenButton);
  document.addEventListener('webkitfullscreenchange', updateFullscreenButton);

  prevSlideBtn.addEventListener('click', () => setActiveSlide(currentSlideIdx - 1, true));
  nextSlideBtn.addEventListener('click', () => setActiveSlide(currentSlideIdx + 1, true));
  autoSyncBtn.addEventListener('click', () => {
    autoSyncEnabled = !autoSyncEnabled;
    updateAutoSyncButton();
  });

  window.addEventListener('popstate', syncFromHash);

  // Initial Render
  updateAutoSyncButton();
  syncFromHash();
})();
