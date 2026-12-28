/**
 * Nếp Việt v6.4.1 — Multi-Tier Vietnamese Neural TTS Cloudflare Worker
 * -------------------------------------------------------------------
 * Tối ưu hóa cho 1 khóa duy nhất GOOGLE_TTS_API_KEY (tổng 6.000.000 ký tự miễn phí/tháng):
 *   Tầng 1: Google Cloud Chirp 3: HD (vi-VN-Chirp3-HD-Achernar / Achird — 1M ký tự miễn phí/tháng)
 *   Tầng 2: Google Cloud Neural2    (vi-VN-Neural2-A / Neural2-D — 1M ký tự miễn phí/tháng)
 *   Tầng 3: Google Cloud WaveNet    (vi-VN-Wavenet-A / Wavenet-B — 4M ký tự miễn phí/tháng)
 *   Tầng 4: VieNeu-TTS              (3 miền Bắc – Trung – Nam dự phòng)
 *
 * Kết hợp Cache theo mã băm SHA-256 (Cloudflare Edge Cache + tùy chọn R2 Bucket env.TTS_BUCKET)
 * giúp mỗi đoạn văn bản chỉ tốn đúng 1 lần gọi API duy nhất.
 *
 * Biến môi trường (Secrets) trong Cloudflare Dashboard -> Settings -> Variables:
 *   - GOOGLE_TTS_API_KEY    (Bắt buộc cho 3 tầng Google — tổng 6M ký tự miễn phí/tháng)
 *   - VIENEU_API_KEY        (Tùy chọn — nếu dùng VieNeu Cloud trả phí)
 *   - TTS_BUCKET            (Tùy chọn — R2 Bucket binding để lưu vĩnh viễn audio)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Expose-Headers': 'X-TTS-Provider, X-TTS-Cache'
};

async function sha256Hex(str) {
  const data = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function isMaleVoice(voice) {
  const v = String(voice || '').toLowerCase();
  return (
    v.includes('achird') ||
    v.includes('nam') ||
    v.includes('đăng') ||
    v.includes('dang') ||
    v.includes('tuyên') ||
    v.includes('tuyen') ||
    v.endsWith('-d') ||
    v.endsWith('-b')
  );
}

function mapVoiceToChirp3(voice) {
  const v = String(voice || '').trim();
  if (v.startsWith('vi-VN-Chirp3-HD-')) return v;
  return isMaleVoice(v) ? 'vi-VN-Chirp3-HD-Achird' : 'vi-VN-Chirp3-HD-Achernar';
}

function mapVoiceToNeural2(voice) {
  const v = String(voice || '').trim();
  if (v.startsWith('vi-VN-Neural2-')) return v;
  return isMaleVoice(v) ? 'vi-VN-Neural2-D' : 'vi-VN-Neural2-A';
}

function mapVoiceToWaveNet(voice) {
  const v = String(voice || '').trim();
  if (v.startsWith('vi-VN-Wavenet-')) return v;
  return isMaleVoice(v) ? 'vi-VN-Wavenet-B' : 'vi-VN-Wavenet-A';
}

async function callGoogleTts(text, voiceName, env, includeRate, providerTag) {
  if (!env.GOOGLE_TTS_API_KEY) {
    throw new Error('Google TTS key not configured');
  }
  const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(env.GOOGLE_TTS_API_KEY.trim())}`;
  const audioConfig = includeRate
    ? { audioEncoding: 'MP3', speakingRate: 1.0 }
    : { audioEncoding: 'MP3' };

  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: 'vi-VN', name: voiceName },
      audioConfig
    })
  });
  if (!resp.ok) {
    const errText = await resp.text().catch(() => '');
    throw new Error(`${providerTag} HTTP ${resp.status}: ${errText.slice(0, 120)}`);
  }
  const json = await resp.json();
  if (!json.audioContent) throw new Error(`${providerTag} empty audioContent`);
  const bin = atob(json.audioContent);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  if (bytes.byteLength < 200) throw new Error(`${providerTag} audio too short`);
  return { buffer: bytes.buffer, contentType: 'audio/mpeg', provider: providerTag };
}

async function synthGoogleChirp3(text, voice, env) {
  return callGoogleTts(text, mapVoiceToChirp3(voice), env, false, 'google-chirp3');
}

async function synthGoogleNeural2(text, voice, env) {
  return callGoogleTts(text, mapVoiceToNeural2(voice), env, true, 'google-neural2');
}

async function synthGoogleWaveNet(text, voice, env) {
  return callGoogleTts(text, mapVoiceToWaveNet(voice), env, true, 'google-wavenet');
}

async function synthVieNeu(text, voice, env) {
  const isPaid = !!(env.VIENEU_API_KEY && env.VIENEU_API_KEY.trim());
  const url = isPaid
    ? 'https://api.vieneu.io/api/v1/audio/speech'
    : 'https://api.vieneu.io/api/v1/free/audio/speech';
  const headers = { 'Content-Type': 'application/json' };
  if (isPaid) headers['Authorization'] = `Bearer ${env.VIENEU_API_KEY.trim()}`;
  const cleanVoice = (voice && !voice.startsWith('vi-VN-')) ? voice : 'duyen-ha-my';
  const body = isPaid
    ? { model: 'tts-1', input: text, voice: cleanVoice }
    : { input: text, voice: cleanVoice };

  const resp = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!resp.ok) throw new Error(`VieNeu HTTP ${resp.status}`);
  const buf = await resp.arrayBuffer();
  if (buf.byteLength < 200) throw new Error('VieNeu empty audio');
  return { buffer: buf, contentType: resp.headers.get('Content-Type') || 'audio/mpeg', provider: 'vieneu' };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
    }

    let payload;
    try {
      payload = await request.json();
    } catch (_) {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    const text = String(payload.input || '').trim().slice(0, 1500);
    const voice = String(payload.voice || 'vi-VN-Chirp3-HD-Achernar').trim();
    const requestedProvider = String(payload.provider || 'auto').toLowerCase();
    if (!text) {
      return new Response(JSON.stringify({ error: 'Empty input' }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    const cacheKeyHash = await sha256Hex(`v2|${requestedProvider}|${voice}|${text}`);
    const cacheUrl = new URL(`https://tts-cache.nepviet.internal/${cacheKeyHash}.mp3`);
    const edgeCache = caches.default;

    // 1. Check Cloudflare Edge Cache
    const edgeHit = await edgeCache.match(cacheUrl);
    if (edgeHit) {
      const h = new Headers(edgeHit.headers);
      Object.entries(CORS_HEADERS).forEach(([k, v]) => h.set(k, v));
      h.set('X-TTS-Cache', 'EDGE-HIT');
      return new Response(edgeHit.body, { status: 200, headers: h });
    }

    // 2. Check optional Cloudflare R2 Bucket
    if (env.TTS_BUCKET) {
      try {
        const obj = await env.TTS_BUCKET.get(`tts/${cacheKeyHash}.mp3`);
        if (obj) {
          const buf = await obj.arrayBuffer();
          const res = new Response(buf, {
            status: 200,
            headers: {
              ...CORS_HEADERS,
              'Content-Type': 'audio/mpeg',
              'Cache-Control': 'public, max-age=31536000, immutable',
              'X-TTS-Provider': (obj.customMetadata && obj.customMetadata.provider) || 'r2',
              'X-TTS-Cache': 'R2-HIT'
            }
          });
          ctx.waitUntil(edgeCache.put(cacheUrl, res.clone()));
          return res;
        }
      } catch (_) {}
    }

    // 3. Build failover chain (Chirp 3 HD -> Neural2 -> WaveNet -> VieNeu)
    let chain = ['google-chirp3', 'google-neural2', 'google-wavenet', 'vieneu'];
    if (requestedProvider === 'google' || requestedProvider === 'google-neural2' || voice.startsWith('vi-VN-Neural2-')) {
      chain = ['google-neural2', 'google-chirp3', 'google-wavenet', 'vieneu'];
    } else if (requestedProvider === 'google-wavenet' || voice.startsWith('vi-VN-Wavenet-')) {
      chain = ['google-wavenet', 'google-neural2', 'google-chirp3', 'vieneu'];
    } else if (requestedProvider === 'vieneu') {
      chain = ['vieneu', 'google-chirp3', 'google-neural2', 'google-wavenet'];
    } else if (requestedProvider === 'google-chirp3' || voice.startsWith('vi-VN-Chirp3-HD-')) {
      chain = ['google-chirp3', 'google-neural2', 'google-wavenet', 'vieneu'];
    }

    let result = null;
    const errors = [];
    for (const provider of chain) {
      try {
        if (provider === 'google-chirp3') result = await synthGoogleChirp3(text, voice, env);
        else if (provider === 'google-neural2') result = await synthGoogleNeural2(text, voice, env);
        else if (provider === 'google-wavenet') result = await synthGoogleWaveNet(text, voice, env);
        else if (provider === 'vieneu') result = await synthVieNeu(text, voice, env);
        if (result) break;
      } catch (err) {
        errors.push(`${provider}: ${err.message}`);
      }
    }

    if (!result) {
      return new Response(JSON.stringify({ error: 'All TTS providers failed', details: errors }), {
        status: 502,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' }
      });
    }

    const response = new Response(result.buffer, {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': result.contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-TTS-Provider': result.provider,
        'X-TTS-Cache': 'MISS'
      }
    });

    ctx.waitUntil(edgeCache.put(cacheUrl, response.clone()));
    if (env.TTS_BUCKET) {
      ctx.waitUntil(
        env.TTS_BUCKET.put(`tts/${cacheKeyHash}.mp3`, result.buffer, {
          httpMetadata: { contentType: result.contentType },
          customMetadata: { provider: result.provider, voice }
        }).catch(() => {})
      );
    }

    return response;
  }
};
