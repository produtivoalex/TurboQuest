// Regressão do freio de sincronização (cota KV gratuita: 1.000 escritas/dia).
// 30/12/2026: v120 tirou o contador do PIN do KV, mas cada salvamento ainda
// escrevia sem freio e a cota estourou de novo à noite. Correção: push no
// máx. 1/min por aparelho (estado mais novo sempre preservado), flush ao
// fechar só se houver pendente, e dedup no servidor (idêntico não escreve).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '..', 'dist', 'app.js'), 'utf8');

// 1. Freio presente no cliente, com os três caminhos cobertos.
assert(app.includes('const PIN_PUSH_MIN_MS = 60000'), 'push limitado a 1/min por aparelho');
assert(app.includes('function schedulePinPush()'), 'agendamento único do push com freio');
assert(/pinPushDirty = true;\s*\n\s*pinPushGen\+\+;\s*\n\s*schedulePinPush\(\);/.test(app),
  'save() marca pendente e agenda com freio (não empurra direto)');
assert(app.includes("if (!/^\\d{4}$/.test(savedPin) || !pinPushDirty) return;"),
  'flush ao fechar só envia se houver estado pendente');
assert(app.includes("window.addEventListener('online', () => { if (dirty) syncProgress(); if (pinPushDirty) schedulePinPush();"),
  'reconexão respeita o freio (não fura com push imediato)');
assert(!app.includes('pullAndMergePinSync(true), 1100)'),
  'sem push 1,1s após cada salvamento (comportamento que estourou a cota)');

// 2. Simulação do agendamento: rajada de salvamentos vira no máx. 1 push/min,
//    e o push carrega sempre o estado mais novo (nada se perde no adiamento).
{
  const MIN = 60000;
  let lastPushAt = 0, dirty = false, gen = 0, timerAt = null, state = 0, pushes = [];
  const schedule = (now) => { timerAt = now + Math.max(1100, MIN - (now - lastPushAt)); };
  const save = (now) => { state++; dirty = true; gen++; schedule(now); };
  const fireTimer = (now) => { // timer dispara: push com o estado atual
    if (timerAt === null || now < timerAt) return;
    timerAt = null; lastPushAt = now; pushes.push(state); dirty = false;
  };
  // 100 salvamentos em 50s (estudo pesado), depois silêncio.
  for (let i = 0; i < 100; i++) { const now = i * 500; fireTimer(now); save(now); }
  fireTimer(60000); fireTimer(120000);
  assert.equal(pushes.length, 1, `rajada de 100 salvamentos = 1 push (foi ${pushes.length})`);
  assert.equal(pushes[0], 100, 'o único push carrega o estado mais novo (100)');
  assert.equal(dirty, false, 'nada fica pendente após o push');
  // Uso contínuo por 10 min salvando a cada 5s: teto de ~1 push/min.
  pushes = []; lastPushAt = 0; state = 0;
  for (let t = 0; t <= 600000; t += 5000) { fireTimer(t); save(t); }
  fireTimer(660000);
  assert(pushes.length <= 11, `10 min de uso pesado <= 11 pushes (foi ${pushes.length})`);
  assert.equal(pushes[pushes.length - 1], state, 'estado final preservado no último push');
}

// 3. Dedup real no servidor: payload idêntico não gasta escrita de KV;
//    payload novo escreve uma vez. Ranking idem.
(async () => {
  const sync = await import(path.join(__dirname, '..', 'functions', 'api', 'sync.js'));
  const lb = await import(path.join(__dirname, '..', 'functions', 'api', 'leaderboard.js'));
  const store = new Map(); let writes = 0;
  const env = { TQ_SYNC: {
    get: async (k) => (store.has(k) ? store.get(k) : null),
    put: async (k, v) => { writes++; store.set(k, v); },
  } };
  const post = (handler, body) => handler({ request: new Request('https://x/api', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
  }), env });

  let res = await post(sync.onRequestPost, { pin: '1234', payload: { products: {}, updatedAt: 1 } });
  assert.equal(res.status, 200); assert.equal(writes, 1, 'primeiro salvamento escreve');
  res = await post(sync.onRequestPost, { pin: '1234', payload: { products: {}, updatedAt: 1 } });
  assert.equal(res.status, 200); assert.equal(writes, 1, 'salvamento idêntico NÃO escreve de novo');
  res = await post(sync.onRequestPost, { pin: '1234', payload: { products: {}, updatedAt: 2 } });
  assert.equal(writes, 2, 'estado novo escreve uma vez');

  const before = writes;
  await post(lb.onRequestPost, { id: 'pin:1234', name: 'Alex', avatar: 'default', xp: 10, week: '2026-12-28' });
  assert.equal(writes, before + 1, 'ranking: primeira entrada escreve');
  await post(lb.onRequestPost, { id: 'pin:1234', name: 'Alex', avatar: 'default', xp: 10, week: '2026-12-28' });
  assert.equal(writes, before + 1, 'ranking: entrada idêntica NÃO escreve de novo');
  await post(lb.onRequestPost, { id: 'pin:1234', name: 'Alex', avatar: 'default', xp: 25, week: '2026-12-28' });
  assert.equal(writes, before + 2, 'ranking: XP novo escreve uma vez');

  console.log('test-kv-throttle: OK (freio 1/min, estado preservado, dedup sync+ranking)');
})().catch((err) => { console.error(err); process.exit(1); });
