// Vercel serverless proxy. Keeps GEMINI_API_KEY on the server so reviewers can use the analyst without a key.
module.exports = async (req, res) => {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') return res.status(key ? 200 : 503).json({ ok: !!key });
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!key) return res.status(503).json({ error: 'GEMINI_API_KEY is not set on the server' });
  const model = String((req.query && req.query.model) || 'gemini-3.8-flash').replace(/[^\w.\-]/g, '');
  const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
  if (body.length > 900000) return res.status(413).json({ error: 'Request too large' });
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body
  });
  res.status(r.status).setHeader('Content-Type', 'application/json');
  res.send(await r.text());
};
