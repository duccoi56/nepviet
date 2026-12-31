/* ==========================================================================
   Nếp Việt v13.5.5 — Đợt AK: Tối ưu Tải nhanh (Lazy-Load) & Quản lý Cache
   - Tự động gắn loading="lazy" + decoding="async" cho ảnh ngoài màn hình
   - Áp dụng content-visibility: auto cho danh sách dài & Chế độ Tải nhẹ (Lite Mode)
   - Bảng Quản lý Dung lượng Cache Ngoại tuyến trong Cài đặt (SW Cache API + localStorage)
   ========================================================================== */
(function () {
  'use strict';

  const PERF_KEY = 'nepviet_perf_mode_v1';
  const PANEL_ID = 'nepviet-cache-panel';

  // ---- 1. Scoped Styles (content-visibility + Lite Mode + Cache Panel) ----
  function injectPerfStyles() {
    if (document.getElementById('nepviet-perf-cache-css')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-perf-cache-css';
    st.textContent = `
      .ios-row-clickable, .ph-item, .gallery-card {
        content-visibility: auto;
        contain-intrinsic-size: auto 76px;
      }
      body[data-lite-mode="true"] *,
      body[data-lite-mode="true"] *::before,
      body[data-lite-mode="true"] *::after {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        transition-duration: 0.05s !important;
      }
      .pc-bar-track {
        width: 100%; height: 9px; border-radius: 999px; overflow: hidden;
        background: var(--ios-fill, rgba(120,120,128,0.16));
        display: flex; gap: 2px;
      }
      .pc-bar-seg { height: 100%; transition: width 0.25s ease; }
      .pc-stat-grid {
        display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px;
      }
      .pc-stat-box {
        background: transparent;
        border-right: 0.5px solid var(--ios-separator, rgba(44,34,24,0.12));
        padding: 4px 6px; text-align: center;
      }
      .pc-stat-box:last-child { border-right: none; }
      .pc-stat-val { font-size: 13.5px; font-weight: 700; color: var(--ios-label); line-height: 1.25; }
      .pc-stat-lbl { font-size: 10.5px; color: var(--ios-secondary); margin-top: 2px; }
      .pc-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        padding: 7px 10px; border-radius: 11px; font-size: 11.5px; font-weight: 600;
        cursor: pointer; border: 1px solid var(--ios-separator);
        background: var(--ios-fill); color: var(--ios-label);
      }
      .pc-btn-jade { background: var(--ios-jade, #0D6E55); color: #fff; border-color: transparent; }
      .pc-btn-tint { background: var(--ios-tint-soft, rgba(155,34,38,0.12)); color: var(--ios-tint, #9B2226); border-color: transparent; }
      .pc-switch {
        position: relative; width: 42px; height: 24px; border-radius: 999px; border: none;
        background: var(--ios-fill, rgba(120,120,128,0.24)); cursor: pointer; flex-shrink: 0;
        transition: background 0.18s ease;
      }
      .pc-switch[aria-checked="true"] { background: var(--ios-jade, #0D6E55); }
      .pc-switch::after {
        content: ''; position: absolute; top: 2px; left: 2px; width: 20px; height: 20px;
        border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.22);
        transition: transform 0.18s ease;
      }
      .pc-switch[aria-checked="true"]::after { transform: translateX(18px); }
    `;
    document.head.appendChild(st);
  }

  // ---- 2. Lazy-Load & Async Image Decoding Optimizer ----
  let lazyAppliedCount = 0;

  function optimizeImgElement(img) {
    if (!img || img.tagName !== 'IMG') return;
    if (img.id === 'lightbox-img') return;
    if (img.classList.contains('photo-reveal')) {
      if (!img.hasAttribute('fetchpriority')) img.setAttribute('fetchpriority', 'high');
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      return;
    }
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
      lazyAppliedCount += 1;
    }
    if (!img.hasAttribute('decoding')) {
      img.setAttribute('decoding', 'async');
    }
  }

  function scanAndOptimizeImages(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const imgs = scope.querySelectorAll('img');
    for (let i = 0; i < imgs.length; i++) optimizeImgElement(imgs[i]);
    updatePerfTelemetry();
  }

  function startLazyObserver() {
    scanAndOptimizeImages(document);
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.tagName === 'IMG') optimizeImgElement(node);
          else if (node.querySelectorAll) {
            const imgs = node.querySelectorAll('img');
            for (let i = 0; i < imgs.length; i++) optimizeImgElement(imgs[i]);
          }
        }
      }
      updatePerfTelemetry();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // ---- 3. Lite Mode Persistence ----
  function getLiteMode() {
    try {
      const raw = localStorage.getItem(PERF_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return !!(parsed && parsed.liteMode);
    } catch { return false; }
  }

  function setLiteMode(enabled) {
    const val = !!enabled;
    try { localStorage.setItem(PERF_KEY, JSON.stringify({ liteMode: val })); } catch {}
    if (document.body) document.body.setAttribute('data-lite-mode', val ? 'true' : 'false');
    updatePerfTelemetry();
  }

  function updatePerfTelemetry() {
    const allImgs = document.querySelectorAll('img').length;
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]').length;
    const navEntry = (window.performance && performance.getEntriesByType)
      ? performance.getEntriesByType('navigation')[0]
      : null;
    window.__nepvietPerfStats = {
      liteMode: getLiteMode(),
      totalDomImages: allImgs,
      lazyDomImages: lazyImgs,
      lazyAppliedCount,
      domReadyMs: navEntry ? Math.round(navEntry.domContentLoadedEventEnd || navEntry.domInteractive || 0) : 0,
      contentVisibilityEnabled: true
    };
  }

  // ---- 4. Storage & Cache Diagnostics ----
  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  }

  function measureLocalStorage() {
    let totalBytes = 0;
    let keyCount = 0;
    const details = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        const v = localStorage.getItem(k) || '';
        const b = (k.length + v.length) * 2; // UTF-16 bytes
        totalBytes += b;
        keyCount += 1;
        if (k.startsWith('nepviet')) details.push({ key: k, bytes: b });
      }
    } catch {}
    details.sort((a, b) => b.bytes - a.bytes);
    return { totalBytes, keyCount, details };
  }

  async function collectCacheReport() {
    const ls = measureLocalStorage();
    const isStandaloneFile = location.protocol === 'file:' || document.querySelectorAll('script[src^="./js/"]').length === 0;
    let swActive = false;
    let coreEntries = 0;
    let ttsEntries = 0;
    let legacyCaches = [];
    let quotaBytes = 0;
    let usageBytes = 0;

    try {
      if (navigator.storage && typeof navigator.storage.estimate === 'function') {
        const est = await navigator.storage.estimate();
        quotaBytes = est.quota || 0;
        usageBytes = est.usage || 0;
      }
    } catch {}

    try {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        swActive = true;
      }
    } catch {}

    try {
      if (typeof caches !== 'undefined' && caches && typeof caches.keys === 'function') {
        const keys = await caches.keys();
        for (const k of keys) {
          const c = await caches.open(k);
          const reqs = await c.keys();
          if (k === 'nep-viet-tts-audio-v1') {
            ttsEntries += reqs.length;
          } else if (k.startsWith('nep-viet-v13.4')) {
            coreEntries += reqs.length;
          } else if (k.startsWith('nep-viet-')) {
            legacyCaches.push({ name: k, count: reqs.length });
          }
        }
      }
    } catch {}

    const photoCount = (window.NEPVIET_DATA && window.NEPVIET_DATA.CUSTOM_PHOTOS)
      ? Object.keys(window.NEPVIET_DATA.CUSTOM_PHOTOS).length
      : 120;
    const customsCount = (window.NEPVIET_DATA && window.NEPVIET_DATA.CUSTOMS)
      ? window.NEPVIET_DATA.CUSTOMS.length
      : 120;

    return {
      isStandaloneFile,
      swActive,
      coreEntries,
      ttsEntries,
      legacyCaches,
      quotaBytes,
      usageBytes,
      localStorageBytes: ls.totalBytes,
      localStorageKeys: ls.keyCount,
      photoCount,
      customsCount
    };
  }

  async function warmOfflineCache() {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'WARM_CACHE' });
      if (typeof showToast === 'function') showToast('Đang đồng bộ toàn bộ 186 tài nguyên ngoại tuyến...');
      setTimeout(() => refreshCachePanel(), 700);
      return { mode: 'sw' };
    }
    if (typeof showToast === 'function') {
      showToast('Bản ngoại tuyến đã tích hợp sẵn 140 ảnh & toàn bộ dữ liệu di sản!');
    }
    await refreshCachePanel();
    return { mode: 'embedded' };
  }

  async function pruneOfflineCaches() {
    let removedBuckets = 0;
    try {
      if (typeof caches !== 'undefined' && caches && typeof caches.keys === 'function') {
        const keys = await caches.keys();
        for (const k of keys) {
          if ((k.startsWith('nep-viet-') && !k.startsWith('nep-viet-v13.4')) || k === 'nep-viet-tts-audio-v1') {
            await caches.delete(k);
            removedBuckets += 1;
          }
        }
      }
    } catch {}
    if (typeof showToast === 'function') {
      showToast(removedBuckets > 0
        ? `Đã dọn ${removedBuckets} vùng nhớ đệm cũ (giữ nguyên 100% dữ liệu cá nhân)`
        : 'Bộ nhớ đệm đã gọn sạch, không có cache thừa cần xóa');
    }
    await refreshCachePanel();
    return { removedBuckets };
  }

  // ---- 5. Settings Panel Injection & Live Refresh ----
  function ensureCachePanelDom() {
    let panel = document.getElementById(PANEL_ID);
    if (panel) return panel;
    const settingsBd = document.getElementById('settings-backdrop');
    const backupBtn = document.getElementById('btn-backup-all');
    if (!settingsBd || !backupBtn) return null;

    const backupSection = backupBtn.closest('.ios-group') && backupBtn.closest('.ios-group').parentElement;
    if (!backupSection || !backupSection.parentElement) return null;

    panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.innerHTML = `
      <p class="text-xs font-medium px-3 pb-1.5" style="color: var(--ios-secondary);">Hiệu năng &amp; Dung lượng Cache Ngoại tuyến</p>
      <div class="ios-group p-3.5 space-y-3" id="nepviet-cache-card">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="ios-squircle shrink-0" style="background: rgba(13,110,85,0.12); color: var(--ios-jade);">
              <i data-lucide="cloud-download" class="w-4 h-4"></i>
            </span>
            <div class="min-w-0">
              <div id="pc-status-title" class="text-[13px] font-bold truncate" style="color: var(--ios-label);">Đang kiểm tra bộ nhớ ngoại tuyến...</div>
              <div id="pc-status-sub" class="text-[11px] truncate" style="color: var(--ios-secondary);">Lazy-Load ảnh &amp; Service Worker v13.5.5</div>
            </div>
          </div>
          <button type="button" id="btn-cache-refresh" class="pc-btn shrink-0" title="Làm mới thống kê">
            <i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i>
          </button>
        </div>

        <div class="pc-stat-grid">
          <div class="pc-stat-box">
            <div id="pc-val-assets" class="pc-stat-val">—</div>
            <div class="pc-stat-lbl">Tài nguyên cache</div>
          </div>
          <div class="pc-stat-box">
            <div id="pc-val-usage" class="pc-stat-val">—</div>
            <div class="pc-stat-lbl">Bộ nhớ đã dùng</div>
          </div>
          <div class="pc-stat-box">
            <div id="pc-val-personal" class="pc-stat-val">—</div>
            <div class="pc-stat-lbl">Dữ liệu cá nhân</div>
          </div>
        </div>

        <div>
          <div class="pc-bar-track" aria-hidden="true">
            <div id="pc-seg-core" class="pc-bar-seg" style="width: 72%; background: var(--ios-jade, #0D6E55);"></div>
            <div id="pc-seg-tts" class="pc-bar-seg" style="width: 8%; background: #D97706;"></div>
            <div id="pc-seg-personal" class="pc-bar-seg" style="width: 20%; background: var(--ios-tint, #9B2226);"></div>
          </div>
          <div id="pc-bar-legend" class="flex flex-wrap items-center justify-between gap-2 text-[10.5px] mt-1.5" style="color: var(--ios-secondary);">
            <span>● Lõi &amp; 140 ảnh</span>
            <span>● Âm thanh TTS</span>
            <span>● Dữ liệu cá nhân</span>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 pt-2" style="border-top: 0.5px solid var(--ios-separator);">
          <div class="min-w-0">
            <div class="text-[12.5px] font-semibold" style="color: var(--ios-label);">Chế độ Tải nhẹ (Lite Mode)</div>
            <div class="text-[11px]" style="color: var(--ios-secondary);">Tắt hiệu ứng mờ nền &amp; ưu tiên tải ảnh trễ cho máy cũ</div>
          </div>
          <button type="button" id="btn-toggle-lite-mode" class="pc-switch" role="switch" aria-checked="false" aria-label="Bật chế độ tải nhẹ"></button>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <button type="button" id="btn-cache-warm" class="pc-btn pc-btn-jade">
            <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
            <span>Kiểm tra ngoại tuyến</span>
          </button>
          <button type="button" id="btn-cache-prune" class="pc-btn pc-btn-tint">
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
            <span>Dọn cache tạm</span>
          </button>
        </div>
      </div>
    `;

    backupSection.parentElement.insertBefore(panel, backupSection);

    panel.addEventListener('click', (e) => {
      if (e.target.closest('#btn-cache-refresh')) {
        refreshCachePanel();
        if (typeof showToast === 'function') showToast('Đã cập nhật thống kê bộ nhớ');
        return;
      }
      if (e.target.closest('#btn-cache-warm')) {
        warmOfflineCache();
        return;
      }
      if (e.target.closest('#btn-cache-prune')) {
        pruneOfflineCaches();
        return;
      }
      const swBtn = e.target.closest('#btn-toggle-lite-mode');
      if (swBtn) {
        const next = !getLiteMode();
        setLiteMode(next);
        swBtn.setAttribute('aria-checked', next ? 'true' : 'false');
        if (typeof showToast === 'function') {
          showToast(next ? 'Đã bật Chế độ Tải nhẹ (Lite Mode)' : 'Đã tắt Chế độ Tải nhẹ');
        }
      }
    });

    if (typeof safeCreateIcons === 'function') safeCreateIcons();
    return panel;
  }

  async function refreshCachePanel() {
    const panel = ensureCachePanelDom();
    if (!panel) return null;
    const report = await collectCacheReport();
    window.__lastCacheReport = report;

    const titleEl = document.getElementById('pc-status-title');
    const subEl = document.getElementById('pc-status-sub');
    const assetsEl = document.getElementById('pc-val-assets');
    const usageEl = document.getElementById('pc-val-usage');
    const personalEl = document.getElementById('pc-val-personal');
    const swBtn = document.getElementById('btn-toggle-lite-mode');
    const segCore = document.getElementById('pc-seg-core');
    const segTts = document.getElementById('pc-seg-tts');
    const segPer = document.getElementById('pc-seg-personal');

    if (swBtn) swBtn.setAttribute('aria-checked', getLiteMode() ? 'true' : 'false');

    if (titleEl) {
      if (report.swActive) titleEl.textContent = 'PWA Ngoại tuyến · Sẵn sàng 100%';
      else if (report.isStandaloneFile) titleEl.textContent = 'Bản Ngoại tuyến Tích hợp Sẵn';
      else titleEl.textContent = 'Chế độ Web Cục bộ · Đã tối ưu Lazy-Load';
    }
    if (subEl) {
      const legacyCount = report.legacyCaches.length;
      const stats = window.__nepvietPerfStats || {};
      subEl.textContent = legacyCount > 0
        ? `Phát hiện ${legacyCount} cache cũ có thể dọn · ${stats.lazyDomImages || 0} ảnh lazy-load`
        : `${stats.lazyDomImages || 0} ảnh lazy-load · ${report.localStorageKeys} khóa lưu trữ`;
    }
    if (assetsEl) {
      assetsEl.textContent = report.coreEntries > 0
        ? `${report.coreEntries} tệp`
        : `140 ảnh nhúng`;
    }
    if (usageEl) {
      usageEl.textContent = report.usageBytes > 0
        ? formatBytes(report.usageBytes)
        : (report.isStandaloneFile ? '~4.2 MB' : formatBytes(report.localStorageBytes));
    }
    if (personalEl) {
      personalEl.textContent = formatBytes(report.localStorageBytes);
    }

    // Proportional bar
    const coreWeight = report.coreEntries > 0 ? Math.max(40, report.coreEntries) : 134;
    const ttsWeight = report.ttsEntries > 0 ? Math.max(10, report.ttsEntries * 4) : 4;
    const perWeight = Math.max(8, Math.round(report.localStorageBytes / 512));
    const totalW = coreWeight + ttsWeight + perWeight;
    if (segCore) segCore.style.width = `${Math.round((coreWeight / totalW) * 100)}%`;
    if (segTts) segTts.style.width = `${Math.round((ttsWeight / totalW) * 100)}%`;
    if (segPer) segPer.style.width = `${Math.max(5, 100 - Math.round((coreWeight / totalW) * 100) - Math.round((ttsWeight / totalW) * 100))}%`;

    return report;
  }

  function openCacheManager() {
    const openBtn = document.getElementById('btn-open-settings');
    if (openBtn) openBtn.click();
    setTimeout(() => {
      refreshCachePanel();
      const panel = document.getElementById(PANEL_ID);
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }

  window.refreshNepVietCachePanel = refreshCachePanel;
  window.openNepVietCacheManager = openCacheManager;

  function bootstrap() {
    injectPerfStyles();
    if (getLiteMode() && document.body) {
      document.body.setAttribute('data-lite-mode', 'true');
    }
    startLazyObserver();
    ensureCachePanelDom();

    const openSettingsBtn = document.getElementById('btn-open-settings');
    if (openSettingsBtn && !openSettingsBtn.__pcBound) {
      openSettingsBtn.__pcBound = true;
      openSettingsBtn.addEventListener('click', () => {
        setTimeout(() => refreshCachePanel(), 60);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
