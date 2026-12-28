const PIN_RE = /^\d{4}$/;

// Limite simples por IP: freia força bruta sobre os 10 mil PINs sem
// atrapalhar o uso normal (sync a cada 25s fica bem abaixo do teto).
async function rateLimited(request, env) {
  if (!env?.TQ_SYNC) return false;
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const bucket = Math.floor(Date.now() / 60000);
  const key = `rl:${ip}:${bucket}`;
  const count = Number(await env.TQ_SYNC.get(key)) || 0;
  if (count >= 120) return true;
  await env.TQ_SYNC.put(key, String(count + 1), { expirationTtl: 120 });
  return false;
}

function readPin(request) {
  const header = (request.headers.get('x-tq-pin') || '').trim();
  if (PIN_RE.test(header)) return header;
  const url = new URL(request.url);
  return (url.searchParams.get('pin') || '').trim();
}

export async function onRequestGet({ request, env }) {
  const pin = readPin(request);
  if (!PIN_RE.test(pin)) {
    return Response.json({ ok: false, error: 'Informe um ID numérico de 4 dígitos.' }, { status: 400 });
  }
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: false, reason: 'kv_not_configured' }, { status: 501 });
  }
  if (await rateLimited(request, env)) {
    return Response.json({ ok: false, error: 'Muitas tentativas. Aguarde um minuto.' }, { status: 429 });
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
  const pin = String(body?.pin || readPin(request) || '').trim();
  if (!PIN_RE.test(pin) || !body?.payload || typeof body.payload !== 'object') {
    return Response.json({ ok: false, error: 'Informe ID de 4 dígitos e payload válido.' }, { status: 400 });
  }
  if (!env?.TQ_SYNC) {
    return Response.json({ ok: false, reason: 'kv_not_configured' }, { status: 501 });
  }
  if (await rateLimited(request, env)) {
    return Response.json({ ok: false, error: 'Muitas tentativas. Aguarde um minuto.' }, { status: 429 });
  }
  await env.TQ_SYNC.put(`pin:${pin}`, JSON.stringify(body.payload));
  return Response.json({ ok: true, saved: true, updatedAt: Date.now() });
}
