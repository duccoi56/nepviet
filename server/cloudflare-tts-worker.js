/**
 * Nếp Việt v6.4.2 — Multi-Tier Vietnamese Neural TTS Cloudflare Worker
 * -------------------------------------------------------------------
 * Tối ưu hóa cho 1 khóa duy nhất GOOGLE_TTS_API_KEY (tổng 6.000.000 ký tự miễn phí/tháng):
 *   Tầng 1: Google Cloud Chirp 3: HD (vi-VN-Chirp3-HD-Achernar / Achird — 1M ký tự miễn phí/tháng)
 *   Tầng 2: Google Cloud Neural2    (vi-VN-Neural2-A / Neural2-D — 1M ký tự miễn phí/tháng)
 *   Tầng 3: Google Cloud WaveNet    (vi-VN-Wavenet-A / Wavenet-B — 4M ký tự miễn phí/tháng)
 *   Tầng 4: VieNeu-TTS              (3 miền Bắc – Trung – Nam dự phòng)
 *
 * Bảo mật & kiểm soát chi phí (v6.4.2):
 *   - CORS allowlist chặt chẽ (không dùng Access-Control-Allow-Origin: *).
 *   - Chặn request không có Origin hợp lệ (trừ khi gửi Bearer TTS_CLIENT_SECRET hoặc bật ALLOW_NO_ORIGIN=true).
 *   - Giới hạn tần suất theo IP trong isolate (tổng request & request sinh giọng mới khi cache MISS).
 *   - Giới hạn kích thước payload (8 KB) và văn bản (1.500 ký tự).
 *   - Lưu ý cache: caches.default chỉ lưu bền vững khi gắn Custom Domain thuộc Cloudflare Zone hoặc R2 TTS_BUCKET.
 */

export const DEFAULT_ALLOWED_ORIGINS = [
  'https://duccoi56.github.io',
  'https://nepviet.pages.dev',
  'https://*.nepviet.pages.dev',
  'http://localhost',
  'http://127.0.0.1'
];

export const VALID_PROVIDERS = new Set([
  'auto',
  'google',
  'google-chirp3',
  'google-neural2',
  'google-wavenet',
  'vieneu'
]);

const MALE_VOICE_NAMES = new Set([
  'vi-vn-chirp3-hd-achird',
  'vi-vn-neural2-d',
  'vi-vn-wavenet-b',
  'vi-vn-wavenet-d',
  'hải đăng',
  'hai dang',
  'hai-dang',
  'phạm tuyên',
  'pham tuyen',
  'pham-tuyen'
]);

const MALE_VOICE_SUFFIXES = ['-achird', '-neural2-d', '-wavenet-b', '-wavenet-d'];

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 90;
const MAX_SYNTH_PER_WINDOW = 30;
const MAX_PAYLOAD_BYTES = 8192;
const MAX_TEXT_LENGTH = 1500;
const MAX_VOICE_LENGTH = 64;
const MAX_RATE_KEYS = 500;

const FAILOVER_CHAINS = {
  auto: ['google-chirp3', 'google-neural2', 'google-wavenet', 'vieneu'],
  'google-chirp3': ['google-chirp3', 'google-neural2', 'google-wavenet', 'vieneu'],
  google: ['google-neural2', 'google-chirp3', 'google-wavenet', 'vieneu'],
  'google-neural2': ['google-neural2', 'google-chirp3', 'google-wavenet', 'vieneu'],
  'google-wavenet': ['google-wavenet', 'google-neural2', 'google-chirp3', 'vieneu'],
  vieneu: ['vieneu', 'google-chirp3', 'google-neural2', 'google-wavenet']
};

const rateLimitStore = new Map();

export function resetRateLimitStore() {
  rateLimitStore.clear();
}

export function parseAllowedOrigins(env) {
  const raw = env && typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS.trim() : '';
  if (!raw) return DEFAULT_ALLOWED_ORIGINS;
  const list = raw.split(',').map(s => s.trim()).filter(Boolean);
  return list.length > 0 ? list : DEFAULT_ALLOWED_ORIGINS;
}

