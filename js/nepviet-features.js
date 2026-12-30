(function () {
      function drawRR(c, x, y, w, h, r) {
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
      }

      function wrapLines(ctx, text, maxW, maxLines) {
        const words = String(text || '').replace(/\s+/g, ' ').trim().split(' ');
        const lines = [];
        let cur = '';
        for (const w of words) {
          const test = cur ? cur + ' ' + w : w;
          if (ctx.measureText(test).width > maxW && cur) {
            lines.push(cur);
            cur = w;
            if (lines.length >= maxLines - 1) break;
          } else {
            cur = test;
          }
        }
        if (cur) lines.push(cur);
        if (lines.length > maxLines) lines.length = maxLines;
        return lines;
      }

      function exportCustomSummaryCardPng(customId) {
        const d = window.NEPVIET_DATA || {};
        const custom = (d.CUSTOMS || []).find(c => c.id === customId);
        if (!custom) return;
        const photo = (d.CUSTOM_PHOTOS || {})[customId];
        const proverb = (d.FOLK_PROVERBS || []).find(p => p.customId === customId);
        const isDark = document.documentElement.classList.contains('dark');

        const W = 1080, H = 1350;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');

        function renderCard(loadedImg) {
          // Background archival paper
          ctx.fillStyle = isDark ? '#141110' : '#FAF6EE';
          ctx.fillRect(0, 0, W, H);

          // Outer frame
          ctx.strokeStyle = isDark ? 'rgba(217, 119, 87, 0.42)' : 'rgba(158, 42, 43, 0.30)';
          ctx.lineWidth = 3;
          drawRR(ctx, 42, 42, W - 84, H - 84, 34);
          ctx.stroke();

          // Hero photo container (top)
          const px = 78, py = 78, pw = W - 156, ph = 520;
          ctx.save();
          drawRR(ctx, px, py, pw, ph, 24);
          ctx.clip();
          if (loadedImg && loadedImg.naturalWidth > 0) {
            const imgRatio = loadedImg.naturalWidth / loadedImg.naturalHeight;
            const boxRatio = pw / ph;
            let sx = 0, sy = 0, sw = loadedImg.naturalWidth, sh = loadedImg.naturalHeight;
            if (imgRatio > boxRatio) {
              sw = sh * boxRatio;
              sx = (loadedImg.naturalWidth - sw) / 2;
            } else {
              sh = sw / boxRatio;
              sy = (loadedImg.naturalHeight - sh) / 2;
            }
            ctx.drawImage(loadedImg, sx, sy, sw, sh, px, py, pw, ph);
          } else {
            ctx.fillStyle = isDark ? '#272220' : '#EAE2D3';
            ctx.fillRect(px, py, pw, ph);
          }
          // Subtle bottom gradient on photo
          const grad = ctx.createLinearGradient(0, py + ph - 120, 0, py + ph);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(0,0,0,0.45)');
          ctx.fillStyle = grad;
          ctx.fillRect(px, py + ph - 120, pw, 120);
          ctx.restore();

          // Lunar time badge
          const tagText = (custom.lunarTime || 'Di sản Văn hóa Việt Nam').slice(0, 48);
          ctx.font = '700 22px "Be Vietnam Pro", system-ui, sans-serif';
          const tagW = Math.min(pw, ctx.measureText(tagText).width + 44);
          ctx.fillStyle = isDark ? 'rgba(217, 119, 87, 0.20)' : 'rgba(158, 42, 43, 0.11)';
          drawRR(ctx, px, py + ph + 32, tagW, 44, 22);
          ctx.fill();
          ctx.fillStyle = isDark ? '#F59E84' : '#9E2A2B';
          ctx.textAlign = 'left';
          ctx.fillText(tagText, px + 22, py + ph + 62);

          // Title
          ctx.fillStyle = isDark ? '#FAF6EE' : '#241B17';
          ctx.font = '700 50px "Newsreader", Georgia, serif';
          const titleLines = wrapLines(ctx, custom.title, pw, 2);
          let y = py + ph + 132;
          for (const tl of titleLines) {
            ctx.fillText(tl, px, y);
            y += 60;
          }

          // Summary paragraph
          ctx.fillStyle = isDark ? '#CFC7BC' : '#4C413B';
          ctx.font = '400 27px "Be Vietnam Pro", system-ui, sans-serif';
          const sumLines = wrapLines(ctx, custom.summary, pw, 4);
          y += 10;
          for (const sl of sumLines) {
            ctx.fillText(sl, px, y);
            y += 40;
          }

          // Representative folk proverb callout (if available)
          if (proverb && proverb.verse) {
            const boxY = Math.max(y + 18, H - 300);
            ctx.fillStyle = isDark ? 'rgba(45, 180, 160, 0.12)' : 'rgba(20, 122, 108, 0.08)';
            drawRR(ctx, px, boxY, pw, 128, 20);
            ctx.fill();
            ctx.fillStyle = isDark ? '#5EEAD4' : '#0F766E';
            ctx.font = 'italic 26px "Newsreader", Georgia, serif';
            const vLines = proverb.verse.split('\n').slice(0, 2);
            let vy = boxY + 50;
            for (const vl of vLines) {
              ctx.fillText(`“${vl.trim()}”`, px + 26, vy);
              vy += 38;
            }
          }

          // Footer brand seal
          ctx.fillStyle = '#9E2A2B';
          drawRR(ctx, px, H - 132, 178, 48, 12);
          ctx.fill();
          ctx.fillStyle = '#FFFDF8';
          ctx.font = '700 22px "Be Vietnam Pro", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('NẾP VIỆT', px + 89, H - 100);

          ctx.fillStyle = isDark ? '#A89F94' : '#786C65';
          ctx.font = '500 21px "Be Vietnam Pro", system-ui, sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText('Bách khoa Phong tục Việt Nam · 96 Di sản', W - 78, H - 100);

          try {
            const a = document.createElement('a');
            a.href = canvas.toDataURL('image/png');
            a.download = `nep-viet-${custom.id}.png`;
            a.click();
            if (typeof window.showToast === 'function') window.showToast('Đã xuất Thẻ Phong tục PNG');
          } catch (_) {}
        }

        if (photo && photo.src) {
          const im = new Image();
          im.onload = () => renderCard(im);
          im.onerror = () => renderCard(null);
          im.src = photo.src;
        } else {
          renderCard(null);
        }
      }

      document.addEventListener('click', (e) => {
        const cardBtn = e.target.closest('#btn-export-custom-card');
        if (cardBtn) {
          exportCustomSummaryCardPng(cardBtn.dataset.exportCardId);
          return;
        }
        if (e.target.closest('#btn-print-article')) {
          try { window.print(); } catch (_) {}
        }
      });

      window.exportNepVietCustomCard = exportCustomSummaryCardPng;
    })();
  

    /* === ĐỢT R (v13.5.0): ĐẤU TRÍ THEO CHỦ ĐỀ, THẺ NHỚ 2.0 & CHỨNG NHẬN PNG === */
    (function initWaveRStudyArena() {
      const TOPIC_DEFS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'tin-nguong', label: 'Tín ngưỡng' },
        { id: 'le-tet', label: 'Lễ Tết' },
        { id: 'vong-doi', label: 'Vòng đời' },
        { id: 'giao-tiep', label: 'Giao tiếp & Ẩm thực' },
        { id: 'dan-toc', label: '54 Dân tộc' },
        { id: 'nghe-thuat', label: 'Nghệ thuật' },
        { id: 'lang-nghe', label: 'Làng nghề' }
      ];

      const customCatMap = {};
      for (const c of CUSTOMS) customCatMap[c.id] = c.category;

      function getQuestionCategory(q) {
        if (q && q.customId && customCatMap[q.customId]) return customCatMap[q.customId];
        return 'all';
      }

      function loadQuizRecords() {
        try {
          return JSON.parse(localStorage.getItem('nepviet_quiz_records_v1') || '{}') || {};
        } catch (_) { return {}; }
      }
      function saveQuizRecord(topicId, score, total) {
        if (!total) return;
        const pct = Math.round((score / total) * 100);
        const recs = loadQuizRecords();
        const prev = recs[topicId];
        if (!prev || pct > prev.pct || (pct === prev.pct && score > prev.bestScore)) {
          recs[topicId] = { bestScore: score, total, pct, updatedAt: new Date().toISOString().slice(0, 10) };
          try { localStorage.setItem('nepviet_quiz_records_v1', JSON.stringify(recs)); } catch (_) {}
        }
      }

      function loadCertName() {
        try { return localStorage.getItem('nepviet_cert_name_v1') || ''; } catch (_) { return ''; }
      }
      function saveCertName(val) {
        try { localStorage.setItem('nepviet_cert_name_v1', (val || '').trim()); } catch (_) {}
      }

      // Extend quizState cleanly
      quizState.topic = 'all';
      quizState.quick10 = true;
      quizState.sessionList = null;

      // Extend studyState for 3rd Flashcard deck (120 Phong tục) + topic filter
      studyState.fcTopic = 'all';
      studyState.fcCustomKnown = (function () {
        try {
          const arr = JSON.parse(localStorage.getItem('nepviet_fc_custom_known_v1') || '[]');
          return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
      })();

      const _origSaveStudyState = saveStudyState;
      window.saveStudyState = saveStudyState = function () {
        _origSaveStudyState();
        try {
          localStorage.setItem('nepviet_fc_custom_known_v1', JSON.stringify(studyState.fcCustomKnown));
        } catch (_) {}
      };

      function buildQuizSessionList() {
        if (quizState.customFilterId) {
          const subset = QUIZ_QUESTIONS.filter(q => q.customId === quizState.customFilterId);
          if (subset.length) return subset;
        }
        let pool = quizState.topic === 'all'
          ? [...QUIZ_QUESTIONS]
          : QUIZ_QUESTIONS.filter(q => getQuestionCategory(q) === quizState.topic);
        if (quizState.tier !== 'all' && quizState.topic === 'all') {
          const tierPool = pool.filter(q => q.tier === quizState.tier);
          if (tierPool.length) pool = tierPool;
        }
        if (quizState.quick10 && pool.length > 10) {
          // Fisher-Yates shuffle for a fresh 10-question duel
          const copy = [...pool];
          for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
          }
          return copy.slice(0, 10);
        }
        return pool;
      }

      window.getActiveQuizList = getActiveQuizList = function () {
        if (!Array.isArray(quizState.sessionList) || quizState.sessionList.length === 0) {
          quizState.sessionList = buildQuizSessionList();
        }
        return quizState.sessionList;
      };

      function resetQuizSession() {
        quizState.sessionList = buildQuizSessionList();
        quizState.index = 0;
        quizState.score = 0;
        quizState.selectedOpt = null;
        quizState.finished = false;
        quizState.showQuizSource = state.showCitations;
      }

      const _origOpenQuizForCustom = openQuizForCustom;
      window.openQuizForCustom = openQuizForCustom = function (customId) {
        quizState.topic = 'all';
        quizState.quick10 = false;
        quizState.sessionList = null;
        _origOpenQuizForCustom(customId);
      };

      function getRankInfo(pct) {
        if (pct >= 90) return { title: 'Học giả Di sản', badge: 'Xuất sắc', color: '#8B261D' };
        if (pct >= 75) return { title: 'Am hiểu Sâu sắc', badge: 'Giỏi', color: '#2D6A4F' };
        if (pct >= 50) return { title: 'Người giữ lửa Nếp Việt', badge: 'Khá', color: '#B07D2B' };
        return { title: 'Khám phá Văn hóa Việt', badge: 'Khởi đầu', color: '#3B6E8C' };
      }

      function wrapCanvasText(ctx, text, x, y, maxW, lineH) {
        const words = String(text || '').split(/\s+/);
        let line = '';
        let curY = y;
        for (let n = 0; n < words.length; n++) {
          const test = line ? line + ' ' + words[n] : words[n];
          if (ctx.measureText(test).width > maxW && line) {
            ctx.fillText(line, x, curY);
            line = words[n];
            curY += lineH;
          } else {
            line = test;
          }
        }
        if (line) ctx.fillText(line, x, curY);
        return curY;
      }

      function exportQuizCertPng(recipientName, topicLabel, score, total) {
        const W = 1080, H = 1350;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const pct = total ? Math.round((score / total) * 100) : 0;
        const rank = getRankInfo(pct);
        const safeName = (recipientName || '').trim() || 'Bạn đọc Nếp Việt';

        // 1. Warm Giấy Dó parchment background
        const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
        bgGrad.addColorStop(0, '#FCF8EE');
        bgGrad.addColorStop(0.5, '#F7F0E0');
        bgGrad.addColorStop(1, '#F2E7D1');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle heritage diagonal watermark pattern
        ctx.save();
        ctx.strokeStyle = 'rgba(139, 38, 29, 0.045)';
        ctx.lineWidth = 1.5;
        for (let r = 120; r <= 420; r += 75) {
          ctx.beginPath();
          ctx.arc(W / 2, H / 2 - 20, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        // 2. Traditional double frame + corner ornaments
        ctx.strokeStyle = '#8B261D';
        ctx.lineWidth = 6;
        ctx.strokeRect(46, 46, W - 92, H - 92);
        ctx.strokeStyle = '#C59B43';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(64, 64, W - 128, H - 128);

        const corners = [[64, 64, 1, 1], [W - 64, 64, -1, 1], [64, H - 64, 1, -1], [W - 64, H - 64, -1, -1]];
        ctx.strokeStyle = '#8B261D';
        ctx.lineWidth = 4;
        for (const [cx, cy, dx, dy] of corners) {
          ctx.beginPath();
          ctx.moveTo(cx, cy + dy * 42);
          ctx.lineTo(cx, cy);
          ctx.lineTo(cx + dx * 42, cy);
          ctx.stroke();
        }

        // 3. Header crest
        ctx.textAlign = 'center';
        ctx.fillStyle = '#8B261D';
        ctx.font = '700 24px Georgia, "Times New Roman", serif';
        ctx.fillText('NẾP VIỆT · BÁCH KHOA PHONG TỤC VIỆT NAM', W / 2, 152);

        // Decorative gold divider
        ctx.strokeStyle = '#C59B43';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 190, 178);
        ctx.lineTo(W / 2 + 190, 178);
        ctx.stroke();

        // Main Certificate Title
        ctx.fillStyle = '#2B1810';
        ctx.font = '700 54px Georgia, "Times New Roman", serif';
        ctx.fillText('CHỨNG NHẬN', W / 2, 268);
        ctx.fillStyle = '#8B261D';
        ctx.font = '700 34px Georgia, "Times New Roman", serif';
        ctx.fillText('AM HIỂU DI SẢN VĂN HÓA VIỆT', W / 2, 322);

        // Trân trọng chứng nhận
        ctx.fillStyle = '#6B5B4B';
        ctx.font = 'italic 26px Georgia, "Times New Roman", serif';
        ctx.fillText('Trân trọng ghi nhận bạn đọc', W / 2, 412);

        // Recipient Name
        ctx.fillStyle = '#1E140E';
        ctx.font = '700 56px Georgia, "Times New Roman", serif';
        wrapCanvasText(ctx, safeName, W / 2, 496, 840, 66);

        // Gold underline under name
        ctx.strokeStyle = '#C59B43';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 260, 534);
        ctx.lineTo(W / 2 + 260, 534);
        ctx.stroke();

        // Completion narrative
        ctx.fillStyle = '#4A3B2F';
        ctx.font = '400 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        wrapCanvasText(
          ctx,
          `Đã xuất sắc hoàn thành bài đấu trí kiến thức phong tục tập quán chủ đề “${topicLabel}” trên ứng dụng Nếp Việt.`,
          W / 2, 608, 820, 40
        );

        // Rank Pill
        ctx.fillStyle = rank.color;
        const pillW = 460, pillH = 64, pillX = (W - pillW) / 2, pillY = 716;
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, 32);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`DANH HIỆU: ${rank.title.toUpperCase()}`, W / 2, pillY + 42);

        // 3-Column Metrics Box
        const boxY = 824, boxH = 176, boxX = 110, boxW = W - 220;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.strokeStyle = '#D9C8A9';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 24);
        ctx.fill();
        ctx.stroke();

        const cols = [
          { label: 'KẾT QUẢ ĐẠT ĐƯỢC', value: `${score}/${total} câu` },
          { label: 'TỶ LỆ CHÍNH XÁC', value: `${pct}%` },
          { label: 'XẾP LOẠI', value: rank.badge }
        ];
        const colW = boxW / 3;
        cols.forEach((c, idx) => {
          const cx = boxX + colW * idx + colW / 2;
          if (idx > 0) {
            ctx.strokeStyle = '#E5D8BF';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(boxX + colW * idx, boxY + 32);
            ctx.lineTo(boxX + colW * idx, boxY + boxH - 32);
            ctx.stroke();
          }
          ctx.fillStyle = '#7A6855';
          ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
          ctx.fillText(c.label, cx, boxY + 64);
          ctx.fillStyle = idx === 1 ? '#8B261D' : '#1E140E';
          ctx.font = '700 38px Georgia, "Times New Roman", serif';
          ctx.fillText(c.value, cx, boxY + 124);
        });

        // Date (Solar + Lunar) + Traditional Red Seal Stamp
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const yyyy = now.getFullYear();
        let lunarStr = '';
        if (typeof VNLunar !== 'undefined' && typeof VNLunar.solarToLunar === 'function') {
          try {
            const ln = VNLunar.solarToLunar(now.getDate(), now.getMonth() + 1, yyyy);
            if (ln) lunarStr = ` · Ngày ${ln.day}/${ln.month} Âm lịch`;
          } catch (_) {}
        }

        ctx.textAlign = 'left';
        ctx.fillStyle = '#5B4B3A';
        ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`Ngày cấp: ${dd}/${mm}/${yyyy}${lunarStr}`, 116, 1106);
        ctx.fillStyle = '#7A6855';
        ctx.font = '400 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(`Kho tri thức: ${CUSTOMS.length} Phong tục · ${Object.keys(SOURCES).length} Nguồn học thuật`, 116, 1144);

        // Red traditional seal stamp on bottom right
        const sx = W - 210, sy = 1070, sSize = 104;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(-0.08);
        ctx.strokeStyle = '#A61C1C';
        ctx.lineWidth = 4;
        ctx.strokeRect(0, 0, sSize, sSize);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(6, 6, sSize - 12, sSize - 12);
        ctx.fillStyle = '#A61C1C';
        ctx.textAlign = 'center';
        ctx.font = '700 22px Georgia, "Times New Roman", serif';
        ctx.fillText('NẾP', sSize / 2, 44);
        ctx.fillText('VIỆT', sSize / 2, 76);
        ctx.restore();

        // Footer
        ctx.textAlign = 'center';
        ctx.fillStyle = '#8C7A66';
        ctx.font = '500 19px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('Nếp Việt v13.5.0 · Bách khoa Phong tục Việt Nam · 100% Ngoại tuyến', W / 2, H - 92);

        const fname = `nep-viet-chung-nhan-${quizState.topic || 'tong-hop'}.png`;
        if (canvas.toBlob) {
          canvas.toBlob(blob => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fname;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
          }, 'image/png');
        } else {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = fname;
          a.click();
        }
        window.__lastCertExported = { fname, recipient: safeName, topic: topicLabel, score, total, pct };
        if (typeof showToast === 'function') showToast('Đã tải xuống Chứng nhận Am hiểu Di sản PNG!');
      }
      window.exportQuizCertPng = exportQuizCertPng;

      // Upgrade buildStudyModeBarHtml to reflect all 3 flashcard decks (Customs + Proverbs + Glossary)
      window.buildStudyModeBarHtml = buildStudyModeBarHtml = function () {
        const totalCards = Object.keys(GLOSSARY).length + FOLK_PROVERBS.length + CUSTOMS.length;
        const streak = studyState.dailyData.streak || 0;
        return `
          <div class="ios-segmented w-full mb-2">
            <button type="button" data-study-mode="quiz" class="ios-seg-btn ${studyState.mode === 'quiz' ? 'active' : ''}">Đấu trí (${QUIZ_QUESTIONS.length})</button>
            <button type="button" data-study-mode="flashcard" class="ios-seg-btn ${studyState.mode === 'flashcard' ? 'active' : ''}">Thẻ nhớ (${totalCards})</button>
            <button type="button" data-study-mode="daily" class="ios-seg-btn ${studyState.mode === 'daily' ? 'active' : ''}">Hôm nay${streak > 0 ? ' 🔥' + streak : ''}</button>
          </div>
        `;
      };

      // Upgrade ensureFcDeck for 3 decks + 7 topic filters
      window.ensureFcDeck = ensureFcDeck = function () {
        const deck = studyState.fcDeck;
        let allKeys = [];
        let knownList = studyState.fcKnown;
        if (deck === 'customs') {
          const list = studyState.fcTopic === 'all'
            ? CUSTOMS
            : CUSTOMS.filter(c => c.category === studyState.fcTopic);
          allKeys = list.map(c => c.id);
          knownList = studyState.fcCustomKnown;
        } else if (deck === 'proverbs') {
          const list = studyState.fcTopic === 'all'
            ? FOLK_PROVERBS
            : FOLK_PROVERBS.filter(p => customCatMap[p.customId] === studyState.fcTopic);
          allKeys = list.map(p => p.id || p.verse);
          knownList = studyState.fcProverbKnown;
        } else {
          allKeys = Object.keys(GLOSSARY);
          knownList = studyState.fcKnown;
        }
        const pool = studyState.fcOnlyUnknown
          ? allKeys.filter(k => !knownList.includes(k))
          : allKeys;
        if (pool.length === 0) {
          studyState.fcKeys = [...allKeys];
          studyState.fcOnlyUnknown = false;
        } else if (studyState.fcKeys.length !== pool.length || !studyState.fcKeys.every(k => pool.includes(k))) {
          studyState.fcKeys = [...pool];
          studyState.fcIndex = 0;
        }
        if (studyState.fcIndex >= studyState.fcKeys.length) studyState.fcIndex = 0;
      };

      // Default to 'customs' deck or keep user's selection
      window.renderFlashcardMode = renderFlashcardMode = function () {
        ensureFcDeck();
        const deck = studyState.fcDeck;
        const isCustoms = deck === 'customs';
        const isProv = deck === 'proverbs';
        const totalCustoms = CUSTOMS.length;
        const totalProverbs = FOLK_PROVERBS.length;
        const totalTerms = Object.keys(GLOSSARY).length;

        let filteredPoolLen = totalTerms;
        let knownList = studyState.fcKnown;
        let knownCount = 0;
        if (isCustoms) {
          const list = studyState.fcTopic === 'all' ? CUSTOMS : CUSTOMS.filter(c => c.category === studyState.fcTopic);
          filteredPoolLen = list.length;
          knownList = studyState.fcCustomKnown;
          knownCount = list.filter(c => knownList.includes(c.id)).length;
        } else if (isProv) {
          const list = studyState.fcTopic === 'all' ? FOLK_PROVERBS : FOLK_PROVERBS.filter(p => customCatMap[p.customId] === studyState.fcTopic);
          filteredPoolLen = list.length;
          knownList = studyState.fcProverbKnown;
          knownCount = list.filter(p => knownList.includes(p.id || p.verse)).length;
        } else {
          knownCount = knownList.filter(k => GLOSSARY[k]).length;
        }

        const knownPct = filteredPoolLen ? Math.round((knownCount / filteredPoolLen) * 100) : 0;
        const activeKey = studyState.fcKeys[studyState.fcIndex];
        const isKnown = knownList.includes(activeKey);

        let frontHtml = '';
        let backHtml = '';
        if (isCustoms) {
          const custom = CUSTOMS.find(c => c.id === activeKey) || CUSTOMS[0];
          const photo = custom && CUSTOM_PHOTOS[custom.id];
          const catLabel = (TOPIC_DEFS.find(t => t.id === (custom && custom.category)) || {}).label || 'Phong tục Việt';
          const steps = (custom && custom.ritualSteps || []).slice(0, 2);
          frontHtml = `
            ${photo && photo.src ? `<img src="${photo.src}" alt="${escapeHtml(custom.title)}" class="w-full h-28 object-cover rounded-xl mb-2.5" style="border: 0.5px solid var(--ios-separator);" />` : ''}
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-1" style="color: var(--ios-tint);">${escapeHtml(catLabel)} · ${escapeHtml(custom.lunarTime || '')}</span>
            <div class="editorial-serif text-[21px] font-bold leading-snug" style="color: var(--ios-label);">${escapeHtml(custom.title)}</div>
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để xem tóm tắt & nghi thức</span></span>
          `;
          backHtml = `
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-1" style="color: var(--ios-jade);">${escapeHtml(custom.title)}</span>
            <p class="text-[13.5px] leading-relaxed m-0 mb-2" style="color: var(--ios-label);">${escapeHtml(custom.summary || '')}</p>
            ${steps.length ? `<ul class="text-left text-[12px] space-y-1 pl-4 m-0 mb-2 list-disc" style="color: var(--ios-secondary);">${steps.map(st => `<li>${escapeHtml(st)}</li>`).join('')}</ul>` : ''}
            <div class="mt-2"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${custom.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài đầy đủ →</span></button></div>
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để quay lại mặt trước</span></span>
          `;
        } else if (isProv) {
          const prov = FOLK_PROVERBS.find(p => (p.id || p.verse) === activeKey) || FOLK_PROVERBS[0];
          const linkedCustom = prov && CUSTOMS.find(c => c.id === prov.customId);
          frontHtml = `
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-tint);">${escapeHtml((prov && prov.type) || 'Ca dao')} · ${escapeHtml((prov && prov.region) || 'Toàn quốc')}</span>
            <div class="fc-proverb-verse">“${escapeHtml((prov && prov.verse) || '')}”</div>
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để xem ý nghĩa & phong tục</span></span>
          `;
          backHtml = `
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-1.5" style="color: var(--ios-jade);">${escapeHtml(linkedCustom ? linkedCustom.title : 'Ý nghĩa dân gian')}</span>
            <p class="text-[14.5px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml((prov && prov.meaning) || '')}</p>
            ${linkedCustom ? `<div class="mt-3"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${linkedCustom.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài: ${escapeHtml(linkedCustom.title)} →</span></button></div>` : ''}
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để quay lại câu ca dao</span></span>
          `;
        } else {
          const entry = GLOSSARY[activeKey];
          const def = typeof entry === 'string' ? entry : ((entry && entry.def) || '');
          const tag = (entry && typeof entry === 'object' && entry.tag) ? entry.tag : 'Thuật ngữ văn hóa Việt';
          frontHtml = `
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-tint);">${escapeHtml(tag)}</span>
            <div class="editorial-serif text-[26px] font-bold leading-snug" style="color: var(--ios-label);">${escapeHtml(activeKey)}</div>
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để xem giải nghĩa</span></span>
          `;
          backHtml = `
            <span class="text-[11px] font-semibold uppercase tracking-widest mb-2" style="color: var(--ios-jade);">${escapeHtml(activeKey)}</span>
            <p class="text-[15px] leading-relaxed m-0" style="color: var(--ios-label);">${escapeHtml(def)}</p>
            <span class="fc-flip-hint"><i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i><span>Chạm để quay lại mặt trước</span></span>
          `;
        }

        const fcTopicBarHtml = (isCustoms || isProv) ? `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Lọc thẻ theo chủ đề">
            ${TOPIC_DEFS.map(t => {
              const active = studyState.fcTopic === t.id;
              const cnt = isCustoms
                ? (t.id === 'all' ? totalCustoms : CUSTOMS.filter(c => c.category === t.id).length)
                : (t.id === 'all' ? totalProverbs : FOLK_PROVERBS.filter(p => customCatMap[p.customId] === t.id).length);
              return `<button type="button" data-fc-topic="${t.id}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition" style="background: ${active ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${t.label} (${cnt})</button>`;
            }).join('')}
          </div>
        ` : '';

        quizProgressLabelEl.textContent = `Thẻ ${studyState.fcIndex + 1}/${studyState.fcKeys.length}`;
        quizBodyEl.innerHTML = `
          ${buildStudyModeBarHtml()}
          <div class="fc-deck-switch mb-2" role="tablist" aria-label="Chọn bộ thẻ ghi nhớ">
            <button type="button" data-fc-deck="customs" class="fc-deck-btn ${isCustoms ? 'active' : ''}">Phong tục (${totalCustoms})</button>
            <button type="button" data-fc-deck="proverbs" class="fc-deck-btn ${isProv ? 'active' : ''}">Ca dao (${totalProverbs})</button>
            <button type="button" data-fc-deck="glossary" class="fc-deck-btn ${!isCustoms && !isProv ? 'active' : ''}">Thuật ngữ (${totalTerms})</button>
          </div>
          ${fcTopicBarHtml}
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-semibold whitespace-nowrap tabular-nums" style="color: var(--ios-jade);">${knownCount}/${filteredPoolLen} đã thuộc</span>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" id="btn-fc-filter-unknown" class="px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition"
                  style="background: ${studyState.fcOnlyUnknown ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${studyState.fcOnlyUnknown ? '#fff' : 'var(--ios-label)'};">
                  ${studyState.fcOnlyUnknown ? 'Đang lọc' : 'Chưa thuộc'}
                </button>
                <button type="button" id="btn-fc-shuffle" class="px-2.5 py-1 rounded-full font-medium whitespace-nowrap transition" style="background: var(--ios-fill); color: var(--ios-label);">Trộn thẻ</button>
              </div>
            </div>
            <div class="fc-progress-track" aria-hidden="true"><div class="fc-progress-fill" style="width: ${knownPct}%;"></div></div>
          </div>

          <div class="fc-deck-wrap">
            <div class="fc-scene" id="fc-flip-area" role="button" tabindex="0" aria-label="Chạm để lật thẻ ghi nhớ">
              <div class="fc-card ${studyState.fcFlipped ? 'flipped' : ''}">
                <div class="fc-face fc-front">${frontHtml}</div>
                <div class="fc-face fc-back">${backHtml}</div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2 pt-1">
            <button type="button" id="btn-fc-prev" class="py-2 rounded-xl text-xs font-semibold whitespace-nowrap" style="background: var(--ios-fill); color: var(--ios-label);">← Trước</button>
            <button type="button" id="btn-fc-mark-known" class="py-2 rounded-xl text-xs font-semibold text-white whitespace-nowrap" style="background: ${isKnown ? 'var(--ios-jade)' : 'var(--ios-tint)'};">
              ${isKnown ? 'Đã thuộc ✓' : 'Đánh dấu thuộc'}
            </button>
            <button type="button" id="btn-fc-next" class="py-2 rounded-xl text-xs font-semibold whitespace-nowrap" style="background: var(--ios-fill); color: var(--ios-label);">Sau →</button>
          </div>
          <div class="fc-kbd-hint">
            <span><kbd>Space</kbd>Lật thẻ</span>
            <span><kbd>←</kbd><kbd>→</kbd>Đổi thẻ</span>
            <span><kbd>K</kbd>Đã thuộc</span>
          </div>
        `;
        safeCreateIcons();
      };

      // Upgrade renderQuiz for Topic Arena + Quick-10 Duel + Certificate PNG export
      window.renderQuiz = renderQuiz = function () {
        if (typeof studyState !== 'undefined') {
          if (studyState.mode === 'flashcard') { renderFlashcardMode(); return; }
          if (studyState.mode === 'daily') { renderDailyChallengeMode(); return; }
        }
        const activeList = getActiveQuizList();
        const topicObj = TOPIC_DEFS.find(t => t.id === quizState.topic) || TOPIC_DEFS[0];
        const recs = loadQuizRecords();
        const topicRec = recs[quizState.topic];

        const topicBarHtml = `
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2 text-xs">
              <div class="flex items-center gap-1.5">
                <button type="button" data-quiz-quick="1" class="px-2.5 py-1 rounded-full font-semibold transition" style="background: ${quizState.quick10 ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color: ${quizState.quick10 ? '#fff' : 'var(--ios-label)'};">Đấu trí 10 câu</button>
                <button type="button" data-quiz-quick="0" class="px-2.5 py-1 rounded-full font-semibold transition" style="background: ${!quizState.quick10 ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${!quizState.quick10 ? '#fff' : 'var(--ios-label)'};">Đủ bộ</button>
              </div>
              ${topicRec ? `<span class="text-[11px] font-semibold" style="color: var(--ios-jade);">Kỷ lục: ${topicRec.bestScore}/${topicRec.total} (${topicRec.pct}%)</span>` : `<span class="text-[11px]" style="color: var(--ios-secondary);">Chọn chủ đề đấu trí</span>`}
            </div>
            <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Lọc câu hỏi theo chủ đề">
              ${TOPIC_DEFS.map(t => {
                const active = quizState.topic === t.id;
                const cnt = t.id === 'all' ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter(q => getQuestionCategory(q) === t.id).length;
                return `<button type="button" data-quiz-topic="${t.id}" class="shrink-0 px-3 py-1 rounded-full text-xs font-medium transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#FFFFFF' : 'var(--ios-label)'};">${t.label} (${cnt})</button>`;
              }).join('')}
            </div>
          </div>
        `;

        if (quizState.finished) {
          saveQuizRecord(quizState.topic, quizState.score, activeList.length);
          const pct = activeList.length ? Math.round((quizState.score / activeList.length) * 100) : 0;
          const rank = getRankInfo(pct);
          const savedName = loadCertName();
          const certTopicLabel = quizState.customFilterId
            ? ((CUSTOMS.find(c => c.id === quizState.customFilterId) || {}).title || topicObj.label)
            : (quizState.topic === 'all' ? 'Toàn tập 120 Phong tục Việt' : topicObj.label);

          quizProgressLabelEl.textContent = 'Hoàn thành';
          quizBodyEl.innerHTML = `
            ${buildStudyModeBarHtml()}
            ${topicBarHtml}
            <div class="ios-group p-5 text-center space-y-3">
              <div class="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                <i data-lucide="trophy" class="w-7 h-7"></i>
              </div>
              <div class="inline-block px-3 py-0.5 rounded-full text-[11.5px] font-bold text-white" style="background: ${rank.color};">${rank.title}</div>
              <div class="text-[22px] font-bold">Bạn đạt ${quizState.score}/${activeList.length} câu (${pct}%)</div>
              <p class="text-xs m-0" style="color: var(--ios-secondary);">
                Chủ đề: <strong>${escapeHtml(certTopicLabel)}</strong> · ${pct >= 75 ? 'Am hiểu sâu sắc về phong tục tập quán và di sản Việt Nam!' : 'Hãy thử thêm vòng mới hoặc ôn thẻ nhớ để nâng cao danh hiệu.'}
              </p>
              <div class="pt-2 text-left space-y-2" style="border-top: 0.5px solid var(--ios-separator);">
                <label for="cert-name-input" class="block text-xs font-semibold" style="color: var(--ios-secondary);">Tên in trên Chứng nhận PNG (tùy chọn)</label>
                <input id="cert-name-input" type="text" value="${escapeHtml(savedName)}" placeholder="VD: Nguyễn Minh Anh" class="w-full px-3 py-2 rounded-xl text-sm" style="background: var(--ios-fill); color: var(--ios-label); border: 0.5px solid var(--ios-separator);" />
                <div class="grid grid-cols-2 gap-2 pt-1">
                  <button type="button" id="btn-export-cert-png" class="py-2.5 px-3 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5" style="background: var(--ios-jade);">
                    <i data-lucide="award" class="w-4 h-4"></i>
                    <span>Tải Chứng nhận PNG</span>
                  </button>
                  <button type="button" id="btn-quiz-restart" class="py-2.5 px-3 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5" style="background: var(--ios-tint);">
                    <i data-lucide="rotate-cw" class="w-4 h-4"></i>
                    <span>Đấu vòng mới</span>
                  </button>
                </div>
              </div>
            </div>
          `;
          safeCreateIcons();
          return;
        }

        const item = activeList[quizState.index] || activeList[0];
        const src = SOURCES[item.sourceId];
        const linkedCustom = item && item.customId ? CUSTOMS.find(c => c.id === item.customId) : null;
        const filterCustom = quizState.customFilterId ? CUSTOMS.find(c => c.id === quizState.customFilterId) : null;
        const filterBannerHtml = filterCustom ? `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
            <span class="truncate font-semibold">Đang ôn riêng: ${escapeHtml(filterCustom.title)}</span>
            <button type="button" id="btn-quiz-clear-custom" class="shrink-0 font-bold underline">Xem đủ ${QUIZ_QUESTIONS.length} câu</button>
          </div>
        ` : '';
        const answered = quizState.selectedOpt !== null;
        quizProgressLabelEl.textContent = `Câu ${quizState.index + 1}/${activeList.length}`;

        quizBodyEl.innerHTML = `
          ${buildStudyModeBarHtml()}
          ${filterBannerHtml || topicBarHtml}
          <div class="w-full h-1.5 rounded-full overflow-hidden" style="background: var(--ios-fill);">
            <div class="h-full rounded-full transition-all" style="width: ${((quizState.index + (answered ? 1 : 0)) / activeList.length) * 100}%; background: var(--ios-jade);"></div>
          </div>
          ${item.photoId && CUSTOM_PHOTOS[item.photoId] && CUSTOM_PHOTOS[item.photoId].src ? `
            <div class="rounded-xl overflow-hidden" style="border: 1px solid var(--ios-separator);">
              <img src="${CUSTOM_PHOTOS[item.photoId].src}" alt="Ảnh nhận diện di sản" class="w-full h-44 object-cover block" />
            </div>
          ` : ''}
          <div class="text-[16.5px] font-semibold leading-snug">${item.q}</div>
          <div class="space-y-2">
            ${item.options.map((opt, i) => {
              let cls = 'quiz-opt';
              if (answered) {
                if (i === item.answer) cls += ' correct';
                else if (i === quizState.selectedOpt) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-quiz-opt="${i}" ${answered ? 'disabled' : ''}>
                  <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0" style="background: var(--ios-fill);">${String.fromCharCode(65 + i)}</span>
                  <span class="flex-1">${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${answered ? `
            <div class="ios-group p-3.5 space-y-2">
              <div class="text-xs font-semibold" style="color: ${quizState.selectedOpt === item.answer ? 'var(--ios-jade)' : 'var(--ios-tint)'};">
                ${quizState.selectedOpt === item.answer ? 'Chính xác!' : 'Chưa đúng — Đáp án đúng là ' + String.fromCharCode(65 + item.answer)}
              </div>
              <p class="text-[13.5px] leading-relaxed m-0">${item.explain}</p>
              ${linkedCustom ? `<div class="pt-1"><button type="button" class="quiz-link-btn" data-quiz-open-custom="${linkedCustom.id}"><i data-lucide="book-open" class="w-3.5 h-3.5"></i><span>Đọc bài liên quan: ${escapeHtml(linkedCustom.title)} →</span></button></div>` : ''}
              ${src ? `
                <div class="pt-2 flex items-center justify-between" style="border-top: 0.5px solid var(--ios-separator);">
                  <span class="text-xs" style="color: var(--ios-secondary);">Trích dẫn nguồn đáp án</span>
                  <button type="button" id="btn-quiz-toggle-src" class="text-xs font-semibold" style="color: var(--ios-tint);">${quizState.showQuizSource ? 'Ẩn nguồn' : 'Hiện nguồn'}</button>
                </div>
                ${quizState.showQuizSource ? `<div class="text-xs p-2.5 rounded-lg" style="background: var(--ios-fill); color: var(--ios-secondary);"><strong>${escapeHtml(src.shortTitle)}</strong> — ${escapeHtml(src.summary || '')}</div>` : ''}
              ` : ''}
            </div>
            <button type="button" id="btn-quiz-next" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style="background: var(--ios-tint);">
              ${quizState.index < activeList.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả & Nhận Chứng nhận →'}
            </button>
          ` : ''}
        `;
        safeCreateIcons();
      };

      // Capture-phase listener for new Wave R controls so they cleanly override/extend base handlers
      quizBodyEl.addEventListener('click', e => {
        const topicBtn = e.target.closest('[data-quiz-topic]');
        if (topicBtn) {
          e.stopPropagation();
          quizState.customFilterId = null;
          quizState.topic = topicBtn.dataset.quizTopic;
          resetQuizSession();
          renderQuiz();
          return;
        }
        const quickBtn = e.target.closest('[data-quiz-quick]');
        if (quickBtn) {
          e.stopPropagation();
          quizState.quick10 = quickBtn.dataset.quizQuick === '1';
          resetQuizSession();
          renderQuiz();
          return;
        }
        if (e.target.closest('#btn-quiz-restart')) {
          e.stopPropagation();
          resetQuizSession();
          renderQuiz();
          return;
        }
        if (e.target.closest('#btn-quiz-clear-custom')) {
          e.stopPropagation();
          quizState.customFilterId = null;
          resetQuizSession();
          renderQuiz();
          return;
        }
        if (e.target.closest('#btn-export-cert-png')) {
          e.stopPropagation();
          const inp = document.getElementById('cert-name-input');
          const nameVal = inp ? inp.value : loadCertName();
          saveCertName(nameVal);
          const activeList = getActiveQuizList();
          const topicObj = TOPIC_DEFS.find(t => t.id === quizState.topic) || TOPIC_DEFS[0];
          const certTopicLabel = quizState.customFilterId
            ? ((CUSTOMS.find(c => c.id === quizState.customFilterId) || {}).title || topicObj.label)
            : (quizState.topic === 'all' ? 'Toàn tập 120 Phong tục Việt' : topicObj.label);
          exportQuizCertPng(nameVal, certTopicLabel, quizState.score, activeList.length);
          return;
        }
        const fcTopicBtn = e.target.closest('[data-fc-topic]');
        if (fcTopicBtn) {
          e.stopPropagation();
          studyState.fcTopic = fcTopicBtn.dataset.fcTopic;
          studyState.fcKeys = [];
          studyState.fcIndex = 0;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
        const fcDeckBtn = e.target.closest('[data-fc-deck]');
        if (fcDeckBtn) {
          e.stopPropagation();
          studyState.fcDeck = fcDeckBtn.dataset.fcDeck;
          studyState.fcKeys = [];
          studyState.fcIndex = 0;
          studyState.fcFlipped = false;
          renderFlashcardMode();
          return;
        }
        if (e.target.closest('#btn-fc-mark-known') && studyState.fcDeck === 'customs') {
          e.stopPropagation();
          const key = studyState.fcKeys[studyState.fcIndex];
          if (key) {
            const idx = studyState.fcCustomKnown.indexOf(key);
            if (idx >= 0) studyState.fcCustomKnown.splice(idx, 1);
            else studyState.fcCustomKnown.push(key);
            saveStudyState();
            renderFlashcardMode();
          }
          return;
        }
      }, true);
    })();

  

    /* === ĐỢT S (v13.5.0): BẢN ĐỒ LỄ HỘI 4 MÙA & GỢI Ý "THÁNG NÀY CÓ GÌ?" === */
    (function initWaveSSeasonAtlas() {
      const LUNAR_MONTH_NAMES = [
        '', 'Tháng Giêng', 'Tháng Hai', 'Tháng Ba', 'Tháng Tư',
        'Tháng Năm', 'Tháng Sáu', 'Tháng Bảy', 'Tháng Tám',
        'Tháng Chín', 'Tháng Mười', 'Tháng Một', 'Tháng Chạp'
      ];

      const SEASON_META = [
        { id: 'xuan', name: 'Mùa Xuân', months: 'Tháng 1 – 3 ÂL', color: '#B83B2A', desc: 'Mùa trẩy hội du xuân, khai ấn, cầu mùa và hành hương về cội nguồn.' },
        { id: 'ha',   name: 'Mùa Hạ',   months: 'Tháng 4 – 6 ÂL', color: '#2D6A4F', desc: 'Mùa lễ vía Bà, Hội Gióng, Tết Đoan Ngọ và cầu mưa vùng cao.' },
        { id: 'thu',  name: 'Mùa Thu',  months: 'Tháng 7 – 9 ÂL', color: '#B07D2B', desc: 'Mùa Vu Lan báo hiếu, Tết Trung Thu đoàn viên và đại lễ Katê của người Chăm.' },
        { id: 'dong', name: 'Mùa Đông', months: 'Tháng 10 – 12 ÂL', color: '#3B6E8C', desc: 'Mùa mừng lúa mới, đua ghe Ngo Khmer, Cấp sắc, tạ đất và tiễn Táo Quân.' }
      ];

      const REGION_FILTERS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'bac', label: 'Bắc Bộ' },
        { id: 'trung', label: 'Trung Bộ' },
        { id: 'nam', label: 'Nam Bộ' },
        { id: 'tay-nguyen', label: 'Tây Nguyên' }
      ];

      // 32 lễ hội & tiết lễ tiêu biểu phủ kín 12 tháng Âm lịch & 4 mùa
      const SEASONAL_FESTIVAL_ATLAS = [
        // MÙA XUÂN (Tháng 1 - 3 ÂL)
        { id: 'fest-tet-nguyen-dan', title: 'Tết Nguyên Đán cổ truyền', lDay: 1, lMonth: 1, dateLabel: 'Mùng 1 – 3 tháng Giêng', season: 'xuan', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-nguyen-dan', summary: 'Đại lễ lớn nhất năm: Giao thừa, xông đất, chúc Tết và sum vầy gia tộc.' },
        { id: 'fest-xong-dat', title: 'Tục Xông đất & Mừng tuổi', lDay: 1, lMonth: 1, dateLabel: 'Sáng mùng 1 Tết', season: 'xuan', region: 'all', regionLabel: 'Toàn quốc', customId: 'tuc-xong-dat-mung-tuoi', summary: 'Đón vị khách đầu tiên mang vía lành và trao phong bao lì xì chúc phúc.' },
        { id: 'fest-khai-but', title: 'Khai bút & Xin chữ đầu xuân', lDay: 2, lMonth: 1, dateLabel: 'Mùng 1 – 6 tháng Giêng', season: 'xuan', region: 'bac', regionLabel: 'Bắc Bộ · Toàn quốc', customId: 'khai-but-xin-chu', summary: 'Nét đẹp trọng chữ nghĩa, khai bút đầu năm và xin chữ ông đồ.' },
        { id: 'fest-gau-tao', title: 'Lễ hội Gầu Tào người Mông', lDay: 4, lMonth: 1, dateLabel: 'Mùng 1 – 15 tháng Giêng', season: 'xuan', region: 'bac', regionLabel: 'Tây Bắc · Bắc Bộ', customId: 'le-hoi-gau-tao-nguoi-mong', summary: 'Dựng cây nêu, thổi khèn Mông cầu phúc – cầu mệnh giữa mùa hoa mận trắng.' },
        { id: 'fest-chua-huong', title: 'Lễ hội Chùa Hương (Hương Sơn)', lDay: 6, lMonth: 1, dateLabel: 'Mùng 6/1 – hết tháng 3 ÂL', season: 'xuan', region: 'bac', regionLabel: 'Hà Nội · Bắc Bộ', customId: 'le-hoi-chua-huong', summary: 'Chèo đò Suối Yến trẩy hội xuân và chiêm bái Nam thiên đệ nhất động.' },
        { id: 'fest-long-tong', title: 'Lễ hội Lồng Tồng (Xuống đồng)', lDay: 8, lMonth: 1, dateLabel: 'Mùng 4 – 15 tháng Giêng', season: 'xuan', region: 'bac', regionLabel: 'Việt Bắc · Bắc Bộ', customId: 'le-hoi-long-tong-tay-nung', summary: 'Nghi lễ xuống đồng cầu mùa và hội tung còn rộn ràng của người Tày – Nùng.' },
        { id: 'fest-hat-xoan', title: 'Hội Hát Xoan cửa đình Phú Thọ', lDay: 10, lMonth: 1, dateLabel: 'Đầu tháng Giêng ÂL', season: 'xuan', region: 'bac', regionLabel: 'Phú Thọ · Bắc Bộ', customId: 'hat-xoan-phu-tho', summary: 'Di sản UNESCO hát cửa đình đầu xuân tại 4 phường Xoan gốc Đất Tổ.' },
        { id: 'fest-quan-ho', title: 'Hội Lim & Hát Quan họ Bắc Ninh', lDay: 13, lMonth: 1, dateLabel: '12 – 13 tháng Giêng', season: 'xuan', region: 'bac', regionLabel: 'Bắc Ninh · Bắc Bộ', customId: 'quan-ho-bac-ninh', summary: 'Liền anh liền chị hát đối đáp trên thuyền rồng và giao duyên kết chạ.' },
        { id: 'fest-den-tran', title: 'Lễ hội Đền Trần & Khai ấn', lDay: 14, lMonth: 1, dateLabel: 'Đêm 14 rạng sáng 15/1 ÂL', season: 'xuan', region: 'bac', regionLabel: 'Nam Định xưa · Bắc Bộ', customId: 'le-hoi-den-tran-khai-an', summary: 'Nghi thức Khai ấn giờ Tý và lời răn "Tích phúc vô cương" triều Trần.' },
        { id: 'fest-nguyen-tieu', title: 'Tết Nguyên Tiêu (Rằm tháng Giêng)', lDay: 15, lMonth: 1, dateLabel: '15 tháng Giêng ÂL', season: 'xuan', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-nguyen-tieu', summary: 'Đêm trăng tròn đầu tiên của năm mới, lễ chùa cầu an và cúng gia tiên.' },
        { id: 'fest-dinh-lang', title: 'Lễ hội Đình làng & Đấu vật xuân', lDay: 12, lMonth: 2, dateLabel: 'Tháng Giêng – Tháng Hai', season: 'xuan', region: 'bac', regionLabel: 'Bắc Bộ · Toàn quốc', customId: 'le-hoi-dinh-lang', summary: 'Rước kiệu Thành hoàng, hội vật đầu xuân, kéo co và múa rối nước thủy đình.' },
        { id: 'fest-cau-ngu', title: 'Lễ hội Cầu Ngư & Hò Bả trạo', lDay: 16, lMonth: 2, dateLabel: 'Tháng Hai – Tháng Ba ÂL', season: 'xuan', region: 'trung', regionLabel: 'Duyên hải Trung Bộ', customId: 'le-hoi-cau-ngu-ca-ong', summary: 'Lễ Nghinh Ông ra khơi và diễn xướng Hò Bả trạo cầu mùa biển bình an.' },
        { id: 'fest-dua-voi', title: 'Lễ cúng Sức khỏe & Hội voi Buôn Đôn', lDay: 12, lMonth: 2, dateLabel: 'Tháng 3 Dương lịch (Tháng 2 ÂL)', season: 'xuan', region: 'tay-nguyen', regionLabel: 'Đắk Lắk · Tây Nguyên', customId: 'le-hoi-dua-voi-buon-don', summary: 'Nghi thức cúng sức khỏe cho voi nhà và tôn vinh mối gắn bó người – voi.' },
        { id: 'fest-han-thuc', title: 'Tết Hàn Thực (Bánh trôi – Bánh chay)', lDay: 3, lMonth: 3, dateLabel: 'Mùng 3 tháng Ba ÂL', season: 'xuan', region: 'bac', regionLabel: 'Bắc Bộ · Toàn quốc', customId: 'tet-han-thuc', summary: 'Cả nhà quây quần nặn bánh trôi, bánh chay dâng cúng gia tiên.' },
        { id: 'fest-thanh-minh', title: 'Tiết Thanh Minh & Tảo mộ', lDay: 5, lMonth: 3, dateLabel: 'Đầu tháng 4 DL (Tháng 3 ÂL)', season: 'xuan', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-thanh-minh', summary: 'Dọn cỏ, đắp mộ tổ tiên, dâng hương hoa tưởng nhớ cội nguồn.' },
        { id: 'fest-hung-vuong', title: 'Giỗ Tổ Hùng Vương (10/3 ÂL)', lDay: 10, lMonth: 3, dateLabel: 'Mùng 10 tháng Ba ÂL', season: 'xuan', region: 'bac', regionLabel: 'Phú Thọ · Toàn quốc', customId: 'tin-nguong-hung-vuong', summary: 'Quốc lễ hướng về núi Nghĩa Lĩnh — Di sản văn hóa phi vật thể UNESCO.' },
        { id: 'fest-hoang-sa', title: 'Lễ Khao lề thế lính Hoàng Sa', lDay: 18, lMonth: 3, dateLabel: '18 – 20 tháng Ba ÂL', season: 'xuan', region: 'trung', regionLabel: 'Lý Sơn · Trung Bộ', customId: 'le-khao-le-the-linh-hoang-sa', summary: 'Tri ân hùng binh đội Hoàng Sa kiêm quản Bắc Hải và thả thuyền mô hình ra biển.' },
        { id: 'fest-khau-vai', title: 'Chợ tình Khâu Vai (Phong lưu)', lDay: 27, lMonth: 3, dateLabel: '27 tháng Ba ÂL', season: 'xuan', region: 'bac', regionLabel: 'Cao nguyên đá · Bắc Bộ', customId: 'le-hoi-cho-tinh-khau-vai', summary: 'Phiên chợ nhân văn mỗi năm họp một lần của đồng bào vùng cao Đông Bắc.' },
        // MÙA HẠ (Tháng 4 - 6 ÂL)
        { id: 'fest-chol-chnam', title: 'Tết Chôl Chnăm Thmây (Khmer)', lDay: 14, lMonth: 3, dateLabel: '14 – 16/4 Dương lịch', season: 'ha', region: 'nam', regionLabel: 'Tây Nam Bộ', customId: 'chol-chnam-thmay-khmer', summary: 'Đón năm mới Khmer với nghi lễ đắp núi cát, tắm Phật và múa Lâm-thôn.' },
        { id: 'fest-hoi-giong', title: 'Hội Gióng đền Phù Đổng', lDay: 9, lMonth: 4, dateLabel: 'Mùng 9 tháng Tư ÂL', season: 'ha', region: 'bac', regionLabel: 'Hà Nội · Bắc Bộ', customId: 'le-hoi-giong-phu-dong', summary: 'Di sản UNESCO tái hiện huyền tích Thánh Gióng với cờ lệnh và trận đồ dân gian.' },
        { id: 'fest-ba-chua-xu', title: 'Lễ hội Vía Bà Chúa Xứ núi Sam', lDay: 23, lMonth: 4, dateLabel: '22 – 27 tháng Tư ÂL', season: 'ha', region: 'nam', regionLabel: 'An Giang · Nam Bộ', customId: 'le-hoi-ba-chua-xu-nui-sam', summary: 'Di sản UNESCO (2024) hội tụ giao thoa văn hóa Việt – Khmer – Chăm – Hoa.' },
        { id: 'fest-doan-ngo', title: 'Tết Đoan Ngọ (Mùng 5/5 ÂL)', lDay: 5, lMonth: 5, dateLabel: 'Mùng 5 tháng Năm ÂL', season: 'ha', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-doan-ngo', summary: 'Ăn cơm rượu nếp, vải mận, bánh ú tro và hái lá thuốc giờ Ngọ.' },
        { id: 'fest-khu-cu-te', title: 'Tết Khu Cù Tê người Hà Nhì', lDay: 15, lMonth: 6, dateLabel: 'Tháng Sáu Âm lịch', season: 'ha', region: 'bac', regionLabel: 'Y Tý · Tây Bắc', customId: 'tet-khu-cu-te-ha-nhi', summary: 'Tết mùa hè cầu mùa màng xanh tốt với trò đánh đu dây trên ruộng bậc thang.' },
        // MÙA THU (Tháng 7 - 9 ÂL)
        { id: 'fest-vu-lan', title: 'Lễ Vu Lan báo hiếu (Rằm tháng 7)', lDay: 15, lMonth: 7, dateLabel: '15 tháng Bảy ÂL', season: 'thu', region: 'all', regionLabel: 'Toàn quốc', customId: 'le-vu-lan-ram-thang-bay', summary: 'Nghi thức bông hồng cài áo, thả hoa đăng và tưởng nhớ công ơn sinh thành.' },
        { id: 'fest-tho-mau', title: 'Tiệc Tháng Tám & Thờ Mẫu Tam phủ', lDay: 20, lMonth: 8, dateLabel: 'Tháng Tám Âm lịch', season: 'thu', region: 'bac', regionLabel: 'Bắc Bộ · Trung Bộ', customId: 'tin-nguong-tho-mau', summary: 'Mùa lễ tiệc Cha – tiệc Mẫu cùng nghệ thuật hát Chầu văn (Di sản UNESCO).' },
        { id: 'fest-trung-thu', title: 'Tết Trung Thu (Tết Đoàn viên)', lDay: 15, lMonth: 8, dateLabel: '15 tháng Tám ÂL', season: 'thu', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-trung-thu', summary: 'Phá cỗ trông trăng, rước đèn ông sao, bánh nướng bánh dẻo và múa lân.' },
        { id: 'fest-kate', title: 'Đại lễ Katê của người Chăm', lDay: 1, lMonth: 9, dateLabel: 'Đầu tháng 7 Chăm (Tháng 9 ÂL)', season: 'thu', region: 'trung', regionLabel: 'Ninh Thuận – Bình Thuận', customId: 'le-hoi-kate-nguoi-cham', summary: 'Lễ rước y trang, mở cửa tháp cổ Pô Klong Garai cùng tiếng trống Paranưng.' },
        // MÙA ĐÔNG (Tháng 10 - 12 ÂL)
        { id: 'fest-com-moi', title: 'Tết Hạ Nguyên & Lễ Cơm mới', lDay: 15, lMonth: 10, dateLabel: '10 – 15 tháng Mười ÂL', season: 'dong', region: 'all', regionLabel: 'Toàn quốc', customId: 'tet-ha-nguyen-com-moi', summary: 'Dâng bát cơm gạo nếp mới và cốm thơm tạ ơn trời đất sau vụ thu hoạch.' },
        { id: 'fest-ghe-ngo', title: 'Lễ hội Oóc Om Bóc & Đua ghe Ngo', lDay: 15, lMonth: 10, dateLabel: 'Rằm tháng Mười ÂL', season: 'dong', region: 'nam', regionLabel: 'Tây Nam Bộ', customId: 'le-hoi-dua-ghe-ngo-khmer', summary: 'Cúng Trăng đút cốm dẹp và giải đua ghe Ngo rẽ sóng hào hùng của người Khmer.' },
        { id: 'fest-lua-moi-xodang', title: 'Lễ Mừng lúa mới (Káp Ka) Xơ Đăng', lDay: 15, lMonth: 11, dateLabel: 'Tháng 11 Âm lịch', season: 'dong', region: 'tay-nguyen', regionLabel: 'Kon Tum · Tây Nguyên', customId: 'le-mung-lua-moi-xo-dang', summary: 'Quây quần bên nhà rông, tiếng cồng chiêng và ghè rượu cần mừng mùa no ấm.' },
        { id: 'fest-cap-sac', title: 'Lễ Cấp sắc người Dao', lDay: 10, lMonth: 12, dateLabel: 'Tháng 11 – Chạp ÂL', season: 'dong', region: 'bac', regionLabel: 'Vùng cao phía Bắc', customId: 'le-cap-sac-nguoi-dao', summary: 'Nghi lễ trưởng thành 3 – 7 – 12 đèn thiêng liêng mùa nông nhàn.' },
        { id: 'fest-ong-tao', title: 'Lễ cúng Ông Công Ông Táo & Tạ đất', lDay: 23, lMonth: 12, dateLabel: '23 tháng Chạp ÂL', season: 'dong', region: 'all', regionLabel: 'Toàn quốc', customId: 'ong-cong-ong-tao', summary: 'Tiễn Táo Quân chầu trời, thả cá chép và lễ Tạ đất khép lại năm cũ.' }
      ];
      window.SEASONAL_FESTIVAL_ATLAS = SEASONAL_FESTIVAL_ATLAS;

      function getCurrentLunarMonth() {
        try {
          const now = new Date();
          const ln = VNLunar.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
          if (ln && ln.month >= 1 && ln.month <= 12) return ln.month;
        } catch (_) {}
        return 1;
      }

      const seasonAtlasState = {
        open: false,
        season: 'xuan',
        region: 'all',
        spotlightMonth: getCurrentLunarMonth()
      };

      // Default spotlight season matches current lunar month
      (function syncInitialSeason() {
        const m = seasonAtlasState.spotlightMonth;
        seasonAtlasState.season = m <= 3 ? 'xuan' : (m <= 6 ? 'ha' : (m <= 9 ? 'thu' : 'dong'));
      })();

      function buildSingleSeasonFestivalIcs(fest) {
        const startYear = new Date().getFullYear();
        const lines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Nep Viet//Ban Do Le Hoi 4 Mua v13.4//VI',
          'CALSCALE:GREGORIAN',
          'METHOD:PUBLISH',
          `X-WR-CALNAME:Nếp Việt — ${fest.title}`
        ];
        const stamp = formatIcsDate(new Date()) + 'T000000Z';
        for (let offset = 0; offset < 3; offset++) {
          const yr = startYear + offset;
          const solarDt = findSolarDateForLunarInYear(fest.lDay, fest.lMonth, yr);
          if (!solarDt) continue;
          const nextDt = new Date(solarDt.getFullYear(), solarDt.getMonth(), solarDt.getDate() + 1);
          lines.push('BEGIN:VEVENT');
          lines.push(`UID:nepviet-${fest.id}-${yr}@nepviet.local`);
          lines.push(`DTSTAMP:${stamp}`);
          lines.push(`DTSTART;VALUE=DATE:${formatIcsDate(solarDt)}`);
          lines.push(`DTEND;VALUE=DATE:${formatIcsDate(nextDt)}`);
          lines.push(`SUMMARY:${fest.title} (${fest.dateLabel})`);
          lines.push(`DESCRIPTION:${fest.summary} — Vùng: ${fest.regionLabel}. Nguồn: Bách khoa Nếp Việt.`);
          lines.push('END:VEVENT');
        }
        lines.push('END:VCALENDAR');
        return lines.join('\r\n');
      }

      function buildThisMonthSpotlightHtml() {
        const curM = getCurrentLunarMonth();
        const selM = seasonAtlasState.spotlightMonth || curM;
        const mName = LUNAR_MONTH_NAMES[selM] || `Tháng ${selM} ÂL`;
        const isNow = selM === curM;
        let items = SEASONAL_FESTIVAL_ATLAS.filter(f => f.lMonth === selM);
        let fallbackNote = '';
        if (!items.length) {
          const nextM = selM === 12 ? 1 : selM + 1;
          items = SEASONAL_FESTIVAL_ATLAS.filter(f => f.lMonth === nextM).slice(0, 3);
          fallbackNote = `Gợi ý sắp tới (${LUNAR_MONTH_NAMES[nextM]}):`;
        }

        const monthPills = Array.from({ length: 12 }, (_, idx) => {
          const m = idx + 1;
          const active = m === selM;
          const cnt = SEASONAL_FESTIVAL_ATLAS.filter(f => f.lMonth === m).length;
          return `<button type="button" data-spotlight-month="${m}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#fff' : 'var(--ios-label)'};">Th${m}${m === curM ? '·Nay' : ''}${cnt ? '' : ''}</button>`;
        }).join('');

        const cardsHtml = items.map(f => {
          const photo = CUSTOM_PHOTOS[f.customId];
          return `
            <div class="flex items-center gap-2.5 p-2.5 rounded-xl transition" style="background: var(--ios-bg); border: 0.5px solid var(--ios-separator);">
              ${photo && photo.src ? `<img src="${photo.src}" alt="${escapeHtml(f.title)}" class="w-14 h-12 rounded-lg object-cover shrink-0" />` : ''}
              <div class="min-w-0 flex-1 cursor-pointer" data-spotlight-open="${f.customId}">
                <div class="text-[11px] font-semibold" style="color: var(--ios-tint);">${escapeHtml(f.dateLabel)} · ${escapeHtml(f.regionLabel)}</div>
                <div class="text-[13.5px] font-semibold truncate" style="color: var(--ios-label);">${escapeHtml(f.title)}</div>
                <div class="text-[11.5px] truncate" style="color: var(--ios-secondary);">${escapeHtml(f.summary)}</div>
              </div>
              <button type="button" data-season-ics="${f.id}" title="Lưu lịch .ics (3 năm)" class="shrink-0 px-2 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i>
                <span>.ics</span>
              </button>
            </div>
          `;
        }).join('');

        return `
          <div id="this-month-spotlight" class="ios-group p-3.5 space-y-2.5" style="border: 0.5px solid var(--ios-separator);">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-jade);">${isNow ? 'Gợi ý Âm lịch hiện tại' : 'Khám phá theo tháng Âm lịch'}</div>
                <div class="text-[15px] font-bold leading-snug" style="color: var(--ios-label);">${mName} có gì? (${items.length} lễ nổi bật)</div>
              </div>
              <button type="button" id="btn-open-season-atlas" class="shrink-0 px-2.5 py-1.5 rounded-full text-[11.5px] font-semibold inline-flex items-center gap-1 text-white" style="background: var(--ios-tint);">
                <i data-lucide="compass" class="w-3.5 h-3.5"></i>
                <span>Bản đồ 4 Mùa</span>
              </button>
            </div>
            <div class="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5" role="tablist" aria-label="Chọn nhanh 12 tháng Âm lịch">
              ${monthPills}
            </div>
            ${fallbackNote ? `<div class="text-[11.5px] font-medium" style="color: var(--ios-secondary);">${fallbackNote}</div>` : ''}
            <div class="space-y-2">${cardsHtml}</div>
          </div>
        `;
      }

      const atlasBackdrop = document.getElementById('season-atlas-backdrop');
      const atlasBody = document.getElementById('season-atlas-body');
      const atlasBadge = document.getElementById('season-atlas-badge');

      function setSeasonAtlasOpen(open) {
        seasonAtlasState.open = open;
        if (!atlasBackdrop) return;
        atlasBackdrop.classList.toggle('open', open);
        if (open) renderSeasonAtlasModal();
      }

      function renderSeasonAtlasModal() {
        if (!atlasBody) return;
        const curSeason = SEASON_META.find(s => s.id === seasonAtlasState.season) || SEASON_META[0];
        const seasonPool = SEASONAL_FESTIVAL_ATLAS.filter(f => f.season === curSeason.id);
        const filtered = seasonAtlasState.region === 'all'
          ? seasonPool
          : seasonPool.filter(f => f.region === seasonAtlasState.region || f.region === 'all');

        if (atlasBadge) atlasBadge.textContent = `${filtered.length}/${SEASONAL_FESTIVAL_ATLAS.length} Lễ hội`;

        // 3-region distribution stats for selected season
        const countBac = seasonPool.filter(f => f.region === 'bac' || f.region === 'all').length;
        const countTrung = seasonPool.filter(f => f.region === 'trung' || f.region === 'tay-nguyen' || f.region === 'all').length;
        const countNam = seasonPool.filter(f => f.region === 'nam' || f.region === 'all').length;

        const seasonTabsHtml = `
          <div class="grid grid-cols-4 gap-1.5" role="tablist" aria-label="Chọn 4 mùa lễ hội">
            ${SEASON_META.map(s => {
              const active = s.id === curSeason.id;
              const cnt = SEASONAL_FESTIVAL_ATLAS.filter(f => f.season === s.id).length;
              return `
                <button type="button" data-atlas-season="${s.id}" class="p-2 rounded-xl text-center transition"
                  style="${active ? `background: ${s.color}; color: #fff;` : 'background: var(--ios-fill); color: var(--ios-label);'}">
                  <div class="text-[12.5px] font-bold leading-tight">${s.name}</div>
                  <div class="text-[10.5px] mt-0.5 opacity-85">${cnt} lễ</div>
                </button>
              `;
            }).join('')}
          </div>
        `;

        const regionPillsHtml = `
          <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5" role="tablist" aria-label="Lọc lễ hội theo vùng miền">
            ${REGION_FILTERS.map(r => {
              const active = seasonAtlasState.region === r.id;
              return `<button type="button" data-atlas-region="${r.id}" class="shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition" style="background: ${active ? 'var(--ios-jade)' : 'var(--ios-fill)'}; color: ${active ? '#fff' : 'var(--ios-label)'};">${r.label}</button>`;
            }).join('')}
          </div>
        `;

        const cardsHtml = filtered.length ? filtered.map(f => {
          const photo = CUSTOM_PHOTOS[f.customId];
          return `
            <div class="ios-group overflow-hidden" style="border: 0.5px solid var(--ios-separator);">
              <div class="flex gap-3 p-3">
                ${photo && photo.src ? `<img src="${photo.src}" alt="${escapeHtml(f.title)}" class="w-24 h-20 rounded-xl object-cover shrink-0" />` : ''}
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-1.5">
                    <span class="text-[11px] font-bold px-2 py-0.5 rounded-full text-white" style="background: ${curSeason.color};">${escapeHtml(f.dateLabel)}</span>
                    <span class="text-[11px] font-medium truncate" style="color: var(--ios-secondary);">${escapeHtml(f.regionLabel)}</span>
                  </div>
                  <div class="text-[14.5px] font-bold leading-snug" style="color: var(--ios-label);">${escapeHtml(f.title)}</div>
                  <p class="text-[12px] leading-relaxed m-0" style="color: var(--ios-secondary);">${escapeHtml(f.summary)}</p>
                  <div class="flex items-center gap-2 pt-1">
                    <button type="button" data-atlas-open="${f.customId}" class="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold text-white" style="background: var(--ios-tint);">Đọc bài →</button>
                    <button type="button" data-season-ics="${f.id}" class="px-2.5 py-1 rounded-lg text-[11.5px] font-semibold inline-flex items-center gap-1" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                      <i data-lucide="calendar-days" class="w-3.5 h-3.5"></i>
                      <span>Lưu lịch .ics</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('') : `<div class="ios-group p-6 text-center text-sm" style="color: var(--ios-secondary);">Chưa có lễ hội riêng trong vùng này ở ${curSeason.name}. Hãy chọn "Tất cả" để xem đầy đủ.</div>`;

        atlasBody.innerHTML = `
          ${seasonTabsHtml}
          <div class="p-3 rounded-2xl space-y-2" style="background: var(--ios-fill);">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold" style="color: ${curSeason.color};">${curSeason.name} · ${curSeason.months}</span>
              <span class="text-[11px] font-semibold" style="color: var(--ios-secondary);">Bắc ${countBac} · Trung/TN ${countTrung} · Nam ${countNam}</span>
            </div>
            <p class="text-[12.5px] m-0 leading-relaxed" style="color: var(--ios-label);">${curSeason.desc}</p>
          </div>
          ${regionPillsHtml}
          <div class="space-y-2.5">${cardsHtml}</div>
        `;
        safeCreateIcons();
      }

      // Hook into renderSidebar() so Calendar tab always includes #this-month-spotlight right under Lịch Bloc
      const _origRenderSidebar = renderSidebar;
      window.renderSidebar = renderSidebar = function () {
        _origRenderSidebar();
        if (state.activeTab === 'calendar') {
          const blocEl = document.getElementById('lunar-today-card');
          if (blocEl && !document.getElementById('this-month-spotlight')) {
            blocEl.insertAdjacentHTML('afterend', buildThisMonthSpotlightHtml());
            safeCreateIcons();
          }
        }
      };

      // Handle clicks inside sidebar (#this-month-spotlight)
      sidebarContentEl.addEventListener('click', e => {
        const mBtn = e.target.closest('[data-spotlight-month]');
        if (mBtn) {
          seasonAtlasState.spotlightMonth = Number(mBtn.dataset.spotlightMonth);
          const old = document.getElementById('this-month-spotlight');
          if (old) {
            old.outerHTML = buildThisMonthSpotlightHtml();
            safeCreateIcons();
          }
          return;
        }
        if (e.target.closest('#btn-open-season-atlas')) {
          setSeasonAtlasOpen(true);
          return;
        }
        const openBtn = e.target.closest('[data-spotlight-open]');
        if (openBtn) {
          openCustom(openBtn.dataset.spotlightOpen);
          return;
        }
        const icsBtn = e.target.closest('[data-season-ics]');
        if (icsBtn) {
          e.stopPropagation();
          const fest = SEASONAL_FESTIVAL_ATLAS.find(f => f.id === icsBtn.dataset.seasonIcs);
          if (fest) {
            const ics = buildSingleSeasonFestivalIcs(fest);
            downloadIcsContent(ics, `nep-viet-${fest.id}-3-nam.ics`);
            window.__lastSeasonIcsExported = { id: fest.id, title: fest.title, bytes: ics.length };
            if (typeof showToast === 'function') showToast(`Đã xuất lịch .ics 3 năm cho ${fest.title}!`);
          }
        }
      });

      // Handle clicks inside #season-atlas-backdrop
      if (atlasBackdrop) {
        atlasBackdrop.addEventListener('click', e => {
          if (e.target === atlasBackdrop || e.target.closest('#btn-close-season-atlas')) {
            setSeasonAtlasOpen(false);
            return;
          }
          const sBtn = e.target.closest('[data-atlas-season]');
          if (sBtn) {
            seasonAtlasState.season = sBtn.dataset.atlasSeason;
            renderSeasonAtlasModal();
            return;
          }
          const rBtn = e.target.closest('[data-atlas-region]');
          if (rBtn) {
            seasonAtlasState.region = rBtn.dataset.atlasRegion;
            renderSeasonAtlasModal();
            return;
          }
          const openBtn = e.target.closest('[data-atlas-open]');
          if (openBtn) {
            setSeasonAtlasOpen(false);
            openCustom(openBtn.dataset.atlasOpen);
            return;
          }
          const icsBtn = e.target.closest('[data-season-ics]');
          if (icsBtn) {
            const fest = SEASONAL_FESTIVAL_ATLAS.find(f => f.id === icsBtn.dataset.seasonIcs);
            if (fest) {
              const ics = buildSingleSeasonFestivalIcs(fest);
              downloadIcsContent(ics, `nep-viet-${fest.id}-3-nam.ics`);
              window.__lastSeasonIcsExported = { id: fest.id, title: fest.title, bytes: ics.length };
              if (typeof showToast === 'function') showToast(`Đã xuất lịch .ics 3 năm cho ${fest.title}!`);
            }
          }
        });
      }
      window.setSeasonAtlasOpen = setSeasonAtlasOpen;
    })();

  

    /* === ĐỢT T (v13.5.0): TÌM KIẾM TOÀN VĂN 2.0 & TỔNG TỐI ƯU v9 === */
    (function initWaveTFullTextSearch2() {
      const RECENT_KEY = 'nepviet_recent_searches_v1';
      const SUGGESTED_CHIPS = ['Đền Trần', 'Bún bò Huế', 'Cải lương', 'Ghe Ngo', 'Chùa Hương', 'Tương Bần', 'UNESCO', 'Tết Nguyên Đán'];
      const SCOPE_DEFS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'custom', label: 'Phong tục' },
        { id: 'proverb', label: 'Ca dao' },
        { id: 'festival', label: 'Lễ hội' },
        { id: 'glossary', label: 'Thuật ngữ' },
        { id: 'source', label: 'Nguồn' }
      ];

      let cmdkScope = 'all';

      function loadRecentSearches() {
        try {
          const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
          return Array.isArray(arr) ? arr.slice(0, 6) : [];
        } catch (_) { return []; }
      }
      function saveRecentSearch(term) {
        const clean = (term || '').trim();
        if (clean.length < 2) return;
        const list = loadRecentSearches().filter(x => normalizeVi(x) !== normalizeVi(clean));
        list.unshift(clean);
        try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6))); } catch (_) {}
      }
      function clearRecentSearches() {
        try { localStorage.removeItem(RECENT_KEY); } catch (_) {}
      }

      function buildSnippetWithMark(rawText, tokens) {
        const text = String(rawText || '').replace(/\s+/g, ' ').trim();
        if (!text) return '';
        const norm = normalizeVi(text);
        let hitPos = -1;
        for (const t of tokens) {
          const p = norm.indexOf(t);
          if (p !== -1 && (hitPos === -1 || p < hitPos)) hitPos = p;
        }
        let start = hitPos > 36 ? hitPos - 36 : 0;
        let end = Math.min(text.length, start + 110);
        let slice = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
        let escaped = escapeHtml(slice);
        // Highlight matched words case/diacritic-tolerantly via simple word scan
        const words = escaped.split(/(\s+)/);
        return words.map(w => {
          if (!w.trim()) return w;
          const nw = normalizeVi(w);
          if (tokens.some(t => t.length >= 2 && nw.includes(t))) {
            return `<mark style="background: rgba(184, 59, 42, 0.16); color: var(--ios-tint); padding: 0 2px; border-radius: 4px; font-weight: 600;">${w}</mark>`;
          }
          return w;
        }).join('');
      }

      function getFullCustomBodyText(c) {
        const parts = [c.summary || ''];
        for (const sec of (c.sections || [])) {
          if (sec.heading) parts.push(sec.heading);
          for (const p of (sec.paragraphs || [])) if (p.text) parts.push(p.text);
        }
        for (const st of (c.ritualSteps || [])) parts.push(st);
        if (c.regional) parts.push(c.regional.bac || '', c.regional.trung || '', c.regional.nam || '');
        if (c.myth) parts.push(c.myth.claim || '', c.myth.reality || '');
        return parts.join(' ');
      }

      const QUICK_ACTIONS = [
        { id: 'act-season', title: 'Mở Bản đồ Lễ hội 4 Mùa (32 lễ hội)', sub: 'Lọc theo Xuân – Hạ – Thu – Đông & xuất .ics 3 năm', kw: 'ban do le hoi 4 mua xuan ha thu dong ics', icon: 'compass', run: () => { if (typeof setSeasonAtlasOpen === 'function') setSeasonAtlasOpen(true); } },
        { id: 'act-cache-manager', title: 'Quản lý Dung lượng Cache & Hiệu năng (Lite Mode)', sub: 'Xem dung lượng ngoại tuyến, bật Chế độ Tải nhẹ & dọn cache cũ', kw: 'cache dung luong bo nho ngoai tuyen hieu nang lazy load lite mode cai dat', icon: 'cloud-download', run: () => { if (typeof window.openNepVietCacheManager === 'function') window.openNepVietCacheManager(); } },
        { id: 'act-proverbs-hub', title: 'Mở Kho Ca dao Tục ngữ 2.0 (360 câu)', sub: '12 chủ đề · Thẻ Mỗi ngày 1 câu tục ngữ PNG · Lưu yêu thích', kw: 'kho ca dao tuc ngu 360 chu de moi ngay png', icon: 'quote', run: () => { if (typeof window.openProverbsHub === 'function') window.openProverbsHub('all'); } },
        { id: 'act-proverb-match', title: 'Chơi Mini-game Ghép câu Ca dao (1–4 người)', sub: 'Nối vế 360 câu ca dao tục ngữ cùng gia đình & tải Bảng Vàng PNG', kw: 'ghep cau ca dao mini game noi ve dau tri gia dinh', icon: 'sparkles', run: () => { if (typeof window.openProverbMatchGame === 'function') window.openProverbMatchGame(); } },
        { id: 'act-party-quiz', title: 'Mở Đấu trí Gia đình 2–4 người (Chuyền máy)', sub: 'Thi kiến thức văn hóa nhiều người chơi & tải Bảng Vàng PNG', kw: 'dau tri gia dinh choi chung nhieu nguoi bang vang party', icon: 'users', run: () => { if (typeof studyState !== 'undefined') studyState.mode = 'party'; if (typeof setQuizOpen === 'function') setQuizOpen(true); } },
        { id: 'act-quiz', title: 'Mở Đấu trí 10 câu & Chứng nhận PNG', sub: '200 câu hỏi & tình huống ứng xử + xuất Chứng nhận Di sản', kw: 'dau tri trac nghiem chung nhan quiz hoc tap', icon: 'trophy', run: () => { if (typeof studyState !== 'undefined') studyState.mode = 'quiz'; if (typeof setQuizOpen === 'function') setQuizOpen(true); } },
        { id: 'act-fc', title: 'Mở Thẻ nhớ Flashcards 2.0 (680 thẻ)', sub: '120 Phong tục có ảnh · 360 Ca dao · 200 Thuật ngữ', kw: 'the nho flashcard ca dao thuat ngu on tap', icon: 'book-open', run: () => { if (typeof studyState !== 'undefined') { studyState.mode = 'flashcard'; studyState.fcDeck = 'customs'; } if (typeof setQuizOpen === 'function') setQuizOpen(true); } },
        { id: 'act-timeline', title: 'Mở Dòng thời gian 5 Lớp cắt lịch sử', sub: '120 phong tục từ Văn Lang – Âu Lạc đến Di sản UNESCO', kw: 'dong thoi gian lich su timeline van lang ly tran', icon: 'history', run: () => { document.getElementById('btn-open-timeline')?.click(); } },
        { id: 'act-family-notebook', title: 'Mở Sổ tay Gia đình 3.0 (Ngày giỗ & Đếm ngược)', sub: 'Phân loại 4 nhóm · Cảnh báo 30 ngày · Xuất .ics 5 năm', kw: 'so tay gia dinh ngay gio dem nguoc mung tho ics', icon: 'calendar-days', run: () => { state.activeTab = 'saved'; state.savedSubTab = 'family'; if (typeof syncTabUI === 'function') syncTabUI(); renderSidebar(); } },
        { id: 'act-kinship', title: 'Mở Tra cứu Xưng hô 3 Miền 2.0 (42 vai)', sub: 'Bên Nội · Ngoại · Vợ/Chồng · Giao tiếp & Quy tắc Nam–Bắc', kw: 'xung ho ho hang 3 mien bac trung nam co di chu bac', icon: 'users', run: () => { document.querySelector('[data-open-kinship]')?.click(); } },
        { id: 'act-compare', title: 'Mở Bảng Đối chiếu 3 Miền 2.0 (24 chủ đề)', sub: 'So sánh cặp miền Bắc–Trung–Nam & sao chép nhanh', kw: 'doi chieu 3 mien so sanh bac trung nam tet cuoi am thuc', icon: 'columns-3', run: () => { document.querySelector('[data-open-compare]')?.click(); } },
        { id: 'act-prayer-hub', title: 'Mở Trợ lý Văn khấn 2.0 (65 bài & Mâm lễ)', sub: 'Tự điền Âm lịch, checklist mâm lễ, đọc hành lễ & xuất PNG', kw: 'van khan nghi le gia le mam le cung gio giao thua ram', icon: 'scroll-text', run: () => { if (typeof setPrayerHubOpen === 'function') setPrayerHubOpen(true); } },
        { id: 'act-gallery', title: 'Mở Thư viện 140 Ảnh Di sản', sub: 'Ảnh 3:2 toàn quốc lọc theo vùng miền & cận cảnh', kw: 'thu vien anh hinh anh gallery photo', icon: 'image', run: () => { (document.getElementById('btn-open-gallery') || document.querySelector('[data-open-gallery]'))?.click(); } }
      ];

      // Inject scope filter bar right below .cmdk-input-row
      const cmdkPanel = document.querySelector('#cmdk-backdrop .cmdk-panel');
      const cmdkInputRow = document.querySelector('#cmdk-backdrop .cmdk-input-row');
      let scopeBar = document.getElementById('cmdk-scope-bar');
      if (cmdkPanel && cmdkInputRow && !scopeBar) {
        scopeBar = document.createElement('div');
        scopeBar.id = 'cmdk-scope-bar';
        scopeBar.className = 'flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3 py-2 shrink-0';
        scopeBar.style.cssText = 'border-bottom: 0.5px solid var(--ios-separator);';
        cmdkInputRow.insertAdjacentElement('afterend', scopeBar);
      }

      function renderScopeBar() {
        if (!scopeBar) return;
        scopeBar.innerHTML = SCOPE_DEFS.map(sc => {
          const active = cmdkScope === sc.id;
          return `<button type="button" data-cmdk-scope="${sc.id}" class="shrink-0 px-2.5 py-1 rounded-full text-[11.5px] font-semibold transition" style="background: ${active ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${active ? '#fff' : 'var(--ios-label)'};">${sc.label}</button>`;
        }).join('');
      }

      // Override renderCmdkResults with Full-Text Search 2.0
      window.renderCmdkResults = renderCmdkResults = function (rawQ) {
        if (!cmdkResultsEl) return;
        renderScopeBar();
        const qNorm = normalizeVi(rawQ || '').trim();
        const tokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];
        const groups = [];

        // When query is empty: show Recent Searches + Suggested Heritage Chips + Quick Actions + Top Customs
        if (!tokens.length) {
          const recents = loadRecentSearches();
          const recentHtml = recents.length ? `
            <div class="px-3 pt-2.5 pb-1">
              <div class="flex items-center justify-between mb-1.5">
                <span class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-secondary);">Tìm kiếm gần đây</span>
                <button type="button" id="btn-cmdk-clear-recent" class="text-[11px] font-semibold" style="color: var(--ios-tint);">Xóa</button>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${recents.map(r => `<button type="button" data-cmdk-suggest="${escapeHtml(r)}" class="px-2.5 py-1 rounded-full text-xs font-medium" style="background: var(--ios-fill); color: var(--ios-label);">${escapeHtml(r)}</button>`).join('')}
              </div>
            </div>
          ` : '';

          const suggestHtml = `
            <div class="px-3 pt-2.5 pb-2">
              <div class="text-[11px] font-semibold uppercase tracking-wider mb-1.5" style="color: var(--ios-secondary);">Gợi ý khám phá nhanh</div>
              <div class="flex flex-wrap gap-1.5">
                ${SUGGESTED_CHIPS.map(s => `<button type="button" data-cmdk-suggest="${escapeHtml(s)}" class="px-2.5 py-1 rounded-full text-xs font-medium" style="background: var(--ios-jade-soft); color: var(--ios-jade);">${escapeHtml(s)}</button>`).join('')}
              </div>
            </div>
          `;

          const actionItems = QUICK_ACTIONS.map(a => ({
            type: 'action', id: a.id, title: a.title, sub: a.sub, badge: 'Tiện ích', icon: a.icon, _run: a.run
          }));
          cmdkItems = actionItems;
          cmdkActiveIdx = 0;

          cmdkResultsEl.innerHTML = recentHtml + suggestHtml + `
            <div class="cmdk-group-title">Lối tắt nhanh v13.4</div>
            ${actionItems.map((it, idx) => `
              <button type="button" class="cmdk-item ${idx === 0 ? 'active' : ''}" data-cmdk-idx="${idx}" role="option">
                <span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--ios-tint-soft); color: var(--ios-tint);">
                  <i data-lucide="${it.icon}" class="w-4 h-4"></i>
                </span>
                <span class="min-w-0 flex-1 text-left">
                  <span class="block text-[13.5px] font-semibold truncate">${escapeHtml(it.title)}</span>
                  <span class="block text-[11.5px] truncate" style="color: var(--ios-secondary);">${escapeHtml(it.sub)}</span>
                </span>
                <span class="shrink-0 text-[10.5px] font-semibold px-2 py-0.5 rounded-full" style="background: var(--ios-fill); color: var(--ios-secondary);">${it.badge}</span>
              </button>
            `).join('')}
          `;
          if (cmdkCountEl) cmdkCountEl.textContent = `${CUSTOMS.length} phong tục · ${FOLK_PROVERBS.length} ca dao`;
          safeCreateIcons();
          return;
        }

        // 0. Quick Actions match
        if (cmdkScope === 'all') {
          const matchedActs = QUICK_ACTIONS.filter(a => tokens.every(t => a.kw.includes(t) || normalizeVi(a.title).includes(t)));
          if (matchedActs.length) {
            groups.push({
              label: 'Lối tắt nhanh',
              items: matchedActs.map(a => ({
                type: 'action', id: a.id, title: a.title, subHtml: escapeHtml(a.sub), badge: 'Tiện ích', icon: a.icon, _run: a.run
              }))
            });
          }
        }

        // 1. Customs (Full-text via getSearchIndex + body snippet highlight)
        if (cmdkScope === 'all' || cmdkScope === 'custom') {
          const idxMap = getSearchIndex();
          const scored = [];
          for (const c of CUSTOMS) {
            const entry = idxMap.get(c.id);
            const fullText = getFullCustomBodyText(c);
            const normAll = entry ? entry.all : normalizeVi(c.title + ' ' + c.subtitle + ' ' + fullText);
            if (!tokens.every(t => normAll.includes(t))) continue;
            let score = 0;
            const normTitle = normalizeVi(c.title);
            if (normTitle.includes(qNorm)) score += 120;
            for (const t of tokens) {
              if (normTitle.includes(t)) score += 35;
              if (normalizeVi(c.subtitle || '').includes(t)) score += 15;
              if (normalizeVi((c.tags || []).join(' ')).includes(t)) score += 12;
            }
            score += 5;
            scored.push({ c, score, fullText });
          }
          scored.sort((a, b) => b.score - a.score);
          const topC = scored.slice(0, cmdkScope === 'custom' ? 20 : 8);
          if (topC.length) {
            groups.push({
              label: `Phong tục (${scored.length})`,
              items: topC.map(({ c, fullText }) => ({
                type: 'custom',
                id: c.id,
                title: c.title,
                subHtml: buildSnippetWithMark(fullText, tokens),
                badge: getCategoryMeta(c.category).name,
                icon: c.icon || 'book-open'
              }))
            });
          }
        }

        // 2. Seasonal Festivals (32 festivals in 4-Season Atlas)
        if ((cmdkScope === 'all' || cmdkScope === 'festival') && Array.isArray(window.SEASONAL_FESTIVAL_ATLAS)) {
          const matchedFests = window.SEASONAL_FESTIVAL_ATLAS.filter(f => {
            const blob = normalizeVi(f.title + ' ' + f.dateLabel + ' ' + f.regionLabel + ' ' + f.summary);
            return tokens.every(t => blob.includes(t));
          });
          if (matchedFests.length) {
            groups.push({
              label: `Lễ hội 4 Mùa (${matchedFests.length})`,
              items: matchedFests.slice(0, cmdkScope === 'festival' ? 16 : 5).map(f => ({
                type: 'custom',
                id: f.customId,
                title: f.title,
                subHtml: buildSnippetWithMark(`${f.dateLabel} · ${f.regionLabel} — ${f.summary}`, tokens),
                badge: f.dateLabel,
                icon: 'compass'
              }))
            });
          }
        }

        // 3. Folk Proverbs (208 proverbs)
        if (cmdkScope === 'all' || cmdkScope === 'proverb') {
          const matchedProvs = FOLK_PROVERBS.filter(p => {
            const blob = normalizeVi((p.verse || '') + ' ' + (p.meaning || ''));
            return tokens.every(t => blob.includes(t));
          });
          if (matchedProvs.length) {
            groups.push({
              label: `Ca dao – Tục ngữ (${matchedProvs.length})`,
              items: matchedProvs.slice(0, cmdkScope === 'proverb' ? 16 : 5).map(p => ({
                type: 'custom',
                id: p.customId || 'tho-cung-to-tien',
                title: (p.verse || '').replace(/\n/g, ' / '),
                subHtml: buildSnippetWithMark(p.meaning || '', tokens),
                badge: 'Ca dao',
                icon: 'quote'
              }))
            });
          }
        }

        // 4. Glossary (100 terms)
        if (cmdkScope === 'all' || cmdkScope === 'glossary') {
          const matchedGloss = Object.entries(GLOSSARY).filter(([term, val]) => {
            const def = typeof val === 'string' ? val : (val && val.def) || '';
            const blob = normalizeVi(term + ' ' + def);
            return tokens.every(t => blob.includes(t));
          });
          if (matchedGloss.length) {
            groups.push({
              label: `Thuật ngữ (${matchedGloss.length})`,
              items: matchedGloss.slice(0, cmdkScope === 'glossary' ? 16 : 4).map(([term, val]) => {
                const def = typeof val === 'string' ? val : (val && val.def) || '';
                return {
                  type: 'glossary',
                  id: term,
                  title: term,
                  subHtml: buildSnippetWithMark(def, tokens),
                  badge: 'Thuật ngữ',
                  icon: 'book-marked'
                };
              })
            });
          }
        }

        // 5. Sources (62 scholarly sources)
        if (cmdkScope === 'all' || cmdkScope === 'source') {
          const matchedSrc = Object.values(SOURCES).filter(s => {
            const blob = normalizeVi((s.shortTitle || '') + ' ' + (s.author || '') + ' ' + (s.summary || ''));
            return tokens.every(t => blob.includes(t));
          });
          if (matchedSrc.length) {
            groups.push({
              label: `Nguồn học thuật (${matchedSrc.length})`,
              items: matchedSrc.slice(0, cmdkScope === 'source' ? 16 : 4).map(s => ({
                type: 'source',
                id: s.id,
                title: s.shortTitle || s.title,
                subHtml: buildSnippetWithMark(`${s.author || ''} — ${s.summary || ''}`, tokens),
                badge: s.type || 'Nguồn',
                icon: 'scroll-text'
              }))
            });
          }
        }

        const flat = [];
        const htmlParts = [];
        for (const g of groups) {
          htmlParts.push(`<div class="cmdk-group-title">${escapeHtml(g.label)}</div>`);
          for (const it of g.items) {
            const idx = flat.length;
            flat.push(it);
            htmlParts.push(`
              <button type="button" class="cmdk-item ${idx === 0 ? 'active' : ''}" data-cmdk-idx="${idx}" role="option">
                <span class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style="background: var(--ios-fill); color: var(--ios-tint);">
                  <i data-lucide="${it.icon || 'book-open'}" class="w-4 h-4"></i>
                </span>
                <span class="min-w-0 flex-1 text-left">
                  <span class="block text-[13.5px] font-semibold truncate">${escapeHtml(it.title)}</span>
                  <span class="block text-[11.5px] line-clamp-2" style="color: var(--ios-secondary);">${it.subHtml || ''}</span>
                </span>
                <span class="shrink-0 text-[10.5px] font-semibold px-2 py-0.5 rounded-full" style="background: var(--ios-fill); color: var(--ios-secondary);">${escapeHtml(it.badge || '')}</span>
              </button>
            `);
          }
        }

        cmdkItems = flat;
        cmdkActiveIdx = 0;
        if (!flat.length) {
          cmdkResultsEl.innerHTML = `<div class="p-6 text-center text-sm" style="color: var(--ios-secondary);">Không tìm thấy kết quả khớp với “${escapeHtml(rawQ)}”. Hãy thử từ khóa ngắn hơn hoặc chuyển phạm vi “Tất cả”.</div>`;
        } else {
          cmdkResultsEl.innerHTML = htmlParts.join('');
        }
        if (cmdkCountEl) cmdkCountEl.textContent = `${flat.length} kết quả`;
        safeCreateIcons();
      };

      // Handle scope bar clicks
      if (scopeBar) {
        scopeBar.addEventListener('click', e => {
          const btn = e.target.closest('[data-cmdk-scope]');
          if (!btn) return;
          cmdkScope = btn.dataset.cmdkScope;
          renderCmdkResults(cmdkInputEl ? cmdkInputEl.value : '');
          if (cmdkInputEl) cmdkInputEl.focus();
        });
      }

      // Handle recent/suggested chip clicks & custom action execution inside cmdkResultsEl
      if (cmdkResultsEl) {
        cmdkResultsEl.addEventListener('click', e => {
          if (e.target.closest('#btn-cmdk-clear-recent')) {
            e.stopPropagation();
            clearRecentSearches();
            renderCmdkResults('');
            return;
          }
          const sug = e.target.closest('[data-cmdk-suggest]');
          if (sug) {
            e.stopPropagation();
            const val = sug.dataset.cmdkSuggest;
            if (cmdkInputEl) {
              cmdkInputEl.value = val;
              cmdkInputEl.focus();
            }
            saveRecentSearch(val);
            renderCmdkResults(val);
            return;
          }
          const row = e.target.closest('[data-cmdk-idx]');
          if (row) {
            const idx = Number(row.dataset.cmdkIdx);
            const item = cmdkItems[idx];
            if (cmdkInputEl && cmdkInputEl.value.trim().length >= 2) {
              saveRecentSearch(cmdkInputEl.value.trim());
            }
            if (item && item.type === 'action' && typeof item._run === 'function') {
              e.stopPropagation();
              closeCmdk();
              item._run();
              return;
            }
            if (item && item.type === 'glossary') {
              e.stopPropagation();
              closeCmdk();
              if (typeof studyState !== 'undefined') {
                studyState.mode = 'flashcard';
                studyState.fcDeck = 'glossary';
                const keys = Object.keys(GLOSSARY);
                const kIdx = keys.indexOf(item.id);
                if (kIdx >= 0) { studyState.fcKeys = keys; studyState.fcIndex = kIdx; studyState.fcFlipped = true; }
              }
              if (typeof setQuizOpen === 'function') setQuizOpen(true);
              return;
            }
          }
        }, true);
      }

      // Also save recent search on Enter inside cmdkInputEl
      if (cmdkInputEl) {
        cmdkInputEl.addEventListener('keydown', e => {
          if (e.key === 'Enter' && cmdkInputEl.value.trim().length >= 2) {
            saveRecentSearch(cmdkInputEl.value.trim());
            const item = cmdkItems[cmdkActiveIdx];
            if (item && item.type === 'action' && typeof item._run === 'function') {
              e.preventDefault();
              e.stopPropagation();
              closeCmdk();
              item._run();
            }
          }
        }, true);
      }
    })();

  
    /* === Đợt V (v13.5.0): Trợ lý Văn khấn 2.0 & Nghi thức Gia lễ === */
    (function () {
      const PRAYER_GROUPS = [
        { id: 'all', label: 'Tất cả' },
        { id: 'tet-thoi-tiet', label: 'Tết & Thời tiết' },
        { id: 'gia-tien', label: 'Gia tiên & Hiếu đạo' },
        { id: 'nha-cua', label: 'Nhà cửa & Công việc' },
        { id: 'doi-nguoi', label: 'Đời người & Cưới hỏi' },
        { id: 'le-hoi', label: 'Lễ hội & Đền Chùa' }
      ];
      const OFFERING_STORAGE_KEY = 'nepviet_offering_checks_v1';

      function loadOfferingChecks() {
        try { return JSON.parse(localStorage.getItem(OFFERING_STORAGE_KEY) || '{}') || {}; }
        catch (_) { return {}; }
      }
      function saveOfferingChecks(obj) {
        try { localStorage.setItem(OFFERING_STORAGE_KEY, JSON.stringify(obj)); } catch (_) {}
      }

      const hubBackdrop = document.getElementById('prayer-hub-backdrop');
      const hubBody = document.getElementById('prayer-hub-body');
      const hubBadge = document.getElementById('prayer-hub-badge');
      const btnCloseHub = document.getElementById('btn-close-prayer-hub');

      const hubState = {
        group: 'all',
        query: '',
        selectedId: 'le-cung-giao-thua',
        profileOpen: false
      };

      function getAllPrayerIds() {
        const meta = (window.NEPVIET_DATA && window.NEPVIET_DATA.PRAYER_META) || {};
        const keys = Object.keys(CUSTOM_PRAYERS || {});
        // Keep deterministic order following PRAYER_META if present
        const ordered = Object.keys(meta).filter(k => CUSTOM_PRAYERS[k]);
        for (const k of keys) { if (!ordered.includes(k)) ordered.push(k); }
        return ordered;
      }

      function normStr(s) {
        return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
      }

      function getFilteredPrayerIds() {
        const meta = (window.NEPVIET_DATA && window.NEPVIET_DATA.PRAYER_META) || {};
        const q = normStr(hubState.query.trim());
        return getAllPrayerIds().filter(id => {
          const p = CUSTOM_PRAYERS[id];
          const m = meta[id] || { group: 'gia-tien' };
          if (hubState.group !== 'all' && m.group !== hubState.group) return false;
          if (!q) return true;
          const custom = CUSTOMS.find(c => c.id === (p && p.customId ? p.customId : id));
          const hay = normStr([p.title, p.structure, custom ? custom.title : '', custom ? custom.lunarTime : ''].join(' '));
          return q.split(/\s+/).every(tok => hay.includes(tok));
        });
      }

      function formatLunarDateForInput(dateStr) {
        try {
          let dt = new Date();
          if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            const parts = dateStr.split('-').map(Number);
            dt = new Date(parts[0], parts[1] - 1, parts[2]);
          }
          const lun = VNLunar.convertSolar2Lunar(dt.getDate(), dt.getMonth() + 1, dt.getFullYear(), 7);
          if (lun && lun.day) {
            const ccYear = VNLunar.getCanChiYear(lun.year);
            return `Ngày ${lun.day} tháng ${lun.month}${lun.leap ? ' (nhuận)' : ''} năm ${ccYear} Âm lịch`;
          }
        } catch (_) {}
        return '';
      }

      // Offline 1080x1350 Editorial Heritage Prayer Card PNG Exporter
      function exportPrayerCardPng(prayerId) {
        const prayerObj = CUSTOM_PRAYERS[prayerId];
        if (!prayerObj) return;
        const fullText = buildPersonalizedPrayerText(prayerObj.text || '');
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext('2d');

        // Warm parchment background
        const grad = ctx.createLinearGradient(0, 0, 0, 1350);
        grad.addColorStop(0, '#FBF6EC');
        grad.addColorStop(1, '#F3E8D2');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1350);

        // Double traditional lacquer border
        ctx.strokeStyle = '#8B261D';
        ctx.lineWidth = 6;
        ctx.strokeRect(42, 42, 996, 1266);
        ctx.strokeStyle = 'rgba(139, 38, 29, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(56, 56, 968, 1238);

        // Header eyebrow
        ctx.fillStyle = '#8B261D';
        ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NẾP VIỆT · VĂN KHẤN CỔ TRUYỀN', 540, 118);

        // Title wrapped
        ctx.fillStyle = '#241812';
        ctx.font = '700 38px Georgia, "Times New Roman", serif';
        const wrapLines = (text, maxW, font) => {
          ctx.font = font;
          const out = [];
          for (const para of text.split('\n')) {
            if (!para.trim()) { out.push(''); continue; }
            const words = para.split(/\s+/);
            let cur = '';
            for (const w of words) {
              const test = cur ? cur + ' ' + w : w;
              if (ctx.measureText(test).width > maxW && cur) {
                out.push(cur);
                cur = w;
              } else {
                cur = test;
              }
            }
            if (cur) out.push(cur);
          }
          return out;
        };

        const titleLines = wrapLines(prayerObj.title || 'Văn khấn cổ truyền', 880, '700 38px Georgia, "Times New Roman", serif');
        let y = 174;
        for (const ln of titleLines.slice(0, 2)) {
          ctx.fillText(ln, 540, y);
          y += 48;
        }

        // Divider rule
        ctx.strokeStyle = 'rgba(139, 38, 29, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(360, y + 6);
        ctx.lineTo(720, y + 6);
        ctx.stroke();

        // Lunar date line
        const p = state.prayerProfile || loadPrayerProfile();
        const lunarStr = formatLunarDateForInput(p.ceremonyDate || '');
        if (lunarStr) {
          ctx.fillStyle = '#6B5B50';
          ctx.font = 'italic 22px Georgia, "Times New Roman", serif';
          ctx.fillText(lunarStr, 540, y + 44);
          y += 78;
        } else {
          y += 38;
        }

        // Body prayer text
        ctx.textAlign = 'left';
        ctx.fillStyle = '#2A1D16';
        const bodyFont = '400 25px Georgia, "Times New Roman", serif';
        const bodyLines = wrapLines(fullText, 880, bodyFont);
        const maxY = 1200;
        const lineH = 38;
        for (const ln of bodyLines) {
          if (y > maxY) {
            ctx.fillStyle = '#8B261D';
            ctx.font = 'italic 22px Georgia, "Times New Roman", serif';
            ctx.fillText('... (Xem trọn bài trong ứng dụng Nếp Việt)', 100, y);
            break;
          }
          if (ln === '') { y += 16; continue; }
          ctx.font = bodyFont;
          ctx.fillText(ln, 100, y);
          y += lineH;
        }

        // Footer seal
        ctx.textAlign = 'center';
        ctx.fillStyle = '#7A6A5E';
        ctx.font = '500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('Biên soạn từ Bách khoa Phong tục Nếp Việt v13.5.0 · Hoạt động 100% ngoại tuyến', 540, 1268);

        try {
          const url = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = url;
          a.download = `nepviet-van-khan-${prayerId}.png`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          showToast('Đã tải thẻ ảnh Văn khấn PNG (1080×1350)');
        } catch (_) {
          showToast('Không thể xuất ảnh PNG trên trình duyệt này');
        }
      }

      window.exportPrayerCardPng = exportPrayerCardPng;

      function renderPrayerHub() {
        if (!hubBody) return;
        const metaMap = (window.NEPVIET_DATA && window.NEPVIET_DATA.PRAYER_META) || {};
        const filtered = getFilteredPrayerIds();
        if (filtered.length && !filtered.includes(hubState.selectedId)) {
          hubState.selectedId = filtered[0];
        }
        const totalAll = getAllPrayerIds().length;
        if (hubBadge) hubBadge.textContent = `${totalAll} Bài khấn · 5 Nhóm`;

        const p = state.prayerProfile || loadPrayerProfile();
        const activeId = hubState.selectedId;
        const activePrayer = CUSTOM_PRAYERS[activeId];
        const activeMeta = metaMap[activeId] || { group: 'gia-tien', offerings: [], etiquette: '' };
        const activeCustom = CUSTOMS.find(c => c.id === (activePrayer && activePrayer.customId ? activePrayer.customId : activeId));
        const checksMap = loadOfferingChecks();
        const checkedIdx = Array.isArray(checksMap[activeId]) ? checksMap[activeId] : [];
        const offerings = Array.isArray(activeMeta.offerings) ? activeMeta.offerings : [];
        const doneCount = offerings.filter((_, i) => checkedIdx.includes(i)).length;
        const lunarLabel = formatLunarDateForInput(p.ceremonyDate || '');

        const groupCounts = { all: totalAll };
        for (const id of getAllPrayerIds()) {
          const g = (metaMap[id] && metaMap[id].group) || 'gia-tien';
          groupCounts[g] = (groupCounts[g] || 0) + 1;
        }

        hubBody.innerHTML = `
          <!-- Search + 5 Occasion Pills -->
          <div class="space-y-2">
            <div class="ios-search flex items-center gap-2 px-3 py-2">
              <i data-lucide="search" class="w-4 h-4 shrink-0" style="color: var(--ios-secondary);"></i>
              <input id="ph-search-input" type="text" placeholder="Tìm bài khấn (giao thừa, rằm, nhập trạch, khai tâm...)" value="${escapeHtml(hubState.query)}" autocomplete="off" />
              ${hubState.query ? `<button type="button" id="ph-clear-search" class="text-xs font-semibold px-1.5" style="color: var(--ios-secondary);">✕</button>` : ''}
            </div>
            <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              ${PRAYER_GROUPS.map(g => `
                <button type="button" class="ph-pill ${hubState.group === g.id ? 'active' : ''}" data-ph-group="${g.id}">
                  <span>${escapeHtml(g.label)}</span>
                  <span class="opacity-75">(${groupCounts[g.id] || 0})</span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Horizontal Prayer Picker -->
          ${filtered.length ? `
            <div class="ph-prayer-list no-scrollbar" id="ph-prayer-list">
              ${filtered.map(id => {
                const pr = CUSTOM_PRAYERS[id];
                const cu = CUSTOMS.find(c => c.id === (pr && pr.customId ? pr.customId : id));
                const isAct = id === activeId;
                return `
                  <button type="button" class="ph-prayer-chip ${isAct ? 'active' : ''}" data-ph-select="${id}">
                    <div class="text-[12.5px] font-semibold leading-snug line-clamp-2" style="color: ${isAct ? 'var(--ios-tint)' : 'var(--ios-label)'};">${escapeHtml(pr.title.replace(/^Văn khấn\s+/i, ''))}</div>
                    <div class="text-[10.5px] mt-1 truncate" style="color: var(--ios-secondary);">${escapeHtml(cu ? cu.lunarTime : 'Nghi lễ cổ truyền')}</div>
                  </button>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="p-4 rounded-2xl text-center text-xs" style="background: var(--ios-fill-secondary); color: var(--ios-secondary);">
              Không tìm thấy bài văn khấn khớp từ khóa “${escapeHtml(hubState.query)}”.
            </div>
          `}

          ${activePrayer ? `
            <!-- Hồ sơ Gia chủ 2.0 (Collapsible, auto-saves locally) -->
            <details class="rounded-2xl overflow-hidden" style="background: var(--ios-fill-secondary); border: 0.5px solid var(--ios-separator);" ${hubState.profileOpen ? 'open' : ''} id="ph-profile-details">
              <summary class="px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer select-none">
                <div class="flex items-center gap-2 min-w-0">
                  <i data-lucide="users" class="w-4 h-4 shrink-0" style="color: var(--ios-tint);"></i>
                  <div class="min-w-0">
                    <div class="text-[12.5px] font-semibold truncate" style="color: var(--ios-label);">Hồ sơ Gia chủ &amp; Ngày hành lễ</div>
                    <div class="text-[11px] truncate" style="color: var(--ios-secondary);">${p.hostName ? `Tín chủ: ${escapeHtml(p.hostName)}` : 'Chạm để điền tên, địa chỉ, đồng gia quyến'} · ${escapeHtml(lunarLabel)}</div>
                  </div>
                </div>
                <span class="text-[11px] font-semibold shrink-0" style="color: var(--ios-tint);">Chỉnh sửa</span>
              </summary>
              <div class="px-3.5 pb-3.5 pt-2 space-y-2" style="border-top: 0.5px solid var(--ios-separator);">
                <div class="ph-profile-grid">
                  <input id="ph-host-name" class="prayer-input" type="text" placeholder="Họ tên tín chủ (vd: Nguyễn Văn An)" value="${escapeHtml(p.hostName || '')}" />
                  <input id="ph-family-members" class="prayer-input" type="text" placeholder="Đồng gia quyến (vợ/chồng, con cháu)" value="${escapeHtml(p.familyMembers || '')}" />
                  <input id="ph-host-addr" class="prayer-input" type="text" placeholder="Địa chỉ cư ngụ" value="${escapeHtml(p.address || '')}" />
                  <input id="ph-honoree" class="prayer-input" type="text" placeholder="Tên gia tiên / hương linh (tùy chọn)" value="${escapeHtml(p.honoree || '')}" />
                  <input id="ph-ceremony-date" class="prayer-input" type="date" title="Chọn ngày hành lễ (để trống = hôm nay)" value="${escapeHtml(p.ceremonyDate || '')}" />
                  <input id="ph-wish" class="prayer-input" type="text" placeholder="Lời nguyện riêng (bình an, đỗ đạt...)" value="${escapeHtml(p.wish || '')}" />
                </div>
                <div class="flex items-center justify-between gap-2 text-[11px]" style="color: var(--ios-secondary);">
                  <span id="ph-lunar-preview">Âm lịch điền sẵn: <strong style="color: var(--ios-label);">${escapeHtml(lunarLabel)}</strong></span>
                  ${p.ceremonyDate ? `<button type="button" id="ph-reset-date" class="font-semibold" style="color: var(--ios-tint);">Về hôm nay</button>` : ''}
                </div>
              </div>
            </details>

            <!-- Selected Prayer Card -->
            <div class="rounded-2xl p-4 space-y-3" style="background: var(--ios-surface); border: 0.5px solid var(--ios-separator);">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[10.5px] font-semibold uppercase tracking-wider" style="color: var(--ios-tint);">${escapeHtml(activeCustom ? activeCustom.lunarTime : 'Nghi thức Gia lễ')}</div>
                  <h3 class="editorial-serif text-[19px] font-semibold leading-snug mt-0.5">${escapeHtml(activePrayer.title)}</h3>
                </div>
                ${activeCustom ? `<button type="button" class="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold" style="background: var(--ios-fill); color: var(--ios-tint);" data-ph-open-custom="${activeId}">Xem bài gốc →</button>` : ''}
              </div>

              <div class="text-[12.5px] leading-relaxed" style="color: var(--ios-secondary);">
                <strong style="color: var(--ios-label);">Bố cục cổ truyền:</strong> ${escapeHtml(activePrayer.structure)}
              </div>

              <!-- Action Bar -->
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" id="ph-btn-reader" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white" style="background: var(--ios-tint);">
                  <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                  <span>Đọc hành lễ</span>
                </button>
                <button type="button" id="ph-btn-copy" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                  <span>Sao chép</span>
                </button>
                <button type="button" id="ph-btn-print" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">
                  <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                  <span>In / PDF</span>
                </button>
                <button type="button" id="ph-btn-png" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold" style="background: var(--ios-jade-soft); color: var(--ios-jade);">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i>
                  <span>Tải thẻ PNG</span>
                </button>
              </div>

              <!-- Live Personalized Prayer Text -->
              <div id="ph-live-text" class="p-3.5 rounded-xl text-[14.5px] leading-relaxed italic whitespace-pre-line" style="background: var(--ios-fill-secondary); color: var(--ios-label); border-left: 2.5px solid var(--ios-tint);">“${escapeHtml(buildPersonalizedPrayerText(activePrayer.text))}”</div>

              <!-- Interactive Offering Checklist (Mâm lễ chuẩn bị) -->
              ${offerings.length ? `
                <div class="p-3 rounded-xl space-y-2" style="background: var(--ios-fill-secondary);">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5">
                      <i data-lucide="check-circle-2" class="w-4 h-4" style="color: var(--ios-jade);"></i>
                      <span class="text-[12px] font-semibold" style="color: var(--ios-jade);">Mâm lễ chuẩn bị (${doneCount}/${offerings.length})</span>
                    </div>
                    ${doneCount > 0 ? `<button type="button" id="ph-reset-offerings" class="text-[11px] font-semibold" style="color: var(--ios-secondary);">Đặt lại</button>` : ''}
                  </div>
                  <div class="space-y-1.5">
                    ${offerings.map((item, idx) => {
                      const isChecked = checkedIdx.includes(idx);
                      return `
                        <label class="ph-offering-row ${isChecked ? 'checked' : ''}">
                          <input type="checkbox" data-ph-offering-idx="${idx}" ${isChecked ? 'checked' : ''} />
                          <span class="text-[12.5px] leading-snug" style="color: var(--ios-label);">${escapeHtml(item)}</span>
                        </label>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}

              ${activeMeta.etiquette ? `
                <div class="p-3 rounded-xl text-[12.5px] leading-relaxed" style="background: var(--ios-tint-soft); color: var(--ios-label);">
                  <strong style="color: var(--ios-tint);">Lưu ý nghi thức &amp; giờ lành:</strong> ${escapeHtml(activeMeta.etiquette)}
                </div>
              ` : ''}

              ${Array.isArray(activePrayer.hanVietNotes) && activePrayer.hanVietNotes.length ? `
                <div class="p-3 rounded-xl space-y-1.5" style="background: var(--ios-fill-secondary);">
                  <div class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--ios-jade);">Chú giải từ Hán–Việt cổ</div>
                  ${activePrayer.hanVietNotes.map(n => `<div class="text-xs leading-relaxed" style="color: var(--ios-secondary);"><strong style="color: var(--ios-label);">${escapeHtml(n.term)}:</strong> ${escapeHtml(n.meaning)}</div>`).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}
        `;
        safeCreateIcons();
      }

      function setPrayerHubOpen(open, initialId) {
        if (!hubBackdrop) return;
        if (open) {
          if (initialId && CUSTOM_PRAYERS[initialId]) {
            hubState.selectedId = initialId;
            hubState.group = 'all';
            hubState.query = '';
          }
          renderPrayerHub();
          hubBackdrop.classList.add('open');
        } else {
          hubBackdrop.classList.remove('open');
        }
      }

      window.setPrayerHubOpen = setPrayerHubOpen;

      if (btnCloseHub) btnCloseHub.addEventListener('click', () => setPrayerHubOpen(false));
      if (hubBackdrop) {
        hubBackdrop.addEventListener('click', e => {
          if (e.target === hubBackdrop) { setPrayerHubOpen(false); return; }

          const grpBtn = e.target.closest('[data-ph-group]');
          if (grpBtn) {
            hubState.group = grpBtn.dataset.phGroup;
            renderPrayerHub();
            return;
          }
          const selBtn = e.target.closest('[data-ph-select]');
          if (selBtn) {
            hubState.selectedId = selBtn.dataset.phSelect;
            renderPrayerHub();
            return;
          }
          if (e.target.closest('#ph-clear-search')) {
            hubState.query = '';
            renderPrayerHub();
            return;
          }
          if (e.target.closest('#ph-reset-date')) {
            const p = Object.assign({}, state.prayerProfile || loadPrayerProfile(), { ceremonyDate: '' });
            savePrayerProfile(p);
            renderPrayerHub();
            return;
          }
          if (e.target.closest('#ph-reset-offerings')) {
            const m = loadOfferingChecks();
            delete m[hubState.selectedId];
            saveOfferingChecks(m);
            renderPrayerHub();
            return;
          }
          if (e.target.closest('#ph-btn-reader')) {
            openPrayerReader(hubState.selectedId);
            return;
          }
          if (e.target.closest('#ph-btn-copy')) {
            const pr = CUSTOM_PRAYERS[hubState.selectedId];
            if (pr) {
              const txt = buildPersonalizedPrayerText(pr.text || '');
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(txt).then(() => showToast('Đã sao chép bài văn khấn cá nhân hóa')).catch(() => showToast('Không thể sao chép tự động'));
              } else {
                showToast('Đã sẵn sàng sao chép bài văn khấn');
              }
            }
            return;
          }
          if (e.target.closest('#ph-btn-print')) {
            const pr = CUSTOM_PRAYERS[hubState.selectedId];
            if (pr) printPersonalizedPrayer(pr.title, buildPersonalizedPrayerText(pr.text || ''));
            return;
          }
          if (e.target.closest('#ph-btn-png')) {
            exportPrayerCardPng(hubState.selectedId);
            return;
          }
          const openCustBtn = e.target.closest('[data-ph-open-custom]');
          if (openCustBtn) {
            const cid = openCustBtn.dataset.phOpenCustom;
            setPrayerHubOpen(false);
            openCustom(cid);
            return;
          }
        });

        hubBackdrop.addEventListener('change', e => {
          const cb = e.target.closest('[data-ph-offering-idx]');
          if (cb) {
            const idx = Number(cb.dataset.phOfferingIdx);
            const m = loadOfferingChecks();
            const arr = Array.isArray(m[hubState.selectedId]) ? m[hubState.selectedId].slice() : [];
            if (cb.checked) {
              if (!arr.includes(idx)) arr.push(idx);
            } else {
              const pos = arr.indexOf(idx);
              if (pos >= 0) arr.splice(pos, 1);
            }
            m[hubState.selectedId] = arr;
            saveOfferingChecks(m);
            renderPrayerHub();
            return;
          }
          if (e.target.id === 'ph-ceremony-date') {
            hubState.profileOpen = true;
            const p = Object.assign({}, state.prayerProfile || loadPrayerProfile(), { ceremonyDate: e.target.value || '' });
            savePrayerProfile(p);
            const liveEl = document.getElementById('ph-live-text');
            const pr = CUSTOM_PRAYERS[hubState.selectedId];
            if (liveEl && pr) liveEl.textContent = '“' + buildPersonalizedPrayerText(pr.text || '') + '”';
            const lunPrev = document.getElementById('ph-lunar-preview');
            if (lunPrev) lunPrev.innerHTML = 'Âm lịch điền sẵn: <strong style="color: var(--ios-label);">' + escapeHtml(formatLunarDateForInput(p.ceremonyDate || '')) + '</strong>';
            return;
          }
        });

        hubBackdrop.addEventListener('input', e => {
          if (e.target.id === 'ph-search-input') {
            hubState.query = e.target.value;
            const pos = e.target.selectionStart;
            renderPrayerHub();
            const inp = document.getElementById('ph-search-input');
            if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (_) {} }
            return;
          }
          if (['ph-host-name', 'ph-family-members', 'ph-host-addr', 'ph-honoree', 'ph-wish'].includes(e.target.id)) {
            hubState.profileOpen = true;
            const p = Object.assign({}, state.prayerProfile || loadPrayerProfile(), {
              hostName: (document.getElementById('ph-host-name')?.value || '').trim(),
              familyMembers: (document.getElementById('ph-family-members')?.value || '').trim(),
              address: (document.getElementById('ph-host-addr')?.value || '').trim(),
              honoree: (document.getElementById('ph-honoree')?.value || '').trim(),
              wish: (document.getElementById('ph-wish')?.value || '').trim()
            });
            savePrayerProfile(p);
            const liveEl = document.getElementById('ph-live-text');
            const pr = CUSTOM_PRAYERS[hubState.selectedId];
            if (liveEl && pr) liveEl.textContent = '“' + buildPersonalizedPrayerText(pr.text || '') + '”';
          }
        });
      }

      // Global click delegation for launching Prayer Hub from Sidebar or Detail
      document.addEventListener('click', e => {
        const trigger = e.target.closest('[data-open-prayer-hub]');
        if (trigger) {
          const initId = trigger.dataset.openPrayerHub;
          setPrayerHubOpen(true, initId && initId !== '1' ? initId : undefined);
        }
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && hubBackdrop && hubBackdrop.classList.contains('open')) {
          setPrayerHubOpen(false);
        }
      });
    })();

  
    /* === Đợt X (v13.5.0): Lịch Tháng 3.0 & Sổ tay Gia đình 3.0 wiring === */
    (function () {
      document.addEventListener('click', e => {
        const calFBtn = e.target.closest('[data-cal-filter]');
        if (calFBtn) {
          state.calFilter = calFBtn.dataset.calFilter || 'all';
          renderSidebar();
          return;
        }
        const prDateBtn = e.target.closest('[data-open-prayer-date]');
        if (prDateBtn) {
          const iso = prDateBtn.dataset.openPrayerDate || '';
          const pid = prDateBtn.dataset.openPrayerId || 'tho-cung-to-tien';
          if (iso) {
            const prof = Object.assign({}, state.prayerProfile || loadPrayerProfile(), { ceremonyDate: iso });
            savePrayerProfile(prof);
          }
          if (typeof setPrayerHubOpen === 'function') setPrayerHubOpen(true, pid);
          return;
        }
        const qAddBtn = e.target.closest('[data-quick-add-fam-day]');
        if (qAddBtn) {
          const ld = Number(qAddBtn.dataset.quickAddFamDay);
          const lm = Number(qAddBtn.dataset.quickAddFamMonth);
          state.famEditingId = '';
          state.famDraft = { title: '', lDay: ld, lMonth: lm, category: 'gio', customId: 'tho-cung-to-tien', note: '' };
          state.activeTab = 'saved';
          state.savedSubTab = 'family';
          if (typeof syncTabUI === 'function') syncTabUI();
          renderSidebar();
          showToast(`Đã điền sẵn ngày Âm ${ld}/${lm} vào Sổ tay Gia đình`);
          return;
        }
      });

      document.addEventListener('change', e => {
        if (e.target.id === 'cal-jump-month') {
          state.calMonth = parseInt(e.target.value, 10) || (new Date().getMonth() + 1);
          renderSidebar();
        } else if (e.target.id === 'cal-jump-year') {
          state.calYear = parseInt(e.target.value, 10) || new Date().getFullYear();
          renderSidebar();
        }
      });
    })();

  
    /* === Đợt Y (v13.5.0): Đấu trí Gia đình 2–4 người (Pass-and-Play) === */
    (function () {
      const PARTY_NAMES_KEY = 'nepviet_party_names_v1';
      function loadPartyNames() {
        try {
          const arr = JSON.parse(localStorage.getItem(PARTY_NAMES_KEY) || '[]');
          if (Array.isArray(arr) && arr.length >= 2) return arr;
        } catch (_) {}
        return ['Người chơi 1', 'Người chơi 2', 'Người chơi 3', 'Người chơi 4'];
      }
      function savePartyNames(arr) {
        try { localStorage.setItem(PARTY_NAMES_KEY, JSON.stringify(arr)); } catch (_) {}
      }

      const partyState = {
        phase: 'setup', // 'setup' | 'playing' | 'done'
        playerCount: 2,
        names: loadPartyNames(),
        topic: 'all',
        roundsPerPlayer: 3,
        players: [], // { name, score, correct, streak, maxStreak }
        questions: [],
        turnIdx: 0,
        picked: -1
      };
      window.__nepvietPartyState = partyState;

      // Upgrade buildStudyModeBarHtml to add 4th tab: 'Gia đình'
      const origModeBar = window.buildStudyModeBarHtml;
      window.buildStudyModeBarHtml = buildStudyModeBarHtml = function () {
        const totalCards = Object.keys(GLOSSARY).length + FOLK_PROVERBS.length + CUSTOMS.length;
        const streak = studyState.dailyData.streak || 0;
        return `
          <div class="ios-segmented w-full mb-2">
            <button type="button" data-study-mode="quiz" class="ios-seg-btn ${studyState.mode === 'quiz' ? 'active' : ''}">Đấu trí</button>
            <button type="button" data-study-mode="party" class="ios-seg-btn ${studyState.mode === 'party' ? 'active' : ''}">Gia đình</button>
            <button type="button" data-study-mode="flashcard" class="ios-seg-btn ${studyState.mode === 'flashcard' ? 'active' : ''}">Thẻ nhớ (${totalCards})</button>
            <button type="button" data-study-mode="daily" class="ios-seg-btn ${studyState.mode === 'daily' ? 'active' : ''}">Hôm nay${streak > 0 ? ' 🔥' + streak : ''}</button>
          </div>
        `;
      };

      const customCatMap = {};
      for (const c of CUSTOMS) customCatMap[c.id] = c.category;

      function startPartyMatch() {
        const pool = partyState.topic === 'all'
          ? QUIZ_QUESTIONS.slice()
          : QUIZ_QUESTIONS.filter(q => customCatMap[q.customId] === partyState.topic);
        const usable = pool.length >= partyState.playerCount * 2 ? pool : QUIZ_QUESTIONS.slice();
        // Fisher-Yates shuffle
        for (let i = usable.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [usable[i], usable[j]] = [usable[j], usable[i]];
        }
        const totalTurns = Math.min(usable.length, partyState.playerCount * partyState.roundsPerPlayer);
        partyState.questions = usable.slice(0, totalTurns);
        partyState.players = Array.from({ length: partyState.playerCount }, (_, i) => ({
          name: (partyState.names[i] || `Người chơi ${i + 1}`).trim() || `Người chơi ${i + 1}`,
          score: 0,
          correct: 0,
          streak: 0,
          maxStreak: 0
        }));
        partyState.turnIdx = 0;
        partyState.picked = -1;
        partyState.phase = 'playing';
        renderQuiz();
      }

      function exportFamilyPartyPng() {
        if (!partyState.players.length) return;
        const ranked = partyState.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, 0, 1350);
        grad.addColorStop(0, '#FBF6EC');
        grad.addColorStop(1, '#F1E2C6');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1350);

        ctx.strokeStyle = '#8B261D';
        ctx.lineWidth = 8;
        ctx.strokeRect(42, 42, 996, 1266);
        ctx.strokeStyle = 'rgba(139, 38, 29, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(58, 58, 964, 1234);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#8B261D';
        ctx.font = '700 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('NẾP VIỆT · ĐẤU TRÍ GIA ĐÌNH', 540, 130);

        ctx.fillStyle = '#241812';
        ctx.font = '700 48px Georgia, "Times New Roman", serif';
        ctx.fillText('BẢNG VÀNG TRI THỨC VIỆT', 540, 200);

        const today = new Date();
        ctx.fillStyle = '#6B5B50';
        ctx.font = 'italic 24px Georgia, "Times New Roman", serif';
        ctx.fillText(`Ngày ${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()} · ${partyState.questions.length} câu hỏi văn hóa`, 540, 250);

        // Winner highlight box
        const champ = ranked[0];
        ctx.fillStyle = 'rgba(139, 38, 29, 0.08)';
        ctx.fillRect(100, 300, 880, 190);
        ctx.strokeStyle = '#8B261D';
        ctx.lineWidth = 2;
        ctx.strokeRect(100, 300, 880, 190);

        ctx.fillStyle = '#8B261D';
        ctx.font = '700 22px -apple-system, sans-serif';
        ctx.fillText('QUÁN QUÂN GIA ĐÌNH', 540, 350);
        ctx.fillStyle = '#241812';
        ctx.font = '700 44px Georgia, serif';
        ctx.fillText(champ.name, 540, 412);
        ctx.fillStyle = '#0F766E';
        ctx.font = '700 26px -apple-system, sans-serif';
        ctx.fillText(`${champ.score} điểm · Đúng ${champ.correct}/${partyState.roundsPerPlayer} câu`, 540, 460);

        // Full ranking rows
        const medals = ['Hạng 1', 'Hạng 2', 'Hạng 3', 'Hạng 4'];
        let y = 560;
        ranked.forEach((pl, idx) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(100, y, 880, 115);
          ctx.strokeStyle = 'rgba(36, 24, 18, 0.14)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(100, y, 880, 115);

          ctx.textAlign = 'left';
          ctx.fillStyle = idx === 0 ? '#8B261D' : '#6B5B50';
          ctx.font = '700 24px -apple-system, sans-serif';
          ctx.fillText(medals[idx] || `#${idx + 1}`, 136, y + 48);

          ctx.fillStyle = '#241812';
          ctx.font = '700 32px Georgia, serif';
          ctx.fillText(pl.name, 136, y + 90);

          ctx.textAlign = 'right';
          ctx.fillStyle = '#8B261D';
          ctx.font = '700 34px -apple-system, sans-serif';
          ctx.fillText(`${pl.score} điểm`, 944, y + 54);
          ctx.fillStyle = '#6B5B50';
          ctx.font = '500 22px -apple-system, sans-serif';
          ctx.fillText(`Đúng ${pl.correct} câu · Chuỗi tối đa ${pl.maxStreak}`, 944, y + 90);
          y += 140;
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = '#7A6A5E';
        ctx.font = '500 20px -apple-system, sans-serif';
        ctx.fillText('Nếp Việt v13.5.0 — Bách khoa Phong tục Việt Nam (100% Ngoại tuyến)', 540, 1264);

        try {
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = `nepviet-bang-vang-gia-dinh-${today.toISOString().slice(0, 10)}.png`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          showToast('Đã tải Bảng Vàng Đấu trí Gia đình PNG');
        } catch (_) {
          showToast('Không thể xuất ảnh PNG trên trình duyệt này');
        }
      }
      window.exportFamilyPartyPng = exportFamilyPartyPng;

      function renderPartyMode() {
        const body = document.getElementById('quiz-body');
        const prog = document.getElementById('quiz-progress-label');
        if (!body) return;
        const bar = buildStudyModeBarHtml();

        if (partyState.phase === 'setup') {
          if (prog) prog.textContent = 'Đấu trí 2–4 người';
          const catOpts = [
            { id: 'all', name: `Tất cả (${QUIZ_QUESTIONS.length} câu)` },
            ...CATEGORIES.map(c => ({ id: c.id, name: c.name }))
          ];
          body.innerHTML = `
            ${bar}
            <div class="rounded-2xl p-4 space-y-3" style="background: var(--ios-surface); border: 0.5px solid var(--ios-separator);">
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--ios-tint);">Chuyền máy chơi cùng người thân</div>
                <h3 class="editorial-serif text-[20px] font-semibold mt-0.5">Đấu trí Gia đình 2–4 người</h3>
                <p class="text-xs mt-1 leading-relaxed" style="color: var(--ios-secondary);">Lần lượt từng thành viên trả lời câu hỏi văn hóa Việt. Đúng +10 điểm, trả lời đúng liên tiếp cộng thêm +5 điểm chuỗi.</p>
              </div>
              <div>
                <div class="text-xs font-semibold mb-1.5">Số người chơi</div>
                <div class="grid grid-cols-3 gap-2">
                  ${[2, 3, 4].map(n => `
                    <button type="button" data-party-count="${n}" class="py-2 rounded-xl text-xs font-semibold transition" style="background: ${partyState.playerCount === n ? 'var(--ios-tint)' : 'var(--ios-fill)'}; color: ${partyState.playerCount === n ? '#fff' : 'var(--ios-label)'};">${n} người</button>
                  `).join('')}
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="text-xs font-semibold">Tên người chơi</div>
                <div class="grid grid-cols-2 gap-2">
                  ${Array.from({ length: partyState.playerCount }, (_, i) => `
                    <input type="text" data-party-name-idx="${i}" value="${escapeHtml(partyState.names[i] || `Người chơi ${i + 1}`)}" placeholder="Tên người ${i + 1}" class="px-3 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);" />
                  `).join('')}
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <div class="text-xs font-semibold mb-1">Chủ đề</div>
                  <select id="party-topic-select" class="w-full px-2.5 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);">
                    ${catOpts.map(co => `<option value="${co.id}" ${partyState.topic === co.id ? 'selected' : ''}>${escapeHtml(co.name)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <div class="text-xs font-semibold mb-1">Số câu mỗi người</div>
                  <select id="party-rounds-select" class="w-full px-2.5 py-2 rounded-xl text-xs border-0" style="background: var(--ios-fill); color: var(--ios-label);">
                    <option value="3" ${partyState.roundsPerPlayer === 3 ? 'selected' : ''}>3 câu / người (nhanh)</option>
                    <option value="5" ${partyState.roundsPerPlayer === 5 ? 'selected' : ''}>5 câu / người (đầy đủ)</option>
                  </select>
                </div>
              </div>
              <button type="button" id="btn-party-start" class="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style="background: var(--ios-tint);">Bắt đầu Đấu trí Gia đình</button>
            </div>
          `;
          safeCreateIcons();
          return;
        }

        if (partyState.phase === 'playing') {
          const q = partyState.questions[partyState.turnIdx];
          const pIdx = partyState.turnIdx % partyState.players.length;
          const activePlayer = partyState.players[pIdx];
          const roundNum = Math.floor(partyState.turnIdx / partyState.players.length) + 1;
          const totalRounds = Math.ceil(partyState.questions.length / partyState.players.length);
          const nextIdx = (partyState.turnIdx + 1) % partyState.players.length;
          const isLastTurn = partyState.turnIdx + 1 >= partyState.questions.length;
          if (prog) prog.textContent = `Vòng ${roundNum}/${totalRounds} · ${activePlayer.name}`;

          body.innerHTML = `
            ${bar}
            <div class="party-score-strip mb-2">
              ${partyState.players.map((pl, idx) => `
                <div class="party-score-pill ${idx === pIdx ? 'active' : ''}">
                  <div class="text-[11px] font-semibold truncate" style="color: ${idx === pIdx ? 'var(--ios-tint)' : 'var(--ios-secondary)'};">${escapeHtml(pl.name)}</div>
                  <div class="text-[15px] font-bold" style="color: var(--ios-label);">${pl.score}</div>
                </div>
              `).join('')}
            </div>

            <div class="rounded-2xl p-4 space-y-3" style="background: var(--ios-surface); border: 0.5px solid var(--ios-separator);">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-bold text-white" style="background: var(--ios-tint);">Lượt của: ${escapeHtml(activePlayer.name)}</span>
                <span class="text-[11px] font-semibold" style="color: var(--ios-secondary);">Câu ${partyState.turnIdx + 1}/${partyState.questions.length}</span>
              </div>
              <div class="editorial-serif text-[17.5px] font-semibold leading-snug">${escapeHtml(q.question)}</div>
              <div class="space-y-2">
                ${q.options.map((opt, oi) => {
                  let bg = 'var(--ios-fill-secondary)';
                  let color = 'var(--ios-label)';
                  let border = '0.5px solid var(--ios-separator)';
                  if (partyState.picked >= 0) {
                    if (oi === q.answer) {
                      bg = 'var(--ios-jade-soft)';
                      color = 'var(--ios-jade)';
                      border = '1.5px solid var(--ios-jade)';
                    } else if (oi === partyState.picked && oi !== q.answer) {
                      bg = 'var(--ios-tint-soft)';
                      color = 'var(--ios-tint)';
                      border = '1.5px solid var(--ios-tint)';
                    }
                  }
                  return `<button type="button" data-party-pick="${oi}" ${partyState.picked >= 0 ? 'disabled' : ''} class="w-full text-left px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition" style="background: ${bg}; color: ${color}; border: ${border};">${escapeHtml(opt)}</button>`;
                }).join('')}
              </div>

              ${partyState.picked >= 0 ? `
                <div class="p-3 rounded-xl text-xs leading-relaxed" style="background: var(--ios-fill-secondary); color: var(--ios-secondary);">
                  <strong style="color: ${partyState.picked === q.answer ? 'var(--ios-jade)' : 'var(--ios-tint)'};">${partyState.picked === q.answer ? 'Chính xác!' : 'Chưa đúng!'}</strong>
                  ${escapeHtml(q.explanation || '')}
                </div>
                <button type="button" id="btn-party-next" class="w-full py-2.5 rounded-xl text-xs font-semibold text-white" style="background: var(--ios-tint);">
                  ${isLastTurn ? 'Xem Bảng Vàng Kết quả →' : `Chuyển máy cho ${escapeHtml(partyState.players[nextIdx].name)} →`}
                </button>
              ` : ''}
            </div>
          `;
          safeCreateIcons();
          return;
        }

        // Done phase (Podium)
        const ranked = partyState.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct);
        if (prog) prog.textContent = 'Bảng Vàng Gia đình';
        const rankLabels = ['Quán quân', 'Á quân', 'Hạng 3', 'Hạng 4'];
        body.innerHTML = `
          ${bar}
          <div class="rounded-2xl p-4 space-y-3" style="background: var(--ios-surface); border: 0.5px solid var(--ios-separator);">
            <div class="text-center">
              <div class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--ios-tint);">Tổng kết Đấu trí Gia đình</div>
              <h3 class="editorial-serif text-[22px] font-semibold mt-0.5">${escapeHtml(ranked[0].name)} dẫn đầu!</h3>
            </div>
            <div class="space-y-2">
              ${ranked.map((pl, idx) => `
                <div class="party-podium-row ${idx === 0 ? 'winner' : ''}">
                  <div class="min-w-0">
                    <div class="text-[11px] font-bold" style="color: ${idx === 0 ? 'var(--ios-tint)' : 'var(--ios-secondary)'};">${rankLabels[idx] || `#${idx + 1}`}</div>
                    <div class="text-[15px] font-semibold truncate">${escapeHtml(pl.name)}</div>
                    <div class="text-[11px]" style="color: var(--ios-secondary);">Đúng ${pl.correct}/${partyState.roundsPerPlayer} câu · Chuỗi tối đa ${pl.maxStreak}</div>
                  </div>
                  <div class="text-[20px] font-bold shrink-0" style="color: var(--ios-tint);">${pl.score} đ</div>
                </div>
              `).join('')}
            </div>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <button type="button" id="btn-party-export-png" class="py-2.5 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5" style="background: var(--ios-jade);">
                <i data-lucide="download" class="w-3.5 h-3.5"></i><span>Tải Bảng Vàng PNG</span>
              </button>
              <button type="button" id="btn-party-restart" class="py-2.5 rounded-xl text-xs font-semibold" style="background: var(--ios-fill); color: var(--ios-label);">Chơi ván mới</button>
            </div>
          </div>
        `;
        safeCreateIcons();
      }

      // Wrap global renderQuiz so 'party' mode routes cleanly
      const prevRenderQuiz = window.renderQuiz || renderQuiz;
      window.renderQuiz = renderQuiz = function () {
        if (studyState.mode === 'party') {
          renderPartyMode();
          return;
        }
        return prevRenderQuiz.apply(this, arguments);
      };

      const qBody = document.getElementById('quiz-body');
      if (qBody) {
        qBody.addEventListener('click', e => {
          const cntBtn = e.target.closest('[data-party-count]');
          if (cntBtn) {
            partyState.playerCount = Number(cntBtn.dataset.partyCount) || 2;
            renderPartyMode();
            return;
          }
          if (e.target.closest('#btn-party-start')) {
            startPartyMatch();
            return;
          }
          const pickBtn = e.target.closest('[data-party-pick]');
          if (pickBtn && partyState.phase === 'playing' && partyState.picked < 0) {
            const idx = Number(pickBtn.dataset.partyPick);
            partyState.picked = idx;
            const q = partyState.questions[partyState.turnIdx];
            const pl = partyState.players[partyState.turnIdx % partyState.players.length];
            if (idx === q.answer) {
              pl.correct += 1;
              pl.streak += 1;
              if (pl.streak > pl.maxStreak) pl.maxStreak = pl.streak;
              pl.score += 10 + (pl.streak >= 2 ? 5 : 0);
            } else {
              pl.streak = 0;
            }
            renderPartyMode();
            return;
          }
          if (e.target.closest('#btn-party-next')) {
            if (partyState.turnIdx + 1 >= partyState.questions.length) {
              partyState.phase = 'done';
            } else {
              partyState.turnIdx += 1;
              partyState.picked = -1;
            }
            renderPartyMode();
            return;
          }
          if (e.target.closest('#btn-party-export-png')) {
            exportFamilyPartyPng();
            return;
          }
          if (e.target.closest('#btn-party-restart')) {
            partyState.phase = 'setup';
            renderPartyMode();
            return;
          }
        });
        qBody.addEventListener('input', e => {
          const idxAttr = e.target.dataset && e.target.dataset.partyNameIdx;
          if (idxAttr !== undefined) {
            partyState.names[Number(idxAttr)] = e.target.value;
            savePartyNames(partyState.names);
          }
        });
        qBody.addEventListener('change', e => {
          if (e.target.id === 'party-topic-select') {
            partyState.topic = e.target.value || 'all';
          } else if (e.target.id === 'party-rounds-select') {
            partyState.roundsPerPlayer = Number(e.target.value) || 3;
          }
        });
      }
    })();

  
    /* === Đợt Z (v13.5.0): Thẻ Sức khỏe & Chẩn đoán PWA trong Cài đặt === */
    (function () {
      const settingsBackdrop = document.getElementById('settings-backdrop');
      if (!settingsBackdrop) return;
      const scrollArea = settingsBackdrop.querySelector('.scroll-area');
      if (!scrollArea) return;

      function calcLocalStorageKB() {
        let total = 0;
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('nepviet')) {
              total += (k.length + (localStorage.getItem(k) || '').length) * 2;
            }
          }
        } catch (_) {}
        return (total / 1024).toFixed(1);
      }

      function renderPwaHealthCard() {
        let card = document.getElementById('pwa-health-card');
        if (!card) {
          card = document.createElement('div');
          card.id = 'pwa-health-card';
          card.className = 'ios-group p-3.5 space-y-2';
          scrollArea.appendChild(card);
        }
        const d = window.NEPVIET_DATA || {};
        const totalPhotos = Object.keys(d.CUSTOM_PHOTOS || {}).length +
          Object.values(d.CUSTOM_EXTRA_PHOTOS || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
        const online = typeof navigator !== 'undefined' ? navigator.onLine : true;
        card.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div class="text-[12px] font-bold uppercase tracking-wide" style="color: var(--ios-tint);">Chẩn đoán &amp; Dữ liệu PWA v13.5.0</div>
            <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold" style="background: var(--ios-jade-soft); color: var(--ios-jade);">${online ? 'Sẵn sàng ngoại tuyến' : 'Đang chạy ngoại tuyến'}</span>
          </div>
          <div class="grid grid-cols-2 gap-1.5 text-[11.5px]" style="color: var(--ios-secondary);">
            <div>Phong tục: <strong style="color: var(--ios-label);">${(d.CUSTOMS || []).length}</strong></div>
            <div>Kho ảnh WebP: <strong style="color: var(--ios-label);">${totalPhotos}</strong></div>
            <div>Văn khấn: <strong style="color: var(--ios-label);">${Object.keys(d.CUSTOM_PRAYERS || {}).length} bài</strong></div>
            <div>Xưng hô 3 miền: <strong style="color: var(--ios-label);">${(d.KINSHIP_GUIDE || []).length} vai</strong></div>
            <div>Đối chiếu 3 miền: <strong style="color: var(--ios-label);">${(d.REGIONAL_COMPARISONS || []).length} chủ đề</strong></div>
            <div>Ca dao · Đố vui: <strong style="color: var(--ios-label);">${(d.FOLK_PROVERBS || []).length} · ${(d.QUIZ_QUESTIONS || []).length}</strong></div>
          </div>
          <div class="flex items-center justify-between gap-2 pt-1.5 text-[11px]" style="border-top: 0.5px solid var(--ios-separator); color: var(--ios-secondary);">
            <span>Dữ liệu riêng tư trên máy: <strong style="color: var(--ios-label);">${calcLocalStorageKB()} KB</strong></span>
            <span>Nguồn trích dẫn: <strong style="color: var(--ios-label);">${Object.keys(d.SOURCES || {}).length}</strong></span>
          </div>
        `;
      }

      const btnSettings = document.getElementById('btn-open-settings');
      if (btnSettings) btnSettings.addEventListener('click', () => setTimeout(renderPwaHealthCard, 30));
      renderPwaHealthCard();
    })();
