import { webcrypto } from 'node:crypto';
if (!globalThis.crypto) globalThis.crypto = webcrypto;
import test, { beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import worker, {
  isMaleVoice,
  isOriginAllowed,
  parseAllowedOrigins,
  buildFailoverChain,
  resetRateLimitStore
} from './cloudflare-tts-worker.js';

const ORIGINAL_FETCH = globalThis.fetch;
const ORIGINAL_CACHES = globalThis.caches;

function createMockEdgeCache() {
  const store = new Map();
  return {
    async match(url) {
      const hit = store.get(url.toString());
      return hit ? hit.clone() : undefined;
    },
    async put(url, resp) {
      store.set(url.toString(), resp.clone());
    }
  };
}

function createFakeAudioBase64(size = 300) {
  return Buffer.alloc(size, 0x41).toString('base64');
}

function makeCtx() {
  const tasks = [];
  return {
    waitUntil(promise) {
      tasks.push(promise);
    },
    async flush() {
      await Promise.all(tasks);
    }
  };
}

function makePostRequest(body, headers = {}, url = 'https://vieneu-proxy.lolwildriftthail.workers.dev') {
  return new Request(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...headers
    },
    body: typeof body === 'string' ? body : JSON.stringify(body)
  });
}

beforeEach(() => {
  resetRateLimitStore();
  globalThis.caches = { default: createMockEdgeCache() };
});

afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
  globalThis.caches = ORIGINAL_CACHES;
});

test('isMaleVoice accurately classifies all 11 UI voices and avoids false positives on "nam"', () => {
  assert.equal(isMaleVoice('vi-VN-Chirp3-HD-Achernar'), false);
  assert.equal(isMaleVoice('vi-VN-Chirp3-HD-Achird'), true);
  assert.equal(isMaleVoice('vi-VN-Neural2-A'), false);
  assert.equal(isMaleVoice('vi-VN-Neural2-D'), true);
  assert.equal(isMaleVoice('vi-VN-Wavenet-A'), false);
  assert.equal(isMaleVoice('vi-VN-Wavenet-B'), true);
  assert.equal(isMaleVoice('duyen-ha-my'), false);
  assert.equal(isMaleVoice('Ngọc Lan'), false);
  assert.equal(isMaleVoice('Mai Anh'), false);
  assert.equal(isMaleVoice('Hải Đăng'), true);
  assert.equal(isMaleVoice('Phạm Tuyên'), true);
  // Regression: female Southern voice names containing "nam" must NOT be flagged male
  assert.equal(isMaleVoice('phuong-nam'), false);
  assert.equal(isMaleVoice('thao-nam-bo'), false);
});

test('isOriginAllowed enforces exact, wildcard subdomain, and localhost rules securely', () => {
  assert.equal(isOriginAllowed('https://duccoi56.github.io'), true);
  assert.equal(isOriginAllowed('https://nepviet.pages.dev'), true);
  assert.equal(isOriginAllowed('https://preview.nepviet.pages.dev'), true);
  assert.equal(isOriginAllowed('http://localhost:8080'), true);
  assert.equal(isOriginAllowed('http://127.0.0.1:3000'), true);
  assert.equal(isOriginAllowed('https://nepviet.pages.dev.evil.com'), false);
  assert.equal(isOriginAllowed('http://nepviet.pages.dev'), false);
  assert.equal(isOriginAllowed('https://evil.example.com'), false);
  assert.equal(isOriginAllowed(''), false);

  const custom = parseAllowedOrigins({ ALLOWED_ORIGINS: 'https://nepviet.vn, https://*.nepviet.vn' });
  assert.equal(isOriginAllowed('https://nepviet.vn', custom), true);
  assert.equal(isOriginAllowed('https://app.nepviet.vn', custom), true);
  assert.equal(isOriginAllowed('https://duccoi56.github.io', custom), false);
});

test('buildFailoverChain orders tiers properly for every provider option', () => {
  assert.deepEqual(buildFailoverChain('auto', 'vi-VN-Chirp3-HD-Achernar'), [
    'google-chirp3',
    'google-neural2',
    'google-wavenet',
    'vieneu'
  ]);
  assert.deepEqual(buildFailoverChain('google-chirp3', 'vi-VN-Chirp3-HD-Achernar'), [
    'google-chirp3',
    'google-neural2',
    'google-wavenet',
    'vieneu'
  ]);
  assert.deepEqual(buildFailoverChain('google', 'vi-VN-Neural2-A'), [
    'google-neural2',
    'google-chirp3',
    'google-wavenet',
    'vieneu'
  ]);
  assert.deepEqual(buildFailoverChain('google-wavenet', 'vi-VN-Wavenet-A'), [
    'google-wavenet',
    'google-neural2',
    'google-chirp3',
    'vieneu'
  ]);
  assert.deepEqual(buildFailoverChain('vieneu', 'duyen-ha-my'), [
    'vieneu',
    'google-chirp3',
    'google-neural2',
    'google-wavenet'
  ]);
  assert.deepEqual(buildFailoverChain('auto', 'vi-VN-Neural2-D')[0], 'google-neural2');
  assert.deepEqual(buildFailoverChain('auto', 'vi-VN-Wavenet-B')[0], 'google-wavenet');
});

