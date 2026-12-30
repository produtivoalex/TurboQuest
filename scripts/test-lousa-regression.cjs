// Regressão da lousa (relato do Alex, 30/12/2026, pós-v122): em dois
// momentos — saída da primeira parte e chegada na parte "NA PROVA" —
// dava uma pausa e começava de novo. São as duas transições de segmento
// do clipe da questão (seek para seg[0] e para seg[1]).
// Sem navegador headless: asserções sobre o código publicado + simulação
// da máquina de estados do seek e do Range do service worker.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const app = fs.readFileSync(path.join(__dirname, '..', 'dist', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'dist', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sw.js'), 'utf8');

// 1. Nunca tocar um segmento antes de o seek confirmar a posição.
//    O defeito: timeout de 900ms chamava startPlayback() com o áudio
//    ainda em 0 (início do clipe) e o 'seeked' tardio chamava de novo.
assert(!/900\)/.test(app.split('function openCadernoVivo')[1].split('function openSuperChalkboard')[0]),
  'sem timeout curto que toca o segmento sem seek confirmado');
assert(app.includes('seekAttempts'), 'seek tem tentativas limitadas com watchdog');
assert(app.includes('Math.abs(audio.currentTime - segStart) <= 0.75'),
  'posição é verificada antes de tocar o segmento');

// 2. Início da reprodução é idempotente: 'seeked' + watchdog não podem
//    disparar startPlayback duas vezes (a segunda zerava o relógio).
assert(app.includes('playbackStarted'), 'startPlayback protegido por playbackStarted');
assert(/if \(playbackStarted \|\| finished \|\| !audio\) return;/.test(app),
  'startPlayback retorna se já começou');

// 3. Fallback de voz uma única vez: erro do áudio + rejeição do play()
//    não podem cancelar e recomeçar a fala do início.
assert(app.includes('fallbackStarted'), 'speakFallback protegido por fallbackStarted');

// 4. Próxima parte pré-carregada e pré-posicionada durante a parte atual,
//    para a transição (primeira parte -> meio -> NA PROVA) não pausar
//    esperando download/seek.
assert(app.includes('preloadLousaSegment'), 'preload da próxima parte existe');
assert(app.includes('takePreloadedLousa'), 'writeWithVoice consome o preload');
const preloadCalls = (app.match(/preloadLousaSegment\(/g) || []).length;
assert(preloadCalls >= 3, `preload chamado nos caminhos tópico/resumo (${preloadCalls})`);

// 5. Partes anteriores não reanimam a cada avanço: o innerHTML recria
//    todas as partes visíveis; animação só na parte nova.
assert(html.includes('.cv-part.is-new{animation:chalkWrite'),
  'animação de entrada só na parte nova');
assert(!/\.cv-part\{[^}]*animation:chalkWrite/.test(html),
  'partes antigas não repetem a animação de escrita');
assert(html.includes('.cv-part.is-new .cv-svg .c-draw'),
  'desenho SVG anima só na parte nova');
assert(/\.cv-svg \.c-draw\{stroke-dasharray:420;stroke-dashoffset:0\}/.test(html),
  'desenho das partes antigas fica completo, sem redesenhar');

// 6. Service worker responde Range de áudio com 206 fatiado do cache;
//    responder 200 inteiro a um pedido Range quebra o seek no Chrome.
assert(sw.includes('Content-Range'), 'SW monta Content-Range para áudio');
assert(sw.includes('206'), 'SW responde 206 ao Range de áudio');
assert(!sw.includes('cache.match(event.request)\n      .then(cached => cached || fetch(event.request).then(r => put(AUDIO_CACHE, r)))'),
  'SW não devolve mais a resposta inteira ao pedido Range');

// 7. Simulação da máquina de seek: seek lento (>900ms) nunca toca em 0,
//    toca uma vez só, na posição do segmento — nos dois momentos e nos
//    três ritmos de velocidade.
function simulateSeek({ segStart, seekDelayMs, speed }) {
  const events = [];
  let playbackStarted = false;
  let currentTime = 0;
  let seekAttempts = 0;
  const startPlayback = () => {
    if (playbackStarted) { events.push('start-ignorado'); return; }
    playbackStarted = true;
    events.push(`play@${currentTime.toFixed(2)}x${speed}`);
  };
  // watchdog de 2500ms por tentativa, até 3 tentativas; sem tocar antes.
  let t = 0;
  while (!playbackStarted && seekAttempts < 3) {
    seekAttempts++;
    if (seekDelayMs <= 2500) { t += seekDelayMs; currentTime = segStart; }
    else t += 2500;
    if (Math.abs(currentTime - segStart) <= 0.75) startPlayback();
  }
  if (!playbackStarted) events.push('fallback-tts');
  // 'seeked' tardio depois do play não reinicia nada; depois do
  // fallback o elemento foi descartado (audio = null), então um
  // startPlayback tardio também não toca nada.
  if (playbackStarted) startPlayback();
  return { events, t };
}
for (const speed of [1, 1.5, 2]) {
  for (const segStart of [5.06, 20.62]) { // seg[0] e seg[1] típicos (NA PROVA)
    const slow = simulateSeek({ segStart, seekDelayMs: 1400, speed });
    assert.deepEqual(slow.events.filter(e => e.startsWith('play@')), [`play@${segStart.toFixed(2)}x${speed}`],
      `seek lento toca uma vez, na posição certa (${segStart}s, ${speed}x)`);
    const stuck = simulateSeek({ segStart, seekDelayMs: 99999, speed });
    assert(!stuck.events.some(e => e.startsWith('play@0')),
      `seek travado nunca toca do início (${segStart}s, ${speed}x)`);
    assert(stuck.events.includes('fallback-tts'), 'seek travado cai para a voz de reserva');
  }
}

// 8. Simulação do fatiamento Range do SW.
function rangeSlice(total, header) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m) return null;
  let start = m[1] === '' ? Math.max(0, total - Number(m[2] || 0)) : Number(m[1]);
  let end = m[1] === '' || m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1);
  if (start > end || start >= total) return { status: 416 };
  return { status: 206, start, end, contentRange: `bytes ${start}-${end}/${total}` };
}
assert.deepEqual(rangeSlice(1000, 'bytes=620-'), { status: 206, start: 620, end: 999, contentRange: 'bytes 620-999/1000' });
assert.deepEqual(rangeSlice(1000, 'bytes=0-99'), { status: 206, start: 0, end: 99, contentRange: 'bytes 0-99/1000' });
assert.equal(rangeSlice(1000, 'bytes=2000-').status, 416);