function matchesAllowlistEntry(parsed, entry) {
  if (entry.includes('://*.')) {
    const [scheme, hostSuffix] = entry.split('://*.');
    if (!scheme || !hostSuffix) return false;
    const lowerHost = parsed.hostname.toLowerCase();
    const lowerSuffix = hostSuffix.toLowerCase();
    return (
      parsed.protocol === `${scheme.toLowerCase()}:` &&
      lowerHost.endsWith(`.${lowerSuffix}`) &&
      lowerHost.length > lowerSuffix.length + 1
    );
  }
  let entryUrl;
  try {
    entryUrl = new URL(entry);
  } catch (_) {
    return false;
  }
  if (entryUrl.hostname === 'localhost' || entryUrl.hostname === '127.0.0.1') {
    return !entryUrl.port
      ? parsed.protocol === entryUrl.protocol && parsed.hostname === entryUrl.hostname
      : parsed.origin === entryUrl.origin;
  }
  return parsed.origin === entryUrl.origin;
}

export function isOriginAllowed(origin, allowlist = DEFAULT_ALLOWED_ORIGINS) {
  if (!origin || typeof origin !== 'string') return false;
  let parsed;
  try {
    parsed = new URL(origin);
  } catch (_) {
    return false;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
  return allowlist.some(entry => matchesAllowlistEntry(parsed, entry));
}

export function buildCorsHeaders(origin) {
  const headers = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Expose-Headers': 'X-TTS-Provider, X-TTS-Cache, X-TTS-Cache-Note'
  };
  if (origin) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(body, status, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' }
  });
}

function pruneRateLimitStore(now) {
  if (rateLimitStore.size <= MAX_RATE_KEYS) return;
  for (const [key, bucket] of rateLimitStore.entries()) {
    if (now >= bucket.resetAt) rateLimitStore.delete(key);
  }
}

