// A stand-in for Google, for tests on this computer only: signs its own tokens and serves its own keys.
import http from 'node:http'; import { webcrypto as c } from 'node:crypto';
const alg = { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, k = await c.subtle.generateKey(alg, true, ['sign', 'verify']), jwk = { ...await c.subtle.exportKey('jwk', k.publicKey), kid: 'test', use: 'sig' };
const b = x => Buffer.from(x).toString('base64url');
export const GID = '123-test.apps.googleusercontent.com';
export async function token(claims, head = { alg: 'RS256', kid: 'test' }) { const n = Math.floor(Date.now() / 1000), body = b(JSON.stringify(head)) + '.' + b(JSON.stringify({ iss: 'https://accounts.google.com', aud: GID, iat: n, exp: n + 3600, email_verified: true, ...claims })); return body + '.' + b(await c.subtle.sign(alg.name, k.privateKey, Buffer.from(body))); }
export const serve = port => new Promise(r => { const s = http.createServer((q, a) => { a.setHeader('content-type', 'application/json'); a.end(JSON.stringify({ keys: [jwk] })); }); s.listen(port, '127.0.0.1', () => r(s)); });
