import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'content', 'catalog.json'), 'utf8'));

for (const entry of catalog.products) {
  const dir = path.join(root, entry.basePath.replace(/^\//, ''));
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'banco-manifesto.json'), 'utf8'));
  const taxonomy = JSON.parse(fs.readFileSync(path.join(dir, 'taxonomia.json'), 'utf8'));
  const qPath = path.join(dir, 'questions.json');
  const questions = JSON.parse(fs.readFileSync(qPath, 'utf8')).questions.filter(q => q.status === 'approved');

  execFileSync(process.execPath, [path.join(root, 'scripts', 'validate-question-bank.mjs'), qPath, '--strict-editorial'], { stdio: 'inherit' });

  for (const t of taxonomy.questionTopics || []) {
    if (!t.summary || !Array.isArray(t.keyRules) || !t.keyRules.length) {
      throw new Error(`${entry.id}: tópico ${t.id} sem micro-teoria completa.`);
    }
  }

  if (!manifest.boardIntelligence || !manifest.boardIntelligence.researchSummary || !Array.isArray(manifest.boardIntelligence.commonTraps) || !manifest.boardIntelligence.commonTraps.length) {
    throw new Error(`${entry.id}: manifesto sem boardIntelligence (Raio-X da Banca, estilo e pegadinhas).`);
  }

  for (const role of manifest.roles) {
    for (const sub of role.subjects) {
      const count = questions.filter(q => q.subject === sub.name && q.roles.includes(role.id)).length;
      if (count < sub.questions) {
        throw new Error(`${entry.id} (${role.id}): ${sub.name} tem ${count} questões, mas o simulado exige ${sub.questions}.`);
      }
    }
  }
  console.log(`OK · ${entry.id}: ${questions.length} questões, ${taxonomy.questionTopics.length} tópicos com micro-teoria, simulado completo validado.`);
}
