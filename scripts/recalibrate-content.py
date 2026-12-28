#!/usr/bin/env python3
"""Recalibra highYield (teto ~40% por produto, pelos tópicos core de maior
incidência), completa topicIntelligence do Raio-X a partir da taxonomia e
atualiza metadados defasados. Idempotente."""
import json, glob, os, re

def dump(obj, path):
    raw = open(path).read()
    if '\n' not in raw.strip():
        json.dump(obj, open(path, 'w'), ensure_ascii=False, separators=(',', ':'))
        return
    m = re.search(r'\n( +)"', raw)
    indent = len(m.group(1)) if m else 2
    json.dump(obj, open(path, 'w'), ensure_ascii=False, indent=indent)
    if raw.endswith('\n'):
        open(path, 'a').write('\n')

for d in sorted(glob.glob('content/*/')):
    if not os.path.exists(d + 'banco-manifesto.json'):
        continue
    man = json.load(open(d + 'banco-manifesto.json'))
    tax = json.load(open(d + 'taxonomia.json'))['questionTopics']
    qraw = json.load(open(d + 'questions.json'))
    qs = qraw if isinstance(qraw, list) else qraw['questions']
    topics = {t['id']: t for t in tax}
    # Raio-X: topicIntelligence a partir da taxonomia quando vazio
    bi = man.setdefault('boardIntelligence', {})
    if not bi.get('topicIntelligence'):
        bi['topicIntelligence'] = {
            t['id']: {k: t.get(k) for k in ('incidencePct', 'yieldTier', 'boardPattern', 'classicTrap')}
            for t in tax
        }
        print(d, 'topicIntelligence preenchido:', len(bi['topicIntelligence']))
    man.setdefault('saleReadiness', {})['audioIncluded'] = True
    # highYield: tópicos core ordenados por incidência até ~40% das questões
    cap = int(len(qs) * 0.40)
    by_topic = {}
    for q in qs:
        by_topic.setdefault(q.get('topicId'), []).append(q)
    ranked = sorted(
        (t for t in tax if t.get('yieldTier') == 'core'),
        key=lambda t: -(t.get('incidencePct') or 0))
    chosen, total = set(), 0
    for t in ranked:
        n = len(by_topic.get(t['id'], []))
        if total + n <= cap or not chosen:
            chosen.add(t['id']); total += n
    for q in qs:
        q['highYield'] = q.get('topicId') in chosen
    print(d, 'highYield', sum(1 for q in qs if q['highYield']), '/', len(qs))
    dump(man, d + 'banco-manifesto.json')
    dump(qraw, d + 'questions.json')

# Piracuruca: pregão suspenso em 28/12/2026
p = 'content/piracuruca-agente-transito-2027/banco-manifesto.json'
man = json.load(open(p))
man['exam']['board'] = ('A definir — Pregão Eletrônico 035/2026 suspenso em 28/12/2026, '
                        'aguardando retomada; bancas anteriores: CONSEP (2013) e Instituto Machado de Assis (2017)')
dump(man, p)
cat = json.load(open('content/catalog.json'))
for prod in cat['products']:
    if prod['id'] == 'piracuruca-agente-transito-2027':
        prod['boardLabel'] = 'Banca em contratação · Pregão suspenso em 28/12/2026'
dump(cat, 'content/catalog.json')
print('metadados ok')
