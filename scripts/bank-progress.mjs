import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'content', 'catalog.json'), 'utf8'));
const ELITE_MULTIPLIER = 8;

for (const entry of catalog.products) {
  const dir = path.join(root, entry.basePath.replace(/^\//, ''));
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'banco-manifesto.json'), 'utf8'));
  const questions = JSON.parse(fs.readFileSync(path.join(dir, 'questions.json'), 'utf8')).questions;
  const approved = questions.filter(q => q.status === 'approved');
  const targetTotal = (manifest.exam?.totalQuestions || 60) * ELITE_MULTIPLIER;

  console.log(`\n=== ${manifest.title} (${entry.id}) ===`);
  console.log(`Atual: ${approved.length} aprovadas | Meta Elite (${ELITE_MULTIPLIER}x prova): ${targetTotal} | Faltam: ${Math.max(0, targetTotal - approved.length)}`);

  for (const role of manifest.roles) {
    console.log(`\nCargo: ${role.name}`);
    for (const sub of role.subjects) {
      const count = approved.filter(q => q.subject === sub.name && q.roles.includes(role.id)).length;
      const target = sub.questions * ELITE_MULTIPLIER;
      const missing = Math.max(0, target - count);
      console.log(`  ${sub.name}: ${count}/${target} (prova: ${sub.questions}q · ${sub.points} pts) ${missing ? `-> faltam ${missing}` : '-> OK'}`);
    }
  }
}
