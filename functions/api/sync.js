const PIN_RE = /^\d{4}$/;

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const pin = (url.searchParams.get('pin') || '').trim();
  if (!PIN_RE.test(pin)) {
    return Response.json({ ok: false, error: 'Informe um ID numérico de 4 dígitos.' }, { status: 400 });
  }
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: false, reason: 'kv_not_configured' }, { status: 501 });
  }
  const raw = await env.TQ_SYNC.get(`pin:${pin}`);
  if (!raw) {
    return Response.json({ ok: true, found: false, payload: null });
  }
  return Response.json({ ok: true, found: true, payload: JSON.parse(raw) }, { headers: { 'cache-control': 'no-store' } });
}

export async function onRequestPost({ request, env }) {
  let body = null;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'JSON inválido.' }, { status: 400 });
  }
  const pin = String(body?.pin || '').trim();
  if (!PIN_RE.test(pin) || !body?.payload || typeof body.payload !== 'object') {
    return Response.json({ ok: false, error: 'Informe ID de 4 dígitos e payload válido.' }, { status: 400 });
  }
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: false, reason: 'kv_not_configured' }, { status: 501 });
  }
  await env.TQ_SYNC.put(`pin:${pin}`, JSON.stringify(body.payload));
  return Response.json({ ok: true, saved: true, updatedAt: Date.now() });
}
