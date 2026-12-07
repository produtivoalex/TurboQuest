import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'content', 'ibge-2026');
const bank = JSON.parse(fs.readFileSync(path.join(dir, 'questions.json'), 'utf8')).questions;
const ledger = {
  generatedAt: new Date().toISOString(),
  policy: 'This is a work queue, not evidence of review. Never change a question to reviewed without a human checking the actual source and answer.',
  questions: bank.map(q => ({
    id: q.id,
    currentStatus: q.status,
    topicId: q.topicId || null,
    gates: {
      syllabusCrosswalk: 'pending',
      factualClaimAndAnswer: 'pending',
      distractorQuality: 'pending',
      rightsAndProvenance: 'pending',
      independentEditorialReview: 'pending'
    },
    sourceAudit: q.sources?.some(source => /edital/i.test(source.title) && !/manual|apostila/i.test(source.title))
      ? 'edital_scope_only_check_substantive_source' : q.sources?.length ? 'substantive_source_candidate_verify_locator' : 'missing_source'
  }))
};
fs.writeFileSync(path.join(dir, 'editorial-ledger.json'), `${JSON.stringify(ledger, null, 2)}\n`);
const sourceOnly = ledger.questions.filter(item => item.sourceAudit === 'edital_scope_only_check_substantive_source').length;
console.log(`Editorial ledger: ${ledger.questions.length} items; ${sourceOnly} flagged for edital-only source review. All editorial gates remain pending until human verification.`);
