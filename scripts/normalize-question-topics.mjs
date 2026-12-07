import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'content', 'ibge-2026');
const bankPath = path.join(dir, 'questions.json');
const taxonomyPath = path.join(dir, 'taxonomia.json');
const bank = JSON.parse(fs.readFileSync(bankPath, 'utf8'));
const taxonomy = JSON.parse(fs.readFileSync(taxonomyPath, 'utf8'));
const slug = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const catalog = {};
for (const question of bank.questions) {
  const id = `ibge26-${slug(question.subject)}-${slug(question.topic)}`;
  question.topicId = id;
  catalog[id] ||= {
    id,
    subject: question.subject,
    label: question.topic,
    questionCount: 0,
    roles: [],
    status: 'needs_official_crosswalk',
    note: 'Rótulo normalizado do banco; ainda não equivale a validação integral contra cada item do Anexo IV.'
  };
  catalog[id].questionCount++;
  catalog[id].roles = [...new Set([...catalog[id].roles, ...question.roles])].sort();
}
taxonomy.questionTopics = Object.values(catalog).sort((a, b) =>
  a.subject.localeCompare(b.subject, 'pt-BR') || a.label.localeCompare(b.label, 'pt-BR'));
taxonomy.topicNormalization = {
  status: 'normalized_labels_crosswalk_pending',
  count: taxonomy.questionTopics.length,
  description: 'Stable IDs preserve existing question labels. Each entry still requires editorial mapping to the exact Annex IV/manual locator before coverage can be claimed.'
};
fs.writeFileSync(bankPath, `${JSON.stringify(bank, null, 2)}\n`);
fs.writeFileSync(taxonomyPath, `${JSON.stringify(taxonomy, null, 2)}\n`);
console.log(`Assigned ${bank.questions.length} question topic IDs across ${taxonomy.questionTopics.length} normalized labels (official crosswalk remains pending).`);
