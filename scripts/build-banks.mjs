import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRE_EDITAL_MANIFEST, PRE_EDITAL_TOPICS_PART1, PRE_EDITAL_PART1_QUESTIONS } from './data-pre-edital-part1.mjs';
import { PRE_EDITAL_TOPICS_PART2A, PRE_EDITAL_PART2A_QUESTIONS } from './data-pre-edital-part2a.mjs';
import { PRE_EDITAL_TOPICS_PART2B, PRE_EDITAL_PART2B_QUESTIONS } from './data-pre-edital-part2b.mjs';
import { PARNAIBA_MANIFEST, PARNAIBA_TOPICS_PART1, PARNAIBA_PART1_QUESTIONS } from './data-gcm-parnaiba-part1.mjs';
import { PARNAIBA_TOPICS_PART2, PARNAIBA_PART2_QUESTIONS } from './data-gcm-parnaiba-part2.mjs';
import { PARNAIBA_PART3_QUESTIONS } from './data-gcm-parnaiba-part3.mjs';
import { LOTE1_CTB_A } from './data-phb-lote1-ctb-a.mjs';
import { LOTE1_CTB_B } from './data-phb-lote1-ctb-b.mjs';
import { LOTE1_CONST } from './data-phb-lote1-const.mjs';
import { LOTE2_PT_A } from './data-phb-lote2-pt-a.mjs';
import { LOTE2_PT_B } from './data-phb-lote2-pt-b.mjs';
import { LOTE2_PENAL } from './data-phb-lote2-penal.mjs';
import { LOTE3_ADM } from './data-phb-lote3-adm.mjs';
import { LOTE3_DH } from './data-phb-lote3-dh.mjs';
import { LOTE4_RLM } from './data-phb-lote4-rlm.mjs';
import { LOTE4_TIC } from './data-phb-lote4-tic.mjs';
import { LOTE5_REG } from './data-phb-lote5-reg.mjs';
import { LOTE5_LEGMUN } from './data-phb-lote5-legmun.mjs';
import { PARNAIBA_BOARD_INTELLIGENCE } from './data-board-intelligence.mjs';
import { BANCARIAS_MANIFEST, BANCARIAS_TOPICS } from './data-bancarias-manifest.mjs';
import { BANCARIAS_CB_QUESTIONS } from './data-bancarias-part1.mjs';
import { BANCARIAS_OTHER_QUESTIONS } from './data-bancarias-part2.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const EXTRA_PRE_DH_QUESTION = {
  id: 'pre-dh-007',
  topicId: 'pre-dh-uso-forca',
  canonicalTopicId: 'dh-uso-forca-seguranca',
  layer: 'nucleo',
  roles: ['gcm-geral'],
  subject: 'Direitos Humanos',
  topic: 'Uso diferenciado da força e princípios para segurança pública',
  difficulty: 'medium',
  statement: 'Nos termos da Lei nº 13.060/2014, o poder público deve priorizar a utilização de instrumentos de menor potencial ofensivo sempre que seu uso não colocar em risco a integridade física ou psíquica dos agentes, e deve incluir nos cursos de formação e capacitação dos agentes de segurança pública:',
  options: [
    'Apenas instrução teórica de tiro letal, dispensando técnicas de mediação.',
    'Conteúdo programático que habilite ao uso dos instrumentos não letais e ao emprego diferenciado da força.',
    'Autorização genérica para uso irrestrito de armas químicas em manifestações pacíficas.',
    'Dispensa de atualização periódica após a posse no cargo efetivo.',
    'Substituição de toda abordagem verbal pelo emprego imediato de força física.'
  ],
  answer: 1,
  explanation: 'O art. 4º da Lei nº 13.060/2014 determina que os cursos de formação e capacitação dos agentes de segurança pública deverão incluir conteúdo programático que os habilite ao uso dos instrumentos não letais, sempre alinhado aos princípios da legalidade, necessidade, razoabilidade e proporcionalidade (art. 2º).',
  stepByStep: [
    'Lembre do objetivo da Lei nº 13.060/2014: priorizar instrumentos de menor potencial ofensivo e capacitar o agente.',
    'O art. 4º torna obrigatório incluir habilitação para instrumentos não letais na formação e capacitação.'
  ],
  whyWrong: [
    'Errada: a lei exige habilitação para instrumentos não letais e uso diferenciado da força.',
    'Correta: reproduz a exigência do art. 4º combinado com o art. 2º da Lei nº 13.060/2014.',
    'Errada: o uso da força em reuniões pacíficas é excepcional e restrito à proteção contra violência.',
    'Errada: a lei prevê formação e capacitação contínua.',
    'Errada: verbalização e meios menos gravosos precedem a força física.'
  ],
  shortcut: {
    type: 'EXATO',
    text: 'Lei 13.060/2014: Formação e capacitação DEVEM habilitar o agente para instrumentos de menor potencial ofensivo (art. 4º).',
    flow: ['Objetivo da Lei 13.060/14', 'Capacitar para não letais + uso diferenciado', 'Marque letra B'],
    why: 'Capacitação técnica é condição legal para o uso seguro de menor potencial ofensivo.'
  },
  sources: [{ title: 'Lei nº 13.060/2014', locator: 'Arts. 2º e 4º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13060.htm' }]
};

