const PIN_RE = /^\d{4}$/;

// Limite simples por IP: freia força bruta sobre os 10 mil PINs sem
// atrapalhar o uso normal (sync a cada 25s fica bem abaixo do teto).
// O contador fica em memória do isolate, NUNCA no KV: o plano gratuito
// só permite 1.000 escritas de KV por dia, e gravar o contador a cada
// requisição (pull a cada 25s + push a cada resposta) consumia metade
// da cota diária antes do meio-dia (alerta Cloudflare de 30/12/2026).
// Isolates diferentes contam separado, então o teto é aproximado —
// suficiente para frear força bruta sem gastar escrita de KV.
const rlBuckets = new Map();
function rateLimited(request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const bucket = Math.floor(Date.now() / 60000);
  const key = `${ip}:${bucket}`;
  const count = rlBuckets.get(key) || 0;
  if (count >= 120) return true;
  rlBuckets.set(key, count + 1);
  if (rlBuckets.size > 1000) {
    for (const k of rlBuckets.keys()) {
      if (!k.endsWith(`:${bucket}`)) rlBuckets.delete(k);
    }
  }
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
  if (rateLimited(request)) {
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
  if (rateLimited(request)) {
    return Response.json({ ok: false, error: 'Muitas tentativas. Aguarde um minuto.' }, { status: 429 });
  }
  const serialized = JSON.stringify(body.payload);
  const existing = await env.TQ_SYNC.get(`pin:${pin}`);
  if (existing !== serialized) await env.TQ_SYNC.put(`pin:${pin}`, serialized);
  return Response.json({ ok: true, saved: true, updatedAt: Date.now() });
}
