(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.TurboEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const STORAGE_KEY = 'tq-study-v5';
  const V4_KEY = 'tq-study-v4';
  const LEGACY_KEY = 'tq-state-v3';
  const DAY_MS = 86400000;
  const HOUR_MS = 3600000;
  const DEFAULT_DAILY_GOAL = 10;

  function localDay(now = Date.now()) {
    const date = new Date(now);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }

  function freshProductState() {
    return {
      role: '',
      done: 0,
      correct: 0,
      campaignIndex: 0,
      bonusDone: [],
      missionStars: {},
      completedNodes: [],
      routine: { minutesPerDay: 60, daysPerWeek: 5 },
      records: {},
      days: {},
      totalStudyMs: 0,
      activeSession: null,
      pausedMock: null,
      mockHistory: [],
      errorCauses: { base: 0, trap: 0, attention: 0, time: 0 }
    };
  }

  function freshState() {
    return {
      version: 5,
      activeProductId: '',
      products: {},
      canonical: {},
      achievements: {},
      favorites: {},
      notes: {},
      coins: 60,
      shields: 1,
      powerups: { fifty: 2, freeze: 2, hintFree: 2, heart: 1 },
      avatar: 'default',
      ownedAvatars: ['default'],
      xpBoostUntil: 0,
      bestCombo: 0,
      updatedAt: 0
    };
  }

  function getProductState(state, productId) {
    if (!state.products) state.products = {};
    if (!state.products[productId]) state.products[productId] = freshProductState();
    const p = state.products[productId];
    if (typeof p.campaignIndex !== 'number') p.campaignIndex = 0;
    if (!Array.isArray(p.bonusDone)) p.bonusDone = [];
    if (!p.missionStars || typeof p.missionStars !== 'object') p.missionStars = {};
    if (!Array.isArray(p.completedNodes)) p.completedNodes = [];
    p.routine ||= { minutesPerDay: 60, daysPerWeek: 5 };
    p.records ||= {};
    p.days ||= {};
    p.mockHistory ||= [];
    p.errorCauses ||= { base: 0, trap: 0, attention: 0, time: 0 };
    return p;
  }

  function loadState(storage) {
    try {
      const saved = JSON.parse(storage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object' && saved.products) {
        return {
          ...freshState(),
          ...saved,
          products: saved.products || {},
          canonical: saved.canonical || {},
          achievements: saved.achievements || {}
        };
      }
    } catch { /* Damaged local storage must not block study. */ }

    const state = freshState();
    try {
      const v4 = JSON.parse(storage.getItem(V4_KEY) || 'null');
      if (v4 && typeof v4 === 'object') {
        state.achievements = v4.achievements || {};
        state.updatedAt = Number(v4.updatedAt) || 0;
        const legacyProduct = getProductState(state, 'ibge-2026-archived');
        legacyProduct.done = Number(v4.done) || 0;
        legacyProduct.correct = Number(v4.correct) || 0;
        legacyProduct.role = v4.role || '';
        legacyProduct.records = v4.records || {};
        legacyProduct.days = v4.days || {};
        legacyProduct.totalStudyMs = Number(v4.totalStudyMs) || 0;
        return state;
      }
    } catch { /* Keep fresh state. */ }

    try {
      const v3 = JSON.parse(storage.getItem(LEGACY_KEY) || 'null');
      if (v3 && typeof v3 === 'object') {
        const legacyProduct = getProductState(state, 'legacy');
        legacyProduct.done = Number(v3.done) || 0;
        legacyProduct.correct = Number(v3.correct) || 0;
      }
    } catch { /* Keep fresh state. */ }
    return state;
  }

  function mergeRecord(a, b) {
    if (!a) return b;
    if (!b) return a;
    const latest = (b.lastAt || 0) >= (a.lastAt || 0) ? b : a;
    return {
      ...latest,
      attempts: Math.max(a.attempts || 0, b.attempts || 0),
      correct: Math.max(a.correct || 0, b.correct || 0),
      wrong: Math.max(a.wrong || 0, b.wrong || 0),
      hard: Math.max(a.hard || 0, b.hard || 0),
      timeMs: Math.max(a.timeMs || 0, b.timeMs || 0)
    };
  }

  function mergeStates(localState, remoteState) {
    if (!remoteState || typeof remoteState !== 'object') return localState;
    if (!localState || typeof localState !== 'object') return remoteState;
    const merged = freshState();
    const localNewer = (localState.updatedAt || 0) >= (remoteState.updatedAt || 0);
    merged.activeProductId = localNewer
      ? (localState.activeProductId || remoteState.activeProductId || '')
      : (remoteState.activeProductId || localState.activeProductId || '');
    merged.updatedAt = Math.max(localState.updatedAt || 0, remoteState.updatedAt || 0);
    merged.coins = localNewer ? (localState.coins ?? remoteState.coins ?? 60) : (remoteState.coins ?? localState.coins ?? 60);
    merged.shields = localNewer ? (localState.shields ?? remoteState.shields ?? 1) : (remoteState.shields ?? localState.shields ?? 1);
    merged.powerups = localNewer ? { ...(remoteState.powerups || {}), ...(localState.powerups || {}) } : { ...(localState.powerups || {}), ...(remoteState.powerups || {}) };
    merged.avatar = localNewer ? (localState.avatar || remoteState.avatar || 'default') : (remoteState.avatar || localState.avatar || 'default');
    merged.playerName = localNewer ? (localState.playerName || remoteState.playerName || '') : (remoteState.playerName || localState.playerName || '');
    merged.noHintMissions = Math.max(localState.noHintMissions || 0, remoteState.noHintMissions || 0);
    merged.cleanSurvivalMissions = Math.max(localState.cleanSurvivalMissions || 0, remoteState.cleanSurvivalMissions || 0);
    merged.ownedAvatars = [...new Set([...(localState.ownedAvatars || ['default']), ...(remoteState.ownedAvatars || ['default'])])];
    merged.xpBoostUntil = Math.max(localState.xpBoostUntil || 0, remoteState.xpBoostUntil || 0);
    merged.bestCombo = Math.max(localState.bestCombo || 0, remoteState.bestCombo || 0);
    merged.blitzClaimedWeek = localState.blitzClaimedWeek || remoteState.blitzClaimedWeek || '';
    merged.favorites = { ...(remoteState.favorites || {}), ...(localState.favorites || {}) };
    merged.notes = localNewer ? { ...(remoteState.notes || {}), ...(localState.notes || {}) } : { ...(localState.notes || {}), ...(remoteState.notes || {}) };

    const awardIds = new Set([...Object.keys(localState.achievements || {}), ...Object.keys(remoteState.achievements || {})]);
    for (const id of awardIds) {
      const l = localState.achievements?.[id];
      const r = remoteState.achievements?.[id];
      merged.achievements[id] = l && r ? Math.min(l, r) : (l || r);
    }

    const canonicalIds = new Set([...Object.keys(localState.canonical || {}), ...Object.keys(remoteState.canonical || {})]);
    for (const id of canonicalIds) {
      merged.canonical[id] = mergeRecord(localState.canonical?.[id], remoteState.canonical?.[id]);
    }

    const productIds = new Set([...Object.keys(localState.products || {}), ...Object.keys(remoteState.products || {})]);
    for (const pid of productIds) {
      const lp = localState.products?.[pid];
      const rp = remoteState.products?.[pid];
      if (!lp) { merged.products[pid] = JSON.parse(JSON.stringify(rp)); continue; }
      if (!rp) { merged.products[pid] = JSON.parse(JSON.stringify(lp)); continue; }
      const mp = freshProductState();
      mp.role = (localState.updatedAt || 0) >= (remoteState.updatedAt || 0) ? (lp.role || rp.role) : (rp.role || lp.role);
      mp.routine = (localState.updatedAt || 0) >= (remoteState.updatedAt || 0) ? (lp.routine || rp.routine) : (rp.routine || lp.routine);
      mp.totalStudyMs = Math.max(lp.totalStudyMs || 0, rp.totalStudyMs || 0);

      const qIds = new Set([...Object.keys(lp.records || {}), ...Object.keys(rp.records || {})]);
      for (const qid of qIds) mp.records[qid] = mergeRecord(lp.records?.[qid], rp.records?.[qid]);

      const dayKeys = new Set([...Object.keys(lp.days || {}), ...Object.keys(rp.days || {})]);
      for (const day of dayKeys) {
        const ld = lp.days?.[day] || { done: 0, correct: 0, reviewed: 0 };
        const rd = rp.days?.[day] || { done: 0, correct: 0, reviewed: 0 };
        mp.days[day] = {
          done: Math.max(ld.done || 0, rd.done || 0),
          correct: Math.max(ld.correct || 0, rd.correct || 0),
          reviewed: Math.max(ld.reviewed || 0, rd.reviewed || 0)
        };
      }

      const recDone = Object.values(mp.records).reduce((s, r) => s + (r.attempts || 0), 0);
      const recCorrect = Object.values(mp.records).reduce((s, r) => s + (r.correct || 0), 0);
      mp.done = Math.max(lp.done || 0, rp.done || 0, recDone);
      mp.correct = Math.max(lp.correct || 0, rp.correct || 0, recCorrect);

      for (const cause of ['base', 'trap', 'attention', 'time']) {
        mp.errorCauses[cause] = Math.max(lp.errorCauses?.[cause] || 0, rp.errorCauses?.[cause] || 0);
      }

      const mocksById = new Map();
      for (const m of [...(rp.mockHistory || []), ...(lp.mockHistory || [])]) {
        if (m && m.finishedAt) mocksById.set(m.finishedAt, m);
      }
      mp.mockHistory = [...mocksById.values()].sort((a, b) => a.finishedAt - b.finishedAt).slice(-20);
      mp.campaignIndex = Math.max(lp.campaignIndex || 0, rp.campaignIndex || 0);
      mp.bonusDone = [...new Set([...(lp.bonusDone || []), ...(rp.bonusDone || [])])];
      mp.missionStars = { ...(rp.missionStars || {}), ...(lp.missionStars || {}) };
      for (const k of Object.keys(mp.missionStars)) {
        const ls = lp.missionStars?.[k], rs = rp.missionStars?.[k];
        if (ls && rs) mp.missionStars[k] = { stars: Math.max(ls.stars || 0, rs.stars || 0), perfect: Boolean(ls.perfect || rs.perfect) };
      }
      mp.completedNodes = [...new Set([...(lp.completedNodes || []), ...(rp.completedNodes || [])])];
      mp.pausedMock = localNewer ? (lp.pausedMock || rp.pausedMock || null) : (rp.pausedMock || lp.pausedMock || null);
      mp.activeSession = (localState.updatedAt || 0) >= (remoteState.updatedAt || 0)
        ? (lp.activeSession || rp.activeSession || null)
        : (rp.activeSession || lp.activeSession || null);
      merged.products[pid] = mp;
    }

    return merged;
  }

  function median(values) {
    if (!values.length) return null;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  function eligibleAt(record) {
    if (!record || record.retired) return Infinity;
    const minimumGap = record.lastOutcome === 'hard' ? 18 : record.lastOutcome === 'wrong' ? 8 :
      record.hard || record.wrong ? 8 : 0;
    return Math.max(Number(record.dueAt) || 0, (Number(record.lastAt) || 0) + minimumGap * HOUR_MS);
  }

  function schedule(record, ok, confidence, now, mode = 'pos_edital') {
    const next = { ...record };
    const previousInterval = Math.max(0, Number(next.intervalDays) || 0);
    if (!ok) {
      next.wrong = (next.wrong || 0) + 1;
      next.lastOutcome = 'wrong';
      if (mode === 'pre_edital') {
        next.intervalDays = next.wrong > 1 ? 18 / 24 : 12 / 24;
      } else {
        next.intervalDays = next.wrong > 1 ? 16 / 24 : 8 / 24;
      }
      next.dueAt = now + next.intervalDays * DAY_MS;
      return next;
    }

    if (confidence === 'hard') {
      next.hard = (next.hard || 0) + 1;
      next.lastOutcome = 'hard';
      if (mode === 'pre_edital') {
        next.intervalDays = previousInterval < 2 ? 2 : Math.max(2, Math.round(previousInterval / 2));
      } else {
        next.intervalDays = previousInterval < 1 ? 18 / 24 : Math.max(2, Math.round(previousInterval / 2));
      }
      next.dueAt = now + next.intervalDays * DAY_MS;
      return next;
    }

    next.easyCount = (next.easyCount || 0) + 1;
    next.lastOutcome = 'easy';
    if (mode === 'pre_edital') {
      const ladder = [3, 7, 15, 30, 60];
      const nextDays = ladder.find(d => d > previousInterval) || 60;
      if (previousInterval >= 30 && next.easyCount >= 4) {
        next.retired = true;
        next.intervalDays = 60;
        next.dueAt = null;
      } else {
        next.intervalDays = (next.wrong || next.hard) && previousInterval < 3 ? 3 : nextDays;
        next.dueAt = now + next.intervalDays * DAY_MS;
      }
      return next;
    }

    if (next.easyCount >= 2) {
      next.retired = true;
      next.dueAt = null;
    } else {
      next.intervalDays = (next.wrong || next.hard) ? 3 : 14;
      next.dueAt = now + next.intervalDays * DAY_MS;
    }
    return next;
  }

  function updateCanonicalRecord(state, q, ok, confidence, now) {
    const cid = q.canonicalTopicId || q.topicId || `${q.subject}::${q.topic}`;
    state.canonical ||= {};
    const prev = state.canonical[cid] || { attempts: 0, correct: 0, wrong: 0, hard: 0, easyCount: 0, lastAt: 0, intervalDays: 0 };
    const next = {
      ...prev,
      subject: q.subject,
      topic: q.topic,
      attempts: (prev.attempts || 0) + 1,
      correct: (prev.correct || 0) + (ok ? 1 : 0),
      wrong: (prev.wrong || 0) + (ok ? 0 : 1),
      lastAt: now,
      lastOutcome: ok ? (confidence || 'easy') : 'wrong'
    };
    const gapDays = prev.lastAt ? (now - prev.lastAt) / DAY_MS : 0;
    if (ok && confidence !== 'hard') {
      next.easyCount = (prev.easyCount || 0) + 1;
      if (gapDays >= 14 && (prev.attempts || 0) >= 2 && (next.correct / next.attempts) >= 0.75) {
        next.blindado = true;
      }
    } else if (!ok) {
      next.blindado = false;
    }
    state.canonical[cid] = next;
    return next;
  }

  function subjectAccuracy(productState, subject, bank) {
    const ids = new Set(bank.filter(q => q.subject === subject).map(q => q.id));
    let attempts = 0, correct = 0;
    for (const [id, record] of Object.entries(productState.records || {})) {
      if (ids.has(id)) { attempts += record.attempts || 0; correct += record.correct || 0; }
    }
    return attempts ? correct / attempts : null;
  }

  function examWeights(manifest, role, subjects) {
    const row = manifest?.roles?.find(item => item.id === role) || manifest?.roles?.[0];
    const source = row?.subjects || [];
    const raw = Object.fromEntries(subjects.map(subject => {
      const match = source.find(item => item.name === subject);
      const val = match ? (Number(match.points) || Number(match.questions) || 1) : 1;
      return [subject, val];
    }));
    const total = Object.values(raw).reduce((sum, value) => sum + value, 0) || 1;
    return Object.fromEntries(subjects.map(subject => [subject, raw[subject] / total]));
  }

  function priorityForQuestion(q, productState, fullState, bank, now, manifest = null, role = '') {
    const record = productState.records?.[q.id];
    if (record && eligibleAt(record) > now) return -Infinity;
    const subjectRate = subjectAccuracy(productState, q.subject, bank);
    const subjectNeed = subjectRate === null ? 0 : Math.max(0, 0.85 - subjectRate);
    const topicRecords = bank.filter(item => (item.topicId || item.topic) === (q.topicId || q.topic) && item.subject === q.subject)
      .map(item => productState.records?.[item.id]).filter(Boolean);
    const topicAttempts = topicRecords.reduce((sum, item) => sum + (item.attempts || 0), 0);
    const topicCorrect = topicRecords.reduce((sum, item) => sum + (item.correct || 0), 0);
    let topicNeed = topicAttempts ? Math.max(0, 0.85 - topicCorrect / topicAttempts) : 0;

    if (!topicAttempts && q.canonicalTopicId && fullState?.canonical?.[q.canonicalTopicId]) {
      const c = fullState.canonical[q.canonicalTopicId];
      if (c.attempts) topicNeed = Math.max(0, 0.85 - (c.correct / c.attempts));
    }

    let strategicBonus = q.highYield ? 3 : 0;
    if (q.isTrap || q.shortcut?.type === 'ATENÇÃO') strategicBonus += 1.5;
    if (manifest) {
      const topicMeta = manifest.boardIntelligence?.topicIntelligence?.[q.topicId];
      if (topicMeta?.incidencePct) {
        strategicBonus += Math.max(0, (topicMeta.incidencePct - 70) * 0.25);
      }
      const activeRole = role || manifest.roles?.[0]?.id;
      const roleSub = manifest.roles?.find(r => r.id === activeRole)?.subjects?.find(s => s.name === q.subject);
      const ptsPerQ = Number(roleSub?.pointsPerQuestion || 0);
      if (ptsPerQ >= 2.0) strategicBonus += 4;
      else if (ptsPerQ >= 1.5) strategicBonus += 2;
    }

    if (!record) {
      const alreadyMasteredElsewhere = q.canonicalTopicId && fullState?.canonical?.[q.canonicalTopicId]?.blindado ? 6 : 0;
      return 40 + 16 * subjectNeed + 18 * topicNeed + strategicBonus - alreadyMasteredElsewhere;
    }
    const overdueDays = Math.max(0, (now - (record.dueAt || 0)) / DAY_MS);
    const difficulty = (record.wrong || 0) * 4 + (record.hard || 0) * 2;
    return 55 + Math.min(15, overdueDays * 2) + difficulty + 16 * subjectNeed + 18 * topicNeed + strategicBonus;
  }

  function buildQueue(pool, productState, manifest, role, count, now = Date.now(), fullState = null) {
    const activeRole = role || manifest?.roles?.[0]?.id || '';
    const allowed = manifest?.roles?.find(item => item.id === activeRole)?.subjects.map(item => item.name);
    const scope = allowed ? pool.filter(q => allowed.includes(q.subject)) : pool;
    const available = scope.filter(q => !productState.records?.[q.id] || eligibleAt(productState.records[q.id]) <= now);
    if (!available.length) return [];

    const subjects = [...new Set(available.map(q => q.subject))];
    const base = examWeights(manifest, activeRole, subjects);
    const weights = Object.fromEntries(subjects.map(subject => {
      const accuracy = subjectAccuracy(productState, subject, scope);
      const weakness = accuracy === null ? 0 : Math.max(0, 0.85 - accuracy);
      return [subject, base[subject] * (1 + 1.5 * weakness)];
    }));
    const totalWeight = Object.values(weights).reduce((sum, value) => sum + value, 0) || 1;
    const chosen = [], picked = new Set(), subjectCounts = Object.fromEntries(subjects.map(s => [s, 0]));
    const scores = new Map(available.map(q => [q.id, priorityForQuestion(q, productState, fullState, scope, now, manifest, activeRole) + Math.random() * 0.1]));
    const limit = Math.min(count, available.length);
    while (chosen.length < limit) {
      const target = subjects.filter(subject => available.some(q => q.subject === subject && !picked.has(q.id)))
        .sort((a, b) => ((chosen.length + 1) * weights[b] / totalWeight - subjectCounts[b]) -
                         ((chosen.length + 1) * weights[a] / totalWeight - subjectCounts[a]))[0];
      if (!target) break;
      const next = available.filter(q => q.subject === target && !picked.has(q.id))
        .sort((a, b) => scores.get(b.id) - scores.get(a.id))[0];
      chosen.push(next); picked.add(next.id); subjectCounts[target]++;
    }
    return chosen;
  }

  function topicMastery(recordsMap, itemsForTopic, canonicalMap = null) {
    let attempts = 0, correct = 0, anyBlindado = false;
    for (const item of itemsForTopic) {
      const rec = recordsMap?.[item.id];
      if (rec) {
        attempts += rec.attempts || 0;
        correct += rec.correct || 0;
        if (rec.retired || ((rec.intervalDays || 0) >= 14 && rec.lastOutcome === 'easy')) anyBlindado = true;
      }
      if (item.canonicalTopicId && canonicalMap?.[item.canonicalTopicId]?.blindado) anyBlindado = true;
    }
    if (!attempts && itemsForTopic[0]?.canonicalTopicId && canonicalMap?.[itemsForTopic[0].canonicalTopicId]) {
      const c = canonicalMap[itemsForTopic[0].canonicalTopicId];
      attempts = c.attempts || 0;
      correct = c.correct || 0;
      if (c.blindado) anyBlindado = true;
    }
    const accuracy = attempts ? correct / attempts : null;
    if (!attempts) return { attempts: 0, correct: 0, accuracy: null, status: 'not_started' };
    if (attempts >= 3 && accuracy >= 0.75) {
      return { attempts, correct, accuracy, status: anyBlindado ? 'blindado' : 'consolidated' };
    }
    return { attempts, correct, accuracy, status: 'building' };
  }

  function layerSummary(pool, productState, fullState, manifest) {
    const layers = [...(manifest?.layers || [])].sort((a, b) => a.order - b.order);
    return layers.map(layer => {
      const items = pool.filter(q => (q.layer || '') === layer.id || layer.subjects.includes(q.subject));
      const topics = new Map();
      for (const q of items) {
        const key = q.topicId || `${q.subject}::${q.topic}`;
        if (!topics.has(key)) topics.set(key, []);
        topics.get(key).push(q);
      }
      let consolidated = 0, building = 0, blindado = 0;
      for (const group of topics.values()) {
        const m = topicMastery(productState.records, group, fullState?.canonical);
        if (m.status === 'blindado') { blindado++; consolidated++; }
        else if (m.status === 'consolidated') consolidated++;
        else if (m.status === 'building') building++;
      }
      const totalTopics = topics.size || 1;
      return {
        ...layer,
        totalTopics: topics.size,
        consolidated,
        blindado,
        building,
        progressRate: consolidated / totalTopics
      };
    });
  }

  function dailyTargetFromRoutine(routine) {
    const mins = Number(routine?.minutesPerDay) || 60;
    if (mins <= 30) return 10;
    if (mins <= 60) return 20;
    if (mins <= 90) return 30;
    return 40;
  }

  function buildPreEditalQueue(pool, productState, fullState, manifest, role, count, now = Date.now()) {
    const activeRole = role || manifest?.roles?.[0]?.id || '';
    const allowed = manifest?.roles?.find(item => item.id === activeRole)?.subjects.map(item => item.name);
    const scope = allowed ? pool.filter(q => allowed.includes(q.subject)) : pool;
    const available = scope.filter(q => !productState.records?.[q.id] || eligibleAt(productState.records[q.id]) <= now);
    if (!available.length) return [];

    const dueReviews = available.filter(q => productState.records?.[q.id] && eligibleAt(productState.records[q.id]) <= now)
      .sort((a, b) => priorityForQuestion(b, productState, fullState, scope, now) - priorityForQuestion(a, productState, fullState, scope, now));
    const reviewCap = Math.min(dueReviews.length, Math.max(1, Math.floor(count * 0.3)));
    const chosen = dueReviews.slice(0, reviewCap);
    const picked = new Set(chosen.map(q => q.id));

    const summary = layerSummary(scope, productState, fullState, manifest);
    const activeLayer = summary.find(l => l.progressRate < (l.unlockThreshold ?? 0.65)) || summary[summary.length - 1];
    const layerOrderMap = Object.fromEntries(summary.map(l => [l.id, l.order]));

    const unseenPool = available.filter(q => !picked.has(q.id) && !productState.records?.[q.id]);
    const extraDuePool = available.filter(q => !picked.has(q.id) && productState.records?.[q.id]);
    const neededAdvance = Math.max(0, Math.min(count, available.length) - chosen.length);
    const remainingPool = unseenPool.length >= neededAdvance ? unseenPool : [...unseenPool, ...extraDuePool];
    const rankedAdvance = remainingPool.map(q => {
      const qLayerId = q.layer || summary.find(l => l.subjects.includes(q.subject))?.id || 'base';
      const qOrder = layerOrderMap[qLayerId] || 1;
      const activeOrder = activeLayer?.order || 1;
      const layerBoost = qOrder === activeOrder ? 35 : qOrder < activeOrder ? 15 : qOrder === activeOrder + 1 ? 5 : -10;
      const basePriority = priorityForQuestion(q, productState, fullState, scope, now, manifest, activeRole);
      return { q, score: basePriority + layerBoost + Math.random() * 0.1 };
    }).sort((a, b) => b.score - a.score);

    const needed = Math.min(count, available.length) - chosen.length;
    const subjects = [...new Set(rankedAdvance.map(item => item.q.subject))];
    const subjectCounts = Object.fromEntries(subjects.map(s => [s, 0]));
    while (chosen.length < Math.min(count, available.length) && rankedAdvance.length) {
      // Favor top layer-ranked items while keeping mild subject diversity
      let bestIdx = 0;
      let bestAdjusted = -Infinity;
      const limitScan = Math.min(rankedAdvance.length, 24);
      for (let i = 0; i < limitScan; i++) {
        const item = rankedAdvance[i];
        const diversityPenalty = subjectCounts[item.q.subject] * 4;
        const val = item.score - diversityPenalty;
        if (val > bestAdjusted) { bestAdjusted = val; bestIdx = i; }
      }
      const [pickedItem] = rankedAdvance.splice(bestIdx, 1);
      chosen.push(pickedItem.q);
      subjectCounts[pickedItem.q.subject] = (subjectCounts[pickedItem.q.subject] || 0) + 1;
    }
    return chosen.slice(0, Math.min(count, available.length));
  }

  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildOfficialMock(pool, manifest, role) {
    const activeRole = role || manifest?.roles?.[0]?.id || '';
    const roleDef = manifest?.roles?.find(item => item.id === activeRole) || manifest?.roles?.[0];
    if (!roleDef) return [];
    const chosen = [];
    const picked = new Set();
    for (const subjectDef of roleDef.subjects) {
      const candidates = shuffleArray(pool.filter(q => q.subject === subjectDef.name && (!q.roles?.length || q.roles.includes(activeRole)) && !picked.has(q.id)));
      const take = candidates.slice(0, subjectDef.questions);
      for (const q of take) {
        chosen.push(q);
        picked.add(q.id);
      }
    }
    return chosen;
  }

  function scoreOfficialMock(mockQuestions, answersMap, timeByQuestionMs, manifest, role) {
    const activeRole = role || manifest?.roles?.[0]?.id || '';
    const roleDef = manifest?.roles?.find(item => item.id === activeRole) || manifest?.roles?.[0];
    const subjectMap = new Map();

    for (const subjectDef of (roleDef?.subjects || [])) {
      const ppq = Number(subjectDef.pointsPerQuestion) || (Number(subjectDef.points) / Math.max(1, subjectDef.questions)) || 1;
      subjectMap.set(subjectDef.name, {
        name: subjectDef.name,
        expectedQuestions: subjectDef.questions,
        questions: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        pointsPerQuestion: ppq,
        points: 0,
        maxPoints: Number(subjectDef.points) || (subjectDef.questions * ppq),
        timeMs: 0
      });
    }

    let totalCorrect = 0, totalWrong = 0, totalBlank = 0, totalPoints = 0, maxPoints = 0;
    for (const q of mockQuestions) {
      const row = subjectMap.get(q.subject) || {
        name: q.subject, expectedQuestions: 0, questions: 0, correct: 0, wrong: 0, blank: 0,
        pointsPerQuestion: Number(manifest?.exam?.pointsPerQuestion) || 1, points: 0, maxPoints: 0, timeMs: 0
      };
      row.questions++;
      const selected = answersMap[q.id];
      const elapsed = Number(timeByQuestionMs?.[q.id]) || 0;
      row.timeMs += elapsed;
      if (selected === undefined || selected === null) {
        row.blank++;
        totalBlank++;
      } else if (selected === q.answer) {
        row.correct++;
        totalCorrect++;
        row.points += row.pointsPerQuestion;
        totalPoints += row.pointsPerQuestion;
      } else {
        row.wrong++;
        totalWrong++;
      }
      subjectMap.set(q.subject, row);
    }

    const subjects = [...subjectMap.values()].map(row => {
      const computedMax = row.questions * row.pointsPerQuestion;
      maxPoints += computedMax;
      const lostPoints = Math.max(0, computedMax - row.points);
      return {
        ...row,
        maxPoints: computedMax,
        lostPoints,
        accuracy: row.questions ? row.correct / row.questions : 0,
        passedMin: (manifest?.exam?.minimumPerSubjectPoint || 0) <= 0 || row.points >= manifest.exam.minimumPerSubjectPoint
      };
    });

    const minTotal = Number(manifest?.exam?.minimumTotalPoints) || 0;
    const passedTotal = totalPoints >= minTotal;
    const passedPerSubject = subjects.every(s => s.passedMin);
    const bestGainSubjects = [...subjects].filter(s => s.lostPoints > 0).sort((a, b) => b.lostPoints - a.lostPoints);

    return {
      totalQuestions: mockQuestions.length,
      answeredCount: totalCorrect + totalWrong,
      correctCount: totalCorrect,
      wrongCount: totalWrong,
      blankCount: totalBlank,
      totalPoints: Number(totalPoints.toFixed(2)),
      maxPoints: Number(maxPoints.toFixed(2)),
      minimumTotalPoints: minTotal,
      passedTotal,
      passedPerSubject,
      passed: passedTotal && passedPerSubject,
      subjects,
      bestGainSubjects
    };
  }

  function computePostEditalBridge(state, targetManifest, targetTaxonomy, targetBank, role) {
    const activeRole = role || targetManifest?.roles?.[0]?.id || '';
    const roleDef = targetManifest?.roles?.find(item => item.id === activeRole) || targetManifest?.roles?.[0];
    const allowedSubjects = roleDef ? new Set(roleDef.subjects.map(s => s.name)) : null;
    const subjectWeightMap = new Map((roleDef?.subjects || []).map(s => [s.name, Number(s.points) || s.questions || 1]));

    const topicsByCanonical = new Map();
    const taxonomyTopics = targetTaxonomy?.questionTopics || [];
    for (const t of taxonomyTopics) {
      if (allowedSubjects && !allowedSubjects.has(t.subject)) continue;
      const cid = t.canonicalTopicId || t.id;
      if (!topicsByCanonical.has(cid)) {
        topicsByCanonical.set(cid, {
          canonicalTopicId: cid,
          topicId: t.id,
          subject: t.subject,
          label: t.label,
          weight: subjectWeightMap.get(t.subject) || 1
        });
      }
    }
    for (const q of (targetBank || [])) {
      if (allowedSubjects && !allowedSubjects.has(q.subject)) continue;
      const cid = q.canonicalTopicId || q.topicId;
      if (cid && !topicsByCanonical.has(cid)) {
        topicsByCanonical.set(cid, {
          canonicalTopicId: cid,
          topicId: q.topicId,
          subject: q.subject,
          label: q.topic,
          weight: subjectWeightMap.get(q.subject) || 1
        });
      }
    }

    const dominated = [], inProgress = [], newLocal = [];
    let weightedSum = 0, totalWeight = 0;

    for (const entry of topicsByCanonical.values()) {
      const c = state?.canonical?.[entry.canonicalTopicId];
      totalWeight += entry.weight;
      if (c && c.attempts >= 3 && (c.correct / c.attempts) >= 0.75) {
        dominated.push({ ...entry, accuracy: c.correct / c.attempts, attempts: c.attempts, blindado: !!c.blindado });
        weightedSum += entry.weight * (c.blindado ? 1 : 0.9);
      } else if (c && c.attempts > 0) {
        inProgress.push({ ...entry, accuracy: c.correct / c.attempts, attempts: c.attempts });
        weightedSum += entry.weight * Math.min(0.6, (c.correct / c.attempts) * 0.7);
      } else {
        newLocal.push(entry);
      }
    }

    const subjectGaps = (roleDef?.subjects || []).map(s => {
      const subjectTopics = [...topicsByCanonical.values()].filter(t => t.subject === s.name);
      const dominatedHere = dominated.filter(d => d.subject === s.name).length;
      const ratio = subjectTopics.length ? dominatedHere / subjectTopics.length : 0;
      return {
        subject: s.name,
        points: Number(s.points) || s.questions,
        questions: s.questions,
        topicsTotal: subjectTopics.length,
        topicsDominated: dominatedHere,
        gapScore: (Number(s.points) || s.questions) * (1 - ratio)
      };
    }).sort((a, b) => b.gapScore - a.gapScore);

    return {
      totalTopics: topicsByCanonical.size,
      dominated,
      inProgress,
      newLocal,
      readinessPct: totalWeight ? Math.round((weightedSum / totalWeight) * 100) : 0,
      subjectGaps
    };
  }

  function reviewQueue(pool, productState, role, kind = 'all', count = 20) {
    return pool.filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (() => {
      const record = productState.records?.[q.id];
      if (!record || record.retired) return false;
      const outcome = record.lastOutcome || (record.wrong ? 'wrong' : record.hard ? 'hard' : '');
      return (kind === 'all' || outcome === kind) && (outcome === 'wrong' || outcome === 'hard');
    })()).sort((a, b) => {
      const left = productState.records[a.id], right = productState.records[b.id];
      return (left.lastOutcome === 'wrong' ? -1 : 0) - (right.lastOutcome === 'wrong' ? -1 : 0) ||
        (left.lastAt || 0) - (right.lastAt || 0);
    }).slice(0, count);
  }

  const ACHIEVEMENTS = [
    { id: 'first', icon: '⚡', cat: 'Volume', title: 'Primeiro Passo', desc: 'Responda sua 1ª questão', target: 1, value: ctx => ctx.totalDone },
    { id: 'ten', icon: '🔥', cat: 'Volume', title: 'Aquecimento', desc: '10 questões resolvidas', target: 10, value: ctx => ctx.totalDone },
    { id: 'q25', icon: '🚀', cat: 'Volume', title: 'Ritmo Forte', desc: '25 questões resolvidas', target: 25, value: ctx => ctx.totalDone },
    { id: 'fifty', icon: '✹', cat: 'Volume', title: 'Meia Centena', desc: '50 questões resolvidas', target: 50, value: ctx => ctx.totalDone },
    { id: 'hundred', icon: '★', cat: 'Volume', title: 'Centurião', desc: '100 questões resolvidas', target: 100, value: ctx => ctx.totalDone },
    { id: 'q250', icon: '💎', cat: 'Volume', title: 'Incansável', desc: '250 questões resolvidas', target: 250, value: ctx => ctx.totalDone },
    { id: 'q500', icon: '👑', cat: 'Volume', title: 'Elite 500', desc: '500 questões resolvidas', target: 500, value: ctx => ctx.totalDone },
    { id: 'q1000', icon: '🐉', cat: 'Volume', title: 'Lenda 1.000', desc: '1.000 questões resolvidas', target: 1000, value: ctx => ctx.totalDone },

    { id: 'combo5', icon: '🎯', cat: 'Combo & Precisão', title: 'Na Mosca', desc: 'Combo de 5 acertos seguidos', target: 5, value: ctx => ctx.bestCombo },
    { id: 'combo10', icon: '🏹', cat: 'Combo & Precisão', title: 'Sniper', desc: 'Combo de 10 acertos seguidos', target: 10, value: ctx => ctx.bestCombo },
    { id: 'combo20', icon: '☄️', cat: 'Combo & Precisão', title: 'Imbatível', desc: 'Combo de 20 acertos seguidos', target: 20, value: ctx => ctx.bestCombo },
    { id: 'sniper80', icon: '🧠', cat: 'Combo & Precisão', title: 'Cirúrgico', desc: '80%+ de acerto (mín. 30q)', target: 80, value: ctx => ctx.totalDone >= 30 ? ctx.accuracyPct : 0 },

    { id: 'firstReview', icon: '↻', cat: 'Revisão & Erro', title: 'Primeira Revisão', desc: 'Revise 1 questão agendada', target: 1, value: ctx => ctx.totalReviewed },
    { id: 'tenReviews', icon: '◎', cat: 'Revisão & Erro', title: 'MemóriaBlindada', desc: '10 revisões concluídas', target: 10, value: ctx => ctx.totalReviewed },
    { id: 'recovered', icon: '↗', cat: 'Revisão & Erro', title: 'Volta por Cima', desc: 'Domine uma questão que errou', target: 1, value: ctx => ctx.recoveredCount },
    { id: 'recovered10', icon: '🛡️', cat: 'Revisão & Erro', title: 'Zero Lacunas', desc: 'Recupere 10 erros antigos', target: 10, value: ctx => ctx.recoveredCount },

    { id: 'threeDays', icon: '☀️', cat: 'Constância', title: '3 Dias de Foco', desc: 'Estude em 3 dias diferentes', target: 3, value: ctx => ctx.studyDays },
    { id: 'streak7', icon: '🔥', cat: 'Constância', title: 'Semana Invicta', desc: '7 dias de estudo', target: 7, value: ctx => ctx.studyDays },
    { id: 'streak14', icon: '⚔️', cat: 'Constância', title: 'Hábito de Aço', desc: '14 dias de estudo', target: 14, value: ctx => ctx.studyDays },
    { id: 'time60', icon: '⏱️', cat: 'Constância', title: 'Maratona 1h+', desc: '60+ min de estudo líquido', target: 60, value: ctx => ctx.totalMinutes },

    { id: 'firstMock', icon: '📝', cat: 'Mestre', title: 'Batismo de Fogo', desc: 'Conclua 1 simulado oficial', target: 1, value: ctx => ctx.mockCount },
    { id: 'mockPass', icon: '🏆', cat: 'Mestre', title: 'Acima do Corte', desc: 'Passe no corte do simulado', target: 1, value: ctx => ctx.passedMocks },
    { id: 'consolidated3', icon: '◆', cat: 'Mestre', title: 'Base Consolidada', desc: '3 tópicos consolidados (75%+)', target: 3, value: ctx => ctx.consolidatedCanonical },
    { id: 'multiTrack', icon: '🗺️', cat: 'Trilha', title: 'Estrategista', desc: 'Pratique em 2 trilhas/concursos', target: 2, value: ctx => ctx.productsStudied },

    { id: 'mission1', icon: '🚀', cat: 'Trilha', title: 'Primeira Missão', desc: 'Conclua 1 missão na trilha', target: 1, value: ctx => ctx.missionsCompleted },
    { id: 'mission10', icon: '🧭', cat: 'Trilha', title: 'Explorador', desc: 'Conclua 10 missões na trilha', target: 10, value: ctx => ctx.missionsCompleted },
    { id: 'mission30', icon: '⚡', cat: 'Trilha', title: 'Veterano', desc: 'Conclua 30 missões na trilha', target: 30, value: ctx => ctx.missionsCompleted },
    { id: 'mission60', icon: '🏔️', cat: 'Trilha', title: 'Escalador', desc: 'Conclua 60 missões na trilha', target: 60, value: ctx => ctx.missionsCompleted },
    { id: 'boss1', icon: '👑', cat: 'Trilha', title: 'Caça-Chefão', desc: 'Derrote 1 Chefão da trilha', target: 1, value: ctx => ctx.bossesDefeated },
    { id: 'boss5', icon: '🐉', cat: 'Trilha', title: 'Mestre de Fases', desc: 'Derrote 5 Chefões da trilha', target: 5, value: ctx => ctx.bossesDefeated },

    { id: 'perf1', icon: '🌟', cat: 'Estrelas', title: 'Perfeição!', desc: 'Faça 100% em 1 missão', target: 1, value: ctx => ctx.perfectMissions },
    { id: 'perf10', icon: '💫', cat: 'Estrelas', title: 'Impecável', desc: 'Faça 100% em 10 missões', target: 10, value: ctx => ctx.perfectMissions },
    { id: 'stars25', icon: '⭐', cat: 'Estrelas', title: '25 Estrelas', desc: 'Acumule 25 estrelas na trilha', target: 25, value: ctx => ctx.totalStars },
    { id: 'stars100', icon: '🌠', cat: 'Estrelas', title: '100 Estrelas', desc: 'Acumule 100 estrelas na trilha', target: 100, value: ctx => ctx.totalStars },

    { id: 'survivor', icon: '❤️', cat: 'Mestre', title: 'Intacto', desc: 'Vença missão sem perder vidas', target: 1, value: ctx => ctx.cleanSurvivalMissions },
    { id: 'noHint10', icon: '🎓', cat: 'Mestre', title: 'Raiz Pura', desc: '10 missões sem usar dicas', target: 10, value: ctx => ctx.noHintMissions },
    { id: 'streak30', icon: '🌋', cat: 'Ofensiva', title: 'Mês de Fogo', desc: '30 dias diferentes de estudo', target: 30, value: ctx => ctx.studyDays },
    { id: 'time300', icon: '⏳', cat: 'Ofensiva', title: '5 Horas', desc: '300 min de estudo líquido', target: 300, value: ctx => ctx.totalMinutes },
    { id: 'coins500', icon: '🪙', cat: 'Coleção', title: 'Cofre Cheio', desc: 'Tenha 500+ moedas no saldo', target: 500, value: ctx => ctx.coins },
    { id: 'avatar2', icon: '🦉', cat: 'Coleção', title: 'Colecionador', desc: 'Desbloqueie 2+ avatares na loja', target: 2, value: ctx => ctx.avatarsOwned }
  ];

  function achievementContext(state, now = Date.now()) {
    let totalDone = 0, totalCorrect = 0, totalReviewed = 0, recoveredCount = 0, mockCount = 0, passedMocks = 0, totalStudyMs = 0, productsStudied = 0;
    let missionsCompleted = 0, bossesDefeated = 0, perfectMissions = 0, totalStars = 0;
    const daysSet = new Set();
    for (const p of Object.values(state.products || {})) {
      if ((p.done || 0) > 0) productsStudied++;
      totalDone += p.done || 0;
      totalCorrect += p.correct || 0;
      totalStudyMs += p.totalStudyMs || 0;
      missionsCompleted += Number(p.campaignIndex || 0);
      for (const [mIdx, st] of Object.entries(p.missionStars || {})) {
        totalStars += Number(st?.stars || 0);
        if (st?.perfect) perfectMissions++;
        if ((Number(mIdx) + 1) % 5 === 0 && (st?.stars || 0) > 0) bossesDefeated++;
      }
      for (const mh of (p.mockHistory || [])) {
        mockCount++;
        if (mh.passed) passedMocks++;
      }
      for (const [dayKey, day] of Object.entries(p.days || {})) {
        if ((day.done || 0) > 0) daysSet.add(dayKey);
        totalReviewed += day.reviewed || 0;
      }
      for (const r of Object.values(p.records || {})) {
        if (r.wrong && r.lastOutcome === 'easy') recoveredCount++;
      }
    }
    let streak = 0;
    let shieldsLeft = Number(state.shields || 0);
    for (let offset = 0; offset < 365; offset++) {
      const k = localDay(now - offset * DAY_MS);
      if (daysSet.has(k)) streak++;
      else if (offset === 0) continue;
      else if (offset === 1 && shieldsLeft > 0 && daysSet.has(localDay(now - 2 * DAY_MS))) {
        streak++;
        shieldsLeft--;
        if (state.shieldUsedDay !== k) {
          state.shieldUsedDay = k;
          state.shields = Math.max(0, Number(state.shields || 0) - 1);
        }
      } else break;
    }
    const consolidatedCanonical = Object.values(state.canonical || {})
      .filter(c => (c.attempts || 0) >= 3 && (c.correct / c.attempts) >= 0.75).length;
    return {
      totalDone,
      totalCorrect,
      accuracyPct: totalDone ? Math.round((totalCorrect / totalDone) * 100) : 0,
      bestCombo: Number(state.bestCombo || 0),
      totalReviewed,
      recoveredCount,
      studyDays: daysSet.size,
      streak,
      totalMinutes: Math.floor(totalStudyMs / 60000),
      mockCount,
      passedMocks,
      consolidatedCanonical,
      productsStudied,
      missionsCompleted,
      bossesDefeated,
      perfectMissions,
      totalStars,
      cleanSurvivalMissions: Number(state.cleanSurvivalMissions || 0),
      noHintMissions: Number(state.noHintMissions || 0),
      coins: Number(state.coins || 0),
      avatarsOwned: (state.ownedAvatars || ['default']).length
    };
  }

  function unlockAchievements(state, now = Date.now()) {
    state.achievements ||= {};
    const ctx = achievementContext(state);
    const unlocked = [];
    for (const award of ACHIEVEMENTS) {
      if (!state.achievements[award.id] && award.value(ctx) >= award.target) {
        state.achievements[award.id] = now;
        unlocked.push(award);
      }
    }
    return unlocked;
  }

  function formatClock(ms) {
    const seconds = Math.max(0, Math.floor(ms / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function formatDuration(ms) {
    const minutes = Math.floor(Math.max(0, ms) / 60000);
    return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}min` :
      minutes ? `${minutes} min` : `${Math.floor(Math.max(0, ms) / 1000)} s`;
  }

  function subjectReport(productState, bank) {
    const byId = new Map(bank.map(q => [q.id, q]));
    const result = new Map();
    for (const [id, record] of Object.entries(productState.records || {})) {
      const subject = record.subject || byId.get(id)?.subject || 'Outras questões';
      const row = result.get(subject) || { subject, done: 0, correct: 0, wrong: 0, timeMs: 0 };
      row.done += record.attempts || 0;
      row.correct += record.correct || 0;
      row.wrong += Math.max(0, (record.attempts || 0) - (record.correct || 0));
      row.timeMs += record.timeMs || 0;
      result.set(subject, row);
    }
    return [...result.values()].sort((a, b) => b.done - a.done || a.subject.localeCompare(b.subject));
  }

  function topicReport(productState, bank, role = '', canonicalMap = null, now = Date.now()) {
    const groups = new Map();
    for (const q of bank) {
      if (role && q.roles?.length && !q.roles.includes(role)) continue;
      const key = q.topicId || `${q.subject}::${q.topic}`;
      if (!groups.has(key)) {
        groups.set(key, {
          id: key,
          canonicalTopicId: q.canonicalTopicId || key,
          subject: q.subject,
          topic: q.topic,
          layer: q.layer || '',
          items: [],
          due: 0
        });
      }
      const g = groups.get(key);
      g.items.push(q);
      const record = productState.records?.[q.id];
      if (record && !record.retired && eligibleAt(record) <= now && (record.wrong || record.hard)) g.due++;
    }
    return [...groups.values()].map(g => {
      const mastery = topicMastery(productState.records, g.items, canonicalMap);
      return {
        id: g.id,
        canonicalTopicId: g.canonicalTopicId,
        subject: g.subject,
        topic: g.topic,
        layer: g.layer,
        eligible: g.items.length,
        attempts: mastery.attempts,
        correct: mastery.correct,
        wrong: Math.max(0, mastery.attempts - mastery.correct),
        due: g.due,
        accuracy: mastery.accuracy,
        masteryStatus: mastery.status
      };
    }).sort((a, b) => b.due - a.due || (a.accuracy ?? -1) - (b.accuracy ?? -1) || a.attempts - b.attempts || a.topic.localeCompare(b.topic));
  }

  const FALLBACK_SHORTCUTS = [
    [/Trânsito|CTB/i, 'MÉTODO RÁPIDO', 'No CTB, separe primeiro a competência (órgão municipal x estadual x PRF), a gravidade da infração e se a conduta é crime de trânsito (arts. 302–312) ou apenas infração administrativa.'],
    [/Constitucional/i, 'ATENÇÃO', 'Em Direito Constitucional, localize o sujeito da regra (União, Estado, Município ou Guarda Municipal no art. 144, § 8º) e desconfie de alternativas com palavras absolutas ("sempre", "em qualquer hipótese") sem ressalva constitucional.'],
    [/Penal/i, 'MÉTODO RÁPIDO', 'Em Direito Penal, teste nesta ordem: tipicidade (conduta + dolo/culpa) → ilicitude (há legítima defesa ou estrito cumprimento do dever?) → culpabilidade. Nos crimes contra a Administração, confira quem é o sujeito ativo (funcionário público x particular).'],
    [/Administrativo/i, 'EXATO', 'Em Direito Administrativo, diferencie Poder de Polícia (limita liberdade/propriedade em favor da coletividade) de Poder Disciplinar (aplica sanção a servidores ou particulares vinculados). Em atos, anulação corrige ilegalidade; revogação trata de mérito.'],
    [/Direitos Humanos/i, 'ATENÇÃO', 'Nos Direitos Humanos, lembre do núcleo duro: dignidade, vedação absoluta à tortura e uso progressivo/proporcional da força (necessidade, proporcionalidade e legalidade).'],
    [/Legislação Municipal|Parnaíba/i, 'MÉTODO RÁPIDO', 'Em Legislação Municipal, confirme se a regra vem do Estatuto Geral das Guardas (Lei 13.022/2014) ou de norma própria de Parnaíba (Lei 1.989/2003 e Leis Complementares, como a LC 096/2025 sobre idade).'],
    [/Regionais/i, 'MÉTODO RÁPIDO', 'Em Conhecimentos Regionais de Parnaíba, conecte o marco ao contexto: Rio Parnaíba/Delta (único em mar aberto das Américas), Porto das Barcas/ciclo do charque, 14 de agosto de 1844 (cidade) e limites geográficos.'],
    [/Português/i, 'MÉTODO RÁPIDO', 'Em Língua Portuguesa, leia o comando antes do texto, ache o núcleo do sujeito ou o referente do pronome e teste a reescrita preservando o sentido original.'],
    [/Raciocínio Lógico|Matemátic/i, 'EXATO', 'Organize os dados antes da conta: em porcentagens use fator multiplicativo; em lógica proposicional, lembre que "Se P então Q" só é falsa quando P é V e Q é F.'],
    [/Informática|Tecnologia/i, 'MÉTODO RÁPIDO', 'Em TIC, separe conceito de rede/segurança (phishing, ransomware, backup, HTTPS) da função exata do comando ou fórmula no editor/planilha.']
  ];

  function studyShortcut(q) {
    if (q.shortcut && q.shortcut.text) {
      return {
        type: q.shortcut.type || 'MÉTODO RÁPIDO',
        text: q.shortcut.text,
        flow: q.shortcut.flow || null,
        why: q.shortcut.why || '',
        source: q.sources?.[0] ? [q.sources[0].title, q.sources[0].url] : null
      };
    }
    const found = FALLBACK_SHORTCUTS.find(([rx]) => rx.test(q.subject || ''));
    return {
      type: found ? found[1] : 'MÉTODO RÁPIDO',
      text: found ? found[2] : 'Leia a condição principal do enunciado e elimine primeiro as alternativas que contradizem a regra legal ou conceitual.',
      flow: null,
      why: '',
      source: q.sources?.[0] ? [q.sources[0].title, q.sources[0].url] : null
    };
  }

  function studyTip(q) { return studyShortcut(q).text; }

  function computeStrategicRadar(manifest, taxonomy, bank, productState, fullState, role) {
    const activeRole = manifest?.roles?.find(r => r.id === role) || manifest?.roles?.[0];
    const subjects = activeRole?.subjects || [];
    const intel = manifest?.boardIntelligence || {};
    const topicMetaMap = intel.topicIntelligence || {};

    const subjectRoi = subjects.map(sub => {
      const subBank = bank.filter(q => q.subject === sub.name);
      const acc = subjectAccuracy(productState, sub.name, bank);
      const effectiveAcc = acc === null ? 0 : acc;
      const openPoints = Number(((sub.points || sub.questions || 1) * (1 - effectiveAcc)).toFixed(1));
      const pPerQ = Number(sub.pointsPerQuestion || ((sub.points || sub.questions) / Math.max(1, sub.questions)));
      return {
        subject: sub.name,
        questions: sub.questions,
        points: sub.points || sub.questions,
        pointsPerQuestion: Number(pPerQ.toFixed(2)),
        accuracy: acc,
        openPoints,
        bankCount: subBank.length
      };
    }).sort((a, b) => b.openPoints - a.openPoints || b.points - a.points);

    const topics = (taxonomy?.questionTopics || []).map(t => {
      const items = bank.filter(q => (q.topicId || q.topic) === t.id || (q.topic === t.label && q.subject === t.subject));
      const mastery = topicMastery(productState?.records || {}, items, fullState?.canonical || {});
      const sub = subjects.find(s => s.name === t.subject);
      const subPoints = Number(sub?.points || sub?.questions || 1);
      const meta = topicMetaMap[t.id] || {};
      const incidencePct = Number(t.incidencePct || meta.incidencePct || 70);
      const yieldTier = t.yieldTier || meta.yieldTier || (incidencePct >= 85 ? 'core' : incidencePct >= 75 ? 'high' : 'medium');
      const impactScore = Number(((incidencePct / 100) * subPoints * (1 - (mastery.accuracy ?? 0) * 0.65)).toFixed(1));
      return {
        id: t.id,
        label: t.label,
        subject: t.subject,
        incidencePct,
        yieldTier,
        boardPattern: t.boardPattern || meta.boardPattern || '',
        classicTrap: t.classicTrap || meta.classicTrap || t.watchOut || '',
        points: subPoints,
        masteryLevel: mastery.level,
        accuracy: mastery.accuracy,
        questionCount: items.length,
        impactScore
      };
    }).sort((a, b) => b.impactScore - a.impactScore || b.incidencePct - a.incidencePct);

    return {
      boardName: intel.boardName || manifest?.exam?.board || 'Banca',
      analyzedProfile: intel.analyzedProfile || '',
      researchSummary: intel.researchSummary || '',
      questionStyle: intel.questionStyle || [],
      scoringLeverage: intel.scoringLeverage || '',
      commonTraps: intel.commonTraps || [],
      subjectRoi,
      topTopics: topics,
      counts: {
        total: bank.length,
        highYield: bank.filter(q => q.highYield).length,
        traps: bank.filter(q => q.isTrap || q.shortcut?.type === 'ATENÇÃO').length
      }
    };
  }

  function computeMultiTargetComparison(manifest, taxonomy, bank, productState, fullState, activeRoleId = '') {
    const roles = (manifest?.roles || []).filter(r => r.id !== 'nucleo-bancario');
    const topics = taxonomy?.questionTopics || [];
    return roles.map(role => {
      const totalPoints = role.subjects.reduce((s, sub) => s + (Number(sub.points) || Number(sub.questions) || 1), 0) || 1;
      const rolePool = bank.filter(q => !q.roles?.length || q.roles.includes(role.id));
      let weightedReady = 0;
      let weightedScoreSum = 0;
      let attemptedWeight = 0;

      for (const sub of role.subjects) {
        const subWeight = Number(sub.points) || Number(sub.questions) || 1;
        const subItems = rolePool.filter(q => q.subject === sub.name);
        let attempts = 0, correct = 0;
        for (const q of subItems) {
          const rec = productState?.records?.[q.id];
          if (rec) {
            attempts += rec.attempts || 0;
            correct += rec.correct || 0;
          } else if (q.canonicalTopicId && fullState?.canonical?.[q.canonicalTopicId]?.attempts) {
            const c = fullState.canonical[q.canonicalTopicId];
            attempts += c.attempts || 0;
            correct += c.correct || 0;
          }
        }
        const acc = attempts ? correct / attempts : null;
        if (acc !== null) {
          weightedReady += subWeight * Math.min(1, acc / 0.8);
          weightedScoreSum += subWeight * acc;
          attemptedWeight += subWeight;
        }
      }

      const roleTopics = topics.filter(t => {
        const tItems = rolePool.filter(q => (q.topicId || q.topic) === t.id);
        return tItems.length > 0;
      });
      let commonTotal = 0, commonDone = 0, exclTotal = 0, exclDone = 0;
      for (const t of roleTopics) {
        const items = rolePool.filter(q => (q.topicId || q.topic) === t.id);
        const m = topicMastery(productState?.records || {}, items, fullState?.canonical || {});
        const isExcl = t.coverageTag && t.coverageTag !== 'common';
        if (isExcl) {
          exclTotal++;
          if (m.level === 'consolidated' || m.level === 'blindado') exclDone++;
        } else {
          commonTotal++;
          if (m.level === 'consolidated' || m.level === 'blindado') commonDone++;
        }
      }

      const topSub = [...role.subjects].sort((a, b) => (b.points || 0) - (a.points || 0))[0];
      return {
        id: role.id,
        name: role.shortName || role.name,
        fullName: role.name,
        totalQuestions: role.subjects.reduce((s, x) => s + (x.questions || 0), 0),
        totalPoints: Number(totalPoints.toFixed(1)),
        readinessPct: Math.round((weightedReady / totalPoints) * 100),
        estimatedPct: attemptedWeight ? Math.round((weightedScoreSum / attemptedWeight) * 100) : null,
        bankCount: rolePool.length,
        commonTotal,
        commonDone,
        exclTotal,
        exclDone,
        topSubject: topSub ? `${topSub.name} (${topSub.points} pts)` : '',
        isActive: role.id === activeRoleId
      };
    });
  }

  function buildTrailNodes(productState) {
    const completed = new Set(productState?.completedNodes || []);
    const defs = [
      { id: 'trail-1', icon: '🌱', title: 'Base Fácil', condLabel: '5q · ≥ 60%', count: 5, filter: 'easy', minAcc: 0.6, lives: 0 },
      { id: 'trail-2', icon: '⚡', title: 'O Que Mais Cai', condLabel: '8q · ≥ 65%', count: 8, filter: 'high_yield', minAcc: 0.65, lives: 0 },
      { id: 'trail-3', icon: '❤️', title: 'Sobrevivência', condLabel: '6q · 3 Vidas', count: 6, filter: 'mixed', minAcc: 0, lives: 3 },
      { id: 'trail-4', icon: '💣', title: 'Pegadinhas', condLabel: '6q · ≥ 70%', count: 6, filter: 'traps', minAcc: 0.7, lives: 0 },
      { id: 'trail-5', icon: '👑', title: 'Chefão + Baú', condLabel: '10q · ≥ 75%', count: 10, filter: 'hard_mix', minAcc: 0.75, lives: 0, rewardChest: true }
    ];
    let foundActive = false;
    return defs.map(d => {
      const done = completed.has(d.id);
      let status = 'locked';
      if (done) status = 'done';
      else if (!foundActive) { status = 'active'; foundActive = true; }
      return { ...d, status };
    });
  }

  function computeLeague(state, now = Date.now()) {
    const dt = new Date(now);
    const dayOfWeek = (dt.getDay() + 6) % 7;
    let weekDone = 0, weekCorrect = 0;
    for (let i = 0; i <= dayOfWeek; i++) {
      const k = localDay(now - i * DAY_MS);
      for (const p of Object.values(state?.products || {})) {
        const d = p?.days?.[k];
        if (d) { weekDone += d.done || 0; weekCorrect += d.correct || 0; }
      }
    }
    const weekXp = weekCorrect * 15 + Math.max(0, weekDone - weekCorrect) * 5;
    const tiers = [
      { name: 'Bronze', icon: '🥉', min: 0, next: 100 },
      { name: 'Prata', icon: '🥈', min: 100, next: 250 },
      { name: 'Ouro', icon: '🥇', min: 250, next: 500 },
      { name: 'Diamante', icon: '💎', min: 500, next: 900 },
      { name: 'Mestre', icon: '👑', min: 900, next: 1500 }
    ];
    const idx = tiers.reduce((best, t, i) => weekXp >= t.min ? i : best, 0);
    const cur = tiers[idx];
    const pct = Math.min(100, Math.round(((weekXp - cur.min) / Math.max(1, cur.next - cur.min)) * 100));
    const zone = weekXp >= cur.min + Math.round((cur.next - cur.min) * 0.6) ? 'promo' : weekXp < 30 && dayOfWeek >= 4 ? 'risk' : 'safe';
    return { name: cur.name, icon: cur.icon, weekXp, nextMin: cur.next, pct, zone };
  }

  const AVATARS = [
    { id: 'default', icon: '⚡', name: 'Recruta', price: 0 },
    { id: 'owl', icon: '🦉', name: 'Coruja', price: 0 },
    { id: 'eagle', icon: '🦅', name: 'Águia', price: 0 },
    { id: 'wolf', icon: '🐺', name: 'Lobo', price: 0 },
    { id: 'spartan', icon: '🛡️', name: 'Guardião', price: 0 },
    { id: 'detective', icon: '🕵️', name: 'Inspetor', price: 0 },
    { id: 'astro', icon: '🧑‍🚀', name: 'Astronauta', price: 0 },
    { id: 'wizard', icon: '🧙', name: 'Mago', price: 0 },
    { id: 'guard', icon: '🧑‍✈️', name: 'Agente', price: 60 },
    { id: 'banker', icon: '🏦', name: 'Executivo', price: 60 },
    { id: 'police', icon: '👮', name: 'Patrulha', price: 80 },
    { id: 'judge', icon: '⚖️', name: 'Jurista', price: 90 },
    { id: 'med', icon: '🩺', name: 'Perito', price: 90 },
    { id: 'ninja', icon: '🥷', name: 'Sombra', price: 120 },
    { id: 'fox', icon: '🦊', name: 'Estrategista', price: 140 },
    { id: 'tiger', icon: '🐯', name: 'Tigre', price: 160 },
    { id: 'samurai', icon: '⚔️', name: 'Samurai', price: 180 },
    { id: 'pirate', icon: '🏴‍☠️', name: 'Corsário', price: 180 },
    { id: 'bot', icon: '🤖', name: 'Cibernético', price: 220 },
    { id: 'alien', icon: '👽', name: 'Oráculo', price: 240 },
    { id: 'vampire', icon: '🧛', name: 'Conde', price: 260 },
    { id: 'super', icon: '🦸', name: 'Herói', price: 280 },
    { id: 'phoenix', icon: '🔥', name: 'Fênix', price: 300 },
    { id: 'lion', icon: '🦁', name: 'Soberano', price: 320 },
    { id: 'king', icon: '👑', name: 'Monarca', price: 400 },
    { id: 'unicorn', icon: '🦄', name: 'Mítico', price: 420 },
    { id: 'shark', icon: '🦈', name: 'Tubarão', price: 450 },
    { id: 'dragon', icon: '🐉', name: 'Lenda', price: 500 }
  ];

  const SHOP_ITEMS = [
    { id: 'fifty', icon: '✂️', name: '50/50', desc: 'Elimina 2 erradas', price: 30, kind: 'powerup' },
    { id: 'freeze', icon: '❄️', name: 'Congelar', desc: 'Pausa o relógio na questão', price: 25, kind: 'powerup' },
    { id: 'hintFree', icon: '💡', name: 'Dica Grátis', desc: 'Dica sem perder XP', price: 20, kind: 'powerup' },
    { id: 'heart', icon: '❤️', name: '+1 Vida', desc: 'Recupera coração no Chefão', price: 35, kind: 'powerup' },
    { id: 'xpBoost', icon: '⚡', name: 'Poção 2x XP', desc: 'XP dobrado por 15 min', price: 75, kind: 'boost' },
    { id: 'shield', icon: '🛡️', name: 'Escudo', desc: 'Protege a ofensiva por 1 dia', price: 90, kind: 'shield' }
  ];

  function ensureEconomyState(state) {
    if (!state || typeof state !== 'object') return state;
    if (typeof state.coins !== 'number') state.coins = 60;
    if (typeof state.shields !== 'number') state.shields = 1;
    if (!state.powerups || typeof state.powerups !== 'object') {
      state.powerups = { fifty: 2, freeze: 2, hintFree: 2, heart: 1 };
    }
    if (!state.avatar) state.avatar = 'default';
    if (!Array.isArray(state.ownedAvatars)) state.ownedAvatars = ['default'];
    if (typeof state.xpBoostUntil !== 'number') state.xpBoostUntil = 0;
    return state;
  }

  function buildCampaignDeck(bank, manifest, role) {
    const official = manifest?.roles?.find(r => r.id === role)?.subjects?.map(s => s.name);
    const pool = (bank || []).filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (!official || official.includes(q.subject)));
    const subjects = [...new Set(pool.map(q => q.subject))];
    const weights = examWeights(manifest, role, subjects);
    const highTopics = new Set((manifest?.boardIntelligence?.highYieldTopics || []).map(t => t.topicId));
    const avgW = 1 / Math.max(1, subjects.length);

    function tierFor(q) {
      const w = weights[q.subject] || avgW;
      const isHighImp = Boolean(q.highYield || highTopics.has(q.topicId) || w >= avgW * 1.15);
      const isEasy = q.difficulty === 'easy';
      const isHard = q.difficulty === 'hard' || q.difficulty === 'very-hard';
      if (isHighImp && isEasy) return 1;
      if (isHighImp && !isHard) return 2;
      if (!isHighImp && !isHard) return 3;
      return 4;
    }

    const orderedSubjects = [...subjects].sort((a, b) => (weights[b] || 0) - (weights[a] || 0) || a.localeCompare(b));
    const result = [];
    for (const subj of orderedSubjects) {
      const sPool = pool.filter(q => q.subject === subj).sort((a, b) => {
        const ta = tierFor(a), tb = tierFor(b);
        if (ta !== tb) return ta - tb;
        return a.id.localeCompare(b.id);
      });
      result.push(...sPool);
    }
    return result;
  }

  const GCM_PHASE_NAMES = [
    'Posto Central', 'Orla do Delta', 'Patrulha Urbana', 'Operação Trânsito',
    'Escudo Municipal', 'Direitos & Lei', 'Ronda Tática', 'Comando Geral'
  ];
  const BANK_PHASE_NAMES = [
    'Agência Inicial', 'Mesa de Crédito', 'Cofre Central', 'Sala de Câmbio',
    'Tesouraria', 'Open Finance', 'Mercado de Capitais', 'Banco Central'
  ];
  const PRF_PHASE_NAMES = [
    'Posto de Fiscalização', 'Rodovia Federal', 'Base Operacional', 'Patrulha Ostensiva',
    'Comando de Operações', 'Escolta e Resgate', 'Fronteira Segura', 'Quartel-General PRF'
  ];

  const PIR_PHASE_NAMES = [
    'Semáforo Verde', 'Faixa de Pedestre', 'Cruzamento Seguro', 'Blitz Educativa',
    'Ronda no Centro', 'Operação Escola Segura', 'Patrulha Viária', 'Comando de Trânsito'
  ];

  const BNB_PHASE_NAMES = [
    'Agência do Interior', 'Mesa do FNE', 'Crediamigo', 'Agroamigo',
    'Cofre do Nordeste', 'Open Finance', 'Desenvolvimento Regional', 'Banco do Nordeste'
  ];

  function getCampaignPhaseState(bank, manifest, role, productState, fullState) {
    const official = manifest?.roles?.find(r => r.id === role)?.subjects?.map(s => s.name);
    const pool = (bank || []).filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (!official || official.includes(q.subject)));
    const subjects = [...new Set(pool.map(q => q.subject))];
    const weights = examWeights(manifest, role, subjects);
    const highTopics = new Set((manifest?.boardIntelligence?.highYieldTopics || []).map(t => t.topicId));
    const avgW = 1 / Math.max(1, subjects.length);

    const MISSION_SIZE = 5;
    const MISSIONS_PER_PHASE = 5;
    const diffOrder = { easy: 0, medium: 1, hard: 2, 'very-hard': 3 };
    // Effective stage: difficulty progression, high-yield pulled earlier.
    const stageOf = q => (diffOrder[q.difficulty] ?? 1) - (q.highYield || highTopics.has(q.topicId) ? 0.5 : 0);

    // 1) Missions per subject: exactly MISSION_SIZE questions each.
    //    Within a subject, questions run easy/high-yield -> hard.
    //    The last mission is padded to 5 with review questions from the
    //    same subject (hardest/high-yield first), marked in
    //    reviewQuestionIds; progress is per question, so repeats only
    //    reinforce records, never reset them.
    const orderedSubjects = [...subjects]
      .sort((a, b) => (weights[b] || 0) - (weights[a] || 0) || a.localeCompare(b));
    const allChunks = [];
    for (const subj of orderedSubjects) {
      const sPool = pool.filter(q => q.subject === subj).sort((a, b) =>
        stageOf(a) - stageOf(b) || a.id.localeCompare(b.id));
      if (!sPool.length) continue;
      const subjChunks = [];
      for (let i = 0; i < sPool.length; i += MISSION_SIZE) {
        subjChunks.push({ subject: subj, questions: sPool.slice(i, i + MISSION_SIZE), reviewQuestionIds: [] });
      }
      const last = subjChunks[subjChunks.length - 1];
      if (last.questions.length < MISSION_SIZE) {
        const inLast = new Set(last.questions.map(q => q.id));
        const reviewRank = q => (q.highYield || highTopics.has(q.topicId) ? 2 : 0) + (diffOrder[q.difficulty] ?? 1);
        let candidates = sPool.filter(q => !inLast.has(q.id))
          .sort((a, b) => reviewRank(b) - reviewRank(a) || a.id.localeCompare(b.id));
        if (candidates.length < MISSION_SIZE - last.questions.length) {
          // Subject with fewer than 5 questions in total: borrow review
          // questions from the heaviest other subjects.
          const extra = pool.filter(q => q.subject !== subj && !inLast.has(q.id))
            .sort((a, b) => (weights[b.subject] || 0) - (weights[a.subject] || 0)
              || reviewRank(b) - reviewRank(a) || a.id.localeCompare(b.id));
          candidates = candidates.concat(extra);
        }
        for (const q of candidates) {
          if (last.questions.length >= MISSION_SIZE) break;
          last.questions.push(q);
          last.reviewQuestionIds.push(q.id);
        }
      }
      subjChunks.forEach((chunk, k) => {
        chunk.subjIdx = k;
        chunk.subjTotal = subjChunks.length;
        chunk.stage = chunk.questions.reduce((sum, q) => sum + stageOf(q), 0) / chunk.questions.length;
        chunk.hyShare = chunk.questions.filter(q => q.highYield || highTopics.has(q.topicId)).length / chunk.questions.length;
        // 2) Ideal position on the trail (0..1): heavy subjects are
        //    front-loaded (gamma > 1), light subjects spread to the end
        //    (gamma < 1); harder missions drift later, high-yield earlier.
        const rel = (weights[subj] || avgW) / avgW;
        const gamma = Math.min(1.8, Math.max(0.6, 0.55 + 0.45 * rel));
        const base = Math.pow((k + 0.5) / subjChunks.length, gamma);
        chunk.ideal = base + 0.12 * (chunk.stage - 1) - 0.04 * chunk.hyShare;
        allChunks.push(chunk);
      });
    }

    // 3) Global order by ideal position; ties broken by subject weight.
    allChunks.sort((a, b) => a.ideal - b.ideal
      || (weights[b.subject] || 0) - (weights[a.subject] || 0)
      || a.subjIdx - b.subjIdx);
    // Avoid the same subject twice in a row: within a small lookahead
    // window, take the earliest mission of a different subject. Repeats
    // only remain when one subject dominates the bank (>50% of missions).
    const ordered = [];
    const pending = [...allChunks];
    while (pending.length) {
      const lastSubj = ordered.length ? ordered[ordered.length - 1].subject : null;
      let pick = 0;
      if (pending[0].subject === lastSubj) {
        const alt = pending.findIndex((c, i) => i < 15 && c.subject !== lastSubj);
        if (alt > 0) pick = alt;
      }
      ordered.push(pending.splice(pick, 1)[0]);
    }
    allChunks.length = 0;
    allChunks.push(...ordered);
    // 4) Boss: the last mission of each phase is the phase's hardest /
    //    heaviest mission, moved to the end of its phase.
    for (let start = 0; start < allChunks.length; start += MISSIONS_PER_PHASE) {
      const end = Math.min(allChunks.length, start + MISSIONS_PER_PHASE);
      let bossAt = end - 1, bossScore = -Infinity;
      for (let i = start; i < end; i++) {
        const score = allChunks[i].stage + (weights[allChunks[i].subject] || 0);
        if (score > bossScore) { bossScore = score; bossAt = i; }
      }
      if (bossAt !== end - 1) {
        const [boss] = allChunks.splice(bossAt, 1);
        allChunks.splice(end - 1, 0, boss);
      }
    }
    const chunks = allChunks;
    const deck = chunks.flatMap(chunk => chunk.questions);

    const totalMissions = Math.max(1, chunks.length);
    const totalPhases = Math.max(1, Math.ceil(totalMissions / MISSIONS_PER_PHASE));
    const attemptedCount = pool.filter(q => (productState?.records?.[q.id]?.attempts || 0) > 0).length;
    const inferredIndex = Math.floor(attemptedCount / MISSION_SIZE);
    const storedIndex = Number(productState?.campaignIndex || 0);
    const idx = Math.min(totalMissions, Math.max(0, storedIndex, inferredIndex));
    if (productState && idx > storedIndex) {
      productState.campaignIndex = idx;
      productState.missionStars ||= {};
    }
    const bonusSet = new Set(productState?.bonusDone || []);
    const activePhaseIdx = Math.min(totalPhases - 1, Math.floor(idx / MISSIONS_PER_PHASE));
    const isGcm = String(manifest?.id || '').includes('gcm');
    const isPrf = String(manifest?.id || '').includes('prf');
    const isPir = String(manifest?.id || '').includes('piracuruca');
    const isBnb = String(manifest?.id || '').includes('bnb');
    const names = isGcm ? GCM_PHASE_NAMES : (isPrf ? PRF_PHASE_NAMES : (isPir ? PIR_PHASE_NAMES : (isBnb ? BNB_PHASE_NAMES : BANK_PHASE_NAMES)));
    const missionIcons = ['🎯', '⚡', '🧭', '🔥', '👑'];

    const allMissions = chunks.map((chunk, globalIdx) => {
      const mInPhase = globalIdx % MISSIONS_PER_PHASE;
      const phaseIdx = Math.floor(globalIdx / MISSIONS_PER_PHASE);
      const isMidChest = mInPhase === 2;
      const isBoss = mInPhase === MISSIONS_PER_PHASE - 1 || globalIdx === totalMissions - 1;
      const status = globalIdx < idx ? 'done' : globalIdx === idx ? 'active' : 'locked';
      let starInfo = productState?.missionStars?.[globalIdx] || null;
      if (status === 'done' && !starInfo) {
        const recs = chunk.questions.map(q => productState?.records?.[q.id]).filter(r => r && r.attempts > 0);
        const okCount = recs.filter(r => r.correct > 0).length;
        const estPct = recs.length ? Math.round((okCount / recs.length) * 100)
          : (productState?.done ? Math.round((productState.correct / productState.done) * 100) : 80);
        starInfo = { stars: estPct >= 80 ? 3 : estPct >= 60 ? 2 : 1, perfect: estPct === 100 };
        if (productState) {
          productState.missionStars ||= {};
          productState.missionStars[globalIdx] = starInfo;
        }
      }
      const topicsList = [...new Set(chunk.questions.map(q => q.topic).filter(Boolean))];
      const topicsLabel = topicsList.slice(0, 2).join(' · ') + (topicsList.length > 2 ? ` (+${topicsList.length - 2})` : '');
      return {
        globalIdx,
        localIdx: mInPhase,
        phaseIdx,
        phaseTitle: names[phaseIdx % names.length],
        subject: chunk.subject,
        topicsLabel: topicsLabel || chunk.subject,
        title: isBoss ? `Chefão · Missão ${globalIdx + 1}` : `Missão ${globalIdx + 1}`,
        icon: isBoss ? '👑' : missionIcons[mInPhase % missionIcons.length],
        condLabel: topicsLabel || chunk.subject,
        questions: chunk.questions,
        reviewQuestionIds: chunk.reviewQuestionIds || [],
        bonusQuestions: chunk.questions.slice(0, 3),
        isMidChest,
        isBoss,
        rewardCoins: isBoss ? 100 : isMidChest ? 50 : 25,
        status,
        stars: starInfo?.stars || 0,
        perfect: Boolean(starInfo?.perfect),
        bonusDone: bonusSet.has(globalIdx)
      };
    });

    return {
      deck,
      totalQuestions: deck.length,
      totalMissions,
      totalPhases,
      completedMissions: idx,
      activePhaseNumber: activePhaseIdx + 1,
      phaseNumber: activePhaseIdx + 1,
      phaseTitle: names[activePhaseIdx % names.length],
      missions: allMissions,
      allMissions
    };
  }

  // Embaralha as alternativas de cada questão com semente da sessão:
  // a posição do gabarito fica uniforme (o banco concentra respostas em
  // A/B) e estável ao pausar/retomar com a mesma semente.
  function diversifySessionOptions(questions, seed = 0) {
    if (!Array.isArray(questions) || !questions.length) return [];
    const hash = str => {
      let h = 2166136261;
      for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
      return h >>> 0;
    };
    const rng = s => () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
    // Posições-alvo do gabarito balanceadas ao longo da sessão.
    const maxOpts = Math.max(...questions.map(q => (q.options || []).length), 2);
    const targets = questions.map((_, i) => i % maxOpts);
    const randT = rng(hash(`targets:${seed}`));
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(randT() * (i + 1));
      [targets[i], targets[j]] = [targets[j], targets[i]];
    }
    return questions.map((q, idx) => {
      const opts = Array.isArray(q.options) ? q.options : [];
      if (opts.length < 2 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= opts.length) return q;
      const target = Math.min(targets[idx], opts.length - 1);
      const rand = rng(hash(`${q.id}:${seed}`));
      const wrong = opts.map((_, i) => i).filter(i => i !== q.answer);
      for (let i = wrong.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
      }
      const perm = [];
      let w = 0;
      for (let pos = 0; pos < opts.length; pos++) perm.push(pos === target ? q.answer : wrong[w++]);
      const newWhyWrong = Array.isArray(q.whyWrong) && q.whyWrong.length === opts.length
        ? perm.map(oldIdx => q.whyWrong[oldIdx])
        : q.whyWrong;
      return { ...q, options: perm.map(oldIdx => opts[oldIdx]), answer: target, whyWrong: newWhyWrong };
    });
  }

  function computeLeagueLeaderboard(state, now = Date.now(), realPlayers = [], selfId = '') {
    const lg = computeLeague(state, now);
    const dt = new Date(now);
    const dayOfWeek = (dt.getDay() + 6) % 7 + 1;
    const tierMult = lg.name === 'Bronze' ? 1 : lg.name === 'Prata' ? 1.8 : lg.name === 'Ouro' ? 2.8 : lg.name === 'Diamante' ? 4.2 : 6;
    const rawBots = [
      { name: 'Ana Beatriz', icon: '🦊', pace: 18 },
      { name: 'Lucas M.', icon: '🧑‍✈️', pace: 15 },
      { name: 'Mariana S.', icon: '🏦', pace: 13 },
      { name: 'Rafael Costa', icon: '🥷', pace: 11 },
      { name: 'Camila Rocha', icon: '🤖', pace: 9 },
      { name: 'Pedro Alves', icon: '🦁', pace: 7 },
      { name: 'Juliana Lima', icon: '⚡', pace: 6 },
      { name: 'Thiago N.', icon: '🛡️', pace: 5 },
      { name: 'Larissa P.', icon: '🎯', pace: 4 },
      { name: 'Bruno Silva', icon: '📘', pace: 2 }
    ];
    const realOthers = (Array.isArray(realPlayers) ? realPlayers : [])
      .filter(p => p && p.id && p.id !== selfId)
      .slice(0, 10)
      .map(p => ({
        name: String(p.name || 'Concurseiro').slice(0, 24),
        icon: AVATARS.find(a => a.id === p.avatar)?.icon || '⚡',
        isUser: false,
        isReal: true,
        xp: Math.max(0, Number(p.xp || 0))
      }));

    // Gradually replace fictional bots as real users join
    const botsNeeded = Math.max(0, 10 - realOthers.length);
    const bots = rawBots.slice(0, botsNeeded).map((b, i) => ({
      name: b.name,
      icon: b.icon,
      isUser: false,
      isReal: false,
      xp: Math.round(b.pace * dayOfWeek * tierMult + ((i * 7) % 11))
    }));

    const rows = [...realOthers, ...bots];
    const userAv = AVATARS.find(a => a.id === state?.avatar)?.icon || '⚡';
    const userName = String(state?.playerName || '').trim() || 'Você';
    rows.push({ name: userName, icon: userAv, isUser: true, isReal: true, xp: lg.weekXp });
    rows.sort((a, b) => b.xp - a.xp || (a.isUser ? -1 : 1));
    return {
      league: lg,
      realCount: realOthers.length + 1,
      rows: rows.map((r, i) => ({
        ...r,
        rank: i + 1,
        zone: i < 3 ? 'promo' : i >= rows.length - 3 ? 'risk' : 'safe'
      }))
    };
  }

  return {
    STORAGE_KEY,
    DEFAULT_DAILY_GOAL,
    AVATARS,
    SHOP_ITEMS,
    ensureEconomyState,
    buildCampaignDeck,
    getCampaignPhaseState,
    diversifySessionOptions,
    computeLeagueLeaderboard,
    localDay,
    freshState,
    freshProductState,
    getProductState,
    loadState,
    mergeStates,
    median,
    eligibleAt,
    schedule,
    updateCanonicalRecord,
    subjectAccuracy,
    examWeights,
    priorityForQuestion,
    buildQueue,
    topicMastery,
    layerSummary,
    dailyTargetFromRoutine,
    buildPreEditalQueue,
    buildOfficialMock,
    scoreOfficialMock,
    computePostEditalBridge,
    computeStrategicRadar,
    computeMultiTargetComparison,
    reviewQueue,
    buildTrailNodes,
    computeLeague,
    ACHIEVEMENTS,
    achievementContext,
    unlockAchievements,
    formatClock,
    formatDuration,
    subjectReport,
    topicReport,
    studyShortcut,
    studyTip
  };
});