test('worker handles OPTIONS preflight and blocks disallowed or missing origins', async () => {
  const allowedReq = new Request('https://vieneu-proxy.lolwildriftthail.workers.dev', {
    method: 'OPTIONS',
    headers: { Origin: 'https://duccoi56.github.io' }
  });
  const allowedRes = await worker.fetch(allowedReq, {}, makeCtx());
  assert.equal(allowedRes.status, 204);
  assert.equal(allowedRes.headers.get('Access-Control-Allow-Origin'), 'https://duccoi56.github.io');
  assert.equal(allowedRes.headers.get('Vary'), 'Origin');

  const blockedOpt = new Request('https://vieneu-proxy.lolwildriftthail.workers.dev', {
    method: 'OPTIONS',
    headers: { Origin: 'https://evil.example.com' }
  });
  assert.equal((await worker.fetch(blockedOpt, {}, makeCtx())).status, 403);

  const blockedPost = makePostRequest({ input: 'Xin chào' }, { Origin: 'https://evil.example.com' });
  assert.equal((await worker.fetch(blockedPost, {}, makeCtx())).status, 403);

  const noOriginPost = makePostRequest({ input: 'Xin chào' });
  assert.equal((await worker.fetch(noOriginPost, {}, makeCtx())).status, 403);
});

test('worker synthesizes on MISS, exposes workers.dev cache note, and serves EDGE-HIT on repeat', async () => {
  let fetchCalls = 0;
  globalThis.fetch = async () => {
    fetchCalls += 1;
    return new Response(JSON.stringify({ audioContent: createFakeAudioBase64() }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  const env = { GOOGLE_TTS_API_KEY: 'test-key' };
  const ctx1 = makeCtx();
  const res1 = await worker.fetch(
    makePostRequest(
      { input: 'Nếp Việt xin chào.', voice: 'vi-VN-Chirp3-HD-Achernar', provider: 'google-chirp3' },
      { Origin: 'https://duccoi56.github.io', 'CF-Connecting-IP': '1.2.3.4' }
    ),
    env,
    ctx1
  );
  await ctx1.flush();

  assert.equal(res1.status, 200);
  assert.equal(res1.headers.get('X-TTS-Cache'), 'MISS');
  assert.equal(res1.headers.get('X-TTS-Provider'), 'google-chirp3');
  assert.equal(res1.headers.get('X-TTS-Cache-Note'), 'edge-cache-requires-custom-domain-or-r2');
  assert.equal(res1.headers.get('Access-Control-Allow-Origin'), 'https://duccoi56.github.io');
  assert.equal(fetchCalls, 1);

  const ctx2 = makeCtx();
  const res2 = await worker.fetch(
    makePostRequest(
      { input: 'Nếp Việt xin chào.', voice: 'vi-VN-Chirp3-HD-Achernar', provider: 'google-chirp3' },
      { Origin: 'https://duccoi56.github.io', 'CF-Connecting-IP': '1.2.3.4' }
    ),
    env,
    ctx2
  );
  assert.equal(res2.status, 200);
  assert.equal(res2.headers.get('X-TTS-Cache'), 'EDGE-HIT');
  assert.equal(fetchCalls, 1);
});

test('worker validates JSON, empty input, and oversized payloads', async () => {
  const headers = { Origin: 'https://duccoi56.github.io', 'CF-Connecting-IP': '2.2.2.2' };

  const badJson = await worker.fetch(makePostRequest('{bad', headers), {}, makeCtx());
  assert.equal(badJson.status, 400);

  const empty = await worker.fetch(makePostRequest({ input: '   ' }, headers), {}, makeCtx());
  assert.equal(empty.status, 400);

  const oversized = await worker.fetch(
    makePostRequest({ input: 'a'.repeat(9000) }, headers),
    {},
    makeCtx()
  );
  assert.equal(oversized.status, 413);
});

test('worker enforces per-IP synthesis rate limit (429 with Retry-After)', async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ audioContent: createFakeAudioBase64() }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  const env = { GOOGLE_TTS_API_KEY: 'test-key' };
  const headers = { Origin: 'https://duccoi56.github.io', 'CF-Connecting-IP': '9.9.9.9' };

  let lastRes = null;
  for (let i = 0; i < 31; i++) {
    const ctx = makeCtx();
    lastRes = await worker.fetch(makePostRequest({ input: `Đoạn số ${i}` }, headers), env, ctx);
    await ctx.flush();
  }
  assert.equal(lastRes.status, 429);
  assert.ok(Number(lastRes.headers.get('Retry-After')) >= 1);
});