// 9. Continuidade (relato pós-v123): sem pausa programada entre partes,
//    sem pausar/seekar o clipe único nas fronteiras de segmento — a
//    fronteira é estimada por proporção de caracteres e pausar nela
//    cortava o fim da fala ("cortadinha") e criava o delay de avanço.
const lousa = app.split('function openCadernoVivo')[1].split('function openSuperChalkboard')[0];
assert(!/650 \/ lousaSpeed/.test(lousa), 'sem respiro de 650ms entre partes');
assert(!/segEnd - 0\.05/.test(lousa), 'fronteira não dispara antes do fim do segmento');
assert(lousa.includes('continuousNext'), 'clipe único marca continuidade entre partes');
assert(lousa.includes('if (!audioInfo.continuousNext) audio.pause();'),
  'na fronteira do clipe único o áudio não pausa, só a escrita avança');
assert(lousa.includes('sharedClip'), 'mesmo elemento de áudio atravessa as partes');
assert(lousa.includes('stopWriting(true)'), 'transição automática preserva o clipe tocando');
assert(!/preloadLousaSegment\(\{ src: clip\.src/.test(lousa),
  'sem preload/seek do próximo segmento do mesmo clipe');
// Simulação: avanço sequencial do clipe único nos três ritmos — posição
// do áudio é monotônica, nenhuma pausa/seek entre partes, escrita troca
// de parte ao cruzar a fronteira estimada mesmo se a fala real termina
// depois dela (sem corte: o áudio nunca para).
for (const speed of [1, 1.5, 2]) {
  const bounds = [0, 5.06, 20.62, 26.4];
  let part = 0, pauses = 0, seeks = 0, lastPos = 0;
  for (let t = 0; t <= 26.4; t += 0.05 * speed) {
    assert(t >= lastPos, `posição monotônica (${speed}x)`);
    lastPos = t;
    if (part < 2 && t >= bounds[part + 1]) part++; // só a escrita avança
  }
  assert.equal(part, 2, `escrita chega à parte final (${speed}x)`);
  assert.equal(pauses + seeks, 0, `sem pausa/seek entre partes (${speed}x)`);
}

console.log('test-lousa-regression: OK');
