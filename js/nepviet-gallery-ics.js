(function () {
      const gBackdrop = document.getElementById('gallery-backdrop');
      const gClose = document.getElementById('btn-close-gallery');
      const gSearch = document.getElementById('gallery-search-input');
      const gChips = document.getElementById('gallery-filter-chips');
      const gGrid = document.getElementById('gallery-grid');
      if (!gBackdrop || !gGrid) return;

      let activeFilter = 'all';
      const FILTERS = [
        { id: 'all', label: 'Tất cả (134)' },
        { id: 'detail', label: 'Cận cảnh (6)' },
        { id: 'Bắc Bộ', label: 'Bắc Bộ' },
        { id: 'Trung Bộ', label: 'Trung Bộ' },
        { id: 'Nam Bộ', label: 'Nam Bộ' },
        { id: 'Tây Nguyên', label: 'Tây Nguyên' },
        { id: 'Toàn quốc', label: 'Toàn quốc' }
      ];

      function buildAllPhotos() {
        const d = window.NEPVIET_DATA || {};
        const customsById = {};
        (d.CUSTOMS || []).forEach(c => { customsById[c.id] = c; });
        const list = [];
        Object.keys(d.CUSTOM_PHOTOS || {}).forEach(cid => {
          const p = d.CUSTOM_PHOTOS[cid];
          const c = customsById[cid];
          if (!p || !p.src) return;
          const tags = (c && c.tags) ? c.tags.join(' ') : 'Toàn quốc';
          list.push({
            customId: cid,
            title: c ? c.title : cid,
            src: p.src,
            caption: p.caption || (c ? c.title : ''),
            credit: p.credit || 'Ảnh minh họa biên tập Nếp Việt',
            tags,
            isDetail: false
          });
        });
        const extraMap = d.CUSTOM_EXTRA_PHOTOS || {};
        Object.keys(extraMap).forEach(cid => {
          const c = customsById[cid];
          (extraMap[cid] || []).forEach(ep => {
            list.unshift({
              customId: cid,
              title: (c ? c.title : cid) + ' · Cận cảnh',
              src: ep.src,
              caption: ep.caption || '',
              credit: ep.credit || 'Ảnh cận cảnh biên tập Nếp Việt',
              tags: ep.regionTag || 'Toàn quốc',
              isDetail: true
            });
          });
        });
        return list;
      }

      function norm(s) {
        return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
      }

      function renderGallery() {
        const q = norm(gSearch ? gSearch.value : '');
        const all = buildAllPhotos();
        const filtered = all.filter(item => {
          if (activeFilter === 'detail' && !item.isDetail) return false;
          if (activeFilter !== 'all' && activeFilter !== 'detail' && !item.tags.includes(activeFilter)) return false;
          if (!q) return true;
          return norm(item.title + ' ' + item.caption + ' ' + item.tags).includes(q);
        });

        if (gChips) {
          gChips.innerHTML = FILTERS.map(f => {
            const on = activeFilter === f.id;
            return `<button type="button" data-g-filter="${f.id}" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-semibold transition" style="background:${on ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color:${on ? '#FFFFFF' : 'var(--ios-label)'};">${f.label}</button>`;
          }).join('');
        }

        if (!filtered.length) {
          gGrid.innerHTML = `<div class="col-span-full text-center py-10 text-sm" style="color: var(--ios-secondary);">Không tìm thấy ảnh phù hợp.</div>`;
          return;
        }

        gGrid.innerHTML = filtered.map((item, idx) => `
          <button type="button" class="gallery-card" data-g-idx="${idx}" style="position:relative;">
            ${item.isDetail ? '<span class="gallery-detail-badge">Cận cảnh</span>' : ''}
            <img src="${item.src}" alt="${item.title.replace(/"/g, '&quot;')}" loading="lazy" />
            <div class="gallery-card-body">
              <div class="gallery-card-title">${item.title}</div>
              <div class="gallery-card-meta">${item.isDetail ? 'Bộ ảnh cận cảnh' : (item.tags.split(' ')[0] || 'Di sản')}</div>
            </div>
          </button>
        `).join('');

        gGrid.onclick = (e) => {
          const card = e.target.closest('[data-g-idx]');
          if (!card) return;
          const idx = Number(card.dataset.gIdx);
          const item = filtered[idx];
          if (item && typeof window.openNepVietLightbox === 'function') {
            window.openNepVietLightbox(item.src, item.caption, item.credit, filtered, idx);
          }
        };
      }

      if (gChips) {
        gChips.addEventListener('click', (e) => {
          const b = e.target.closest('[data-g-filter]');
          if (!b) return;
          activeFilter = b.dataset.gFilter;
          renderGallery();
        });
      }
      if (gSearch) gSearch.addEventListener('input', renderGallery);

      function openGallery() {
        renderGallery();
        gBackdrop.classList.add('open');
        if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
      }
      function closeGallery() { gBackdrop.classList.remove('open'); }
      if (gClose) gClose.addEventListener('click', closeGallery);
      gBackdrop.addEventListener('click', (e) => { if (e.target === gBackdrop) closeGallery(); });

      document.addEventListener('click', (e) => {
        if (e.target.closest('[data-open-gallery]')) openGallery();
        const epBtn = e.target.closest('[data-extra-photo-idx]');
        if (epBtn && window.NEPVIET_DATA && window.NEPVIET_DATA.CUSTOM_EXTRA_PHOTOS) {
          const activeId = (window.location.hash.match(/#\/phong-tuc\/([^/?#]+)/) || [])[1];
          const list = window.NEPVIET_DATA.CUSTOM_EXTRA_PHOTOS[activeId] || [];
          const idx = Number(epBtn.dataset.extraPhotoIdx);
          if (list[idx] && typeof window.openNepVietLightbox === 'function') {
            const q = list.map(x => ({ src: x.src, caption: x.caption, credit: x.credit, customId: activeId }));
            window.openNepVietLightbox(q[idx].src, q[idx].caption, q[idx].credit, q, idx);
          }
        }
      });

      document.addEventListener('keydown', (e) => {
        const lb = document.getElementById('lightbox-backdrop');
        if (lb && lb.classList.contains('open')) {
          if (e.key === 'ArrowLeft') document.getElementById('btn-lb-prev')?.click();
          if (e.key === 'ArrowRight') document.getElementById('btn-lb-next')?.click();
        } else if (e.key === 'Escape' && gBackdrop.classList.contains('open')) {
          closeGallery();
        }
      });

      window.openNepVietGallery = openGallery;
    })();

(function () {
      function pad2(n) { return String(n).padStart(2, '0'); }
      function escIcs(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
      function exportLunarEventIcs(title, lDay, lMonth, note, yearsCount) {
        if (typeof window.NEPVIET_LUNAR_EXPORT_FN === 'function') {
          window.NEPVIET_LUNAR_EXPORT_FN(title, lDay, lMonth, note, yearsCount);
        }
      }
      document.addEventListener('click', (e) => {
        const festBtn = e.target.closest('#btn-export-next-fest-ics');
        if (festBtn) {
          exportLunarEventIcs(
            festBtn.dataset.festIcsName,
            Number(festBtn.dataset.festIcsDay),
            Number(festBtn.dataset.festIcsMonth),
            'Tiết lễ cổ truyền Việt Nam — Nhắc lịch tự động từ Nếp Việt',
            3
          );
          return;
        }
        const singleBtn = e.target.closest('[data-export-single-ics]');
        if (singleBtn) {
          const id = singleBtn.dataset.exportSingleIcs;
          try {
            const evs = JSON.parse(localStorage.getItem('nepviet_family_events') || '[]');
            const ev = evs.find(x => String(x.id) === String(id));
            if (ev) {
              exportLunarEventIcs(
                ev.title,
                Number(ev.lDay),
                Number(ev.lMonth),
                ev.note || 'Ngày lễ / giỗ trong Sổ tay Gia đình Nếp Việt',
                3
              );
            }
          } catch (_) {}
        }
      });
    })();
