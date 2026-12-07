import fs from 'node:fs';

const file = process.argv[2];
if (!file) throw new Error('Uso: node scripts/validate-question-bank.mjs caminho/questions.json');
const strictEditorial = process.argv.includes('--strict-editorial');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const entries = Array.isArray(data) ? data : data.questions;
const questions = entries?.filter(q => q.status === 'approved');
if (!Array.isArray(questions)) throw new Error('O arquivo precisa ser um array ou possuir a chave questions.');
const manifestPath = file.replace(/questions\.json$/u, 'banco-manifesto.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : null;

const errors = [];
const ids = new Set();
const statements = new Map();
if (manifest) {
  for (const [index, q] of entries.entries()) {
    const where = `questão ${index + 1} (${q.id || 'sem id'})`;
    if (!Array.isArray(q.roles) || !q.roles.length) errors.push(`${where}: cargo ausente`);
    for (const roleId of q.roles || []) {
      const role = manifest.roles.find(item => item.id === roleId);
      if (!role) errors.push(`${where}: cargo desconhecido ${roleId}`);
      else if (!role.subjects.some(subject => subject.name === q.subject)) errors.push(`${where}: ${q.subject} não pertence ao cargo ${roleId}`);
    }
  }
}
for (const [index, q] of questions.entries()) {
  const where = `questão ${index + 1}`;
  if (!q.id || ids.has(q.id)) errors.push(`${where}: id ausente ou duplicado`);
  ids.add(q.id);
  if (!Array.isArray(q.roles) || !q.roles.length) errors.push(`${where}: cargo ausente`);
  if (!q.subject || !q.topic) errors.push(`${where}: disciplina ou tópico ausente`);
  if (!['easy', 'medium', 'hard', 'very-hard'].includes(q.difficulty)) errors.push(`${where}: dificuldade inválida`);
  if (String(q.statement || '').trim().length < 80) errors.push(`${where}: enunciado curto`);
  if (!Array.isArray(q.options) || q.options.length !== 5 || q.options.some(x => String(x).trim().length < 1)) errors.push(`${where}: são necessárias 5 alternativas plausíveis`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) errors.push(`${where}: gabarito inválido`);
  if (String(q.explanation || '').trim().length < 120) errors.push(`${where}: explicação insuficiente`);
  if (!Array.isArray(q.whyWrong) || q.whyWrong.length !== 5) errors.push(`${where}: justificativas dos distratores incompletas`);
  if (!Array.isArray(q.sources) || !q.sources.length || q.sources.some(source =>
    !source.title?.trim() || !source.locator?.trim() || !source.url?.startsWith('https://'))) {
    errors.push(`${where}: fonte, localizador e URL https são obrigatórios`);
  }
  if (q.status !== 'approved') errors.push(`${where}: somente questões approved podem ser publicadas`);
  if (strictEditorial) {
    if (!q.topicId) errors.push(`${where} (${q.id}): topicId ausente`);
    if (!q.provenance?.kind || !q.provenance?.rightsStatus || !q.provenance?.reviewedAt || !q.provenance?.reviewer) {
      errors.push(`${where} (${q.id}): proveniência, direitos e revisão editorial não comprovados`);
    }
    if (q.topicId && q.topicCrosswalkStatus !== 'reviewed') errors.push(`${where} (${q.id}): correspondência do tópico ao edital não revisada`);
    if (q.editorialReview?.factual !== 'passed' || q.editorialReview?.answer !== 'passed' || q.editorialReview?.distractors !== 'passed') {
      errors.push(`${where} (${q.id}): revisão factual, de gabarito e distratores não concluída`);
    }
    if (q.sources?.length && q.sources.every(source => /edital/i.test(source.title) && !/manual|apostila/i.test(source.title))) {
      errors.push(`${where} (${q.id}): edital usado como única fonte de conteúdo; confirmar fonte substantiva da resposta`);
    }
  }
  const normalized = String(q.statement || '').toLowerCase().replace(/\W+/g, ' ').trim();
  if (statements.has(normalized)) errors.push(`${where}: enunciado duplicado com ${statements.get(normalized)}`);
  statements.set(normalized, where);
}

if (errors.length) {
  console.error(`Banco inválido${strictEditorial ? ' para publicação editorial estrita' : ''}: ${errors.length} problema(s)`);
  if (strictEditorial) {
    console.error(`Resumo: sem proveniência/direitos ${errors.filter(item => item.includes('proveniência, direitos')).length}; sem cruzamento revisado ${errors.filter(item => item.includes('correspondência do tópico')).length}; sem revisão factual/distratores ${errors.filter(item => item.includes('revisão factual')).length}; edital como única fonte ${errors.filter(item => item.includes('edital usado como única fonte')).length}.`);
  }
  errors.slice(0, 80).forEach(error => console.error(`- ${error}`));
  if (errors.length > 80) console.error(`… mais ${errors.length - 80} problema(s); use o resumo por questão no relatório editorial.`);
  process.exit(1);
}
console.log(`Banco válido: ${questions.length} questão(ões) aprovadas; ${entries.length - questions.length} em revisão fora da publicação.`);
