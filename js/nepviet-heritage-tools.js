/* === NẾP VIỆT v13.5.5: MÔ-ĐUN CÔNG CỤ DI SẢN & GIA ĐÌNH (TÁCH TỪ CORE: ĐỢT E–I) === */
// =========================================================================
    // Đợt E (v13.5.5): Sổ tay Ngày Giỗ & Lễ gia đình Âm lịch + Xuất tệp .ics
    // =========================================================================
    (function () {
      const STORAGE_KEY = 'nepviet_family_lunar_events';
      const WEEKDAYS_VI = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

      function loadFamilyEvents() {
        try {
          const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
          return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
      }

      function saveFamilyEvents(list) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (_) {}
      }

      function resolveNextSolar(ev) {
        if (typeof VNLunar === 'undefined' || !VNLunar.nextOccurrenceOfLunar) return null;
        return VNLunar.nextOccurrenceOfLunar(Number(ev.lDay) || 1, Number(ev.lMonth) || 1, new Date());
      }

      function formatSolarVi(sol) {
        if (!sol) return '';
        const dt = new Date(sol.year, sol.month - 1, sol.day);
        const wd = WEEKDAYS_VI[dt.getDay()] || '';
        const dd = String(sol.day).padStart(2, '0');
        const mm = String(sol.month).padStart(2, '0');
        return `${wd}, ${dd}/${mm}/${sol.year}`;
      }

      function getSortedResolvedEvents() {
        const raw = loadFamilyEvents();
        return raw.map(ev => ({ ev, occ: resolveNextSolar(ev) }))
          .sort((a, b) => ((a.occ ? a.occ.daysLeft : 9999) - (b.occ ? b.occ.daysLeft : 9999)));
      }

      window.getFamilyLunarSummaryText = function () {
        const items = getSortedResolvedEvents();
        if (!items.length) return 'Lưu ngày giỗ Âm lịch, tự quy đổi Dương lịch & xuất .ics';
        const nearest = items[0];
        if (nearest.occ) {
          const when = nearest.occ.daysLeft === 0 ? 'Hôm nay' : (nearest.occ.daysLeft === 1 ? 'Ngày mai' : `còn ${nearest.occ.daysLeft} ngày`);
          return `${items.length} ngày đã lưu · Gần nhất: ${nearest.ev.title} (${when})`;
        }
        return `${items.length} ngày giỗ / lễ gia đình đã lưu trên máy`;
      };

      function refreshCalendarCardSub() {
        const subEl = document.getElementById('family-lunar-card-sub');
        if (subEl) subEl.textContent = window.getFamilyLunarSummaryText();
      }

      function escapeIcsText(str) {
        return String(str || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
      }

      function pad2(n) { return String(n).padStart(2, '0'); }

      function buildIcsContent(resolvedItems) {
        const now = new Date();
        const dtStamp = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}${pad2(now.getUTCSeconds())}Z`;
        const lines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Nep Viet//So Tay Ngay Gio Am Lich//VI',
          'CALSCALE:GREGORIAN',
          'METHOD:PUBLISH',
          'X-WR-CALNAME:Nếp Việt - Ngày Giỗ & Lễ Gia Đình'
        ];
        resolvedItems.forEach(({ ev, occ }) => {
          if (!occ || !occ.solar) return;
          const s = occ.solar;
          const startStr = `${s.year}${pad2(s.month)}${pad2(s.day)}`;
          const nextDay = new Date(s.year, s.month - 1, s.day + 1);
          const endStr = `${nextDay.getFullYear()}${pad2(nextDay.getMonth() + 1)}${pad2(nextDay.getDate())}`;
          const desc = `${ev.kind || 'Lễ gia đình'} · Ngày ${ev.lDay}/${ev.lMonth} Âm lịch (năm ${occ.lunarYear}).` + (ev.note ? ` Ghi chú: ${ev.note}` : '') + ' — Tạo từ Cẩm nang Nếp Việt.';
          lines.push(
            'BEGIN:VEVENT',
            `UID:nepviet-${ev.id}-${occ.lunarYear}@nepviet.local`,
            `DTSTAMP:${dtStamp}`,
            `DTSTART;VALUE=DATE:${startStr}`,
            `DTEND;VALUE=DATE:${endStr}`,
            `SUMMARY:${escapeIcsText(ev.title + ' (' + ev.lDay + '/' + ev.lMonth + ' ÂL)')}`,
            `DESCRIPTION:${escapeIcsText(desc)}`,
            'BEGIN:VALARM',
            'TRIGGER:-P3D',
            'ACTION:DISPLAY',
            `DESCRIPTION:${escapeIcsText('Sắp đến ' + ev.title + ' trong 3 ngày nữa')}`,
            'END:VALARM',
            'BEGIN:VALARM',
            'TRIGGER:-PT0M',
            'ACTION:DISPLAY',
            `DESCRIPTION:${escapeIcsText('Hôm nay: ' + ev.title)}`,
            'END:VALARM',
            'END:VEVENT'
          );
        });
        lines.push('END:VCALENDAR');
        return lines.join('\r\n') + '\r\n';
      }

      function downloadIcsFile(filename, icsText) {
        const blob = new Blob([icsText], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 400);
        if (typeof showToast === 'function') showToast('Đã xuất tệp lịch .ics — chạm để thêm vào Lịch');
      }

      function renderFamilyLunarModal() {
        const bodyEl = document.getElementById('family-lunar-body');
        if (!bodyEl) return;
        const resolved = getSortedResolvedEvents();

        const dayOpts = Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}">Ngày ${i + 1}</option>`).join('');
        const monthOpts = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Tháng ${i + 1}${i === 0 ? ' (Giêng)' : (i === 11 ? ' (Chạp)' : '')}</option>`).join('');

        bodyEl.innerHTML = `
          <form id="family-lunar-form" class="p-3.5 rounded-xl space-y-2.5" style="background: var(--ios-fill-secondary); border: 0.5px solid var(--ios-separator);">
            <div class="text-[12.5px] font-semibold" style="color: var(--ios-label);">Thêm ngày giỗ hoặc lễ gia đình (theo Âm lịch)</div>
            <input id="fl-title" class="family-input" type="text" required maxlength="80" placeholder="Ví dụ: Giỗ Ông Nội, Cúng Tất niên gia đình..." />
            <div class="family-form-grid">
              <select id="fl-day" class="family-select" aria-label="Ngày Âm lịch">${dayOpts}</select>
              <select id="fl-month" class="family-select" aria-label="Tháng Âm lịch">${monthOpts}</select>
            </div>
            <div class="family-form-grid">
              <select id="fl-kind" class="family-select" aria-label="Phân loại">
                <option value="Giỗ gia tiên">Giỗ gia tiên</option>
                <option value="Lễ cúng">Lễ cúng</option>
                <option value="Kỷ niệm gia đình">Kỷ niệm gia đình</option>
              </select>
              <input id="fl-note" class="family-input" type="text" maxlength="100" placeholder="Ghi chú (tùy chọn)" />
            </div>
            <div class="flex items-center justify-between gap-2 pt-0.5">
              <span class="text-[11px]" style="color: var(--ios-secondary);">Chỉ lưu cục bộ trên thiết bị của bạn</span>
              <button type="submit" class="px-3.5 py-2 rounded-xl text-xs font-semibold text-white shrink-0" style="background: var(--ios-tint);">Lưu vào sổ tay</button>
            </div>
          </form>

          <div class="flex items-center justify-between gap-2">
            <div class="text-[13px] font-semibold" style="color: var(--ios-label);">Danh sách đã lưu (${resolved.length})</div>
            ${resolved.length ? `
              <button type="button" id="btn-export-all-ics" class="family-btn-sm primary">
                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                <span>Xuất tất cả (.ics)</span>
              </button>
            ` : ''}
          </div>

          ${resolved.length ? `
            <div class="space-y-2.5">
              ${resolved.map(({ ev, occ }) => {
                const days = occ ? occ.daysLeft : null;
                const badgeCls = (days !== null && days <= 14) ? 'family-badge-soon' : 'family-badge-normal';
                const badgeTxt = days === null ? '' : (days === 0 ? 'Hôm nay' : (days === 1 ? 'Ngày mai' : `Còn ${days} ngày`));
                return `
                  <article class="family-event-card">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="text-[14.5px] font-semibold leading-snug" style="color: var(--ios-label);">${escapeHtml(ev.title)}</div>
                        <div class="text-[12px] mt-0.5" style="color: var(--ios-secondary);">
                          <strong style="color: var(--ios-tint);">Ngày ${ev.lDay}/${ev.lMonth} ÂL</strong> · ${escapeHtml(ev.kind || 'Lễ gia đình')}
                        </div>
                      </div>
                      ${badgeTxt ? `<span class="${badgeCls}">${badgeTxt}</span>` : ''}
                    </div>
                    ${occ ? `
                      <div class="text-[12.5px] px-2.5 py-1.5 rounded-lg" style="background: var(--ios-fill-secondary); color: var(--ios-label);">
                        Dương lịch sắp tới: <strong>${formatSolarVi(occ.solar)}</strong>
                      </div>
                    ` : ''}
                    ${ev.note ? `<div class="text-[12px]" style="color: var(--ios-secondary);">Ghi chú: ${escapeHtml(ev.note)}</div>` : ''}
                    <div class="flex items-center justify-between gap-2 pt-1">
                      <button type="button" class="family-btn-sm primary" data-export-one-ics="${ev.id}">
                        <i data-lucide="download" class="w-3.5 h-3.5"></i>
                        <span>Thêm vào Lịch (.ics)</span>
                      </button>
                      <button type="button" class="family-btn-sm danger" data-delete-family-ev="${ev.id}">Xóa</button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-5 rounded-xl text-center space-y-1.5" style="background: var(--ios-fill-secondary); border: 0.5px solid var(--ios-separator);">
              <div class="text-[13.5px] font-semibold" style="color: var(--ios-label);">Chưa có ngày giỗ hay lễ gia đình nào</div>
              <p class="text-[12px] m-0 leading-relaxed" style="color: var(--ios-secondary);">Nhập ngày Âm lịch ở biểu mẫu trên để Nếp Việt tự quy đổi sang Dương lịch hằng năm và xuất tệp nhắc lịch .ics cho iPhone hoặc Google Calendar.</p>
            </div>
          `}
        `;
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function openFamilyLunarModal() {
        const bd = document.getElementById('family-lunar-backdrop');
        if (!bd) return;
        renderFamilyLunarModal();
        bd.classList.add('open');
      }

      function closeFamilyLunarModal() {
        const bd = document.getElementById('family-lunar-backdrop');
        if (bd) bd.classList.remove('open');
      }

      const bd = document.getElementById('family-lunar-backdrop');
      const closeBtn = document.getElementById('btn-close-family-lunar');
      if (closeBtn) closeBtn.addEventListener('click', closeFamilyLunarModal);
      if (bd) {
        bd.addEventListener('click', (e) => { if (e.target === bd) closeFamilyLunarModal(); });
        bd.addEventListener('submit', (e) => {
          if (e.target && e.target.id === 'family-lunar-form') {
            e.preventDefault();
            const titleEl = document.getElementById('fl-title');
            const dayEl = document.getElementById('fl-day');
            const monthEl = document.getElementById('fl-month');
            const kindEl = document.getElementById('fl-kind');
            const noteEl = document.getElementById('fl-note');
            const title = (titleEl && titleEl.value || '').trim();
            if (!title) return;
            const list = loadFamilyEvents();
            list.push({
              id: 'fl-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
              title,
              lDay: Number(dayEl && dayEl.value) || 1,
              lMonth: Number(monthEl && monthEl.value) || 1,
              kind: (kindEl && kindEl.value) || 'Giỗ gia tiên',
              note: (noteEl && noteEl.value || '').trim()
            });
            saveFamilyEvents(list);
            renderFamilyLunarModal();
            refreshCalendarCardSub();
            if (typeof showToast === 'function') showToast('Đã lưu vào Sổ tay Ngày Giỗ');
          }
        });
        bd.addEventListener('click', (e) => {
          const delBtn = e.target.closest('[data-delete-family-ev]');
          if (delBtn) {
            const id = delBtn.dataset.deleteFamilyEv;
            const next = loadFamilyEvents().filter(x => x.id !== id);
            saveFamilyEvents(next);
            renderFamilyLunarModal();
            refreshCalendarCardSub();
            if (typeof showToast === 'function') showToast('Đã xóa khỏi sổ tay');
            return;
          }
          const expOne = e.target.closest('[data-export-one-ics]');
          if (expOne) {
            const id = expOne.dataset.exportOneIcs;
            const item = getSortedResolvedEvents().find(x => x.ev.id === id);
            if (item && item.occ) {
              downloadIcsFile(`nepviet-${item.ev.lDay}-${item.ev.lMonth}-am-lich.ics`, buildIcsContent([item]));
            }
            return;
          }
          if (e.target.closest('#btn-export-all-ics')) {
            const all = getSortedResolvedEvents().filter(x => x.occ);
            if (all.length) {
              downloadIcsFile('nepviet-so-tay-ngay-gio.ics', buildIcsContent(all));
            }
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-family-lunar]')) {
          openFamilyLunarModal();
        }
      });
    })();


    // =========================================================================
    // Đợt F (v13.5.5): Chạm tỉnh lọc phong tục địa phương & Hành trình Di sản
    // =========================================================================
    (function initWaveF() {
      const expandedTrails = new Set(['trail-unesco']);

      function getProvinceCustomsMap() {
        return (window.NEPVIET_DATA && window.NEPVIET_DATA.PROVINCE_CUSTOMS_MAP) || {};
      }
      function getHeritageTrails() {
        return (window.NEPVIET_DATA && window.NEPVIET_DATA.HERITAGE_TRAILS) || [];
      }
      function getFolkProverbs() {
        return (window.NEPVIET_DATA && window.NEPVIET_DATA.FOLK_PROVERBS) || [];
      }

      function clearSelectedProvincePanel() {
        const panel = document.getElementById('vn-map-province-panel');
        if (panel) panel.innerHTML = '';
        const provPill = document.getElementById('vn-map-prov-pill');
        if (provPill) provPill.classList.remove('show');
        document.querySelectorAll('#vn-map-svg .vn-prov-path.active-prov').forEach(p => p.classList.remove('active-prov'));
      }

      function renderSelectedProvincePanel(provId, oldName) {
        const panel = document.getElementById('vn-map-province-panel');
        if (!panel) return;
        const mapData = window.VN_MAP_DATA;
        const provObj = mapData && Array.isArray(mapData.provincesNew)
          ? mapData.provincesNew.find(p => p.id === provId)
          : null;
        const entry = getProvinceCustomsMap()[provId];
        if (!provObj && !entry) {
          panel.innerHTML = '';
          return;
        }

        const provName = provObj ? provObj.name : provId;
        const lineageText = provObj && provObj.merged
          ? `Hợp nhất 2025: ${provObj.members.join(' + ')}`
          : 'Giữ nguyên đơn vị hành chính 2025';
        const headerTitle = oldName && oldName !== provName
          ? `${oldName} → ${provName}`
          : provName;

        const customIds = (entry && Array.isArray(entry.customIds)) ? entry.customIds : [];
        const matchedCustoms = customIds
          .map(cid => CUSTOMS.find(c => c.id === cid))
          .filter(Boolean);

        // Pick one authentic local folk proverb from FOLK_PROVERBS matching the province's customs
        const proverbs = getFolkProverbs();
        let featuredProverb = null;
        for (const c of matchedCustoms) {
          const hit = proverbs.find(pv => pv.customId === c.id);
          if (hit) { featuredProverb = hit; break; }
        }

        panel.innerHTML = `
          <div class="prov-panel-card">
            <div class="prov-panel-head">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="text-[11px] font-semibold uppercase tracking-wide" style="color: var(--ios-jade);">Địa phương đang chọn</span>
                    <span class="text-[10.5px] font-medium px-2 py-0.5 rounded-full" style="background: var(--ios-jade-soft); color: var(--ios-jade);">${matchedCustoms.length} phong tục</span>
                  </div>
                  <div class="editorial-serif text-[17px] font-semibold leading-snug mt-0.5" style="color: var(--ios-label);">${escapeHtml(headerTitle)}</div>
                  <div class="text-[11.5px] mt-0.5" style="color: var(--ios-secondary);">${escapeHtml(lineageText)}</div>
                </div>
                <button type="button" id="btn-close-prov-panel" class="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-secondary);" aria-label="Đóng thẻ tỉnh">
                  <i data-lucide="x" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              ${entry && entry.note ? `<p class="text-[12px] leading-relaxed mt-2 mb-0" style="color: var(--ios-label-2);">${escapeHtml(entry.note)}</p>` : ''}
            </div>

            ${matchedCustoms.length ? `
              <div>
                ${matchedCustoms.map(item => {
                  const cat = getCategoryMeta(item.category);
                  const selected = item.id === state.selectedCustomId;
                  const isRead = state.readIds.includes(item.id);
                  return `
                    <div class="ios-row ios-row-clickable ${selected ? 'ios-row-selected' : ''}" data-open-custom="${item.id}">
                      <span class="sidebar-thumb-wrap">
                        <span class="ios-squircle" style="background: ${cat.bg}; color: ${cat.color};">
                          <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                        </span>
                        ${isRead ? '<span class="sidebar-read-dot" title="Đã đọc"></span>' : ''}
                      </span>
                      <div class="min-w-0 flex-1">
                        <div class="text-[14px] font-semibold truncate">${escapeHtml(item.title)}</div>
                        <div class="text-[11.5px] truncate mt-0.5" style="color: var(--ios-secondary);">${escapeHtml(item.subtitle)}</div>
                      </div>
                      <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}

            ${featuredProverb ? `
              <div class="prov-panel-proverb">
                <div class="flex items-center justify-between gap-2 mb-1" style="font-family: var(--font-sans);">
                  <span class="text-[10.5px] font-semibold uppercase tracking-wide" style="color: var(--ios-tint);">Ca dao – Tục ngữ gắn với vùng đất</span>
                  <button type="button" class="proverb-copy-btn" data-open-proverb-card="${featuredProverb.id}" title="Tạo thẻ ảnh PNG">
                    <i data-lucide="image-down" class="w-3 h-3"></i>
                    <span>Thẻ ảnh</span>
                  </button>
                </div>
                <div>“${escapeHtml(featuredProverb.verse || featuredProverb.text || '')}”</div>
                ${featuredProverb.meaning ? `<div class="text-[11.5px] mt-1" style="font-family: var(--font-sans); color: var(--ios-secondary);">${escapeHtml(featuredProverb.meaning)}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `;

        const btnClose = document.getElementById('btn-close-prov-panel');
        if (btnClose) btnClose.addEventListener('click', clearSelectedProvincePanel);
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      window.__renderSelectedProvincePanel = renderSelectedProvincePanel;
      window.__clearSelectedProvincePanel = clearSelectedProvincePanel;

      function renderTrailsModal() {
        const body = document.getElementById('trails-body');
        if (!body) return;
        const trails = getHeritageTrails();
        const readSet = new Set(state.readIds || []);
        const totalCustoms = CUSTOMS.length;
        const totalRead = readSet.size;
        const overallPct = totalCustoms ? Math.round((totalRead / totalCustoms) * 100) : 0;
        const completedTrails = trails.filter(t => t.customIds.every(cid => readSet.has(cid))).length;

        body.innerHTML = `
          <div class="p-3.5 rounded-xl flex items-center justify-between gap-3" style="background: var(--ios-fill-secondary); border: 0.5px solid var(--ios-separator);">
            <div class="min-w-0 flex-1">
              <div class="text-[13px] font-semibold" style="color: var(--ios-label);">Tiến độ khám phá toàn kho: ${totalRead}/${totalCustoms} phong tục (${overallPct}%)</div>
              <div class="text-[11.5px] mt-0.5" style="color: var(--ios-secondary);">Đã hoàn thành ${completedTrails}/${trails.length} hành trình di sản. Chạm “Tiếp tục đọc” để mở ngay bài kế tiếp chưa đọc.</div>
              <div class="trail-progress-track mt-2">
                <div class="trail-progress-fill" style="width: ${overallPct}%;"></div>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            ${trails.map(trail => {
              const items = trail.customIds.map(cid => CUSTOMS.find(c => c.id === cid)).filter(Boolean);
              const doneCount = items.filter(c => readSet.has(c.id)).length;
              const totalCount = items.length;
              const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
              const nextUnread = items.find(c => !readSet.has(c.id)) || items[0];
              const isComplete = totalCount > 0 && doneCount === totalCount;
              const isExpanded = expandedTrails.has(trail.id);
              const ctaLabel = isComplete ? 'Đọc lại từ đầu' : (doneCount > 0 ? 'Tiếp tục đọc' : 'Bắt đầu hành trình');

              return `
                <article class="trail-card">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5 mb-1">
                        <span class="text-[10.5px] font-semibold px-2 py-0.5 rounded-full" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${escapeHtml(trail.tag)}</span>
                        <span class="text-[11px] font-semibold" style="color: ${isComplete ? 'var(--ios-jade)' : 'var(--ios-secondary)'};">${isComplete ? 'Đã hoàn thành' : `${doneCount}/${totalCount} bài`}</span>
                      </div>
                      <h3 class="editorial-serif text-[17px] font-semibold leading-snug m-0" style="color: var(--ios-label);">${escapeHtml(trail.title)}</h3>
                      <p class="text-[12px] leading-relaxed mt-1 mb-0" style="color: var(--ios-secondary);">${escapeHtml(trail.subtitle)}</p>
                    </div>
                  </div>

                  <div class="trail-progress-track">
                    <div class="trail-progress-fill" style="width: ${pct}%;"></div>
                  </div>

                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" class="trail-btn-primary" data-trail-open-custom="${nextUnread ? nextUnread.id : ''}">
                      <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                      <span>${ctaLabel}</span>
                    </button>
                    <button type="button" class="trail-btn-secondary" data-trail-toggle="${trail.id}">
                      <span>${isExpanded ? 'Thu gọn lộ trình' : `Xem lộ trình (${totalCount} bài)`}</span>
                      <i data-lucide="${isExpanded ? 'chevron-down' : 'chevron-right'}" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>

                  ${isExpanded ? `
                    <div class="trail-step-list">
                      ${items.map((item, idx) => {
                        const isRead = readSet.has(item.id);
                        return `
                          <button type="button" class="trail-step-row" data-trail-open-custom="${item.id}">
                            <span class="trail-step-num ${isRead ? 'done' : ''}">
                              ${isRead ? '<i data-lucide="check" class="w-3 h-3"></i>' : (idx + 1)}
                            </span>
                            <div class="min-w-0 flex-1">
                              <div class="text-[13.5px] font-semibold truncate">${escapeHtml(item.title)}</div>
                              <div class="text-[11.5px] truncate" style="color: var(--ios-secondary);">${escapeHtml(item.subtitle)}</div>
                            </div>
                            <i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0" style="color: var(--ios-tertiary);"></i>
                          </button>
                        `;
                      }).join('')}
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('')}
          </div>
        `;
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function openTrailsModal() {
        const bd = document.getElementById('trails-backdrop');
        if (!bd) return;
        renderTrailsModal();
        bd.classList.add('open');
      }

      function closeTrailsModal() {
        const bd = document.getElementById('trails-backdrop');
        if (bd) bd.classList.remove('open');
      }

      const bd = document.getElementById('trails-backdrop');
      const closeBtn = document.getElementById('btn-close-trails');
      if (closeBtn) closeBtn.addEventListener('click', closeTrailsModal);
      if (bd) {
        bd.addEventListener('click', (e) => {
          if (e.target === bd) { closeTrailsModal(); return; }
          const togBtn = e.target.closest('[data-trail-toggle]');
          if (togBtn) {
            const tid = togBtn.dataset.trailToggle;
            if (expandedTrails.has(tid)) expandedTrails.delete(tid);
            else expandedTrails.add(tid);
            renderTrailsModal();
            return;
          }
          const openBtn = e.target.closest('[data-trail-open-custom]');
          if (openBtn && openBtn.dataset.trailOpenCustom) {
            const cid = openBtn.dataset.trailOpenCustom;
            closeTrailsModal();
            openCustom(cid);
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-trails]')) {
          openTrailsModal();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const tbd = document.getElementById('trails-backdrop');
          if (tbd && tbd.classList.contains('open')) closeTrailsModal();
        }
      });
    })();


    // =========================================================================
    // Đợt G (v13.5.5): Đối chiếu Nếp sống 3 Miền & Xưởng Thẻ Ảnh Ca dao PNG
    // =========================================================================
    (function initWaveG() {
      let activeCompareId = 'cmp-tet';
      let activeProverbId = null;
      let activeCardTheme = 'bach-do';

      const CARD_THEMES = {
        'bach-do': {
          name: 'Giấy Bạch Dó',
          swatch: '#FAF6EE',
          bg1: '#FCF9F2',
          bg2: '#F2E9D8',
          border: '#C6B497',
          innerBorder: 'rgba(159, 45, 32, 0.25)',
          accent: '#9F2D20',
          jade: '#1B5E58',
          text: '#1C1917',
          sub: '#57534E',
          sealBg: '#9F2D20',
          sealText: '#FAF6EE'
        },
        'son-mai': {
          name: 'Sơn Mài Đêm',
          swatch: '#161311',
          bg1: '#1A1614',
          bg2: '#0F0D0C',
          border: '#6E5A3E',
          innerBorder: 'rgba(212, 175, 55, 0.30)',
          accent: '#E0B86A',
          jade: '#5CD6C9',
          text: '#F5EFE6',
          sub: '#B8ADA0',
          sealBg: '#9F2D20',
          sealText: '#FAF6EE'
        },
        'ngoc-luc': {
          name: 'Ngọc Lục Bảo',
          swatch: '#12312E',
          bg1: '#173E3A',
          bg2: '#0D2523',
          border: '#5E9B92',
          innerBorder: 'rgba(224, 184, 106, 0.32)',
          accent: '#E8C57B',
          jade: '#9CE3D8',
          text: '#F6F3EC',
          sub: '#C7DBD7',
          sealBg: '#B8392A',
          sealText: '#FAF6EE'
        }
      };

      function getRegionalComparisons() {
        return (window.NEPVIET_DATA && window.NEPVIET_DATA.REGIONAL_COMPARISONS) || [];
      }
      function getFolkProverbsList() {
        return (window.NEPVIET_DATA && window.NEPVIET_DATA.FOLK_PROVERBS) || [];
      }

      // ---- 1. Bảng Đối chiếu 3 Miền 2.0 (v13.5.5) ----
      let activeComparePair = 'all';
      const CMP_PAIR_OPTS = [
        { id: 'all', label: 'Cả 3 miền', keys: ['bac', 'trung', 'nam'] },
        { id: 'bac-trung', label: 'Bắc vs Trung', keys: ['bac', 'trung'] },
        { id: 'bac-nam', label: 'Bắc vs Nam', keys: ['bac', 'nam'] },
        { id: 'trung-nam', label: 'Trung vs Nam', keys: ['trung', 'nam'] }
      ];

      function renderCompareModal() {
        const body = document.getElementById('compare-body');
        if (!body) return;
        const list = getRegionalComparisons();
        if (!list.length) return;
        const current = list.find(x => x.id === activeCompareId) || list[0];
        activeCompareId = current.id;
        const linkedCustom = CUSTOMS.find(c => c.id === current.customId);
        const pairObj = CMP_PAIR_OPTS.find(p => p.id === activeComparePair) || CMP_PAIR_OPTS[0];

        const regColors = {
          bac: { bg: 'var(--ios-tint-soft)', color: 'var(--ios-tint)' },
          trung: { bg: 'rgba(180, 83, 9, 0.12)', color: '#B45309' },
          nam: { bg: 'var(--ios-jade-soft)', color: 'var(--ios-jade)' }
        };

        body.innerHTML = `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            ${list.map(item => {
              const active = item.id === current.id;
              return `<button type="button" data-select-compare="${item.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${escapeHtml(item.title.split('&')[0].trim())}</button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              ${CMP_PAIR_OPTS.map(po => `
                <button type="button" data-cmp-pair="${po.id}" class="cmp-pair-btn ${activeComparePair === po.id ? 'active' : ''}">${po.label}</button>
              `).join('')}
            </div>
            <button type="button" id="btn-copy-compare-summary" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">
              <i data-lucide="copy" class="w-3 h-3"></i>
              <span>Sao chép tóm tắt</span>
            </button>
          </div>

          <div class="space-y-1">
            <h3 class="editorial-serif text-[20px] font-semibold leading-snug m-0" style="color: var(--ios-label);">${escapeHtml(current.title)}</h3>
            <p class="text-[12.5px] m-0 leading-relaxed" style="color: var(--ios-secondary);">${escapeHtml(current.subtitle)}</p>
          </div>

          <div class="cmp-core-box">
            <div class="text-[11px] font-bold uppercase tracking-wide mb-0.5" style="color: var(--ios-jade);">Điểm chung cốt lõi ba miền</div>
            <div>${escapeHtml(current.commonCore)}</div>
          </div>

          <div class="${pairObj.keys.length === 2 ? 'cmp-grid-2' : 'cmp-grid-3'}">
            ${pairObj.keys.map(rk => {
              const r = current.regions[rk];
              const rc = regColors[rk];
              return `
                <article class="cmp-col-card">
                  <span class="cmp-col-badge" style="background: ${rc.bg}; color: ${rc.color};">${escapeHtml(r.label)}</span>
                  <div class="cmp-col-accent">${escapeHtml(r.accent)}</div>
                  <ul class="cmp-col-list">
                    ${r.points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
                  </ul>
                </article>
              `;
            }).join('')}
          </div>

          ${linkedCustom ? `
            <div class="flex flex-wrap items-center justify-between gap-2 pt-2" style="border-top: 0.5px solid var(--ios-separator);">
              <div class="text-[12px]" style="color: var(--ios-secondary);">
                Bài chuyên khảo liên quan: <strong style="color: var(--ios-label);">${escapeHtml(linkedCustom.title)}</strong>
              </div>
              <button type="button" class="trail-btn-primary" data-compare-open-custom="${linkedCustom.id}">
                <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                <span>Đọc bài chi tiết</span>
              </button>
            </div>
          ` : ''}
        `;
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function openCompareModal(id) {
        const bd = document.getElementById('compare-backdrop');
        if (!bd) return;
        if (id) activeCompareId = id;
        renderCompareModal();
        bd.classList.add('open');
      }
      function closeCompareModal() {
        const bd = document.getElementById('compare-backdrop');
        if (bd) bd.classList.remove('open');
      }

      const cmpBd = document.getElementById('compare-backdrop');
      const cmpClose = document.getElementById('btn-close-compare');
      if (cmpClose) cmpClose.addEventListener('click', closeCompareModal);
      if (cmpBd) {
        cmpBd.addEventListener('click', (e) => {
          if (e.target === cmpBd) { closeCompareModal(); return; }
          const sel = e.target.closest('[data-select-compare]');
          if (sel) {
            activeCompareId = sel.dataset.selectCompare;
            renderCompareModal();
            return;
          }
          const pairBtn = e.target.closest('[data-cmp-pair]');
          if (pairBtn) {
            activeComparePair = pairBtn.dataset.cmpPair;
            renderCompareModal();
            return;
          }
          if (e.target.closest('#btn-copy-compare-summary')) {
            const list = getRegionalComparisons();
            const cur = list.find(x => x.id === activeCompareId) || list[0];
            if (cur) {
              const summaryText = [
                `[Nếp Việt] Đối chiếu 3 Miền: ${cur.title}`,
                `Điểm chung: ${cur.commonCore}`,
                `• Bắc Bộ (${cur.regions.bac.accent}): ${cur.regions.bac.points.join(' ')}`,
                `• Trung Bộ (${cur.regions.trung.accent}): ${cur.regions.trung.points.join(' ')}`,
                `• Nam Bộ (${cur.regions.nam.accent}): ${cur.regions.nam.points.join(' ')}`
              ].join('\n');
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(summaryText).then(() => showToast('Đã sao chép bảng đối chiếu 3 miền')).catch(() => showToast('Đã sẵn sàng sao chép'));
              } else {
                showToast('Đã sẵn sàng sao chép bảng đối chiếu');
              }
            }
            return;
          }
          const openBtn = e.target.closest('[data-compare-open-custom]');
          if (openBtn && openBtn.dataset.compareOpenCustom) {
            const cid = openBtn.dataset.compareOpenCustom;
            closeCompareModal();
            openCustom(cid);
          }
        });
      }

      // ---- 2. Xưởng Thẻ Ảnh Ca dao – Tục ngữ PNG Ngoại tuyến ----
      function wrapCanvasText(ctx, text, maxWidth) {
        const words = String(text || '').split(/\s+/);
        const lines = [];
        let line = '';
        for (const w of words) {
          const test = line ? (line + ' ' + w) : w;
          if (ctx.measureText(test).width > maxWidth && line) {
            lines.push(line);
            line = w;
          } else {
            line = test;
          }
        }
        if (line) lines.push(line);
        return lines;
      }

      function drawProverbPosterCanvas(canvas, proverb, customObj, themeKey) {
        const t = CARD_THEMES[themeKey] || CARD_THEMES['bach-do'];
        const W = 1080, H = 1350;
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        // Background gradient
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, t.bg1);
        grad.addColorStop(1, t.bg2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Double archival border frame
        ctx.strokeStyle = t.border;
        ctx.lineWidth = 3;
        ctx.strokeRect(48, 48, W - 96, H - 96);

        ctx.strokeStyle = t.innerBorder;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(68, 68, W - 136, H - 136);

        // Corner ornamental L-brackets
        const corners = [
          [68, 68, 1, 1], [W - 68, 68, -1, 1],
          [68, H - 68, 1, -1], [W - 68, H - 68, -1, -1]
        ];
        ctx.strokeStyle = t.accent;
        ctx.lineWidth = 4;
        for (const [cx, cy, dx, dy] of corners) {
          ctx.beginPath();
          ctx.moveTo(cx, cy + dy * 36);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx + dx * 36, cy);
          ctx.stroke();
        }

        // Top eyebrow label
        ctx.fillStyle = t.jade;
        ctx.font = '600 26px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'center';
        const topLabel = `${(proverb.type || 'CA DAO').toUpperCase()}  ·  ${(proverb.region || 'VIỆT NAM').toUpperCase()}`;
        ctx.fillText(topLabel, W / 2, 162);

        // Thin horizontal divider
        ctx.strokeStyle = t.innerBorder;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 90, 194);
        ctx.lineTo(W / 2 + 90, 194);
        ctx.stroke();

        // Decorative opening quotation mark
        ctx.fillStyle = t.accent;
        ctx.globalAlpha = 0.28;
        ctx.font = '700 160px "Newsreader", Georgia, serif';
        ctx.fillText('“', W / 2, 340);
        ctx.globalAlpha = 1;

        // Main proverb verse (Newsreader serif, auto-sized to fit elegantly)
        const verseRaw = proverb.verse || proverb.text || '';
        const verseParts = verseRaw.split(/\s*\/\s*/).map(s => s.trim()).filter(Boolean);
        const fontSize = verseRaw.length > 95 ? 46 : (verseRaw.length > 60 ? 52 : 58);
        const lineH = Math.round(fontSize * 1.42);
        ctx.fillStyle = t.text;
        ctx.font = `italic 600 ${fontSize}px "Newsreader", Georgia, "Times New Roman", serif`;

        const allVerseLines = [];
        for (const part of verseParts) {
          const wrapped = wrapCanvasText(ctx, part, W - 210);
          wrapped.forEach(l => allVerseLines.push(l));
        }

        const totalVerseH = allVerseLines.length * lineH;
        let curY = Math.max(380, Math.round(570 - totalVerseH / 2));
        for (const line of allVerseLines) {
          ctx.fillText(line, W / 2, curY);
          curY += lineH;
        }

        // Subtle mid divider
        curY += 28;
        ctx.fillStyle = t.accent;
        ctx.beginPath();
        ctx.arc(W / 2, curY, 5, 0, Math.PI * 2);
        ctx.fill();
        curY += 56;

        // Meaning paragraph
        if (proverb.meaning) {
          ctx.fillStyle = t.sub;
          ctx.font = '400 28px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
          const meanLines = wrapCanvasText(ctx, proverb.meaning, W - 230).slice(0, 5);
          for (const ml of meanLines) {
            ctx.fillText(ml, W / 2, curY);
            curY += 42;
          }
        }

        // Bottom seal + custom reference
        const sealY = H - 235;
        ctx.fillStyle = t.sealBg;
        (function drawRoundedRect(c, x, y, w, h, r) {
          c.beginPath();
          c.moveTo(x + r, y);
          c.lineTo(x + w - r, y);
          c.quadraticCurveTo(x + w, y, x + w, y + r);
          c.lineTo(x + w, y + h - r);
          c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
          c.lineTo(x + r, y + h);
          c.quadraticCurveTo(x, y + h, x, y + h - r);
          c.lineTo(x, y + r);
          c.quadraticCurveTo(x, y, x + r, y);
          c.closePath();
        })(ctx, W / 2 - 74, sealY, 148, 52, 10);
        ctx.fill();
        ctx.fillStyle = t.sealText;
        ctx.font = '700 24px "Newsreader", Georgia, serif';
        ctx.fillText('NẾP VIỆT', W / 2, sealY + 34);

        if (customObj && customObj.title) {
          ctx.fillStyle = t.text;
          ctx.font = '600 25px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
          ctx.fillText(customObj.title, W / 2, H - 142);
        }
        ctx.fillStyle = t.sub;
        ctx.font = '400 21px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('Bách khoa Phong tục & Di sản Việt Nam · Ngoại tuyến', W / 2, H - 104);
      }

      function renderProverbCardModal() {
        const body = document.getElementById('proverb-card-body');
        if (!body) return;
        const proverbs = getFolkProverbsList();
        if (!proverbs.length) return;
        const proverb = proverbs.find(p => p.id === activeProverbId) || proverbs[0];
        activeProverbId = proverb.id;
        const customObj = CUSTOMS.find(c => c.id === proverb.customId) || null;

        body.innerHTML = `
          <div class="pcard-canvas-wrap">
            <canvas id="proverb-poster-canvas" aria-label="Xem trước thẻ ảnh ca dao tục ngữ"></canvas>
          </div>

          <div class="pcard-theme-row" role="group" aria-label="Chọn tông màu giấy">
            ${Object.entries(CARD_THEMES).map(([k, cfg]) => `
              <button type="button" class="pcard-theme-btn ${activeCardTheme === k ? 'active' : ''}" data-pcard-theme="${k}">
                <span class="pcard-swatch" style="background: ${cfg.swatch};"></span>
                <span>${escapeHtml(cfg.name)}</span>
              </button>
            `).join('')}
          </div>

          <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button type="button" id="btn-download-pcard" class="trail-btn-primary">
              <i data-lucide="download" class="w-3.5 h-3.5"></i>
              <span>Tải ảnh PNG (1080×1350)</span>
            </button>
            <button type="button" id="btn-random-pcard" class="trail-btn-secondary">
              <i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i>
              <span>Đổi câu ngẫu nhiên</span>
            </button>
          </div>
        `;

        const canvas = document.getElementById('proverb-poster-canvas');
        if (canvas) drawProverbPosterCanvas(canvas, proverb, customObj, activeCardTheme);
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function openProverbCardModal(proverbId) {
        const bd = document.getElementById('proverb-card-backdrop');
        if (!bd) return;
        if (proverbId) activeProverbId = proverbId;
        renderProverbCardModal();
        bd.classList.add('open');
      }
      function closeProverbCardModal() {
        const bd = document.getElementById('proverb-card-backdrop');
        if (bd) bd.classList.remove('open');
      }

      const pcardBd = document.getElementById('proverb-card-backdrop');
      const pcardClose = document.getElementById('btn-close-pcard');
      if (pcardClose) pcardClose.addEventListener('click', closeProverbCardModal);
      if (pcardBd) {
        pcardBd.addEventListener('click', (e) => {
          if (e.target === pcardBd) { closeProverbCardModal(); return; }
          const tBtn = e.target.closest('[data-pcard-theme]');
          if (tBtn) {
            activeCardTheme = tBtn.dataset.pcardTheme;
            renderProverbCardModal();
            return;
          }
          if (e.target.closest('#btn-random-pcard')) {
            const list = getFolkProverbsList();
            if (list.length > 1) {
              let next = list[Math.floor(Math.random() * list.length)];
              if (next.id === activeProverbId) next = list[(list.indexOf(next) + 1) % list.length];
              activeProverbId = next.id;
              renderProverbCardModal();
            }
            return;
          }
          if (e.target.closest('#btn-download-pcard')) {
            const canvas = document.getElementById('proverb-poster-canvas');
            if (!canvas) return;
            const a = document.createElement('a');
            a.download = `nepviet-ca-dao-${activeProverbId || 'the-anh'}.png`;
            a.href = canvas.toDataURL('image/png');
            document.body.appendChild(a);
            a.click();
            a.remove();
            if (typeof showToast === 'function') showToast('Đã tải thẻ ảnh PNG');
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-compare]')) {
          openCompareModal();
          return;
        }
        const pBtn = e.target.closest('[data-open-proverb-card]');
        if (pBtn) {
          openProverbCardModal(pBtn.dataset.openProverbCard);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (cmpBd && cmpBd.classList.contains('open')) closeCompareModal();
          if (pcardBd && pcardBd.classList.contains('open')) closeProverbCardModal();
        }
      });
    })();


    // =========================================================================
    // Đợt H (v13.5.5): Xưng hô 3 Miền, Văn khấn Tự cuộn & Ghi chú cá nhân
    // =========================================================================
    (function initWaveH() {
      const NOTES_KEY = 'nepviet_custom_notes_v1';

      function loadAllNotes() {
        try {
          const raw = localStorage.getItem(NOTES_KEY);
          const obj = raw ? JSON.parse(raw) : {};
          return (obj && typeof obj === 'object') ? obj : {};
        } catch (_) { return {}; }
      }
      function saveAllNotes(obj) {
        try { localStorage.setItem(NOTES_KEY, JSON.stringify(obj)); } catch (_) {}
      }
      window.__getCustomPersonalNote = function(customId) {
        if (!customId) return '';
        const all = loadAllNotes();
        return typeof all[customId] === 'string' ? all[customId] : '';
      };

      // Delegated personal note autosave & clear
      let noteSaveTimer = null;
      document.addEventListener('input', (e) => {
        const ta = e.target.closest('#personal-note-input');
        if (!ta) return;
        const cid = ta.dataset.noteCustomId;
        if (!cid) return;
        const statusEl = document.getElementById('personal-note-status');
        const subEl = document.getElementById('personal-note-sub');
        const clrBtn = document.getElementById('btn-clear-personal-note');
        if (statusEl) statusEl.textContent = 'Đang lưu...';
        clearTimeout(noteSaveTimer);
        noteSaveTimer = setTimeout(() => {
          const val = ta.value.trim();
          const all = loadAllNotes();
          if (val) all[cid] = ta.value;
          else delete all[cid];
          saveAllNotes(all);
          if (statusEl) statusEl.textContent = val ? 'Đã lưu riêng trên thiết bị' : 'Đã xóa nội dung trống';
          if (subEl) subEl.textContent = val ? 'Đã có ghi chú riêng · Lưu trên máy & sao lưu JSON' : 'Ghi lại món cúng, tên cụ tổ hoặc lưu ý riêng của nhà mình…';
          if (clrBtn) clrBtn.style.display = val ? '' : 'none';
        }, 300);
      });

      document.addEventListener('click', (e) => {
        const clr = e.target.closest('#btn-clear-personal-note');
        if (clr) {
          const cid = clr.dataset.clearNoteId;
          const all = loadAllNotes();
          delete all[cid];
          saveAllNotes(all);
          const ta = document.getElementById('personal-note-input');
          if (ta) ta.value = '';
          const statusEl = document.getElementById('personal-note-status');
          if (statusEl) statusEl.textContent = 'Đã xóa ghi chú';
          const subEl = document.getElementById('personal-note-sub');
          if (subEl) subEl.textContent = 'Ghi lại món cúng, tên cụ tổ hoặc lưu ý riêng của nhà mình…';
          clr.style.display = 'none';
          if (typeof showToast === 'function') showToast('Đã xóa ghi chú bài này');
        }
      });

      // ---- 1. Sơ đồ Xưng hô Họ hàng 3 Miền ----
      let kinGroup = 'all';
      let kinQuery = '';
      const KIN_GROUPS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'noi', label: 'Bên Nội' },
        { id: 'ngoai', label: 'Bên Ngoại' },
        { id: 'hon-nhan', label: 'Vợ / Chồng' },
        { id: 'bac-tren', label: 'Bậc trên & Họ' },
        { id: 'giao-tiep', label: 'Giao tiếp' }
      ];
      const KIN_QUICK_CHIPS = [
        { label: 'Chị gái bố', q: 'chị gái bố' },
        { label: 'Chồng dì', q: 'chồng dì' },
        { label: 'Em trai mẹ', q: 'em trai mẹ' },
        { label: 'Con chú con bác', q: 'con chú con bác' },
        { label: 'Bố mẹ vợ/chồng', q: 'vợ chồng' },
        { label: 'Người lớn tuổi', q: 'người lớn tuổi' }
      ];
      let kinPrefRegion = (function () {
        try { return localStorage.getItem('nepviet_kinship_region_v1') || 'all'; } catch (_) { return 'all'; }
      })();

      function normVi(s) {
        return String(s || '').toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/đ/g, 'd');
      }

      function renderKinshipList() {
        const listEl = document.getElementById('kinship-list-wrap');
        const countEl = document.getElementById('kinship-result-count');
        if (!listEl) return;
        const all = (window.NEPVIET_DATA && window.NEPVIET_DATA.KINSHIP_GUIDE) || [];
        const q = normVi(kinQuery.trim());
        const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
        const filtered = all.filter(item => {
          if (kinGroup !== 'all' && item.group !== kinGroup) return false;
          if (!tokens.length) return true;
          const hay = normVi(`${item.relation} ${item.bac} ${item.trung} ${item.nam} ${item.selfCall} ${item.note}`);
          return tokens.every(t => hay.includes(t));
        });
        if (countEl) countEl.textContent = `${filtered.length}/${all.length} quan hệ`;

        if (!filtered.length) {
          listEl.innerHTML = `<div class="p-6 rounded-xl text-center text-[13px]" style="background: var(--ios-fill-secondary); color: var(--ios-secondary);">Không tìm thấy mối quan hệ phù hợp. Thử gõ “chị bố”, “con chú con bác”, “chồng dì” hoặc “ông cố”.</div>`;
          return;
        }

        listEl.innerHTML = filtered.map(item => `
          <article class="kin-card">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="editorial-serif text-[16.5px] font-semibold leading-snug m-0" style="color: var(--ios-label);">${escapeHtml(item.relation)}</h3>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" style="background: var(--ios-fill); color: var(--ios-secondary);">Tự xưng: ${escapeHtml(item.selfCall)}</span>
            </div>
            <div class="kin-reg-grid">
              <div class="kin-reg-pill ${kinPrefRegion === 'bac' ? 'kin-reg-highlight' : ''}">
                <div class="kin-reg-label" style="color: var(--ios-tint);">Bắc Bộ</div>
                <div class="kin-reg-val">${escapeHtml(item.bac)}</div>
              </div>
              <div class="kin-reg-pill ${kinPrefRegion === 'trung' ? 'kin-reg-highlight' : ''}">
                <div class="kin-reg-label" style="color: #B45309;">Trung Bộ</div>
                <div class="kin-reg-val">${escapeHtml(item.trung)}</div>
              </div>
              <div class="kin-reg-pill ${kinPrefRegion === 'nam' ? 'kin-reg-highlight' : ''}">
                <div class="kin-reg-label" style="color: var(--ios-jade);">Nam Bộ</div>
                <div class="kin-reg-val">${escapeHtml(item.nam)}</div>
              </div>
            </div>
            <p class="text-[12px] leading-relaxed m-0" style="color: var(--ios-secondary);">${escapeHtml(item.note)}</p>
          </article>
        `).join('');
      }

      function renderKinshipModal() {
        const body = document.getElementById('kinship-body');
        if (!body) return;
        const regOpts = [
          { id: 'all', label: 'Cả 3 miền' },
          { id: 'bac', label: 'Ưu tiên Bắc' },
          { id: 'trung', label: 'Ưu tiên Trung' },
          { id: 'nam', label: 'Ưu tiên Nam' }
        ];
        body.innerHTML = `
          <div class="kin-search-wrap">
            <i data-lucide="search" class="w-4 h-4" style="position:absolute; left:11px; color:var(--ios-secondary); pointer-events:none;"></i>
            <input id="kinship-search-input" type="search" class="kin-search-input" value="${escapeHtml(kinQuery)}" placeholder="Tìm nhanh trong 42 quan hệ: chị gái bố, con chú bác, người lớn tuổi..." autocomplete="off" />
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" aria-label="Tình huống tra nhanh">
            ${KIN_QUICK_CHIPS.map(ch => `<button type="button" class="kin-quick-chip" data-kin-quick="${escapeHtml(ch.q)}">${escapeHtml(ch.label)}</button>`).join('')}
          </div>
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              ${KIN_GROUPS.map(g => {
                const active = kinGroup === g.id;
                return `<button type="button" data-kin-group="${g.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition" style="background: ${active ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${g.label}</button>`;
              }).join('')}
            </div>
            <span id="kinship-result-count" class="text-[11.5px] font-medium" style="color: var(--ios-secondary);"></span>
          </div>
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            ${regOpts.map(ro => `
              <button type="button" data-kin-region="${ro.id}" class="cmp-pair-btn ${kinPrefRegion === ro.id ? 'active' : ''}">${ro.label}</button>
            `).join('')}
          </div>
          <details class="rounded-xl p-3 text-[12px] leading-relaxed" style="background: var(--ios-fill-secondary); border: 0.5px solid var(--ios-separator);">
            <summary class="font-semibold cursor-pointer select-none" style="color: var(--ios-tint);">Quy tắc nhanh: Thứ Hai ở miền Nam &amp; “Vai trên hơn tuổi” ở miền Bắc</summary>
            <div class="mt-2 space-y-1.5" style="color: var(--ios-secondary);">
              <div><strong style="color: var(--ios-label);">Vì sao miền Nam gọi con đầu là “Hai”?</strong> Theo tục xưa người đi khai hoang phương Nam kiêng gọi “Cả/Một” (hoặc để dành ngôi Cả cho bậc khai phá đầu tiên), nên con đầu lòng gọi là <strong>Anh Hai / Chị Hai</strong>, kế tiếp là Ba, Tư, Năm…</div>
              <div><strong style="color: var(--ios-label);">Con chú – con bác:</strong> Miền Bắc tính theo vai cha mẹ (con nhà bác luôn là anh/chị dù nhỏ tuổi hơn); miền Nam linh hoạt gọi theo tuổi tác thực tế.</div>
            </div>
          </details>
          <div id="kinship-list-wrap" class="space-y-3"></div>
        `;
        renderKinshipList();
        const inp = document.getElementById('kinship-search-input');
        if (inp) {
          inp.addEventListener('input', () => {
            kinQuery = inp.value;
            renderKinshipList();
          });
        }
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function openKinshipModal() {
        const bd = document.getElementById('kinship-backdrop');
        if (!bd) return;
        renderKinshipModal();
        bd.classList.add('open');
      }
      function closeKinshipModal() {
        const bd = document.getElementById('kinship-backdrop');
        if (bd) bd.classList.remove('open');
      }

      const kinBd = document.getElementById('kinship-backdrop');
      const kinClose = document.getElementById('btn-close-kinship');
      if (kinClose) kinClose.addEventListener('click', closeKinshipModal);
      if (kinBd) {
        kinBd.addEventListener('click', (e) => {
          if (e.target === kinBd) { closeKinshipModal(); return; }
          const gBtn = e.target.closest('[data-kin-group]');
          if (gBtn) {
            kinGroup = gBtn.dataset.kinGroup;
            renderKinshipModal();
            return;
          }
          const qBtn = e.target.closest('[data-kin-quick]');
          if (qBtn) {
            kinGroup = 'all';
            kinQuery = qBtn.dataset.kinQuick || '';
            renderKinshipModal();
            return;
          }
          const regBtn = e.target.closest('[data-kin-region]');
          if (regBtn) {
            kinPrefRegion = regBtn.dataset.kinRegion || 'all';
            try { localStorage.setItem('nepviet_kinship_region_v1', kinPrefRegion); } catch (_) {}
            renderKinshipModal();
            return;
          }
        });
      }

      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-kinship]')) {
          openKinshipModal();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && kinBd && kinBd.classList.contains('open')) {
          closeKinshipModal();
        }
      });

      // ---- 2. Chế độ Đọc Văn khấn Rảnh tay (Teleprompter Auto-Scroll) ----
      let prScrolling = false;
      let prRafId = null;
      let prLastTs = 0;
      let prFrac = 0;

      function updateAutoScrollBtn() {
        const btn = document.getElementById('pr-autoscroll-btn');
        if (!btn) return;
        btn.classList.toggle('active', prScrolling);
        btn.setAttribute('aria-pressed', prScrolling ? 'true' : 'false');
        btn.innerHTML = prScrolling
          ? '<i data-lucide="pause" class="w-3.5 h-3.5"></i><span>Dừng cuộn</span>'
          : '<i data-lucide="play" class="w-3.5 h-3.5"></i><span>Tự cuộn</span>';
        if (typeof safeCreateIcons === 'function') safeCreateIcons();
      }

      function stopPrayerAutoScroll() {
        prScrolling = false;
        if (prRafId) { cancelAnimationFrame(prRafId); prRafId = null; }
        prLastTs = 0;
        prFrac = 0;
        updateAutoScrollBtn();
      }

      function stepPrayerScroll(ts) {
        if (!prScrolling) return;
        const scroller = document.getElementById('prayer-reader-scroll');
        const prBd = document.getElementById('prayer-reader-backdrop');
        if (!scroller || !prBd || !prBd.classList.contains('open')) {
          stopPrayerAutoScroll();
          return;
        }
        if (!prLastTs) prLastTs = ts;
        const dt = Math.min(0.1, (ts - prLastTs) / 1000);
        prLastTs = ts;
        const speedEl = document.getElementById('pr-scroll-speed');
        const pxPerSec = Number(speedEl && speedEl.value) || 38;
        prFrac += pxPerSec * dt;
        const step = Math.floor(prFrac);
        if (step >= 1) {
          scroller.scrollTop += step;
          prFrac -= step;
        }
        if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
          stopPrayerAutoScroll();
          if (typeof showToast === 'function') showToast('Đã đọc hết bài văn khấn');
          return;
        }
        prRafId = requestAnimationFrame(stepPrayerScroll);
      }

      function startPrayerAutoScroll() {
        const scroller = document.getElementById('prayer-reader-scroll');
        if (!scroller) return;
        if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4) {
          scroller.scrollTop = 0;
        }
        prScrolling = true;
        prLastTs = 0;
        prFrac = 0;
        updateAutoScrollBtn();
        prRafId = requestAnimationFrame(stepPrayerScroll);
      }

      const prBackdropEl = document.getElementById('prayer-reader-backdrop');
      if (prBackdropEl) {
        prBackdropEl.addEventListener('click', (e) => {
          if (e.target.closest('#pr-autoscroll-btn')) {
            if (prScrolling) stopPrayerAutoScroll();
            else startPrayerAutoScroll();
            return;
          }
          if (e.target.closest('#btn-close-prayer-reader')) {
            stopPrayerAutoScroll();
          }
        });
        const scroller = document.getElementById('prayer-reader-scroll');
        if (scroller) {
          scroller.addEventListener('wheel', () => { if (prScrolling) stopPrayerAutoScroll(); }, { passive: true });
          scroller.addEventListener('touchstart', () => { if (prScrolling) stopPrayerAutoScroll(); }, { passive: true });
        }
      }
    })();


    // =========================================================================
    // Đợt I (v13.5.5): Tìm nhanh 34/63 Tỉnh trên Bản đồ & Thẻ Nhắc Lễ Âm lịch
    // =========================================================================
    (function initWaveI() {
      function normVi(s) {
        return String(s || '').toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .replace(/đ/g, 'd');
      }

      // ---- 1. Thẻ Nhắc chuẩn bị Lễ tiết & Ngày Giỗ Âm lịch sắp tới ----
      const CORE_PREP_FESTIVALS = [
        { name: 'Tết Nguyên Đán (Mùng 1)', lDay: 1, lMonth: 1, customId: 'tet-nguyen-dan' },
        { name: 'Ngày vía Thần Tài (10/1 ÂL)', lDay: 10, lMonth: 1, customId: 'tho-thanh-hoang-ong-dia-than-tai' },
        { name: 'Tết Nguyên Tiêu (Rằm tháng Giêng)', lDay: 15, lMonth: 1, customId: 'tet-nguyen-tieu' },
        { name: 'Tết Hàn Thực (Mùng 3/3 ÂL)', lDay: 3, lMonth: 3, customId: 'tet-han-thuc' },
        { name: 'Giỗ Tổ Hùng Vương (10/3 ÂL)', lDay: 10, lMonth: 3, customId: 'tin-nguong-hung-vuong' },
        { name: 'Tết Đoan Ngọ (Mùng 5/5 ÂL)', lDay: 5, lMonth: 5, customId: 'tet-doan-ngo' },
        { name: 'Lễ Vu Lan (Rằm tháng Bảy)', lDay: 15, lMonth: 7, customId: 'le-vu-lan-ram-thang-bay' },
        { name: 'Tết Trung Thu (Rằm tháng Tám)', lDay: 15, lMonth: 8, customId: 'tet-trung-thu' },
        { name: 'Tết Cơm mới (10/10 ÂL)', lDay: 10, lMonth: 10, customId: 'tet-ha-nguyen-com-moi' },
        { name: 'Lễ Tạ đất cuối năm (16 Chạp)', lDay: 16, lMonth: 12, customId: 'le-ta-dat-cuoi-nam' },
        { name: 'Tiễn Ông Công Ông Táo (23 Chạp)', lDay: 23, lMonth: 12, customId: 'ong-cong-ong-tao' }
      ];

      window.__buildSmartLunarPrepHtml = function() {
        if (typeof VNLunar === 'undefined' || typeof VNLunar.nextOccurrenceOfLunar !== 'function') return '';
        const candidates = [];

        // Check user's Family Lunar Notebook events first
        try {
          const raw = localStorage.getItem('nepviet_family_lunar_events');
          const fam = raw ? JSON.parse(raw) : [];
          if (Array.isArray(fam)) {
            for (const ev of fam) {
              const occ = VNLunar.nextOccurrenceOfLunar(Number(ev.lDay) || 1, Number(ev.lMonth) || 1);
              if (occ) {
                candidates.push({
                  isFamily: true,
                  title: ev.title,
                  lunarStr: `${ev.lDay}/${ev.lMonth} ÂL`,
                  solarStr: `${String(occ.solar.day).padStart(2, '0')}/${String(occ.solar.month).padStart(2, '0')}/${occ.solar.year}`,
                  daysLeft: occ.daysLeft
                });
              }
            }
          }
        } catch (_) {}

        // Check traditional lunar festivals
        for (const f of CORE_PREP_FESTIVALS) {
          const occ = VNLunar.nextOccurrenceOfLunar(f.lDay, f.lMonth);
          if (occ) {
            candidates.push({
              isFamily: false,
              title: f.name,
              customId: f.customId,
              lunarStr: `${f.lDay}/${f.lMonth} ÂL`,
              solarStr: `${String(occ.solar.day).padStart(2, '0')}/${String(occ.solar.month).padStart(2, '0')}/${occ.solar.year}`,
              daysLeft: occ.daysLeft
            });
          }
        }

        if (!candidates.length) return '';
        candidates.sort((a, b) => a.daysLeft - b.daysLeft);
        const next = candidates[0];
        const countdown = next.daysLeft === 0
          ? 'Hôm nay'
          : (next.daysLeft === 1 ? 'Ngày mai' : `Còn ${next.daysLeft} ngày`);
        const actionAttr = next.isFamily
          ? 'data-open-family-lunar="1"'
          : `data-open-custom="${next.customId}"`;

        return `
          <button type="button" id="smart-lunar-prep-card" class="smart-prep-card" ${actionAttr}>
            <span class="ios-squircle shrink-0" style="background: ${next.isFamily ? 'var(--ios-jade-soft)' : 'var(--ios-tint-soft)'}; color: ${next.isFamily ? 'var(--ios-jade)' : 'var(--ios-tint)'};">
              <i data-lucide="calendar-days" class="w-4 h-4"></i>
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wide" style="color: ${next.isFamily ? 'var(--ios-jade)' : 'var(--ios-tint)'};">${next.isFamily ? 'Sắp tới · Sổ tay gia đình' : 'Sắp tới theo Lịch Âm'}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background: var(--ios-tint-soft); color: var(--ios-tint);">${countdown}</span>
              </div>
              <div class="text-[13.5px] font-semibold truncate mt-0.5" style="color: var(--ios-label);">${escapeHtml(next.title)}</div>
              <div class="text-[11.5px] truncate" style="color: var(--ios-secondary);">${next.lunarStr} · Dương lịch ${next.solarStr} · Chạm để xem lễ nghi</div>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 shrink-0" style="color: var(--ios-tertiary);"></i>
          </button>
        `;
      };
      if (typeof renderSidebar === 'function' && typeof state !== 'undefined' && state.activeTab === 'explore') {
        renderSidebar();
      }

      // ---- 2. Tìm nhanh 34/63 Tỉnh (Cũ & Mới) trên Bản đồ ----
      function buildProvinceSearchIndex() {
        const m = window.VN_MAP_DATA;
        if (!m) return [];
        const items = [];
        for (const p of (m.provincesNew || [])) {
          const info = p.merged
            ? `${p.name} (sau 2025) · Hợp nhất: ${p.members.join(' + ')}`
            : `${p.name} · Giữ nguyên đơn vị hành chính`;
          items.push({
            provId: p.id,
            oldName: '',
            display: p.name,
            sub: p.merged ? `Tỉnh mới 2025 · Gồm: ${p.members.join(' + ')}` : 'Tỉnh/TP giữ nguyên sau 2025',
            info,
            lonLat: p.label || null,
            searchKey: normVi(`${p.name} ${(p.members || []).join(' ')}`)
          });
        }
        for (const po of (m.provincesOld || [])) {
          if (!po.changed) continue;
          const newP = (m.provincesNew || []).find(x => x.id === po.newId);
          items.push({
            provId: po.newId,
            oldName: po.name,
            display: `${po.name} (trước 2025)`,
            sub: `Nay sáp nhập vào ${po.newName}`,
            info: `${po.name} (trước 2025) → Nay thuộc ${po.newName}`,
            lonLat: po.label || (newP && newP.label) || null,
            searchKey: normVi(`${po.name} ${po.newName}`)
          });
        }
        return items;
      }

      let cachedProvIndex = null;
      function getProvIndex() {
        if (!cachedProvIndex || !cachedProvIndex.length) cachedProvIndex = buildProvinceSearchIndex();
        return cachedProvIndex;
      }

      function selectProvinceSearchItem(item) {
        const resEl = document.getElementById('vn-map-search-results');
        const inpEl = document.getElementById('vn-map-search-input');
        if (resEl) resEl.classList.remove('open');
        if (inpEl) inpEl.value = item.display;

        const doFocus = () => {
          if (typeof window.__focusMapProvince === 'function') {
            window.__focusMapProvince(item.provId, item.oldName, item.lonLat, item.info);
          }
        };

        // Ensure full-Vietnam bounds if currently filtered to a sub-region so province is always in frame
        if (state.selectedMapRegion && state.selectedMapRegion !== 'all') {
          state.selectedMapRegion = 'all';
          renderSidebar();
          setTimeout(doFocus, 80);
        } else {
          doFocus();
        }
      }

      document.addEventListener('input', (e) => {
        const inp = (e.target && typeof e.target.closest === 'function') ? e.target.closest('#vn-map-search-input') : null;
        if (!inp) return;
        const resEl = document.getElementById('vn-map-search-results');
        if (!resEl) return;
        const q = normVi(inp.value.trim());
        if (!q) {
          resEl.classList.remove('open');
          resEl.innerHTML = '';
          return;
        }
        const matches = getProvIndex().filter(it => it.searchKey.includes(q)).slice(0, 8);
        if (!matches.length) {
          resEl.innerHTML = `<div class="px-3 py-2.5 text-xs" style="color: var(--ios-secondary);">Không thấy tỉnh/thành khớp “${escapeHtml(inp.value)}”.</div>`;
          resEl.classList.add('open');
          return;
        }
        resEl.innerHTML = matches.map((it, idx) => `
          <button type="button" class="vn-map-search-item" data-map-prov-pick="${idx}">
            <span class="text-[13px] font-semibold">${escapeHtml(it.display)}</span>
            <span class="text-[11px]" style="color: var(--ios-secondary);">${escapeHtml(it.sub)}</span>
          </button>
        `).join('');
        resEl._matches = matches;
        resEl.classList.add('open');
      });

      document.addEventListener('keydown', (e) => {
        const inp = (e.target && typeof e.target.closest === 'function') ? e.target.closest('#vn-map-search-input') : null;
        if (!inp || e.key !== 'Enter') return;
        const resEl = document.getElementById('vn-map-search-results');
        if (resEl && Array.isArray(resEl._matches) && resEl._matches.length) {
          e.preventDefault();
          selectProvinceSearchItem(resEl._matches[0]);
        }
      });

      document.addEventListener('click', (e) => {
        const pick = e.target.closest('[data-map-prov-pick]');
        if (pick) {
          const resEl = document.getElementById('vn-map-search-results');
          const idx = Number(pick.dataset.mapProvPick);
          if (resEl && Array.isArray(resEl._matches) && resEl._matches[idx]) {
            selectProvinceSearchItem(resEl._matches[idx]);
          }
          return;
        }
        if (!e.target.closest('.vn-map-search-wrap')) {
          const resEl = document.getElementById('vn-map-search-results');
          if (resEl) resEl.classList.remove('open');
        }
      });
    })();