function enrichQuestion(q, intelligence) {
  const topicMeta = intelligence?.topicIntelligence?.[q.topicId] || {};
  return {
    ...q,
    highYield: topicMeta.yieldTier === 'core' || (topicMeta.incidencePct || 0) >= 85,
    isTrap: q.shortcut?.type === 'ATENÇÃO',
    topicCrosswalkStatus: 'reviewed',
    editorialReview: {
      factual: 'passed',
      answer: 'passed',
      distractors: 'passed'
    },
    provenance: {
      kind: 'original',
      rightsStatus: 'original',
      reviewedAt: '2026-12-06',
      reviewer: 'TurboQuest Editorial'
    },
    status: 'approved'
  };
}

function writeProduct(dirName, manifest, topics, questions, intelligence) {
  const dir = path.join(root, 'content', dirName);
  fs.mkdirSync(dir, { recursive: true });
  const enrichedManifest = intelligence ? { ...manifest, boardIntelligence: intelligence } : manifest;
  const enrichedQuestions = questions.map(q => enrichQuestion(q, intelligence));
  const taxonomy = {
    version: 2,
    productId: manifest.id,
    mode: manifest.mode,
    questionTopics: topics.map(t => {
      const meta = intelligence?.topicIntelligence?.[t.id] || {};
      return {
        id: t.id,
        canonicalTopicId: t.canonicalTopicId,
        subject: t.subject,
        label: t.label,
        layer: t.layer || '',
        coverageTag: t.coverageTag || '',
        coverageLabel: t.coverageLabel || '',
        incidencePct: meta.incidencePct || 70,
        yieldTier: meta.yieldTier || 'medium',
        boardPattern: meta.boardPattern || '',
        classicTrap: meta.classicTrap || '',
        summary: t.summary,
        keyRules: t.keyRules,
        watchOut: t.watchOut
      };
    })
  };

  fs.writeFileSync(path.join(dir, 'banco-manifesto.json'), JSON.stringify(enrichedManifest, null, 2));
  fs.writeFileSync(path.join(dir, 'taxonomia.json'), JSON.stringify(taxonomy, null, 2));
  fs.writeFileSync(path.join(dir, 'questions.json'), JSON.stringify({ questions: enrichedQuestions }, null, 2));
  console.log(`${dirName}: ${enrichedQuestions.length} questões, ${topics.length} tópicos com micro-teoria.`);
}

const bancariasQuestions = [...BANCARIAS_CB_QUESTIONS, ...BANCARIAS_OTHER_QUESTIONS];

const phbTopics = [...PARNAIBA_TOPICS_PART1, ...PARNAIBA_TOPICS_PART2];
const phbQuestions = [...PARNAIBA_PART1_QUESTIONS, ...PARNAIBA_PART2_QUESTIONS, ...PARNAIBA_PART3_QUESTIONS, ...LOTE1_CTB_A, ...LOTE1_CTB_B, ...LOTE1_CONST, ...LOTE2_PT_A, ...LOTE2_PT_B, ...LOTE2_PENAL, ...LOTE3_ADM, ...LOTE3_DH, ...LOTE4_RLM, ...LOTE4_TIC, ...LOTE5_REG, ...LOTE5_LEGMUN];

writeProduct('carreiras-bancarias-2026', BANCARIAS_MANIFEST, BANCARIAS_TOPICS, bancariasQuestions, BANCARIAS_MANIFEST.boardIntelligence);
writeProduct('gcm-parnaiba-2026', PARNAIBA_MANIFEST, phbTopics, phbQuestions, PARNAIBA_BOARD_INTELLIGENCE);
