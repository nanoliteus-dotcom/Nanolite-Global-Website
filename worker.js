// Serves the site, plus the writing service behind /nanoplagiarism/.
const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const SYSTEM = 'You are the writing editor inside NanoPlagiarism. Only write, edit or plan prose as asked. Never disguise text written by someone else as the user\'s own: quote or credit it.';
const json = (data, status = 200) => Response.json(data, {status, headers: {'cache-control': 'no-store'}});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/nanoplagiarism') return env.ASSETS.fetch(request);
    if (request.method === 'GET') return json({ok: true});
    if (request.method !== 'POST') return json({error: 'Not allowed.'}, 405);
    if (request.headers.get('origin') !== url.origin) return json({error: 'Not allowed.'}, 403);
    const {success} = await env.WRITER_LIMIT.limit({key: request.headers.get('cf-connecting-ip') || 'unknown'});
    if (!success) return json({error: 'Too many requests. Wait a minute.'}, 429);
    const body = await request.json().catch(() => null);
    const prompt = body?.prompt;
    if (typeof prompt !== 'string' || !prompt || prompt.length > 60000) return json({error: 'The text is empty or too long.'}, 400);
    try {
      const result = await env.AI.run(MODEL, {messages: [{role: 'system', content: SYSTEM}, {role: 'user', content: prompt}], max_tokens: 6000, chat_template_kwargs: {enable_thinking: false}});
      const choice = result.choices?.[0];
      const text = choice?.message?.content ?? result.response;
      if (typeof text !== 'string' || !text.trim()) throw Error('empty answer');
      return json({text, truncated: choice?.finish_reason === 'length'});
    } catch (error) {
      console.error('nanoplagiarism', error);
      return json({error: 'The writing service is busy or has used its free allowance for today.'}, 503);
    }
  },
};
