export async function onRequestGet({ request, env }) {
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: true, players: [] });
  }
  const url = new URL(request.url);
  const week = String(url.searchParams.get('week') || '').trim();
  if (!week) return Response.json({ ok: true, players: [] });
  const raw = await env.TQ_SYNC.get(`lb:${week}`);
  const map = raw ? JSON.parse(raw) : {};
  const players = Object.values(map).sort((a, b) => (b.xp || 0) - (a.xp || 0));
  return Response.json({ ok: true, players }, { headers: { 'cache-control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: false, reason: 'kv_not_configured' }, { status: 501 });
  }
  let body = null;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
  const id = String(body?.id || '').trim().slice(0, 32);
  const week = String(body?.week || '').trim().slice(0, 20);
  if (!id || !week) {
    return Response.json({ ok: false, error: 'id e week obrigatórios.' }, { status: 400 });
  }
  const raw = await env.TQ_SYNC.get(`lb:${week}`);
  const map = raw ? JSON.parse(raw) : {};
  const prev = map[id];
  map[id] = {
    id,
    name: String(body.name || 'Concurseiro').replace(/[<>&"'`]/g, '').trim().slice(0, 24) || 'Concurseiro',
    avatar: String(body.avatar || 'default').replace(/[<>&"'`]/g, '').slice(0, 24),
    xp: Math.max(0, Math.round(Number(body.xp || 0))),
    updatedAt: Date.now()
  };
  const sorted = Object.values(map).sort((a, b) => (b.xp || 0) - (a.xp || 0)).slice(0, 100);
  const pruned = {};
  for (const p of sorted) pruned[p.id] = p;
  const unchanged = prev && prev.name === map[id].name && prev.avatar === map[id].avatar && prev.xp === map[id].xp;
  if (!unchanged) await env.TQ_SYNC.put(`lb:${week}`, JSON.stringify(pruned));
  return Response.json({ ok: true, players: sorted }, { headers: { 'cache-control': 'no-store' } });
}
