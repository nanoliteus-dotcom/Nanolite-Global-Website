import test from 'node:test'; import assert from 'node:assert/strict'; import { encrypt, vapid, newKeys, goodSub, b64u, unb64u } from '../server/push.mjs';
const { subtle } = crypto, te = new TextEncoder(), cat = (...a) => Buffer.concat(a.map(x => Buffer.from(x)));
const hk = async (salt, ikm, info, n) => new Uint8Array(await subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));
test('a phone can open what the server locks', async () => {
  const p = await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']), ua = new Uint8Array(await subtle.exportKey('raw', p.publicKey)), auth = crypto.getRandomValues(new Uint8Array(16)), sub = { endpoint: 'https://web.push.apple.com/abc', keys: { p256dh: b64u(ua), auth: b64u(auth) } };
  assert.ok(goodSub(sub)); for (const e of ['http://web.push.apple.com/a', 'https://evil.com/a', 'https://web.push.apple.com.evil.com/a', 'https://localhost/a']) assert.ok(!goodSub({ ...sub, endpoint: e }));
  const b = await encrypt(sub, 'Sweeping today'), salt = b.slice(0, 16), as = b.slice(21, 86); assert.equal(b[20], 65); assert.equal(new DataView(b.buffer).getUint32(16), 4096);
  const sec = await subtle.deriveBits({ name: 'ECDH', public: await subtle.importKey('raw', as, { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, p.privateKey, 256), ikm = await hk(auth, sec, cat(te.encode('WebPush: info\0'), ua, as), 32);
  const k = await subtle.importKey('raw', await hk(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['decrypt']), o = new Uint8Array(await subtle.decrypt({ name: 'AES-GCM', iv: await hk(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12) }, k, b.slice(86)));
  assert.equal(o.at(-1), 2); assert.equal(new TextDecoder().decode(o.slice(0, -1)), 'Sweeping today');
  const keys = await newKeys(), t = /t=([^,]+), k=(.+)/.exec(await vapid(keys, sub.endpoint, 'https://x.y')), [h, c, s] = t[1].split('.'); assert.equal(JSON.parse(Buffer.from(c, 'base64url')).aud, 'https://web.push.apple.com');
  assert.ok(await subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await subtle.importKey('raw', unb64u(t[2]), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']), unb64u(s), te.encode(h + '.' + c)));
});
