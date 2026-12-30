/* === ĐỢT AF (v13.5.0): CHUẨN TRUY CẬP WCAG AA, BÀN PHÍM & TỐI ƯU PWA === */
(function () {
  'use strict';

  function injectA11yStyles() {
    if (document.getElementById('nepviet-a11y-styles')) return;
    const st = document.createElement('style');
    st.id = 'nepviet-a11y-styles';
    st.textContent = `
      .nv-skip-link {
        position: fixed; top: -64px; left: 12px; z-index: 9999;
        padding: 9px 14px; border-radius: 10px; font-size: 13px; font-weight: 700;
        background: var(--ios-tint, #9B2226); color: #FFFFFF;
        box-shadow: 0 6px 20px rgba(0,0,0,0.22); transition: top .15s ease;
      }
      .nv-skip-link:focus { top: 12px; outline: 3px solid #F59E0B; outline-offset: 2px; }
      button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible,
      [role="button"]:focus-visible, [tabindex="0"]:focus-visible {
        outline: 2.5px solid var(--ios-tint, #9B2226) !important;
        outline-offset: 2px !important;
      }
      .nv-sr-only {
        position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
        overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      }
    `;
    document.head.appendChild(st);
  }

  function ensureA11yLandmarks() {
    injectA11yStyles();
    if (!document.getElementById('nv-skip-link')) {
      const a = document.createElement('a');
      a.id = 'nv-skip-link';
      a.className = 'nv-skip-link';
      a.href = '#main-content';
      a.textContent = 'Chuyển nhanh tới nội dung chính';
      a.addEventListener('click', (e) => {
        const main = document.querySelector('main, #app-content, #content-area');
        if (main) {
          e.preventDefault();
          if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
          main.focus();
        }
      });
      document.body.insertBefore(a, document.body.firstChild);
    }

    if (!document.getElementById('nepviet-sr-live')) {
      const live = document.createElement('div');
      live.id = 'nepviet-sr-live';
      live.className = 'nv-sr-only';
      live.setAttribute('role', 'status');
      live.setAttribute('aria-live', 'polite');
      live.setAttribute('aria-atomic', 'true');
      document.body.appendChild(live);
    }
  }

  function announce(msg) {
    const live = document.getElementById('nepviet-sr-live');
    if (!live || !msg) return;
    live.textContent = '';
    setTimeout(() => { live.textContent = String(msg); }, 30);
  }

  // Hỗ trợ kích hoạt bàn phím Enter / Space cho mọi nút SVG & role="button"
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = document.activeElement;
    if (!el) return;
    const tag = el.tagName ? el.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'a') return;
    if (el.getAttribute('role') === 'button' || el.hasAttribute('data-ft-node') || el.hasAttribute('data-st-select')) {
      e.preventDefault();
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
  });

  // Bổ sung thông báo WCAG AA cho màn hình đọc khi mở hộp thoại
  const origToast = typeof window.showToast === 'function' ? window.showToast : null;
  if (origToast) {
    window.showToast = function (msg) {
      announce(msg);
      return origToast.apply(this, arguments);
    };
  }

  window.NEPVIET_A11Y = { version: '13.5.0', announce, wcag: 'AA' };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureA11yLandmarks);
  } else {
    ensureA11yLandmarks();
  }
})();
