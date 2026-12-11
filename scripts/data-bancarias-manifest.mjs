export const BANCARIAS_MANIFEST = {
  id: 'carreiras-bancarias-2026',
  title: 'Carreiras Bancárias · Pré-Edital (BNB · BB · Caixa)',
  mode: 'pre_edital',
  area: 'carreiras_bancarias',
  status: 'published',
  catalogAuditDate: '2026-12-11',
  saleReadiness: {
    status: 'ready',
    blockers: [],
    audioIncluded: false,
    note: 'Trilha pré-edital integrada para Banco do Nordeste (BNB), Banco do Brasil (BB) e Caixa Econômica Federal (CEF) no padrão Cesgranrio, com núcleo comum compartilhado e desempenho separado por banco.'
  },
  ownerOnlyPublishing: true,
  productScope: {
    saleUnit: 'career_pre_edital',
    cargoSelection: 'inside_product',
    typeLabel: 'Pré-Edital · Bancos',
    positioning: 'Estude uma vez o núcleo comum (~75% dos 3 editais) e acompanhe seu desempenho, pesos reais da Cesgranrio e tópicos exclusivos separados para BNB, Banco do Brasil e Caixa.',
    bridgeTargets: []
  },
  exam: {
    board: 'Fundação Cesgranrio',
    category: 'pre_edital_carreira',
    categoryLabel: 'Pré-Edital · Carreiras Bancárias',
    notice: 'Matriz integrada BNB (Analista Bancário) · BB (Escriturário) · Caixa (Técnico Bancário)',
    totalQuestions: 60,
    alternatives: 5,
    pointsPerQuestion: 1,
    totalPoints: 100,
    minimumTotalPoints: 50,
    minimumPerSubjectPoint: 0,
    durationHours: 4,
    examDate: null,
    examTime: 'Simulado calibrado pelo banco alvo selecionado'
  },
  layers: [
    {
      id: 'base',
      order: 1,
      name: 'Camada 1 · Núcleo Comum dos 3 Bancos',
      description: 'Língua Portuguesa, Matemática Financeira/RLM e Conhecimentos Bancários essenciais — aproveitados no BNB, BB e Caixa.',
      unlockThreshold: 0.65,
      subjects: ['Língua Portuguesa', 'Matemática Financeira e RLM', 'Conhecimentos Bancários']
    },
    {
      id: 'nucleo',
      order: 2,
      name: 'Camada 2 · Vendas, TI e Mercado Financeiro',
      description: 'Atendimento, Vendas e Ética Bancária, Tecnologia da Informação e Atualidades/Inglês conforme o alvo.',
      unlockThreshold: 0.65,
      subjects: ['Atendimento, Vendas e Ética Bancária', 'Tecnologia da Informação e Comunicação', 'Atualidades do Mercado Financeiro', 'Língua Inglesa']
    },
    {
      id: 'banca',
      order: 3,
      name: 'Camada 3 · Exclusivos & Pegadinhas Cesgranrio',
      description: 'FNE/Crediamigo (BNB), FGTS/Habitação (Caixa), cálculos de Taxas/Price/SAC e armadilhas clássicas da Cesgranrio.',
      unlockThreshold: 0.75,
      subjects: ['Conhecimentos Bancários', 'Matemática Financeira e RLM', 'Atendimento, Vendas e Ética Bancária']
    }
  ],
  roles: [
    {
      id: 'bnb',
      name: '🎯 Banco do Nordeste (BNB · Analista Bancário)',
      shortName: 'BNB',
      vacancies: 0,
      subjects: [
        { name: 'Conhecimentos Bancários', questions: 40, points: 80, pointsPerQuestion: 2.0, layer: 'base' },
        { name: 'Língua Portuguesa', questions: 10, points: 10, pointsPerQuestion: 1.0, layer: 'base' },
        { name: 'Matemática Financeira e RLM', questions: 10, points: 10, pointsPerQuestion: 1.0, layer: 'base' }
      ]
    },
    {
      id: 'bb',
      name: '🟡 Banco do Brasil (BB · Escriturário)',
      shortName: 'BB',
      vacancies: 0,
      subjects: [
        { name: 'Atendimento, Vendas e Ética Bancária', questions: 15, points: 22.5, pointsPerQuestion: 1.5, layer: 'nucleo' },
        { name: 'Tecnologia da Informação e Comunicação', questions: 15, points: 22.5, pointsPerQuestion: 1.5, layer: 'nucleo' },
        { name: 'Conhecimentos Bancários', questions: 10, points: 15, pointsPerQuestion: 1.5, layer: 'base' },
        { name: 'Língua Portuguesa', questions: 10, points: 15, pointsPerQuestion: 1.5, layer: 'base' },
        { name: 'Matemática Financeira e RLM', questions: 10, points: 15, pointsPerQuestion: 1.5, layer: 'base' },
        { name: 'Atualidades do Mercado Financeiro', questions: 5, points: 5, pointsPerQuestion: 1.0, layer: 'nucleo' },
        { name: 'Língua Inglesa', questions: 5, points: 5, pointsPerQuestion: 1.0, layer: 'nucleo' }
      ]
    },
    {
      id: 'cef',
      name: '🔵 Caixa Econômica Federal (CEF · Técnico Bancário)',
      shortName: 'Caixa',
      vacancies: 0,
      subjects: [
        { name: 'Conhecimentos Bancários', questions: 15, points: 25, pointsPerQuestion: 1.67, layer: 'base' },
        { name: 'Tecnologia da Informação e Comunicação', questions: 15, points: 25, pointsPerQuestion: 1.67, layer: 'nucleo' },
        { name: 'Matemática Financeira e RLM', questions: 10, points: 16.6, pointsPerQuestion: 1.66, layer: 'base' },
        { name: 'Atendimento, Vendas e Ética Bancária', questions: 10, points: 16.7, pointsPerQuestion: 1.67, layer: 'nucleo' },
        { name: 'Língua Portuguesa', questions: 5, points: 8.35, pointsPerQuestion: 1.67, layer: 'base' },
        { name: 'Língua Inglesa', questions: 5, points: 8.35, pointsPerQuestion: 1.67, layer: 'nucleo' }
      ]
    },
    {
      id: 'nucleo-bancario',
      name: '🏦 Núcleo Comum (Cai nos 3 Bancos)',
      shortName: 'Comum 3x',
      vacancies: 0,
      subjects: [
        { name: 'Conhecimentos Bancários', questions: 20, points: 50, pointsPerQuestion: 2.5, layer: 'base' },
        { name: 'Língua Portuguesa', questions: 10, points: 25, pointsPerQuestion: 2.5, layer: 'base' },
        { name: 'Matemática Financeira e RLM', questions: 10, points: 25, pointsPerQuestion: 2.5, layer: 'base' }
      ]
    }
  ],
  sources: [
    { id: 'bcb', type: 'official_reference', title: 'Banco Central do Brasil — Sistema Financeiro Nacional e PIX', url: 'https://www.bcb.gov.br/', status: 'current' },
    { id: 'lei4595', type: 'federal_statute', title: 'Lei nº 4.595/1964 — Reforma Bancária e SFN', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4595.htm', status: 'current' },
    { id: 'lei9613', type: 'federal_statute', title: 'Lei nº 9.613/1998 — Prevenção à Lavagem de Dinheiro', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9613.htm', status: 'current' },
    { id: 'lei7827', type: 'federal_statute', title: 'Lei nº 7.827/1989 — FNE (Fundo Constitucional do Nordeste)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7827.htm', status: 'current' },
    { id: 'lei8036', type: 'federal_statute', title: 'Lei nº 8.036/1990 — FGTS (Caixa Econômica Federal)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm', status: 'current' }
  ],
  boardIntelligence: {
    boardName: 'Fundação Cesgranrio',
    analyzedProfile: 'Provas recentes de BNB (2024), Banco do Brasil (2023) e Caixa Econômica Federal (2024)',
    researchSummary: 'A Cesgranrio aplicou os três últimos grandes editais bancários com padrão bem definido: situações-problema reais de agência bancária, foco intenso em SFN/CMN/BACEN, Lavagem de Dinheiro, Open Finance/PIX, garantias e Matemática Financeira aplicada. No BNB, Conhecimentos Bancários (incluindo FNE e Crediamigo) vale 80% da prova; no BB, Vendas + TI + Bancários dominam; na Caixa, Bancários + TI + Atendimento/FGTS lideram.',
    questionStyle: [
      'Situações-problema contextualizadas com personagens de agência ("Um cliente procura o gerente...", "Determinado analista bancário...").',
      '5 alternativas (A–E) bem construídas, evitando "todas as anteriores" e cobrando aplicação prática da regra.',
      'Em Matemática Financeira, cobra cálculos rápidos de juros compostos, taxas equivalentes/nominais, desconto racional/comercial e sistemas SAC vs Price.',
      'Em Português, foco em interpretação, reescrita sem perda de sentido, crase, concordância e emprego de pronomes/conectivos.'
    ],
    scoringLeverage: 'No BNB, 80% da nota está em Conhecimentos Bancários (cada questão vale 2x mais que Português/Matemática). Já no BB e na Caixa, Conhecimentos Bancários + TI + Vendas/Atendimento concentram ~70% dos pontos.',
    commonTraps: [
      {
        subject: 'Conhecimentos Bancários',
        trap: 'Trocar competências normativas do CMN (órgão normativo máximo) pelas funções executivas/fiscalizadoras do Banco Central (BACEN).'
      },
      {
        subject: 'Conhecimentos Bancários',
        trap: 'Confundir fases da Lavagem de Dinheiro (Colocação -> Ocultação -> Integração) ou errar competência do COAF.'
      },
      {
        subject: 'BNB Exclusivo (FNE)',
        trap: 'Achar que o FNE financia apenas grandes empresas — a Lei nº 7.827/1989 prioriza mini/pequenos produtores, microempresas e o semiárido nordestino.'
      },
      {
        subject: 'Caixa Exclusivo (FGTS/Habitação)',
        trap: 'Confundir o papel da Caixa como Agente Operador do FGTS com o do Conselho Curador do FGTS.'
      },
      {
        subject: 'Matemática Financeira',
        trap: 'Calcular taxa equivalente composta multiplicando a taxa mensal por 12 (isso vale só para juro simples ou taxa nominal).'
      }
    ],
    topicIntelligence: {
      'bank-sfn-estrutura': { incidencePct: 96, yieldTier: 'core', boardPattern: 'CMN x BACEN x CVM x Bancos Comerciais/Múltiplos/Desenvolvimento em casos práticos.', classicTrap: 'Atribuir emissão de moeda ou fiscalização bancária ao CMN em vez do BACEN.' },
      'bank-produtos-garantias': { incidencePct: 92, yieldTier: 'core', boardPattern: 'CDB/RDB, LCI/LCA, Debêntures, FGC, aval vs fiança e alienação fiduciária.', classicTrap: 'Dizer que debênture ou fundo de investimento tem cobertura do FGC.' },
      'bank-lavagem-compliance': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Etapas da lavagem (colocação, ocultação, integração), COAF e comunicações obrigatórias.', classicTrap: 'Trocar ocultação (camadas/dificultar rastreio) por integração (reinserção formal).' },
      'bank-pix-open-cambio': { incidencePct: 88, yieldTier: 'core', boardPattern: 'PIX, Open Finance, Copom/Selic, câmbio e instrumentos de política monetária.', classicTrap: 'Inverter efeito de aumento da taxa Selic ou do compulsório sobre a liquidez.' },
      'bank-bnb-fne-microcredito': { incidencePct: 95, yieldTier: 'core', boardPattern: 'Exclusivo BNB: FNE (Lei 7.827/89), Crediamigo, Agroamigo, semiárido e desenvolvimento regional.', classicTrap: 'Desviar a prioridade legal do FNE para grandes conglomerados fora do Nordeste/Norte de MG e ES.' },
      'bank-cef-fgts-habitacao': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Exclusivo Caixa: FGTS (Lei 8.036/90), PIS, Agente Operador e financiamento habitacional.', classicTrap: 'Confundir Agente Operador (Caixa) com Conselho Curador (normativo).' },
      'bank-vendas-atendimento': { incidencePct: 92, yieldTier: 'core', boardPattern: 'Etapas da venda consultiva, cross-selling vs up-selling, CDC bancário e atendimento omnichannel.', classicTrap: 'Confundir venda casada (proibida pelo CDC) com oferta consultiva legítima.' },
      'bank-pt-cesgranrio': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Interpretação, coesão, crase, concordância e colocação pronominal padrão Cesgranrio.', classicTrap: 'Usar próclise após pausa/vírgula ou ênclise após palavra atrativa.' },
      'bank-matfin-juros-sistemas': { incidencePct: 92, yieldTier: 'core', boardPattern: 'Juros simples vs compostos, taxas equivalentes/nominais/efetivas, SAC vs Price e desconto.', classicTrap: 'Achar que na Tabela SAC as prestações são constantes (na SAC a amortização é constante; na Price a prestação é constante).' },
      'bank-ti-seguranca-dados': { incidencePct: 86, yieldTier: 'high', boardPattern: 'Segurança da informação, phishing/ransomware, nuvem, bancos de dados e LGPD.', classicTrap: 'Confundir engenharia social com falha de criptografia.' },
      'bank-atualidades-mercado': { incidencePct: 84, yieldTier: 'high', boardPattern: 'Open Finance, Drex (Real Digital), ESG bancário, fintechs e transformação digital.', classicTrap: 'Tratar criptoativos voláteis privados como moeda de curso forçado.' },
      'bank-ingles-instrumental': { incidencePct: 82, yieldTier: 'high', boardPattern: 'Leitura e interpretação de textos financeiros/corporativos em inglês.', classicTrap: 'Falsos cognatos (actually, pretend, realize, policy).' }
    }
  }
};

export const BANCARIAS_TOPICS = [
  {
    id: 'bank-sfn-estrutura',
    canonicalTopicId: 'bank-sfn',
    subject: 'Conhecimentos Bancários',
    label: 'Sistema Financeiro Nacional (CMN, BACEN, CVM e Bancos)',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'Estrutura normativa (CMN, CNSP, CNPC), supervisora (BACEN, CVM, SUSEP, PREVIC) e operadora (bancos comerciais, múltiplos, desenvolvimento e cooperativas).',
    keyRules: [
      'CMN é órgão exclusivamente NORMATIVO (não executa nem fiscaliza).',
      'BACEN executa a política monetária, emite moeda e fiscaliza instituições financeiras.',
      'Banco Múltiplo precisa de pelo menos 2 carteiras, sendo uma obrigatoriamente Comercial ou de Investimento.'
    ],
    watchOut: 'Pegadinha clássica da Cesgranrio: atribuir ao CMN a fiscalização de bancos ou emissão de papel-moeda (ambas são do BACEN).'
  },
  {
    id: 'bank-produtos-garantias',
    canonicalTopicId: 'bank-produtos',
    subject: 'Conhecimentos Bancários',
    label: 'Produtos Bancários, FGC e Garantias (Aval, Fiança, Alienação)',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'CDB, RDB, LCI, LCA, Poupança, Fundos, Debêntures, cobertura do FGC e garantias pessoais vs reais.',
    keyRules: [
      'FGC cobre até R$ 250 mil por CPF/CNPJ e instituição (teto de R$ 1 milhão a cada 4 anos); NÃO cobre fundos nem debêntures.',
      'Aval = garantia cambial em título de crédito; Fiança = garantia contratual (tem benefício de ordem em regra).',
      'LCI e LCA são isentas de IR para pessoa física e lastreadas em crédito imobiliário/agronegócio.'
    ],
    watchOut: 'Não confundir RDB (intransferível e não negociável) com CDB (transferível por endosso).'
  },
  {
    id: 'bank-lavagem-compliance',
    canonicalTopicId: 'bank-lavagem',
    subject: 'Conhecimentos Bancários',
    label: 'Prevenção à Lavagem de Dinheiro, COAF e Compliance',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'Lei nº 9.613/1998, as 3 fases da lavagem (Colocação, Ocultação e Integração), KYC (Conheça seu Cliente) e comunicações ao COAF.',
    keyRules: [
      'Colocação = inserir dinheiro ilícito no sistema; Ocultação = quebrar rastro com camadas; Integração = retorno formal à economia.',
      'Comunicações ao COAF ocorrem sem dar ciência ao cliente (sigilo absoluto; isenção de responsabilidade civil/adm de boa-fé).',
      'PEP (Pessoa Exposta Politicamente) exige diligência reforçada e aprovação da alta administração.'
    ],
    watchOut: 'A instituição financeira NÃO investiga crime nem bloqueia conta por conta própria como polícia — ela comunica operações suspeitas ao COAF.'
  },
  {
    id: 'bank-pix-open-cambio',
    canonicalTopicId: 'bank-politica-monetaria',
    subject: 'Conhecimentos Bancários',
    label: 'Política Monetária (Copom/Selic), Câmbio, PIX e Open Finance',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'Instrumentos de política monetária (Selic, redesconto, compulsório, open market), mercado de câmbio e arranjos digitais do BACEN.',
    keyRules: [
      'Para conter inflação (política contracionista): SOBE Selic, SOBE compulsório ou VENDE títulos públicos.',
      'Open Finance exige consentimento prévio e explícito do cliente para compartilhamento de dados.',
      'PIX funciona 24/7 com liquidação em tempo real entre contas via SPI.'
    ],
    watchOut: 'Subir o depósito compulsório REDUZ o dinheiro disponível para empréstimos (efeito contracionista).'
  },
  {
    id: 'bank-bnb-fne-microcredito',
    canonicalTopicId: 'bank-bnb-regional',
    subject: 'Conhecimentos Bancários',
    label: 'FNE, Crediamigo, Agroamigo e Desenvolvimento do Nordeste (BNB)',
    layer: 'banca',
    coverageTag: 'bnb',
    coverageLabel: '🟠 Exclusivo BNB',
    summary: 'Lei nº 7.827/1989 (Fundo Constitucional de Financiamento do Nordeste), área de atuação do BNB (9 estados do NE + norte de MG e ES) e microfinança produtiva.',
    keyRules: [
      'FNE prioriza mini/pequenos produtores rurais, micro e pequenas empresas e o semiárido nordestino.',
      'Área de atuação do BNB inclui os 9 estados do Nordeste + parte norte de Minas Gerais e do Espírito Santo (área da SUDENE).',
      'Crediamigo (microcrédito urbano) e Agroamigo (microcrédito rural/PRONAF B) operam com metodologia de aval solidário e orientação.'
    ],
    watchOut: 'A atuação do BNB e do FNE abrange também o norte de MG e do ES (polígono/SUDENE), não apenas os 9 estados do Nordeste!'
  },
  {
    id: 'bank-cef-fgts-habitacao',
    canonicalTopicId: 'bank-cef-social',
    subject: 'Conhecimentos Bancários',
    label: 'FGTS, PIS, Habitação e Programas Sociais (Caixa)',
    layer: 'banca',
    coverageTag: 'cef',
    coverageLabel: '🔵 Exclusivo Caixa',
    summary: 'Lei nº 8.036/1990 (FGTS), papel da Caixa Econômica Federal como Agente Operador do FGTS e financiamento habitacional popular.',
    keyRules: [
      'A Caixa atua como Agente Operador do FGTS (executa/centraliza contas), enquanto o Conselho Curador define normas/diretrizes.',
      'Depósito mensal do empregador no FGTS é de 8% sobre a remuneração (2% para menor aprendiz), sem desconto do salário.',
      'Na Caixa, habitação popular e saneamento são destinações prioritárias dos recursos do FGTS.'
    ],
    watchOut: 'Não confundir o Agente Operador (Caixa) com o Conselho Curador do FGTS (órgão colegiado gestor).'
  },
  {
    id: 'bank-vendas-atendimento',
    canonicalTopicId: 'bank-vendas',
    subject: 'Atendimento, Vendas e Ética Bancária',
    label: 'Vendas Consultivas, Atendimento Bancário, CDC e Ética',
    layer: 'nucleo',
    coverageTag: 'bb_cef',
    coverageLabel: '🟣 BB + Caixa',
    summary: 'Técnicas de negociação e vendas (cross-selling, up-selling, pós-venda), Código de Defesa do Consumidor bancário (Súmula 297 STJ) e código de ética.',
    keyRules: [
      'Súmula 297 do STJ: o Código de Defesa do Consumidor aplica-se plenamente às instituições financeiras.',
      'Venda casada (condicionar crédito à compra de seguro/título de capitalização) é prática abusiva proibida pelo CDC.',
      'Cross-selling = produto complementar; Up-selling = versão superior do mesmo produto.'
    ],
    watchOut: 'Na Cesgranrio, oferecer seguro junto ao empréstimo de forma opcional é lícito; exigir sua contratação para liberar o crédito é venda casada ilícita.'
  },
  {
    id: 'bank-pt-cesgranrio',
    canonicalTopicId: 'pt-interpretacao-coesao',
    subject: 'Língua Portuguesa',
    label: 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'Compreensão textual, reescrita com manutenção de sentido, crase, concordância verbal/nominal e colocação pronominal.',
    keyRules: [
      'Crase proibida antes de verbo, palavra masculina e expressões com palavras repetidas ("cara a cara").',
      'Verbo "haver" no sentido de existir e "fazer" indicando tempo decorrido são impessoais (ficam no singular).',
      'Palavras negativas, pronomes relativos/indefinidos e conjunções subordinativas atraem o pronome (próclise).'
    ],
    watchOut: 'Na Cesgranrio, reescrita que muda o nexo lógico (ex.: trocar concessão por causa) invalida a alternativa.'
  },
  {
    id: 'bank-matfin-juros-sistemas',
    canonicalTopicId: 'matfin-juros-descontos',
    subject: 'Matemática Financeira e RLM',
    label: 'Juros, Taxas Equivalentes, Desconto, SAC e Price',
    layer: 'base',
    coverageTag: 'common',
    coverageLabel: '🟢 Cai nos 3 Bancos',
    summary: 'Juros simples e compostos, taxas proporcionais/equivalentes/nominais/efetivas, desconto comercial vs racional e amortização SAC vs Price.',
    keyRules: [
      'Tabela SAC: amortização CONSTANTE, juros e prestações DECRESCENTES; Tabela Price: prestação CONSTANTE, amortização CRESCENTE.',
      'Taxa equivalente composta: (1 + i_anual) = (1 + i_mensal)^12 (não basta multiplicar por 12!).',
      'Juros compostos superam os simples para prazos > 1 período (para t = 1 e mesma taxa, são iguais).'
    ],
    watchOut: 'Para t < 1 período (ex.: meio mês), o montante dos juros simples é MAIOR que o dos juros compostos!'
  },
  {
    id: 'bank-ti-seguranca-dados',
    canonicalTopicId: 'tic-seguranca-informacao',
    subject: 'Tecnologia da Informação e Comunicação',
    label: 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)',
    layer: 'nucleo',
    coverageTag: 'bb_cef',
    coverageLabel: '🟣 BB + Caixa',
    summary: 'Malwares financeiros, phishing/engenharia social, criptografia, LGPD, computação em nuvem e noções de bancos de dados/redes.',
    keyRules: [
      'Ransomware sequestra dados por criptografia; Phishing pesca credenciais com páginas/mensagens falsas.',
      'Autenticação 2FA combina fatores distintos: algo que sabe + algo que tem + algo que é.',
      'SaaS entrega software pronto; PaaS entrega plataforma; IaaS entrega infraestrutura.'
    ],
    watchOut: 'Cadeado HTTPS garante criptografia em trânsito, mas não garante que o site não seja um golpe de phishing.'
  },
  {
    id: 'bank-atualidades-mercado',
    canonicalTopicId: 'bank-atualidades',
    subject: 'Atualidades do Mercado Financeiro',
    label: 'Open Finance, Drex, Fintechs, ESG e Transformação Digital',
    layer: 'nucleo',
    coverageTag: 'bb',
    coverageLabel: '🟡 Foco BB',
    summary: 'Inovação no sistema financeiro brasileiro: Drex (moeda digital do BC), finanças sustentáveis (ESG), shadow banking e bancos digitais.',
    keyRules: [
      'Drex é a versão digital atacadista/tokenizada da moeda fiduciária brasileira emitida e regulada pelo BACEN (não é criptoativo descentralizado).',
      'ESG no setor bancário integra critérios Ambientais, Sociais e de Governança na concessão de crédito.',
      'Fintechs de crédito (SCD e SEP) ampliam competição sob regulação do CMN/BACEN.'
    ],
    watchOut: 'Não confundir Drex (CBDC regulada pelo BACEN com lastro 1:1 no Real) com Bitcoin ou stablecoins privadas.'
  },
  {
    id: 'bank-ingles-instrumental',
    canonicalTopicId: 'bank-ingles',
    subject: 'Língua Inglesa',
    label: 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)',
    layer: 'nucleo',
    coverageTag: 'bb_cef',
    coverageLabel: '🟣 BB + Caixa',
    summary: 'Leitura e interpretação de notícias econômicas, vocabulário bancário (interest rate, loan, default, compliance) e falsos cognatos.',
    keyRules: [
      'Actually = na verdade (não atualmente); Pretend = fingir (não pretender); Realize = perceber/dar-se conta.',
      'Interest rate = taxa de juros; Loan = empréstimo; Default = inadimplência; Asset = ativo.',
      'Skimming (ideia geral) e Scanning (dado específico) aceleram a leitura na prova.'
    ],
    watchOut: 'Falsos cognatos são a armadilha favorita em provas de inglês da Cesgranrio.'
  }
];
