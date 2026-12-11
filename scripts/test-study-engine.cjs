const assert = require('node:assert/strict');
const E = require('../dist/engine.js');
const bankManifest = require('../content/carreiras-bancarias-2026/banco-manifesto.json');
const bankTax = require('../content/carreiras-bancarias-2026/taxonomia.json');
const bankPool = require('../content/carreiras-bancarias-2026/questions.json').questions.filter(q => q.status === 'approved');
const phbManifest = require('../content/gcm-parnaiba-2026/banco-manifesto.json');
const phbTax = require('../content/gcm-parnaiba-2026/taxonomia.json');
const phbBank = require('../content/gcm-parnaiba-2026/questions.json').questions.filter(q => q.status === 'approved');

const now = Date.now();

// 1. Official Mock (60 questions exact matrix) for BNB, BB, Caixa and GCM Parnaíba
const bnbMock = E.buildOfficialMock(bankPool, bankManifest, 'bnb');
assert.equal(bnbMock.length, 60, 'BNB monta simulado de 60 questões');
assert.equal(new Set(bnbMock.map(q => q.id)).size, 60, 'sem duplicatas no simulado BNB');
const bbMock = E.buildOfficialMock(bankPool, bankManifest, 'bb');
assert.equal(bbMock.length, 70, 'Banco do Brasil monta simulado de 70 questões');
const cefMock = E.buildOfficialMock(bankPool, bankManifest, 'cef');
assert.equal(cefMock.length, 60, 'Caixa monta simulado de 60 questões');

const phbMock = E.buildOfficialMock(phbBank, phbManifest, 'gcm-parnaiba');
assert.equal(phbMock.length, 60, 'GCM Parnaíba monta simulado oficial de 60 questões');
assert.equal(new Set(phbMock.map(q => q.id)).size, 60, 'sem duplicatas no simulado GCM Parnaíba');
for (const sub of phbManifest.roles[0].subjects) {
  assert.equal(phbMock.filter(q => q.subject === sub.name).length, sub.questions, `matriz Parnaíba: ${sub.name}`);
}

// 2. Weighted 100-point scoring & 60-point cutoff
const allCorrectAnswers = Object.fromEntries(phbMock.map(q => [q.id, q.answer]));
const perfectScore = E.scoreOfficialMock(phbMock, allCorrectAnswers, {}, phbManifest, 'gcm-parnaiba');
assert.equal(perfectScore.totalPoints, 100, 'simulado gabaritado soma exatamente 100 pontos');
assert.equal(perfectScore.passed, true, '100 pontos passa no corte de 60');

const zeroAnswers = {};
const zeroScore = E.scoreOfficialMock(phbMock, zeroAnswers, {}, phbManifest, 'gcm-parnaiba');
assert.equal(zeroScore.totalPoints, 0);
assert.equal(zeroScore.passed, false);

// Verify Legislação de Trânsito (2.5 pts/q) vs RLM (1.0 pt/q)
const onlyTraffic = Object.fromEntries(phbMock.filter(q => q.subject === 'Legislação de Trânsito').map(q => [q.id, q.answer]));
const trafficScore = E.scoreOfficialMock(phbMock, onlyTraffic, {}, phbManifest, 'gcm-parnaiba');
assert.equal(trafficScore.totalPoints, 25, '10 acertos em Trânsito valem 25 pontos');

// 3. Pre-Edital long-term SRS ladder (3d -> 7d -> 15d -> 30d -> 60d)
let rec = E.schedule({ attempts: 1 }, true, 'easy', now, 'pre_edital');
assert.equal(rec.intervalDays, 3);
rec = E.schedule(rec, true, 'easy', now + 3 * 86400000, 'pre_edital');
assert.equal(rec.intervalDays, 7);
rec = E.schedule(rec, true, 'easy', now + 10 * 86400000, 'pre_edital');
assert.equal(rec.intervalDays, 15);
rec = E.schedule(rec, true, 'easy', now + 25 * 86400000, 'pre_edital');
assert.equal(rec.intervalDays, 30);
rec = E.schedule(rec, true, 'easy', now + 55 * 86400000, 'pre_edital');
assert.equal(rec.retired, true, 'blinda questão após ciclo completo de longo prazo');

// 4. Pre-Edital 3-layer queue + 30% review cap
const psPre = E.freshProductState();
for (const q of bankPool.filter(x => x.roles.includes('bnb')).slice(0, 12)) {
  psPre.records[q.id] = { attempts: 1, correct: 0, wrong: 1, lastOutcome: 'wrong', lastAt: now - 20 * 3600000, dueAt: now - 1000 };
}
const preQueue = E.buildPreEditalQueue(bankPool, psPre, E.freshState(), bankManifest, 'bnb', 20, now);
assert.equal(preQueue.length, 20);
const reviewCountInQueue = preQueue.filter(q => psPre.records[q.id]).length;
assert(reviewCountInQueue <= 6, `revisões limitadas a 30% da sessão (${reviewCountInQueue})`);

