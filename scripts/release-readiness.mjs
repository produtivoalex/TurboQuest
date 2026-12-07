import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'content', 'catalog.json'), 'utf8'));
const blockers = [];

for (const entry of catalog.products) {
  const dir = path.join(root, entry.basePath.replace(/^\//, ''));
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'banco-manifesto.json'), 'utf8'));
  const questions = JSON.parse(fs.readFileSync(path.join(dir, 'questions.json'), 'utf8')).questions;
  const approved = questions.filter(q => q.status === 'approved');

  if (!manifest.saleReadiness || manifest.saleReadiness.status !== 'ready') blockers.push(`${entry.id}: manifesto bloqueia liberação`);
  for (const q of approved) {
    if (!q.provenance?.reviewer || !q.provenance?.reviewedAt || !['original', 'permission_confirmed'].includes(q.provenance?.rightsStatus)) {
      blockers.push(`${entry.id}/${q.id}: proveniência/direitos sem revisão registrada`);
    }
    if (q.topicCrosswalkStatus !== 'reviewed') blockers.push(`${entry.id}/${q.id}: tópico sem cruzamento oficial revisado`);
    if (q.editorialReview?.factual !== 'passed' || q.editorialReview?.answer !== 'passed' || q.editorialReview?.distractors !== 'passed') {
      blockers.push(`${entry.id}/${q.id}: revisão factual/gabarito/distratores incompleta`);
    }
  }
  console.log(`${entry.id}: ${approved.length} questões aprovadas (${questions.length - approved.length} em revisão).`);
}

console.log(`Status técnico-editorial do catálogo: ${blockers.length ? 'BLOQUEADO' : 'APTO'}`);
for (const [index, blocker] of blockers.slice(0, 30).entries()) console.log(`${index + 1}. ${blocker}`);
if (process.argv.includes('--strict') && blockers.length) process.exitCode = 1;
