/* === ĐỢT AE (v13.5.0): TRÌNH NGHE PODCAST VĂN HÓA (AUDIO GUIDE 2.0) & BỘ SƯU TẬP CÁ NHÂN === */
(function () {
  'use strict';

  const STORAGE_COLLECTIONS = 'nepviet_collections_v1';
  const STORAGE_AUDIO_PREF = 'nepviet_audio_pref_v1';

  const CURATED_CHANNELS = [
    {
      id: 'tet-viet',
      title: 'Hương vị Tết Việt',
      subtitle: 'Nghi lễ, ẩm thực và phong tục đón Xuân 3 miền',
      color: '#9B2226',
      match: (c) => c.category === 'le-tet' || /tet|banh-chung|ong-cong|xong-dat|li-xi|ngu-qua/.test(c.id)
    },
    {
      id: 'le-hoi-xuan',
      title: 'Lễ hội & Trẩy hội 3 Miền',
      subtitle: 'Hành trình qua các lễ hội truyền thống đặc sắc',
      color: '#0D6E55',
      match: (c) => c.category === 'le-hoi' || /le-hoi|hoi-giong/.test(c.id)
    },
    {
      id: 'gia-le-tin-nguong',
      title: 'Gia lễ & Tín ngưỡng Việt',
      subtitle: 'Đạo hiếu, thờ cúng tổ tiên và nghi lễ vòng đời',
      color: '#B45309',
      match: (c) => c.category === 'tin-nguong' || c.category === 'vong-doi'
    },
    {
      id: 'di-san-nghe-thuat',
      title: 'Di sản UNESCO & Dân gian',
      subtitle: 'Quan họ, Ca trù, Nhã nhạc, Đờn ca tài tử, Cồng chiêng',
      color: '#1E40AF',
      match: (c) => c.category === 'nghe-thuat' || /quan-ho|ca-tru|nha-nhac|cong-chieng|don-ca|xoe-thai|bai-choi|hat-xoan|hat-then/.test(c.id)
    },
    {
      id: 'lang-nghe-am-thuc',
      title: 'Làng nghề & Nếp sống Xưa',
      subtitle: 'Gốm Bát Tràng, Tranh Đông Hồ, Trà Việt và Trầu cau',
      color: '#6D28D9',
      match: (c) => c.category === 'lang-nghe' || c.category === 'giao-tiep' || c.category === 'am-thuc'
    },
    {
      id: 'giai-thoai-lang-nghe',
      title: 'Giai thoại Làng nghề',
      subtitle: 'Nghệ nhân và tinh hoa 21 làng nghề cổ truyền Bắc – Trung – Nam',
      color: '#9A3412',
      match: (c) => c.category === 'lang-nghe'
    },
    {
      id: 'phep-ung-xu-nha-viet',
      title: 'Phép ứng xử Nhà Việt',
      subtitle: 'Trầu cau, uống trà, kính lão mừng thọ và lễ nghĩa gia đình',
      color: '#145C49',
      match: (c) => /trau-cau|uong-tra|mung-tho|khai-but|dat-ten|lai-mat|nhap-hoc|ket-cha|cuoi-hoi|tho-cung/.test(c.id)
    },
    {
      id: 'am-thuc-theo-mua',
      title: 'Ẩm thực Theo mùa & Ba miền',
      subtitle: 'Mâm cỗ cổ truyền, bánh chưng, cốm Vòng, phở, bún bò và cà phê vợt',
      color: '#8E1F22',
      match: (c) => /mam-co|banh-chung|doan-ngo|han-thuc|ha-nguyen|pho-|bun-bo|com-tam|banh-mi|ca-phe|com-lang-vong|tuong-ban|banh-tet|nuoc-mam/.test(c.id)
    }
  ];

  const DEFAULT_COLLECTIONS = [
    {
      id: 'col-tet-gia-le',
      name: 'Tết & Gia lễ quan trọng',
      color: '#9B2226',
      ids: ['tet-nguyen-dan', 'ong-cong-ong-tao', 'tho-cung-to-tien', 'tet-thanh-minh']
    },
    {
      id: 'col-di-san-hay',
      name: 'Di sản đáng trải nghiệm',
      color: '#0D6E55',
      ids: ['quan-ho-bac-ninh', 'nha-nhac-cung-dinh-hue', 'don-ca-tai-tu-nam-bo', 'tranh-dan-gian-dong-ho']
    }
  ];

  let activeTab = 'audio'; // 'audio' | 'collections'
  let activeChannelId = 'tet-viet';
  let collections = [];
  let activeCollectionId = null;
  let colPickerQuery = '';

  const audioState = {
    queue: [],
    idx: 0,
    playing: false,
    paused: false,
    rate: 1.0,
    sleepMins: 0,
    sleepEndTs: 0,
    sleepTimerId: null,
    miniVisible: false
  };

  function loadData() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_COLLECTIONS) || 'null');
      if (Array.isArray(raw) && raw.length > 0) collections = raw;
      else collections = JSON.parse(JSON.stringify(DEFAULT_COLLECTIONS));
    } catch {
      collections = JSON.parse(JSON.stringify(DEFAULT_COLLECTIONS));
    }
    if (!activeCollectionId && collections.length) activeCollectionId = collections[0].id;
    try {
      const pref = JSON.parse(localStorage.getItem(STORAGE_AUDIO_PREF) || '{}');
      if (pref.rate && [0.85, 1, 1.15, 1.3].includes(Number(pref.rate))) audioState.rate = Number(pref.rate);
    } catch {}
  }
  loadData();

  function saveCollections() {
    try { localStorage.setItem(STORAGE_COLLECTIONS, JSON.stringify(collections)); } catch {}
  }
  function saveAudioPref() {
    try { localStorage.setItem(STORAGE_AUDIO_PREF, JSON.stringify({ rate: audioState.rate })); } catch {}
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllCustoms() {
    return (typeof CUSTOMS !== 'undefined' && Array.isArray(CUSTOMS)) ? CUSTOMS : [];
  }

  function getCustomById(id) {
    return getAllCustoms().find(c => c.id === id) || null;
  }

  function getChannelTracks(channelId) {
    const all = getAllCustoms();
    const ch = CURATED_CHANNELS.find(x => x.id === channelId) || CURATED_CHANNELS[0];
    const matched = all.filter(ch.match);
    return matched.length ? matched.slice(0, 14) : all.slice(0, 10);
  }

  function buildScriptForCustom(c) {
    if (!c) return '';
    const parts = [
      c.title + '.',
      c.summary || '',
      c.origin ? ('Nguồn gốc: ' + c.origin) : '',
      c.meaning ? ('Ý nghĩa văn hóa: ' + c.meaning) : '',
      (c.pastVsPresent && c.pastVsPresent.present) ? ('Ngày nay: ' + c.pastVsPresent.present) : ''
    ].filter(Boolean);
    return parts.join(' ');
  }

  function stopSpeech() {
    try {
      if (typeof window.speechSynthesis !== 'undefined') {
        window.speechSynthesis.cancel();
      }
    } catch {}
    audioState.playing = false;
    audioState.paused = false;
    renderMiniPlayer();
  }

  function speakCurrentTrack() {
    const cur = audioState.queue[audioState.idx];
    if (!cur) { stopSpeech(); return; }
    try {
      if (typeof window.speechSynthesis !== 'undefined') {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(buildScriptForCustom(cur));
        utter.lang = 'vi-VN';
        utter.rate = audioState.rate;
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const viVoice = voices.find(v => /^vi/i.test(v.lang));
        if (viVoice) utter.voice = viVoice;
        utter.onend = () => {
          if (audioState.playing && audioState.idx + 1 < audioState.queue.length) {
            audioState.idx += 1;
            speakCurrentTrack();
            renderStudioBody();
          } else {
            audioState.playing = false;
            renderMiniPlayer();
            renderStudioBody();
          }
        };
        utter.onerror = () => {
          audioState.playing = false;
          renderMiniPlayer();
        };
        window.speechSynthesis.speak(utter);
      }
    } catch {}
    audioState.playing = true;
    audioState.paused = false;
    audioState.miniVisible = true;
    renderMiniPlayer();
    renderStudioBody();
  }

  function setSleepTimer(mins) {
    if (audioState.sleepTimerId) {
      clearTimeout(audioState.sleepTimerId);
      audioState.sleepTimerId = null;
    }
    audioState.sleepMins = mins;
    if (mins > 0) {
      audioState.sleepEndTs = Date.now() + mins * 60 * 1000;
      audioState.sleepTimerId = setTimeout(() => {
        stopSpeech();
        audioState.sleepMins = 0;
        audioState.sleepEndTs = 0;
        if (typeof showToast === 'function') showToast('Đã tự động dừng phát theo hẹn giờ ngủ');
        renderStudioBody();
      }, mins * 60 * 1000);
    } else {
      audioState.sleepEndTs = 0;
    }
    renderStudioBody();
  }

  function injectStyles() {
    if (document.getElementById('nepviet-audio-col-styles')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-audio-col-styles';
    st.textContent = `
      .ac-seg { display:grid; grid-template-columns:1fr 1fr; gap:4px; padding:4px; border-radius:12px; background:var(--ios-fill); }
      .ac-seg-btn { padding:7px 10px; border-radius:9px; font-size:12.5px; font-weight:600; color:var(--ios-secondary); transition:all .16s ease; text-align:center; }
      .ac-seg-btn.active { background:var(--ios-bg-elevated, #fff); color:var(--ios-tint); box-shadow:0 1px 3px rgba(0,0,0,.09); }
      .ac-player-card { border-radius:16px; padding:14px; background:linear-gradient(135deg, rgba(155,34,38,0.09) 0%, rgba(13,110,85,0.07) 100%); border:0.5px solid rgba(155,34,38,0.22); }
      .ac-track-row { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 11px; border-radius:12px; background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator); cursor:pointer; }
      .ac-track-row.active { border-color:var(--ios-tint); background:rgba(155,34,38,0.06); }
      .ac-mini-bar { position:fixed; left:12px; right:12px; bottom:74px; z-index:45; max-width:560px; margin:0 auto; border-radius:14px; padding:9px 12px; background:var(--ios-bg-elevated, #fff); border:1px solid rgba(155,34,38,0.28); box-shadow:0 8px 24px rgba(0,0,0,.14); display:none; align-items:center; justify-content:space-between; gap:10px; }
      .ac-mini-bar.show { display:flex; }
    `;
    document.head.appendChild(st);
  }

  function ensureDom() {
    injectStyles();
    if (!document.getElementById('audio-studio-backdrop')) {
      const div = document.createElement('div');
      div.id = 'audio-studio-backdrop';
      div.className = 'ios-sheet-backdrop';
      div.setAttribute('role', 'dialog');
      div.setAttribute('aria-modal', 'true');
      div.setAttribute('aria-labelledby', 'audio-studio-title');
      div.innerHTML = `
        <div class="ios-sheet w-full max-w-[760px] flex flex-col" style="max-height: 89dvh;">
          <div class="px-5 py-3.5 flex items-center justify-between gap-3 shrink-0" style="border-bottom: 0.5px solid var(--ios-separator);">
            <div class="min-w-0">
              <div class="text-[11px] font-semibold uppercase tracking-wide" style="color: var(--ios-tint);">Audio Guide 2.0 · Thư mục cá nhân</div>
              <h2 id="audio-studio-title" class="editorial-serif text-[20px] font-semibold leading-tight truncate">Podcast Văn hóa &amp; Bộ sưu tập</h2>
            </div>
            <button type="button" id="btn-close-audio-studio" class="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-label);" aria-label="Đóng Podcast và Bộ sưu tập">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div id="audio-studio-body" class="scroll-area flex-1 px-5 py-4 space-y-3.5"></div>
        </div>
      `;
      document.body.appendChild(div);
      div.addEventListener('click', (e) => {
        if (e.target === div || e.target.closest('#btn-close-audio-studio')) closeAudioStudio();
      });
    }

    if (!document.getElementById('ac-mini-player')) {
      const bar = document.createElement('div');
      bar.id = 'ac-mini-player';
      bar.className = 'ac-mini-bar';
      document.body.appendChild(bar);
    }
  }

  function renderMiniPlayer() {
    const bar = document.getElementById('ac-mini-player');
    if (!bar) return;
    const cur = audioState.queue[audioState.idx];
    const bd = document.getElementById('audio-studio-backdrop');
    const modalOpen = !!(bd && bd.classList.contains('open'));
    if (!audioState.miniVisible || !cur || modalOpen) {
      bar.classList.remove('show');
      return;
    }
    bar.classList.add('show');
    bar.innerHTML = `
      <button type="button" data-open-audio-studio="1" class="min-w-0 flex-1 text-left">
        <div class="text-[10.5px] font-bold uppercase tracking-wide" style="color:var(--ios-tint);">${audioState.playing ? 'Đang phát Podcast' : 'Tạm dừng'} · ${audioState.rate}x</div>
        <div class="text-[13px] font-semibold truncate" style="color:var(--ios-label);">${esc(cur.title)}</div>
      </button>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" data-ac-toggle-play="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-tint);">${audioState.playing ? 'Tạm dừng' : 'Phát'}</button>
        <button type="button" data-ac-close-mini="1" class="w-7 h-7 rounded-full flex items-center justify-center text-[13px]" style="background:var(--ios-fill); color:var(--ios-secondary);" aria-label="Tắt trình phát nhỏ">×</button>
      </div>
    `;
  }

  function renderAudioTab() {
    if (!audioState.queue.length) {
      audioState.queue = getChannelTracks(activeChannelId);
      audioState.idx = 0;
    }
    const cur = audioState.queue[audioState.idx] || audioState.queue[0];

    return `
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Kênh Podcast Văn hóa">
        ${CURATED_CHANNELS.map(ch => `
          <button type="button" data-ac-channel="${ch.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition"
            style="background:${activeChannelId === ch.id ? ch.color : 'var(--ios-fill)'}; color:${activeChannelId === ch.id ? '#fff' : 'var(--ios-label)'};">${esc(ch.title)}</button>
        `).join('')}
      </div>

      ${cur ? `
        <div class="ac-player-card space-y-2.5" id="ac-now-playing">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="text-[11px] font-bold uppercase tracking-wide" style="color:var(--ios-tint);">Tập ${audioState.idx + 1}/${audioState.queue.length} · ${audioState.playing ? 'Đang phát' : 'Sẵn sàng phát'}</div>
              <h3 class="editorial-serif text-[19px] font-bold mt-0.5" style="color:var(--ios-label);">${esc(cur.title)}</h3>
            </div>
            <button type="button" data-ac-open-detail="${esc(cur.id)}" class="px-2.5 py-1 rounded-full text-[11.5px] font-semibold shrink-0" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label);">Đọc bài</button>
          </div>

          <p class="text-[12.5px] leading-relaxed m-0" style="color:var(--ios-secondary);">${esc(cur.summary || '')}</p>

          <div class="flex items-center justify-between gap-2 flex-wrap pt-1">
            <div class="flex items-center gap-1.5">
              <button type="button" data-ac-prev="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label);">← Trước</button>
              <button type="button" data-ac-toggle-play="1" class="px-4 py-1.5 rounded-full text-[12.5px] font-semibold text-white" style="background:var(--ios-tint);">${audioState.playing ? 'Tạm dừng' : 'Phát ngay'}</button>
              <button type="button" data-ac-next="1" class="px-3 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-bg-elevated, #fff); color:var(--ios-label);">Tiếp →</button>
            </div>
            <div class="flex items-center gap-1">
              ${[0.85, 1, 1.15, 1.3].map(r => `
                <button type="button" data-ac-rate="${r}" class="px-2 py-1 rounded-lg text-[11px] font-bold"
                  style="background:${audioState.rate === r ? 'var(--ios-jade)' : 'var(--ios-bg-elevated, #fff)'}; color:${audioState.rate === r ? '#fff' : 'var(--ios-label)'};">${r}x</button>
              `).join('')}
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 flex-wrap text-[11.5px] pt-1" style="border-top:0.5px solid rgba(155,34,38,0.16);">
            <span style="color:var(--ios-secondary);">Hẹn giờ tắt:</span>
            <div class="flex items-center gap-1">
              ${[0, 10, 20, 30].map(m => `
                <button type="button" data-ac-sleep="${m}" class="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                  style="background:${audioState.sleepMins === m ? '#B45309' : 'var(--ios-bg-elevated, #fff)'}; color:${audioState.sleepMins === m ? '#fff' : 'var(--ios-secondary)'};">${m === 0 ? 'Tắt' : m + ' phút'}</button>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}

      <div class="space-y-1.5">
        <div class="text-[11.5px] font-bold uppercase tracking-wide px-1" style="color:var(--ios-secondary);">Danh sách phát (${audioState.queue.length} tập)</div>
        ${audioState.queue.map((t, i) => `
          <div class="ac-track-row ${i === audioState.idx ? 'active' : ''}" data-ac-pick-track="${i}">
            <div class="min-w-0">
              <div class="text-[13px] font-semibold truncate" style="color:var(--ios-label);">${i + 1}. ${esc(t.title)}</div>
              <div class="text-[11px] truncate" style="color:var(--ios-secondary);">${esc((t.summary || '').slice(0, 72))}…</div>
            </div>
            <span class="text-[11px] font-bold shrink-0" style="color:${i === audioState.idx ? 'var(--ios-tint)' : 'var(--ios-secondary)'};">${i === audioState.idx && audioState.playing ? 'Đang phát' : 'Phát'}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderCollectionsTab() {
    if (!collections.length) {
      collections = JSON.parse(JSON.stringify(DEFAULT_COLLECTIONS));
      saveCollections();
    }
    const curCol = collections.find(c => c.id === activeCollectionId) || collections[0];
    activeCollectionId = curCol.id;
    const savedCustoms = curCol.ids.map(getCustomById).filter(Boolean);

    const q = colPickerQuery.trim().toLowerCase();
    const candidates = getAllCustoms().filter(c => {
      if (curCol.ids.includes(c.id)) return false;
      if (!q) return false;
      return c.title.toLowerCase().includes(q) || (c.summary || '').toLowerCase().includes(q);
    }).slice(0, 6);

    return `
      <form id="ac-new-col-form" class="flex items-center gap-2">
        <input id="ac-new-col-input" type="text" placeholder="Tạo bộ sưu tập mới (vd: Chuẩn bị Tết 2027)..." class="flex-1 px-3 py-2 rounded-xl text-[13px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />
        <button type="submit" class="px-3.5 py-2 rounded-xl text-[12.5px] font-semibold text-white shrink-0" style="background:var(--ios-jade);">+ Tạo mới</button>
      </form>

      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        ${collections.map(col => `
          <button type="button" data-ac-select-col="${esc(col.id)}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold"
            style="background:${col.id === curCol.id ? (col.color || 'var(--ios-tint)') : 'var(--ios-fill)'}; color:${col.id === curCol.id ? '#fff' : 'var(--ios-label)'};">${esc(col.name)} (${col.ids.length})</button>
        `).join('')}
      </div>

      <div class="rounded-2xl p-3.5 space-y-2.5" style="background:var(--ios-bg-elevated, #fff); border:0.5px solid var(--ios-separator);">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wide" style="color:var(--ios-jade);">Bộ sưu tập cá nhân · ${savedCustoms.length} bài</div>
            <h3 class="editorial-serif text-[18px] font-bold" style="color:var(--ios-label);">${esc(curCol.name)}</h3>
          </div>
          <div class="flex items-center gap-1.5">
            ${savedCustoms.length ? `<button type="button" data-ac-play-col="${esc(curCol.id)}" class="px-3 py-1.5 rounded-full text-[12px] font-semibold text-white" style="background:var(--ios-tint);">Nghe cả bộ</button>` : ''}
            <button type="button" data-ac-copy-col="${esc(curCol.id)}" class="px-2.5 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-label);">Sao chép</button>
            ${collections.length > 1 ? `<button type="button" data-ac-del-col="${esc(curCol.id)}" class="px-2.5 py-1.5 rounded-full text-[12px] font-semibold" style="background:var(--ios-fill); color:var(--ios-secondary);">Xóa</button>` : ''}
          </div>
        </div>

        <input id="ac-col-add-search" type="search" value="${esc(colPickerQuery)}" placeholder="Tìm trong 120 phong tục để thêm vào bộ sưu tập này..." class="w-full px-3 py-1.5 rounded-xl text-[12.5px]" style="background:var(--ios-fill); color:var(--ios-label); border:0.5px solid var(--ios-separator);" />

        ${candidates.length ? `
          <div class="space-y-1">
            ${candidates.map(c => `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg" style="background:rgba(13,110,85,0.08);">
                <span class="text-[12.5px] font-medium truncate" style="color:var(--ios-label);">${esc(c.title)}</span>
                <button type="button" data-ac-add-to-col="${esc(c.id)}" class="px-2.5 py-1 rounded-full text-[11px] font-bold text-white shrink-0" style="background:var(--ios-jade);">+ Thêm</button>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="space-y-1.5">
          ${savedCustoms.length ? savedCustoms.map(c => `
            <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl" style="background:var(--ios-fill-secondary);">
              <button type="button" data-ac-open-detail="${esc(c.id)}" class="text-left min-w-0 flex-1">
                <div class="text-[13px] font-semibold truncate" style="color:var(--ios-label);">${esc(c.title)}</div>
                <div class="text-[11px] truncate" style="color:var(--ios-secondary);">${esc((c.summary || '').slice(0, 68))}…</div>
              </button>
              <button type="button" data-ac-rm-from-col="${esc(c.id)}" class="px-2 py-1 rounded-lg text-[11px] font-semibold shrink-0" style="background:var(--ios-fill); color:var(--ios-secondary);">Gỡ</button>
            </div>
          `).join('') : `<div class="text-[12.5px] py-3 text-center" style="color:var(--ios-secondary);">Chưa có bài nào trong bộ sưu tập này. Hãy tìm tên phong tục ở ô trên để thêm vào.</div>`}
        </div>
      </div>
    `;
  }

  function renderStudioBody() {
    ensureDom();
    const body = document.getElementById('audio-studio-body');
    if (!body) return;
    body.innerHTML = `
      <div class="ac-seg" role="tablist">
        <button type="button" class="ac-seg-btn ${activeTab === 'audio' ? 'active' : ''}" data-ac-tab="audio">Podcast Văn hóa (Audio 2.0)</button>
        <button type="button" class="ac-seg-btn ${activeTab === 'collections' ? 'active' : ''}" data-ac-tab="collections">Bộ sưu tập của tôi (${collections.length})</button>
      </div>
      ${activeTab === 'audio' ? renderAudioTab() : renderCollectionsTab()}
    `;

    const form = document.getElementById('ac-new-col-form');
    if (form) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const inp = document.getElementById('ac-new-col-input');
        const name = (inp ? inp.value : '').trim();
        if (!name) return;
        const palette = ['#9B2226', '#0D6E55', '#B45309', '#1E40AF', '#6D28D9'];
        const newCol = { id: 'col-' + Date.now(), name, color: palette[collections.length % palette.length], ids: [] };
        collections.unshift(newCol);
        activeCollectionId = newCol.id;
        saveCollections();
        renderStudioBody();
      });
    }

    const searchInp = document.getElementById('ac-col-add-search');
    if (searchInp) {
      searchInp.addEventListener('input', () => {
        colPickerQuery = searchInp.value;
        renderStudioBody();
        const fresh = document.getElementById('ac-col-add-search');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }

    if (typeof safeCreateIcons === 'function') safeCreateIcons();
  }

  function openAudioStudio(tabName) {
    if (tabName === 'audio' || tabName === 'collections') activeTab = tabName;
    renderStudioBody();
    const bd = document.getElementById('audio-studio-backdrop');
    if (bd) bd.classList.add('open');
    renderMiniPlayer();
  }

  function closeAudioStudio() {
    const bd = document.getElementById('audio-studio-backdrop');
    if (bd) bd.classList.remove('open');
    renderMiniPlayer();
  }

  window.openAudioStudio = openAudioStudio;
  window.closeAudioStudio = closeAudioStudio;
  window.NEPVIET_AUDIO_STUDIO = { CURATED_CHANNELS, getCollections: () => collections };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-audio-studio]')) {
      e.preventDefault();
      openAudioStudio(e.target.closest('[data-open-audio-studio]').getAttribute('data-ac-initial-tab') || undefined);
      return;
    }

    const tabBtn = e.target.closest('[data-ac-tab]');
    if (tabBtn) {
      activeTab = tabBtn.getAttribute('data-ac-tab') || 'audio';
      renderStudioBody();
      return;
    }

    const chBtn = e.target.closest('[data-ac-channel]');
    if (chBtn) {
      activeChannelId = chBtn.getAttribute('data-ac-channel') || 'tet-viet';
      stopSpeech();
      audioState.queue = getChannelTracks(activeChannelId);
      audioState.idx = 0;
      renderStudioBody();
      return;
    }

    if (e.target.closest('[data-ac-toggle-play]')) {
      if (audioState.playing) {
        stopSpeech();
        renderStudioBody();
      } else {
        if (!audioState.queue.length) audioState.queue = getChannelTracks(activeChannelId);
        speakCurrentTrack();
      }
      return;
    }

    if (e.target.closest('[data-ac-prev]')) {
      if (audioState.queue.length) {
        audioState.idx = (audioState.idx - 1 + audioState.queue.length) % audioState.queue.length;
        speakCurrentTrack();
      }
      return;
    }

    if (e.target.closest('[data-ac-next]')) {
      if (audioState.queue.length) {
        audioState.idx = (audioState.idx + 1) % audioState.queue.length;
        speakCurrentTrack();
      }
      return;
    }

    const pickRow = e.target.closest('[data-ac-pick-track]');
    if (pickRow) {
      const i = parseInt(pickRow.getAttribute('data-ac-pick-track'), 10);
      if (!isNaN(i) && audioState.queue[i]) {
        audioState.idx = i;
        speakCurrentTrack();
      }
      return;
    }

    const rateBtn = e.target.closest('[data-ac-rate]');
    if (rateBtn) {
      audioState.rate = parseFloat(rateBtn.getAttribute('data-ac-rate')) || 1.0;
      saveAudioPref();
      if (audioState.playing) speakCurrentTrack();
      else renderStudioBody();
      return;
    }

    const sleepBtn = e.target.closest('[data-ac-sleep]');
    if (sleepBtn) {
      setSleepTimer(parseInt(sleepBtn.getAttribute('data-ac-sleep'), 10) || 0);
      return;
    }

    if (e.target.closest('[data-ac-close-mini]')) {
      stopSpeech();
      audioState.miniVisible = false;
      renderMiniPlayer();
      return;
    }

    const openDetail = e.target.closest('[data-ac-open-detail]');
    if (openDetail && typeof openCustom === 'function') {
      const cid = openDetail.getAttribute('data-ac-open-detail');
      closeAudioStudio();
      openCustom(cid);
      return;
    }

    const selCol = e.target.closest('[data-ac-select-col]');
    if (selCol) {
      activeCollectionId = selCol.getAttribute('data-ac-select-col');
      colPickerQuery = '';
      renderStudioBody();
      return;
    }

    const addBtn = e.target.closest('[data-ac-add-to-col]');
    if (addBtn) {
      const cid = addBtn.getAttribute('data-ac-add-to-col');
      const col = collections.find(c => c.id === activeCollectionId);
      if (col && cid && !col.ids.includes(cid)) {
        col.ids.push(cid);
        saveCollections();
        colPickerQuery = '';
        renderStudioBody();
      }
      return;
    }

    const rmBtn = e.target.closest('[data-ac-rm-from-col]');
    if (rmBtn) {
      const cid = rmBtn.getAttribute('data-ac-rm-from-col');
      const col = collections.find(c => c.id === activeCollectionId);
      if (col) {
        col.ids = col.ids.filter(id => id !== cid);
        saveCollections();
        renderStudioBody();
      }
      return;
    }

    const playCol = e.target.closest('[data-ac-play-col]');
    if (playCol) {
      const col = collections.find(c => c.id === playCol.getAttribute('data-ac-play-col'));
      if (col) {
        const tracks = col.ids.map(getCustomById).filter(Boolean);
        if (tracks.length) {
          audioState.queue = tracks;
          audioState.idx = 0;
          activeTab = 'audio';
          speakCurrentTrack();
        }
      }
      return;
    }

    const copyCol = e.target.closest('[data-ac-copy-col]');
    if (copyCol) {
      const col = collections.find(c => c.id === copyCol.getAttribute('data-ac-copy-col'));
      if (col) {
        const lines = [
          `BỘ SƯU TẬP NẾP VIỆT — ${col.name}:`,
          ...col.ids.map((id, i) => {
            const c = getCustomById(id);
            return c ? `${i + 1}. ${c.title}` : null;
          }).filter(Boolean)
        ];
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
        }
        if (typeof showToast === 'function') showToast('Đã sao chép Bộ sưu tập');
      }
      return;
    }

    const delCol = e.target.closest('[data-ac-del-col]');
    if (delCol && collections.length > 1) {
      const id = delCol.getAttribute('data-ac-del-col');
      collections = collections.filter(c => c.id !== id);
      activeCollectionId = collections[0].id;
      saveCollections();
      renderStudioBody();
    }
  });

  document.addEventListener('keydown', (e) => {
    const bd = document.getElementById('audio-studio-backdrop');
    if (e.key === 'Escape' && bd && bd.classList.contains('open')) {
      closeAudioStudio();
    }
  });
})();