export function checkRateLimit(ip, kind = 'total', now = Date.now()) {
  pruneRateLimitStore(now);
  const limit = kind === 'synth' ? MAX_SYNTH_PER_WINDOW : MAX_REQUESTS_PER_WINDOW;
  const key = `${kind}:${ip || 'unknown'}`;
  const existing = rateLimitStore.get(key);
  if (!existing || now >= existing.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }
  if (existing.count >= limit) {
    const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfter };
  }
  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function getClientIp(request) {
  const cfIp = request.headers.get('CF-Connecting-IP');
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get('X-Forwarded-For');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

function isAuthorizedClientSecret(request, env) {
  const expected = env && typeof env.TTS_CLIENT_SECRET === 'string' ? env.TTS_CLIENT_SECRET.trim() : '';
  if (!expected) return false;
  const auth = request.headers.get('Authorization') || '';
  return auth === `Bearer ${expected}`;
}

function verifyRequestAccess(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowlist = parseAllowedOrigins(env);
  if (origin) {
    if (!isOriginAllowed(origin, allowlist)) {
      return { ok: false, status: 403, error: 'Origin not allowed', corsHeaders: { Vary: 'Origin' } };
    }
    return { ok: true, corsHeaders: buildCorsHeaders(origin) };
  }
  const corsHeaders = buildCorsHeaders('');
  if (request.method === 'OPTIONS') {
    return { ok: false, status: 403, error: 'Missing Origin header', corsHeaders };
  }
  if (isAuthorizedClientSecret(request, env) || (env && env.ALLOW_NO_ORIGIN === 'true')) {
    return { ok: true, corsHeaders };
  }
  return { ok: false, status: 403, error: 'Missing Origin header', corsHeaders };
}

async function parseTtsRequest(request) {
  const contentLength = Number(request.headers.get('Content-Length') || '0');
  if (contentLength > MAX_PAYLOAD_BYTES) {
    return { ok: false, status: 413, error: 'Payload too large' };
  }
  const rawBody = await request.text();
  if (rawBody.length > MAX_PAYLOAD_BYTES) {
    return { ok: false, status: 413, error: 'Payload too large' };
  }
  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch (_) {
    return { ok: false, status: 400, error: 'Invalid JSON' };
  }
  if (!payload || typeof payload !== 'object') {
    return { ok: false, status: 400, error: 'Invalid JSON payload' };
  }
  const text = String(payload.input || '').trim().slice(0, MAX_TEXT_LENGTH);
  if (!text) {
    return { ok: false, status: 400, error: 'Empty input' };
  }
  const voice = String(payload.voice || 'vi-VN-Chirp3-HD-Achernar').trim().slice(0, MAX_VOICE_LENGTH);
  const rawProvider = String(payload.provider || 'auto').trim().toLowerCase();
  const requestedProvider = VALID_PROVIDERS.has(rawProvider) ? rawProvider : 'auto';
  return { ok: true, text, voice, requestedProvider };
}

async function sha256Hex(str) {
  const data = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export function isMaleVoice(voice) {
  const v = String(voice || '').trim().toLowerCase();
  if (!v) return false;
  if (MALE_VOICE_NAMES.has(v)) return true;
  return MALE_VOICE_SUFFIXES.some(suffix => v.endsWith(suffix));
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

function decodeBase64Audio(base64) {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function callGoogleTts(text, voiceName, env, includeRate, providerTag) {
  if (!env || !env.GOOGLE_TTS_API_KEY) {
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
  const bytes = decodeBase64Audio(json.audioContent);
  if (bytes.byteLength < 200) throw new Error(`${providerTag} audio too short`);
  return { buffer: bytes.buffer, contentType: 'audio/mpeg', provider: providerTag };
}

function buildVieNeuRequest(text, voice, env) {
  const apiKey = env && typeof env.VIENEU_API_KEY === 'string' ? env.VIENEU_API_KEY.trim() : '';
  const isPaid = Boolean(apiKey);
  const url = isPaid
    ? 'https://api.vieneu.io/api/v1/audio/speech'
    : 'https://api.vieneu.io/api/v1/free/audio/speech';
  const headers = { 'Content-Type': 'application/json' };
  if (isPaid) headers.Authorization = `Bearer ${apiKey}`;
  const cleanVoice = voice && !voice.startsWith('vi-VN-') ? voice : 'duyen-ha-my';
  const body = isPaid
    ? { model: 'tts-1', input: text, voice: cleanVoice }
    : { input: text, voice: cleanVoice };
  return { url, headers, body };
}

async function synthVieNeu(text, voice, env) {
  const req = buildVieNeuRequest(text, voice, env);
  const resp = await fetch(req.url, {
    method: 'POST',
    headers: req.headers,
    body: JSON.stringify(req.body)
  });
  if (!resp.ok) throw new Error(`VieNeu HTTP ${resp.status}`);
  const buf = await resp.arrayBuffer();
  if (buf.byteLength < 200) throw new Error('VieNeu empty audio');
  return { buffer: buf, contentType: resp.headers.get('Content-Type') || 'audio/mpeg', provider: 'vieneu' };
}

const PROVIDER_HANDLERS = {
  'google-chirp3': (text, voice, env) => callGoogleTts(text, mapVoiceToChirp3(voice), env, false, 'google-chirp3'),
  'google-neural2': (text, voice, env) => callGoogleTts(text, mapVoiceToNeural2(voice), env, true, 'google-neural2'),
  'google-wavenet': (text, voice, env) => callGoogleTts(text, mapVoiceToWaveNet(voice), env, true, 'google-wavenet'),
  vieneu: synthVieNeu
};

export function buildFailoverChain(requestedProvider = 'auto', voice = '') {
  const normalized = String(requestedProvider || 'auto').trim().toLowerCase();
  if (normalized !== 'auto' && FAILOVER_CHAINS[normalized]) {
    return [...FAILOVER_CHAINS[normalized]];
  }
  if (voice.startsWith('vi-VN-Neural2-')) return [...FAILOVER_CHAINS['google-neural2']];
  if (voice.startsWith('vi-VN-Wavenet-')) return [...FAILOVER_CHAINS['google-wavenet']];
  return [...FAILOVER_CHAINS.auto];
}

async function synthesizeWithFailover(chain, text, voice, env) {
  const errors = [];
  for (const provider of chain) {
    const handler = PROVIDER_HANDLERS[provider];
    if (!handler) continue;
    try {
      const result = await handler(text, voice, env);
      if (result) return { result, errors };
    } catch (err) {
      errors.push(`${provider}: ${err.message}`);
    }
  }
  return { result: null, errors };
}

function getEdgeCache() {
  return typeof caches !== 'undefined' && caches.default ? caches.default : null;
}

export function getCacheNote(request, env) {
  if (env && env.TTS_BUCKET) return '';
  try {
    const hostname = new URL(request.url).hostname.toLowerCase();
    if (hostname.endsWith('.workers.dev')) {
      return 'edge-cache-requires-custom-domain-or-r2';
    }
  } catch (_) {}
  return '';
}

function applyCacheNote(headers, cacheNote) {
  if (cacheNote) headers['X-TTS-Cache-Note'] = cacheNote;
  return headers;
}

async function lookupCachedAudio(cacheUrl, cacheKeyHash, env, ctx, corsHeaders, cacheNote) {
  const edgeCache = getEdgeCache();
  if (edgeCache) {
    const edgeHit = await edgeCache.match(cacheUrl);
    if (edgeHit) {
      const h = new Headers(edgeHit.headers);
      Object.entries(corsHeaders).forEach(([k, v]) => h.set(k, v));
      h.set('X-TTS-Cache', 'EDGE-HIT');
      if (cacheNote) h.set('X-TTS-Cache-Note', cacheNote);
      return new Response(edgeHit.body, { status: 200, headers: h });
    }
  }
  if (!env || !env.TTS_BUCKET) return null;
  try {
    const obj = await env.TTS_BUCKET.get(`tts/${cacheKeyHash}.mp3`);
    if (!obj) return null;
    const buf = await obj.arrayBuffer();
    const resHeaders = applyCacheNote({
      ...corsHeaders,
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-TTS-Provider': (obj.customMetadata && obj.customMetadata.provider) || 'r2',
      'X-TTS-Cache': 'R2-HIT'
    }, cacheNote);
    const res = new Response(buf, { status: 200, headers: resHeaders });
    if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheUrl, res.clone()));
    }
    return res;
  } catch (_) {
    return null;
  }
}

function persistCachedAudio(cacheUrl, cacheKeyHash, result, voice, response, env, ctx) {
  const hasWaitUntil = ctx && typeof ctx.waitUntil === 'function';
  const edgeCache = getEdgeCache();
  if (edgeCache && hasWaitUntil) {
    ctx.waitUntil(edgeCache.put(cacheUrl, response.clone()));
  }
  if (env && env.TTS_BUCKET && hasWaitUntil) {
    ctx.waitUntil(
      env.TTS_BUCKET.put(`tts/${cacheKeyHash}.mp3`, result.buffer, {
        httpMetadata: { contentType: result.contentType },
        customMetadata: { provider: result.provider, voice }
      }).catch(() => {})
    );
  }
}

async function handleTtsRequest(request, env, ctx) {
  const access = verifyRequestAccess(request, env);
  if (!access.ok) {
    return jsonResponse({ error: access.error }, access.status, access.corsHeaders);
  }
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: access.corsHeaders });
  }
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405, headers: access.corsHeaders });
  }

  const clientIp = getClientIp(request);
  const totalRate = checkRateLimit(clientIp, 'total');
  if (!totalRate.allowed) {
    return jsonResponse(
      { error: 'Too Many Requests' },
      429,
      { ...access.corsHeaders, 'Retry-After': String(totalRate.retryAfter) }
    );
  }

  const parsed = await parseTtsRequest(request);
  if (!parsed.ok) {
    return jsonResponse({ error: parsed.error }, parsed.status, access.corsHeaders);
  }

  const cacheNote = getCacheNote(request, env);
  const cacheKeyHash = await sha256Hex(`v2|${parsed.requestedProvider}|${parsed.voice}|${parsed.text}`);
  const cacheUrl = new URL(`https://tts-cache.nepviet.internal/${cacheKeyHash}.mp3`);

  const cached = await lookupCachedAudio(cacheUrl, cacheKeyHash, env, ctx, access.corsHeaders, cacheNote);
  if (cached) return cached;

  const synthRate = checkRateLimit(clientIp, 'synth');
  if (!synthRate.allowed) {
    return jsonResponse(
      { error: 'Rate limit exceeded for speech synthesis' },
      429,
      { ...access.corsHeaders, 'Retry-After': String(synthRate.retryAfter) }
    );
  }

  const chain = buildFailoverChain(parsed.requestedProvider, parsed.voice);
  const { result, errors } = await synthesizeWithFailover(chain, parsed.text, parsed.voice, env);
  if (!result) {
    return jsonResponse({ error: 'All TTS providers failed', details: errors }, 502, access.corsHeaders);
  }

  const resHeaders = applyCacheNote({
    ...access.corsHeaders,
    'Content-Type': result.contentType,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'X-TTS-Provider': result.provider,
    'X-TTS-Cache': 'MISS'
  }, cacheNote);
  const response = new Response(result.buffer, { status: 200, headers: resHeaders });
  persistCachedAudio(cacheUrl, cacheKeyHash, result, parsed.voice, response, env, ctx);
  return response;
}

export default {
  fetch: handleTtsRequest
};
