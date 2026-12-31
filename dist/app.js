(function () {
  const E = window.TurboEngine;
  const $ = selector => document.querySelector(selector);
  const AUTH_KEY = 'tq-auth-v1';

  const state = E.ensureEconomyState ? E.ensureEconomyState(E.loadState(localStorage)) : E.loadState(localStorage);
  const productCache = new Map();

  let catalog = null;
  let activeProductId = '';
  let manifest = null;
  let taxonomy = null;
  let bank = [];

  let queue = [], at = 0, session = null, timer = null;
  let questionMs = 0, sessionMs = 0, lastTick = 0, answered = false, confidenceSaved = false, causeSaved = false, hintUsedThisQ = false, frozenQ = false;
  let selectedAnswer = null, sessionResult = { done: 0, correct: 0, totalMs: 0, subjects: {}, awards: [] };
  let noTimerMode = localStorage.getItem('tq-no-timer') === '1';
  let flashcardIdx = 0, flashcardFlipped = false, lastVictoryMission = null, viewPhaseIdx = null;

  let mockState = null, mockTimer = null, lastFinishedMock = null, mockReviewFilter = 'wrong';
  let authConfig = null, auth = null, syncReady = false, syncTimer = null, pinSyncTimer = null, syncing = false, dirty = false;

  const BOARD_CAPS_RE = /\b(INCORRETA|INCORRETO|EXCETO|CORRETA|CORRETO|NÃO|VERDADEIRO|FALSO|VEDADO|VEDADA|OBRIGATÓRIO|OBRIGATÓRIA|PROIBIDO|PROIBIDA|SOMENTE|APENAS|EXCLUSIVAMENTE|NUNCA|SEMPRE|ERRADA|ERRADO|ASSINALE|JULGUE)\b/g;
  const BOARD_TRAP_RE = /\b(incorreta|incorreto|exceto)\b/g;

  function formatBoardHtml(raw, isStatement = false) {
    const escaped = String(raw || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\r\n?/g, '\n');

    const tokens = [];
    let out = escaped
      .replace(/\*\*([^*]+)\*\*/g, (_, inner) => {
        tokens.push(`<strong>${inner}</strong>`);
        return `\u0000${tokens.length - 1}\u0000`;
      })
      .replace(/`([^`]+)`/g, (_, inner) => {
        tokens.push(`<code class="q-code">${inner}</code>`);
        return `\u0000${tokens.length - 1}\u0000`;
      });

    if (isStatement) {
      out = out
        .replace(BOARD_CAPS_RE, '<strong>$1</strong>')
        .replace(BOARD_TRAP_RE, '<strong>$1</strong>');
    }

    return out
      .replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)] || '')
      .replace(/\n/g, '<br>');
  }

  const pState = () => E.getProductState(state, activeProductId || 'default');
  const today = () => {
    const ps = pState();
    return ps.days[E.localDay()] || { done: 0, correct: 0, reviewed: 0 };
  };

  function dailyGoal() {
    if (manifest?.mode === 'pre_edital') return E.dailyTargetFromRoutine(pState().routine);
    return E.DEFAULT_DAILY_GOAL;
  }

  let pinSyncInFlight = false;
  async function pullAndMergePinSync(pushAfter = false) {
    const savedPin = localStorage.getItem('tq-sync-pin') || '';
    if (!/^\d{4}$/.test(savedPin) || pinSyncInFlight) return;
    pinSyncInFlight = true;
    try {
      const getRes = await fetch('/api/sync', { cache: 'no-store', headers: { 'x-tq-pin': savedPin } });
      const getJson = await getRes.json().catch(() => null);
      if (getRes.ok && getJson?.found && getJson?.payload?.products) {
        const beforeCoins = state.coins;
        const merged = E.mergeStates(state, getJson.payload);
        Object.assign(state, merged);
        localStorage.setItem(E.STORAGE_KEY, JSON.stringify(state));
        if (state.coins !== beforeCoins || (getJson.payload.updatedAt || 0) > (state.updatedAt || 0)) {
          renderHud();
          renderHome();
          if ($('#study')?.classList.contains('active')) renderTrailMap();
        }
      }
      if (pushAfter) {
        await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ pin: savedPin, payload: state })
        });
      }
    } catch {} finally {
      pinSyncInFlight = false;
    }
  }

  function save() {
    state.updatedAt = Date.now();
    localStorage.setItem(E.STORAGE_KEY, JSON.stringify(state));
    if (auth && syncReady) {
      dirty = true;
      clearTimeout(syncTimer);
      syncTimer = setTimeout(syncProgress, 1200);
    }
    const savedPin = localStorage.getItem('tq-sync-pin') || '';
    if (/^\d{4}$/.test(savedPin)) {
      clearTimeout(pinSyncTimer);
      pinSyncTimer = setTimeout(() => pullAndMergePinSync(true), 1100);
    }
  }

  let bgUseA = true, currentView = 'home';

  function bgSceneFor() {
    return '/assets/bg-caixa.webp';
  }

  function applyBgUrl(url) {
    const a = $('#bgLayerA'), b = $('#bgLayerB');
    if (!a || !b) return;
    const incoming = bgUseA ? b : a;
    const outgoing = bgUseA ? a : b;
    if (outgoing.dataset.url === url) return;
    incoming.style.backgroundImage = `url('${url}')`;
    incoming.dataset.url = url;
    incoming.classList.add('active');
    outgoing.classList.remove('active');
    bgUseA = !bgUseA;
    if (currentView === 'home' && $('#heroArtImg')) {
      $('#heroArtImg').src = url;
    }
  }

  function syncBgScene(viewId = currentView) {
    currentView = viewId;
    applyBgUrl(bgSceneFor(viewId));
  }

  function syncBottomNav(id) {
    const nav = $('#bottomNav');
    if (!nav) return;
    const hideNav = id === 'quiz' || id === 'mockView';
    nav.hidden = hideNav;
    const activeTab = id === 'profile' ? 'openProfile' : id === 'achievementsView' ? 'openAchievements' : 'navHome';
    nav.querySelectorAll('.bnav-btn').forEach(btn => btn.classList.toggle('is-active', btn.id === activeTab));
  }

  function show(id, fromPopstate = false) {
    const prev = document.querySelector('.view.active')?.id || 'home';
    document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
    $(`#${id}`).classList.add('active');
    document.body.classList.toggle('in-quiz', id === 'quiz');
    document.body.classList.toggle('in-study', id === 'study');
    document.body.classList.toggle('in-profile', id === 'profile');
    document.body.classList.toggle('in-achievements', id === 'achievementsView');
    if (id === 'study') renderTrailMap();
    syncBgScene(id);
    syncBottomNav(id);
    if (!fromPopstate && id !== prev && id !== 'home') {
      try { history.pushState({ tqView: id }, ''); } catch {}
    }
    if (id !== 'study') scrollTo(0, 0);
  }

  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el.hideTimer);
    el.hideTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  async function loadProductBundle(productEntry) {
    if (productCache.has(productEntry.id)) return productCache.get(productEntry.id);
    const base = productEntry.basePath;
    const [m, t, q] = await Promise.all([
      fetch(`${base}/banco-manifesto.json`).then(r => { if (!r.ok) throw new Error('Manifesto indisponível'); return r.json(); }),
      fetch(`${base}/taxonomia.json`).then(r => r.ok ? r.json() : { questionTopics: [] }).catch(() => ({ questionTopics: [] })),
      fetch(`${base}/questions.json`).then(r => { if (!r.ok) throw new Error('Banco indisponível'); return r.json(); })
    ]);
    const bundle = { manifest: m, taxonomy: t, bank: (q.questions || []).filter(item => item.status === 'approved') };
    productCache.set(productEntry.id, bundle);
    return bundle;
  }

  async function selectProduct(productId, openStudyAfter = false) {
    const entry = catalog?.products?.find(p => p.id === productId) || catalog?.products?.[0];
    if (!entry) return;
    activeProductId = entry.id;
    viewPhaseIdx = null;
    state.activeProductId = entry.id;
    const bundle = await loadProductBundle(entry);
    manifest = bundle.manifest;
    taxonomy = bundle.taxonomy;
    bank = bundle.bank;

    const ps = pState();
    if (!ps.role || !manifest.roles.some(r => r.id === ps.role)) {
      ps.role = manifest.roles[0]?.id || '';
    }
    save();
    renderHome();
    renderStudyHub();
    renderProductDetails();
    renderProfile();
    if (openStudyAfter) show('study');
  }

  function sfx() {
    return window.TurboSfx || null;
  }

  function computePlayerHud() {
    const products = Object.values(state.products || {});
    let totalDone = 0, totalCorrect = 0, totalMocks = 0;
    for (const p of products) {
      totalDone += p.done || 0;
      totalCorrect += p.correct || 0;
      totalMocks += (p.mockHistory || []).length;
    }
    const unlockedCount = Object.keys(state.achievements || {}).length;
    const totalXp = totalCorrect * 15 + (totalDone - totalCorrect) * 5 + totalMocks * 50 + unlockedCount * 30;
    const level = Math.floor(totalXp / 150) + 1;
    const levelXp = totalXp % 150;
    const ctx = E.achievementContext(state, Date.now());
    return { totalXp, level, levelXp, levelPct: Math.round((levelXp / 150) * 100), streak: ctx.streak || 0 };
  }

  function updateStreakRisk() {
    const riskEl = $('#streakRisk');
    const pill = $('#streakPill');
    if (!riskEl || !pill) return;
    const totalToday = Object.values(state.products || {}).reduce((acc, p) => acc + (p?.days?.[E.localDay()]?.done || 0), 0);
    if (totalToday > 0) {
      riskEl.textContent = ' ✓';
      riskEl.style.color = '#6ee7b7';
      pill.classList.remove('is-risk');
      return;
    }
    riskEl.textContent = '';
    pill.classList.add('is-risk');
  }

  function renderHud() {
    if (E.ensureEconomyState) E.ensureEconomyState(state);
    const hud = computePlayerHud();
    if ($('#hudStreak')) $('#hudStreak').textContent = `${hud.streak}d`;
    if ($('#hudCoins')) $('#hudCoins').textContent = state.coins || 0;
    if ($('#hudShields')) $('#hudShields').textContent = state.shields || 0;
    if ($('#hudBoost')) $('#hudBoost').hidden = !(state.xpBoostUntil > Date.now());
    if ($('#hudLevel')) $('#hudLevel').textContent = `Nv.${hud.level}`;
    if ($('#hudXpFill')) $('#hudXpFill').style.width = `${hud.levelPct}%`;
    if ($('#hudXpText')) $('#hudXpText').textContent = `${hud.totalXp} XP`;
    if ($('#soundToggle')) $('#soundToggle').textContent = sfx()?.isMuted() ? '🔇' : '🔊';
    updateStreakRisk();
  }

  function applyTurboCardClass(combo = 0) {
    const card = document.querySelector('#quiz .quiz-card');
    if (!card) return;
    card.classList.remove('turbo-3', 'turbo-5', 'turbo-10');
    if (combo >= 10) card.classList.add('turbo-10');
    else if (combo >= 5) card.classList.add('turbo-5');
    else if (combo >= 3) card.classList.add('turbo-3');
  }

  function showOverlayFx(text, tone = '') {
    const el = $('#fxOverlay');
    if (!el) return;
    el.textContent = text;
    el.className = `fx-overlay show${tone ? ` is-${tone}` : ''}`;
    clearTimeout(el.fxTimer);
    el.fxTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function flyXpToHud(fromEl, xpGain) {
    const target = document.querySelector('.hud-pill.xp');
    if (!fromEl || !target) return;
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = target.getBoundingClientRect();
    const badge = document.createElement('div');
    badge.className = 'xp-fly';
    badge.textContent = `+${xpGain} XP`;
    badge.style.left = `${fromRect.left + fromRect.width / 2}px`;
    badge.style.top = `${fromRect.top + fromRect.height / 2}px`;
    document.body.append(badge);
    requestAnimationFrame(() => {
      const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
      const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
      badge.style.transform = `translate(${dx}px, ${dy}px) scale(0.7)`;
      badge.style.opacity = '0';
    });
    setTimeout(() => {
      badge.remove();
      target.classList.add('xp-flash');
      setTimeout(() => target.classList.remove('xp-flash'), 350);
    }, 620);
  }

  const CONTEST_POSTER_META = {
    'carreiras-bancarias-2026': {
      title: 'Carreiras Bancárias',
      badge: 'Combo · 3 Bancos',
      accent: '#facc15',
      font: "'Montserrat', sans-serif",
      bg: '/assets/bg-bb.webp',
      lockupAlign: 'center',
      lockupHtml: `<span style="font-size:8.5px;font-weight:900;letter-spacing:.2em;color:#fde047">COMBO · 3 BANCOS</span><span style="font-family:'Playfair Display',serif;font-style:italic;font-size:15px;color:#f4f4f5">Carreiras</span><span style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:21px;line-height:1;background:linear-gradient(180deg,#fef08a,#f59e0b);-webkit-background-clip:text;color:transparent">BANCÁRIAS</span>`,
      salary: 'R$ 6.000+ (salário + benefícios)',
      forecast: 'Previsão: 2026/2027 (Pré-Edital)',
      subjects: 'Conhec. Bancários, Português, Mat. Financeira, Vendas, TI, Atualidades e Inglês'
    },
    'gcm-parnaiba-2026': {
      title: 'GCM Parnaíba',
      badge: 'Edital Ativo',
      accent: '#38bdf8',
      font: "'Anton', sans-serif",
      bg: '/assets/bg-gcm-parnaiba.webp',
      lockupAlign: 'left',
      lockupHtml: `<span style="font-size:8.5px;font-weight:900;letter-spacing:.16em;color:#38bdf8">SEGURANÇA MUNICIPAL</span><span style="font-family:'Anton',sans-serif;font-style:italic;font-size:29px;line-height:.92;color:#fff">GCM</span><span style="font-family:'Oswald',sans-serif;font-size:17px;letter-spacing:.08em;color:#7dd3fc">PARNAÍBA</span>`,
      salary: 'R$ 1.850 + gratificações',
      forecast: 'Prova oficial: 11/04/2027',
      subjects: 'Trânsito (CTB), Português, RLM, Informática, Regionais, Leg. Municipal, Constitucional e Penal'
    },
    'bnb-analista-bancario-2027': {
      title: 'Banco do Nordeste',
      badge: 'Pré-Edital · FGV',
      accent: '#fb923c',
      font: "'Cinzel', serif",
      bg: '/assets/bg-bnb.webp',
      lockupAlign: 'center',
      lockupHtml: `<span style="font-family:'Dancing Script',cursive;font-size:20px;line-height:1;color:#fdba74">Banco do</span><span style="font-family:'Cinzel',serif;font-weight:900;font-size:19px;letter-spacing:.1em;color:#fff">NORDESTE</span>`,
      salary: 'R$ 4.381,78 inicial',
      forecast: 'Edital previsto: 1º semestre de 2027 (FGV)',
      subjects: 'Conhecimentos Bancários, Português e Matemática / RLM'
    },
    'soon-inss': {
      title: 'INSS',
      badge: 'Em breve',
      accent: '#f59e0b',
      font: "'Cinzel', serif",
      bg: '/assets/bg-inss.webp',
      lockupAlign: 'center',
      lockupHtml: `<span style="font-family:'Playfair Display',serif;font-style:italic;font-size:13px;color:#fcd34d">Previdência</span><span style="font-family:'Cinzel',serif;font-weight:900;font-size:30px;letter-spacing:.12em;line-height:.98;color:#fff">INSS</span>`,
      salary: 'R$ 5.905,79 inicial',
      forecast: 'Previsão: 2026/2027',
      subjects: 'Seguridade Social, Português, Ética, Constitucional, Administrativo, RLM e Informática'
    },
    'soon-bb': {
      title: 'Banco do Brasil',
      badge: 'Em breve',
      accent: '#fde047',
      font: "'Montserrat', sans-serif",
      bg: '/assets/bg-bb.webp',
      lockupAlign: 'center',
      lockupHtml: `<span style="font-family:'Oswald',sans-serif;font-size:13px;letter-spacing:.2em;color:#fef08a">BANCO DO</span><span style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:24px;line-height:.95;color:#facc15">BRASIL</span>`,
      salary: 'R$ 5.436+ (com benefícios)',
      forecast: 'Previsão: 2026',
      subjects: 'Conhecimentos Bancários, Vendas e Negociação, Português, Mat. Financeira, TI e Inglês'
    },
    'soon-caixa': {
      title: 'Caixa Econômica',
      badge: 'Em breve',
      accent: '#60a5fa',
      font: "'Oswald', sans-serif",
      bg: '/assets/bg-caixa.webp',
      lockupAlign: 'left',
      lockupHtml: `<span style="font-family:'Montserrat',sans-serif;font-weight:900;font-size:25px;line-height:.95;color:#fff">CAIXA</span><span style="font-family:'Oswald',sans-serif;font-size:14px;letter-spacing:.18em;color:#60a5fa">ECONÔMICA</span>`,
      salary: 'R$ 5.575+ (com benefícios)',
      forecast: 'Previsão: 2026/2027',
      subjects: 'Conhecimentos Bancários, Atendimento, Português, Mat. Financeira, Probabilidade e TI'
    },
    'soon-petrobras': {
      title: 'Petrobras',
      badge: 'Em breve',
      accent: '#2dd4bf',
      font: "'Bebas Neue', sans-serif",
      bg: '/assets/bg-petrobras.svg',
      lockupAlign: 'center',
      lockupHtml: `<span style="font-size:8.5px;font-weight:800;letter-spacing:.16em;color:#5eead4">ENERGIA & CARREIRA</span><span style="font-family:'Bebas Neue',sans-serif;font-size:28px;letter-spacing:.09em;line-height:.95;color:#fff">PETROBRAS</span>`,
      salary: 'R$ 5.878 a R$ 13.800+',
      forecast: 'Previsão: 2026/2027',
      subjects: 'Português, Inglês, Matemática / RLM e Conhecimentos Específicos da Área'
    }
  };

  const COMING_SOON_OPPORTUNITIES = [
    { id: 'soon-inss', title: 'INSS · Técnico do Seguro Social', isPre: true },
    { id: 'soon-bb', title: 'Banco do Brasil · Escriturário', isPre: true },
    { id: 'soon-caixa', title: 'Caixa Econômica Federal', isPre: true },
    { id: 'soon-petrobras', title: 'Petrobras · Técnico / Analista', isPre: false }
  ];

  let oppCarouselTimer = null;
  let oppCarouselPausedUntil = 0;

  const CONTEST_SHORT_DESC = {
    'carreiras-bancarias-2026': 'Combo BNB, BB e Caixa · Escriturário / Técnico Bancário',
    'gcm-parnaiba-2026': 'Guarda Civil Municipal · Segurança e Trânsito Urbano',
    'soon-inss': 'INSS · Técnico do Seguro Social (Atendimento e Benefícios)',
    'soon-bb': 'Banco do Brasil · Escriturário (Agente Comercial e TI)',
    'soon-caixa': 'Caixa Econômica Federal · Técnico Bancário Novo',
    'bnb-analista-bancario-2027': 'Banco do Nordeste · Analista Bancário · FGV',
    'piracuruca-agente-transito-2027': 'Agente de Trânsito de Piracuruca · Fiscalização Viária',
    'soon-petrobras': 'Petrobras · Técnico e Analista de Operações'
  };

  function renderCompactFacts(facts, subjects) {
    if ($('#productFactsGrid')) {
      $('#productFactsGrid').replaceChildren(...facts.map(f => {
        const el = document.createElement('div');
        el.className = 'product-fact';
        el.innerHTML = `<span class="ico">${f.ico}</span><div style="min-width:0"><small>${f.label}</small><b>${f.value}</b></div>`;
        return el;
      }));
    }
    if ($('#productSubjectChips')) {
      $('#productSubjectChips').replaceChildren(...subjects.map(s => {
        const chip = document.createElement('span');
        chip.className = 'subject-chip';
        chip.textContent = s;
        return chip;
      }));
    }
  }

  function openOpportunityDetails(entry, isSoon = false) {
    const metaInfo = CONTEST_POSTER_META[entry.id] || {};
    if ($('#productHeroBg')) $('#productHeroBg').style.backgroundImage = `url('${metaInfo.bg || '/assets/bg-bb.webp'}')`;
    if (isSoon) {
      $('#productKicker').textContent = '⏳ Em breve';
      $('#productTitle').textContent = metaInfo.title || entry.title;
      $('#productMeta').textContent = CONTEST_SHORT_DESC[entry.id] || entry.title;
      const subjList = String(metaInfo.subjects || '').split(',').map(s => s.trim()).filter(Boolean);
      renderCompactFacts([
        { ico: '💰', label: 'Salário', value: metaInfo.salary || 'A definir' },
        { ico: '📅', label: 'Previsão', value: (metaInfo.forecast || '2026/2027').replace(/^Previsão:\s*/i, '') },
        { ico: '🏛️', label: 'Status', value: 'Em preparação' },
        { ico: '📝', label: 'Questões', value: 'Em breve' }
      ], subjList);
      if ($('#productStart')) {
        $('#productStart').disabled = true;
        $('#productStart').textContent = '🔒 Em breve no TurboQuest';
      }
      show('product');
      return;
    }
    selectProduct(entry.id, false).then(() => {
      renderProductDetails();
      if ($('#productStart')) {
        const eps = E.getProductState(state, entry.id);
        const started = Boolean((eps.done || 0) > 0 || (eps.campaignIndex || 0) > 0 || eps.activeSession);
        $('#productStart').disabled = false;
        $('#productStart').textContent = eps.activeSession ? '▶ Continuar missão pausada' : started ? '▶ Continuar de onde parei' : '⚡ Estudar →';
        let restartBtn = $('#productRestartPaused');
        if (eps.activeSession) {
          if (!restartBtn) {
            restartBtn = document.createElement('button');
            restartBtn.id = 'productRestartPaused';
            restartBtn.type = 'button';
            restartBtn.className = 'outline';
            restartBtn.style.cssText = 'width:100%;padding:11px;font-size:14px;margin-top:8px';
            restartBtn.textContent = '↺ Recomeçar a missão do zero';
            $('#productStart').after(restartBtn);
            restartBtn.addEventListener('click', () => {
              const ps2 = pState();
              ps2.activeSession = null;
              save();
              restartBtn.remove();
              $('#productStart').textContent = '▶ Continuar de onde parei';
              renderTrailMap();
              show('study');
            });
          }
        } else if (restartBtn) restartBtn.remove();
      }
      show('product');
    });
  }

  function makeContestCard(entry, isSoon = false, inStudyingNow = false) {
    const metaInfo = CONTEST_POSTER_META[entry.id] || {};
    const card = document.createElement('article');
    card.className = `product-card ${entry.mode === 'pre_edital' || entry.isPre ? 'is-pre' : 'is-pos'}${isSoon ? ' is-soon' : ''}`;
    card.style.setProperty('--accent', metaInfo.accent || '#3b82f6');
    card.style.setProperty('--poster-font', metaInfo.font || "'Montserrat', sans-serif");
    card.tabIndex = 0;

    const cardBg = document.createElement('div');
    cardBg.className = 'card-bg';
    cardBg.style.backgroundImage = `url('${metaInfo.bg || '/assets/bg-bb.webp'}')`;

    const top = document.createElement('div');
    top.className = 'card-top';
    const topRow = document.createElement('div');
    topRow.className = 'card-top-row';
    const badge = document.createElement('span');
    badge.className = `badge${isSoon ? ' soon' : ''}`;
    badge.textContent = metaInfo.badge || (isSoon ? 'Em breve' : entry.badge);
    topRow.append(badge);
    top.append(topRow);

    const lockup = document.createElement('div');
    lockup.className = `poster-lockup align-${metaInfo.lockupAlign || 'left'}`;
    lockup.innerHTML = `${metaInfo.lockupHtml || `<b>${metaInfo.title || entry.title}</b>`}<p class="poster-sub">${CONTEST_SHORT_DESC[entry.id] || entry.title}</p>`;

    const epsCard = !isSoon ? E.getProductState(state, entry.id) : null;
    const startedCard = Boolean(epsCard && ((epsCard.done || 0) > 0 || (epsCard.campaignIndex || 0) > 0 || epsCard.activeSession));
    const handleOpen = () => {
      sfx()?.click();
      if (inStudyingNow && !isSoon) selectProduct(entry.id, true);
      else openOpportunityDetails(entry, isSoon);
    };
    const handlePlay = handleOpen;

    if (isSoon) {
      const lockOv = document.createElement('div');
      lockOv.className = 'soon-lock-overlay';
      lockOv.setAttribute('aria-hidden', 'true');
      lockOv.innerHTML = '<span class="soon-lock-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span>';
      card.append(cardBg, top, lockOv, lockup);
    } else {
      const playOv = document.createElement('div');
      playOv.className = 'nf-play-center';
      const playBtn = document.createElement('button');
      playBtn.type = 'button';
      playBtn.className = 'nf-play-btn';
      playBtn.setAttribute('aria-label', `${startedCard ? 'Continuar' : 'Estudar'} ${metaInfo.title || entry.title}`);
      playBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:2px" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
      playBtn.addEventListener('click', e => {
        e.stopPropagation();
        handlePlay();
      });
      playOv.append(playBtn);
      card.append(cardBg, top, playOv, lockup);
    }

    card.addEventListener('click', handleOpen);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
    return card;
  }

  function scrollCarousel(trackId, dir) {
    const track = $(trackId);
    if (!track) return;
    oppCarouselPausedUntil = Date.now() + 7000;
    const firstCard = track.querySelector('.product-card');
    const step = (firstCard ? firstCard.getBoundingClientRect().width + 14 : 220) * dir;
    track.scrollBy({ left: step, behavior: 'smooth' });
  }

  function startOppCarouselAuto() {
    const track = $('#libraryCards');
    if (!track || oppCarouselTimer) return;
    const pause = () => { oppCarouselPausedUntil = Date.now() + 7000; };
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('pointerdown', pause);
    track.addEventListener('wheel', pause, { passive: true });
    oppCarouselTimer = setInterval(() => {
      if (document.hidden || !$('#home')?.classList.contains('active') || Date.now() < oppCarouselPausedUntil) return;
      const firstCard = track.querySelector('.product-card');
      if (!firstCard) return;
      const step = firstCard.getBoundingClientRect().width + 14;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 16;
      track.scrollTo?.({ left: atEnd ? 0 : track.scrollLeft + step, behavior: 'smooth' });
    }, 5200);
  }

  function renderHome() {
    if (!catalog) return;
    renderHud();
    if ($('#catalogSummary')) $('#catalogSummary').textContent = `${catalog.products.length} trilhas`;
    const activeCards = catalog.products.map(entry => makeContestCard(entry, false, false));
    const soonCards = COMING_SOON_OPPORTUNITIES.map(item => makeContestCard(item, true, false));
    $('#libraryCards').replaceChildren(...activeCards, ...soonCards);
    startOppCarouselAuto();

    const studyingEntries = catalog.products.filter(entry => {
      const eps = E.getProductState(state, entry.id);
      return Boolean((eps.done || 0) > 0 || (eps.campaignIndex || 0) > 0 || eps.activeSession);
    });
    if ($('#studyingNowWrap') && $('#studyingNowCards')) {
      $('#studyingNowWrap').hidden = studyingEntries.length === 0;
      if (studyingEntries.length) {
        $('#studyingNowCards').replaceChildren(...studyingEntries.map(entry => makeContestCard(entry, false, true)));
      }
    }

    const ps = pState();
    if ($('#available')) $('#available').textContent = bank.length || '—';
    if ($('#answered')) $('#answered').textContent = ps.done;
    if ($('#accuracy')) $('#accuracy').textContent = ps.done ? `${Math.round((ps.correct / ps.done) * 100)}%` : '—';

    const listEl = $('#activeMissionsList');
    if (listEl) {
      const pausedEntries = catalog.products.filter(entry => {
        const eps = E.getProductState(state, entry.id);
        return Boolean(eps.activeSession);
      });
      const missions = pausedEntries.length
        ? pausedEntries
        : [catalog.products.find(p => p.id === (activeProductId || catalog.defaultProductId)) || catalog.products[0]].filter(Boolean);

      listEl.replaceChildren(...missions.map((entry, idx) => {
        const eps = E.getProductState(state, entry.id);
        const ico = entry.id.includes('bancarias') ? '🏦' : entry.mode === 'pre_edital' ? '🛡️' : '🚨';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'continue-bar';
        if (idx === 0) btn.id = 'continueMissionBar';
        const metaInfo = CONTEST_POSTER_META[entry.id] || {};
        const pausedAt = eps.activeSession ? Math.min(eps.activeSession.queueIds?.length || 0, (eps.activeSession.at || 0) + 1) : 0;
        btn.innerHTML = `<b>${eps.activeSession ? `▶ Continuar ${escapeSvgTxt(metaInfo.title || entry.title)} · questão ${pausedAt}` : 'Continue sua missão'}</b><span class="continue-ico" aria-hidden="true">${ico}</span>`;
        btn.addEventListener('click', async () => {
          sfx()?.click();
          await selectProduct(entry.id, !eps.activeSession);
          if (eps.activeSession) resume();
        });
        if (eps.activeSession) {
          const wrap = document.createElement('div');
          wrap.style.cssText = 'display:flex;gap:8px;align-items:stretch';
          btn.style.flex = '1';
          const restartBtn = document.createElement('button');
          restartBtn.type = 'button';
          restartBtn.className = 'outline';
          restartBtn.textContent = '↺ Recomeçar';
          restartBtn.addEventListener('click', async () => {
            sfx()?.click();
            await selectProduct(entry.id, false);
            const ps2 = pState();
            ps2.activeSession = null;
            save();
            renderTrailMap();
            show('study');
            renderHome();
          });
          wrap.append(btn, restartBtn);
          return wrap;
        }
        return btn;
      }));
    }
  }

  function renderProductDetails() {
    if (!manifest) return;
    const metaInfo = CONTEST_POSTER_META[manifest.id] || {};
    if ($('#productHeroBg')) $('#productHeroBg').style.backgroundImage = `url('${metaInfo.bg || '/assets/bg-bb.webp'}')`;
    $('#productKicker').textContent = manifest.mode === 'pre_edital' ? '🛡️ Pré-Edital' : '🚨 Edital Ativo';
    $('#productTitle').textContent = metaInfo.title || manifest.title;
    $('#productMeta').textContent = CONTEST_SHORT_DESC[manifest.id] || manifest.title;
    const examDateText = manifest.exam?.examDate
      ? new Date(`${manifest.exam.examDate}T08:00:00`).toLocaleDateString('pt-BR')
      : (metaInfo.forecast || '2026/2027').replace(/^Previsão:\s*/i, '');
    const subjSet = [...new Set(manifest.roles.flatMap(r => r.subjects.map(s => s.name)))];
    renderCompactFacts([
      { ico: '💰', label: 'Salário', value: metaInfo.salary || 'Conforme edital' },
      { ico: '📅', label: manifest.exam?.examDate ? 'Data da prova' : 'Previsão', value: examDateText },
      { ico: '🏛️', label: 'Banca', value: manifest.exam?.board || 'A definir' },
      { ico: '📝', label: 'Questões', value: `${bank.length} questões` }
    ], subjSet);
  }

  function renderStudyHub() {
    if (!manifest) return;
    const ps = pState();
    if ($('#studyKicker')) $('#studyKicker').textContent = manifest.mode === 'pre_edital' ? 'Modo Pré-Edital · Base + Retenção' : `${manifest.exam.board} · Prova ${manifest.exam.examDate || ''}`;
    if ($('#studyTitle')) $('#studyTitle').textContent = manifest.title;

    if ($('#role')) {
      $('#role').replaceChildren(...manifest.roles.map(r => new Option(r.name, r.id)));
      $('#role').value = ps.role || manifest.roles[0]?.id || '';
    }
    if ($('#roleField')) $('#roleField').hidden = manifest.roles.length <= 1;

    const isPre = manifest.mode === 'pre_edital';
    if ($('#preEditalPanel')) $('#preEditalPanel').hidden = !isPre;
    if (isPre && $('#preEditalPanel')) {
      $('#routineMinutes').value = String(ps.routine?.minutesPerDay || 60);
      $('#routineDays').value = String(ps.routine?.daysPerWeek || 5);
      const layers = E.layerSummary(bank, ps, state, manifest);
      $('#layerProgressList').replaceChildren(...layers.map(layer => {
        const card = document.createElement('div');
        card.className = 'layer-card';
        const head = document.createElement('div');
        head.className = 'layer-head';
        const name = document.createElement('b');
        name.textContent = layer.name;
        const pct = Math.round(layer.progressRate * 100);
        const stat = document.createElement('span');
        stat.textContent = `${layer.consolidated}/${layer.totalTopics} tópicos consolidados (${layer.blindado} blindados)`;
        head.append(name, stat);
        const meter = document.createElement('div');
        meter.className = 'meter';
        const fill = document.createElement('i');
        fill.style.width = `${pct}%`;
        meter.append(fill);
        const desc = document.createElement('small');
        desc.className = 'quiet';
        desc.textContent = layer.description;
        card.append(head, meter, desc);
        return card;
      }));
    }

    const entry = catalog?.products?.find(p => p.id === activeProductId);
    const hasCanonical = Object.keys(state.canonical || {}).length > 0;
    const showBridge = !isPre && entry?.preEditalSource && hasCanonical;
    if ($('#bridgePanel')) $('#bridgePanel').hidden = !showBridge;
    if (showBridge && $('#bridgePanel')) {
      const bridge = E.computePostEditalBridge(state, manifest, taxonomy, bank, ps.role);
      $('#bridgeTitle').textContent = `Prontidão aproveitada do Pré-Edital: ${bridge.readinessPct}% da prova ponderada`;
      $('#bridgeSummary').textContent = `${bridge.dominated.length} tópicos já consolidados · ${bridge.inProgress.length} em construção · ${bridge.newLocal.length} tópicos inéditos/locais do edital (como Regionais de Parnaíba e Legislação Municipal).`;
      const topGaps = bridge.subjectGaps.slice(0, 3);
      $('#bridgeDetails').replaceChildren(...topGaps.map(g => {
        const row = document.createElement('div');
        row.className = 'layer-card';
        row.innerHTML = `<div class="layer-head"><b>${g.subject} (${g.points} pts na prova)</b><span>${g.topicsDominated}/${g.topicsTotal} tópicos dominados</span></div>`;
        return row;
      }));
    }

    const radar = E.computeStrategicRadar(manifest, taxonomy, bank, ps, state, ps.role || manifest.roles[0]?.id);
    const hasMultiBank = (manifest.roles || []).length > 1;
    if ($('#multiBankPanel')) {
      $('#multiBankPanel').hidden = !hasMultiBank;
      if (hasMultiBank) {
        const comp = E.computeMultiTargetComparison(manifest, taxonomy, bank, ps, state, ps.role || manifest.roles[0]?.id);
        $('#multiBankGrid').replaceChildren(...comp.map(item => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = `bank-card${item.isActive ? ' active' : ''}`;
          card.innerHTML = `<div class="bank-card-head"><b>${item.name}</b><span class="tag">${item.readinessPct}% pronto</span></div>` +
            `<div class="meter"><i style="width:${item.readinessPct}%"></i></div>` +
            `<small>${item.estimatedPct !== null ? `Acerto ponderado: ${item.estimatedPct}% · ` : ''}${item.totalQuestions}q · ${item.bankCount} no banco</small>` +
            `<small>Comum: ${item.commonDone}/${item.commonTotal}${item.exclTotal ? ` · Exclusivo: ${item.exclDone}/${item.exclTotal}` : ''}</small>` +
            (item.topSubject ? `<small><b>Maior peso:</b> ${item.topSubject}</small>` : '');
          card.addEventListener('click', () => {
            sfx()?.click();
            ps.role = item.id;
            save();
            renderStudyHub();
            toast(`Alvo alterado para ${item.name}`);
          });
          return card;
        }));
      }
    }

    const hasRadar = Boolean(radar.topTopics?.length && (radar.scoringLeverage || radar.researchSummary));
    if ($('#radarPanel')) $('#radarPanel').hidden = !hasRadar;
    if (hasRadar && $('#radarPanel')) {
      $('#radarKicker').textContent = `Raio-X ${radar.boardName} · Vantagem Estratégica`;
      $('#radarTitle').textContent = `${radar.counts.highYield} questões de alta incidência · ${radar.counts.traps} pegadinhas`;
      $('#radarSummary').textContent = radar.scoringLeverage || radar.researchSummary;
      $('#radarTopics').replaceChildren(...radar.topTopics.slice(0, 3).map(t => {
        const card = document.createElement('div');
        card.className = 'layer-card';
        card.innerHTML = `<div class="layer-head"><b>${t.label}<span class="tier-pill ${t.yieldTier === 'core' ? 'core' : ''}">${t.incidencePct}% incidência</span></b><span>${t.subject} · ${t.points} pts na prova</span></div>` +
          (t.classicTrap ? `<div class="trap-box"><b>Pegadinha típica:</b> ${t.classicTrap}</div>` : '');
        return card;
      }));
      $('#trainHighYield').disabled = radar.counts.highYield === 0;
      $('#trainTraps').disabled = radar.counts.traps === 0;
    }

    if ($('#startMock')) $('#startMock').textContent = `🏆 Simulado oficial (${manifest.exam.totalQuestions}q · ${manifest.exam.durationHours}h)`;
    if ($('#examCountdown')) {
      if (manifest.exam.examDate) {
        const daysLeft = Math.max(0, Math.ceil((new Date(`${manifest.exam.examDate}T08:00:00`).getTime() - Date.now()) / 86400000));
        $('#examCountdown').textContent = daysLeft > 0 ? `⏳ Faltam ${daysLeft} dias para a prova` : '🔥 Reta final da prova!';
      } else {
        $('#examCountdown').textContent = '🛡️ Trilha contínua';
      }
    }
    renderHud();
    renderTrailMap();
    renderSubjects();
    renderStats();
    renderResume();
  }

  function renderTrailMap() {
    const mapEl = $('#trailMap');
    if (!mapEl || !E.getCampaignPhaseState) return;
    const ps = pState();
    const role = $('#role')?.value || manifest?.roles?.[0]?.id || '';
    const phase = E.getCampaignPhaseState(bank, manifest, role, ps, state, viewPhaseIdx);
    if ($('#phaseTitle')) $('#phaseTitle').textContent = `🗺️ Fase ${phase.phaseNumber} · ${phase.phaseTitle}`;
    const hudNow = computePlayerHud();
    if ($('#trailHudStreak')) $('#trailHudStreak').textContent = `🔥 ${hudNow.streak}`;
    if ($('#trailHudCoins')) $('#trailHudCoins').textContent = `🪙 ${state.coins || 0}`;
    if ($('#trailHudShields')) $('#trailHudShields').textContent = `🛡️ ${state.shields || 0}`;
    if ($('#trailProgressText')) $('#trailProgressText').textContent = `${phase.completedMissions}/${phase.totalMissions} missões`;
    const avatarIcon = (E.AVATARS?.find(a => a.id === state.avatar)?.icon) || (activeProductId === 'gcm-parnaiba-2026' ? '🧑‍✈️' : '🏦');

    if ($('#blitzCount') && $('#blitzFill')) {
      const now = new Date();
      const dayOfWeek = (now.getDay() + 6) % 7;
      let qWeek = 0;
      for (let i = 0; i <= dayOfWeek; i++) {
        const k = E.localDay(Date.now() - i * 86400000);
        for (const p of Object.values(state.products || {})) qWeek += p?.days?.[k]?.done || 0;
      }
      const weekStartKey = E.localDay(Date.now() - dayOfWeek * 86400000);
      if (qWeek >= 25 && state.blitzClaimedWeek !== weekStartKey) {
        state.blitzClaimedWeek = weekStartKey;
        state.coins = (state.coins || 0) + 80;
        save();
        renderHud();
        sfx()?.chestOpen?.();
        sfx()?.burstConfetti(32);
        showOverlayFx('⚡ MISSÃO DA SEMANA! +80 🪙', 'gold');
      }
      const blitzVal = Math.min(25, qWeek);
      $('#blitzCount').textContent = blitzVal >= 25 ? '✓ Concluída! +80 🪙' : `${blitzVal} / 25 questões · +80 🪙`;
      $('#blitzFill').style.width = `${Math.min(100, Math.round((blitzVal / 25) * 100))}%`;
    }

    const missions = phase.allMissions || phase.missions || [];
    const activeMission = missions.find(x => x.status === 'active');
    const speechText = activeMission?.isBoss ? 'Hora do Chefão! 👑' : activeMission ? `${activeMission.title} te espera!` : 'Trilha dominada! 🌟';

    // Figurinos da coruja por cenário: cor do corpo + detalhe no SVG
    // (listras, gravata, colete) + objeto do cenário sobreposto.
    const OWL_OUTFITS = {
      guarda:      { body: '#1e40af', wing: '#172554', belly: '#334155', vest: '#0f172a', prop: '🔦' },
      presidiaria: { body: '#9ca3af', wing: '#6b7280', belly: '#e5e7eb', stripes: true, prop: '⛓️' },
      banqueira:   { body: '#1f2937', wing: '#030712', belly: '#f8fafc', tie: '#b91c1c', prop: '💼' },
      transito:    { body: '#d97706', wing: '#92400e', belly: '#fde68a', vest: '#facc15', prop: '🚦' },
      prf:         { body: '#1d4ed8', wing: '#1e3a8a', belly: '#fbbf24', vest: '#0f172a', prop: '🚔' },
      agente:      { body: '#0f766e', wing: '#134e4a', belly: '#fde68a', vest: '#facc15', prop: '🛑' }
    };
    function owlSvg(outfit) {
      const o = OWL_OUTFITS[outfit] || OWL_OUTFITS.guarda;
      const extra = o.stripes
        ? '<path d="M38 66 H82 M36 78 H84 M40 90 H80" stroke="#6b7280" stroke-width="5" stroke-linecap="round"/>'
        : o.tie
          ? `<path d="M60 62 L54 70 L60 96 L66 70 Z" fill="${o.tie}"/><circle cx="60" cy="62" r="4" fill="${o.tie}"/>`
          : o.vest
            ? `<path d="M40 58 L54 66 L54 100 L42 94 Z" fill="${o.vest}" opacity=".92"/><path d="M80 58 L66 66 L66 100 L78 94 Z" fill="${o.vest}" opacity=".92"/><path d="M41 76 L54 80 M79 76 L66 80" stroke="#e2e8f0" stroke-width="3"/>`
            : '';
      return `
        <svg class="owl-svg" viewBox="0 0 120 120">
          <g class="owl-body-anim">
            <ellipse cx="60" cy="68" rx="34" ry="38" fill="${o.body}"/>
            <path d="M30 42 L20 18 L46 34 Z" fill="${o.wing}"/><path d="M90 42 L100 18 L74 34 Z" fill="${o.wing}"/>
            <ellipse cx="60" cy="78" rx="22" ry="24" fill="${o.belly}"/>
            ${extra}
            <ellipse class="owl-wing-l" cx="27" cy="70" rx="11" ry="22" fill="${o.wing}"/>
            <ellipse class="owl-wing-r" cx="93" cy="70" rx="11" ry="22" fill="${o.wing}"/>
            <circle cx="46" cy="50" r="14" fill="#fff"/><circle cx="74" cy="50" r="14" fill="#fff"/>
            <circle cx="47" cy="50" r="7.5" fill="#0f172a"/><circle cx="73" cy="50" r="7.5" fill="#0f172a"/>
            <circle cx="49.5" cy="47" r="3" fill="#fff"/><circle cx="75.5" cy="47" r="3" fill="#fff"/>
            <rect class="owl-lid" x="32" y="36" width="28" height="28" rx="14" fill="${o.body}"/>
            <rect class="owl-lid" x="60" y="36" width="28" height="28" rx="14" fill="${o.body}"/>
            <path d="M54 57 L66 57 L60 67 Z" fill="#f59e0b"/>
            <path d="M44 104 L52 108 L40 110 Z" fill="#f59e0b"/><path d="M76 104 L68 108 L80 110 Z" fill="#f59e0b"/>
          </g>
        </svg>
        ${o.prop ? `<span class="owl-prop" aria-hidden="true">${o.prop}</span>` : ''}`;
    }
    const OWL_SPRITES = {
      guarda: '/assets/owl-guarda.png',
      prf: '/assets/owl-guarda.png',
      presidiaria: '/assets/owl-presidiaria.png',
      banqueira: '/assets/owl-banqueira.png',
      transito: '/assets/owl-transito.png',
      agente: '/assets/owl-transito.png'
    };
    // Folhas de poses por figurino (8 frames: idle, aceno, pulo, pouso,
    // andando, voando, cambalhota, comemorando). Figurinos sem folha
    // usam o sprite único até ganharem a sua.
    const OWL_POSE_SHEETS = {
      guarda: { src: '/assets/owl-guarda-poses.png', frames: 8 },
      prf: { src: '/assets/owl-guarda-poses.png', frames: 8 }
    };
    function setOwlPose(fig, frame) {
      const el = fig?.querySelector?.('.owl-pose');
      if (!el) return false;
      const frames = Number(el.dataset.frames || 8);
      el.style.backgroundPositionX = `${(frame / (frames - 1)) * 100}%`;
      el.dataset.frame = String(frame);
      return true;
    }
    function owlFigure(outfit) {
      const holder = document.createElement('span');
      holder.className = 'owl-figure';
      const shadow = document.createElement('span');
      shadow.className = 'owl-ground-shadow';
      shadow.setAttribute('aria-hidden', 'true');
      const idle = document.createElement('span');
      idle.className = 'owl-idle';
      const sheet = OWL_POSE_SHEETS[outfit];
      if (sheet) {
        const pose = document.createElement('span');
        pose.className = 'owl-pose';
        pose.dataset.frames = String(sheet.frames);
        pose.dataset.frame = '0';
        pose.style.backgroundImage = `url('${sheet.src}')`;
        idle.append(pose);
        holder.append(shadow, idle);
        return holder;
      }
      const img = document.createElement('img');
      img.className = 'owl-sprite';
      img.src = OWL_SPRITES[outfit] || OWL_SPRITES.guarda;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { idle.innerHTML = owlSvg(outfit); }, { once: true });
      idle.append(img);
      holder.append(shadow, idle);
      return holder;
    }
    function createInlineOwl(speech, outfit) {
      const wrap = document.createElement('div');
      wrap.className = 'trail-inline-owl';
      wrap.setAttribute('aria-hidden', 'true');
      wrap.append(owlFigure(outfit));
      if (speech) {
        const sp = document.createElement('div');
        sp.className = 'owl-speech';
        sp.textContent = speech;
        wrap.append(sp);
      }
      return wrap;
    }

    let justUnlockedFromIdx = null;
    let justUnlockedToIdx = null;
    if (typeof window.__tqWalkFrom === 'number' && typeof window.__tqWalkTo === 'number') {
      justUnlockedFromIdx = window.__tqWalkFrom;
      justUnlockedToIdx = window.__tqWalkTo;
      window.__tqWalkFrom = null;
      window.__tqWalkTo = null;
    }

    // Mundos temáticos por concurso: cada fase cicla cenários do tema
    // do produto (nunca cenário sem referência), com fundo realista
    // quando há imagem e figurino da coruja combinando com a cena.
    const W = (name, arch, top, mid, bot, acc, fx, outfit, img) => ({ name, arch, top, mid, bot, acc, fx, outfit, img: img || null });
    const THEME_WORLDS = {
      'gcm-parnaiba-2026': [
        W('Presídio Municipal', 'office', '#1a120b', '#7c2d12', '#140d08', '#fbbf24', ['🔐', '⛓️', '✨', '🗝️', '🌙'], 'presidiaria', '/assets/scene-presidio-presidiaria.webp'),
        W('Patrulha Noturna', 'office', '#050816', '#1e3a8a', '#070d1a', '#60a5fa', ['🚔', '🔦', '✨', '🌙', '⭐'], 'guarda', '/assets/scene-patrulha-noturna.webp'),
        W('Orla do Farol', 'pirate', '#082f49', '#0e7490', '#071926', '#fde047', ['🗼', '🌊', '✨', '⛵', '🐚'], 'guarda', '/assets/scene-orla-farol.webp'),
        W('Cruzamento Central', 'office', '#0b132b', '#334155', '#0b101b', '#facc15', ['🚦', '🚗', '✨', '🛑', '🚸'], 'transito', '/assets/scene-cruzamento.webp'),
        W('Portão do Presídio', 'office', '#1c1410', '#92400e', '#140d08', '#fb923c', ['🛡️', '🚔', '✨', '🔐', '🌇'], 'guarda', '/assets/scene-presidio-guarda.webp'),
        W('Escola Municipal', 'office', '#0b1f15', '#166534', '#08150e', '#4ade80', ['🏫', '📚', '✨', '🎒', '✏️'], 'guarda'),
        W('Centro da Cidade', 'office', '#0f172a', '#1e40af', '#0a101f', '#93c5fd', ['🏙️', '🚔', '✨', '🛍️', '💡'], 'guarda'),
        W('Posto de Fiscalização', 'office', '#171208', '#854d0e', '#120d06', '#fde047', ['🛑', '📋', '✨', '🚧', '🔦'], 'transito')
      ],
      'carreiras-bancarias-2026': [
        W('Cofre Central', 'office', '#071b18', '#065f46', '#061410', '#fbbf24', ['🔐', '💰', '✨', '🪙', '💎'], 'banqueira', '/assets/scene-cofre.webp'),
        W('Mansão do Banqueiro', 'castle', '#191026', '#5b21b6', '#110b1c', '#fcd34d', ['🏰', '🥂', '✨', '💎', '🌙'], 'banqueira', '/assets/scene-mansao.webp'),
        W('Agência Central', 'office', '#0b132b', '#1e3a8a', '#0f172a', '#60a5fa', ['🏦', '💼', '✨', '📊', '☕'], 'banqueira'),
        W('Bolsa de Valores', 'office', '#04150e', '#047857', '#061410', '#34d399', ['📈', '💹', '✨', '🪙', '📊'], 'banqueira'),
        W('Casa da Moeda', 'office', '#1a1405', '#854d0e', '#120d04', '#fde047', ['🪙', '💵', '✨', '🏛️', '🔐'], 'banqueira'),
        W('Banco Central', 'office', '#091428', '#1e3a8a', '#081020', '#fbbf24', ['🏛️', '💰', '✨', '📈', '🔐'], 'banqueira')
      ],
      'bnb-analista-bancario-2027': [
        W('Cofre do BNB', 'office', '#071b18', '#065f46', '#061410', '#fbbf24', ['🔐', '💰', '✨', '🪙', '🌵'], 'banqueira', '/assets/scene-cofre.webp'),
        W('Mansão do Sertão', 'castle', '#261404', '#92400e', '#170d06', '#fcd34d', ['🏰', '🌵', '✨', '☀️', '💎'], 'banqueira', '/assets/scene-mansao.webp'),
        W('Agência do Nordeste', 'office', '#0b1f2a', '#0e7490', '#08151c', '#67e8f9', ['🏦', '🌴', '✨', '📊', '☀️'], 'banqueira'),
        W('Crédito Rural', 'paradise', '#0c2214', '#15803d', '#0a160e', '#a3e635', ['🌾', '🚜', '✨', '🐄', '☀️'], 'banqueira'),
        W('Casa da Moeda', 'office', '#1a1405', '#854d0e', '#120d04', '#fde047', ['🪙', '💵', '✨', '🏛️', '🔐'], 'banqueira'),
        W('Bolsa de Valores', 'office', '#04150e', '#047857', '#061410', '#34d399', ['📈', '💹', '✨', '🪙', '📊'], 'banqueira')
      ],
      'prf-agente-administrativo-2026': [
        W('Rodovia Federal', 'office', '#0c1026', '#1e40af', '#0a0f1e', '#facc15', ['🛣️', '🚔', '✨', '🌙', '⭐'], 'prf', '/assets/scene-rodovia-prf.webp'),
        W('Posto da PRF', 'office', '#0b132b', '#1d4ed8', '#0a101f', '#93c5fd', ['🚔', '🛡️', '✨', '📋', '🔦'], 'prf'),
        W('Blitz na Estrada', 'office', '#171208', '#854d0e', '#120d06', '#fb923c', ['🚧', '🛑', '✨', '🔦', '🚗'], 'prf'),
        W('Ponte sobre o Rio', 'pirate', '#082f49', '#0369a1', '#071926', '#67e8f9', ['🌉', '🌊', '✨', '🚔', '🌙'], 'prf'),
        W('Cruzamento da BR', 'office', '#0f172a', '#334155', '#0b101b', '#facc15', ['🚦', '🚚', '✨', '🛑', '🛣️'], 'prf', '/assets/scene-cruzamento.webp'),
        W('Central de Operações', 'office', '#050816', '#312e81', '#070a18', '#a5b4fc', ['📡', '🖥️', '✨', '🚔', '🗺️'], 'prf')
      ],
      'piracuruca-agente-transito-2027': [
        W('Cruzamento Central', 'office', '#0b132b', '#334155', '#0b101b', '#facc15', ['🚦', '🚗', '✨', '🛑', '🚸'], 'agente', '/assets/scene-cruzamento.webp'),
        W('Avenida Principal', 'office', '#0f172a', '#1e40af', '#0a101f', '#93c5fd', ['🏙️', '🚗', '✨', '🛍️', '💡'], 'agente'),
        W('Rodovia de Acesso', 'office', '#0c1026', '#1e40af', '#0a0f1e', '#facc15', ['🛣️', '🚙', '✨', '🌙', '⭐'], 'agente', '/assets/scene-rodovia-prf.webp'),
        W('Sinalização da Cidade', 'office', '#171208', '#854d0e', '#120d06', '#fb923c', ['🪧', '🚧', '✨', '🛑', '📋'], 'agente'),
        W('Orla do Rio', 'pirate', '#082f49', '#0e7490', '#071926', '#67e8f9', ['🌊', '⛵', '✨', '🌴', '☀️'], 'agente'),
        W('Posto de Fiscalização', 'office', '#0b1f15', '#166534', '#08150e', '#4ade80', ['🛑', '📋', '✨', '🚧', '🔦'], 'agente')
      ]
    };
    const trailWorlds = THEME_WORLDS[activeProductId] || THEME_WORLDS['gcm-parnaiba-2026'];
    // Parallax profissional por mapa de profundidade (WebGL): a foto
    // é deslocada por pixel conforme a profundidade (perto = claro),
    // sem duplicar a cena. Só cena com depth map entra; as demais
    // ficam com fundo fotográfico estático e limpo. Para plugar um
    // novo cenário, basta adicionar a entrada aqui.
    const SCENE_DEPTH = {
      '/assets/scene-rodovia-prf.webp': '/assets/scene-rodovia-prf-depth.webp'
    };
    const depthReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    function buildWorldSceneSvg(w) {
      const a = w.acc, m = w.mid;
      let art = '';
      if (w.arch === 'desert' || w.arch === 'pyramid') {
        art = `<circle cx="315" cy="95" r="42" fill="${a}" opacity=".22"/><circle cx="315" cy="95" r="24" fill="${a}" opacity=".42"/>
          <path d="M0 440 Q120 380 240 430 T400 410 L400 620 L0 620 Z" fill="${m}" opacity=".5"/>
          <path d="M0 500 Q150 450 290 505 T400 485 L400 620 L0 620 Z" fill="#000" opacity=".28"/>
          ${w.arch === 'pyramid'
            ? `<polygon points="75,455 170,295 265,455" fill="${a}" opacity=".24"/><polygon points="225,465 305,335 385,465" fill="${a}" opacity=".16"/>`
            : `<path d="M62 455 L62 390 M62 420 Q46 420 46 402 M62 412 Q78 412 78 396" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".32"/>`}`;
      } else if (w.arch === 'moon' || w.arch === 'space') {
        art = `<circle cx="95" cy="110" r="36" fill="${a}" opacity=".22"/>
          <ellipse cx="95" cy="110" rx="64" ry="14" transform="rotate(-18 95 110)" fill="none" stroke="${a}" stroke-width="3" opacity=".38"/>
          <circle cx="320" cy="80" r="3" fill="#fff" opacity=".7"/><circle cx="240" cy="52" r="2" fill="#fff" opacity=".6"/><circle cx="48" cy="210" r="2.5" fill="#fff" opacity=".5"/>
          <path d="M0 485 Q130 445 250 480 T400 460 L400 620 L0 620 Z" fill="${m}" opacity=".45"/>
          <ellipse cx="115" cy="520" rx="44" ry="12" fill="#000" opacity=".3"/><ellipse cx="290" cy="535" rx="56" ry="15" fill="#000" opacity=".28"/>`;
      } else if (w.arch === 'volcano') {
        art = `<polygon points="45,510 175,260 225,260 355,510" fill="#111" opacity=".55"/>
          <path d="M180 260 Q200 285 220 260 L235 340 Q210 315 198 355 L178 310 Z" fill="${a}" opacity=".55"/>
          <circle cx="200" cy="220" r="46" fill="${a}" opacity=".18"/>
          <path d="M0 500 Q190 470 400 505 L400 620 L0 620 Z" fill="${a}" opacity=".22"/>`;
      } else if (w.arch === 'office' || w.arch === 'cyber' || w.arch === 'zombie') {
        art = `<circle cx="300" cy="100" r="38" fill="${a}" opacity=".18"/>
          <rect x="20" y="290" width="58" height="330" fill="#050814" opacity=".55"/>
          <rect x="92" y="235" width="70" height="385" fill="#080d1e" opacity=".62"/>
          <rect x="176" y="310" width="54" height="310" fill="#050814" opacity=".52"/>
          <rect x="244" y="210" width="78" height="410" fill="#090f24" opacity=".65"/>
          <rect x="334" y="280" width="60" height="340" fill="#050814" opacity=".55"/>
          <rect x="108" y="260" width="12" height="12" fill="${a}" opacity=".45"/><rect x="134" y="260" width="12" height="12" fill="${a}" opacity=".35"/>
          <rect x="260" y="240" width="14" height="14" fill="${a}" opacity=".45"/><rect x="290" y="275" width="14" height="14" fill="${a}" opacity=".38"/>`;
      } else if (w.arch === 'paradise' || w.arch === 'jungle' || w.arch === 'bamboo') {
        art = `<circle cx="290" cy="115" r="44" fill="${a}" opacity=".25"/>
          <path d="M0 470 Q110 435 230 468 T400 455 L400 620 L0 620 Z" fill="${m}" opacity=".45"/>
          <path d="M58 490 Q70 370 96 310" stroke="#041510" stroke-width="8" fill="none" opacity=".55"/>
          <path d="M96 310 Q45 290 25 322 M96 310 Q145 288 165 320 M96 310 Q95 260 65 275" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".36"/>`;
      } else if (w.arch === 'ocean' || w.arch === 'pirate') {
        art = `<circle cx="110" cy="105" r="34" fill="${a}" opacity=".2"/>
          <path d="M0 410 Q80 390 160 410 T320 410 T400 410 L400 620 L0 620 Z" fill="${m}" opacity=".42"/>
          <path d="M0 480 Q95 455 190 480 T380 480 T400 480 L400 620 L0 620 Z" fill="#000" opacity=".25"/>
          <circle cx="80" cy="300" r="8" fill="none" stroke="${a}" stroke-width="2" opacity=".45"/><circle cx="310" cy="240" r="11" fill="none" stroke="${a}" stroke-width="2" opacity=".38"/>`;
      } else {
        // castle, snow, crystal
        art = `<circle cx="295" cy="100" r="36" fill="${a}" opacity=".22"/>
          <polygon points="0,490 95,305 185,490" fill="${m}" opacity=".48"/>
          <polygon points="135,495 245,270 355,495" fill="${m}" opacity=".56"/>
          <polygon points="275,500 360,335 410,500" fill="${m}" opacity=".42"/>
          <polygon points="215,328 245,270 275,328" fill="${a}" opacity=".24"/>`;
      }
      return `<svg class="world-scene-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="wg-${w.arch}-${w.top.slice(1)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${w.top}"/><stop offset="52%" stop-color="${w.mid}"/><stop offset="100%" stop-color="${w.bot}"/>
        </linearGradient></defs>
        <rect width="400" height="620" fill="url(#wg-${w.arch}-${w.top.slice(1)})"/>
        ${art}
      </svg>`;
    }

    const phaseMap = new Map();
    for (const m of missions) {
      const pIdx = m.phaseIdx ?? Math.floor(m.globalIdx / 5);
      if (!phaseMap.has(pIdx)) phaseMap.set(pIdx, { title: m.phaseTitle || `Fase ${pIdx + 1}`, list: [] });
      phaseMap.get(pIdx).list.push(m);
    }

    const phaseBlocks = [];
    for (const [pIdx, pData] of phaseMap.entries()) {
      const world = trailWorlds[pIdx % trailWorlds.length];
      const block = document.createElement('div');
      block.className = 'trail-phase-block';
      block.style.background = world.bot;
      let depthEntry = null;
      if (world.img) {
        const bgImg = document.createElement('img');
        bgImg.className = 'world-scene-img';
        bgImg.src = world.img;
        bgImg.alt = '';
        bgImg.loading = 'lazy';
        bgImg.decoding = 'async';
        bgImg.setAttribute('aria-hidden', 'true');
        block.append(bgImg);
        // Canvas WebGL por cima da foto (fallback: a própria foto).
        if (SCENE_DEPTH[world.img] && !depthReduced) {
          const canvas = document.createElement('canvas');
          canvas.className = 'world-scene-canvas';
          canvas.setAttribute('aria-hidden', 'true');
          block.append(canvas);
          depthEntry = { block, canvas, imgSrc: world.img, depthSrc: SCENE_DEPTH[world.img], gl: null, ready: false, failed: false, cur: { x: 0, y: 0 }, pointer: { x: 0, y: 0 } };
        }
        const shade = document.createElement('div');
        shade.className = 'world-scene-shade';
        shade.setAttribute('aria-hidden', 'true');
        block.append(shade);
      } else {
        block.insertAdjacentHTML('afterbegin', buildWorldSceneSvg(world));
      }

      const fxLayer = document.createElement('div');
      fxLayer.className = 'world-fx-layer';
      fxLayer.setAttribute('aria-hidden', 'true');
      const elems = world.img ? [] : world.fx;
      const positions = [
        { left: '8%', top: '12%', cls: 'drift', dur: '14s', size: '24px' },
        { left: '82%', top: '18%', cls: 'twinkle', dur: '3.2s', size: '16px' },
        { left: '14%', top: '48%', cls: '', dur: '8.5s', size: '20px' },
        { left: '86%', top: '64%', cls: 'drift', dur: '17s', size: '22px' },
        { left: '18%', top: '84%', cls: 'twinkle', dur: '4.1s', size: '15px' }
      ];
      elems.forEach((sym, ei) => {
        const span = document.createElement('span');
        span.className = `world-elem ${positions[ei].cls}`;
        span.textContent = sym;
        span.style.cssText = `left:${positions[ei].left};top:${positions[ei].top};font-size:${positions[ei].size};animation-duration:${positions[ei].dur};animation-delay:${ei * 0.6}s`;
        fxLayer.append(span);
      });

      const banner = document.createElement('div');
      banner.style.textAlign = 'center';
      banner.innerHTML = `<span class="trail-phase-banner">🗺️ Fase ${pIdx + 1} · ${world.name} · ${pData.title}</span>`;

      const stage = document.createElement('div');
      stage.className = 'trail-stage';
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'trail-svg');
      svg.setAttribute('aria-hidden', 'true');

      const pathCol = document.createElement('div');
      pathCol.className = 'trail-path';
      for (let idx = 0; idx < pData.list.length; idx++) {
        const m = pData.list[idx];
        const mod = idx % 4;
        const row = document.createElement('div');
        row.className = `trail-node-row ${mod === 1 ? 'off-right' : mod === 3 ? 'off-left' : ''}`;
        if (m.status === 'done' && (m.stars > 0 || m.perfect)) {
          const starsEl = document.createElement('span');
          starsEl.className = `duo-stars${m.perfect ? ' is-perfect' : ''}`;
          starsEl.textContent = m.perfect ? '🌟 100%' : '⭐'.repeat(m.stars);
          row.append(starsEl);
        }
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.globalIdx = String(m.globalIdx);
        btn.className = `duo-node is-${m.status}${m.isBoss ? ' is-boss' : ''}`;
        btn.disabled = m.status === 'locked';
        const savedMission = pState().activeSession?.campaignMission;
        const isPausedHere = savedMission && savedMission.globalIdx === m.globalIdx;
        btn.innerHTML = `
          ${m.status === 'active' ? `<span class="duo-bubble">${isPausedHere ? 'CONTINUAR!' : 'COMEÇAR!'}</span>` : ''}
          <span class="duo-icon">${m.status === 'done' ? '✓' : m.status === 'locked' ? '🔒' : m.icon}</span>
        `;
        if (m.status !== 'locked') {
          btn.addEventListener('click', () => startTrailNode(m));
        }
        btn.title = `${m.title} · ${m.condLabel}`;
        const lbl = document.createElement('div');
        lbl.className = 'duo-label';
        const shortSubj = String(m.subject || '')
          .replace('Língua Portuguesa', 'Português')
          .replace('Raciocínio Lógico-Matemático', 'Raciocínio Lógico')
          .replace('Matemática Financeira e RLM', 'Mat. Financeira')
          .replace('Matemática e Raciocínio Lógico', 'Matemática')
          .replace('Conhecimentos Bancários', 'Bancários')
          .replace('Legislação de Trânsito', 'Trânsito')
          .replace('Direito Constitucional', 'Constitucional')
          .replace('Direito Administrativo', 'Administrativo')
          .replace('Direito Penal', 'Penal')
          .replace('Legislação Municipal', 'Leg. Municipal')
          .replace('Conhecimentos Regionais', 'Regionais')
          .replace('Tecnologia da Informação', 'Informática');
        lbl.innerHTML = `<b>${m.isBoss ? '👑 Chefão' : m.title}</b>${shortSubj ? `<small>${escapeSvgTxt(shortSubj)}</small>` : ''}`;
        row.append(btn, lbl);
        pathCol.append(row);
      }

      const hasActiveInPhase = pData.list.some(x => x.status === 'active');
      const inlineOwl = createInlineOwl(hasActiveInPhase ? speechText : '', world.outfit);

      stage.append(svg, inlineOwl, pathCol);
      block.append(fxLayer, banner, stage);
      phaseBlocks.push({ block, stage, svg, inlineOwl, list: pData.list, world, depthEntry });
    }
    mapEl.replaceChildren(...phaseBlocks.map(p => p.block));

    const reducedMotion = depthReduced;
    // Só anima (coruja, depth parallax) nas fases perto da tela.
    if (window.__tqTrailIO) window.__tqTrailIO.disconnect();
    if (window.__tqPxScroll) { window.removeEventListener('scroll', window.__tqPxScroll, true); window.__tqPxScroll = null; }
    const depthEntries = phaseBlocks.map(p => p.depthEntry).filter(Boolean);
    if (window.__tqDepthCleanup) window.__tqDepthCleanup();
    if (depthEntries.length && !reducedMotion) {
      // --- Depth-map parallax (WebGL) ---
      // Fragment shader: uv deslocada por (profundidade-0.5)*offset.
      // Perto (claro) anda mais, longe (escuro) anda menos: é o
      // efeito 3D dos apps profissionais, sem duplicar a cena.
      const VS = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
      const FS = [
        'precision mediump float;',
        'varying vec2 vUv;',
        'uniform sampler2D uImg;uniform sampler2D uDepth;',
        'uniform vec2 uOffset;uniform vec2 uCoverScale;uniform vec2 uCoverOff;',
        'void main(){',
        '  vec2 uv = vUv * uCoverScale + uCoverOff;',
        '  uv = (uv - 0.5) / 1.04 + 0.5;', // zoom de folga p/ borda nao vazar
        '  float d = texture2D(uDepth, uv).r;',
        '  vec2 duv = clamp(uv + (d - 0.5) * uOffset, 0.001, 0.999);',
        '  gl_FragColor = texture2D(uImg, duv);',
        '}'
      ].join('\n');
      const imgCache = new Map();
      const loadImg = src => {
        if (!imgCache.has(src)) {
          imgCache.set(src, new Promise((res, rej) => {
            const im = new Image();
            im.onload = () => res(im);
            im.onerror = rej;
            im.src = src;
          }));
        }
        return imgCache.get(src);
      };
      const compile = (gl, type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('shader');
        return sh;
      };
      const makeTex = (gl, im, unit) => {
        const tex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        return tex;
      };
      const initEntry = async e => {
        if (e.gl || e.failed || e.initPromise) return e.initPromise;
        e.initPromise = (async () => {
          try {
            const [img, depth] = await Promise.all([loadImg(e.imgSrc), loadImg(e.depthSrc)]);
            const gl = e.canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' })
              || e.canvas.getContext('experimental-webgl');
            if (!gl) throw new Error('sem webgl');
            const prog = gl.createProgram();
            gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
            gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
            gl.linkProgram(prog);
            if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
            gl.useProgram(prog);
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
            const loc = gl.getAttribLocation(prog, 'p');
            gl.enableVertexAttribArray(loc);
            gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
            gl.uniform1i(gl.getUniformLocation(prog, 'uImg'), 0);
            gl.uniform1i(gl.getUniformLocation(prog, 'uDepth'), 1);
            makeTex(gl, img, 0);
            makeTex(gl, depth, 1);
            e.gl = gl;
            e.prog = prog;
            e.imgAspect = img.naturalWidth / img.naturalHeight;
            e.uOffset = gl.getUniformLocation(prog, 'uOffset');
            e.uCoverScale = gl.getUniformLocation(prog, 'uCoverScale');
            e.uCoverOff = gl.getUniformLocation(prog, 'uCoverOff');
            e.ready = true;
            e.canvas.classList.add('is-on');
          } catch (err) {
            e.failed = true;
            e.canvas.remove(); // fallback: foto estática limpa
          } finally {
            e.initPromise = null;
          }
        })();
        return e.initPromise;
      };
      const teardownEntry = e => {
        if (!e.gl) return;
        try { e.gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch (err) { /* ok */ }
        e.gl = null;
        e.ready = false;
        e.canvas.classList.remove('is-on');
      };
      // Inclinação leve por toque/mouse sobre a fase.
      const onPointer = ev => {
        for (const e of depthEntries) {
          if (!e.block.classList.contains('is-live')) continue;
          const r = e.block.getBoundingClientRect();
          if (ev.clientY < r.top || ev.clientY > r.bottom) { e.pointer.x = 0; e.pointer.y = 0; continue; }
          e.pointer.x = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width) * 2 - 1));
          e.pointer.y = Math.max(-1, Math.min(1, ((ev.clientY - r.top) / r.height) * 2 - 1));
        }
      };
      window.addEventListener('pointermove', onPointer, { passive: true });
      let rafId = null;
      const renderLoop = () => {
        rafId = null;
        if (document.hidden) return;
        const vh = window.innerHeight || 800;
        let anyLive = false;
        for (const e of depthEntries) {
          if (!e.block.classList.contains('is-live') || e.failed) continue;
          anyLive = true;
          if (!e.ready) { initEntry(e); continue; }
          const r = e.block.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const cw = Math.min(720, Math.round(r.width * dpr));
          const ch = Math.round(cw * r.height / r.width);
          if (e.canvas.width !== cw || e.canvas.height !== ch) { e.canvas.width = cw; e.canvas.height = ch; }
          const gl = e.gl;
          gl.viewport(0, 0, cw, ch);
          // Progresso da fase na viewport: -1 (embaixo) .. 1 (em cima)
          const prog = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
          const tx = e.pointer.x * 0.012;
          const ty = prog * 0.02 + e.pointer.y * 0.006;
          e.cur.x += (tx - e.cur.x) * 0.08; // suavização profissional
          e.cur.y += (ty - e.cur.y) * 0.08;
          // object-fit: cover, object-position center 30%
          const ca = cw / ch, ia = e.imgAspect || 0.5625;
          let sx = 1, sy = 1;
          if (ca > ia) sy = ia / ca; else sx = ca / ia;
          gl.uniform2f(e.uCoverScale, sx, sy);
          gl.uniform2f(e.uCoverOff, (1 - sx) / 2, (1 - sy) * 0.7);
          gl.uniform2f(e.uOffset, e.cur.x, -e.cur.y);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        if (anyLive) rafId = requestAnimationFrame(renderLoop);
      };
      const kick = () => { if (!rafId) rafId = requestAnimationFrame(renderLoop); };
      window.__tqDepthCleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointer);
        depthEntries.forEach(teardownEntry);
        window.__tqDepthCleanup = null;
      };
      window.__tqDepthKick = kick;
      window.__tqDepthTeardown = teardownEntry;
      kick();
    }
    if ('IntersectionObserver' in window && !reducedMotion) {
      window.__tqTrailIO = new IntersectionObserver(entries => {
        for (const e of entries) {
          e.target.classList.toggle('is-live', e.isIntersecting);
          const de = depthEntries.find(d => d.block === e.target);
          if (de && !e.isIntersecting && window.__tqDepthTeardown) window.__tqDepthTeardown(de);
        }
        if (window.__tqDepthKick) window.__tqDepthKick();
      }, { rootMargin: '240px 0px' });
      phaseBlocks.forEach(p => window.__tqTrailIO.observe(p.block));
    } else {
      phaseBlocks.forEach(p => p.block.classList.add('is-live'));
      if (window.__tqDepthKick) window.__tqDepthKick();
    }
    // Gestos ocasionais da coruja ociosa (aceno, giro, saltinho) só
    // nas fases visíveis, em intervalos irregulares.
    if (window.__tqOwlGestureTimer) clearInterval(window.__tqOwlGestureTimer);
    if (!reducedMotion) {
      window.__tqOwlGestureTimer = setInterval(() => {
        if (document.hidden) return;
        const live = mapEl.querySelectorAll('.trail-phase-block.is-live .trail-inline-owl .owl-figure');
        if (!live.length) return;
        const fig = live[Math.floor(Math.random() * live.length)];
        if (fig.classList.contains('gesturing')) return;
        if (fig.querySelector('.owl-pose')) {
          // Coruja por poses: aceno, pulinho ou comemoração trocando frame.
          const seqs = [[1, 1, 0], [2, 3, 0], [7, 7, 0], [4, 0]];
          const seq = seqs[Math.floor(Math.random() * seqs.length)];
          fig.classList.add('gesturing');
          seq.forEach((f, i) => setTimeout(() => setOwlPose(fig, f), i * 420));
          setTimeout(() => { setOwlPose(fig, 0); fig.classList.remove('gesturing'); }, seq.length * 420 + 200);
          return;
        }
        const gesture = ['gesture-wave', 'gesture-spin', 'gesture-hop'][Math.floor(Math.random() * 3)];
        fig.classList.add('gesturing', gesture);
        setTimeout(() => fig.classList.remove('gesturing', gesture), 1300);
      }, 4200);
    }
    requestAnimationFrame(() => {
      const segPaths = new Map(); // globalIdx de origem -> {d, stage, world}
      for (const p of phaseBlocks) {
        const sRect = p.stage.getBoundingClientRect();
        if (!sRect.width || !sRect.height) continue;
        const nodes = [...p.stage.querySelectorAll('.duo-node')];
        const pts = nodes.map(btn => {
          const r = btn.getBoundingClientRect();
          return { x: r.left - sRect.left + r.width / 2, y: r.top - sRect.top + r.height / 2 };
        });
        p.svg.setAttribute('viewBox', `0 0 ${sRect.width} ${sRect.height}`);
        p.svg.style.width = `${sRect.width}px`;
        p.svg.style.height = `${sRect.height}px`;
        let paths = '';
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i], b = pts[i + 1], midY = (a.y + b.y) / 2;
          const d = `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
          segPaths.set(p.list[i].globalIdx, { d, a, b, stage: p.stage, world: p.world, svg: p.svg });
          const from = p.list[i]?.status, to = p.list[i + 1]?.status;
          if (to === 'done' || (from === 'done' && to === 'locked')) {
            // Concluído: dourado brilhando (halo + núcleo).
            paths += `<path d="${d}" fill="none" stroke="#f59e0b" stroke-width="17" stroke-linecap="round" opacity=".30"/>`
              + `<path class="seg-done" d="${d}" fill="none" stroke="#fcd34d" stroke-width="9" stroke-linecap="round" stroke-dasharray="0.1 16"/>`;
          } else if (from === 'done' && to === 'active') {
            // Até a missão atual: pontinhos dourados pulsando em sequência.
            paths += `<path d="${d}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 16" opacity=".5"/>`
              + `<path class="seg-next" d="${d}" fill="none" stroke="#fde047" stroke-width="10" stroke-linecap="round" stroke-dasharray="0.1 16"/>`;
          } else {
            paths += `<path d="${d}" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 16" opacity=".45"/>`;
          }
        }
        p.svg.innerHTML = paths;
        // Coruja pequena junto ao nó ativo da fase (ou na fronteira
        // concluído/bloqueado), do lado oposto ao deslocamento do nó.
        let anchorIdx = p.list.findIndex(x => x.status === 'active');
        if (anchorIdx < 0) {
          const lastDone = p.list.map(x => x.status).lastIndexOf('done');
          anchorIdx = lastDone >= 0 ? lastDone : 0;
        }
        if (pts[anchorIdx]) {
          const pt = pts[anchorIdx];
          const side = pt.x <= sRect.width / 2 ? 1 : -1;
          const owlX = Math.max(52, Math.min(sRect.width - 52, pt.x + side * 104));
          p.inlineOwl.style.left = `${owlX}px`;
          p.inlineOwl.style.top = `${pt.y}px`;
          p.inlineOwl.dataset.anchorIdx = String(p.list[anchorIdx].globalIdx);
        }
      }
      if ($('#study')?.classList.contains('active')) {
        if (justUnlockedFromIdx !== null && justUnlockedToIdx !== null) {
          const toBtn = mapEl.querySelector(`.duo-node[data-global-idx="${justUnlockedToIdx}"]`);
          const seg = segPaths.get(justUnlockedFromIdx);
          const glowNew = () => { toBtn?.classList.add('just-unlocked'); setTimeout(() => toBtn?.classList.remove('just-unlocked'), 1600); };
          if (!reducedMotion && seg && toBtn && seg.stage === toBtn.closest('.trail-stage')) {
            // Travessia: pontinhos acendem em sequência e a coruja
            // atravessa andando, voando ou de cambalhota (alterna por missão).
            const mode = ['hop', 'fly', 'flip'][justUnlockedToIdx % 3];
            const lit = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            lit.setAttribute('d', seg.d);
            lit.setAttribute('class', 'seg-walk-lit');
            seg.svg.append(lit);
            const len = lit.getTotalLength ? lit.getTotalLength() : 0;
            if (len) {
              lit.style.strokeDasharray = `0.1 16`;
              lit.style.strokeDashoffset = String(len);
            }
            const wfigPose = Boolean(OWL_POSE_SHEETS[seg.world?.outfit]);
            const walker = document.createElement('div');
            walker.className = `trail-walker-owl walk-${mode}`;
            walker.setAttribute('aria-hidden', 'true');
            walker.append(owlFigure(seg.world?.outfit));
            walker.style.left = `${seg.a.x}px`;
            walker.style.top = `${seg.a.y}px`;
            seg.stage.append(walker);
            const inlineOwl = seg.stage.querySelector('.trail-inline-owl');
            if (inlineOwl) inlineOwl.style.opacity = '0';
            const DURATION = 1250;
            const t0 = performance.now();
            let lastSpark = 0;
            const step = now => {
              const t = Math.min(1, (now - t0) / DURATION);
              const ease = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
              const pt = len && lit.getPointAtLength
                ? lit.getPointAtLength(len * ease)
                : { x: seg.a.x + (seg.b.x - seg.a.x) * ease, y: seg.a.y + (seg.b.y - seg.a.y) * ease };
              let lift = 0, rot = 0;
              if (mode === 'hop') lift = Math.abs(Math.sin(t * Math.PI * 3)) * 16;
              else if (mode === 'fly') lift = Math.sin(t * Math.PI) * 44;
              else { lift = Math.sin(t * Math.PI) * 30; rot = wfigPose ? Math.sin(t * Math.PI) * -14 : ease * 360; }
              walker.style.left = `${pt.x}px`;
              walker.style.top = `${pt.y - lift}px`;
              walker.style.transform = `translate(-50%,-88%) rotate(${rot}deg)`;
              const wfig = walker.querySelector('.owl-figure');
              if (wfig?.querySelector('.owl-pose')) {
                const frame = mode === 'fly' ? 5
                  : mode === 'flip' ? (t < .3 ? 2 : t < .72 ? 6 : 3)
                  : (Math.floor(t * 6) % 2 ? 4 : 2);
                setOwlPose(wfig, frame);
              }
              const idleEl = walker.querySelector('.owl-idle');
              if (idleEl) {
                let sx = 1, sy = 1;
                if (mode === 'hop') { const ph = Math.abs(Math.sin(t * Math.PI * 3)); sy = 0.9 + ph * 0.16; sx = 1.08 - ph * 0.1; }
                else if (mode === 'fly') { sy = 1.06; sx = 0.96; }
                else { sy = 1 + Math.sin(t * Math.PI) * 0.05; sx = 2 - sy; }
                idleEl.style.transform = `scale(${sx.toFixed(3)},${sy.toFixed(3)})`;
              }
              const shEl = walker.querySelector('.owl-ground-shadow');
              if (shEl) { const k = Math.max(.45, 1 - lift / 90); shEl.style.transform = `translateX(-50%) scaleX(${k.toFixed(3)})`; shEl.style.opacity = String(0.55 * k); }
              if (len) lit.style.strokeDashoffset = String(len * (1 - ease));
              if (now - lastSpark > 90 && t < 1) {
                lastSpark = now;
                const sp = document.createElement('span');
                sp.className = 'trail-sparkle';
                sp.textContent = '✨';
                sp.style.left = `${pt.x + (Math.random() * 26 - 13)}px`;
                sp.style.top = `${pt.y - lift + (Math.random() * 18 - 9)}px`;
                seg.stage.append(sp);
                setTimeout(() => sp.remove(), 750);
              }
              if (t < 1) requestAnimationFrame(step);
              else {
                walker.remove();
                lit.remove();
                if (inlineOwl) {
                  inlineOwl.style.opacity = '';
                  const ifig = inlineOwl.querySelector('.owl-figure');
                  if (ifig?.querySelector('.owl-pose')) {
                    setOwlPose(ifig, 3);
                    setTimeout(() => setOwlPose(ifig, 7), 260);
                    setTimeout(() => setOwlPose(ifig, 0), 1250);
                  }
                }
                glowNew();
                sfx()?.chestOpen?.();
              }
            };
            requestAnimationFrame(step);
          } else {
            // Fases diferentes ou movimento reduzido: só o brilho do nó novo.
            glowNew();
          }
        }
        const activeBtn = mapEl.querySelector('.duo-node.is-active');
        if (activeBtn) activeBtn.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  // Folha de escolha da missão pausada: continuar de onde parou ou
  // recomeçar do zero (o histórico de questões respondidas é mantido).
  function showMissionChoice(mission, isBonus) {
    document.querySelector('.mission-choice-overlay')?.remove();
    const saved = pState().activeSession;
    const total = saved?.queueIds?.length || mission.questions?.length || 0;
    const atQ = Math.min(total, (saved?.at || 0) + 1);
    const ov = document.createElement('div');
    ov.className = 'mission-choice-overlay';
    ov.innerHTML = `
      <div class="mission-choice-card" role="dialog" aria-modal="true">
        <b>${escapeSvgTxt(mission.title || 'Missão')}</b>
        <p>Missão pausada na questão ${atQ} de ${total}. Como você quer seguir?</p>
        <button class="blue" id="mcContinue" type="button">⚡ Continuar de onde parei</button>
        <button class="outline" id="mcRestart" type="button">↺ Recomeçar do zero</button>
        <button class="mission-choice-cancel" id="mcCancel" type="button">Cancelar</button>
      </div>`;
    document.body.appendChild(ov);
    const close = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    ov.querySelector('#mcCancel').addEventListener('click', () => { sfx()?.click(); close(); });
    ov.querySelector('#mcContinue').addEventListener('click', () => { sfx()?.click(); close(); resume(); });
    ov.querySelector('#mcRestart').addEventListener('click', () => {
      sfx()?.click();
      close();
      const ps = pState();
      ps.activeSession = null;
      save();
      renderResume();
      startTrailNode(mission, isBonus);
    });
  }

  function startTrailNode(mission, isBonus = false) {
    if (!bank.length) return toast('Banco ainda carregando.');
    // Missão pausada: o aluno escolhe continuar de onde parou ou
    // recomeçar do zero.
    const saved = pState().activeSession;
    if (saved?.campaignMission && saved.campaignMission.globalIdx === mission.globalIdx && Boolean(saved.isBonus) === Boolean(isBonus)) {
      showMissionChoice(mission, isBonus);
      return;
    }
    if (saved && !confirm('Há uma missão pausada. Iniciar outra encerrará a anterior. Continuar?')) return;
    const qs = isBonus ? mission.bonusQuestions : mission.questions;
    if (!qs?.length) return toast('Sem questões suficientes para esta missão.');
    queue = qs;
    beginSession(0, isBonus ? 'campaign_bonus' : 'campaign', {
      campaignMission: mission,
      isBonus,
      bossHp: (!isBonus && mission.isBoss) ? 100 : undefined,
      lives: 3
    });
  }

  function renderStats() {
    const ps = pState();
    const goal = dailyGoal();
    const day = today();
    if ($('#answered')) $('#answered').textContent = ps.done;
    if ($('#accuracy')) $('#accuracy').textContent = ps.done ? `${Math.round((ps.correct / ps.done) * 100)}%` : '—';
    if ($('#dailyCount')) $('#dailyCount').textContent = `${Math.min(goal, day.done)} / ${goal}`;
    if ($('#dailyBar')) $('#dailyBar').style.width = `${Math.min(100, (day.done / goal) * 100)}%`;
    if ($('#dailyNote')) $('#dailyNote').textContent = day.done >= goal
      ? 'Meta de hoje concluída. Mantenha a constância sem exagerar no ritmo.'
      : day.done ? `Faltam ${goal - day.done} questões para sua meta de hoje.` : 'Comece com uma sessão curta ou leia a base rápida do tópico.';

    const ctx = E.achievementContext(state);
    const upcoming = E.ACHIEVEMENTS.find(award => !state.achievements?.[award.id]);
    if ($('#nextMilestone')) $('#nextMilestone').textContent = upcoming
      ? `Próximo marco: ${upcoming.title} · ${Math.min(upcoming.target, upcoming.value(ctx))}/${upcoming.target}`
      : 'Todos os marcos atuais completos.';
    renderReviewCount();
  }

  function renderReviewCount() {
    if (!$('#reviewCount')) return;
    const ps = pState();
    const role = $('#role')?.value || manifest?.roles?.[0]?.id || '';
    const errors = E.reviewQueue(bank, ps, role, 'wrong', Infinity).length;
    const doubts = E.reviewQueue(bank, ps, role, 'hard', Infinity).length;
    $('#reviewCount').textContent = errors || doubts
      ? `${errors} ${errors === 1 ? 'erro' : 'erros'} · ${doubts} ${doubts === 1 ? 'dúvida' : 'dúvidas'} disponíveis para revisão voluntária.`
      : 'Quando você errar ou marcar dúvida, a questão aparecerá aqui para revisão imediata ou espaçada.';
    if ($('#reviewNow') && $('#reviewKind')) $('#reviewNow').disabled = !E.reviewQueue(bank, ps, role, $('#reviewKind').value, 1).length;
  }

  function renderSubjects() {
    if (!$('#subject')) return;
    const role = $('#role')?.value || '', previous = $('#subject').value;
    const official = manifest?.roles?.find(item => item.id === role)?.subjects.map(item => item.name);
    const subjects = [...new Set(bank.filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (!official || official.includes(q.subject))).map(q => q.subject))].sort();
    $('#subject').replaceChildren(new Option('Todas as disciplinas', ''), ...subjects.map(s => new Option(s, s)));
    if (subjects.includes(previous)) $('#subject').value = previous;
    renderTopics();
  }

  function renderTopics() {
    if (!$('#topic') || !$('#subject')) return;
    const role = $('#role')?.value || '', subject = $('#subject').value, previous = $('#topic').value;
    const official = manifest?.roles?.find(item => item.id === role)?.subjects.map(item => item.name);
    const topics = [...new Set(bank.filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (!official || official.includes(q.subject)) && (!subject || q.subject === subject)).map(q => q.topic))].sort();
    $('#topic').replaceChildren(new Option('Todos os tópicos', ''), ...topics.map(t => new Option(t, t)));
    if (topics.includes(previous)) $('#topic').value = previous;
  }

  function filtered() {
    const role = $('#role').value, subject = $('#subject').value, topic = $('#topic').value, difficulty = $('#difficulty').value;
    const focus = $('#strategicFocus')?.value || '';
    const ps = pState();
    const favs = state.favorites || {};
    const official = manifest?.roles?.find(item => item.id === role)?.subjects.map(item => item.name);
    return bank.filter(q => {
      if (role && q.roles?.length && !q.roles.includes(role)) return false;
      if (official && !official.includes(q.subject)) return false;
      if (subject && q.subject !== subject) return false;
      if (topic && q.topic !== topic) return false;
      if (difficulty && q.difficulty !== difficulty) return false;
      if (!focus) return true;
      if (focus === 'unseen') return !(ps.records?.[q.id]?.attempts > 0);
      if (focus === 'wrong') return (ps.records?.[q.id]?.wrong > 0 || ps.records?.[q.id]?.lastOutcome === 'wrong');
      if (focus === 'favorites') return Boolean(favs[q.id]);
      if (focus === 'high_yield') return Boolean(q.highYield);
      if (focus === 'traps') return Boolean(q.isTrap || q.shortcut?.type === 'ATENÇÃO');
      return true;
    });
  }

  function renderResume() {
    const saved = pState().activeSession;
    if ($('#resumePanel')) $('#resumePanel').hidden = !saved || !!session;
  }

  function renderTheoryCardContent(topicMeta) {
    if (!topicMeta) return '<p class="quiet">Cartão de base ainda não cadastrado para este tópico.</p>';
    const rules = (topicMeta.keyRules || []).map(r => `<li>${r}</li>`).join('');
    return `<h4>Base rápida · ${topicMeta.label}</h4><p>${topicMeta.summary}</p><ul>${rules}</ul>${topicMeta.watchOut ? `<div class="theory-watch"><b>Pegadinha clássica:</b> ${topicMeta.watchOut}</div>` : ''}`;
  }

  function renderFlashcard() {
    const topics = taxonomy?.questionTopics || [];
    if (!topics.length || !$('#fcFront')) return;
    const t = topics[((flashcardIdx % topics.length) + topics.length) % topics.length];
    $('#fcTag').textContent = `${t.subject} · ${flashcardIdx % topics.length + 1}/${topics.length} (toque para virar)`;
    $('#fcFront').textContent = t.label;
    const rule = (t.keyRules || [])[0] || t.summary || '';
    const trap = t.watchOut ? `💣 Pegadinha: ${t.watchOut}` : '';
    $('#fcBack').innerHTML = `${formatBoardHtml(rule, false)}${trap ? `<br><br><span style="color:#fde68a">${formatBoardHtml(trap, false)}</span>` : ''}`;
    $('#fcBack').hidden = !flashcardFlipped;
  }

  function openTheoryHub() {
    const topics = taxonomy?.questionTopics || [];
    flashcardIdx = 0;
    flashcardFlipped = false;
    renderFlashcard();
    $('#theoryList').replaceChildren(...topics.map(t => {
      const card = document.createElement('div');
      card.className = 'theory-card';
      card.innerHTML = `<div class="kicker">${t.subject}${t.layer ? ` · Camada ${t.layer}` : ''}</div>` + renderTheoryCardContent(t);
      return card;
    }));
    show('theoryHub');
  }

  function persistSession() {
    if (!session) return;
    const ps = pState();
    ps.activeSession = {
      queueIds: queue.map(q => q.id), at, minutes: session.minutes, kind: session.kind,
      lives: session.lives || 0, livesLeft: session.livesLeft || 0, bossHp: session.bossHp,
      campaignMission: session.campaignMission ? {
        globalIdx: session.campaignMission.globalIdx,
        title: session.campaignMission.title,
        isBoss: session.campaignMission.isBoss,
        isMidChest: session.campaignMission.isMidChest,
        rewardCoins: session.campaignMission.rewardCoins,
        bonusDone: session.campaignMission.bonusDone,
        bonusQuestionIds: (session.campaignMission.bonusQuestions || []).map(q => q.id)
      } : null,
      isBonus: Boolean(session.isBonus), shuffleSeed: session.shuffleSeed || 0,
      sessionMs, questionMs, result: sessionResult, answeredIndex: selectedAnswer,
      confidenceSaved, causeSaved, role: ps.role
    };
    save();
    renderResume();
  }

  function examBudgetMs() {
    if (!session) return 0;
    if (session.minutes) return session.minutes * 60000;
    return (queue.length || 10) * 90000;
  }

  function renderSessionCountdown() {
    if (!session || !$('#sessionClock')) return;
    if (noTimerMode) {
      $('#sessionClock').hidden = true;
      return;
    }
    const budget = examBudgetMs();
    const remaining = Math.max(0, budget - sessionMs);
    $('#sessionClock').hidden = false;
    $('#sessionClock').className = `tag ${remaining <= budget * 0.2 ? 'warn' : ''}`;
    $('#sessionClock').textContent = `⏳ Prova: ${E.formatClock(remaining)}`;
    if ((session.minutes || remaining <= 0) && remaining <= 0) finish(true);
  }

  function tick() {
    if (!session || document.hidden || frozenQ || answered) { lastTick = performance.now(); return; }
    const now = performance.now(), delta = Math.max(0, now - lastTick); lastTick = now;
    sessionMs += delta;
    pState().totalStudyMs += delta;
    questionMs += delta;
    if (Math.floor(sessionMs / 15000) !== Math.floor((sessionMs - delta) / 15000)) persistSession();
    $('#questionClock').textContent = E.formatClock(questionMs);
    renderSessionCountdown();
  }

  function renderPowerupBar() {
    const pups = state.powerups || {};
    if ($('#fiftyEmojiBtn')) $('#fiftyEmojiBtn').disabled = answered || !(pups.fifty > 0);
    if ($('#hintEmojiBtn')) {
      const q = queue[at];
      const tMeta = q ? taxonomy?.questionTopics?.find(t => t.id === q.topicId || t.canonicalTopicId === q.canonicalTopicId) : null;
      $('#hintEmojiBtn').disabled = answered || (!tMeta && !q?.shortcut?.text);
    }
  }

  function renderBossBar() {
    const wrap = $('#bossBarWrap');
    if (!wrap) return;
    if (session?.bossHp === undefined) { wrap.hidden = true; return; }
    wrap.hidden = false;
    const hp = Math.max(0, session.bossHp);
    if ($('#bossHpText')) $('#bossHpText').textContent = `${hp} / 100 HP`;
    if ($('#bossHpFill')) $('#bossHpFill').style.width = `${hp}%`;
  }

  function draw(snapshot = null) {
    const q = queue[at];
    if (!q) return finish();
    questionMs = snapshot?.questionMs || 0;
    answered = false;
    hintUsedThisQ = false;
    frozenQ = false;
    confidenceSaved = !!snapshot?.confidenceSaved;
    causeSaved = !!snapshot?.causeSaved;
    selectedAnswer = null;
    renderBossBar();
    renderPowerupBar();
    if ($('#livesPill')) {
      const livesCount = session?.lives > 0 ? Math.max(0, session.livesLeft ?? session.lives) : 3;
      $('#livesPill').hidden = false;
      $('#livesPill').textContent = '❤️'.repeat(livesCount);
    }
    $('#questionClock').textContent = E.formatClock(questionMs);
    $('#counter').textContent = session.minutes ? `Questão ${at + 1}` : `${at + 1} / ${queue.length}`;
    $('#progress').style.width = session.minutes ? `${Math.min(100, (sessionMs / (session.minutes * 60000)) * 100)}%` : `${(at / queue.length) * 100}%`;
    if ($('#qMetaLine')) $('#qMetaLine').textContent = `${q.subject} · ${q.topic}`;
    $('#inlineTheoryCard').hidden = true;
    const tMeta = taxonomy?.questionTopics?.find(t => t.id === q.topicId || t.canonicalTopicId === q.canonicalTopicId);
    $('#inlineTheoryCard').innerHTML = tMeta
      ? renderTheoryCardContent(tMeta)
      : (q.shortcut?.text ? `<h4>💡 Dica rápida</h4><p>${formatBoardHtml(q.shortcut.text, false)}</p>` : '');

    $('#statement').innerHTML = formatBoardHtml(q.statement, true);
    $('#explain').replaceChildren();

    $('#answers').replaceChildren(...q.options.map((option, index) => {
      const button = document.createElement('button');
      button.className = 'answer';
      button.type = 'button';
      const letter = document.createElement('b');
      letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement('span');
      label.innerHTML = formatBoardHtml(option, false);
      button.append(letter, label);
      button.addEventListener('click', () => answer(index));
      return button;
    }));

    if (Number.isInteger(snapshot?.answeredIndex)) renderFeedback(snapshot.answeredIndex, true);
    const quizCard = document.querySelector('#quiz .quiz-card');
    if (quizCard) {
      quizCard.classList.remove('slide-next', 'shake-hit');
      void quizCard.offsetWidth;
      quizCard.classList.add('slide-next');
      applyTurboCardClass(sessionResult.combo || 0);
      requestAnimationFrame(() => quizCard.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    }
    lastTick = performance.now();
  }

  function escapeSvgTxt(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function getQuestionChalkScene(q) {
    if (q.chalkScene && Array.isArray(q.chalkScene.steps) && q.chalkScene.steps.length) {
      // O passo 1 de algumas questões da GCM repete o texto de abertura de
      // outras do mesmo tópico. Quando ele não traz linhas de cálculo, o
      // fluxo do atalho da própria questão entra no quadro, para a lousa
      // já abrir com a cara desta questão.
      const flow = (q.shortcut?.flow || []).filter(Boolean);
      const first = q.chalkScene.steps[0];
      if (flow.length && !(first.calcLines || []).length) {
        return {
          ...q.chalkScene,
          steps: q.chalkScene.steps.map((s, i) => i === 0 ? { ...s, calcLines: flow } : s)
        };
      }
      return q.chalkScene;
    }
    const letter = String.fromCharCode(65 + (q.answer ?? 0));
    const rightOpt = String(q.options?.[q.answer] || '').replace(/\s+/g, ' ').trim();
    return {
      sceneType: 'law_story',
      subj: String(q.subject || 'Tema'),
      steps: [
        { title: '1. Entenda o ponto', text: String(q.explanation || q.topic || 'Conceito'), calcLines: [] },
        { title: '2. O segredo da questão', text: String(q.trap || rightOpt), calcLines: [] },
        { title: `3. Gabarito: Letra ${letter}`, text: rightOpt, calcLines: [] }
      ]
    };
  }

  function drawChalkStepSvg(sceneType, stepIdx) {
    const W = '#f4f4ef';
    if (stepIdx >= 2) {
      return `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
        <circle class="c-draw" cx="50" cy="40" r="28" fill="none" stroke="${W}" stroke-width="2.4"/>
        <path class="c-draw" d="M34 41 L45 52 L68 28" fill="none" stroke="#86efac" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    if (sceneType === 'law_compare') {
      return stepIdx === 0
        ? `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
            <line class="c-draw" x1="50" y1="14" x2="50" y2="66" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>
            <line class="c-draw" x1="22" y1="28" x2="78" y2="28" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>
            <path class="c-draw" d="M22 28 L14 48 H30 Z M78 28 L70 48 H86 Z" fill="none" stroke="${W}" stroke-width="2" stroke-linejoin="round"/>
            <line class="c-draw" x1="34" y1="66" x2="66" y2="66" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/>
          </svg>`
        : `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
            <rect class="c-draw" x="10" y="16" width="36" height="48" rx="6" fill="none" stroke="#86efac" stroke-width="2.2"/>
            <path class="c-draw" d="M20 40 L26 47 L37 33" fill="none" stroke="#86efac" stroke-width="2.6" stroke-linecap="round"/>
            <rect class="c-draw" x="54" y="16" width="36" height="48" rx="6" fill="none" stroke="#fda4af" stroke-width="2.2"/>
            <path class="c-draw" d="M65 33 L79 47 M79 33 L65 47" fill="none" stroke="#fda4af" stroke-width="2.6" stroke-linecap="round"/>
          </svg>`;
    }
    if (sceneType === 'traffic_cross') {
      return `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
        <path class="c-draw" d="M12 52 L22 34 H54 L66 48 H72 V60 H10 Z" fill="none" stroke="${W}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle class="c-draw" cx="24" cy="61" r="6" fill="none" stroke="${W}" stroke-width="2.2"/>
        <circle class="c-draw" cx="58" cy="61" r="6" fill="none" stroke="${W}" stroke-width="2.2"/>
        <rect class="c-draw" x="78" y="14" width="14" height="36" rx="4" fill="none" stroke="${W}" stroke-width="2"/>
        <circle class="c-draw" cx="85" cy="23" r="3" fill="${stepIdx === 0 ? '#fda4af' : 'none'}" stroke="${stepIdx === 0 ? '#fda4af' : W}" stroke-width="1.5"/>
        <circle class="c-draw" cx="85" cy="41" r="3" fill="${stepIdx > 0 ? '#86efac' : 'none'}" stroke="${stepIdx > 0 ? '#86efac' : W}" stroke-width="1.5"/>
      </svg>`;
    }
    if (sceneType === 'bank_flow') {
      return `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
        <polygon class="c-draw" points="16,32 50,14 84,32" fill="none" stroke="${W}" stroke-width="2.2" stroke-linejoin="round"/>
        <line class="c-draw" x1="26" y1="34" x2="26" y2="58" stroke="${W}" stroke-width="2.4"/>
        <line class="c-draw" x1="50" y1="34" x2="50" y2="58" stroke="${W}" stroke-width="2.4"/>
        <line class="c-draw" x1="74" y1="34" x2="74" y2="58" stroke="${W}" stroke-width="2.4"/>
        <line class="c-draw" x1="14" y1="60" x2="86" y2="60" stroke="${W}" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`;
    }
    if (sceneType === 'pt_arrows' || sceneType === 'pt_crase') {
      return `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
        <rect class="c-draw" x="10" y="34" width="32" height="22" rx="4" fill="none" stroke="${W}" stroke-width="2.2"/>
        <rect class="c-draw" x="58" y="34" width="32" height="22" rx="4" fill="none" stroke="${W}" stroke-width="2.2"/>
        <path class="c-draw" d="M26 32 Q50 10 74 32" fill="none" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
        <path class="c-draw" d="M67 28 L74 32 L70 24" fill="none" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    }
    if (sceneType === 'percent_bar' || sceneType === 'rule3' || sceneType === 'math_calc' || sceneType === 'venn') {
      return stepIdx === 0
        ? `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
            <rect class="c-draw" x="12" y="28" width="76" height="24" rx="5" fill="none" stroke="${W}" stroke-width="2.2"/>
            <rect class="c-draw" x="14" y="30" width="28" height="20" rx="3" fill="rgba(255,255,255,0.22)" stroke="${W}" stroke-width="1.6"/>
            <line class="c-draw" x1="50" y1="28" x2="50" y2="52" stroke="${W}" stroke-width="1.6" stroke-dasharray="3 3"/>
          </svg>`
        : `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
            <circle class="c-draw" cx="38" cy="40" r="20" fill="none" stroke="${W}" stroke-width="2.2"/>
            <circle class="c-draw" cx="62" cy="40" r="20" fill="none" stroke="#86efac" stroke-width="2.2"/>
          </svg>`;
    }
    if (sceneType === 'tech_net') {
      return `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
        <rect class="c-draw" x="14" y="22" width="44" height="30" rx="4" fill="none" stroke="${W}" stroke-width="2.2"/>
        <line class="c-draw" x1="10" y1="58" x2="62" y2="58" stroke="${W}" stroke-width="2.4" stroke-linecap="round"/>
        <rect class="c-draw" x="66" y="36" width="22" height="20" rx="4" fill="none" stroke="#86efac" stroke-width="2.2"/>
        <path class="c-draw" d="M71 36 V29 A6 6 0 0 1 83 29 V36" fill="none" stroke="#86efac" stroke-width="2.2"/>
      </svg>`;
    }
    // law_story / timeline: clean white chalk stick figure + book/shield
    return stepIdx === 0
      ? `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
          <circle class="c-draw" cx="30" cy="22" r="8" fill="none" stroke="${W}" stroke-width="2.2"/>
          <line class="c-draw" x1="30" y1="30" x2="30" y2="52" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
          <line class="c-draw" x1="16" y1="40" x2="44" y2="38" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
          <line class="c-draw" x1="30" y1="52" x2="20" y2="68" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
          <line class="c-draw" x1="30" y1="52" x2="40" y2="68" stroke="${W}" stroke-width="2.2" stroke-linecap="round"/>
          <path class="c-draw" d="M58 22 H84 V56 H58 Z M64 32 H78 M64 40 H78 M64 48 H74" fill="none" stroke="${W}" stroke-width="2" stroke-linecap="round"/>
        </svg>`
      : `<svg class="chalk-svg-box" viewBox="0 0 100 80" aria-hidden="true">
          <path class="c-draw" d="M50 14 L76 24 V42 C76 56 64 64 50 68 C36 64 24 56 24 42 V24 Z" fill="none" stroke="${W}" stroke-width="2.4" stroke-linejoin="round"/>
          <path class="c-draw" d="M38 42 L47 51 L64 33" fill="none" stroke="#86efac" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
  }

  function renderFeedback(index) {
    const q = queue[at], ok = index === q.answer;
    answered = true;
    selectedAnswer = index;
    [...$('#answers').children].forEach((button, i) => {
      button.disabled = true;
      if (i === q.answer) button.classList.add('correct');
      if (i === index && !ok) button.classList.add('wrong');
    });

    const bar = document.createElement('div');
    bar.className = `post-answer-bar ${ok ? 'is-ok' : 'is-bad'}`;
    bar.innerHTML = `
      <span class="post-status">${ok ? '✓ Boa! Resposta certa' : `✕ Resposta certa: ${String.fromCharCode(65 + q.answer)}`}</span>
      <div class="post-actions">
        <button class="post-chalk-btn${ok ? '' : ' is-pulse'}" id="openChalkBtn" type="button">🎨 Ver na Lousa</button>
        <button class="post-next-btn" id="fastNextBtn" type="button">Próxima →</button>
      </div>
    `;
    $('#explain').replaceChildren(bar);

    bar.querySelector('#fastNextBtn').addEventListener('click', () => {
      sfx()?.click();
      window.speechSynthesis?.cancel?.();
      next();
    });
    bar.querySelector('#openChalkBtn').addEventListener('click', async () => {
      sfx()?.click();
      await loadCadernoPiloto();
      const pack = findCadernoPack(q);
      // A lousa abre com a explicação DESTA questão (montada da cena e do
      // gabarito dela) e depois as do tópico, da mais próxima para a menos.
      // Assim duas questões seguidas do mesmo tópico não mostram a mesma
      // explicação.
      await loadQuestionExpl();
      openCadernoVivo(packForQuestion(pack, q), 0, () => next());
    });
  }

  let cadernoPilotoCache = null;
  let cadernoVoiceOn = true;
  let revFilterMode = 'all';

  let lousaAudioManifest = null;

  async function loadCadernoPiloto() {
    if (cadernoPilotoCache) return cadernoPilotoCache;
    const merged = [];
    const covered = new Set();
    // Etapas 2 e 3: pacotes completos da lousa (GCM e Bancárias) têm
    // precedência sobre o piloto da Etapa 1.
    for (const file of ['./data/lousa-gcm.json', './data/lousa-bancarias.json', './data/lousa-prf.json', './data/lousa-piracuruca.json', './data/lousa-bnb.json']) {
      try {
        const res = await fetch(file, { cache: 'no-store' });
        if (res.ok) {
          for (const p of await res.json()) {
            merged.push(p);
            covered.add(p.id);
            if (p.topicId) covered.add(p.topicId);
            for (const lid of p.legacyIds || []) covered.add(lid);
          }
        }
      } catch {}
    }
    // Piloto da Etapa 1 continua como reserva (ex.: pack de Bancárias).
    try {
      const res = await fetch('./data/caderno-vivo-piloto.json');
      if (res.ok) {
        for (const p of await res.json()) {
          if (!covered.has(p.id)) merged.push(p);
        }
      }
    } catch {}
    cadernoPilotoCache = merged;
    return cadernoPilotoCache;
  }

  async function loadLousaAudio() {
    if (lousaAudioManifest) return lousaAudioManifest;
    try {
      const res = await fetch('./data/lousa-audio.json');
      if (res.ok) lousaAudioManifest = await res.json();
    } catch {}
    return lousaAudioManifest || {};
  }

  let lousaQAudioManifest = null;
  async function loadQuestionAudio() {
    if (lousaQAudioManifest) return lousaQAudioManifest;
    try {
      const res = await fetch('./data/lousa-q3-audio.json');
      if (res.ok) lousaQAudioManifest = await res.json();
      // Clipes das explicações alternativas da questão (chaves id#b/id#c).
      const alt = await fetch('./data/lousa-q3-alt-audio.json');
      if (alt.ok) lousaQAudioManifest = { ...(lousaQAudioManifest || {}), ...(await alt.json()) };
    } catch {}
    return lousaQAudioManifest || {};
  }

  function lousaRevFor(pack) {
    const map = pState().cadernoReviews || {};
    if (map[pack.id]) return map[pack.id];
    for (const lid of pack.legacyIds || []) {
      if (map[lid]) return map[lid];
    }
    return null;
  }

  // Packs do produto ativo: por topicId do banco ou por palavras-chave
  // presentes nos assuntos/tópicos do banco (evita misturar produtos).
  function productLousaPacks() {
    const list = cadernoPilotoCache || [];
    const bankTopicIds = new Set((bank || []).map(q => q.topicId).filter(Boolean));
    const bankSubjects = [...new Set((bank || []).map(q => String(q.subject || '').toLowerCase()).filter(Boolean))];
    return list.filter(p => {
      if (p.topicId) return bankTopicIds.has(p.topicId);
      const subj = String(p.subject || '').toLowerCase();
      return bankSubjects.some(s => subj.includes(s) || s.includes(subj));
    });
  }

  function findCadernoPack(qOrTopic) {
    const list = productLousaPacks();
    if (qOrTopic && typeof qOrTopic === 'object') {
      const byTopic = list.find(p => p.topicId && (p.topicId === qOrTopic.topicId || p.topicId === qOrTopic.canonicalTopicId || p.id === qOrTopic.topicId));
      if (byTopic) return byTopic;
    }
    // Palavras-chave só casam com matéria + tópico, nunca com o enunciado:
    // um termo genérico no enunciado (ex.: "bancário") não pode puxar a
    // explicação de outro assunto.
    const txt = typeof qOrTopic === 'string'
      ? qOrTopic.toLowerCase()
      : `${qOrTopic.subject || ''} ${qOrTopic.topic || ''}`.toLowerCase();
    const hit = list.find(p => (p.matchKeywords || []).some(k => txt.includes(k)));
    if (hit) return hit;

    // Dynamic fallback pack from question / chalkScene so every topic works na Lousa!
    const q = typeof qOrTopic === 'string' ? { topic: qOrTopic, subject: 'Revisão', options: ['Conceito principal'], answer: 0 } : qOrTopic;
    const cs = getQuestionChalkScene(q);
    const letter = String.fromCharCode(65 + (q.answer ?? 0));
    const rightOpt = String(q.options?.[q.answer] || '').trim();
    return {
      id: `dyn-${q.id || 'topic'}`,
      topicTitle: q.topic || q.subject || 'Explicação',
      subject: q.subject || 'Estudo',
      isDynamic: true,
      explanations: [
        {
          title: cs.steps?.[0]?.title || 'Entenda o ponto',
          parts: [
            { scene: 'caio_bubble', speaker: 'Caio', speech: q.topic || 'Como resolver isso sem erro?' },
            { text: cs.steps?.[0]?.text || q.explanation || rightOpt },
            { calloutTag: 'NA PROVA', calloutText: `${cs.steps?.[1]?.text || ''} · Gabarito ${letter}: <mark class='cv-hl is-green'>${escapeSvgTxt(rightOpt)}</mark>` }
          ]
        }
      ],
      schema: {
        title: q.topic || 'Resumo rápido',
        subtitle: q.subject || '',
        items: [
          { num: 1, head: 'PONTO-CHAVE', body: cs.steps?.[0]?.text || rightOpt },
          { num: 2, head: 'ATENÇÃO NA BANCA', body: cs.steps?.[1]?.text || q.trap || rightOpt },
          { num: 3, head: `GABARITO (${letter})`, body: rightOpt }
        ]
      }
    };
  }

  // Explicações de questão escritas uma a uma (analogia própria, linguagem
  // simples, ilustração com placas da questão), em data/lousa-questoes.json.
  let lousaQExpl = null;
  let lousaQExplAlt = null;
  async function loadQuestionExpl() {
    if (lousaQExpl) return lousaQExpl;
    try {
      const res = await fetch('./data/lousa-questoes.json');
      if (res.ok) lousaQExpl = await res.json();
      // Duas explicações alternativas por questão, sobre o exato assunto
      // dela, escritas de formas diferentes.
      const alt = await fetch('./data/lousa-questoes-alt.json');
      if (alt.ok) lousaQExplAlt = await alt.json();
    } catch {}
    return lousaQExpl || {};
  }

  // Explicação da própria questão no modelo dos packs: título com analogia
  // do cotidiano, dúvida do Caio na ilustração da questão, explicação com
  // exemplo da vida real e o segredo da banca com o gabarito — 3 partes
  // com avanço automático e clipe gravado em 3 segmentos na voz dos packs.
  function questionLousaExplanation(q, authored, clipKey) {
    const cs = getQuestionChalkScene(q);
    const letter = String.fromCharCode(65 + (q.answer ?? 0));
    const rightOpt = String(q.options?.[q.answer] || '').trim().replace(/\.$/, '');
    if (authored) {
      const bullets = (authored.bullets || []).filter(Boolean);
      return {
        title: authored.title,
        isQuestionExpl: true,
        qid: clipKey || q.id,
        audioSegs: [
          `${authored.title}. ${authored.speech}`,
          `${authored.analogy} ${bullets.join('. ')}`,
          `${authored.trap} Gabarito: ${rightOpt}.`
        ],
        parts: [
          { scene: `q_${authored.scene || 'placa'}`, labels: authored.labels || [], speaker: 'Caio', speech: authored.speech },
          {
            text: authored.analogy,
            ...(bullets.length ? { bullets: bullets.map((f, i) => `<span class='cv-schema-badge'>${i + 1}</span> ${escapeSvgTxt(f)}`) } : {})
          },
          {
            calloutTag: 'NA PROVA',
            calloutText: `${authored.trap} Gabarito ${letter}: <mark class='cv-hl is-green'>${escapeSvgTxt(rightOpt)}</mark>.`
          }
        ]
      };
    }
    const flow = (q.shortcut?.flow || []).filter(Boolean);
    const topicShort = String(q.topic || 'Questão').split('(')[0].trim();
    const title = flow.length ? flow.join(' → ') : topicShort;
    const speech = `${flow[0] || topicShort}... onde está o segredo aqui?`;
    const explanation = q.explanation || cs.steps?.[0]?.text || rightOpt;
    const secret = q.trap || cs.steps?.[1]?.text || q.shortcut?.why || 'Confira o ponto-chave antes de marcar.';
    return {
      title,
      isQuestionExpl: true,
      qid: q.id,
      audioSegs: [
        `${title}. ${speech}`,
        `${explanation} ${flow.join('. ')}`,
        `${secret} Gabarito: ${rightOpt}.`
      ],
      parts: [
        { scene: 'caio_bubble', speaker: 'Caio', speech },
        {
          text: explanation,
          ...(flow.length ? { bullets: flow.map((f, i) => `<span class='cv-schema-badge'>${i + 1}</span> ${escapeSvgTxt(f)}`) } : {})
        },
        {
          calloutTag: 'NA PROVA',
          calloutText: `${secret} Gabarito ${letter}: <mark class='cv-hl is-green'>${escapeSvgTxt(rightOpt)}</mark>.`
        }
      ]
    };
  }

  function lousaTokens(s) {
    const stop = new Set('de da do das dos e a o as os um uma em no na nos nas por pelo pela para com sem que se ao aos e sao foi ser sua seu suas seus como mais muito ja nao sim ou mas tambem quando onde qual quais quem esse essa este esta isso ele ela eles elas entre sobre apos ate desde contra durante'.split(' '));
    return new Set(lousaPlain(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(t => t.length > 2 && !stop.has(t)));
  }

  // Pack pronto para abrir a partir de uma questão: as 3 explicações da
  // própria questão sobre o exato assunto dela, escritas de formas
  // diferentes. Sem as alternativas, cai para as do tópico ordenadas
  // pela proximidade com a questão.
  function packForQuestion(pack, q) {
    if (!pack || pack.isDynamic || !q) return pack;
    const alt = (lousaQExplAlt || {})[q.id];
    if (Array.isArray(alt) && alt.length >= 2) {
      return {
        ...pack,
        _qOffset: 3,
        _audioOrder: [],
        explanations: [
          questionLousaExplanation(q, (lousaQExpl || {})[q.id]),
          questionLousaExplanation(q, alt[0], `${q.id}#b`),
          questionLousaExplanation(q, alt[1], `${q.id}#c`)
        ]
      };
    }
    const qt = lousaTokens(`${q.statement || ''} ${q.options?.[q.answer] || ''} ${q.explanation || ''}`);
    const scored = pack.explanations.map((e, i) => {
      const et = lousaTokens(`${e.title} ${e.parts.map(p => `${p.speech || ''} ${p.text || ''} ${(p.bullets || []).join(' ')} ${p.calloutText || ''}`).join(' ')}`);
      const tt = lousaTokens(e.title);
      let score = 0;
      for (const t of qt) { if (et.has(t)) score++; if (tt.has(t)) score += 2; }
      return { e, i, score };
    }).sort((a, b) => b.score - a.score || a.i - b.i);
    return {
      ...pack,
      _qOffset: 1,
      _audioOrder: scored.map(s => s.i),
      explanations: [questionLousaExplanation(q, (lousaQExpl || {})[q.id]), ...scored.map(s => s.e)]
    };
  }

  function drawCadernoSceneSvg(sceneKey, part) {
    const W = '#cbd5e1';
    if (sceneKey === 'crase_placas') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <rect class="c-draw" x="10" y="10" width="150" height="72" rx="4" fill="none" stroke="${W}" stroke-width="1.8"/>
        <text x="85" y="28" fill="#fb923c" font-size="11" text-anchor="middle" font-weight="700">OBRAS</text>
        <text x="85" y="45" fill="#f8fafc" font-size="11" text-anchor="middle">VELOCIDADE REDUZIDA</text>
        <circle class="c-draw" cx="44" cy="64" r="10" fill="none" stroke="#f87171" stroke-width="1.8"/>
        <text x="44" y="68" fill="#f87171" font-size="11" text-anchor="middle">À</text>
        <text x="95" y="68" fill="#f8fafc" font-size="12" text-anchor="middle">40 km/h</text>
        <text x="85" y="102" fill="#f87171" font-size="12" text-anchor="middle">✕ erro!</text>
        <rect class="c-draw" x="180" y="10" width="150" height="72" rx="4" fill="none" stroke="${W}" stroke-width="1.8"/>
        <text x="255" y="28" fill="#fb923c" font-size="11" text-anchor="middle" font-weight="700">ATENÇÃO</text>
        <circle class="c-draw" cx="206" cy="50" r="10" fill="none" stroke="#4ade80" stroke-width="1.8"/>
        <text x="206" y="54" fill="#4ade80" font-size="11" text-anchor="middle">À</text>
        <text x="266" y="50" fill="#f8fafc" font-size="11" text-anchor="middle">FAIXA DE</text>
        <text x="266" y="65" fill="#f8fafc" font-size="11" text-anchor="middle">PEDESTRES</text>
        <text x="255" y="102" fill="#4ade80" font-size="12" text-anchor="middle">✓ certo</text>
      </svg>`;
    }
    if (sceneKey === 'caio_bubble') {
      return `<div style="display:flex;align-items:center;gap:10px">
        <svg style="width:52px;height:66px;flex:none" viewBox="0 0 60 80" aria-hidden="true">
          <circle class="c-draw" cx="30" cy="18" r="10" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
          <line class="c-draw" x1="30" y1="28" x2="30" y2="54" stroke="#60a5fa" stroke-width="2.4"/>
          <line class="c-draw" x1="14" y1="38" x2="46" y2="38" stroke="#60a5fa" stroke-width="2.4"/>
          <line class="c-draw" x1="30" y1="54" x2="18" y2="74" stroke="#60a5fa" stroke-width="2.4"/>
          <line class="c-draw" x1="30" y1="54" x2="42" y2="74" stroke="#60a5fa" stroke-width="2.4"/>
        </svg>
        <div style="flex:1;border:1.8px solid #60a5fa;border-radius:12px;padding:8px 11px;font-size:16.5px;color:#f8fafc;background:rgba(59,130,246,0.08)">"${escapeSvgTxt(part.speech || '')}"</div>
      </div>`;
    }
    // Ilustrações das explicações de questão: moldura do cotidiano com as
    // placas escritas para aquela questão (part.labels).
    if (sceneKey.startsWith('q_')) {
      const L1 = escapeSvgTxt(part.labels?.[0] || '');
      const L2 = escapeSvgTxt(part.labels?.[1] || '');
      const fig = (x, c) => `<circle class="c-draw" cx="${x}" cy="30" r="9" fill="none" stroke="${c}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="39" x2="${x}" y2="64" stroke="${c}" stroke-width="2.2"/><line class="c-draw" x1="${x - 13}" y1="48" x2="${x + 13}" y2="48" stroke="${c}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="64" x2="${x - 11}" y2="84" stroke="${c}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="64" x2="${x + 11}" y2="84" stroke="${c}" stroke-width="2.2"/>`;
      const plate = (x, y, w, txt, c) => `<rect class="c-draw" x="${x}" y="${y}" width="${w}" height="24" rx="5" fill="rgba(255,255,255,0.05)" stroke="${c}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 16}" fill="${c}" font-size="11.5" text-anchor="middle" font-weight="800">${txt}</text>`;
      const bubble = part.speech ? `<div style="flex:1;border:1.8px solid #60a5fa;border-radius:12px;padding:8px 11px;font-size:16.5px;color:#f8fafc;background:rgba(59,130,246,0.08)">"${escapeSvgTxt(part.speech)}"</div>` : '';
      const wrap = svg => `<div><svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">${svg}</svg><div style="display:flex;align-items:center;gap:10px;margin-top:2px"><svg style="width:40px;height:52px;flex:none" viewBox="0 0 60 80" aria-hidden="true"><circle class="c-draw" cx="30" cy="18" r="10" fill="none" stroke="#60a5fa" stroke-width="2.4"/><line class="c-draw" x1="30" y1="28" x2="30" y2="54" stroke="#60a5fa" stroke-width="2.4"/><line class="c-draw" x1="14" y1="38" x2="46" y2="38" stroke="#60a5fa" stroke-width="2.4"/><line class="c-draw" x1="30" y1="54" x2="18" y2="74" stroke="#60a5fa" stroke-width="2.4"/><line class="c-draw" x1="30" y1="54" x2="42" y2="74" stroke="#60a5fa" stroke-width="2.4"/></svg>${bubble}</div></div>`;
      if (sceneKey === 'q_placa') return wrap(`${plate(28, 16, 130, L1, '#fde047')}<line class="c-draw" x1="93" y1="40" x2="93" y2="92" stroke="#fde047" stroke-width="2.4"/>${fig(196, '#f8fafc')}${plate(224, 52, 96, L2, '#4ade80')}`);
      if (sceneKey === 'q_balcao') return wrap(`${fig(62, '#f8fafc')}<rect class="c-draw" x="116" y="58" width="108" height="12" rx="3" fill="rgba(96,165,250,0.15)" stroke="#60a5fa" stroke-width="2.2"/><line class="c-draw" x1="128" y1="70" x2="128" y2="92" stroke="#60a5fa" stroke-width="2.2"/><line class="c-draw" x1="212" y1="70" x2="212" y2="92" stroke="#60a5fa" stroke-width="2.2"/>${fig(278, '#4ade80')}${plate(120, 16, 100, L1, '#fde047')}${plate(228, 86, 100, L2, '#93c5fd')}`);
      if (sceneKey === 'q_cruzamento') return wrap(`<line class="c-draw" x1="16" y1="76" x2="324" y2="76" stroke="#64748b" stroke-width="2.4"/><line class="c-draw" x1="196" y1="10" x2="196" y2="100" stroke="#64748b" stroke-width="2.4"/><path class="c-draw" d="M36 64 L50 46 H100 L114 60 H120 V72 H34 Z" fill="none" stroke="#60a5fa" stroke-width="2.4"/><circle class="c-draw" cx="56" cy="74" r="6" fill="#181b23" stroke="#f8fafc" stroke-width="2"/><circle class="c-draw" cx="102" cy="74" r="6" fill="#181b23" stroke="#f8fafc" stroke-width="2"/><path class="c-draw" d="M238 30 L252 16 H296 L308 28 H312 V38 H236 Z" fill="none" stroke="#4ade80" stroke-width="2.4"/><circle class="c-draw" cx="256" cy="40" r="5" fill="#181b23" stroke="#f8fafc" stroke-width="2"/><circle class="c-draw" cx="296" cy="40" r="5" fill="#181b23" stroke="#f8fafc" stroke-width="2"/>${plate(20, 8, 110, L1, '#fde047')}${plate(216, 78, 110, L2, '#4ade80')}`);
      if (sceneKey === 'q_cofre') return wrap(`<rect class="c-draw" x="52" y="16" width="104" height="76" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/><circle class="c-draw" cx="104" cy="54" r="17" fill="none" stroke="#fde047" stroke-width="2.4"/><text x="104" y="59" fill="#fde047" font-size="12" text-anchor="middle" font-weight="800">R$</text>${fig(212, '#f8fafc')}${plate(196, 12, 110, L1, '#fde047')}${plate(196, 84, 110, L2, '#4ade80')}`);
      if (sceneKey === 'q_balanca') return wrap(`<line class="c-draw" x1="170" y1="16" x2="170" y2="76" stroke="#f8fafc" stroke-width="2.6"/><line class="c-draw" x1="76" y1="26" x2="264" y2="26" stroke="#f8fafc" stroke-width="2.6"/><path class="c-draw" d="M76 26 L58 52 H94 Z" fill="none" stroke="#60a5fa" stroke-width="2.2"/><path class="c-draw" d="M264 26 L246 52 H282 Z" fill="none" stroke="#4ade80" stroke-width="2.2"/><line class="c-draw" x1="132" y1="92" x2="208" y2="92" stroke="#f8fafc" stroke-width="2.6"/>${plate(22, 62, 108, L1, '#93c5fd')}${plate(210, 62, 108, L2, '#4ade80')}`);
      if (sceneKey === 'q_livro') return wrap(`<path class="c-draw" d="M76 22 C110 12 146 16 170 28 C194 16 230 12 264 22 V82 C230 72 194 76 170 88 C146 76 110 72 76 82 Z" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/><line class="c-draw" x1="170" y1="28" x2="170" y2="88" stroke="${W}" stroke-width="2"/><line class="c-draw" x1="92" y1="38" x2="152" y2="34" stroke="#94a3b8" stroke-width="2.2"/><line class="c-draw" x1="92" y1="52" x2="152" y2="48" stroke="#94a3b8" stroke-width="2.2"/><line class="c-draw" x1="188" y1="34" x2="248" y2="38" stroke="#94a3b8" stroke-width="2.2"/><line class="c-draw" x1="188" y1="48" x2="248" y2="52" stroke="#fde047" stroke-width="2.6"/>${plate(16, 84, 120, L1, '#fde047')}${plate(204, 84, 120, L2, '#4ade80')}`);
      if (sceneKey === 'q_fila') return wrap(`${fig(60, '#f8fafc')}${fig(120, '#93c5fd')}${fig(180, '#f8fafc')}${fig(240, '#4ade80')}<line class="c-draw" x1="30" y1="94" x2="310" y2="94" stroke="#64748b" stroke-width="2.2"/>${plate(16, 8, 110, L1, '#fde047')}${plate(214, 8, 110, L2, '#4ade80')}`);
      if (sceneKey === 'q_mapa') return wrap(`<path class="c-draw" d="M36 24 L110 14 L190 26 L268 16 L304 28 V84 L232 94 L154 82 L76 92 L36 82 Z" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.2"/><path class="c-draw" d="M110 14 V92 M190 26 V82" stroke="#64748b" stroke-width="1.8"/><circle class="c-draw" cx="232" cy="52" r="9" fill="rgba(248,113,113,0.15)" stroke="#f87171" stroke-width="2.4"/><path class="c-draw" d="M232 61 L232 74" stroke="#f87171" stroke-width="2.4"/>${plate(16, 84, 120, L1, '#fde047')}${plate(196, 84, 120, L2, '#fda4af')}`);
      return wrap(`${fig(110, '#f8fafc')}${fig(230, '#4ade80')}${plate(40, 12, 110, L1, '#fde047')}${plate(190, 12, 110, L2, '#4ade80')}`);
    }
    if (sceneKey === 'prf_estrada') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <path class="c-draw" d="M140 108 L162 24 H178 L200 108" fill="none" stroke="#64748b" stroke-width="2.4"/>
        <line class="c-draw" x1="170" y1="34" x2="170" y2="46" stroke="#fde047" stroke-width="3"/>
        <line class="c-draw" x1="170" y1="58" x2="170" y2="72" stroke="#fde047" stroke-width="3"/>
        <line class="c-draw" x1="170" y1="86" x2="170" y2="102" stroke="#fde047" stroke-width="3"/>
        <rect class="c-draw" x="36" y="52" width="72" height="40" rx="5" fill="rgba(255,255,255,0.04)" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="72" y="70" fill="#60a5fa" font-size="11" text-anchor="middle" font-weight="800">BR-101</text>
        <text x="72" y="85" fill="#f8fafc" font-size="9.5" text-anchor="middle">RODOVIA FEDERAL</text>
        <path class="c-draw" d="M236 84 L248 66 H292 L304 80 H310 V92 H234 Z" fill="none" stroke="#f87171" stroke-width="2.4"/>
        <circle class="c-draw" cx="254" cy="94" r="6" fill="#181b23" stroke="#f8fafc" stroke-width="2"/>
        <circle class="c-draw" cx="294" cy="94" r="6" fill="#181b23" stroke="#f8fafc" stroke-width="2"/>
        <circle class="c-draw" cx="272" cy="60" r="5" fill="rgba(248,113,113,0.2)" stroke="#f87171" stroke-width="2"/>
        <text x="272" y="44" fill="#f87171" font-size="10.5" text-anchor="middle" font-weight="800">PRF</text>
      </svg>`;
    }
    if (sceneKey === 'prf_escudo') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <path class="c-draw" d="M170 12 L224 30 V62 C224 88 200 102 170 110 C140 102 116 88 116 62 V30 Z" fill="rgba(59,130,246,0.08)" stroke="#60a5fa" stroke-width="2.4"/>
        <path class="c-draw" d="M170 26 L210 40 V62 C210 80 193 91 170 97 C147 91 130 80 130 62 V40 Z" fill="none" stroke="#fde047" stroke-width="2"/>
        <text x="170" y="66" fill="#f8fafc" font-size="15" text-anchor="middle" font-weight="900">PRF</text>
        <text x="60" y="52" fill="#4ade80" font-size="10.5" text-anchor="middle" font-weight="700">SEGURANÇA</text>
        <text x="60" y="68" fill="#f8fafc" font-size="9.5" text-anchor="middle">PÚBLICA</text>
        <text x="282" y="52" fill="#4ade80" font-size="10.5" text-anchor="middle" font-weight="700">ART. 144</text>
        <text x="282" y="68" fill="#f8fafc" font-size="9.5" text-anchor="middle">DA CF</text>
      </svg>`;
    }
    if (sceneKey === 'prf_arquivo') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <rect class="c-draw" x="96" y="14" width="148" height="94" rx="6" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.2"/>
        <line class="c-draw" x1="96" y1="45" x2="244" y2="45" stroke="${W}" stroke-width="2"/>
        <line class="c-draw" x1="96" y1="76" x2="244" y2="76" stroke="${W}" stroke-width="2"/>
        <rect class="c-draw" x="152" y="26" width="36" height="8" rx="4" fill="none" stroke="#fde047" stroke-width="2"/>
        <rect class="c-draw" x="152" y="57" width="36" height="8" rx="4" fill="none" stroke="#4ade80" stroke-width="2"/>
        <rect class="c-draw" x="152" y="88" width="36" height="8" rx="4" fill="none" stroke="#93c5fd" stroke-width="2"/>
        <text x="54" y="34" fill="#fde047" font-size="10" text-anchor="middle" font-weight="700">CORRENTE</text>
        <text x="54" y="65" fill="#4ade80" font-size="10" text-anchor="middle" font-weight="700">INTERMED.</text>
        <text x="54" y="96" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="700">PERMANENTE</text>
        <text x="288" y="60" fill="#f8fafc" font-size="10" text-anchor="middle">3 IDADES</text>
        <text x="288" y="76" fill="#f8fafc" font-size="10" text-anchor="middle">DO ARQUIVO</text>
      </svg>`;
    }
    if (sceneKey === 'prf_servidor') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <rect class="c-draw" x="120" y="16" width="100" height="26" rx="5" fill="rgba(255,255,255,0.04)" stroke="#60a5fa" stroke-width="2.2"/>
        <rect class="c-draw" x="120" y="48" width="100" height="26" rx="5" fill="rgba(255,255,255,0.04)" stroke="#60a5fa" stroke-width="2.2"/>
        <rect class="c-draw" x="120" y="80" width="100" height="26" rx="5" fill="rgba(255,255,255,0.04)" stroke="#60a5fa" stroke-width="2.2"/>
        <circle class="c-draw" cx="136" cy="29" r="4" fill="#4ade80"/>
        <circle class="c-draw" cx="136" cy="61" r="4" fill="#4ade80"/>
        <circle class="c-draw" cx="136" cy="93" r="4" fill="#fde047"/>
        <text x="60" y="64" fill="#f8fafc" font-size="10.5" text-anchor="middle" font-weight="700">SERVIDOR</text>
        <path class="c-draw" d="M252 92 a16 12 0 0 1 2-24 a20 15 0 0 1 38-4 a15 12 0 0 1 6 28 Z" fill="rgba(147,197,253,0.08)" stroke="#93c5fd" stroke-width="2.2"/>
        <text x="272" y="80" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="800">NUVEM</text>
      </svg>`;
    }
    if (sceneKey === 'prf_engrenagem') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <circle class="c-draw" cx="140" cy="60" r="26" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <circle class="c-draw" cx="140" cy="60" r="10" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
        <path class="c-draw" d="M140 26 v10 M140 84 v10 M106 60 h10 M164 60 h10 M116 36 l7 7 M157 77 l7 7 M164 36 l-7 7 M123 77 l-7 7" stroke="#60a5fa" stroke-width="2.4"/>
        <circle class="c-draw" cx="216" cy="42" r="17" fill="none" stroke="#fde047" stroke-width="2.2"/>
        <circle class="c-draw" cx="216" cy="42" r="6" fill="none" stroke="#fde047" stroke-width="2"/>
        <path class="c-draw" d="M216 19 v7 M216 58 v7 M193 42 h7 M232 42 h7" stroke="#fde047" stroke-width="2.2"/>
        <text x="140" y="112" fill="#f8fafc" font-size="10" text-anchor="middle">PLANEJAR · ORGANIZAR</text>
        <text x="272" y="92" fill="#4ade80" font-size="10" text-anchor="middle" font-weight="700">GESTÃO</text>
        <text x="272" y="107" fill="#f8fafc" font-size="9.5" text-anchor="middle">QUE FUNCIONA</text>
      </svg>`;
    }
    if (sceneKey === 'prf_cracha') {
      return `<svg class="cv-svg" viewBox="0 0 340 120" aria-hidden="true">
        <rect class="c-draw" x="112" y="18" width="116" height="86" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.2"/>
        <circle class="c-draw" cx="142" cy="50" r="11" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
        <path class="c-draw" d="M128 76 c3-8 25-8 28 0" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
        <line class="c-draw" x1="166" y1="44" x2="214" y2="44" stroke="#f8fafc" stroke-width="2.4"/>
        <line class="c-draw" x1="166" y1="56" x2="206" y2="56" stroke="#94a3b8" stroke-width="2.2"/>
        <line class="c-draw" x1="166" y1="68" x2="212" y2="68" stroke="#94a3b8" stroke-width="2.2"/>
        <text x="170" y="96" fill="#4ade80" font-size="10" text-anchor="middle" font-weight="800">SERVIDOR PÚBLICO</text>
        <text x="56" y="58" fill="#fde047" font-size="10" text-anchor="middle" font-weight="700">CARGO</text>
        <text x="56" y="74" fill="#f8fafc" font-size="9.5" text-anchor="middle">EFETIVO</text>
        <text x="286" y="58" fill="#fde047" font-size="10" text-anchor="middle" font-weight="700">DEVERES</text>
        <text x="286" y="74" fill="#f8fafc" font-size="9.5" text-anchor="middle">E DIREITOS</text>
      </svg>`;
    }
    if (sceneKey === 'crase_conta') {
      return `<svg class="cv-svg" viewBox="0 0 340 100" aria-hidden="true">
        <text x="58" y="54" fill="#60a5fa" font-size="42" font-weight="800" text-anchor="middle">a</text>
        <text x="114" y="48" fill="#cbd5e1" font-size="24" text-anchor="middle">+</text>
        <text x="170" y="54" fill="#f59e0b" font-size="42" font-weight="800" text-anchor="middle">a</text>
        <text x="226" y="48" fill="#cbd5e1" font-size="24" text-anchor="middle">=</text>
        <circle class="c-draw" cx="282" cy="40" r="28" fill="none" stroke="#34d399" stroke-width="2.6"/>
        <text x="282" y="54" fill="#34d399" font-size="42" font-weight="800" text-anchor="middle">à</text>
        <text x="58" y="80" fill="#93c5fd" font-size="11" text-anchor="middle">preposição</text>
        <text x="170" y="80" fill="#fbbf24" font-size="11" text-anchor="middle">artigo</text>
        <text x="282" y="80" fill="#6ee7b7" font-size="11" text-anchor="middle">crase</text>
      </svg>`;
    }
    if (sceneKey === 'report_box') {
      return `<div style="border:1.5px solid #64748b;border-radius:8px;padding:10px;background:rgba(255,255,255,0.03)">
        <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:10.5px;font-weight:800;color:#94a3b8;margin-bottom:4px">${escapeSvgTxt(part.boxTitle || 'TEXTO')}</div>
        ${(part.boxLines || []).map(l => `<div style="font-size:16.5px;color:#f8fafc;line-height:1.3">${escapeSvgTxt(l)}</div>`).join('')}
      </div>`;
    }
    if (sceneKey === 'beto_radar') {
      return `<svg class="cv-svg" viewBox="0 0 340 105" aria-hidden="true">
        <line class="c-draw" x1="12" y1="84" x2="328" y2="84" stroke="#64748b" stroke-width="2" stroke-dasharray="8 6"/>
        <path class="c-draw" d="M40 72 L56 48 H114 L132 66 H142 V80 H38 Z" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <circle class="c-draw" cx="62" cy="82" r="7" fill="#181b23" stroke="#f8fafc" stroke-width="2"/>
        <circle class="c-draw" cx="118" cy="82" r="7" fill="#181b23" stroke="#f8fafc" stroke-width="2"/>
        <circle class="c-draw" cx="210" cy="46" r="18" fill="none" stroke="#f87171" stroke-width="2.4"/>
        <text x="210" y="51" fill="#f8fafc" font-size="13" text-anchor="middle" font-weight="800">60</text>
        <text x="285" y="42" fill="#fde047" font-size="13" text-anchor="middle" font-weight="800">⚡ FLASH!</text>
        <text x="285" y="62" fill="#fda4af" font-size="14" text-anchor="middle">85 km/h</text>
      </svg>`;
    }
    if (sceneKey === 'dona_rosa') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <circle class="c-draw" cx="38" cy="30" r="9" fill="none" stroke="#f8fafc" stroke-width="2"/>
        <line class="c-draw" x1="38" y1="39" x2="38" y2="66" stroke="#f8fafc" stroke-width="2"/>
        <line class="c-draw" x1="26" y1="48" x2="50" y2="48" stroke="#f8fafc" stroke-width="2"/>
        <text x="38" y="92" fill="#94a3b8" font-size="11" text-anchor="middle">Dona Rosa</text>
        <path class="c-draw" d="M62 46 H132 M124 40 L132 46 L124 52" fill="none" stroke="#60a5fa" stroke-width="2"/>
        <text x="97" y="38" fill="#93c5fd" font-size="10" text-anchor="middle">pede alvará</text>
        <polygon class="c-draw" points="150,42 184,22 218,42" fill="none" stroke="#f8fafc" stroke-width="2"/>
        <rect class="c-draw" x="156" y="42" width="56" height="32" fill="none" stroke="#f8fafc" stroke-width="2"/>
        <text x="184" y="92" fill="#94a3b8" font-size="11" text-anchor="middle">Prefeitura</text>
        <rect class="c-draw" x="242" y="34" width="84" height="40" rx="4" fill="rgba(239,68,68,0.14)" stroke="#f87171" stroke-width="2"/>
        <text x="284" y="58" fill="#f87171" font-size="12" font-weight="800" text-anchor="middle">INTERDITADO</text>
      </svg>`;
    }
    if (sceneKey === 'taxi_funcao') {
      return `<svg class="cv-svg" viewBox="0 0 340 105" aria-hidden="true">
        <line class="c-draw" x1="28" y1="88" x2="180" y2="88" stroke="#94a3b8" stroke-width="2"/>
        <line class="c-draw" x1="28" y1="16" x2="28" y2="88" stroke="#94a3b8" stroke-width="2"/>
        <line class="c-draw" x1="28" y1="74" x2="168" y2="22" stroke="#60a5fa" stroke-width="2.6"/>
        <circle cx="28" cy="74" r="4" fill="#34d399"/>
        <text x="104" y="24" fill="#93c5fd" font-size="13" font-weight="800">P = 3x + 5</text>
        <rect class="c-draw" x="200" y="20" width="128" height="66" rx="8" fill="rgba(255,255,255,0.04)" stroke="#64748b" stroke-width="1.6"/>
        <text x="264" y="42" fill="#fde047" font-size="13" text-anchor="middle">5 km ➔ R$ 20</text>
        <text x="264" y="68" fill="#4ade80" font-size="14" text-anchor="middle">10 km ➔ R$ 35</text>
      </svg>`;
    }
    const cap = part.sceneText ? `<text x="170" y="104" fill="#fde047" font-size="12" text-anchor="middle" font-weight="700">${escapeSvgTxt(part.sceneText)}</text>` : '';
    const stick = (x, color) => `<circle class="c-draw" cx="${x}" cy="26" r="9" fill="none" stroke="${color}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="35" x2="${x}" y2="60" stroke="${color}" stroke-width="2.2"/><line class="c-draw" x1="${x - 13}" y1="44" x2="${x + 13}" y2="44" stroke="${color}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="60" x2="${x - 11}" y2="80" stroke="${color}" stroke-width="2.2"/><line class="c-draw" x1="${x}" y1="60" x2="${x + 11}" y2="80" stroke="${color}" stroke-width="2.2"/>`;
    if (sceneKey === 'texto_lupa') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="30" y="14" width="190" height="72" rx="6" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="1.8"/>
        <line class="c-draw" x1="46" y1="32" x2="204" y2="32" stroke="#94a3b8" stroke-width="2.4"/>
        <line class="c-draw" x1="46" y1="48" x2="204" y2="48" stroke="#94a3b8" stroke-width="2.4"/>
        <line class="c-draw" x1="46" y1="64" x2="150" y2="64" stroke="#fde047" stroke-width="2.8"/>
        <circle class="c-draw" cx="238" cy="52" r="26" fill="rgba(96,165,250,0.10)" stroke="#60a5fa" stroke-width="2.6"/>
        <line class="c-draw" x1="256" y1="70" x2="282" y2="94" stroke="#60a5fa" stroke-width="4"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'concordancia_ponte') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="26" y="52" width="86" height="34" rx="5" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2"/>
        <text x="69" y="74" fill="#bfdbfe" font-size="12" text-anchor="middle" font-weight="800">SUJEITO</text>
        <rect class="c-draw" x="228" y="52" width="86" height="34" rx="5" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="2"/>
        <text x="271" y="74" fill="#bbf7d0" font-size="12" text-anchor="middle" font-weight="800">VERBO</text>
        <path class="c-draw" d="M112 56 Q170 18 228 56" fill="none" stroke="#fde047" stroke-width="2.6"/>
        <text x="170" y="34" fill="#fde047" font-size="14" text-anchor="middle" font-weight="800">concordam ✓</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'pontuacao_sinal') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <line class="c-draw" x1="90" y1="96" x2="90" y2="24" stroke="#94a3b8" stroke-width="3"/>
        <rect class="c-draw" x="44" y="10" width="92" height="42" rx="6" fill="rgba(253,224,71,0.10)" stroke="#fde047" stroke-width="2.2"/>
        <text x="90" y="42" fill="#fde047" font-size="30" text-anchor="middle" font-weight="800">,</text>
        <line class="c-draw" x1="160" y1="40" x2="300" y2="40" stroke="#94a3b8" stroke-width="2.4"/>
        <text x="230" y="32" fill="#f8fafc" font-size="12" text-anchor="middle">sujeito, verbo</text>
        <line class="c-draw" x1="196" y1="48" x2="222" y2="72" stroke="#f87171" stroke-width="2.6"/>
        <line class="c-draw" x1="222" y1="48" x2="196" y2="72" stroke="#f87171" stroke-width="2.6"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'logica_setas') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="30" y="16" width="62" height="30" rx="5" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2"/>
        <text x="61" y="37" fill="#bfdbfe" font-size="15" text-anchor="middle" font-weight="800">P</text>
        <path class="c-draw" d="M98 31 H140 M132 25 L140 31 L132 37" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <rect class="c-draw" x="146" y="16" width="62" height="30" rx="5" fill="rgba(74,222,128,0.12)" stroke="#4ade80" stroke-width="2"/>
        <text x="177" y="37" fill="#bbf7d0" font-size="15" text-anchor="middle" font-weight="800">Q</text>
        <rect class="c-draw" x="228" y="16" width="80" height="30" rx="5" fill="rgba(255,255,255,0.05)" stroke="${W}" stroke-width="2"/>
        <text x="268" y="37" fill="#f8fafc" font-size="13" text-anchor="middle" font-weight="800">P → Q</text>
        <text x="170" y="74" fill="#fde047" font-size="14" text-anchor="middle" font-weight="800">~Q → ~P  ✓ equivalente</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'porcentagem_barra') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="30" y="30" width="280" height="30" rx="5" fill="none" stroke="${W}" stroke-width="2"/>
        <rect class="c-draw" x="30" y="30" width="210" height="30" rx="5" fill="rgba(74,222,128,0.28)" stroke="#4ade80" stroke-width="2"/>
        <text x="135" y="50" fill="#bbf7d0" font-size="14" text-anchor="middle" font-weight="800">75%</text>
        <text x="170" y="80" fill="#f8fafc" font-size="12" text-anchor="middle">todo = 100%</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'venn_conjuntos') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <circle class="c-draw" cx="138" cy="52" r="38" fill="rgba(96,165,250,0.14)" stroke="#60a5fa" stroke-width="2.4"/>
        <circle class="c-draw" cx="202" cy="52" r="38" fill="rgba(253,224,71,0.14)" stroke="#fde047" stroke-width="2.4"/>
        <text x="112" y="56" fill="#bfdbfe" font-size="15" text-anchor="middle" font-weight="800">A</text>
        <text x="228" y="56" fill="#fde047" font-size="15" text-anchor="middle" font-weight="800">B</text>
        <text x="170" y="50" fill="#4ade80" font-size="11" text-anchor="middle" font-weight="800" stroke="#181b23" stroke-width="3" paint-order="stroke">A∩B</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'tic_rede_cadeado') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="36" y="26" width="96" height="58" rx="5" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2"/>
        <text x="84" y="60" fill="#f8fafc" font-size="11" text-anchor="middle">e-mail</text>
        <path class="c-draw" d="M170 40 Q186 26 202 40 M178 52 Q186 44 194 52" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <circle cx="186" cy="62" r="3.4" fill="#60a5fa"/>
        <rect class="c-draw" x="238" y="44" width="52" height="40" rx="5" fill="rgba(74,222,128,0.14)" stroke="#4ade80" stroke-width="2.4"/>
        <path class="c-draw" d="M248 44 V34 a16 16 0 0 1 32 0 v10" fill="none" stroke="#4ade80" stroke-width="2.4"/>
        <circle cx="264" cy="64" r="5" fill="#4ade80"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'tic_planilha') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="52" y="14" width="236" height="72" rx="5" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2"/>
        <line class="c-draw" x1="52" y1="38" x2="288" y2="38" stroke="#94a3b8" stroke-width="1.6"/>
        <line class="c-draw" x1="52" y1="62" x2="288" y2="62" stroke="#94a3b8" stroke-width="1.6"/>
        <line class="c-draw" x1="130" y1="14" x2="130" y2="86" stroke="#94a3b8" stroke-width="1.6"/>
        <line class="c-draw" x1="209" y1="14" x2="209" y2="86" stroke="#94a3b8" stroke-width="1.6"/>
        <text x="91" y="32" fill="#93c5fd" font-size="11" text-anchor="middle">A1</text>
        <text x="170" y="56" fill="#fde047" font-size="12" text-anchor="middle" font-weight="700">=SOMA(A1:A3)</text>
        <text x="248" y="80" fill="#4ade80" font-size="12" text-anchor="middle" font-weight="800">resultado</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'historia_porto') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M60 70 L96 88 H220 L248 70 Z" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <line class="c-draw" x1="154" y1="70" x2="154" y2="20" stroke="#f8fafc" stroke-width="2.2"/>
        <path class="c-draw" d="M154 22 L196 58 H154 Z" fill="rgba(253,224,71,0.16)" stroke="#fde047" stroke-width="2"/>
        <path class="c-draw" d="M20 96 Q50 88 80 96 T140 96 T200 96 T260 96 T320 96" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'mapa_delta') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M40 54 H150" fill="none" stroke="#60a5fa" stroke-width="3"/>
        <path class="c-draw" d="M150 54 L250 24 M150 54 H262 M150 54 L250 84" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <circle class="c-draw" cx="282" cy="24" r="7" fill="none" stroke="#f87171" stroke-width="2.2"/>
        <text x="282" y="46" fill="#fda4af" font-size="10" text-anchor="middle">Parnaíba</text>
        <text x="70" y="44" fill="#93c5fd" font-size="11" text-anchor="middle">Rio Parnaíba</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'lei_escudo') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M170 12 L214 26 V54 C214 76 196 90 170 98 C144 90 126 76 126 54 V26 Z" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2.6"/>
        <text x="170" y="58" fill="#bfdbfe" font-size="15" text-anchor="middle" font-weight="800">GCM</text>
        ${stick(66, '#f8fafc')}
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'cruzamento_placas') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M150 8 V102 M190 8 V102 M16 46 H324 M16 70 H324" fill="none" stroke="#64748b" stroke-width="2.4"/>
        <line class="c-draw" x1="170" y1="8" x2="170" y2="102" stroke="#fde047" stroke-width="2" stroke-dasharray="7 6"/>
        <polygon class="c-draw" points="262,16 282,16 296,30 296,50 282,64 262,64 248,50 248,30" fill="rgba(239,68,68,0.18)" stroke="#f87171" stroke-width="2.4"/>
        <text x="272" y="45" fill="#fca5a5" font-size="12" text-anchor="middle" font-weight="800">PARE</text>
        ${stick(66, '#60a5fa')}
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'cnh_pontos') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="30" y="18" width="130" height="70" rx="7" fill="rgba(96,165,250,0.10)" stroke="#60a5fa" stroke-width="2.2"/>
        <circle class="c-draw" cx="58" cy="44" r="11" fill="none" stroke="#f8fafc" stroke-width="2"/>
        <line class="c-draw" x1="80" y1="38" x2="144" y2="38" stroke="#94a3b8" stroke-width="2.2"/>
        <line class="c-draw" x1="80" y1="52" x2="144" y2="52" stroke="#94a3b8" stroke-width="2.2"/>
        <text x="95" y="80" fill="#bfdbfe" font-size="12" text-anchor="middle" font-weight="800">CNH</text>
        <circle class="c-draw" cx="206" cy="34" r="15" fill="none" stroke="#4ade80" stroke-width="2.2"/>
        <text x="206" y="39" fill="#4ade80" font-size="13" text-anchor="middle" font-weight="800">3</text>
        <circle class="c-draw" cx="244" cy="34" r="15" fill="none" stroke="#fde047" stroke-width="2.2"/>
        <text x="244" y="39" fill="#fde047" font-size="13" text-anchor="middle" font-weight="800">5</text>
        <circle class="c-draw" cx="282" cy="34" r="15" fill="none" stroke="#f87171" stroke-width="2.2"/>
        <text x="282" y="39" fill="#f87171" font-size="13" text-anchor="middle" font-weight="800">7</text>
        <text x="244" y="72" fill="#f8fafc" font-size="11" text-anchor="middle">pontos por gravidade</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'semaforo_crimes') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="56" y="8" width="46" height="88" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.2"/>
        <circle cx="79" cy="26" r="9" fill="#ef4444"/>
        <circle cx="79" cy="52" r="9" fill="#fde047"/>
        <circle cx="79" cy="78" r="9" fill="#22c55e"/>
        <path class="c-draw" d="M170 30 H300 M292 24 L300 30 L292 36" fill="none" stroke="#60a5fa" stroke-width="2.4"/>
        <text x="235" y="56" fill="#f8fafc" font-size="12" text-anchor="middle">agente manda parar</text>
        <text x="235" y="76" fill="#fde047" font-size="12" text-anchor="middle" font-weight="800">a ordem dele prevalece</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'balanca_justica') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <line class="c-draw" x1="170" y1="14" x2="170" y2="84" stroke="#fde047" stroke-width="2.6"/>
        <line class="c-draw" x1="80" y1="26" x2="260" y2="26" stroke="#fde047" stroke-width="2.6"/>
        <path class="c-draw" d="M80 26 L58 56 H102 Z" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
        <path class="c-draw" d="M260 26 L238 56 H282 Z" fill="none" stroke="#4ade80" stroke-width="2.2"/>
        <line class="c-draw" x1="138" y1="92" x2="202" y2="92" stroke="#fde047" stroke-width="3"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'escudo_art5') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M170 10 L218 24 V52 C218 76 198 92 170 100 C142 92 122 76 122 52 V24 Z" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="2.6"/>
        <text x="170" y="50" fill="#bbf7d0" font-size="14" text-anchor="middle" font-weight="800">art. 5º</text>
        <text x="170" y="70" fill="#f8fafc" font-size="11" text-anchor="middle">CF/88</text>
        ${stick(62, '#f8fafc')}
        ${stick(278, '#60a5fa')}
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'prefeitura_atos') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <polygon class="c-draw" points="70,34 150,12 230,34" fill="none" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="86" y1="40" x2="86" y2="82" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="118" y1="40" x2="118" y2="82" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="150" y1="40" x2="150" y2="82" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="182" y1="40" x2="182" y2="82" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="214" y1="40" x2="214" y2="82" stroke="#f8fafc" stroke-width="2.2"/>
        <line class="c-draw" x1="66" y1="88" x2="234" y2="88" stroke="#f8fafc" stroke-width="2.6"/>
        <rect class="c-draw" x="252" y="52" width="72" height="26" rx="4" fill="rgba(253,224,71,0.12)" stroke="#fde047" stroke-width="2"/>
        <text x="288" y="69" fill="#fde047" font-size="11" text-anchor="middle" font-weight="800">ATO</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'cofre_peculato') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="110" y="16" width="110" height="76" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/>
        <circle class="c-draw" cx="165" cy="54" r="20" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <circle cx="165" cy="54" r="5" fill="#fde047"/>
        <text x="165" y="86" fill="#f8fafc" font-size="11" text-anchor="middle">bem público</text>
        <line class="c-draw" x1="248" y1="30" x2="292" y2="74" stroke="#f87171" stroke-width="3.2"/>
        <line class="c-draw" x1="292" y1="30" x2="248" y2="74" stroke="#f87171" stroke-width="3.2"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'forca_escada') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M36 88 H104 V68 H172 V48 H240 V28 H308" fill="none" stroke="#60a5fa" stroke-width="2.8"/>
        <text x="70" y="80" fill="#bfdbfe" font-size="10" text-anchor="middle">presença</text>
        <text x="138" y="60" fill="#bfdbfe" font-size="10" text-anchor="middle">verbal</text>
        <text x="206" y="40" fill="#fde047" font-size="10" text-anchor="middle">contenção</text>
        <text x="274" y="20" fill="#fda4af" font-size="10" text-anchor="middle">força</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'sfn_piramide') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="138" y="8" width="64" height="20" rx="4" fill="rgba(253,224,71,0.12)" stroke="#fde047" stroke-width="2.2"/>
        <text x="170" y="22" fill="#fde047" font-size="11" text-anchor="middle" font-weight="800">CMN</text>
        <rect class="c-draw" x="86" y="36" width="74" height="20" rx="4" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="123" y="50" fill="#bfdbfe" font-size="11" text-anchor="middle" font-weight="800">BACEN</text>
        <rect class="c-draw" x="180" y="36" width="74" height="20" rx="4" fill="rgba(96,165,250,0.12)" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="217" y="50" fill="#bfdbfe" font-size="11" text-anchor="middle" font-weight="800">CVM</text>
        <rect class="c-draw" x="56" y="64" width="228" height="20" rx="4" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="2.2"/>
        <text x="170" y="78" fill="#bbf7d0" font-size="11" text-anchor="middle">bancos e instituições</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'cofre_fgc') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="86" y="18" width="104" height="72" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/>
        <circle class="c-draw" cx="138" cy="54" r="18" fill="none" stroke="#fde047" stroke-width="2.4"/>
        <text x="138" y="58" fill="#fde047" font-size="11" text-anchor="middle" font-weight="800">R$</text>
        <path class="c-draw" d="M248 14 L282 24 V48 C282 66 268 78 248 84 C228 78 214 66 214 48 V24 Z" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="2.4"/>
        <text x="248" y="48" fill="#bbf7d0" font-size="12" text-anchor="middle" font-weight="800">FGC</text>
        <text x="248" y="64" fill="#f8fafc" font-size="9.5" text-anchor="middle">250 mil</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'funil_lavagem') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M96 14 H244 L192 52 V78 H148 V52 Z" fill="rgba(248,113,113,0.08)" stroke="#f87171" stroke-width="2.4"/>
        <text x="170" y="32" fill="#fda4af" font-size="10.5" text-anchor="middle">colocação</text>
        <text x="170" y="60" fill="#fde047" font-size="10.5" text-anchor="middle">ocultação</text>
        <rect class="c-draw" x="128" y="82" width="84" height="18" rx="4" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="2"/>
        <text x="170" y="95" fill="#bbf7d0" font-size="10.5" text-anchor="middle">integração</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'pix_celular') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="56" y="14" width="52" height="80" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/>
        <rect x="66" y="30" width="14" height="14" fill="#4ade80"/>
        <rect x="84" y="30" width="10" height="10" fill="#f8fafc"/>
        <rect x="66" y="50" width="10" height="10" fill="#f8fafc"/>
        <rect x="82" y="52" width="12" height="12" fill="#4ade80"/>
        <path class="c-draw" d="M122 54 H196 M186 46 L198 54 L186 62" fill="none" stroke="#4ade80" stroke-width="2.8"/>
        <text x="160" y="40" fill="#bbf7d0" font-size="11" text-anchor="middle" font-weight="800">Pix</text>
        <rect class="c-draw" x="212" y="14" width="52" height="80" rx="8" fill="rgba(255,255,255,0.04)" stroke="${W}" stroke-width="2.4"/>
        <path class="c-draw" d="M226 54 L236 64 L252 42" fill="none" stroke="#4ade80" stroke-width="3"/>
        <text x="238" y="86" fill="#f8fafc" font-size="9.5" text-anchor="middle">na hora</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'planta_credito') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <circle class="c-draw" cx="78" cy="26" r="13" fill="rgba(253,224,71,0.15)" stroke="#fde047" stroke-width="2.2"/>
        <path class="c-draw" d="M170 92 V48 M170 62 C150 62 142 50 142 38 C156 38 166 46 170 56 C174 44 186 36 198 36 C198 50 188 62 170 62" fill="none" stroke="#4ade80" stroke-width="2.6"/>
        <line class="c-draw" x1="110" y1="94" x2="230" y2="94" stroke="#fb923c" stroke-width="2.6"/>
        <circle class="c-draw" cx="262" cy="40" r="16" fill="rgba(253,224,71,0.12)" stroke="#fde047" stroke-width="2.2"/>
        <text x="262" y="45" fill="#fde047" font-size="11" text-anchor="middle" font-weight="800">R$</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'casa_fgts') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <polygon class="c-draw" points="84,44 150,14 216,44" fill="none" stroke="#f8fafc" stroke-width="2.4"/>
        <rect class="c-draw" x="100" y="44" width="100" height="48" fill="none" stroke="#f8fafc" stroke-width="2.4"/>
        <rect class="c-draw" x="136" y="62" width="28" height="30" fill="rgba(96,165,250,0.15)" stroke="#60a5fa" stroke-width="2"/>
        <circle class="c-draw" cx="262" cy="44" r="17" fill="rgba(253,224,71,0.12)" stroke="#fde047" stroke-width="2.2"/>
        <text x="262" y="48" fill="#fde047" font-size="10" text-anchor="middle" font-weight="800">FGTS</text>
        <path class="c-draw" d="M246 74 H278 M262 74 V88" stroke="#fde047" stroke-width="2.2"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'balcao_atendimento') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        ${stick(88, '#f8fafc')}
        <rect class="c-draw" x="140" y="58" width="96" height="12" rx="3" fill="rgba(96,165,250,0.15)" stroke="#60a5fa" stroke-width="2.2"/>
        <line class="c-draw" x1="150" y1="70" x2="150" y2="92" stroke="#60a5fa" stroke-width="2.2"/>
        <line class="c-draw" x1="226" y1="70" x2="226" y2="92" stroke="#60a5fa" stroke-width="2.2"/>
        ${stick(272, '#4ade80')}
        <rect class="c-draw" x="158" y="22" width="60" height="22" rx="6" fill="rgba(253,224,71,0.10)" stroke="#fde047" stroke-width="2"/>
        <text x="188" y="37" fill="#fde047" font-size="10.5" text-anchor="middle">CDC</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'juros_curva') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M56 14 V88 H300" fill="none" stroke="#cbd5e1" stroke-width="2.2"/>
        <path class="c-draw" d="M60 84 C130 82 180 70 220 48 C250 32 276 22 296 16" fill="none" stroke="#f87171" stroke-width="2.8"/>
        <path class="c-draw" d="M60 84 L296 34" fill="none" stroke="#60a5fa" stroke-width="2.2" stroke-dasharray="5 4"/>
        <text x="238" y="30" fill="#fda4af" font-size="10.5" text-anchor="middle">compostos</text>
        <text x="120" y="66" fill="#bfdbfe" font-size="10.5" text-anchor="middle">simples</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'nuvem_dados') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <path class="c-draw" d="M110 70 a24 24 0 1 1 8-47 a30 30 0 0 1 56-6 a22 22 0 1 1 12 53 Z" fill="rgba(96,165,250,0.10)" stroke="#60a5fa" stroke-width="2.4"/>
        <rect class="c-draw" x="156" y="46" width="28" height="22" rx="4" fill="rgba(74,222,128,0.15)" stroke="#4ade80" stroke-width="2.2"/>
        <path class="c-draw" d="M162 46 v-6 a8 8 0 0 1 16 0 v6" fill="none" stroke="#4ade80" stroke-width="2.2"/>
        <circle cx="170" cy="57" r="3.4" fill="#4ade80"/>
        <path class="c-draw" d="M238 30 l26 18 M264 30 l-26 18" stroke="#f87171" stroke-width="2.6"/>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'grafico_mercado') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <rect class="c-draw" x="70" y="56" width="26" height="34" fill="rgba(96,165,250,0.25)" stroke="#60a5fa" stroke-width="2"/>
        <rect class="c-draw" x="116" y="44" width="26" height="46" fill="rgba(96,165,250,0.25)" stroke="#60a5fa" stroke-width="2"/>
        <rect class="c-draw" x="162" y="30" width="26" height="60" fill="rgba(74,222,128,0.25)" stroke="#4ade80" stroke-width="2"/>
        <path class="c-draw" d="M66 66 L130 50 L176 36 L240 22 M228 20 L242 20 L242 34" fill="none" stroke="#fde047" stroke-width="2.6"/>
        <circle class="c-draw" cx="282" cy="36" r="15" fill="rgba(253,224,71,0.12)" stroke="#fde047" stroke-width="2.2"/>
        <text x="282" y="40" fill="#fde047" font-size="9.5" text-anchor="middle" font-weight="800">Drex</text>
        ${cap}
      </svg>`;
    }
    if (sceneKey === 'globo_ingles') {
      return `<svg class="cv-svg" viewBox="0 0 340 110" aria-hidden="true">
        <circle class="c-draw" cx="120" cy="54" r="34" fill="rgba(96,165,250,0.10)" stroke="#60a5fa" stroke-width="2.4"/>
        <ellipse class="c-draw" cx="120" cy="54" rx="16" ry="34" fill="none" stroke="#60a5fa" stroke-width="1.8"/>
        <line class="c-draw" x1="86" y1="54" x2="154" y2="54" stroke="#60a5fa" stroke-width="1.8"/>
        <rect class="c-draw" x="186" y="26" width="104" height="30" rx="8" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="2.2"/>
        <text x="238" y="45" fill="#bbf7d0" font-size="12" text-anchor="middle" font-weight="800">banking</text>
        <text x="238" y="76" fill="#f8fafc" font-size="11" text-anchor="middle">bancário</text>
        ${cap}
      </svg>`;
    }
    // bank_selic
    return `<svg class="cv-svg" viewBox="0 0 340 100" aria-hidden="true">
      <circle class="c-draw" cx="54" cy="50" r="24" fill="none" stroke="#60a5fa" stroke-width="2.2"/>
      <text x="54" y="54" fill="#93c5fd" font-size="12" text-anchor="middle">CMN</text>
      <path class="c-draw" d="M84 50 H126 M118 44 L126 50 L118 56" fill="none" stroke="#fde047" stroke-width="2.2"/>
      <polygon class="c-draw" points="136,36 172,16 208,36" fill="none" stroke="#fde047" stroke-width="2.2"/>
      <rect class="c-draw" x="142" y="36" width="60" height="36" fill="none" stroke="#fde047" stroke-width="2.2"/>
      <text x="172" y="58" fill="#fde047" font-size="12" text-anchor="middle">BACEN</text>
      <path class="c-draw" d="M214 50 H256 M248 44 L256 50 L248 56" fill="none" stroke="#4ade80" stroke-width="2.2"/>
      <circle class="c-draw" cx="288" cy="50" r="24" fill="none" stroke="#4ade80" stroke-width="2.2"/>
      <text x="288" y="54" fill="#86efac" font-size="12" text-anchor="middle">SELIC</text>
    </svg>`;
  }

  // ---- Voz da lousa: MP3 neural pré-gerado (Edge TTS) com fallback para a
  // melhor voz neural pt-BR do navegador. A escrita acompanha a fala. ----
  let lousaVoiceCache = null;
  function pickLousaVoice() {
    if (!('speechSynthesis' in window)) return null;
    if (lousaVoiceCache) return lousaVoiceCache;
    const voices = window.speechSynthesis.getVoices() || [];
    let best = null;
    let bestScore = -1;
    for (const v of voices) {
      const lang = String(v.lang || '').toLowerCase().replace('_', '-');
      if (!lang.startsWith('pt')) continue;
      const name = String(v.name || '').toLowerCase();
      let score = 10;
      if (lang === 'pt-br') score += 20;
      if (/francisca|antonio|thalita/.test(name)) score += 60;
      if (/natural|neural|online/.test(name)) score += 45;
      if (/google/.test(name)) score += 35;
      if (/microsoft/.test(name)) score += 20;
      if (v.default) score += 4;
      if (score > bestScore) { bestScore = score; best = v; }
    }
    lousaVoiceCache = best;
    return best;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => { lousaVoiceCache = null; pickLousaVoice(); };
  }

  function lousaPlain(html) {
    return String(html || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Peso de leitura de uma palavra: letras + pausa da pontuação + números
  // (que a voz lê por extenso). É o que mantém a escrita colada na voz.
  function lousaWordWeight(piece) {
    let w = piece.length + 1;
    if (/[.!?…]$/.test(piece)) w += 7;
    else if (/[,;:]$/.test(piece)) w += 3;
    if (/\d/.test(piece)) w += 4;
    return w;
  }

  function tokenizeLousaWords(root) {
    // Já tokenizado (ex.: itens do Resumo preparados de uma vez): reaproveita.
    const existing = [...root.querySelectorAll('.cv-w')];
    if (existing.length) {
      const words = existing.map(el => ({ el, weight: lousaWordWeight(el.textContent || ''), start: 0, end: 0 }));
      let acc0 = 0;
      for (const w of words) { w.start = acc0; acc0 += w.weight; w.end = acc0; }
      return { words, total: acc0 };
    }
    const words = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || p.closest('svg') || p.closest('.cv-schema-badge') || p.closest('.cv-callout-tag')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const frag = document.createDocumentFragment();
      for (const piece of node.nodeValue.split(/(\s+)/)) {
        if (!piece) continue;
        if (/^\s+$/.test(piece)) { frag.appendChild(document.createTextNode(piece)); continue; }
        const s = document.createElement('span');
        s.className = 'cv-w';
        s.textContent = piece;
        frag.appendChild(s);
        words.push({ el: s, weight: lousaWordWeight(piece), start: 0, end: 0 });
      }
      node.parentNode.replaceChild(frag, node);
    }
    let acc = 0;
    for (const w of words) { w.start = acc; acc += w.weight; w.end = acc; }
    return { words, total: acc };
  }

  const LOUSA_PENCIL_SVG = `<svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true"><g transform="rotate(38 17 17)"><rect x="13" y="2" width="8" height="18" rx="1.5" fill="#f59e0b"/><rect x="13" y="2" width="8" height="4" rx="1.5" fill="#f472b6"/><polygon points="13,20 21,20 17,31" fill="#fde68a"/><polygon points="15.4,26.4 18.6,26.4 17,31" fill="#1f2937"/></g></svg>`;

  function openCadernoVivo(pack, startExplIdx = 0, onNextQuestion = null, opts = {}) {
    const modal = $('#cadernoModal');
    const body = $('#cadernoModalBody');
    if (!modal || !body || !pack) return;
    let explIdx = Math.min(startExplIdx, (pack.explanations?.length || 1) - 1);
    let mode = 'pencil'; // 'pencil' | 'schema'
    let partIdx = 0;
    let writing = null;
    // Geração do render atual: continuações assíncronas (carregar manifesto
    // de áudio) de um render antigo NÃO podem iniciar escrita no render
    // novo — era uma das causas da lousa "voltar do início" ao tocar.
    let renderGen = 0;
    let autoTimer = 0;
    let writePending = false;
    let pauseOnStart = false;
    // Velocidade da lousa: 1x é o padrão dele (voz MAI_01 em 1.25x já
    // gravada no clipe); 1.5x/2x aceleram a reprodução via playbackRate,
    // sem gerar novos áudios, e a escrita acompanha pelo mesmo fator.
    let lousaSpeed = [1, 1.5, 2].includes(parseFloat(localStorage.getItem('tq-lousa-speed')))
      ? parseFloat(localStorage.getItem('tq-lousa-speed')) : 1;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    // Pré-carga da próxima parte: enquanto a parte atual é escrita, o
    // áudio da seguinte já baixa e já fica posicionado no segmento dela.
    // Sem isso, cada transição (saída da 1ª parte e chegada na parte
    // "NA PROVA") esperava download + seek com a lousa pausada — e o
    // seek lento fazia o clipe tocar do início (relato de 30/12/2026).
    let preloadedLousa = null;
    const lousaAudioKey = info => (info?.src ? `${info.src}|${info.segStart || 0}` : '');
    function preloadLousaSegment(info) {
      if (!info?.src) return;
      const key = lousaAudioKey(info);
      if (preloadedLousa?.key === key) return;
      const el = new Audio(info.src);
      el.preload = 'auto';
      const entry = { key, audio: el, ready: !(info.segStart > 0) };
      preloadedLousa = entry;
      if (info.segStart > 0) {
        el.addEventListener('seeked', () => { entry.ready = true; }, { once: true });
        const seek = () => { try { el.currentTime = info.segStart; } catch {} };
        if (el.readyState >= 1) seek();
        else el.addEventListener('loadedmetadata', seek, { once: true });
      }
      try { el.load(); } catch {}
    }
    function takePreloadedLousa(info) {
      if (!info?.src || preloadedLousa?.key !== lousaAudioKey(info)) return null;
      const entry = preloadedLousa;
      preloadedLousa = null;
      return entry.audio;
    }

    // Clipe único da questão tocando de forma contínua entre as partes:
    // o mesmo elemento de áudio atravessa as fronteiras de segmento sem
    // pausar nem seekar — só a escrita avança. Pausar/seekar em cada
    // fronteira (estimada por proporção de caracteres) cortava o fim da
    // fala e criava o delay entre partes (relato de 30/12/2026, pós-v123).
    let sharedClip = null; // { src, audio }
    function stopSharedClip() {
      if (!sharedClip) return;
      try { sharedClip.audio.pause(); sharedClip.audio.removeAttribute('src'); } catch {}
      sharedClip = null;
    }
    function stopWriting(keepSharedClip = false) {
      clearTimeout(autoTimer);
      writePending = false;
      pauseOnStart = false;
      if (writing) { writing.cancel(); writing = null; }
      if (!keepSharedClip) stopSharedClip();
    }

    // Escreve as palavras progressivamente com o lápis acompanhando o ponto
    // exato da escrita, sincronizado com o áudio neural ou com a voz do
    // navegador. onDone roda quando a escrita termina.
    function writeWithVoice(rootEl, text, audioInfo, onDone, spokenPrefix = '') {
      // keepSharedClip: na transição automática entre partes do clipe
      // único, o áudio NÃO para — a próxima parte reaproveita o elemento
      // já tocando. Fechar/trocar de explicação chama stopWriting() sem
      // o flag e encerra o clipe.
      stopWriting(true);
      if (sharedClip && sharedClip.src !== audioInfo?.src) stopSharedClip();
      const sheet = body.querySelector('.cv-sheet');
      const { words, total } = tokenizeLousaWords(rootEl);
      const pencil = document.createElement('div');
      pencil.className = 'cv-pencil';
      pencil.innerHTML = LOUSA_PENCIL_SVG;
      if (sheet) sheet.appendChild(pencil);

      let raf = 0;
      let audio = null;
      let finished = false;
      let shown = 0;
      // Pausa/retomada pelo toque: congela áudio, voz e temporizador no
      // ponto exato, sem reiniciar a escrita nem o clipe.
      let paused = false;
      let pauseStartedAt = 0;
      let pendingSpeech = null;
      let audioLoopFn = null;
      let loopRunning = false;
      let playbackRequested = false;
      // Início único e fallback único: 'seeked' tardio, watchdog e erro
      // do áudio não podem disparar a parte de novo do zero.
      let playbackStarted = false;
      let fallbackStarted = false;
      let seekTimer = 0;
      // Tempo virtual da escrita (ms na velocidade 1x): trocar de
      // velocidade ou pausar só muda a taxa daqui pra frente, nunca
      // volta a posição — voz e escrita aceleram juntas, sem reiniciar.
      let speed = lousaSpeed;
      let virtualAtStamp = 0;
      let speedStamp = performance.now();
      const virtualNow = () => virtualAtStamp + (paused ? 0 : (performance.now() - speedStamp) * speed);
      const freezeVirtual = () => { virtualAtStamp = virtualNow(); speedStamp = performance.now(); };
      function applyAudioSpeed() {
        if (!audio) return;
        audio.playbackRate = speed;
        audio.preservesPitch = true;
        audio.webkitPreservesPitch = true;
      }
      function setSpeed(v) {
        if (finished || v === speed) { speed = v; applyAudioSpeed(); return; }
        freezeVirtual();
        speed = v;
        applyAudioSpeed();
      }

      // A voz lê também o que não está escrito na parte (título da
      // explicação + fala do personagem). Sem descontar esse trecho, a
      // escrita anda na frente no começo e atrasa no fim — a palavra
      // aparecia depois de falada. prefixRatio desconta o trecho inicial
      // e cada palavra surge quando a voz chega nela.
      const plainFullLen = Math.max(1, lousaPlain(text).length);
      const prefixRatio = spokenPrefix
        ? Math.min(0.6, lousaPlain(spokenPrefix).length / plainFullLen)
        : 0;

      let lastScrollAt = 0;
      function setProgress(p, mapped = true) {
        const adj = mapped && prefixRatio > 0
          ? (p - prefixRatio) / (1 - prefixRatio)
          : p;
        // A palavra surge quando a voz começa a dizê-la (com uma pequena
        // antecipação), não depois de falada.
        const target = Math.min(1, Math.max(0, adj * 1.03 + 0.008)) * total;
        while (shown < words.length && target >= words[shown].start) {
          words[shown].el.classList.add('is-on');
          shown++;
        }
        if (sheet && shown > 0 && shown <= words.length) {
          const wr = words[shown - 1].el.getBoundingClientRect();
          const sr = sheet.getBoundingClientRect();
          pencil.style.left = `${wr.right - sr.left - 5}px`;
          pencil.style.top = `${wr.bottom - sr.top - 30}px`;
          pencil.classList.add('is-on');
          // Mantém a linha sendo escrita visível dentro do modal.
          const now = performance.now();
          if (wr.bottom > window.innerHeight - 150 && now - lastScrollAt > 450) {
            lastScrollAt = now;
            words[shown - 1].el.scrollIntoView?.({ block: 'end', behavior: 'smooth' });
          }
        }
        if (p >= 1) finish();
      }

      function finish() {
        if (finished) return;
        finished = true;
        clearTimeout(seekTimer);
        for (const w of words) w.el.classList.add('is-on');
        pencil.remove();
        cancelAnimationFrame(raf);
        if (writing && writing.token === token) writing = null;
        // Sem rolar para o rodapé aqui: quem decide a rolagem é o onDone
        // (avanço automático rola para a parte nova; última parte, rodapé).
        onDone?.();
      }

      function cancelAll() {
        if (finished) return;
        finished = true;
        clearTimeout(seekTimer);
        cancelAnimationFrame(raf);
        if (audio) { audio.pause(); audio.removeAttribute('src'); }
        window.speechSynthesis?.cancel?.();
        pencil.remove();
      }

      function togglePause() {
        if (finished) return false;
        freezeVirtual();
        paused = !paused;
        if (paused) {
          pauseStartedAt = performance.now();
          if (audio) audio.pause();
          window.speechSynthesis?.pause?.();
        } else {
          speedStamp = performance.now();
          if (pendingSpeech) { const t = pendingSpeech; pendingSpeech = null; speakFallback(t); }
          else if (audio && playbackRequested) {
            audio.play().then(() => { if (audioLoopFn && !loopRunning) audioLoopFn(); }).catch(() => {});
          }
          window.speechSynthesis?.resume?.();
        }
        return paused;
      }

      const token = {};
      writing = { token, cancel: cancelAll, togglePause, setSpeed, isPaused: () => paused, finish: () => { if (audio) audio.pause(); window.speechSynthesis?.cancel?.(); finish(); } };

      if (reducedMotion || words.length === 0) {
        setProgress(1);
        if (cadernoVoiceOn && text) playVoiceOnly(text, audioInfo);
        return;
      }

      const plain = lousaPlain(text);
      let estDur = Math.min(14, Math.max(1.2, plain.length / 14.5));

      function timerLoop(mapped = true) {
        const p = virtualNow() / (estDur * 1000);
        if (!paused) setProgress(p, mapped);
        if (!finished && p < 1) raf = requestAnimationFrame(() => timerLoop(mapped));
      }

      function playVoiceOnly(t, info) {
        if (info?.src) {
          const reuse = info.continuous && sharedClip?.src === info.src && !sharedClip.audio.ended
            ? sharedClip.audio : null;
          audio = reuse || takePreloadedLousa(info) || new Audio(info.src);
          if (info.continuous) sharedClip = { src: info.src, audio };
          applyAudioSpeed();
          if (info.segEnd > info.segStart && !info.continuousNext) {
            audio.addEventListener('timeupdate', () => { if (audio && audio.currentTime >= info.segEnd) audio.pause(); });
          }
          const playOnce = () => {
            if (playbackStarted || finished || !audio) return;
            playbackStarted = true;
            audio.play().catch(() => { if (!finished) speakFallback(t); });
          };
          // Segmento: só toca depois de o seek confirmar a posição.
          // Tocar antes fazia o clipe recomeçar do início; se o seek
          // não confirmar, cai para a voz de reserva — nunca toca do 0.
          if (!reuse && info.segStart > 0 && Math.abs(audio.currentTime - info.segStart) > 0.75) {
            let attempts = 0;
            const doSeek = () => {
              if (finished || !audio || playbackStarted) return;
              attempts++;
              try { audio.currentTime = info.segStart; } catch {}
              clearTimeout(seekTimer);
              seekTimer = setTimeout(() => {
                if (finished || !audio || playbackStarted) return;
                if (Math.abs(audio.currentTime - info.segStart) <= 0.75) playOnce();
                else if (attempts < 3) doSeek();
                else speakFallback(t);
              }, 2500);
            };
            audio.addEventListener('seeked', () => {
              if (Math.abs(audio.currentTime - info.segStart) <= 0.75) { clearTimeout(seekTimer); playOnce(); }
            });
            if (audio.readyState >= 1) doSeek();
            else {
              audio.addEventListener('loadedmetadata', doSeek, { once: true });
              seekTimer = setTimeout(() => { if (!playbackStarted && !finished) speakFallback(t); }, 6000);
            }
          } else {
            playOnce();
          }
        } else {
          speakFallback(t);
        }
      }

      function speakFallback(t) {
        if (paused) { pendingSpeech = t; return; }
        // Uma vez só: erro do áudio + rejeição do play() disparando a
        // reserva duas vezes cancelava a fala e recomeçava do início.
        if (fallbackStarted || finished) return;
        fallbackStarted = true;
        if (!cadernoVoiceOn || !('speechSynthesis' in window) || !t) { timerLoop(); return; }
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(t);
        const voice = pickLousaVoice();
        if (voice) u.voice = voice;
        u.lang = 'pt-BR';
        u.rate = 1.22 * speed;
        u.pitch = 1.0;
        let boundarySeen = false;
        u.onboundary = e => {
          if (typeof e.charIndex === 'number' && t.length) {
            boundarySeen = true;
            setProgress(e.charIndex / t.length);
          }
        };
        u.onend = () => setProgress(1);
        u.onerror = () => timerLoop();
        window.speechSynthesis.speak(u);
        // Sem eventos de fronteira (comum no Android), o temporizador assume.
        setTimeout(() => { if (!finished && !boundarySeen) timerLoop(); }, 350);
      }

      if (cadernoVoiceOn && audioInfo?.src) {
        // Reaproveita o elemento pré-carregado e já posicionado no
        // segmento durante a parte anterior, quando houver.
        const reuseClip = audioInfo.continuous && sharedClip?.src === audioInfo.src && !sharedClip.audio.ended
          ? sharedClip.audio : null;
        audio = reuseClip || takePreloadedLousa(audioInfo) || new Audio(audioInfo.src);
        if (audioInfo.continuous) sharedClip = { src: audioInfo.src, audio };
        audio.preload = 'auto';
        applyAudioSpeed();
        // Clipe em segmentos (explicação da questão): toca só o trecho
        // desta parte e para no fim dele, esperando o toque na tela.
        const segStart = audioInfo.segStart || 0;
        const segEnd = audioInfo.segEnd || 0;
        if (audioInfo.dur) estDur = segEnd > segStart ? segEnd - segStart : audioInfo.dur;
        let seekDone = segStart <= 0;
        audio.addEventListener('loadedmetadata', () => {
          if (audio.duration && isFinite(audio.duration)) {
            estDur = segEnd > segStart ? segEnd - segStart : audio.duration;
          }
        });
        audio.addEventListener('ended', () => { if (playbackStarted && !finished) setProgress(1); });
        audio.addEventListener('error', () => { if (finished) return; if (sharedClip?.audio === audio) sharedClip = null; audio = null; speakFallback(plain); });
        let lastAudioTime = -1;
        let lastAdvanceAt = performance.now();
        const audioLoop = () => {
          loopRunning = true;
          if (finished || !audio) { loopRunning = false; return; }
          if (paused) { lastAdvanceAt = performance.now(); raf = requestAnimationFrame(audioLoop); return; }
          const now = performance.now();
          if (audio.currentTime !== lastAudioTime) { lastAudioTime = audio.currentTime; lastAdvanceAt = now; }
          if (segEnd > segStart && audio.currentTime >= segEnd) {
            // Fronteira de segmento do clipe único: a escrita avança,
            // mas o áudio segue tocando direto para a próxima parte —
            // sem pausa, sem seek, sem cortar o fim da fala (a
            // fronteira é estimada; pausar nela cortava a frase).
            if (!audioInfo.continuousNext) audio.pause();
            loopRunning = false;
            setProgress(1);
            return;
          }
          if (audio.duration && isFinite(audio.duration) && !(now - lastAdvanceAt > 4000 && audio.currentTime <= segStart + 0.05)) {
            // A escrita segue a posição real do áudio, inclusive numa
            // pausa de buffering: congela junto e retoma junto, sem
            // correr na frente pelo relógio e sem voltar.
            setProgress(segEnd > segStart
              ? (audio.currentTime - segStart) / (segEnd - segStart)
              : audio.currentTime / audio.duration);
          } else {
            // Áudio que nunca andou ou sem duração: o temporizador
            // assume a escrita para a lousa não travar.
            setProgress(virtualNow() / (estDur * 1000));
          }
          if (!finished) raf = requestAnimationFrame(audioLoop);
          else loopRunning = false;
        };
        audioLoopFn = audioLoop;
        // Segmento de clipe: só toca depois de o seek CONFIRMAR a
        // posição, e uma única vez. O defeito relatado em 30/12/2026
        // (pausa e recomeço na saída da 1ª parte e na chegada da parte
        // "NA PROVA" — as duas transições de segmento) vinha daqui:
        // um timeout curto tocava o clipe ainda em 0, do início, e o
        // 'seeked' tardio disparava o início de novo, zerando o
        // relógio da escrita. Agora: sem posição confirmada, tenta o
        // seek de novo; se não confirmar, voz de reserva. Nunca toca
        // o segmento do início do clipe.
        const startPlayback = () => {
          if (playbackStarted || finished || !audio) return;
          playbackStarted = true;
          playbackRequested = true;
          virtualAtStamp = 0;
          speedStamp = performance.now();
          lastAdvanceAt = performance.now();
          if (paused) { pauseStartedAt = performance.now(); return; }
          audio.play().then(() => { if (!loopRunning) audioLoop(); })
            .catch(() => { if (finished || paused) return; audio = null; speakFallback(plain); });
        };
        if (!reuseClip && segStart > 0 && Math.abs(audio.currentTime - segStart) > 0.75) {
          let seekAttempts = 0;
          const confirmSeek = () => {
            if (seekDone || finished || !audio) return;
            if (Math.abs(audio.currentTime - segStart) <= 0.75) {
              seekDone = true;
              clearTimeout(seekTimer);
              startPlayback();
            }
          };
          const doSeek = () => {
            if (seekDone || finished || !audio) return;
            seekAttempts++;
            try { audio.currentTime = segStart; } catch {}
            clearTimeout(seekTimer);
            seekTimer = setTimeout(() => {
              if (seekDone || finished || !audio) return;
              if (Math.abs(audio.currentTime - segStart) <= 0.75) confirmSeek();
              else if (seekAttempts < 3) doSeek();
              else {
                const el = audio;
                audio = null;
                try { el.pause(); el.removeAttribute('src'); } catch {}
                speakFallback(plain);
              }
            }, 2500);
          };
          audio.addEventListener('seeked', confirmSeek);
          if (audio.readyState >= 1) doSeek();
          else {
            audio.addEventListener('loadedmetadata', doSeek, { once: true });
            // Metadados que nunca chegam não podem travar a lousa
            // pausada: watchdog geral cai para a voz de reserva.
            seekTimer = setTimeout(() => {
              if (seekDone || finished || !audio) return;
              const el = audio;
              audio = null;
              try { el.pause(); el.removeAttribute('src'); } catch {}
              speakFallback(plain);
            }, 6000);
          }
        } else {
          seekDone = true;
          startPlayback();
        }
      } else if (cadernoVoiceOn) {
        speakFallback(plain);
      } else {
        estDur = Math.min(8, Math.max(0.9, plain.length / 24));
        timerLoop(false);
      }
    }

    // scroll: 'top' (abertura/troca de explicação), 'keep' (mesma parte)
    // ou 'newPart' (avanço: rola para a parte nova, nunca para o início).
    function renderModal(scroll = 'keep') {
      const gen = ++renderGen;
      clearTimeout(autoTimer);
      const expls = pack.explanations || [];
      const curExpl = expls[explIdx] || expls[0];
      const parts = curExpl?.parts || [];
      const totalParts = parts.length;
      const isLastPart = partIdx >= totalParts - 1;
      const partAtRender = partIdx;
      const explAtRender = explIdx;
      const modeAtRender = mode;
      writePending = mode === 'pencil';
      pauseOnStart = false;
      const pct = mode === 'schema' ? 100 : Math.round(((partIdx + 1) / Math.max(1, totalParts)) * 100);

      let sheetHtml = '';
      if (mode === 'schema') {
        const sc = pack.schema || { title: pack.topicTitle, subtitle: '', items: [] };
        sheetHtml = `
          <div class="cv-sheet">
            <div class="cv-h">${escapeSvgTxt(sc.title)}</div>
            ${sc.subtitle ? `<div class="cv-text" style="color:#94a3b8">${escapeSvgTxt(sc.subtitle)}</div>` : ''}
            ${(sc.items || []).map(it => `
              <div class="cv-callout" style="background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.14)">
                <div><span class="cv-schema-badge">${it.num}</span><b style="color:#fde047;font-size:15px">${escapeSvgTxt(it.head)}</b></div>
                <div class="cv-text">${escapeSvgTxt(it.body)}</div>
              </div>`).join('')}
          </div>`;
      } else {
        const visibleParts = parts.slice(0, partIdx + 1).map((pt, idx) => {
          const isNew = idx === partIdx;
          return `<div class="cv-part${isNew ? ' is-new' : ''}">
            ${pt.scene ? drawCadernoSceneSvg(pt.scene, pt) : ''}
            ${pt.text ? `<div class="cv-text">${pt.text}</div>` : ''}
            ${pt.bullets?.length ? `<div class="cv-bullets">${pt.bullets.map(b => `<div>${b}</div>`).join('')}</div>` : ''}
            ${pt.calloutText ? `<div class="cv-callout"><span class="cv-callout-tag">${escapeSvgTxt(pt.calloutTag || 'DICA')}</span><div class="cv-text">${pt.calloutText}</div></div>` : ''}
          </div>`;
        }).join('');

        sheetHtml = `
          <div class="cv-sheet">
            <div class="cv-h">${escapeSvgTxt(curExpl.title)}</div>
            ${visibleParts}
            <button class="cv-tap-btn is-writing" id="cvTapNextBtn" type="button"><span class="cv-tap-dot"></span> Escrevendo… toque para pausar</button>
          </div>`;
      }

      const prevScrollTop = body.scrollTop;
      body.innerHTML = `
        <div class="cv-topbar">
          <div class="cv-topbar-info">
            <b>${escapeSvgTxt(pack.topicTitle)}</b>
            <small>${opts.queueLabel ? `${escapeSvgTxt(opts.queueLabel)} · ` : ''}${mode === 'schema' ? 'Explicação na Lousa · Resumo esquematizado' : `Explicação na Lousa · Explicação ${explIdx + 1} de ${expls.length}`}</small>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <button class="cv-voice-btn${cadernoVoiceOn ? ' is-on' : ''}" id="cvVoiceBtn" type="button">${cadernoVoiceOn ? '🔊 Voz ligada' : '🔇 Voz'}</button>
            <button class="chalk-tool" id="cvCloseBtn" type="button">✕</button>
          </div>
        </div>
        <div class="cv-mode-tabs">
          <button class="cv-mode-tab${mode === 'pencil' ? ' is-active' : ''}" id="cvTabPencil" type="button">✏️ Desenhado (${expls.length})</button>
          <button class="cv-mode-tab${mode === 'schema' ? ' is-active' : ''}" id="cvTabSchema" type="button">🗂️ Resumo</button>
        </div>
        <div class="cv-speed-row">
          <span>⏩ Velocidade</span>
          ${[1, 1.5, 2].map(v => `<button class="cv-speed-btn${lousaSpeed === v ? ' is-active' : ''}" data-speed="${v}" type="button">${String(v).replace('.', ',')}x</button>`).join('')}
        </div>
        <div class="cv-prog-line"><i style="width:${pct}%"></i></div>
        ${sheetHtml}
        <div class="cv-footer">
          <div class="cv-dots">
            ${mode === 'pencil' ? parts.map((_, i) => `<span class="cv-dot${i <= partIdx ? ' is-on' : ''}"></span>`).join('') : ''}
            <span style="font-size:11.5px;color:#94a3b8;margin-left:4px">${mode === 'schema' ? 'tela completa' : `parte ${partIdx + 1} de ${totalParts}`}</span>
          </div>
          <div style="display:flex;gap:6px">
            ${mode === 'pencil' && expls.length > 1 ? `<button class="outline" id="cvNextExplBtn" type="button" style="padding:7px 11px;font-size:12px">Outra explicação (${((explIdx + 1) % expls.length) + 1}/${expls.length})</button>` : ''}
            <button class="blue" id="cvDoneBtn" type="button" style="padding:8px 14px;font-size:12.5px">${escapeSvgTxt(opts.doneLabel || (onNextQuestion ? 'Próxima questão →' : 'Entendi ✓'))}</button>
          </div>
        </div>
      `;

      // Trocar o innerHTML zera a rolagem do modal: sem restaurar, cada
      // avanço jogava a tela de volta para o início da lousa. Restaurar a
      // posição e, no avanço, rolar para a parte nova.
      body.style.setProperty('--cv-speed', lousaSpeed);
      if (scroll === 'top') body.scrollTop = 0;
      else if (scroll === 'keep') body.scrollTop = prevScrollTop;
      if (scroll === 'newPart') {
        body.scrollTop = prevScrollTop;
        requestAnimationFrame(() => {
          if (gen === renderGen) body.querySelector('.cv-part.is-new')?.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
        });
      }

      // Avanço automático: terminou de escrever a parte, a próxima entra
      // sozinha. O toque nunca reinicia — pausa/retoma a escrita.
      const onPartDone = tapBtn => () => {
        if (gen !== renderGen || modal.hidden) return;
        writePending = false;
        if (isLastPart) {
          if (tapBtn) { tapBtn.classList.remove('is-writing'); tapBtn.disabled = true; tapBtn.innerHTML = '✓ Lousa completa'; }
          body.querySelector('.cv-footer')?.scrollIntoView?.({ block: 'end', behavior: 'smooth' });
          return;
        }
        // Sem respiro programado: a próxima parte entra na hora, como
        // um áudio completo. Pausa só se ele tocar na tela.
        partIdx = partAtRender + 1;
        renderModal('newPart');
      };
      const startWriting = (el, text, info, onDone, prefix) => {
        writePending = false;
        writeWithVoice(el, text, info, onDone, prefix);
        if (pauseOnStart && writing) {
          pauseOnStart = false;
          writing.togglePause();
          const tapBtn = body.querySelector('#cvTapNextBtn');
          if (tapBtn) tapBtn.innerHTML = '<span class="cv-tap-dot"></span> Pausado · toque para continuar';
        }
      };

      // Escrita progressiva com lápis, sincronizada com a voz neural.
      (async () => {
        const manifest = await loadLousaAudio();
        if (gen !== renderGen || modal.hidden) return;
        const packAudio = manifest[pack.id] || {};
        if (modeAtRender === 'pencil') {
          const curP = parts[partAtRender];
          const newPartEl = body.querySelector('.cv-part.is-new');
          if (!curP || !newPartEl) { writePending = false; return; }
          const tapBtn = body.querySelector('#cvTapNextBtn');
          if (curExpl.isQuestionExpl) {
            // Clipe gravado da própria questão em 3 segmentos, um por
            // parte, na mesma voz dos packs. Na parte 1, o título-frase
            // é falado antes da dúvida (que é escrita no balão).
            const qAudio = await loadQuestionAudio();
            if (gen !== renderGen || modal.hidden) return;
            const clip = qAudio[curExpl.qid];
            let segInfo = null;
            if (clip?.seg && clip.dur) {
              const bounds = [0, clip.seg[0], clip.seg[1], 1];
              segInfo = {
                src: clip.src, dur: clip.dur,
                segStart: bounds[partAtRender] * clip.dur,
                segEnd: bounds[partAtRender + 1] * clip.dur,
                // Um clipe só, tocando direto do início ao fim: as
                // partes reaproveitam o mesmo elemento e a fronteira
                // só avança a escrita, sem pausar nem seekar o áudio.
                continuous: true,
                continuousNext: partAtRender + 1 < bounds.length - 1,
              };
            }
            startWriting(newPartEl, curExpl.audioSegs[partAtRender], segInfo, onPartDone(tapBtn), partAtRender === 0 ? `${curExpl.title}. ` : '');
            return;
          }
          // Só o título é falado sem estar escrito; a fala do Caio está
          // no balão e é escrita junto com a voz. Descontar a fala também
          // atrasava a escrita em relação ao áudio.
          const spokenPrefix = partAtRender === 0 ? `${curExpl.title}. ` : '';
          const text = `${spokenPrefix}${curP.speech || ''} ${curP.text || ''} ${(curP.bullets || []).join('. ')} ${curP.calloutText || ''}`;
          // As explicações do tópico usam o clipe da explicação original,
          // na ordem reordenada pela proximidade com a questão.
          const audioExplIdx = pack._qOffset
            ? pack._audioOrder[explAtRender - pack._qOffset]
            : explAtRender;
          preloadLousaSegment(packAudio.parts?.[`${audioExplIdx}-${partAtRender + 1}`]);
          startWriting(newPartEl, text, packAudio.parts?.[`${audioExplIdx}-${partAtRender}`], onPartDone(tapBtn), spokenPrefix);
        } else {
          const items = [...body.querySelectorAll('.cv-sheet .cv-callout')];
          const scItems = pack.schema?.items || [];
          // Esconde todas as palavras de uma vez; a escrita revela item a item.
          items.forEach(el => tokenizeLousaWords(el));
          let chain = Promise.resolve();
          items.forEach((el, i) => {
            chain = chain.then(() => new Promise(resolve => {
              if (gen !== renderGen || modal.hidden) return resolve();
              const it = scItems[i] || {};
              const prefix = i === 0 ? `${pack.schema?.title || ''}. ` : '';
              preloadLousaSegment(packAudio.schema?.[i + 1]);
              writeWithVoice(el, `${prefix}${it.head || ''}. ${it.body || ''}`, packAudio.schema?.[i], resolve, prefix);
            }));
          });
          chain.then(() => {
            if (gen === renderGen && !modal.hidden) body.querySelector('.cv-footer')?.scrollIntoView?.({ block: 'end', behavior: 'smooth' });
          });
        }
      })();

      body.querySelector('#cvCloseBtn').onclick = () => { renderGen++; stopWriting(); window.speechSynthesis?.cancel?.(); modal.hidden = true; };
      body.querySelector('#cvVoiceBtn').onclick = () => {
        cadernoVoiceOn = !cadernoVoiceOn;
        stopWriting();
        if (!cadernoVoiceOn) window.speechSynthesis?.cancel?.();
        renderModal('keep');
      };
      body.querySelector('#cvTabPencil').onclick = () => { stopWriting(); mode = 'pencil'; partIdx = 0; renderModal('top'); };
      body.querySelector('#cvTabSchema').onclick = () => { stopWriting(); mode = 'schema'; renderModal('top'); };
      // Toque NUNCA reinicia: escrevendo, pausa/retoma no ponto exato;
      // parte terminada, avança na hora (o automático faria em seguida).
      body.querySelector('#cvTapNextBtn')?.addEventListener('click', e => {
        sfx()?.click();
        const btn = e.currentTarget;
        if (writing) {
          const nowPaused = writing.togglePause();
          btn.innerHTML = nowPaused
            ? '<span class="cv-tap-dot"></span> Pausado · toque para continuar'
            : '<span class="cv-tap-dot"></span> Escrevendo… toque para pausar';
          return;
        }
        if (writePending) {
          pauseOnStart = !pauseOnStart;
          btn.innerHTML = pauseOnStart
            ? '<span class="cv-tap-dot"></span> Pausado · toque para continuar'
            : '<span class="cv-tap-dot"></span> Escrevendo… toque para pausar';
          return;
        }
        if (!isLastPart) {
          clearTimeout(autoTimer);
          partIdx = partAtRender + 1;
          renderModal('newPart');
        }
      });
      // Trocar de velocidade no meio da explicação: só muda a taxa daqui
      // pra frente (playbackRate + relógio virtual), sem re-render e sem
      // reiniciar escrita nem áudio. A preferência fica salva.
      body.querySelectorAll('.cv-speed-btn').forEach(btn => {
        btn.onclick = () => {
          sfx()?.click();
          lousaSpeed = parseFloat(btn.dataset.speed) || 1;
          try { localStorage.setItem('tq-lousa-speed', String(lousaSpeed)); } catch {}
          body.style.setProperty('--cv-speed', lousaSpeed);
          body.querySelectorAll('.cv-speed-btn').forEach(b => b.classList.toggle('is-active', b === btn));
          writing?.setSpeed?.(lousaSpeed);
        };
      });
      body.querySelector('#cvNextExplBtn')?.addEventListener('click', () => {
        sfx()?.click();
        stopWriting();
        explIdx = (explIdx + 1) % expls.length;
        partIdx = 0;
        renderModal('top');
      });
      body.querySelector('#cvDoneBtn').onclick = () => {
        renderGen++;
        stopWriting();
        window.speechSynthesis?.cancel?.();
        modal.hidden = true;
        const ps = pState();
        ps.cadernoReviews ||= {};
        const prev = lousaRevFor(pack) || { count: 0 };
        const intervals = [1, 7, 15, 30];
        const days = intervals[Math.min(prev.count, intervals.length - 1)];
        ps.cadernoReviews[pack.id] = { count: prev.count + 1, lastAt: Date.now(), nextAt: Date.now() + days * 86400000 };
        save();
        if (opts.onDone) opts.onDone();
        else if (onNextQuestion) onNextQuestion();
        else if (document.querySelector('#profile.active')) renderProfile();
      };
    }

    modal.hidden = false;
    renderModal('top');
  }

  function openSuperChalkboard(q, ok) {
    const scene = getQuestionChalkScene(q);
    let stepCursor = 0;
    let padOpen = false;
    let challengeAnswered = false;

    const board = document.createElement('section');
    board.className = 'chalkboard';

    function speakStep(st) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(`${st.title}. ${st.text || ''}. ${(st.calcLines || []).join('. ')}`);
      const voice = pickLousaVoice();
      if (voice) utter.voice = voice;
      utter.lang = 'pt-BR';
      utter.rate = 1.22;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    }

    function wireSketchPad() {
      const canvas = board.querySelector('#chalkPad');
      const clearBtn = board.querySelector('#clearPadBtn');
      const wrap = board.querySelector('#chalkWrap');
      if (!canvas || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      canvas.width = Math.max(300, Math.round(rect.width));
      canvas.height = Math.max(160, Math.round(rect.height));
      const ctx = canvas.getContext('2d');
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      let drawing = false;
      const getPos = e => {
        const r = canvas.getBoundingClientRect();
        const pt = e.touches ? e.touches[0] : e;
        return { x: pt.clientX - r.left, y: pt.clientY - r.top };
      };
      canvas.onpointerdown = e => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
      canvas.onpointermove = e => { if (!drawing) return; const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); };
      canvas.onpointerup = canvas.onpointercancel = () => { drawing = false; };
      clearBtn.onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    function renderStep() {
      const st = scene.steps[stepCursor];
      const isLast = stepCursor >= scene.steps.length - 1;
      challengeAnswered = false;
      const ch = st.challenge;
      const chHtml = ch ? `
        <div class="chalk-challenge">
          <div class="chalk-challenge-q">🤔 ${escapeSvgTxt(ch.prompt)}</div>
          <div class="chalk-challenge-opts">
            ${ch.choices.map((c, ci) => `<button class="chalk-pill" data-ci="${ci}" type="button">${escapeSvgTxt(c)}</button>`).join('')}
          </div>
        </div>` : '';

      const feedHtml = scene.steps.slice(0, stepCursor + 1).map((stepItem, sIdx) => {
        const txt = stepItem.text || (stepItem.labels || []).join(' · ');
        const isFinal = sIdx >= 2;
        return `
          <div class="chalk-step-row${isFinal ? ' is-final' : ''}">
            ${drawChalkStepSvg(scene.sceneType, sIdx)}
            <div class="chalk-step-body">
              <div class="chalk-step-title">${escapeSvgTxt(stepItem.title)}</div>
              ${txt ? `<div class="chalk-step-text">${escapeSvgTxt(txt)}</div>` : ''}
              ${stepItem.calcLines?.length ? `<div class="chalk-calc-strip">${stepItem.calcLines.map(c => `<div class="chalk-line is-calc">${escapeSvgTxt(c)}</div>`).join('')}</div>` : ''}
            </div>
          </div>`;
      }).join('');

      board.innerHTML = `
        <div class="chalk-head ${ok ? 'is-ok' : 'is-bad'}">
          <b>${ok ? '✓ Lousa' : '🧑‍🏫 Resolva Comigo'}</b>
          <div class="chalk-tools">
            <span class="chalk-step-tag">${stepCursor + 1}/${scene.steps.length}</span>
            <button class="chalk-tool" id="replayChalkBtn" type="button" title="Redesenhar">↺</button>
            <button class="chalk-tool${padOpen ? ' is-on' : ''}" id="togglePadBtn" type="button" title="Rascunhar com o dedo">✏️</button>
            <button class="chalk-tool" id="speakChalkBtn" type="button" title="Ouvir explicação">🔊</button>
          </div>
        </div>
        <div class="chalk-canvas-wrap" id="chalkWrap">
          <div class="chalk-feed">${feedHtml}</div>
          <canvas class="chalk-sketch-pad${padOpen ? ' is-active' : ''}" id="chalkPad"></canvas>
          <button class="chalk-clear-pad${padOpen ? ' is-active' : ''}" id="clearPadBtn" type="button">Limpar</button>
        </div>
        ${chHtml}
        <button class="chalk-btn${isLast ? ' is-done' : ''}" id="understoodBtn" type="button">${isLast ? 'Entendi · Próxima ✓' : 'Continuar →'}</button>
      `;

      wireSketchPad();
      board.querySelector('#prevChalkBtn')?.addEventListener('click', () => { stepCursor--; renderStep(); });
      board.querySelector('#replayChalkBtn')?.addEventListener('click', () => renderStep());
      board.querySelector('#speakChalkBtn')?.addEventListener('click', () => speakStep(st));
      board.querySelector('#togglePadBtn')?.addEventListener('click', () => { padOpen = !padOpen; renderStep(); });
      board.querySelectorAll('.chalk-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          if (challengeAnswered) return;
          challengeAnswered = true;
          const ci = Number(btn.dataset.ci);
          board.querySelectorAll('.chalk-pill').forEach(b => {
            const bci = Number(b.dataset.ci);
            if (bci === ch.correctIdx) b.classList.add('is-right');
            else if (bci === ci) b.classList.add('is-wrong');
          });
        });
      });
      board.querySelector('#understoodBtn').addEventListener('click', () => {
        sfx()?.click();
        if (!isLast) {
          stepCursor++;
          renderStep();
        } else {
          window.speechSynthesis?.cancel?.();
          next();
        }
      });
    }

    renderStep();
    $('#explain').replaceChildren(board);
    requestAnimationFrame(() => board.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  function answer(index) {
    if (answered || !session) return;
    tick();
    if (!session) return;
    const ps = pState();
    const q = queue[at], ok = index === q.answer, now = Date.now();
    const previous = ps.records[q.id] || { attempts: 0, correct: 0, wrong: 0, hard: 0 };
    const day = ps.days[E.localDay(now)] || { done: 0, correct: 0, reviewed: 0 };
    const oldDone = day.done;
    day.done++;
    if (ok) day.correct++;
    if (previous.attempts) day.reviewed++;
    ps.days[E.localDay(now)] = day;
    ps.done++;
    if (ok) ps.correct++;

    const record = {
      ...previous,
      subject: q.subject,
      topic: q.topic,
      attempts: previous.attempts + 1,
      correct: previous.correct + (ok ? 1 : 0),
      lastOutcome: ok ? 'pending' : 'wrong',
      lastAt: now,
      lastMs: Math.round(questionMs),
      timeMs: (previous.timeMs || 0) + Math.round(questionMs)
    };
    const oldHud = computePlayerHud();
    const mode = manifest?.mode || 'pos_edital';
    ps.records[q.id] = ok ? E.schedule(record, true, 'good', now, mode) : E.schedule(record, false, null, now, mode);
    E.updateCanonicalRecord(state, q, ok, ok ? 'good' : null, now);

    // Errou: o tópico entra na fila da revisão automática de hoje, sem
    // zerar o histórico de revisões já feitas.
    if (!ok) {
      const pack = findCadernoPack(q);
      if (pack && !pack.isDynamic) {
        ps.cadernoReviews ||= {};
        const prev = lousaRevFor(pack) || { count: 0, lastAt: 0, nextAt: 0 };
        if (!prev.nextAt || prev.nextAt > now) {
          ps.cadernoReviews[pack.id] = { count: prev.count || 0, lastAt: prev.lastAt || 0, nextAt: now };
        }
      }
    }

    sessionResult.done++;
    if (ok) sessionResult.correct++;
    sessionResult.totalMs += questionMs;
    const sub = sessionResult.subjects[q.subject] || { subject: q.subject, done: 0, correct: 0, wrong: 0, timeMs: 0 };
    sub.done++;
    if (ok) sub.correct++; else sub.wrong++;
    sub.timeMs += questionMs;
    sessionResult.subjects[q.subject] = sub;

    renderFeedback(index);
    persistSession();
    renderStats();
    renderHome();

    const unlocked = E.unlockAchievements(state, now);
    if (unlocked.length > 0) save();
    sessionResult.awards.push(...unlocked.map(a => a.id));

    if (ok) {
      sessionResult.combo = (sessionResult.combo || 0) + 1;
      state.bestCombo = Math.max(state.bestCombo || 0, sessionResult.combo);
      const baseXp = 15 + Math.min(20, (sessionResult.combo - 1) * 5);
      const boostMult = state.xpBoostUntil > Date.now() ? 2 : 1;
      const xpGain = (hintUsedThisQ ? Math.max(5, Math.round(baseXp * 0.5)) : baseXp) * boostMult;
      const coinGain = session?.isBonus ? 8 : 4;
      state.coins = (state.coins || 0) + coinGain;
      sessionResult.coinsEarned = (sessionResult.coinsEarned || 0) + coinGain;
      sessionResult.xpEarned = (sessionResult.xpEarned || 0) + xpGain;

      if (session?.bossHp !== undefined) {
        const dmg = sessionResult.combo >= 3 ? 40 : 20;
        session.bossHp = Math.max(0, session.bossHp - dmg);
        renderBossBar();
        if (sessionResult.combo >= 3) showOverlayFx(`💥 CRÍTICO -${dmg} HP!`, 'gold');
      }

      sfx()?.correct(sessionResult.combo);
      const chosenBtn = $('#answers')?.querySelectorAll('.answer')?.[index];
      sfx()?.popXp(chosenBtn, `+${xpGain} XP · +${coinGain}🪙`);
      flyXpToHud(chosenBtn, xpGain);
      applyTurboCardClass(sessionResult.combo);
      if (sessionResult.combo >= 3 && $('#comboBadge')) {
        $('#comboBadge').hidden = false;
        $('#comboBadge').textContent = `⚡ MODO TURBO ${sessionResult.combo}x`;
      }
      if (sessionResult.combo === 3 || sessionResult.combo === 5 || sessionResult.combo === 10) {
        showOverlayFx(`🔥 MODO TURBO ${sessionResult.combo}x!`, 'gold');
      }
    } else {
      sessionResult.combo = 0;
      applyTurboCardClass(0);
      const quizCard = document.querySelector('#quiz .quiz-card');
      if (quizCard) {
        quizCard.classList.remove('shake-hit');
        void quizCard.offsetWidth;
        quizCard.classList.add('shake-hit');
      }
      if ($('#comboBadge')) $('#comboBadge').hidden = true;
      sfx()?.wrong();
      if (session?.lives > 0) {
        session.livesLeft = Math.max(0, (session.livesLeft ?? session.lives) - 1);
        if ($('#livesPill')) $('#livesPill').textContent = '❤️'.repeat(session.livesLeft);
        if (session.livesLeft <= 0) {
          setTimeout(() => openLivesOutModal(), 360);
        }
      }
    }
    renderPowerupBar();
    save();
    renderHud();
    const newHud = computePlayerHud();
    if (newHud.level > oldHud.level) {
      sfx()?.levelUp();
      sfx()?.burstConfetti(36);
      showOverlayFx(`⚡ SUBIU PARA O NÍVEL ${newHud.level}!`, 'gold');
    } else if (unlocked.length > 0) {
      sfx()?.levelUp();
      sfx()?.burstConfetti(30);
      showOverlayFx(`🏅 ${unlocked[0].title}! (+30 XP)`, 'gold');
    } else if (oldDone < dailyGoal() && day.done >= dailyGoal()) {
      openChestModal('🎉 Meta Diária Concluída!', 'Você ganhou +50 🪙 Moedas e +1 🛡️ Escudo!', 50, 1);
    }
  }

  function setConfidence(level) {
    if (confidenceSaved || !answered || !session) return;
    const ps = pState(), q = queue[at], now = Date.now();
    const mode = manifest?.mode || 'pos_edital';
    ps.records[q.id] = E.schedule(ps.records[q.id], true, level, now, mode);
    E.updateCanonicalRecord(state, q, true, level, now);
    const unlocked = E.unlockAchievements(state, now);
    sessionResult.awards.push(...unlocked.map(a => a.id));
    confidenceSaved = true;
    persistSession();
    if ($('#confidence')) $('#confidence').hidden = true;
    const msg = document.createElement('small');
    msg.className = 'review-note';
    msg.textContent = ps.records[q.id].retired
      ? 'Excelente. Questão blindada e concluída na fila.'
      : `Revisão agendada para daqui a ${E.formatDuration(ps.records[q.id].dueAt - now)}.`;
    $('#explain').append(msg);
  }

  function tagErrorCause(cause) {
    if (causeSaved || answered === false) return;
    const ps = pState();
    ps.errorCauses[cause] = (ps.errorCauses[cause] || 0) + 1;
    causeSaved = true;
    persistSession();
    if ($('#errorCauseBox')) $('#errorCauseBox').hidden = true;
    if (cause === 'base') {
      $('#inlineTheoryCard').hidden = false;
      toast('Abrimos a base rápida do tópico acima para consolidar o conceito.');
    } else if (cause === 'trap') {
      toast('Marcado como pegadinha de banca no seu diagnóstico.');
    } else {
      toast('Causa registrada no seu perfil.');
    }
  }

  function next() {
    if (!answered) return;
    if (!confidenceSaved && $('#confidence') && !$('#confidence').hidden) setConfidence('hard');
    if (session.minutes && at + 1 >= queue.length) {
      const remaining = filtered().filter(q => !queue.some(item => item.id === q.id));
      const refill = manifest?.mode === 'pre_edital'
        ? E.buildPreEditalQueue(remaining, pState(), state, manifest, pState().role, 30, Date.now())
        : E.buildQueue(remaining, pState(), manifest, pState().role, 30, Date.now(), state);
      queue.push(...E.diversifySessionOptions(refill, (session.shuffleSeed || 0) + queue.length));
    }
    at++;
    draw();
    persistSession();
  }

  function start() {
    if (!bank.length) return toast('Banco ainda carregando.');
    const ps = pState();
    const role = $('#role').value || manifest.roles[0]?.id;
    if (!role) return toast('Selecione um cargo.');
    if (ps.activeSession && !confirm('Há uma sessão pausada. Iniciar outra encerrará a anterior. Continuar?')) return;
    ps.role = role;
    save();
    const modeVal = $('#mode').value;
    const minutes = modeVal === 'time15' ? 15 : modeVal === 'time30' ? 30 : 0;
    const count = modeVal === 'custom' ? Math.max(1, Math.min(100, Number($('#customCount').value) || 10)) : modeVal === 'count20' ? 20 : 10;
    const pool = filtered();
    if (modeVal === 'guided') {
      const easy = pool.filter(q => q.difficulty === 'easy').slice(0, 5);
      const med = pool.filter(q => q.difficulty === 'medium').slice(0, 5);
      queue = [...easy, ...med];
      if (!queue.length) queue = E.buildQueue(pool, ps, manifest, role, 10, Date.now(), state);
    } else {
      queue = manifest?.mode === 'pre_edital'
        ? E.buildPreEditalQueue(pool, ps, state, manifest, role, minutes ? 80 : count, Date.now())
        : E.buildQueue(pool, ps, manifest, role, minutes ? 80 : count, Date.now(), state);
    }
    if (!queue.length) return toast('Nenhuma questão disponível agora com esses filtros.');
    beginSession(minutes, modeVal, { lives: 3 });
  }

  function beginSession(minutes, kind, opts = {}) {
    const shuffleSeed = Date.now();
    if (E.diversifySessionOptions && Array.isArray(queue)) {
      queue = E.diversifySessionOptions(queue, shuffleSeed);
    }
    session = {
      shuffleSeed,
      minutes,
      kind,
      lives: opts.lives || 0,
      livesLeft: opts.lives || 0,
      bossHp: opts.bossHp,
      campaignMission: opts.campaignMission || null,
      isBonus: Boolean(opts.isBonus)
    };
    sessionMs = 0;
    at = 0;
    session.usedHint = false;
    lastTick = performance.now();
    sessionResult = { done: 0, correct: 0, combo: 0, totalMs: 0, coinsEarned: 0, xpEarned: 0, subjects: {}, awards: [] };
    if ($('#comboBadge')) $('#comboBadge').hidden = true;
    $('#sessionSummary').hidden = true;
    show('quiz');
    draw();
    renderSessionCountdown();
    persistSession();
    clearInterval(timer);
    timer = setInterval(tick, 250);
  }

  function startReview() {
    if (!bank.length) return;
    const ps = pState();
    if (ps.activeSession && !confirm('Há uma sessão pausada. Iniciar revisão encerrará a anterior. Continuar?')) return;
    const role = $('#role').value;
    queue = E.reviewQueue(bank, ps, role, $('#reviewKind').value, Number($('#reviewAmount').value));
    if (!queue.length) return toast('Nenhuma questão desse tipo para revisar.');
    beginSession(0, 'review');
  }

  function openLivesOutModal() {
    if (!session || !$('#livesOutModal')) return;
    const coins = state.coins || 0;
    const freeHearts = state.powerups?.heart || 0;
    if ($('#livesOutCoins')) $('#livesOutCoins').textContent = `Você tem 🪙 ${coins} moedas`;
    const box = $('#livesOutActions');
    box.replaceChildren();
    if (freeHearts > 0) {
      const bUse = document.createElement('button');
      bUse.type = 'button';
      bUse.className = 'blue';
      bUse.textContent = `❤️ Usar +1 Vida (${freeHearts} no inventário)`;
      bUse.addEventListener('click', () => {
        state.powerups.heart--;
        session.livesLeft = 1;
        if ($('#livesPill')) $('#livesPill').textContent = '❤️';
        $('#livesOutModal').hidden = true;
        save(); renderHud(); sfx()?.chestOpen?.();
      });
      box.append(bUse);
    }
    if (coins >= 35) {
      const bBuy = document.createElement('button');
      bBuy.type = 'button';
      bBuy.className = 'blue';
      bBuy.textContent = '🪙 Comprar +1 Vida (35 🪙)';
      bBuy.addEventListener('click', () => {
        state.coins = (state.coins || 0) - 35;
        session.livesLeft = 1;
        if ($('#livesPill')) $('#livesPill').textContent = '❤️';
        $('#livesOutModal').hidden = true;
        save(); renderHud(); sfx()?.chestOpen?.();
        toast('❤️ +1 Vida comprada!');
      });
      box.append(bBuy);
    } else if (freeHearts <= 0) {
      const warn = document.createElement('p');
      warn.style.cssText = 'margin:0 0 6px;font-size:12.5px;color:#fbbf24';
      warn.textContent = 'Moedas insuficientes para comprar vida (custa 35 🪙).';
      box.append(warn);
      const bReload = document.createElement('button');
      bReload.type = 'button';
      bReload.className = 'blue';
      bReload.textContent = '❤️ Recarregar vidas';
      bReload.addEventListener('click', () => {
        session.livesLeft = 3;
        if ($('#livesPill')) $('#livesPill').textContent = '❤️❤️❤️';
        $('#livesOutModal').hidden = true;
        persistSession();
        toast('❤️❤️❤️ Vidas recarregadas!');
      });
      box.append(bReload);
    }
    const bRestart = document.createElement('button');
    bRestart.type = 'button';
    bRestart.className = 'outline';
    bRestart.textContent = '🔄 Reiniciar missão';
    bRestart.addEventListener('click', () => {
      $('#livesOutModal').hidden = true;
      const m = session?.campaignMission;
      const isB = session?.isBonus;
      const mins = session?.minutes || 0;
      const k = session?.kind || 'regular';
      if (m) startTrailNode(m, isB);
      else beginSession(mins, k, { lives: 3 });
    });
    box.append(bRestart);
    $('#livesOutModal').hidden = false;
  }

  function pause(fromPopstate = false) {
    if (!session) return;
    tick();
    if (!session) return;
    persistSession();
    clearInterval(timer);
    timer = null;
    session = null;
    renderResume();
    show('study', fromPopstate);
    toast('Sessão pausada com segurança.');
  }

  function resume() {
    const ps = pState(), saved = ps.activeSession;
    if (!saved || !bank.length) return;
    const byId = new Map(bank.map(q => [q.id, q]));
    if (!saved.queueIds?.length || saved.queueIds.some(id => !byId.has(id)) || saved.at >= saved.queueIds.length) {
      ps.activeSession = null; save(); renderResume();
      return toast('Sessão antiga incompatível removida.');
    }
    queue = E.diversifySessionOptions ? E.diversifySessionOptions(saved.queueIds.map(id => byId.get(id)), saved.shuffleSeed || 0) : saved.queueIds.map(id => byId.get(id));
    at = saved.at;
    let restoredMission = saved.campaignMission || null;
    if (restoredMission && Array.isArray(restoredMission.bonusQuestionIds)) {
      restoredMission = { ...restoredMission, bonusQuestions: restoredMission.bonusQuestionIds.map(id => byId.get(id)).filter(Boolean) };
    }
    session = {
      shuffleSeed: saved.shuffleSeed || 0,
      minutes: saved.minutes || 0,
      kind: saved.kind || 'regular',
      lives: saved.lives || 0,
      livesLeft: saved.livesLeft ?? saved.lives ?? 0,
      bossHp: saved.bossHp,
      campaignMission: restoredMission,
      isBonus: Boolean(saved.isBonus)
    };
    sessionMs = saved.sessionMs || 0;
    lastTick = performance.now();
    sessionResult = saved.result || { done: 0, correct: 0, combo: 0, totalMs: 0, subjects: {}, awards: [] };
    show('quiz');
    draw(saved);
    renderSessionCountdown();
    renderResume();
    clearInterval(timer);
    timer = setInterval(tick, 250);
  }

  function finish(timedOut = false) {
    if (!session) return;
    const ps = pState();
    const endedSession = session;
    const totalQ = queue.length || 1;
    clearInterval(timer);
    timer = null;
    session = null;
    ps.activeSession = null;
    const summary = $('#sessionSummary');
    const incompleteTimeout = Boolean(timedOut && sessionResult.done < totalQ);
    if (sessionResult.done || incompleteTimeout) {
      const doneQ = sessionResult.done;
      const acc = doneQ ? sessionResult.correct / doneQ : 0;
      const accPct = Math.round(acc * 100);
      const rows = Object.values(sessionResult.subjects).sort((a, b) => a.correct / a.done - b.correct / b.done);
      summary.innerHTML = incompleteTimeout
        ? `<h3>⏰ Tempo esgotado</h3><p>${doneQ} de ${totalQ} questões concluídas · ${sessionResult.correct} acertos · ${E.formatClock(sessionMs)}</p>`
        : `<h3>Sessão concluída</h3><p>${doneQ} questões · ${sessionResult.correct} acertos · ${accPct}% de aproveitamento · ${E.formatClock(sessionMs)} estudados</p><p><b>Próximo foco sugerido:</b> ${rows[0]?.subject || '—'} (${rows[0]?.wrong || 0} erro(s)).</p>`;
      summary.hidden = false;

      if (!incompleteTimeout && doneQ > 0) {
        if (!endedSession.usedHint) state.noHintMissions = (state.noHintMissions || 0) + 1;
        if (endedSession.lives > 0 && endedSession.livesLeft === endedSession.lives) {
          state.cleanSurvivalMissions = (state.cleanSurvivalMissions || 0) + 1;
        }
      }
      if (incompleteTimeout) {
        const ratio = sessionResult.correct / totalQ;
        const earnedStars = ratio >= 0.75 ? 3 : ratio >= 0.4 ? 2 : doneQ > 0 ? 1 : 0;
        if ($('#victoryModal')) {
          if ($('#victoryIcon')) $('#victoryIcon').textContent = '⏰';
          if ($('#victoryStars')) $('#victoryStars').textContent = '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
          $('#victoryTitle').textContent = 'Tempo Esgotado!';
          if ($('#victoryMsg')) {
            $('#victoryMsg').hidden = false;
            $('#victoryMsg').textContent = `Você concluiu ${doneQ} de ${totalQ} questões (${sessionResult.correct} acertos).`;
          }
          $('#vicXp').textContent = `+${sessionResult.xpEarned || sessionResult.correct * 15}`;
          $('#vicCoins').textContent = `+${sessionResult.coinsEarned || 0} 🪙`;
          $('#vicAcc').textContent = `${accPct}%`;
          $('#victoryModal').hidden = false;
        }
      } else if (endedSession.campaignMission) {
        const m = endedSession.campaignMission;
        const passedBoss = !(endedSession.lives > 0 && (endedSession.livesLeft ?? 0) <= 0);
        if (endedSession.isBonus) {
          ps.bonusDone ||= [];
          if (!ps.bonusDone.includes(m.globalIdx)) ps.bonusDone.push(m.globalIdx);
          const bonusCoins = 30;
          state.coins = (state.coins || 0) + bonusCoins;
          state.powerups.fifty = (state.powerups.fifty || 0) + 1;
          sfx()?.burstConfetti(32);
          showOverlayFx(`💎 +3 BÔNUS! +${bonusCoins} 🪙 + 1 ✂️!`, 'gold');
        } else if (passedBoss) {
          const prevIdx = ps.campaignIndex || 0;
          ps.campaignIndex = Math.max(prevIdx, m.globalIdx + 1);
          if (ps.campaignIndex > prevIdx) {
            window.__tqWalkFrom = m.globalIdx;
            window.__tqWalkTo = m.globalIdx + 1;
          }
          ps.missionStars ||= {};
          const prevSt = ps.missionStars[m.globalIdx] || { stars: 0, perfect: false };
          const earnedStars = accPct >= 80 ? 3 : accPct >= 60 ? 2 : 1;
          ps.missionStars[m.globalIdx] = {
            stars: Math.max(prevSt.stars || 0, earnedStars),
            perfect: Boolean(prevSt.perfect || accPct === 100)
          };
          const perfBonus = accPct === 100 ? 15 : 0;
          const totalCoins = (m.rewardCoins || 25) + perfBonus;
          state.coins = (state.coins || 0) + totalCoins;
          if (m.isBoss) state.shields = (state.shields || 0) + 1;
          if (m.isMidChest || m.isBoss) state.powerups.freeze = (state.powerups.freeze || 0) + 1;
          lastVictoryMission = m;
          if ($('#victoryModal')) {
            if ($('#victoryIcon')) $('#victoryIcon').textContent = '🏆';
            if ($('#victoryStars')) $('#victoryStars').textContent = '⭐'.repeat(earnedStars) + '☆'.repeat(3 - earnedStars);
            if ($('#victoryMsg')) $('#victoryMsg').hidden = true;
            $('#victoryTitle').textContent = m.isBoss ? `👑 ${m.title} Derrotado!` : m.isMidChest ? '🎁 Surpresa da Missão 3!' : `✓ ${m.title} Concluída!`;
            $('#vicXp').textContent = `+${sessionResult.xpEarned || sessionResult.correct * 15}`;
            $('#vicCoins').textContent = `+${totalCoins} 🪙`;
            $('#vicAcc').textContent = `${accPct}%`;
            $('#victoryModal').hidden = false;
            sfx()?.chestOpen?.();
            sfx()?.burstConfetti(36);
          }
        } else {
          toast('💔 O Chefão resistiu! Tente novamente ou use ❤️ na Loja.');
        }
      }
    }
    save();
    renderStudyHub();
    renderHome();
    show('study');
  }

  let pendingChest = null;
  function openChestModal(title, desc, bonusCoins = 50, shields = 1) {
    pendingChest = { bonusCoins, shields };
    if ($('#chestTitle')) $('#chestTitle').textContent = title;
    if ($('#chestDesc')) $('#chestDesc').textContent = desc;
    if ($('#chestModal')) $('#chestModal').hidden = false;
  }

  function claimChest() {
    if (!$('#chestModal') || $('#chestModal').hidden) return;
    $('#chestModal').hidden = true;
    const c = pendingChest || { bonusCoins: 50, shields: 1 };
    pendingChest = null;
    state.coins = (state.coins || 0) + (c.bonusCoins || 50);
    state.shields = (state.shields || 0) + (c.shields || 0);
    save();
    renderHud();
    sfx()?.chestOpen?.();
    sfx()?.burstConfetti(42);
    showOverlayFx(`🎁 +${c.bonusCoins || 50} 🪙 · +${c.shields} 🛡️ Escudo!`, 'gold');
    renderProfile();
  }

  // --- OFFICIAL EXAM SIMULATOR ---
  function persistMockSnapshot() {
    if (!mockState) return;
    const ps = pState();
    ps.pausedMock = {
      role: mockState.role,
      at: mockState.at,
      remainingMs: mockState.remainingMs,
      questionIds: mockState.questions.map(q => q.id),
      answers: { ...mockState.answers },
      flagged: [...mockState.flagged],
      timeByQ: { ...mockState.timeByQ }, shuffleSeed: mockState.shuffleSeed || 0
    };
    save();
  }

  function launchNewOfficialMock() {
    const ps = pState();
    ps.pausedMock = null;
    save();
    const role = $('#role').value || manifest.roles[0]?.id;
    const shuffleSeed = Date.now();
    const questions = E.diversifySessionOptions(E.buildOfficialMock(bank, manifest, role), shuffleSeed);
    if (!questions.length) return toast('Banco insuficiente para montar o simulado.');
    const durationMs = (manifest.exam.durationHours || 4) * 3600000;
    mockState = {
      role,
      shuffleSeed,
      questions,
      at: 0,
      answers: {},
      flagged: new Set(),
      struck: {},
      timeByQ: {},
      remainingMs: durationMs,
      lastTick: performance.now()
    };
    $('#mockKicker').textContent = `${manifest.exam.board} · Simulado Oficial`;
    $('#mockTitle').textContent = manifest.title;
    show('mockView');
    renderMockQuestion();
    clearInterval(mockTimer);
    mockTimer = setInterval(tickMock, 500);
  }

  function startOfficialMock() {
    if (!bank.length) return toast('Banco ainda carregando.');
    const ps = pState();
    if (ps.pausedMock?.questionIds?.length) {
      const byId = new Map(bank.map(q => [q.id, q]));
      const qs = ps.pausedMock.questionIds.map(id => byId.get(id)).filter(Boolean);
      if (qs.length === ps.pausedMock.questionIds.length && $('#mockResumeModal')) {
        $('#mockResumeDesc').textContent = `Questão ${ps.pausedMock.at + 1}/${qs.length} · ${E.formatClock(ps.pausedMock.remainingMs)} restantes`;
        $('#mockResumeModal').hidden = false;
        return;
      }
      ps.pausedMock = null;
      save();
    }
    launchNewOfficialMock();
  }

  function tickMock() {
    if (!mockState) return;
    const now = performance.now();
    const delta = Math.max(0, now - mockState.lastTick);
    mockState.lastTick = now;
    const q = mockState.questions[mockState.at];
    if (q) mockState.timeByQ[q.id] = (mockState.timeByQ[q.id] || 0) + delta;
    mockState.remainingMs = Math.max(0, mockState.remainingMs - delta);
    const totalSec = Math.floor(mockState.remainingMs / 1000);
    const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    $('#mockClock').textContent = `${h}:${m}:${s}`;
    if (mockState.remainingMs <= 0) finishOfficialMock(true);
  }

  function renderMockQuestion() {
    const q = mockState.questions[mockState.at];
    const roleDef = manifest.roles.find(r => r.id === mockState.role) || manifest.roles[0];
    const subDef = roleDef.subjects.find(s => s.name === q.subject);
    const ppq = subDef?.pointsPerQuestion || manifest.exam.pointsPerQuestion || 1;
    $('#mockSubject').textContent = `Questão ${mockState.at + 1}/${mockState.questions.length} · ${q.subject}`;
    $('#mockWeight').textContent = `Peso: ${ppq} pt(s)`;
    $('#mockFlagBtn').classList.toggle('active', mockState.flagged.has(q.id));
    $('#mockStatement').innerHTML = formatBoardHtml(q.statement, true);

    const struckSet = mockState.struck[q.id] || new Set();
    const chosen = mockState.answers[q.id];
    $('#mockAnswers').replaceChildren(...q.options.map((opt, idx) => {
      const wrap = document.createElement('div');
      wrap.className = 'answer-wrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `answer${chosen === idx ? ' selected' : ''}${struckSet.has(idx) ? ' struck' : ''}`;
      btn.innerHTML = `<b>${String.fromCharCode(65 + idx)}</b><span>${formatBoardHtml(opt, false)}</span>`;
      btn.addEventListener('click', () => {
        mockState.answers[q.id] = idx;
        persistMockSnapshot();
        renderMockQuestion();
      });
      const strike = document.createElement('button');
      strike.type = 'button';
      strike.className = `strike-btn${struckSet.has(idx) ? ' on' : ''}`;
      strike.title = 'Riscar alternativa';
      strike.textContent = '×';
      strike.addEventListener('click', () => {
        mockState.struck[q.id] ||= new Set();
        if (mockState.struck[q.id].has(idx)) mockState.struck[q.id].delete(idx);
        else mockState.struck[q.id].add(idx);
        renderMockQuestion();
      });
      wrap.append(btn, strike);
      return wrap;
    }));

    $('#mockPrev').disabled = mockState.at === 0;
    $('#mockNext').disabled = mockState.at >= mockState.questions.length - 1;
    $('#mockAnsweredCount').textContent = `${Object.keys(mockState.answers).length}/${mockState.questions.length}`;
    $('#mockGrid').replaceChildren(...mockState.questions.map((item, idx) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'mock-cell';
      if (mockState.answers[item.id] !== undefined) cell.classList.add('answered');
      if (mockState.flagged.has(item.id)) cell.classList.add('flagged');
      if (idx === mockState.at) cell.classList.add('current');
      cell.textContent = String(idx + 1);
      cell.addEventListener('click', () => { mockState.at = idx; renderMockQuestion(); });
      return cell;
    }));
  }

  function finishOfficialMock(forced = false) {
    if (!mockState) return;
    const blank = mockState.questions.length - Object.keys(mockState.answers).length;
    if (!forced && blank > 0 && !confirm(`Ainda há ${blank} questão(ões) em branco. Deseja finalizar e corrigir agora?`)) return;
    clearInterval(mockTimer);
    mockTimer = null;
    const result = E.scoreOfficialMock(mockState.questions, mockState.answers, mockState.timeByQ, manifest, mockState.role);

    const ps = pState(), now = Date.now(), dayKey = E.localDay(now);
    ps.pausedMock = null;
    ps.days[dayKey] ||= { done: 0, correct: 0, reviewed: 0 };
    for (const q of mockState.questions) {
      const ans = mockState.answers[q.id];
      if (ans === undefined) continue;
      const ok = ans === q.answer;
      ps.done++;
      if (ok) ps.correct++;
      ps.days[dayKey].done++;
      if (ok) ps.days[dayKey].correct++;
      const prev = ps.records[q.id] || { attempts: 0, correct: 0, wrong: 0, hard: 0 };
      const rec = { ...prev, subject: q.subject, topic: q.topic, attempts: prev.attempts + 1, correct: prev.correct + (ok ? 1 : 0), lastAt: now, timeMs: (prev.timeMs || 0) + Math.round(mockState.timeByQ[q.id] || 0) };
      ps.records[q.id] = E.schedule(rec, ok, ok ? 'easy' : null, now, manifest.mode || 'pos_edital');
      E.updateCanonicalRecord(state, q, ok, ok ? 'easy' : null, now);
    }
    ps.mockHistory.push({ finishedAt: now, totalPoints: result.totalPoints, maxPoints: result.maxPoints, passed: result.passed, correctCount: result.correctCount, totalQuestions: result.totalQuestions });
    E.unlockAchievements(state, now);
    save();

    $('#mockResultHeadline').textContent = `${result.totalPoints} / ${result.maxPoints} pontos`;
    $('#mockResultBanner').className = `insight ${result.passed ? 'good' : ''}`;
    $('#mockResultBanner').textContent = result.passed
      ? `APROVADO NO CORTE (${result.minimumTotalPoints} pts mínimos). Você atingiu ${result.totalPoints} pontos (${result.correctCount}/${result.totalQuestions} acertos).`
      : `ABAIXO DO CORTE (${result.minimumTotalPoints} pts exigidos). Você somou ${result.totalPoints} pontos (${result.correctCount}/${result.totalQuestions} acertos). Foque nos pontos de maior ganho abaixo.`;
    $('#mockResultMetrics').innerHTML = `
      <div class="metric"><b>${result.totalPoints}</b><small>pontos obtidos</small></div>
      <div class="metric"><b>${result.correctCount}/${result.totalQuestions}</b><small>acertos</small></div>
      <div class="metric"><b>${result.wrongCount}</b><small>erros</small></div>
      <div class="metric"><b>${result.blankCount}</b><small>em branco</small></div>`;
    $('#mockResultSubjects').replaceChildren(...result.subjects.map(s => {
      const row = document.createElement('div');
      row.className = 'subject-row';
      const avgMs = Math.round((s.timeMs || 0) / Math.max(1, s.questions));
      row.innerHTML = `<strong>${s.name} — ${s.points.toFixed(1)} / ${s.maxPoints.toFixed(1)} pts</strong><small>${s.correct}/${s.questions} acertos (${Math.round(s.accuracy * 100)}%) · peso ${s.pointsPerQuestion} pt/q · ${E.formatClock(avgMs)}/q</small><div class="meter"><i style="width:${Math.round(s.accuracy * 100)}%"></i></div>`;
      return row;
    }));
    $('#mockResultGains').replaceChildren(...(result.bestGainSubjects.slice(0, 4).map(s => {
      const row = document.createElement('div');
      row.className = 'subject-row';
      row.innerHTML = `<strong>${s.name}</strong><small>${s.lostPoints.toFixed(1)} pontos deixados na mesa (${s.questions - s.correct} erro(s)/branco(s) × ${s.pointsPerQuestion} pts)</small>`;
      return row;
    })));
    lastFinishedMock = {
      questions: mockState.questions,
      answers: { ...mockState.answers },
      flagged: new Set(mockState.flagged),
      role: mockState.role
    };
    mockReviewFilter = (result.wrongCount + result.blankCount) > 0 ? 'wrong' : 'all';
    renderMockReview();
    mockState = null;
    renderHome();
    renderStudyHub();
    show('mockResultView');
  }

  function renderMockReview() {
    if (!lastFinishedMock) return;
    document.querySelectorAll('#mockReviewControls button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mockFilter === mockReviewFilter);
    });
    const roleDef = manifest?.roles?.find(r => r.id === lastFinishedMock.role) || manifest?.roles?.[0];
    const weightBySub = new Map((roleDef?.subjects || []).map(s => [s.name, s.pointsPerQuestion || manifest?.exam?.pointsPerQuestion || 1]));

    const items = lastFinishedMock.questions.map((q, idx) => ({ q, idx })).filter(({ q }) => {
      const ans = lastFinishedMock.answers[q.id];
      if (mockReviewFilter === 'wrong') return ans === undefined || ans !== q.answer;
      if (mockReviewFilter === 'flagged') return lastFinishedMock.flagged.has(q.id);
      return true;
    });

    if (!items.length) {
      $('#mockReviewList').replaceChildren(Object.assign(document.createElement('p'), {
        className: 'quiet',
        textContent: mockReviewFilter === 'flagged' ? 'Nenhuma questão marcada para revisão neste simulado.' : 'Nenhum erro ou questão em branco neste simulado!'
      }));
      return;
    }

    $('#mockReviewList').replaceChildren(...items.map(({ q, idx }) => {
      const ans = lastFinishedMock.answers[q.id];
      const isBlank = ans === undefined;
      const isRight = !isBlank && ans === q.answer;
      const statusClass = isRight ? 'is-right' : isBlank ? 'is-blank' : 'is-wrong';
      const pillClass = isRight ? 'ok' : isBlank ? 'blank' : 'bad';
      const pillText = isRight ? '✓ Acertou' : isBlank ? '○ Em branco' : '✗ Errou';
      const ppq = weightBySub.get(q.subject) || 1;
      const markedFlag = lastFinishedMock.flagged.has(q.id) ? ' · ⚑ Marcada' : '';

      const card = document.createElement('article');
      card.className = `mock-review-card ${statusClass}`;

      const head = document.createElement('div');
      head.className = 'mock-review-head';
      head.innerHTML = `<strong>Questão ${idx + 1} · ${q.subject} (${ppq} pt)${markedFlag}</strong><span class="mock-status-pill ${pillClass}">${pillText}</span>`;

      const stmt = document.createElement('p');
      stmt.innerHTML = formatBoardHtml(q.statement, true);

      const choiceLine = document.createElement('p');
      choiceLine.className = 'quiet';
      const rightLetter = String.fromCharCode(65 + q.answer);
      const userLetter = isBlank ? 'Em branco' : `${String.fromCharCode(65 + ans)}) ${q.options[ans]}`;
      choiceLine.innerHTML = `<b>Sua resposta:</b> ${userLetter}<br><b>Gabarito oficial:</b> ${rightLetter}) ${q.options[q.answer]}`;

      const details = document.createElement('details');
      details.className = 'whywrong-box';
      details.open = !isRight;
      const sum = document.createElement('summary');
      sum.textContent = 'Ver passo a passo, explicação dos distratores e atalho';

      const body = document.createElement('div');
      if (Array.isArray(q.stepByStep) && q.stepByStep.length) {
        const guide = document.createElement('div');
        guide.className = 'beginner-guide';
        guide.innerHTML = `<b class="beginner-title">Entenda do zero · passo a passo</b><ol>${q.stepByStep.map(s => `<li>${s}</li>`).join('')}</ol>`;
        body.append(guide);
      }
      const exp = document.createElement('p');
      exp.className = 'answer-explanation';
      exp.innerHTML = formatBoardHtml(q.explanation, false);
      body.append(exp);

      if (Array.isArray(q.whyWrong) && q.whyWrong.length) {
        const ul = document.createElement('ul');
        ul.className = 'whywrong-list';
        q.whyWrong.forEach((txt, i) => {
          const li = document.createElement('li');
          li.className = `whywrong-item${i === q.answer ? ' is-right' : ''}`;
          li.textContent = `${String.fromCharCode(65 + i)}) ${txt}`;
          ul.append(li);
        });
        body.append(ul);
      }

      const sc = E.studyShortcut(q);
      const tip = document.createElement('div');
      tip.className = 'shortcut-block';
      tip.innerHTML = `<div class="shortcut-head"><b>Atalho de prova</b><span class="shortcut-badge">${sc.type}</span></div><p class="shortcut-text">${sc.text}</p>`;
      body.append(tip);

      details.append(sum, body);
      card.append(head, stmt, choiceLine, details);
      return card;
    }));
  }

  let leagueExpanded = false;
  let progressTabId = null;
  let achFilter = 'Todas';
  let realLeaderboardPlayers = [];

  function getLeaderboardSelfId() {
    const pin = localStorage.getItem('tq-sync-pin') || '';
    if (/^\d{4}$/.test(pin)) return `pin:${pin}`;
    let cid = localStorage.getItem('tq-client-id');
    if (!cid) {
      cid = 'u_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('tq-client-id', cid);
    }
    return cid;
  }

  function currentWeekKey() {
    const d = new Date();
    const dayOfWeek = (d.getDay() + 6) % 7;
    return E.localDay(Date.now() - dayOfWeek * 86400000);
  }

  async function syncLeaderboard(pushSelf = false) {
    const week = currentWeekKey();
    const selfId = getLeaderboardSelfId();
    try {
      if (pushSelf) {
        const lg = E.computeLeague(state);
        const res = await fetch('/api/leaderboard', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: selfId,
            name: String(state.playerName || '').trim() || 'Concurseiro',
            avatar: state.avatar || 'default',
            xp: lg.weekXp || 0,
            week
          })
        });
        const j = await res.json().catch(() => null);
        if (j?.ok && Array.isArray(j.players)) realLeaderboardPlayers = j.players;
      } else {
        const res = await fetch(`/api/leaderboard?week=${encodeURIComponent(week)}`, { cache: 'no-store' });
        const j = await res.json().catch(() => null);
        if (j?.ok && Array.isArray(j.players)) realLeaderboardPlayers = j.players;
      }
    } catch {}
  }

  async function renderProfile() {
    await loadCadernoPiloto();
    const ps = pState();
    const now = Date.now();
    const revMap = ps.cadernoReviews || {};
    const pilotList = cadernoPilotoCache || [];

    // Build unified topic list from bank + pilot packs (só os do produto ativo)
    const productPacks = productLousaPacks();
    const topicMap = new Map();
    for (const p of productPacks) {
      topicMap.set(p.topicTitle, { key: p.id, title: p.topicTitle, subject: p.subject, isPilot: true, pack: p, count: 0 });
    }
    for (const q of bank) {
      if (!q.topic) continue;
      if (!topicMap.has(q.topic)) {
        const matched = findCadernoPack(q);
        topicMap.set(q.topic, { key: matched.id, title: q.topic, subject: q.subject, isPilot: !matched.isDynamic, pack: matched, count: 0 });
      }
      topicMap.get(q.topic).count++;
    }

    let dueCount = 0, todayCount = 0, okCount = 0;
    const allTopics = [...topicMap.values()].map(t => {
      const rv = lousaRevFor(t.pack);
      const nextAt = rv?.nextAt || 0;
      let status = 'new';
      if (rv) {
        if (nextAt < now - 86400000) { status = 'due'; dueCount++; }
        else if (nextAt <= now + 86400000) { status = 'today'; todayCount++; }
        else { status = 'ok'; okCount++; }
      }
      return { ...t, status, rv };
    });

    if ($('#revDueCount')) $('#revDueCount').textContent = dueCount;
    if ($('#revTodayCount')) $('#revTodayCount').textContent = todayCount;
    if ($('#revOkCount')) $('#revOkCount').textContent = okCount;
    const health = (dueCount + todayCount + okCount) === 0 ? 88 : Math.round(((okCount + todayCount * 0.5) / Math.max(1, dueCount + todayCount + okCount)) * 100);
    if ($('#revThermoPin')) {
      $('#revThermoPin').style.left = `${Math.max(8, Math.min(94, health))}%`;
      $('#revThermoPin').textContent = health >= 70 ? '😊' : health >= 40 ? '😐' : '🥵';
    }
    if ($('#revStatusLabel')) {
      $('#revStatusLabel').textContent = dueCount > 0 ? `${dueCount} vencida(s)` : 'Em dia';
      $('#revStatusLabel').style.color = dueCount > 0 ? '#fda4af' : '#86efac';
    }
    if ($('#revMemPct')) $('#revMemPct').textContent = `${Math.max(65, health)}%`;

    const nextTopic = allTopics.find(t => t.status === 'due') || allTopics.find(t => t.status === 'today') || allTopics.find(t => t.isPilot) || allTopics[0];
    // Revisão automática completa (Etapa 3): fila com vencidos, de hoje e
    // novos, em sequência, sem precisar escolher tópico por tópico.
    const autoQueue = [
      ...allTopics.filter(t => t.status === 'due'),
      ...allTopics.filter(t => t.status === 'today'),
      ...allTopics.filter(t => t.status === 'new')
    ];
    function startAutoReview() {
      if (!autoQueue.length) { showOverlayFx('✅ Revisão em dia: nada vencido por aqui.'); return; }
      const openAt = (i) => {
        const t = autoQueue[i];
        openCadernoVivo(t.pack, 0, null, {
          queueLabel: `Revisão automática · ${i + 1} de ${autoQueue.length}`,
          doneLabel: i < autoQueue.length - 1 ? 'Próxima revisão →' : 'Concluir revisão ✓',
          onDone: () => {
            if (i < autoQueue.length - 1) openAt(i + 1);
            else {
              renderProfile();
              showOverlayFx(`🎉 Revisão automática concluída: ${autoQueue.length} tópico(s) revisado(s).`);
            }
          }
        });
      };
      openAt(0);
    }
    if ($('#revNowBtn')) {
      $('#revNowBtn').innerHTML = autoQueue.length
        ? `<span class="rev-now-main">🔁 Revisão Automática · ${autoQueue.length} tópico(s)</span><span class="rev-now-topic">Começa por: ${escapeSvgTxt(autoQueue[0].title)}</span>`
        : '<span class="rev-now-main">🔁 Revisão Automática</span><span class="rev-now-topic">Tudo em dia por aqui</span>';
      $('#revNowBtn').onclick = startAutoReview;
    }

    const filters = [
      { id: 'all', label: 'Todos' },
      { id: 'pilot', label: '✨ Explicação na Lousa' },
      { id: 'due', label: `🔥 Para Revisar (${dueCount + todayCount})` }
    ];
    if ($('#revFilterBar')) {
      $('#revFilterBar').replaceChildren(...filters.map(f => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `pill-tab${revFilterMode === f.id ? ' is-active' : ''}`;
        b.textContent = f.label;
        b.onclick = () => { sfx()?.click(); revFilterMode = f.id; renderProfile(); };
        return b;
      }));
    }

    const filtered = allTopics.filter(t => {
      if (revFilterMode === 'pilot') return t.isPilot;
      if (revFilterMode === 'due') return t.status === 'due' || t.status === 'today';
      return true;
    });

    if ($('#revTopicsList')) {
      $('#revTopicsList').replaceChildren(...filtered.map(t => {
        const card = document.createElement('div');
        card.className = 'rev-topic-card';
        const badgeCls = t.status === 'due' ? 'is-due' : t.status === 'ok' ? 'is-ok' : 'is-pilot';
        const badgeTxt = t.status === 'due' ? 'Atrasada' : t.status === 'ok' ? 'Em dia ✓' : t.isPilot ? `${t.pack.explanations.length} explicações` : 'Novo';
        card.innerHTML = `
          <div class="rev-topic-top">
            <div><b>${escapeSvgTxt(t.title)}</b><div class="quiet" style="font-size:11.5px">${escapeSvgTxt(t.subject)}</div></div>
            <span class="rev-badge ${badgeCls}">${badgeTxt}</span>
          </div>
          <div class="rev-topic-actions">
            <button class="blue" type="button" style="flex:1;padding:8px 10px;font-size:12px">📖 Explicação na Lousa</button>
          </div>
        `;
        card.querySelector('button').onclick = () => { sfx()?.click(); openCadernoVivo(t.pack, 0); };
        return card;
      }));
    }
  }

  async function renderProgressAndLeagueInProfile() {
    await syncLeaderboard(true);
    if (E.computeLeagueLeaderboard && $('#leagueTitle')) {
      const lb = E.computeLeagueLeaderboard(state, Date.now(), realLeaderboardPlayers, getLeaderboardSelfId());
      const lg = lb.league;
      $('#leagueTitle').textContent = `${lg.icon} Liga ${lg.name}`;
      if ($('#leagueMeta')) $('#leagueMeta').innerHTML = `${lg.weekXp}/${lg.nextMin} XP/sem · 🛡️ <span id="shieldCount">${state.shields || 0}</span>`;
      if ($('#leagueBar')) $('#leagueBar').style.width = `${lg.pct}%`;
      if ($('#leagueBoard')) {
        let rowsToShow = lb.rows;
        if (!leagueExpanded && lb.rows.length > 5) {
          const userIdx = lb.rows.findIndex(r => r.isUser);
          const pick = new Set([0, 1, 2]);
          if (userIdx > 0) pick.add(userIdx - 1);
          if (userIdx >= 0) pick.add(userIdx);
          rowsToShow = lb.rows.filter((_, idx) => pick.has(idx));
        }
        $('#leagueBoard').replaceChildren(...rowsToShow.map(r => {
          const row = document.createElement('div');
          row.className = `league-row is-${r.zone}${r.isUser ? ' is-me' : ''}`;
          row.innerHTML = `<span><b>#${r.rank}</b> ${escapeSvgTxt(r.icon)} ${escapeSvgTxt(r.name)}</span><span>${r.xp} XP</span>`;
          return row;
        }));
      }
      if ($('#leagueExpandBtn')) {
        $('#leagueExpandBtn').textContent = leagueExpanded ? 'Recolher ranking ▴' : `Ver ranking completo (${lb.rows.length}) ▾`;
      }
    }
    const ps = pState();
    if ($('#profileDone')) $('#profileDone').textContent = ps.done;
    if ($('#profileCorrect')) $('#profileCorrect').textContent = ps.correct;
    if ($('#profileWrong')) $('#profileWrong').textContent = Math.max(0, ps.done - ps.correct);
    const accVal = ps.done ? Math.round((ps.correct / ps.done) * 100) : 0;
    if ($('#profileAccuracy')) $('#profileAccuracy').textContent = ps.done ? `${accVal}%` : '—';
    if ($('#profileAccRing')) {
      const circ = 263.9;
      $('#profileAccRing').style.strokeDashoffset = String(circ * (1 - (ps.done ? accVal / 100 : 0)));
    }
    if ($('#profileTime')) $('#profileTime').textContent = E.formatDuration(ps.totalStudyMs || 0);
    const uniqueSolved = bank.filter(q => ps.records?.[q.id]?.attempts > 0).length;
    if ($('#profileRemainingTotal')) $('#profileRemainingTotal').textContent = `${Math.max(0, bank.length - uniqueSolved)} de ${bank.length}`;

    if ($('#progressRemaining') && catalog?.products) {
      if (!progressTabId || !catalog.products.some(p => p.id === progressTabId)) {
        progressTabId = activeProductId || catalog.products[0]?.id;
      }
      if ($('#progressTabBar')) {
        $('#progressTabBar').replaceChildren(...catalog.products.map(entry => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `pill-tab${entry.id === progressTabId ? ' is-active' : ''}`;
          const ico = entry.id.includes('bancarias') ? '🏦' : '🚨';
          btn.textContent = `${ico} ${entry.id.includes('bancarias') ? 'Bancárias' : 'GCM Parnaíba'}`;
          btn.addEventListener('click', () => { sfx()?.click(); progressTabId = entry.id; renderProgressAndLeagueInProfile(); });
          return btn;
        }));
      }
      const selectedEntry = catalog.products.find(p => p.id === progressTabId) || catalog.products[0];
      const remCards = [];
      if (selectedEntry) {
        const bundle = await loadProductBundle(selectedEntry).catch(() => null);
        if (bundle) {
          const eps = E.getProductState(state, selectedEntry.id);
          const totalQ = bundle.bank.length;
          const doneQ = bundle.bank.filter(q => eps.records?.[q.id]?.attempts > 0).length;
          const pct = totalQ ? Math.round((doneQ / totalQ) * 100) : 0;

          const subjectsMap = new Map();
          for (const q of bundle.bank) {
            const s = subjectsMap.get(q.subject) || { total: 0, done: 0 };
            s.total++;
            if (eps.records?.[q.id]?.attempts > 0) s.done++;
            subjectsMap.set(q.subject, s);
          }
          const subRowsHtml = [...subjectsMap.entries()].map(([name, info]) => {
            const spct = info.total ? Math.round((info.done / info.total) * 100) : 0;
            return `<div class="subj-energy-row"><div class="subj-energy-head"><span>${name}</span><b>${info.done}/${info.total}</b></div><div class="subj-energy-bar"><i style="width:${spct}%"></i></div></div>`;
          }).join('');

          const card = document.createElement('details');
          card.className = 'subject-row progress-expand';
          card.open = true;
          card.innerHTML = `<summary><div class="layer-head"><strong>${selectedEntry.title}</strong><span class="tag">${doneQ}/${totalQ} · ${pct}%</span></div><div class="meter"><i style="width:${pct}%"></i></div></summary><div class="subj-energy-list">${subRowsHtml}</div>`;
          remCards.push(card);
        }
      }
      $('#progressRemaining').replaceChildren(...remCards);
    }
  }

  function normAchCat(cat) {
    if (cat === 'Volume') return 'Trilha';
    if (cat === 'Combo & Precisão' || cat === 'Revisão & Erro' || cat === 'Simulados & Domínio') return 'Mestre';
    if (cat === 'Constância') return 'Ofensiva';
    return cat || 'Trilha';
  }

  function renderAchievementsView() {
    renderProgressAndLeagueInProfile();
    const awards = state.achievements || {};
    const ctx = E.achievementContext(state);
    const hud = computePlayerHud();
    const unlockedCount = E.ACHIEVEMENTS.filter(a => awards[a.id]).length;
    const achPct = Math.round((unlockedCount / Math.max(1, E.ACHIEVEMENTS.length)) * 100);
    if ($('#achievementsSummary')) {
      $('#achievementsSummary').textContent = `🏆 ${unlockedCount} / ${E.ACHIEVEMENTS.length} · Nv.${hud.level}`;
    }
    if ($('#achievementBar')) {
      $('#achievementBar').style.width = `${achPct}%`;
    }
    if ($('#almostThereGrid')) {
      const closest = E.ACHIEVEMENTS
        .filter(a => !awards[a.id])
        .map(a => {
          const cur = Math.min(a.target, a.value(ctx));
          return { a, cur, pct: Math.round((cur / Math.max(1, a.target)) * 100) };
        })
        .sort((x, y) => y.pct - x.pct || x.a.target - y.a.target)
        .slice(0, 2);
      $('#almostThereGrid').replaceChildren(...closest.map(({ a, cur, pct }) => {
        const el = document.createElement('div');
        el.className = 'almost-card';
        el.innerHTML = `<span class="ico">${a.icon}</span><div class="info"><b>${a.title}</b><small>Quase lá · ${cur}/${a.target}</small><div class="ach-bar"><i style="width:${pct}%"></i></div></div>`;
        return el;
      }));
    }
    const cats = ['Todas', 'Trilha', 'Estrelas', 'Mestre', 'Ofensiva', 'Coleção'];
    if ($('#achFilterBar')) {
      $('#achFilterBar').replaceChildren(...cats.map(c => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `pill-tab${c === achFilter ? ' is-active' : ''}`;
        btn.textContent = c;
        btn.addEventListener('click', () => { sfx()?.click(); achFilter = c; renderAchievementsView(); });
        return btn;
      }));
    }
    if ($('#achievementGrid')) {
      const list = achFilter === 'Todas'
        ? E.ACHIEVEMENTS
        : E.ACHIEVEMENTS.filter(a => normAchCat(a.cat) === achFilter);
      $('#achievementGrid').replaceChildren(...list.map(a => {
        const card = document.createElement('div');
        const unlocked = Boolean(awards[a.id]);
        card.className = `achievement${unlocked ? '' : ' locked'}`;
        const cur = Math.min(a.target, a.value(ctx));
        const pct = Math.round((cur / Math.max(1, a.target)) * 100);
        card.innerHTML = `<div class="icon">${a.icon}</div><strong>${a.title}</strong><small>${unlocked ? '✓ +30 XP' : `${cur}/${a.target}`}</small><div class="ach-bar"><i style="width:${unlocked ? 100 : pct}%"></i></div>`;
        card.addEventListener('click', () => toast(`${a.icon} ${a.title}: ${a.desc}`));
        return card;
      }));
    }
    const nextAward = E.ACHIEVEMENTS.find(a => !awards[a.id]);
    if ($('#achievementProgress')) {
      $('#achievementProgress').textContent = nextAward ? `Próxima: ${nextAward.icon} ${nextAward.title} (${Math.min(nextAward.target, nextAward.value(ctx))}/${nextAward.target})` : '🏆 Todas desbloqueadas!';
    }
    const savedPin = localStorage.getItem('tq-sync-pin') || '';
    if ($('#syncTopCard')) $('#syncTopCard').hidden = /^\d{4}$/.test(savedPin);
    if ($('#currentPinBadge')) $('#currentPinBadge').textContent = /^\d{4}$/.test(savedPin) ? `#${savedPin}` : '(não conectado)';
    if ($('#syncPinInput') && savedPin && !$('#syncPinInput').value) $('#syncPinInput').value = savedPin;
    if ($('#playerNameInput')) $('#playerNameInput').value = state.playerName || '';
    if ($('#profileAvatarPreview')) {
      const curAv = E.AVATARS?.find(a => a.id === state.avatar) || { icon: '⚡' };
      $('#profileAvatarPreview').textContent = curAv.icon;
    }
    if ($('#avatarPickerGrid') && E.AVATARS) {
      $('#avatarPickerGrid').replaceChildren(...E.AVATARS.map(av => {
        const owned = av.price === 0 || (state.ownedAvatars || []).includes(av.id);
        const active = (state.avatar || 'default') === av.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `avatar-opt${active ? ' is-active' : ''}${owned ? '' : ' is-locked'}`;
        btn.innerHTML = `<span>${av.icon}</span><small>${owned ? av.name : `${av.price}🪙`}</small>`;
        btn.addEventListener('click', () => {
          sfx()?.click();
          if (!owned) {
            if ((state.coins || 0) < av.price) return toast(`Precisa de ${av.price} 🪙 na Loja!`);
            state.coins -= av.price;
            state.ownedAvatars ||= ['default'];
            state.ownedAvatars.push(av.id);
          }
          state.avatar = av.id;
          save();
          renderHud();
          renderAchievementsView();
          syncLeaderboard(true);
          toast(`${av.icon} Avatar ${av.name} selecionado!`);
        });
        return btn;
      }));
    }
    $('#footerStatus').textContent = savedPin ? `⚡ TurboQuest · ID ${savedPin}` : '⚡ TurboQuest';
  }

  async function syncWithFourDigitPin(pinRaw) {
    const pin = String(pinRaw || '').trim();
    const statusEl = $('#syncPinStatus');
    if (!/^\d{4}$/.test(pin)) {
      if (statusEl) statusEl.textContent = 'Digite exatamente 4 números (ex: 4829).';
      return;
    }
    localStorage.setItem('tq-sync-pin', pin);
    if (statusEl) statusEl.textContent = `Sincronizando ID ${pin}…`;
    try {
      const getRes = await fetch('/api/sync', { cache: 'no-store', headers: { 'x-tq-pin': pin } });
      const getJson = await getRes.json().catch(() => null);
      if (getRes.status === 501 || getJson?.reason === 'kv_not_configured') {
        if (statusEl) statusEl.textContent = `ID ${pin} salvo neste aparelho. Para nuvem entre dispositivos, vincule o KV "TQ_SYNC" no Cloudflare Pages (ou use "Copiar backup").`;
        return;
      }
      if (!getRes.ok) throw new Error(getJson?.error || `Erro ${getRes.status}`);
      if (getJson?.found && getJson?.payload?.products) {
        const merged = E.mergeStates(state, getJson.payload);
        Object.assign(state, merged);
        localStorage.setItem(E.STORAGE_KEY, JSON.stringify(state));
      }
      const postRes = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, payload: state })
      });
      if (!postRes.ok) throw new Error('Falha ao salvar na nuvem.');
      renderHud();
      renderTrailMap();
      renderHome();
      renderProfile();
      renderAchievementsView();
      if (statusEl) statusEl.textContent = `✓ ID ${pin} sincronizado na nuvem! Use o mesmo ID em qualquer dispositivo.`;
      toast(`☁️ Progresso sincronizado (ID ${pin})`);
    } catch (err) {
      if (statusEl) statusEl.textContent = `Erro ao sincronizar: ${err.message}`;
    }
  }

  // --- SUPABASE NON-DESTRUCTIVE SYNC ---
  function authStatus(message) { if ($('#authStatus')) $('#authStatus').textContent = message; }
  function setAuthUi() {
    if ($('#authForm')) $('#authForm').hidden = !!auth;
    if ($('#signOut')) $('#signOut').hidden = !auth;
    renderProfile();
  }
  async function supabase(path, options = {}, token = auth?.access_token) {
    const response = await fetch(`${authConfig.supabaseUrl}${path}`, {
      ...options,
      headers: { apikey: authConfig.supabaseAnonKey, 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.msg || data?.error_description || data?.message || `Erro ${response.status}`);
    return data;
  }
  async function refreshAuth() {
    if (!auth?.refresh_token) throw new Error('Sessão expirada.');
    const nextAuth = await supabase('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: auth.refresh_token }) }, null);
    auth = nextAuth;
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    setAuthUi();
    return auth;
  }
  async function cloudGet() {
    const path = `/rest/v1/tq_progress?user_id=eq.${encodeURIComponent(auth.user.id)}&select=payload,updated_at`;
    try { return (await supabase(path))[0] || null; }
    catch (err) { if (/401|JWT|expired/i.test(err.message)) { await refreshAuth(); return (await supabase(path))[0] || null; } throw err; }
  }
  async function cloudPut() {
    const payload = { user_id: auth.user.id, payload: state, updated_at: new Date().toISOString() };
    try { await supabase('/rest/v1/tq_progress?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify(payload) }); }
    catch (err) { if (/401|JWT|expired/i.test(err.message)) { await refreshAuth(); await supabase('/rest/v1/tq_progress?on_conflict=user_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify(payload) }); } else throw err; }
  }
  async function syncProgress() {
    if (!auth || !syncReady || syncing || !dirty) return;
    syncing = true; dirty = false;
    authStatus(`Conectado como ${auth.user.email} · sincronizando…`);
    try { await cloudPut(); authStatus(`Conectado como ${auth.user.email} · sincronizado na nuvem`); }
    catch (err) { dirty = true; authStatus(`Salvo localmente; sincronização pendente: ${err.message}`); }
    finally { syncing = false; if (dirty && navigator.onLine) { clearTimeout(syncTimer); syncTimer = setTimeout(syncProgress, 10000); } }
  }
  async function restoreCloud() {
    syncReady = false;
    const remote = await cloudGet();
    if (remote?.payload?.products) {
      const merged = E.mergeStates(state, remote.payload);
      Object.assign(state, merged);
      localStorage.setItem(E.STORAGE_KEY, JSON.stringify(state));
    }
    syncReady = true;
    dirty = true;
    await syncProgress();
    renderHome();
    renderStudyHub();
    setAuthUi();
  }
  async function initAuth() {
    try {
      authConfig = await fetch('/api/config', { cache: 'no-store' }).then(r => r.json());
      if (!authConfig.supabaseUrl || !authConfig.supabaseAnonKey) {
        authStatus('Sincronização na nuvem não configurada. Seu progresso continua salvo neste aparelho.');
  if ($('#authForm')) $('#authForm').hidden = true;
        return;
      }
      auth = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
      if (auth) {
        try { await refreshAuth(); await restoreCloud(); }
        catch (err) { auth = null; localStorage.removeItem(AUTH_KEY); authStatus(`Entre novamente: ${err.message}`); }
      } else authStatus('Entre ou crie uma conta para mesclar seu progresso entre dispositivos.');
    } catch { authStatus('Modo offline: progresso salvo neste aparelho.'); }
    setAuthUi();
  }
  async function submitAuth(kind) {
    if (!authConfig?.supabaseUrl) return;
    const email = $('#authEmail').value.trim(), password = $('#authPassword').value;
    if (!email || password.length < 6) return authStatus('Informe e-mail válido e senha de pelo menos 6 caracteres.');
    authStatus(kind === 'signup' ? 'Criando conta…' : 'Entrando…');
    try {
      const data = kind === 'signup'
        ? await supabase('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ email, password }) }, null)
        : await supabase('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) }, null);
      if (!data.access_token) { authStatus('Conta criada. Confirme seu e-mail e entre.'); return; }
      auth = data; localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      await restoreCloud(); $('#authPassword').value = '';
    } catch (err) { authStatus(`Erro: ${err.message}`); }
    setAuthUi();
  }

  // --- EVENTS ---
  const NOTIF_KEY = 'tq-notif-enabled';

  function updateNotifBtn() {
    const btn = $('#notifToggle');
    if (!btn) return;
    const supported = 'Notification' in window;
    const active = supported && Notification.permission === 'granted' && localStorage.getItem(NOTIF_KEY) !== '0';
    btn.textContent = active ? '🔔' : '🔕';
    btn.style.opacity = active ? '1' : '.68';
  }

  async function sendSmartNotification(title, body, tag) {
    if (!('Notification' in window) || Notification.permission !== 'granted' || localStorage.getItem(NOTIF_KEY) === '0') return;
    try {
      const reg = await navigator.serviceWorker?.getRegistration();
      if (reg?.showNotification) {
        await reg.showNotification(title, { body, tag, renotify: false });
        return;
      }
      new Notification(title, { body, tag });
    } catch {}
  }

  function runSmartNotifications() {
    if (!catalog) return;
    const todayKey = E.localDay();
    const totalToday = Object.values(state.products || {}).reduce((acc, p) => acc + (p?.days?.[todayKey]?.done || 0), 0);
    const ctx = E.achievementContext(state);
    const hour = new Date().getHours();

    if (ctx.streak > 0 && totalToday === 0 && hour >= 18 && localStorage.getItem('tq-notif-streak') !== todayKey) {
      localStorage.setItem('tq-notif-streak', todayKey);
      sendSmartNotification('🔥 Ofensiva em risco!', `Sua sequência de ${ctx.streak} dia(s) vence à meia-noite. Faça 5 questões!`, 'tq-streak');
      return;
    }

    const ps = pState();
    const dueCount = E.reviewQueue(bank, ps, ps.role, 'all', Infinity).length;
    if (dueCount >= 3 && localStorage.getItem('tq-notif-review') !== todayKey) {
      localStorage.setItem('tq-notif-review', todayKey);
      sendSmartNotification('🔄 Revisão pronta no TurboQuest', `${dueCount} questões esperando para blindar sua memória.`, 'tq-review');
      return;
    }

    if (manifest?.exam?.examDate && localStorage.getItem('tq-notif-exam') !== todayKey) {
      const daysLeft = Math.ceil((new Date(`${manifest.exam.examDate}T08:00:00`).getTime() - Date.now()) / 86400000);
      if (daysLeft > 0 && daysLeft <= 30) {
        localStorage.setItem('tq-notif-exam', todayKey);
        sendSmartNotification(`⏳ Faltam ${daysLeft} dias!`, `${manifest.title}: foco no que mais cai hoje.`, 'tq-exam');
      }
    }
  }

  if ($('#notifToggle')) {
    updateNotifBtn();
    $('#notifToggle').addEventListener('click', async () => {
      sfx()?.click();
      if (!('Notification' in window)) return toast('Seu navegador não suporta notificações.');
      if (Notification.permission === 'denied') return toast('Permissão bloqueada no navegador.');
      if (Notification.permission !== 'granted') {
        const res = await Notification.requestPermission();
        if (res !== 'granted') { updateNotifBtn(); return toast('Notificações não autorizadas.'); }
        localStorage.setItem(NOTIF_KEY, '1');
        updateNotifBtn();
        sendSmartNotification('⚡ TurboQuest ativado!', 'Avisaremos apenas no momento certo para você não perder sua ofensiva.', 'tq-welcome');
        return toast('🔔 Notificações inteligentes ativadas!');
      }
      const next = localStorage.getItem(NOTIF_KEY) === '0' ? '1' : '0';
      localStorage.setItem(NOTIF_KEY, next);
      updateNotifBtn();
      toast(next === '1' ? '🔔 Notificações inteligentes ativadas!' : '🔕 Notificações silenciadas.');
    });
  }

  if ($('#soundToggle')) {
    $('#soundToggle').addEventListener('click', () => {
      const m = sfx()?.toggleMute();
      $('#soundToggle').textContent = m ? '🔇' : '🔊';
      toast(m ? 'Sons silenciados.' : 'Sons interativos ativados!');
    });
  }

  if ($('#logoHome')) $('#logoHome').addEventListener('click', () => { sfx()?.click(); if (session) pause(); show('home'); });
  if ($('#navHome')) $('#navHome').addEventListener('click', () => { sfx()?.click(); if (session) pause(); show('home'); });
  if ($('#openProduct')) $('#openProduct').addEventListener('click', () => { renderProductDetails(); show('product'); });
  $('#productBack').addEventListener('click', () => show('home'));
  $('#productStart').addEventListener('click', () => { if (pState().activeSession) { resume(); return; } renderTrailMap(); show('study'); });
  if ($('#oppPrev')) $('#oppPrev').addEventListener('click', () => scrollCarousel('#libraryCards', -1));
  if ($('#oppNext')) $('#oppNext').addEventListener('click', () => scrollCarousel('#libraryCards', 1));
  if ($('#studPrev')) $('#studPrev').addEventListener('click', () => scrollCarousel('#studyingNowCards', -1));
  if ($('#studNext')) $('#studNext').addEventListener('click', () => scrollCarousel('#studyingNowCards', 1));
  if ($('#openTheoryHub')) $('#openTheoryHub').addEventListener('click', openTheoryHub);
  $('#theoryBack').addEventListener('click', () => show('study'));
  if ($('#back')) $('#back').addEventListener('click', () => show('home'));
  if ($('#studyBackBtn')) $('#studyBackBtn').addEventListener('click', () => { sfx()?.click(); show('home'); });
  $('#openProfile').addEventListener('click', () => { sfx()?.click(); if (session) pause(); renderProfile(); show('profile'); });
  if ($('#profileBack')) $('#profileBack').addEventListener('click', () => show(activeProductId ? 'study' : 'home'));
  if ($('#leagueExpandBtn')) $('#leagueExpandBtn').addEventListener('click', () => { leagueExpanded = !leagueExpanded; renderProgressAndLeagueInProfile(); });
  if ($('#openAchievements')) $('#openAchievements').addEventListener('click', () => { sfx()?.click(); if (session) pause(); renderAchievementsView(); show('achievementsView'); });
  if ($('#achievementsBack')) $('#achievementsBack').addEventListener('click', () => show(activeProductId ? 'study' : 'home'));
  if ($('#syncPinBtn')) $('#syncPinBtn').addEventListener('click', () => syncWithFourDigitPin($('#syncPinInput')?.value));
  if ($('#syncPinInput')) {
    $('#syncPinInput').addEventListener('input', e => {
      const clean = String(e.target.value || '').replace(/\D/g, '').slice(0, 4);
      if (e.target.value !== clean) e.target.value = clean;
      if (/^\d{4}$/.test(clean)) syncWithFourDigitPin(clean);
    });
    $('#syncPinInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        syncWithFourDigitPin(e.target.value);
      }
    });
  }
  if ($('#syncPinTopBtn')) $('#syncPinTopBtn').addEventListener('click', () => syncWithFourDigitPin($('#syncPinTopInput')?.value));
  if ($('#genPinTopBtn')) $('#genPinTopBtn').addEventListener('click', () => {
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    if ($('#syncPinTopInput')) $('#syncPinTopInput').value = pin;
    syncWithFourDigitPin(pin);
  });
  if ($('#saveProfileBtn')) $('#saveProfileBtn').addEventListener('click', () => {
    const name = String($('#playerNameInput')?.value || '').trim().slice(0, 24);
    state.playerName = name;
    save();
    syncLeaderboard(true);
    toast(name ? `✓ Nome "${name}" salvo no Perfil e Ranking!` : 'Nome removido.');
  });
  if ($('#genPinBtn')) $('#genPinBtn').addEventListener('click', () => {
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    if ($('#syncPinInput')) $('#syncPinInput').value = pin;
    syncWithFourDigitPin(pin);
  });

  if ($('#routineMinutes')) $('#routineMinutes').addEventListener('change', () => { pState().routine.minutesPerDay = Number($('#routineMinutes').value); save(); renderStats(); });
  if ($('#routineDays')) $('#routineDays').addEventListener('change', () => { pState().routine.daysPerWeek = Number($('#routineDays').value); save(); });

  if ($('#toggleFilters')) $('#toggleFilters').addEventListener('click', () => { if ($('#customize')) $('#customize').hidden = !$('#customize').hidden; });
  if ($('#role')) $('#role').addEventListener('change', () => { pState().role = $('#role').value; save(); renderStudyHub(); renderReviewCount(); });
  if ($('#subject')) $('#subject').addEventListener('change', renderTopics);
  if ($('#mode')) $('#mode').addEventListener('change', () => { if ($('#customCountField')) $('#customCountField').hidden = $('#mode').value !== 'custom'; });
  if ($('#clear')) $('#clear').addEventListener('click', () => { if ($('#subject')) $('#subject').value = ''; renderTopics(); if ($('#topic')) $('#topic').value = ''; if ($('#difficulty')) $('#difficulty').value = ''; if ($('#strategicFocus')) $('#strategicFocus').value = ''; });
  if ($('#apply')) $('#apply').addEventListener('click', () => { if ($('#customize')) $('#customize').hidden = true; toast('Filtros aplicados.'); });
  if ($('#trainHighYield')) $('#trainHighYield').addEventListener('click', () => {
    if ($('#subject')) $('#subject').value = ''; renderTopics(); if ($('#topic')) $('#topic').value = ''; if ($('#difficulty')) $('#difficulty').value = '';
    if ($('#strategicFocus')) $('#strategicFocus').value = 'high_yield';
    start();
  });
  if ($('#trainTraps')) $('#trainTraps').addEventListener('click', () => {
    if ($('#subject')) $('#subject').value = ''; renderTopics(); if ($('#topic')) $('#topic').value = ''; if ($('#difficulty')) $('#difficulty').value = '';
    if ($('#strategicFocus')) $('#strategicFocus').value = 'traps';
    start();
  });

  if ($('#begin')) $('#begin').addEventListener('click', start);
  if ($('#startMock')) $('#startMock').addEventListener('click', startOfficialMock);
  if ($('#reviewNow')) $('#reviewNow').addEventListener('click', startReview);
  if ($('#reviewKind')) $('#reviewKind').addEventListener('change', renderReviewCount);
  if ($('#resume')) $('#resume').addEventListener('click', resume);
  if ($('#resumeRestart')) $('#resumeRestart').addEventListener('click', () => {
    const saved = pState().activeSession;
    const mission = saved?.campaignMission
      ? { globalIdx: saved.campaignMission.globalIdx, title: saved.campaignMission.title, isBoss: saved.campaignMission.isBoss, questions: [] }
      : null;
    if (mission) {
      // Abre a mesma folha de escolha do nó da trilha (continuar/recomeçar).
      const node = document.querySelector(`.duo-node[data-global-idx="${mission.globalIdx}"]`);
      if (node) { node.click(); return; }
    }
    if (saved && confirm('Recomeçar a missão do zero? O progresso das questões respondidas é mantido.')) {
      const ps = pState();
      ps.activeSession = null;
      save();
      renderResume();
      renderHome();
      toast('Missão liberada para recomeçar na trilha.');
    }
  });
  if ($('#endPaused')) $('#endPaused').addEventListener('click', () => { resume(); if (session) finish(); });
  if ($('#quit')) $('#quit').addEventListener('click', pause);
  if ($('#quizBackBtn')) $('#quizBackBtn').addEventListener('click', () => { sfx()?.click(); pause(); });
  if ($('#next')) $('#next').addEventListener('click', next);
  if ($('#easy')) $('#easy').addEventListener('click', () => setConfidence('easy'));
  if ($('#hard')) $('#hard').addEventListener('click', () => setConfidence('hard'));
  if ($('#hintEmojiBtn')) $('#hintEmojiBtn').addEventListener('click', () => {
    if (answered || !$('#inlineTheoryCard')) return;
    $('#inlineTheoryCard').hidden = !$('#inlineTheoryCard').hidden;
    if (!$('#inlineTheoryCard').hidden) {
      if (session) session.usedHint = true;
      if ((state.powerups?.hintFree || 0) > 0) {
        state.powerups.hintFree--;
        save();
        toast('💡 Dica grátis usada!');
      } else {
        hintUsedThisQ = true;
      }
    }
  });
  if ($('#fiftyEmojiBtn')) $('#fiftyEmojiBtn').addEventListener('click', () => {
    if (answered) return;
    if (!(state.powerups?.fifty > 0)) return toast('Sem ✂️ 50/50 — compre na Loja!');
    const q = queue[at];
    const btns = [...($('#answers')?.children || [])];
    const wrongIdx = btns.map((_, i) => i).filter(i => i !== q.answer && !btns[i].disabled);
    if (wrongIdx.length < 2) return;
    state.powerups.fifty--;
    if (session) session.usedHint = true;
    wrongIdx.slice(0, 2).forEach(i => { btns[i].disabled = true; btns[i].style.opacity = '.32'; });
    save(); renderPowerupBar(); sfx()?.click();
  });
  if ($('#favBtn')) $('#favBtn').addEventListener('click', () => {
    const q = queue[at];
    if (!q) return;
    state.favorites ||= {};
    if (state.favorites[q.id]) delete state.favorites[q.id];
    else state.favorites[q.id] = Date.now();
    save();
    const isFav = Boolean(state.favorites[q.id]);
    $('#favBtn').textContent = isFav ? '⭐' : '☆';
    $('#favBtn').classList.toggle('is-fav', isFav);
    toast(isFav ? '⭐ Salva nos favoritos!' : 'Removida dos favoritos.');
  });
  if ($('#noteBtn')) $('#noteBtn').addEventListener('click', () => {
    if ($('#noteBox')) $('#noteBox').hidden = !$('#noteBox').hidden;
  });
  if ($('#saveNoteBtn')) $('#saveNoteBtn').addEventListener('click', () => {
    const q = queue[at];
    if (!q) return;
    state.notes ||= {};
    const txt = String($('#noteInput')?.value || '').trim();
    if (txt) state.notes[q.id] = txt;
    else delete state.notes[q.id];
    save();
    if ($('#noteBox')) $('#noteBox').hidden = true;
    if ($('#noteBtn')) $('#noteBtn').classList.toggle('is-fav', Boolean(txt));
    toast(txt ? '📝 Anotação salva!' : 'Anotação removida.');
  });
  if ($('#openFlashcardsBtn')) $('#openFlashcardsBtn').addEventListener('click', () => { sfx()?.click(); openTheoryHub(); });
  if ($('#flashcardBox')) $('#flashcardBox').addEventListener('click', () => { flashcardFlipped = !flashcardFlipped; renderFlashcard(); });
  if ($('#fcPrev')) $('#fcPrev').addEventListener('click', () => { flashcardIdx--; flashcardFlipped = false; renderFlashcard(); });
  if ($('#fcNext')) $('#fcNext').addEventListener('click', () => { flashcardIdx++; flashcardFlipped = false; renderFlashcard(); });
  if ($('#noTimerToggle')) {
    $('#noTimerToggle').classList.toggle('is-on', noTimerMode);
    $('#noTimerToggle').addEventListener('click', () => {
      noTimerMode = !noTimerMode;
      localStorage.setItem('tq-no-timer', noTimerMode ? '1' : '0');
      $('#noTimerToggle').classList.toggle('is-on', noTimerMode);
      toast(noTimerMode ? '⏳ Cronômetro oculto (modo sem pressão).' : '⏱️ Cronômetro desafiador ativado!');
    });
  }
  if ($('#openChestBtn')) $('#openChestBtn').addEventListener('click', claimChest);
  if ($('#claimChestBtn')) $('#claimChestBtn').addEventListener('click', claimChest);
  if ($('#mockResumeContinueBtn')) $('#mockResumeContinueBtn').addEventListener('click', () => {
    $('#mockResumeModal').hidden = true;
    const ps = pState();
    const byId = new Map(bank.map(q => [q.id, q]));
    const qs = E.diversifySessionOptions((ps.pausedMock?.questionIds || []).map(id => byId.get(id)).filter(Boolean), ps.pausedMock?.shuffleSeed || 0);
    if (!qs.length) return launchNewOfficialMock();
    mockState = {
      shuffleSeed: ps.pausedMock?.shuffleSeed || 0,
      questions: qs, role: ps.pausedMock.role || ps.role || manifest.roles[0]?.id,
      at: ps.pausedMock.at || 0, answers: ps.pausedMock.answers || {},
      flagged: new Set(ps.pausedMock.flagged || []), struck: {},
      timeByQ: ps.pausedMock.timeByQ || {}, remainingMs: ps.pausedMock.remainingMs,
      lastTick: performance.now()
    };
    $('#mockKicker').textContent = `${manifest.exam.board} · Simulado Oficial`;
    $('#mockTitle').textContent = manifest.title;
    show('mockView');
    renderMockQuestion();
    clearInterval(mockTimer);
    mockTimer = setInterval(tickMock, 250);
  });
  if ($('#mockResumeNewBtn')) $('#mockResumeNewBtn').addEventListener('click', () => {
    $('#mockResumeModal').hidden = true;
    launchNewOfficialMock();
  });
  document.addEventListener('keydown', e => {
    if (!$('#quiz')?.classList.contains('active')) return;
    if (/INPUT|TEXTAREA|SELECT/i.test(document.activeElement?.tagName)) return;
    const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
    const idx = keyMap[String(e.key || '').toLowerCase()];
    if (idx !== undefined && !answered) { e.preventDefault(); answer(idx); }
    else if (e.key === 'Enter' && answered) { e.preventDefault(); if ($('#understoodBtn')) $('#understoodBtn').click(); else next(); }
  });
  function renderShop() {
    if (!E.SHOP_ITEMS || !E.AVATARS) return;
    if ($('#shopCoins')) $('#shopCoins').textContent = state.coins || 0;
    const rows = [];
    for (const item of E.SHOP_ITEMS) {
      const owned = item.kind === 'powerup' ? (state.powerups?.[item.id] || 0) : item.kind === 'shield' ? (state.shields || 0) : null;
      const row = document.createElement('div');
      row.className = 'shop-row';
      row.innerHTML = `<div><b>${item.icon} ${item.name}${owned !== null ? ` (${owned})` : ''}</b><small>${item.desc}</small></div>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'blue';
      btn.style.padding = '7px 12px';
      btn.textContent = `${item.price} 🪙`;
      btn.disabled = (state.coins || 0) < item.price;
      btn.addEventListener('click', () => {
        if ((state.coins || 0) < item.price) return;
        state.coins -= item.price;
        if (item.kind === 'powerup') { state.powerups ||= {}; state.powerups[item.id] = (state.powerups[item.id] || 0) + 1; }
        else if (item.kind === 'shield') state.shields = (state.shields || 0) + 1;
        else if (item.kind === 'boost') state.xpBoostUntil = Date.now() + 15 * 60000;
        save();
        sfx()?.chestOpen?.();
        renderHud();
        renderShop();
        renderPowerupBar();
        toast(`✓ ${item.name} comprado!`);
      });
      row.append(btn);
      rows.push(row);
    }
    for (const av of E.AVATARS) {
      if (av.price === 0 && state.avatar === av.id) continue;
      const owned = (state.ownedAvatars || []).includes(av.id);
      const equipped = state.avatar === av.id;
      const row = document.createElement('div');
      row.className = 'shop-row';
      row.innerHTML = `<div><b>${av.icon} Avatar ${av.name}</b><small>${equipped ? 'Equipado agora' : owned ? 'Desbloqueado' : 'Exclusivo da Trilha e Liga'}</small></div>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = owned ? 'outline' : 'blue';
      btn.style.padding = '7px 12px';
      btn.textContent = equipped ? '✓ Ativo' : owned ? 'Equipar' : `${av.price} 🪙`;
      btn.disabled = equipped || (!owned && (state.coins || 0) < av.price);
      btn.addEventListener('click', () => {
        if (!owned) {
          if ((state.coins || 0) < av.price) return;
          state.coins -= av.price;
          state.ownedAvatars ||= ['default'];
          state.ownedAvatars.push(av.id);
        }
        state.avatar = av.id;
        save();
        sfx()?.click();
        renderHud();
        renderTrailMap();
        renderShop();
        toast(`${av.icon} Avatar ${av.name} equipado!`);
      });
      row.append(btn);
      rows.push(row);
    }
    if ($('#shopList')) $('#shopList').replaceChildren(...rows);
  }

  const openShopFn = () => { sfx()?.click(); renderShop(); if ($('#shopModal')) $('#shopModal').hidden = false; };
  if ($('#openShopBtn')) $('#openShopBtn').addEventListener('click', openShopFn);
  if ($('#coinsShopBtn')) $('#coinsShopBtn').addEventListener('click', openShopFn);
  if ($('#closeShopBtn')) $('#closeShopBtn').addEventListener('click', () => { if ($('#shopModal')) $('#shopModal').hidden = true; });
  if ($('#victoryBonusBtn')) $('#victoryBonusBtn').addEventListener('click', () => {
    if ($('#victoryModal')) $('#victoryModal').hidden = true;
    if (lastVictoryMission) startTrailNode(lastVictoryMission, true);
  });
  if ($('#victoryCloseBtn')) $('#victoryCloseBtn').addEventListener('click', () => { if ($('#victoryModal')) $('#victoryModal').hidden = true; });

  document.querySelectorAll('#portalGrid .portal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sfx()?.click();
      const kind = btn.dataset.portal;
      const ps = pState();
      const role = $('#role')?.value || manifest?.roles?.[0]?.id || '';
      const official = manifest?.roles?.find(item => item.id === role)?.subjects.map(item => item.name);
      let pool = bank.filter(q => (!role || !q.roles?.length || q.roles.includes(role)) && (!official || official.includes(q.subject)));
      if (kind === 'unseen') pool = pool.filter(q => !(ps.records?.[q.id]?.attempts > 0));
      else if (kind === 'wrong') pool = pool.filter(q => (ps.records?.[q.id]?.wrong > 0 || ps.records?.[q.id]?.lastOutcome === 'wrong'));
      else if (kind === 'traps') pool = pool.filter(q => q.isTrap || q.shortcut?.type === 'ATENÇÃO');
      else if (kind === 'high_yield') pool = pool.filter(q => q.highYield);
      if (!pool.length) return toast('Nenhuma questão disponível neste portal agora.');
      queue = E.buildQueue(pool, ps, manifest, role, 5, Date.now(), state);
      beginSession(0, `portal_${kind}`);
    });
  });

  if ($('#pupFifty')) $('#pupFifty').addEventListener('click', () => {
    if (answered || !(state.powerups?.fifty > 0)) return;
    const q = queue[at];
    const btns = [...($('#answers')?.children || [])];
    const wrongIdx = btns.map((_, i) => i).filter(i => i !== q.answer && !btns[i].disabled);
    if (wrongIdx.length < 2) return;
    state.powerups.fifty--;
    if (session) session.usedHint = true;
    wrongIdx.slice(0, 2).forEach(i => { btns[i].disabled = true; btns[i].style.opacity = '.32'; });
    save(); renderPowerupBar(); sfx()?.click();
  });
  if ($('#pupFreeze')) $('#pupFreeze').addEventListener('click', () => {
    if (answered || frozenQ || !(state.powerups?.freeze > 0)) return;
    state.powerups.freeze--;
    frozenQ = true;
    save(); renderPowerupBar(); sfx()?.click();
    toast('❄️ Relógio congelado nesta questão!');
  });
  if ($('#pupHint')) $('#pupHint').addEventListener('click', () => {
    if (answered || !(state.powerups?.hintFree > 0)) return;
    state.powerups.hintFree--;
    $('#inlineTheoryCard').hidden = false;
    hintUsedThisQ = false;
    save(); renderPowerupBar(); sfx()?.click();
  });
  if ($('#pupHeart')) $('#pupHeart').addEventListener('click', () => {
    if (!(session?.lives > 0) || !(state.powerups?.heart > 0) || session.livesLeft >= session.lives) return;
    state.powerups.heart--;
    session.livesLeft++;
    if ($('#livesPill')) $('#livesPill').textContent = '❤️'.repeat(session.livesLeft);
    save(); renderPowerupBar(); sfx()?.chestOpen?.();
  });

  document.querySelectorAll('#errorCauseBox button').forEach(btn => btn.addEventListener('click', () => tagErrorCause(btn.dataset.cause)));

  $('#mockPrev').addEventListener('click', () => { if (mockState && mockState.at > 0) { mockState.at--; renderMockQuestion(); } });
  $('#mockNext').addEventListener('click', () => { if (mockState && mockState.at < mockState.questions.length - 1) { mockState.at++; renderMockQuestion(); } });
  $('#mockFlagBtn').addEventListener('click', () => {
    if (!mockState) return;
    const id = mockState.questions[mockState.at].id;
    if (mockState.flagged.has(id)) mockState.flagged.delete(id); else mockState.flagged.add(id);
    renderMockQuestion();
  });
  $('#mockFinishBtn').addEventListener('click', () => finishOfficialMock(false));
  $('#mockAbort').addEventListener('click', () => {
    if (!mockState) return show('study');
    const ps = pState();
    ps.pausedMock = {
      questionIds: mockState.questions.map(q => q.id),
      role: mockState.role,
      at: mockState.at,
      answers: mockState.answers,
      flagged: [...mockState.flagged],
      timeByQ: mockState.timeByQ,
      remainingMs: mockState.remainingMs
    };
    save();
    clearInterval(mockTimer); mockTimer = null; mockState = null;
    show('study');
    toast('Simulado pausado na questão e tempo exatos.');
  });
  $('#mockResultBack').addEventListener('click', () => show('study'));
  document.querySelectorAll('#mockReviewControls button').forEach(btn => {
    btn.addEventListener('click', () => {
      mockReviewFilter = btn.dataset.mockFilter;
      renderMockReview();
    });
  });

  if ($('#authForm')) $('#authForm').addEventListener('submit', e => { e.preventDefault(); submitAuth('signin'); });
  if ($('#signUp')) $('#signUp').addEventListener('click', () => submitAuth('signup'));
  if ($('#signOut')) $('#signOut').addEventListener('click', async () => {
    if (dirty) await syncProgress();
    auth = null; syncReady = false; localStorage.removeItem(AUTH_KEY); setAuthUi(); authStatus('Você saiu. Progresso mantido neste aparelho.');
  });

  function flushPinSyncKeepalive() {
    const savedPin = localStorage.getItem('tq-sync-pin') || '';
    if (!/^\d{4}$/.test(savedPin)) return;
    fetch('/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: savedPin, payload: state }),
      keepalive: true
    }).catch(() => {});
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (session) persistSession();
      flushPinSyncKeepalive();
    }
    lastTick = performance.now();
  });
  window.addEventListener('pagehide', () => {
    if (session) persistSession();
    flushPinSyncKeepalive();
  });
  window.addEventListener('online', () => { if (dirty) syncProgress(); pullAndMergePinSync(true); });
  window.addEventListener('focus', () => pullAndMergePinSync(false));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pullAndMergePinSync(false); });
  setInterval(() => pullAndMergePinSync(false), 25000);

  try { history.replaceState({ tqView: 'home' }, ''); } catch {}
  window.addEventListener('popstate', () => {
    if ($('#shopModal') && !$('#shopModal').hidden) { $('#shopModal').hidden = true; return; }
    if ($('#chestModal') && !$('#chestModal').hidden) { $('#chestModal').hidden = true; return; }
    if ($('#victoryModal') && !$('#victoryModal').hidden) { $('#victoryModal').hidden = true; return; }
    if (session) { pause(true); return; }
    if (mockState && $('#mockView')?.classList.contains('active')) {
      $('#mockAbort')?.click();
      return;
    }
    const cur = document.querySelector('.view.active')?.id;
    if (cur && cur !== 'home') show('home', true);
  });

  // Mini curso de boas-vindas: destaques um por vez, em ordem de
  // importância, no máximo 3 por tela. Toque em qualquer lugar avança.
  // Só aparece para quem ainda não tem ID sincronizado.
  function startWelcomeTour() {
    const steps = [
      { go: () => show('home'), sel: '.product-card:not(.is-soon)', title: '👋 Escolha seu concurso', text: 'Toque num card para abrir o concurso que você vai estudar.' },
      { go: () => show('home'), sel: '#bottomNav', title: 'Missões, Revisão e Perfil', text: 'Você troca de área por aqui, na barra de baixo.' },
      { go: () => { renderProductDetails(); show('product'); }, sel: '#productStart', title: '⚡ Estudar', text: 'Este botão abre sua trilha de missões.' },
      { go: () => { renderTrailMap(); show('study'); }, sel: '.duo-node.is-active', title: 'Missões de 5 questões', text: 'Toque na missão para começar. A trilha já vem na ordem do que mais cai na prova.' },
      { go: () => { renderTrailMap(); show('study'); }, sel: '#startMock', title: '🏆 Simulado oficial', text: 'Prova completa no formato do edital, com tempo e gabarito no fim.' },
      { go: () => { renderProfile(); show('profile'); }, sel: '#revNowBtn', title: '🔁 Revisão automática', text: 'O app traz de volta, na hora certa, o que você está prestes a esquecer.' },
      { go: () => { renderAchievementsView(); show('achievementsView'); }, sel: '#syncTopCard', title: '☁️ Salve seu progresso', text: 'Crie um ID de 4 dígitos aqui para não perder nada e continuar em outro aparelho.' },
      { go: () => { renderTrailMap(); show('study'); document.querySelector('.duo-node.is-active')?.click(); setTimeout(() => document.querySelector('#mcContinue')?.click(), 250); }, sel: '#answers', title: 'Responda tocando', text: 'Depois de responder, toque em Ver na Lousa: a explicação vem desenhada e falada.' },
      { go: () => {}, sel: '.q-emoji-tools', title: '💡 Dica e 50/50', text: 'Travou numa questão? Peça uma dica ou elimine duas alternativas.' }
    ];
    let idx = -1;
    const overlay = document.createElement('div');
    overlay.className = 'tour-overlay';
    overlay.innerHTML = '<div class="tour-spot"></div><div class="tour-card"><b></b><p></p><small></small></div><button class="tour-skip" type="button">Pular ✕</button>';
    document.body.appendChild(overlay);
    const spot = overlay.querySelector('.tour-spot');
    const card = overlay.querySelector('.tour-card');
    function endTour() {
      try { localStorage.setItem('tq-tour-done', '1'); } catch {}
      overlay.remove();
      window.removeEventListener('resize', position);
    }
    function position() {
      const step = steps[idx];
      const el = step && document.querySelector(step.sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const pad = 7;
      spot.style.left = `${r.left - pad}px`;
      spot.style.top = `${r.top - pad}px`;
      spot.style.width = `${r.width + pad * 2}px`;
      spot.style.height = `${r.height + pad * 2}px`;
      const cardH = card.offsetHeight || 130;
      const below = r.bottom + 16;
      card.style.top = below + cardH < window.innerHeight - 10
        ? `${below}px`
        : `${Math.max(10, r.top - cardH - 16)}px`;
    }
    let transitioning = false;
    function next() {
      if (transitioning) return;
      transitioning = true;
      idx++;
      if (idx >= steps.length) { endTour(); return; }
      const step = steps[idx];
      try { step.go(); } catch {}
      setTimeout(() => {
        const el = document.querySelector(step.sel);
        if (!el || el.hidden || getComputedStyle(el).display === 'none') { transitioning = false; next(); return; }
        card.querySelector('b').textContent = step.title;
        card.querySelector('p').textContent = step.text;
        card.querySelector('small').textContent = `${idx + 1} de ${steps.length} · toque em qualquer lugar para continuar`;
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
        setTimeout(() => { position(); transitioning = false; }, 380);
        position();
      }, 320);
    }
    overlay.addEventListener('click', e => {
      if (e.target.closest('.tour-skip')) { endTour(); return; }
      sfx()?.click();
      next();
    });
    window.addEventListener('resize', position);
    next();
  }
  function maybeStartWelcomeTour() {
    const pin = localStorage.getItem('tq-sync-pin') || '';
    if (/^\d{4}$/.test(pin)) return;
    if (localStorage.getItem('tq-tour-done')) return;
    setTimeout(startWelcomeTour, 900);
  }

  if ($('#replayTourBtn')) $('#replayTourBtn').addEventListener('click', () => startWelcomeTour());

  // Convite de instalação do PWA (uma vez, dispensável).
  let installPromptEvent = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPromptEvent = e;
    if (localStorage.getItem('tq-install-dismissed')) return;
    setTimeout(() => {
      if (!installPromptEvent || document.querySelector('.install-banner')) return;
      const banner = document.createElement('div');
      banner.className = 'install-banner';
      banner.innerHTML = '<p><b>Instale o TurboQuest</b><br>Abre mais rápido, guarda os áudios e avisa do streak.</p><button class="blue" type="button" style="padding:9px 15px">Instalar</button><button class="textbtn" type="button" aria-label="Dispensar">✕</button>';
      const [installBtn, closeBtn] = banner.querySelectorAll('button');
      installBtn.addEventListener('click', async () => {
        banner.remove();
        installPromptEvent.prompt();
        await installPromptEvent.userChoice.catch(() => {});
        installPromptEvent = null;
      });
      closeBtn.addEventListener('click', () => {
        banner.remove();
        try { localStorage.setItem('tq-install-dismissed', '1'); } catch {}
      });
      document.body.appendChild(banner);
    }, 45000);
  });

  syncBgScene('home');
  initAuth();
  fetch(`/content/catalog.json?v=${Date.now()}`, { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('Catálogo indisponível'); return r.json(); })
    .then(async cat => {
      catalog = cat;
      const initialId = state.activeProductId && catalog.products.some(p => p.id === state.activeProductId)
        ? state.activeProductId
        : catalog.defaultProductId;
      await selectProduct(initialId, false);
      const savedPin = localStorage.getItem('tq-sync-pin') || '';
      if (/^\d{4}$/.test(savedPin)) syncWithFourDigitPin(savedPin);
      else maybeStartWelcomeTour();
      runSmartNotifications();
    })
    .catch(() => {
      const el = $('#homeLoading');
      if (el) el.innerHTML = 'Não foi possível carregar os concursos.<br><button class="blue" type="button" style="margin-top:12px;padding:10px 18px" onclick="location.reload()">Tentar de novo</button>';
      toast('Não foi possível carregar o catálogo de estudos.');
    });

  setInterval(() => { updateStreakRisk(); runSmartNotifications(); }, 60000);
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js?v=2026-12-20-lousa-etapa3m').then(r => r.update()).catch(() => {});
  }
})();
