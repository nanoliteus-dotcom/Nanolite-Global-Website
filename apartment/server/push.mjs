// Web push without any library: VAPID (RFC 8292) and aes128gcm message encryption (RFC 8291).
const te = new TextEncoder();
export const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const EC = { name: 'ECDSA', namedCurve: 'P-256' }, DH = { name: 'ECDH', namedCurve: 'P-256' };

export async function newKeys() {
  const k = await crypto.subtle.generateKey(EC, true, ['sign', 'verify']);
  return { pub: b64u(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) };
}
// Only the real push services, so a made-up address can never make this server call somewhere else.
const HOSTS = /^(fcm\.googleapis\.com|web\.push\.apple\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
export function goodSub(s) {
  try { const u = new URL(s.endpoint); return u.protocol === 'https:' && !u.port && HOSTS.test(u.hostname) && s.endpoint.length < 1000 && unb64u(s.keys.p256dh).length === 65 && unb64u(s.keys.auth).length === 16; } catch { return false; }
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
export async function encrypt(sub, text) {
  const ua = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth), salt = crypto.getRandomValues(new Uint8Array(16));
  const pair = await crypto.subtle.generateKey(DH, true, ['deriveBits']), as = new Uint8Array(await crypto.subtle.exportKey('raw', pair.publicKey));
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', ua, DH, false, []) }, pair.privateKey, 256));
  const ikm = await hkdf(auth, secret, cat(te.encode('WebPush: info\0'), ua, as), 32);
  const key = await crypto.subtle.importKey('raw', await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, cat(te.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, 65]), as, body);
}
export async function vapid(keys, endpoint, contact) {
  const part = o => b64u(te.encode(JSON.stringify(o))), head = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: contact });
  const k = await crypto.subtle.importKey('jwk', keys.jwk, EC, false, ['sign']);
  return `vapid t=${head}.${b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, te.encode(head)))}, k=${keys.pub}`;
}
// Resolves to the push service's status code. 404 and 410 mean the phone is gone.
export async function send(keys, sub, msg, contact) {
  const r = await fetch(sub.endpoint, { method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(10000), headers: { authorization: await vapid(keys, sub.endpoint, contact), 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: '43200', urgency: 'high' }, body: await encrypt(sub, JSON.stringify(msg)) });
  return r.status;
}
