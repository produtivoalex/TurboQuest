import fs from 'node:fs';
import path from 'node:path';

const PRODUCTS = [
  'content/carreiras-bancarias-2026/questions.json',
  'content/gcm-parnaiba-2026/questions.json'
];

function cleanChunk(txt, maxLen = 28) {
  const s = String(txt || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\([^)]*\)/g, '')
    .replace(/^[A-E]\)\s*/i, '')
    .replace(/[.;:!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return '';
  if (s.length <= maxLen) return s;
  const words = s.split(' ');
  let out = '';
  for (const w of words) {
    if ((out + ' ' + w).trim().length > maxLen) break;
    out = (out + ' ' + w).trim();
  }
  return out || words[0].slice(0, maxLen);
}

function pickSceneType(q) {
  const text = `${q.subject || ''} ${q.topic || ''} ${q.statement || ''} ${q.explanation || ''}`.toLowerCase();
  if (/crase|regência|preposição/.test(text)) return 'pt_crase';
  if (/porcent|%|desconto|acréscimo|alíquota/.test(text)) return 'percent_bar';
  if (/regra de três|proporcion|razão/.test(text)) return 'rule3';
  if (/todo\b|nenhum\b|algum\b|conjunto|negação|proposição|tabela[- ]verdade|silogismo/.test(text)) return 'venn';
  if (/juros|montante|capital|equação|média|soma|diferença|fração|\d+\s*[+\-×x*÷/=]\s*\d+/.test(text)) return 'math_calc';
  if (/trânsito|ctb|veículo|via\b|placa|semáforo|condutor|infração|estacion|ultrapass/.test(text)) return 'traffic_cross';
  if (/selic|copom|bacen|banco central|cmn|pix|ted|cdb|lci|compulsório|câmbio|inflação|poupança|crédito/.test(text)) return 'bank_flow';
  if (/https|phishing|malware|vírus|firewall|rede|nuvem|backup|ctrl|atalho|software|hardware|navegador|informática|tic\b/.test(text)) return 'tech_net';
  if (/prazo|dias|horas|meses|anos|vigência|antecedência/.test(text) && /\d+/.test(text)) return 'timeline';
  if (/língua portuguesa|português|coesão|pronome|sujeito|verbo|concordância|pontuação|ortografia|crase|acentu/.test(text)) return 'pt_arrows';
  if (/exceto|incorreta|vedado|proibido|pegadinha|não se aplica|falsa/.test(text) || q.trap) return 'law_compare';
  return 'law_story';
}

function extractCalcs(q) {
  const pool = [
    ...(Array.isArray(q.stepByStep) ? q.stepByStep : []),
    q.explanation || ''
  ].join(' ');
  const matches = pool.match(/(\d+(?:[.,]\d+)?\s*(?:%|×|x|\*|\/|÷|\+|-)\s*\d+(?:[.,]\d+)?(?:\s*=\s*(?:R\$\s*)?\d+(?:[.,]\d+)?)?)/g);
  if (!matches) return [];
  return [...new Set(matches.map(m => m.replace(/\s+/g, ' ').trim()))].slice(0, 2);
}

function buildChalkScene(q) {
  const sceneType = pickSceneType(q);
  const subj = cleanChunk(q.subject || 'Tema', 22);
  const topicShort = cleanChunk(q.topic || subj, 26);
  const rightOpt = cleanChunk(q.options?.[q.answer] || '', 28);
  const wrongIdx = (q.answer + 1) % (q.options?.length || 4);
  const wrongOpt = cleanChunk(q.options?.[wrongIdx] || 'Armadilha', 24);
  const calcs = extractCalcs(q);

  const coreTip = cleanChunk(
    (Array.isArray(q.stepByStep) && q.stepByStep[0]) || q.trap || q.explanation || topicShort,
    28
  );
  const ruleTip = cleanChunk(
    (Array.isArray(q.stepByStep) && q.stepByStep[1]) || q.explanation || rightOpt,
    28
  );

  const letter = String.fromCharCode(65 + (q.answer ?? 0));
  const wrongLetter = String.fromCharCode(65 + wrongIdx);

  const steps = [
    {
      title: `O que cai: ${subj}`,
      labels: [topicShort, coreTip].filter(Boolean),
      calcLines: calcs.length ? [`Dado: ${calcs[0].split('=')[0].trim()}`] : []
    },
    {
      title: 'Resolva comigo',
      labels: [ruleTip || rightOpt, wrongOpt],
      calcLines: calcs.length ? [calcs[0].includes('=') ? `= ${calcs[0].split('=')[1].trim()}` : calcs[0]] : [],
      challenge: {
        prompt: `Qual vale na prova?`,
        choices: [rightOpt, wrongOpt],
        correctIdx: 0
      }
    },
    {
      title: `Gabarito: Letra ${letter}`,
      labels: [`✓ ${rightOpt}`, `✕ ${wrongLetter}: ${wrongOpt}`],
      calcLines: calcs.length > 1 ? [calcs[1]] : []
    }
  ];

  return { sceneType, subj, steps };
}

let total = 0;
for (const rel of PRODUCTS) {
  const full = path.resolve(rel);
  const data = JSON.parse(fs.readFileSync(full, 'utf8'));
  const list = Array.isArray(data) ? data : data.questions;
  for (const q of list) {
    q.chalkScene = buildChalkScene(q);
    total++;
  }
  fs.writeFileSync(full, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`Enriched ${list.length} questions in ${rel}`);
}
console.log(`Done! Total enriched: ${total}`);
