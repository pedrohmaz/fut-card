// Sala online do Futebol de Cartas. Guarda só a lista ordenada de decisões dos dois jogadores.
// Armazenamento: Redis via API REST (Upstash). Variáveis aceitas:
//   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN  ou  KV_REST_API_URL / KV_REST_API_TOKEN
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const TTL = 60 * 60 * 6;
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'content-type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  const j = await r.json();
  if (!Array.isArray(j)) throw new Error('redis: ' + JSON.stringify(j).slice(0, 200));
  return j.map(x => { if (x.error) throw new Error('redis: ' + x.error); return x.result; });
}
const rnd = n => { let s = ''; for (let i = 0; i < n; i++) s += ALPHA[Math.floor(Math.random() * ALPHA.length)]; return s; };
const tok = () => rnd(24);
const kMeta = c => 'fc:room:' + c, kMv = c => 'fc:mv:' + c;
const okCode = c => typeof c === 'string' && /^[A-Z0-9]{5}$/.test(c);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(500).json({ err: 'Servidor sem Redis configurado (veja o README).' });
  try {
    if (req.method === 'GET') {
      const code = String(req.query.code || '').toUpperCase(), since = Math.max(0, parseInt(req.query.since) || 0);
      if (!okCode(code)) return res.status(400).json({ err: 'Código inválido.' });
      const cmds = [['LRANGE', kMv(code), since, since + 499]];
      if (req.query.lobby) cmds.push(['GET', kMeta(code)]);
      const out = await redis(cmds);
      const moves = out[0].map(x => JSON.parse(x));
      const body = { moves };
      if (req.query.lobby) { const m = out[1] && JSON.parse(out[1]); body.guest = !!(m && m.tok[1]); }
      return res.status(200).json(body);
    }
    if (req.method !== 'POST') return res.status(405).json({ err: 'Método não permitido.' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (b.a === 'create') {
      for (let i = 0; i < 5; i++) {
        const code = rnd(5), seed = Math.floor(Math.random() * 2 ** 31), t0 = tok();
        const meta = { seed, uni: b.uni !== false, tok: [t0, null], at: Date.now() };
        const [set] = await redis([['SET', kMeta(code), JSON.stringify(meta), 'NX', 'EX', TTL]]);
        if (set === 'OK') return res.status(200).json({ code, seat: 0, token: t0, seed, uni: meta.uni, guest: false });
      }
      return res.status(503).json({ err: 'Não foi possível criar a sala. Tente de novo.' });
    }

    const code = String(b.code || '').toUpperCase();
    if (!okCode(code)) return res.status(400).json({ err: 'Código inválido.' });
    const [raw] = await redis([['GET', kMeta(code)]]);
    if (!raw) return res.status(404).json({ err: 'Sala não encontrada ou expirada.' });
    const meta = JSON.parse(raw);
    const info = (seat, token) => ({ code, seat, token, seed: meta.seed, uni: meta.uni, guest: !!meta.tok[1] });

    if (b.a === 'join') {
      if (meta.tok[1]) return res.status(409).json({ err: 'A sala já está cheia.' });
      meta.tok[1] = tok();
      await redis([['SET', kMeta(code), JSON.stringify(meta), 'XX', 'EX', TTL]]);
      return res.status(200).json(info(1, meta.tok[1]));
    }
    const seat = b.seat === 1 ? 1 : 0;
    if (!b.token || meta.tok[seat] !== b.token) return res.status(403).json({ err: 'Credencial inválida para esta sala.' });
    if (b.a === 'resume') return res.status(200).json(info(seat, b.token));

    if (b.a === 'move') {
      const n = parseInt(b.n);
      if (!(n >= 0) || JSON.stringify(b.v === undefined ? null : b.v).length > 4000) return res.status(400).json({ err: 'Lance inválido.' });
      const v = JSON.stringify(b.v === undefined ? null : b.v);
      const [len] = await redis([['LLEN', kMv(code)]]);
      if (len > n) {
        const [cur] = await redis([['LINDEX', kMv(code), n]]);
        return res.status(200).json(cur === v ? { ok: true, dup: true } : { err: 'n' });
      }
      if (len < n) return res.status(200).json({ err: 'gap' });
      await redis([['RPUSH', kMv(code), v], ['EXPIRE', kMv(code), TTL], ['EXPIRE', kMeta(code), TTL]]);
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ err: 'Ação desconhecida.' });
  } catch (e) {
    return res.status(500).json({ err: 'Erro no servidor: ' + e.message });
  }
};
