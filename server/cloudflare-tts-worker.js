/**
 * Nếp Việt v6.4.0 — Multi-Tier Vietnamese Neural TTS Cloudflare Worker
 * -------------------------------------------------------------------
 * Tự động chuyển tầng dự phòng chất lượng cao (không rơi về giọng máy trình duyệt):
 *   Tầng 1: VieNeu-TTS (3 miền Bắc – Trung – Nam)
 *   Tầng 2: Azure AI Speech Neural (vi-VN-HoaiMyNeural / vi-VN-NamMinhNeural, SSML chuẩn)
 *   Tầng 3: Google Cloud TTS Neural2 (vi-VN-Neural2-A / vi-VN-Neural2-D)
 *
 * Kết hợp Cache theo mã băm SHA-256 (Cloudflare Edge Cache + tùy chọn R2 Bucket env.TTS_BUCKET)
 * giúp mỗi đoạn văn bản chỉ tốn đúng 1 lần gọi API duy nhất.
 *
 * Biến môi trường (Secrets) trong Cloudflare Dashboard -> Settings -> Variables:
 *   - AZURE_SPEECH_KEY      (Tùy chọn — Free F0: 500.000 ký tự/tháng)
 *   - AZURE_SPEECH_REGION   (VD: southeastasia hoặc eastasia)
 *   - GOOGLE_TTS_API_KEY    (Tùy chọn — Free: 1.000.000 ký tự Neural2/tháng)
 *   - VIENEU_API_KEY        (Tùy chọn — nếu dùng VieNeu Cloud trả phí)
 *   - TTS_BUCKET            (Tùy chọn — R2 Bucket binding để lưu vĩnh viễn audio)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Expose-Headers': 'X-TTS-Provider, X-TTS-Cache'
};

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function sha256Hex(str) {
  const data = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function mapVoiceToAzure(voice) {
  const v = String(voice || '').toLowerCase();
  if (v === 'vi-vn-hoaimyneural' || v === 'vi-vn-namminhneural') return voice;
  if (v.includes('nam') || v.includes('đăng') || v.includes('dang') || v.includes('tuyên') || v.includes('tuyen') || v.endsWith('-d')) {
    return 'vi-VN-NamMinhNeural';
  }
  return 'vi-VN-HoaiMyNeural';
}

function mapVoiceToGoogle(voice) {
  const v = String(voice || '').toLowerCase();
  if (v.startsWith('vi-vn-neural2-') || v.startsWith('vi-vn-wavenet-')) return voice;
  if (v.includes('nam') || v.includes('đăng') || v.includes('dang') || v.includes('tuyên') || v.includes('tuyen')) {
    return 'vi-VN-Neural2-D';
  }
  return 'vi-VN-Neural2-A';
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

async function synthAzure(text, voice, env) {
  if (!env.AZURE_SPEECH_KEY || !env.AZURE_SPEECH_REGION) {
    throw new Error('Azure credentials not configured');
  }
  const azureVoice = mapVoiceToAzure(voice);
  const ssml = `<speak version="1.0" xml:lang="vi-VN"><voice name="${azureVoice}"><prosody rate="0%">${escapeXml(text)}</prosody></voice></speak>`;
  const endpoint = `https://${env.AZURE_SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Ocp-Apim-Subscription-Key': env.AZURE_SPEECH_KEY.trim(),
      'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
      'User-Agent': 'NepViet-PWA/6.4'
    },
    body: ssml
  });
  if (!resp.ok) throw new Error(`Azure HTTP ${resp.status}`);
  const buf = await resp.arrayBuffer();
  if (buf.byteLength < 200) throw new Error('Azure empty audio');
  return { buffer: buf, contentType: 'audio/mpeg', provider: 'azure' };
}

async function synthGoogle(text, voice, env) {
  if (!env.GOOGLE_TTS_API_KEY) {
    throw new Error('Google TTS key not configured');
  }
  const gVoice = mapVoiceToGoogle(voice);
  const endpoint = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(env.GOOGLE_TTS_API_KEY.trim())}`;
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: 'vi-VN', name: gVoice },
      audioConfig: { audioEncoding: 'MP3', speakingRate: 1.0 }
    })
  });
  if (!resp.ok) throw new Error(`Google TTS HTTP ${resp.status}`);
  const json = await resp.json();
  if (!json.audioContent) throw new Error('Google TTS empty audioContent');
  const bin = atob(json.audioContent);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { buffer: bytes.buffer, contentType: 'audio/mpeg', provider: 'google' };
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
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } });
    }

    const text = String(payload.input || '').trim().slice(0, 1500);
    const voice = String(payload.voice || 'duyen-ha-my').trim();
    const requestedProvider = String(payload.provider || 'auto').toLowerCase();
    if (!text) {
      return new Response(JSON.stringify({ error: 'Empty input' }), { status: 400, headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' } });
    }

    const cacheKeyHash = await sha256Hex(`${requestedProvider}|${voice}|${text}`);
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

    // 3. Build failover chain based on requested provider & voice prefix
    let chain = ['vieneu', 'azure', 'google'];
    if (requestedProvider === 'azure' || voice.startsWith('vi-VN-HoaiMy') || voice.startsWith('vi-VN-NamMinh')) {
      chain = ['azure', 'google', 'vieneu'];
    } else if (requestedProvider === 'google' || voice.startsWith('vi-VN-Neural2') || voice.startsWith('vi-VN-Wavenet')) {
      chain = ['google', 'azure', 'vieneu'];
    } else if (requestedProvider === 'vieneu') {
      chain = ['vieneu', 'azure', 'google'];
    }

    let result = null;
    const errors = [];
    for (const provider of chain) {
      try {
        if (provider === 'vieneu') result = await synthVieNeu(text, voice, env);
        else if (provider === 'azure') result = await synthAzure(text, voice, env);
        else if (provider === 'google') result = await synthGoogle(text, voice, env);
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
