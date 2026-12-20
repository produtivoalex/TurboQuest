import fs from 'node:fs';
import path from 'node:path';

const PRODUCTS = [
  'content/carreiras-bancarias-2026/questions.json',
  'content/gcm-parnaiba-2026/questions.json'
];

function cleanSentence(txt, maxLen = 120) {
  const s = String(txt || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^[A-E]\)\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!s) return '';
  if (s.length <= maxLen) return s;
  // Cut at last sentence boundary or word boundary without mid-word truncation
  const firstSent = s.split(/(?<=[.!?])\s+/)[0];
  if (firstSent && firstSent.length <= maxLen) return firstSent;
  const words = s.split(' ');
  let out = '';
  for (const w of words) {
    if ((out + ' ' + w).trim().length > maxLen) break;
    out = (out + ' ' + w).trim();
  }
  return out || s;
}

function pickSceneType(q) {
  const subj = String(q.subject || '').toLowerCase();
  const text = `${subj} ${q.topic || ''} ${q.statement || ''} ${q.explanation || ''}`.toLowerCase();
  const isMathSubj = /matem|rlm|racioc|financeir|estatíst|probabil/.test(subj);
  const isLawSubj = /direito|penal|constituc|administrat|legisla|estatuto|guarda/.test(subj);

  if (/portugu|língua/.test(subj)) {
    if (/crase|regência|preposição/.test(text)) return 'pt_crase';
    return 'pt_arrows';
  }
  if (/trânsito|ctb/.test(text)) return 'traffic_cross';
  if (/informát|tic\b|https|phishing|malware|firewall|backup|atalho/.test(text) && !isLawSubj) return 'tech_net';

  if (isMathSubj) {
    if (/porcent|%|desconto|acréscimo|alíquota/.test(text)) return 'percent_bar';
    if (/regra de três|proporcion|razão/.test(text)) return 'rule3';
    if (/todo\b|nenhum\b|algum\b|conjunto|negação|proposição|tabela[- ]verdade/.test(text)) return 'venn';
    return 'math_calc';
  }

  if (/bancár|selic|copom|bacen|banco central|cmn|pix|ted|cdb|lci|compulsório|câmbio|inflação|mercado financeiro/.test(text) && !isLawSubj) {
    return 'bank_flow';
  }
  if (isLawSubj || /exceto|incorreta|vedado|proibido|pegadinha/.test(text) || q.trap) {
    return /exceto|incorreta|vedado|proibido/.test(text) || q.trap ? 'law_compare' : 'law_story';
  }
  if (/prazo|dias|horas|meses|anos/.test(text) && /\d+/.test(text)) return 'timeline';
  return 'law_story';
}

function extractCalcs(q) {
  const subj = String(q.subject || '').toLowerCase();
  const isMathSubj = /matem|rlm|racioc|financeir|estatíst|bancár/.test(subj);
  if (!isMathSubj) return [];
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
  const subj = cleanSentence(q.subject || 'Tema', 48);
  const rightOpt = cleanSentence(q.options?.[q.answer] || '', 110);
  const wrongIdx = (q.answer + 1) % (q.options?.length || 4);
  const wrongOpt = cleanSentence(q.options?.[wrongIdx] || '', 95);
  const calcs = extractCalcs(q);

  const step1Text = cleanSentence(
    (Array.isArray(q.stepByStep) && q.stepByStep[0]) || q.explanation || q.topic || '',
    115
  );
  const step2Text = cleanSentence(
    (Array.isArray(q.stepByStep) && q.stepByStep[1]) || q.trap || q.explanation || rightOpt,
    115
  );
  const letter = String.fromCharCode(65 + (q.answer ?? 0));

  const steps = [
    {
      title: `1. Entenda o ponto`,
      text: step1Text || cleanSentence(q.topic || subj, 110),
      calcLines: calcs.length ? [calcs[0].includes('=') ? `Conta: ${calcs[0].split('=')[0].trim()}` : `Dado: ${calcs[0]}`] : []
    },
    {
      title: `2. O segredo da questão`,
      text: step2Text || rightOpt,
      calcLines: calcs.length && calcs[0].includes('=') ? [`= ${calcs[0].split('=')[1].trim()}`] : [],
      challenge: {
        prompt: 'Qual está certo na prova?',
        choices: [cleanSentence(rightOpt, 70), cleanSentence(wrongOpt, 70)],
        correctIdx: 0
      }
    },
    {
      title: `3. Gabarito: Letra ${letter}`,
      text: rightOpt,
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