// 5. Multi-Target Banking Comparison (BNB vs BB vs Caixa)
const compState = E.freshState();
const sfnQ = bankPool.find(q => q.id === 'bank-cb-001');
const psBank = E.getProductState(compState, 'carreiras-bancarias-2026');
psBank.records[sfnQ.id] = { attempts: 3, correct: 3, wrong: 0, lastOutcome: 'easy', intervalDays: 15, lastAt: now };
E.updateCanonicalRecord(compState, sfnQ, true, 'easy', now);
const comp = E.computeMultiTargetComparison(bankManifest, bankTax, bankPool, psBank, compState, 'bnb');
assert.equal(comp.length, 3, 'comparativo lista BNB, BB e Caixa');
assert(comp.find(c => c.id === 'bnb').readinessPct > comp.find(c => c.id === 'bb').readinessPct, 'peso de Conhecimentos Bancários no BNB reflete prontidão distinta do BB');

// 5b. Pre -> Pos-Edital Bridge (canonical topic mastery transfers!)
const stateWithCanonical = E.freshState();
const ptQ = phbBank.find(q => q.canonicalTopicId === 'pt-crase');
for (let i = 0; i < 3; i++) {
  E.updateCanonicalRecord(stateWithCanonical, ptQ, true, 'easy', now + i * 1000);
}
const bridge = E.computePostEditalBridge(stateWithCanonical, phbManifest, phbTax, phbBank, 'gcm-parnaiba');
assert(bridge.dominated.some(d => d.canonicalTopicId === 'pt-crase'), 'domínio de crase transfere no bridge');
assert(bridge.readinessPct > 0, 'prontidão estimada é maior que 0%');
assert(bridge.newLocal.some(n => n.subject === 'Legislação Municipal'), 'tópicos locais inéditos aparecem como pendentes');

// 6. Non-destructive cloud merge
const local = E.freshState();
const remote = E.freshState();
E.getProductState(local, 'gcm-parnaiba-2026').records['phb-pt-001'] = { attempts: 2, correct: 1, wrong: 1, lastAt: 1000 };
E.getProductState(remote, 'gcm-parnaiba-2026').records['phb-ctb-001'] = { attempts: 1, correct: 1, wrong: 0, lastAt: 2000 };
const merged = E.mergeStates(local, remote);
assert(merged.products['gcm-parnaiba-2026'].records['phb-pt-001'], 'merge preserva registro local');
assert(merged.products['gcm-parnaiba-2026'].records['phb-ctb-001'], 'merge preserva registro remoto');

// 7. Legacy v4 migration
const migrated = E.loadState({ getItem: k => k === 'tq-study-v4' ? '{"done":12,"correct":9,"role":"aca","records":{}}' : null });
assert.equal(migrated.products['ibge-2026-archived'].done, 12, 'migração segura do legado v4');

// 8. Board Intelligence & Strategic Radar
const radar = E.computeStrategicRadar(phbManifest, phbTax, phbBank, E.getProductState(E.freshState(), 'gcm-parnaiba-2026'), E.freshState(), 'gcm-parnaiba');
assert(radar.counts.highYield > 0, 'banco possui questões marcadas como alta incidência');
assert(radar.counts.traps > 0, 'banco possui questões armadilha/pegadinha');
assert.equal(radar.subjectRoi[0].subject, 'Legislação de Trânsito', 'disciplina de maior peso/ROI em aberto lidera ranking');
const ctbQ = phbBank.find(q => q.subject === 'Legislação de Trânsito' && q.highYield);
const rlmQ = phbBank.find(q => q.subject === 'Raciocínio Lógico e Matemático' && !q.highYield) || phbBank.find(q => q.subject === 'Raciocínio Lógico e Matemático');
assert(
  E.priorityForQuestion(ctbQ, E.getProductState(E.freshState(), 'gcm-parnaiba-2026'), E.freshState(), phbBank, now, phbManifest, 'gcm-parnaiba') >
  E.priorityForQuestion(rlmQ, E.getProductState(E.freshState(), 'gcm-parnaiba-2026'), E.freshState(), phbBank, now, phbManifest, 'gcm-parnaiba'),
  'questão de alta incidência + maior peso na prova recebe prioridade superior'
);

console.log('Motor v2, Pré-Edital, Simulado 100pts, Ponte Pré->Pós, Radar de Banca e Merge: OK');
