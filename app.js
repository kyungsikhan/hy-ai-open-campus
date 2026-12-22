(() => {
  const PROGRAMS = window.PROGRAMS_DATA || [];

  let activeCategory = 'all';
  let currentProgram = null;
  let currentVideoId = null;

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
  const playerFrame = document.getElementById('playerFrame');
  const playerBarTitle = document.getElementById('playerBarTitle');
  const playerBarMeta = document.getElementById('playerBarMeta');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * 다양한 YouTube URL 또는 11자리 영상 ID에서 YouTube Video ID를 추출합니다.
   */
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
    playerFrame.innerHTML = '';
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

    playerFrame.innerHTML = '';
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
                          <div class="lecture-row__title">${escapeHtml(v.title)}</div>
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

    const ytId = extractYouTubeId(v.youtubeUrl);
    if (ytId) {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?rel=0&modestbranding=1`;
      playerFrame.innerHTML = `
        <iframe
          src="${embedUrl}"
          title="${escapeHtml(v.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `;
    } else {
      playerFrame.innerHTML = `
        <div class="player-empty">
          <span class="player-empty__badge">${escapeHtml(currentProgram.title)} · ${escapeHtml(v.groupName)}</span>
          <h3 class="player-empty__title">${escapeHtml(v.title)}</h3>
          <p class="player-empty__hint">
            유튜브 영상 링크가 아직 등록되지 않았습니다.<br />
            <code>data/programs.js</code>의 <code>youtubeUrl</code> 항목에 유튜브 주소를 입력하면 바로 재생됩니다.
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
    currentVideoId = null;
    playerFrame.innerHTML = '';
    playerSection.classList.add('hidden');
    renderLectureGroups();
    if (currentProgram) updateHash(currentProgram.id);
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
  window.addEventListener('popstate', syncFromHash);

  // Initial Render
  syncFromHash();
})();
