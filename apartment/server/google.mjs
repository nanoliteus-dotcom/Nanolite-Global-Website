import { unb64u } from './push.mjs';
// "Sign in with Google": sends people to Google and checks the signed answer that comes back.
export const googleUrl = (gid, redirect, state, nonce) => 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: gid, redirect_uri: redirect, response_type: 'id_token', response_mode: 'fragment', scope: 'openid email profile', state, nonce, prompt: 'select_account' });
let cache = { at: 0, keys: [] };
async function keyFor(kid, url) {
  const hit = () => cache.url === url && cache.keys.find(k => k.kid === kid);
  if (!hit() && (cache.url !== url || Date.now() - cache.at > 60000) || Date.now() - cache.at > 3600000) { const r = await fetch(url, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error('Google is not answering. Try again.'); cache = { url, at: Date.now(), keys: (await r.json()).keys }; }
  return hit();
}
export async function checkToken(token, { gid, nonce, certs }) {
  const bad = () => new Error('Google sign-in did not work. Try again.');
  const p = String(token || '').split('.'); if (p.length !== 3 || token.length > 8000) throw bad();
  let head, c; try { [head, c] = p.slice(0, 2).map(x => JSON.parse(new TextDecoder().decode(unb64u(x)))); } catch { throw bad(); }
  if (head.alg !== 'RS256') throw bad();
  const jwk = await keyFor(head.kid, certs || 'https://www.googleapis.com/oauth2/v3/certs'); if (!jwk) throw bad();
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, unb64u(p[2]), new TextEncoder().encode(p[0] + '.' + p[1]))) throw bad();
  const now = Date.now() / 1000;
  if (!['https://accounts.google.com', 'accounts.google.com'].includes(c.iss) || c.aud !== gid || !(c.exp > now - 60) || !(c.iat < now + 300) || !nonce || c.nonce !== nonce || !c.sub || c.email_verified !== true) throw bad();
  return { sub: String(c.sub), email: String(c.email || '').slice(0, 200), name: String(c.name || '').slice(0, 80), picture: /^https:\/\/lh\d\.googleusercontent\.com\//.test(c.picture || '') ? c.picture : null };
}
