export const PARNAIBA_MANIFEST = {
  id: 'gcm-parnaiba-2026',
  title: 'GCM Parnaíba (PI) · Edital nº 001/2026 · IGEDUC',
  mode: 'pos_edital',
  area: 'seguranca_publica',
  status: 'published',
  catalogAuditDate: '2026-12-06',
  saleReadiness: {
    status: 'ready',
    blockers: [],
    audioIncluded: false,
    note: 'Banco autoral revisado sobre as 10 disciplinas do Edital nº 001/2026 (IGEDUC). Em Legislação Municipal, consulte o texto integral da Lei nº 1.989/2003 e Leis Complementares no anexo oficial da banca para artigos específicos não reproduzidos publicamente.'
  },
  ownerOnlyPublishing: true,
  productScope: {
    saleUnit: 'one_exam_edition',
    cargoSelection: 'inside_product',
    typeLabel: 'Concurso Público · Pós-Edital',
    positioning: 'Rota cirúrgica ponderada pelos pesos reais do Edital nº 001/2026 (IGEDUC), com foco em Legislação de Trânsito (25% da nota), Direito Constitucional/Penal (25% somados) e matérias locais de Parnaíba.',
    preEditalSource: 'pre-edital-seguranca-gcm'
  },
  exam: {
    board: 'Instituto IGEDUC',
    category: 'concurso_publico',
    categoryLabel: 'Concurso Público · GCM Parnaíba (PI)',
    notice: 'Edital nº 001/2026 — Prefeitura Municipal de Parnaíba (PI) / Guarda Civil Municipal',
    consolidatedNoticeDate: '2026-11-30',
    totalQuestions: 60,
    alternatives: 5,
    totalPoints: 100,
    minimumTotalPoints: 60,
    minimumPerSubjectPoint: 0,
    durationHours: 4,
    examDate: '2027-04-11',
    examTime: '08:00 às 12:00 (horário local; confirmar Cartão de Confirmação de Inscrição na área do candidato IGEDUC)'
  },
  roles: [
    {
      id: 'gcm-parnaiba',
      name: 'Guarda Civil Municipal (GCM) — Parnaíba (PI)',
      vacancies: 25,
      reserveVacancies: 75,
      salary: 'R$ 5.184,00',
      requirements: 'Ensino Médio completo + CNH categorias AB ou superior',
      subjects: [
        { name: 'Língua Portuguesa', questions: 10, points: 15, pointsPerQuestion: 1.5, group: 'Conhecimentos Gerais' },
        { name: 'Raciocínio Lógico e Matemático', questions: 5, points: 5, pointsPerQuestion: 1.0, group: 'Conhecimentos Gerais' },
        { name: 'Conhecimentos de Tecnologia da Informação e Comunicação', questions: 5, points: 5, pointsPerQuestion: 1.0, group: 'Conhecimentos Gerais' },
        { name: 'Conhecimentos Regionais de Parnaíba', questions: 5, points: 5, pointsPerQuestion: 1.0, group: 'Conhecimentos Gerais' },
        { name: 'Legislação Municipal', questions: 5, points: 5, pointsPerQuestion: 1.0, group: 'Conhecimentos Gerais' },
        { name: 'Legislação de Trânsito', questions: 10, points: 25, pointsPerQuestion: 2.5, group: 'Conhecimentos Específicos' },
        { name: 'Direito Constitucional', questions: 5, points: 12.5, pointsPerQuestion: 2.5, group: 'Conhecimentos Específicos' },
        { name: 'Direito Penal', questions: 5, points: 12.5, pointsPerQuestion: 2.5, group: 'Conhecimentos Específicos' },
        { name: 'Direito Administrativo', questions: 5, points: 7.5, pointsPerQuestion: 1.5, group: 'Conhecimentos Específicos' },
        { name: 'Direitos Humanos', questions: 5, points: 7.5, pointsPerQuestion: 1.5, group: 'Conhecimentos Específicos' }
      ]
    }
  ],
  sources: [
    { id: 'igeduc-page', type: 'official_exam_page', title: 'Página oficial do Concurso GCM Parnaíba — Instituto IGEDUC', url: 'https://igeduc.selecao.net.br/informacoes/190/', versionDate: '2026-11-30', status: 'current' },
    { id: 'ibge-parnaiba', type: 'official_reference', title: 'IBGE Cidades — História e Geografia de Parnaíba (PI)', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba', status: 'current' },
    { id: 'ctb', type: 'federal_code', title: 'Lei nº 9.503/1997 — Código de Trânsito Brasileiro (CTB)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm', status: 'current' },
    { id: 'cf88', type: 'federal_constitution', title: 'Constituição Federal de 1988', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', status: 'current' },
    { id: 'lei13022', type: 'federal_statute', title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm', status: 'current' },
    { id: 'cp', type: 'federal_code', title: 'Código Penal Brasileiro (Decreto-Lei nº 2.848/1940)', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', status: 'current' }
  ],
  qualityGates: [
    'official-igeduc-weights-configured',
    'all-10-subjects-covered',
    'full-60-question-100-point-mock-supported',
    'all-five-options-justified',
    'canonical-topics-bridged-to-pre-edital'
  ]
};

export const PARNAIBA_TOPICS_PART1 = [
  {
    id: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    subject: 'Língua Portuguesa',
    label: 'Compreensão textual, figuras de linguagem e coesão',
    summary: 'Abrange interpretação de textos variados, valor semântico dos conectivos, figuras de linguagem (metáfora, metonímia, ironia, antítese) e coesão referencial.',
    keyRules: [
      'A resposta correta nunca contradiz nem extrapola o texto-base.',
      'Metáfora compara implicitamente sem "como"; Metonímia substitui por proximidade lógica (autor pela obra, parte pelo todo); Antítese aproxima termos opostos.',
      'Coesão com pronomes demonstrativos: "este" retoma o termo mais próximo ou anuncia o que virá; "esse" retoma o termo já citado ou mais distante.'
    ],
    watchOut: 'Não confundir sentido literal (denotação) com sentido figurado (conotação).'
  },
  {
    id: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    subject: 'Língua Portuguesa',
    label: 'Ortografia, acentuação, classes de palavras e crase',
    summary: 'Regras de acentuação gráfica (oxítonas, paroxítonas, proparoxítonas, hiatos), emprego de crase e funções de advérbios, preposições e conjunções.',
    keyRules: [
      'Todas as proparoxítonas são acentuadas ("público", "trânsito", "município" — atenção: município é paroxítona terminada em ditongo crescente!).',
      'Oxítonas terminadas em A, E, O, EM (e plurais) levam acento.',
      'Após o Acordo Ortográfico, ditongos abertos ÉI e ÓI perderam acento nas paroxítonas ("ideia", "jiboia"), mas mantiveram nas oxítonas ("herói", "papéis").'
    ],
    watchOut: 'Palavra com hiato "i" ou "u" tônico sozinho na sílaba acentua-se ("saída", "Parnaíba"), salvo se seguido de NH ("rainha") ou após ditongo em paroxítona ("feiura").'
  },
  {
    id: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    subject: 'Língua Portuguesa',
    label: 'Concordância, regência e pontuação',
    summary: 'Sintaxe do período simples e composto cobrada pela IGEDUC: concordância verbal/nominal, regência e emprego dos sinais de pontuação.',
    keyRules: [
      'Verbo "haver" existencial e "fazer" temporal são invariáveis (singular).',
      '"A maioria dos candidatos passou/passaram": ambos corretos com partitivo + plural.',
      'Vírgula nunca separa sujeito de verbo nem verbo de objeto.'
    ],
    watchOut: 'Cuidado com "trata-se de" (sempre singular) vs "vendem-se imóveis" (plural).'
  },
  {
    id: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    subject: 'Língua Portuguesa',
    label: 'Significação das palavras, regência e pontuação',
    summary: 'Distingue homônimos/parônimos ("ratificar" vs "retificar", "mandado" vs "mandato", "flagrante" vs "fragrante") além de regência e vírgulas.',
    keyRules: [
      'Ratificar = confirmar; Retificar = corrigir. Mandado = ordem judicial; Mandato = período de cargo político/procuração.',
      'Flagrante = no ato evidente; Fragrante = perfumado. Infringir = violar lei; Infligir = aplicar pena.',
      'Despercebido = não notado; Desapercebido = desprevenido.'
    ],
    watchOut: 'Parônimos jurídicos como "mandado de prisão" x "mandato eletivo" e "infringir" x "infligir" são clássicos em provas de GCM.'
  },
  {
    id: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Proposições, tabelas-verdade e equivalências',
    summary: 'Cobre conectivos (e, ou, ou...ou, se...então, se e somente se), tautologia, negação de proposições e equivalências lógicas.',
    keyRules: [
      'Disjunção exclusiva ("Ou P ou Q") só é V quando os valores são DIFERENTES.',
      'Bicondicional ("P se e somente se Q") só é V quando os valores são IGUAIS.',
      'Equivalência de P → Q: (~Q → ~P) ou (~P ∨ Q).'
    ],
    watchOut: 'Na tabela-verdade, "P ∨ Q" (OU inclusivo) é verdadeira mesmo se ambas forem V.'
  },
  {
    id: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Porcentagem, razão, proporção e regra de três',
    summary: 'Resolução de problemas numéricos práticos com porcentagens, descontos, escalas, divisão proporcional e regras de três.',
    keyRules: [
      'Para calcular x% de y rapidamente, use (x × y) ÷ 100 ou frações de referência (25% = ÷4; 20% = ÷5; 10% = ÷10).',
      'Para achar o valor original antes de um aumento de 25%, divida por 1,25 (não tire 25% do novo valor!).'
    ],
    watchOut: 'Descontar 20% do valor já aumentado em 20% não volta ao início.'
  },
  {
    id: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Diagramas lógicos e teoria dos conjuntos',
    summary: 'Operações de união, interseção, diferença entre conjuntos e inferências válidas a partir de diagramas categóricos.',
    keyRules: [
      'A − B representa os elementos que pertencem SOMENTE a A.',
      'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).'
    ],
    watchOut: 'Sempre preencha o diagrama de Venn começando pela interseção central.'
  },
  {
    id: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    label: 'Sistemas operacionais, Office e LibreOffice',
    summary: 'Conceitos de Windows/Linux, gerenciamento de pastas e atalhos/fórmulas em suítes de escritório (Word/Writer, Excel/Calc, PowerPoint/Impress).',
    keyRules: [
      'No Windows, Shift+Delete exclui o arquivo permanentemente sem enviá-lo para a Lixeira.',
      'Extensões padrão abertas do LibreOffice: .odt (Writer), .ods (Calc), .odp (Impress). Do MS Office: .docx, .xlsx, .pptx.',
      'No Linux, o diretório raiz é `/` e o usuário administrador supremo é o `root`.'
    ],
    watchOut: 'Em planilhas, `MÉDIA(A1:A4)` divide a soma por 4 (células numéricas), enquanto texto e células vazias são ignorados na média.'
  },
  {
    id: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    label: 'Internet, intranet, e-mail e segurança da informação',
    summary: 'Navegação segura, e-mail corporativo, malwares (vírus, worm, cavalo de Troia, spyware, ransomware), firewall e backup.',
    keyRules: [
      'Worm se propaga automaticamente pela rede explorando falhas, sem precisar de arquivo hospedeiro; Vírus precisa de arquivo/programa hospedeiro e execução.',
      'Cavalo de Troia (Trojan) disfarça-se de software legítimo para abrir portas/executar ações ocultas.',
      'Autenticação em dois fatores (2FA) combina algo que você sabe (senha) com algo que você tem/é (token/biometria).'
    ],
    watchOut: 'Firewall não remove vírus já instalado no computador; quem remove é o antivírus/antimalware.'
  },
  {
    id: 'phb-reg-historia',
    canonicalTopicId: 'parnaiba-regionais-historia',
    subject: 'Conhecimentos Regionais de Parnaíba',
    label: 'História e formação político-administrativa de Parnaíba',
    summary: 'Da ocupação indígena Tremembé e ciclo do charque no Porto das Barcas à adesão precoce à Independência (1822) e elevação à cidade em 14 de agosto de 1844.',
    keyRules: [
      'Povos originários: indígenas Tremembés; nome "Parnaíba" vem do tupi-guarani ("rio de águas barrentas").',
      'Ciclo do Charque e Porto das Barcas (séc. XVIII): impulsionou o comércio fluvial e deu origem ao centro histórico.',
      '19 de outubro de 1822: adesão à Independência do Brasil sob liderança de Simplício Dias da Silva; 14 de agosto de 1844: elevação à categoria de cidade (Lei Provincial nº 166).'
    ],
    watchOut: 'Não confundir a data da adesão à Independência / Dia do Piauí (19 de outubro de 1822) com o aniversário de elevação à cidade de Parnaíba (14 de agosto de 1844).'
  },
  {
    id: 'phb-reg-geografia-economia',
    canonicalTopicId: 'parnaiba-regionais-geografia',
    subject: 'Conhecimentos Regionais de Parnaíba',
    label: 'Geografia, Delta do Parnaíba, cultura e economia',
    summary: 'Localização litorânea no norte piauiense, limites municipais, o Delta do Parnaíba (único delta em mar aberto das Américas), turismo, comércio e pesca/carcinicultura.',
    keyRules: [
      'Limites de Parnaíba: Norte = Oceano Atlântico; Sul = Buriti dos Lopes e Bom Princípio do Piauí; Leste = Luís Correia e Ilha Grande; Oeste = Araioses (MA), separado pelo Rio Parnaíba.',
      'Delta do Parnaíba: único delta em mar aberto das Américas (e um dos três do mundo, junto ao Nilo e Mekong), com mais de 70 ilhas e ilhotas.',
      'Economia e cultura: polo comercial/serviços do norte do PI, ecoturismo (Rota das Emoções, Porto das Barcas, Praia da Pedra do Sal e complexo eólico), pesca e carcinicultura.'
    ],
    watchOut: 'A Praia da Pedra do Sal e o Porto das Barcas ficam em Parnaíba; Coqueiro e Atalaia ficam no município vizinho Luís Correia!'
  },
  {
    id: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    subject: 'Legislação Municipal',
    label: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    summary: 'Normas municipais que criam, estruturam e atualizam a Guarda Civil Municipal de Parnaíba: Lei nº 1.989/2003, LC 023/2013, LC 010/2017 (unificação Trânsito + GCM) e LC 096/2025 (fim do limite máximo de idade), em harmonia com a Lei Federal 13.022/2014.',
    keyRules: [
      'Lei Municipal nº 1.989/2003: cria e organiza a Guarda Civil Municipal de Parnaíba, suas atribuições, regime de trabalho, jornada e escalas (arts. 28 a 31).',
      'LC nº 010/2017: unificou os quadros de Agentes de Trânsito e Guardas Civis Municipais de Parnaíba.',
      'LC nº 096/2025: revogou o limite máximo de idade para ingresso na GCM de Parnaíba, alinhando o Edital 001/2026 à exigência apenas de idade mínima de 18 anos.'
    ],
    watchOut: 'O edital da GCM Parnaíba (pela LC 096/2025) NÃO fixa limite máximo de idade — exige apenas mínimo de 18 anos até a matrícula no curso de formação e CNH AB ou superior.'
  }
];

export const PARNAIBA_PART1_QUESTIONS = [
  {
    id: 'phb-pt-001',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'easy',
    statement: 'Leia o trecho: "A Guarda Civil Municipal é o braço preventivo da cidade junto às praças e escolas, atuando como escudo da convivência comunitária." A expressão destacada ("escudo da convivência comunitária") exemplifica qual figura de linguagem?',
    options: [
      'Metáfora, pois estabelece comparação implícita entre a atuação da Guarda e a função protetora de um escudo.',
      'Pleonasmo vicioso, por repetir desnecessariamente ideias já expressas pelo verbo atuar.',
      'Eufemismo, ao suavizar uma notícia negativa sobre violência urbana.',
      'Hipérbole, ao exagerar numericamente a quantidade de agentes em serviço.',
      'Onomatopeia, ao reproduzir o som emitido pelos equipamentos de proteção.'
    ],
    answer: 0,
    explanation: 'A metáfora consiste no emprego de uma palavra ou expressão fora de seu sentido literal por meio de uma comparação implícita (sem conectivo comparativo como "tal qual" ou "como"). Chamar a Guarda de "escudo da convivência" transfere a ideia de proteção do escudo para a instituição.',
    stepByStep: [
      'Identifique se a expressão "escudo da convivência" está em sentido literal ou figurado (figurado).',
      'Veja que não há palavra comparativa ("como um escudo"), logo não é comparação/símile, mas sim metáfora.',
      'Descarte exagero (hipérbole), som (onomatopeia), suavização (eufemismo) e redundância (pleonasmo).'
    ],
    whyWrong: [
      'Correta: comparação implícita de sentido figurado = metáfora.',
      'Errada: não há repetição redundante de termos equivalentes.',
      'Errada: não suaviza expressão chocante ou desagradável.',
      'Errada: não há exagero intencional de grandeza ou quantidade.',
      'Errada: não imita som natural ou mecânico.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Comparação COM "como / tal qual" = Comparação (Símile). Comparação SEM conectivo = Metáfora!',
      flow: ['Sentido figurado por semelhança?', 'Tem palavra "como"? Não', 'Marque Metáfora'],
      why: 'A presença ou ausência do conectivo comparativo separa imediatamente símile de metáfora.'
    },
    sources: [{ title: 'INEP — Língua Portuguesa', locator: 'Recursos expressivos e figuras de linguagem', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-002',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Observe o emprego dos pronomes demonstrativos no trecho: "O Código de Trânsito Brasileiro e o Estatuto Geral das Guardas Municipais orientam a rotina do agente; ____ trata da circulação viária, enquanto ____ estabelece as normas gerais das corporações civis." Assinale a sequência que preenche corretamente as lacunas:',
    options: [
      'este / aquele',
      'aquele / este',
      'esse / aquele',
      'isso / aquilo',
      'este / esse'
    ],
    answer: 1,
    explanation: 'Na coesão referencial com dois termos já citados anteriormente: **aquele** retoma o elemento mais distante na frase (o primeiro citado: "Código de Trânsito Brasileiro"), e **este** retoma o elemento mais próximo (o último citado: "Estatuto Geral das Guardas Municipais").',
    stepByStep: [
      'Liste a ordem dos antecedentes: 1º = CTB (mais distante); 2º = Estatuto (mais próximo).',
      'A primeira lacuna fala da "circulação viária" → refere-se ao CTB (o 1º, mais distante) = "aquele".',
      'A segunda lacuna fala das "corporações civis" → refere-se ao Estatuto (o 2º, mais próximo) = "este".'
    ],
    whyWrong: [
      'Errada: inverte a ordem, usando "este" para o mais distante.',
      'Correta: "aquele" retoma o primeiro citado (CTB) e "este" retoma o último citado (Estatuto).',
      'Errada: "esse" não marca oposição tradicional com "aquele" nessa estrutura binária.',
      'Errada: "isso/aquilo" são invariáveis e não retomam substantivos masculinos específicos nessa função.',
      'Errada: "este/esse" não segue a regra de proximidade para dois antecedentes.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Dois termos no texto: o mais PERTO leva "ESTE" (com T de "tá aqui perto"); o mais LONGE leva "AQUELE".',
      flow: ['1º citado = longe → Aquele', '2º citado = perto → Este', 'Confira a ordem das definições'],
      why: 'O truque "T de tá perto" evita trocar os dois demonstrativos sob pressão.'
    },
    sources: [{ title: 'INEP — Matriz de Coesão', locator: 'Coesão referencial com pronomes demonstrativos', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-003',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'No trecho "O patrulhamento preventivo reduziu os furtos no centro comercial; portanto, a prefeitura ampliará o horário da ronda integrada", a relação lógico-semântica introduzida por "portanto" é de:',
    options: [
      'Explicação',
      'Conclusão',
      'Alternância',
      'Adversidade',
      'Proporção'
    ],
    answer: 1,
    explanation: '"Portanto" é conjunção coordenativa conclusiva: apresenta uma consequência lógica ou decisão tomada em decorrência do fato afirmado na primeira oração.',
    stepByStep: [
      'Observe os dois fatos: 1º (reduziu os furtos) → 2º (logo/por isso, a prefeitura vai ampliar).',
      'Conectivos como "portanto", "logo", "por conseguinte" e "assim" expressam conclusão.'
    ],
    whyWrong: [
      'Errada: explicação usa "porque", "pois" (antes do verbo), "visto que".',
      'Correta: "portanto" introduz oração coordenada sindética conclusiva.',
      'Errada: alternância usa "ou... ou", "ora... ora".',
      'Errada: adversidade usa "mas", "porém", "contudo".',
      'Errada: proporção usa "à medida que", "à proporção que".'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Portanto / Logo / Por conseguinte / Assim = Conclusão.',
      flow: ['Veja o conectivo "portanto"', 'Teste troca por "por isso / logo"', 'Marque Conclusão'],
      why: 'Classificação direta das conjunções coordenativas.'
    },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Conjunções coordenativas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-004',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que TODAS as palavras estão grafadas e acentuadas corretamente segundo o Acordo Ortográfico vigente:',
    options: [
      'Parnaíba, trânsito, ideia, herói.',
      'Parnaiba, tránsito, idéia, herói.',
      'Parnaíba, trânsito, idéia, heroí.',
      'Parnaíba, trânsito, ideia, vôo.',
      'Parnaíba, trânsito, assembléia, saída.'
    ],
    answer: 0,
    explanation: 'Em "Parnaíba" e "saída", acentua-se o "i" tônico formando hiato sozinho na sílaba. "Trânsito" é proparoxítona (sempre acentuada). "Ideia" e "assembleia" perderam o acento no ditongo aberto paroxítono pelo Novo Acordo, enquanto "herói" (oxítona) manteve o acento. "Voo" perdeu o acento circunflexo no "oo".',
    stepByStep: [
      'Cheque o hiato "Parnaíba" (Par-na-í-ba → leva acento).',
      'Cheque ditongos abertos em paroxítonas: "ideia" e "assembleia" NÃO têm acento; oxítona "herói" TEM acento.',
      'Cheque vogais dobradas ("voo"): não têm mais acento.'
    ],
    whyWrong: [
      'Correta: todas as quatro palavras obedecem ao Acordo Ortográfico vigente.',
      'Errada: faltou acento em "Parnaíba" e sobrou em "idéia" (além de acento agudo errado em trânsito).',
      'Errada: "idéia" não tem acento e "herói" acentua-se no "ó", não no "í".',
      'Errada: "voo" perdeu o circunflexo com o Acordo Ortográfico.',
      'Errada: "assembleia" perdeu o acento agudo por ser paroxítona com ditongo aberto "ei".'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Ditongo aberto ÉI/ÓI: Paroxítona PERDE acento (ideia, assembleia, jiboia). Oxítona MANTÉM (herói, papéis, anéis).',
      flow: ['Ache ditongos abertos éi/ói', 'Se for paroxítona → sem acento', 'Se for oxítona → com acento'],
      why: 'O Novo Acordo Ortográfico ainda aparece muito em questões da IGEDUC.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Regras do Acordo Ortográfico', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-005',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que as três palavras pertencem à MESMA regra de acentuação gráfica:',
    options: [
      'Público, trânsito, código.',
      'Parnaíba, município, órgão.',
      'Herói, saída, polícia.',
      'Guarda, código, trânsito.',
      'Sinal, veículo, júri.'
    ],
    answer: 0,
    explanation: '"Público" (pú-bli-co), "trânsito" (trân-si-to) e "código" (có-di-go) são todas **proparoxítonas**, cuja regra determina que toda proparoxítona é acentuada. Já em B, temos hiato (Parnaíba), paroxítona terminada em ditongo (município) e paroxítona terminada em -ão (órgão).',
    stepByStep: [
      'Separe as sílabas e identifique a tônica da opção A:',
      'PÚ-bli-co (antepenúltima), TRÂN-si-to (antepenúltima), CÓ-di-go (antepenúltima).',
      'Todas são proparoxítonas → mesma regra.'
    ],
    whyWrong: [
      'Correta: as três são proparoxítonas.',
      'Errada: mistura hiato ("Parnaíba") com paroxítonas.',
      'Errada: mistura oxítona ("herói"), hiato ("saída") e paroxítona ("polícia").',
      'Errada: "guarda" nem sequer é acentuada.',
      'Errada: "sinal" não tem acento; "veículo" é proparoxítona e "júri" é paroxítona em -i.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Conte as sílabas de trás para frente: 1ª = oxítona | 2ª = paroxítona | 3ª = proparoxítona. Atenção: palavras como "polícia" e "município" são paroxítonas terminadas em ditongo!',
      flow: ['Ache a sílaba mais forte', 'Conte da última para trás', 'Todas na 3ª sílaba = proparoxítonas'],
      why: 'Separar paroxítonas em ditongo crescente (po-lí-cia) de proparoxítonas é chave em acentuação.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Regras de acentuação gráfica', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-006',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Complete corretamente as lacunas da frase: "O guarda chegou _____ sede às sete horas, prestou apoio _____ comunidade do bairro e retornou _____ sua casa após o expediente."',
    options: [
      'a / à / a',
      'à / à / a (ou à)',
      'à / a / à',
      'a / a / à',
      'à / à / à'
    ],
    answer: 1,
    explanation: '1) "chegou à sede": quem chega, chega A algum lugar (preposição "a" + artigo "a" de sede = crase obrigatória). 2) "prestou apoio à comunidade": apoio A + A comunidade = crase obrigatória. 3) "retornou a/à sua casa": antes de pronome possessivo feminino singular ("sua"), a crase é facultativa ("a sua casa" ou "à sua casa").',
    stepByStep: [
      '1ª lacuna: chegar A + A sede (troque por "ao quartel") → "à sede" (obrigatória).',
      '2ª lacuna: apoio A + A comunidade ("ao bairro") → "à comunidade" (obrigatória).',
      '3ª lacuna: "sua casa" tem o possessivo "sua" especificando e determinando → crase facultativa ("a" ou "à").'
    ],
    whyWrong: [
      'Errada: "chegou à sede" exige crase obrigatória (não "a").',
      'Correta: as duas primeiras são obrigatórias e a terceira (antes do possessivo "sua") é facultativa.',
      'Errada: "apoio à comunidade" exige crase obrigatória.',
      'Errada: as duas primeiras exigem crase obrigatória.',
      'Errada: desconsidera que antes do possessivo "sua" a crase é facultativa, e não exclusivamente obrigatória.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: '"Chegou A" + lugar feminino determinado = À (crase obrigatória). Antes de "sua/minha" = facultativa.',
      flow: ['Teste "ao quartel" na 1ª e 2ª', 'Note o possessivo "sua" na 3ª', 'Confirme: obrigatória / obrigatória / facultativa'],
      why: 'Na fala coloquial usa-se "chegou em", mas a norma culta exige "chegar a" + crase quando houver artigo.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Normas Gramaticais', locator: 'Crase e regência de verbos de movimento', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-007',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que a concordância verbal com o sujeito composto ou coletivo está correta segundo a norma-padrão:',
    options: [
      'A maioria dos candidatos compareceram ou compareceu pontualmente ao local da prova.',
      'Mais de um motorista avançaram o sinal vermelho durante a madrugada.',
      'Fazem duas semanas que o edital de Parnaíba abriu as inscrições.',
      'Vende-se motos apreendidas no pátio municipal mediante leilão público.',
      'Houveram dúvidas sobre o itinerário do patrulhamento preventivo.'
    ],
    answer: 0,
    explanation: 'Quando o sujeito é formado por expressão partitiva ("a maioria de", "grande parte de") seguida de substantivo no plural ("dos candidatos"), a concordância é facultativa: o verbo pode ir para o singular (concordando com o núcleo "maioria") ou para o plural (concordando com "candidatos").',
    stepByStep: [
      'Analise a expressão partitiva "A maioria dos candidatos": aceita singular ("compareceu") e plural ("compareceram").',
      'Confira os erros nas outras: "Mais de um" pede singular ("avançou", salvo reciprocidade); "Faz duas semanas" (impessoal); "Vendem-se motos" (plural); "Houve dúvidas" (impessoal).'
    ],
    whyWrong: [
      'Correta: sujeito partitivo + plural admite concordância no singular ou plural.',
      'Errada: "Mais de um" leva o verbo para o singular ("avançou"), salvo se indicar reciprocidade.',
      'Errada: "fazer" indicando tempo decorrido fica no singular ("Faz duas semanas").',
      'Errada: "motos" é sujeito paciente plural na voz passiva sintética → "Vendem-se motos".',
      'Errada: "haver" no sentido de existir fica no singular ("Houve dúvidas").'
    ],
    shortcut: {
      type: 'EXATO',
      text: '"A maioria dos..." + plural = aceita SINGULAR ou PLURAL. "Mais de um..." = SINGULAR (salvo reciprocidade ou repetição).',
      flow: ['Identifique expressão partitiva', 'Confirme dupla possibilidade', 'Descarte os erros impessoais nas demais'],
      why: 'A regra do sujeito partitivo é muito explorada para testar se o candidato conhece a dupla concordância.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Concordância com expressões partitivas', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-008',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a concordância nominal e verbal está inteiramente correta segundo a norma-padrão da Língua Portuguesa:',
    options: [
      'Segue anexas ao processo as certidões negativas exigidas no certame.',
      'Bastante candidatos buscaram orientação sobre a documentação exigida.',
      'Menos de cinco por cento dos inscritos faltaram ou faltou à etapa inicial.',
      'É necessária atenção redobrada durante a travessia das vias movimentadas.',
      'Os agentes permaneceram alerta diante de qualquer movimentação suspeita.'
    ],
    answer: 4,
    explanation: 'A palavra "alerta", quando funciona como advérbio (com sentido de "atentamente", "em estado de vigilância"), é INVARIÁVEL ("permaneceram alerta"). Em A, "Seguem anexas"; em B, antes de substantivo plural, "Bastantes candidatos"; em C, "Menos de cinco por cento" pede plural ("faltaram") concordando com a maioria numérica > 1; em D, sem determinante antes de "atenção", é "É necessário atenção".',
    stepByStep: [
      'Teste cada palavra-chave de concordância:',
      '"Anexas" precisa acompanhar o verbo "Seguem" no plural.',
      '"Bastantes" antes de substantivo ("candidatos") varia (= muitos).',
      '"É necessário atenção" (sem artigo "a") fica no masculino.',
      '"Alerta" como advérbio (ficaram alerta) permanece invariável!'
    ],
    whyWrong: [
      'Errada: o verbo "seguir" também deve ir para o plural → "Seguem anexas... as certidões".',
      'Errada: com valor de adjetivo/pronome indefinido ("muitos"), concorda → "Bastantes candidatos".',
      'Errada: com porcentagem plural sem outro determinante, o verbo concorda com o numeral plural ("faltaram").',
      'Errada: sem artigo determinando "atenção", usa-se o masculino → "É necessário atenção".',
      'Correta: "alerta" com sentido adverbial de vigilância é invariável.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Palavras que mudam conforme função: "Alerta" (advérbio = invariável) | "Bastantes candidatos" (= muitos → varia) | "É necessário atenção" (sem artigo = masculino).',
      flow: ['Cheque "Segue anexas" (verbo errado)', 'Cheque "Bastante candidatos" (falta s)', 'Confirme "permaneceram alerta" invariável'],
      why: 'Esses quatro casos formam o núcleo clássico das provas de concordância.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Invariabilidade de alerta e casos especiais', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-009',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a pontuação com vírgulas está inteiramente correta segundo a norma culta:',
    options: [
      'Os agentes de trânsito, aplicaram as notificações previstas no CTB.',
      'Em Parnaíba, a Guarda Civil Municipal atua na proteção dos bens públicos e no trânsito.',
      'A corporação informou aos candidatos, que a prova será aplicada no turno da manhã.',
      'O estatuto municipal estabelece que, todo servidor deve cumprir a carga horária.',
      'A viatura estacionou perto do porto e, os guardas iniciaram o patrulhamento a pé.'
    ],
    answer: 1,
    explanation: 'Na letra B, "Em Parnaíba" é adjunto adverbial de lugar anteposto ao início da oração, sendo correto separá-lo por vírgula. Nas demais alternativas há vírgula proibida entre sujeito e verbo (A), verbo e complemento (C), conjunção "que" e sujeito (D) ou após "e" sem sujeitos intercalados (E).',
    stepByStep: [
      'Verifique a posição da vírgula em relação ao verbo e às conjunções.',
      'Em B, "Em Parnaíba," apenas isola o adjunto adverbial deslocado para o início da frase.',
      'Todas as outras opções quebram ligações sintáticas obrigatórias com uma vírgula solitária.'
    ],
    whyWrong: [
      'Errada: separa sujeito ("Os agentes de trânsito") do verbo ("aplicaram").',
      'Correta: isola adjunto adverbial de lugar no início da frase.',
      'Errada: separa verbo ("informou") de seu objeto direto oracional.',
      'Errada: coloca vírgula única logo após a conjunção integrante "que".',
      'Errada: vírgula depois do "e" sem expressão intercalada que a justifique.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Adjunto adverbial deslocado no início ("Em Parnaíba,", "No dia da prova,") = vírgula correta. Entre Sujeito e Verbo = vírgula proibida!',
      flow: ['Identifique termo deslocado no início', 'Veja se a ordem direta S-V-O ficou intacta', 'Marque letra B'],
      why: 'Ordem direta intacta + adjunto deslocado isolado é a estrutura padrão correta.'
    },
    sources: [{ title: 'INEP — Pontuação na Norma Culta', locator: 'Adjuntos adverbiais deslocados', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-010',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que os vocábulos parônimos ou homônimos completam corretamente a frase: "O comandante decidiu _____ o relatório anterior para corrigir a data e cumpriu o _____ judicial expedido pelo juiz dentro do prazo do _____."',
    options: [
      'ratificar / mandato / mandado',
      'retificar / mandado / mandato',
      'retificar / mandato / mandado',
      'ratificar / mandado / mandato',
      'retificar / mandado / mandado'
    ],
    answer: 1,
    explanation: '**Retificar** significa corrigir/emendar (como o relatório para corrigir a data; "ratificar" seria confirmar). **Mandado** (com D) é a ordem escrita expedida por autoridade judicial ("mandado judicial"). **Mandato** (com T) é o período de exercício de cargo/função ou procuração.',
    stepByStep: [
      '1ª lacuna ("corrigir a data"): corrigir = RETIFICAR (com E de "emendar/endireitar").',
      '2ª lacuna ("ordem judicial"): ordem de juiz = MANDADO (com D de "decisão/documento").',
      '3ª lacuna ("período de exercício"): prazo de gestão = MANDATO (com T de "tempo").'
    ],
    whyWrong: [
      'Errada: ratificar significa confirmar, não corrigir; e inverte mandado/mandato.',
      'Correta: retificar (corrigir), mandado (ordem judicial) e mandato (período de exercício).',
      'Errada: inverte mandato com mandado.',
      'Errada: ratificar é confirmar, não corrigir a data errada.',
      'Errada: usa mandado para o prazo de exercício.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'rEtificar = Emendar/corrigir | rAtificar = Aceitar/confirmar | mandaDo = Decisão judicial | mandaTo = Tempo de cargo.',
      flow: ['Corrigir = rEtificar', 'Ordem judicial = mandaDo', 'Prazo = mandaTo'],
      why: 'Associar uma letra ao sentido elimina a dúvida entre esses pares para sempre.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Semântica: homônimos e parônimos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-011',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Indique a alternativa em que a regência nominal ou verbal está em total conformidade com a norma-padrão:',
    options: [
      'O candidato demonstrou estar apto para assumir e obedecer o regulamento interno.',
      'A equipe ficou ansiosa em conhecer o novo sistema de monitoramento urbano.',
      'O cidadão tem direito a informação e respeito às normas a que está sujeito.',
      'Os novos guardas simpatizaram-se imediatamente com a rotina comunitária.',
      'A norma municipal é compatível para as diretrizes nacionais das guardas.'
    ],
    answer: 2,
    explanation: 'Quem está sujeito, está sujeito **A** algo — logo a preposição "a" aparece corretamente antes do relativo "que" ("as normas a que está sujeito"). Em A, "obedecer" exige "ao" ("obedecer ao regulamento"); em B, "ansioso" pede "por/para"; em D, "simpatizar" NÃO é pronominal ("simpatizaram com", sem "-se"); em E, "compatível" pede "com".',
    stepByStep: [
      'Cheque a regência em cada frase:',
      'Obedecer AO (A errada). Simpatizar COM, sem "se" (D errada). Compatível COM (E errada).',
      'Na C: "sujeito A" → preposição "a" antes de "que" ("às normas a que está sujeito") = perfeita!'
    ],
    whyWrong: [
      'Errada: "obedecer" é VTI e exige preposição "a" ("ao regulamento"), além de ter regência distinta de "assumir".',
      'Errada: "ansioso" rege preposição "por" ou "para" ("ansiosa por conhecer").',
      'Correta: o adjetivo "sujeito" rege preposição "a", corretamente anteposta ao pronome "que".',
      'Errada: o verbo "simpatizar" não admite pronome átono ("simpatizaram com", nunca "simpatizaram-se").',
      'Errada: "compatível" exige preposição "com" ("compatível com as diretrizes").'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Nunca use pronome "se/me" com "simpatizar" ou "antipatizar"! E sempre traga a preposição para antes do "que/qual" ("as leis A que obedece").',
      flow: ['Cheque "simpatizar-se" (erro clássico)', 'Cheque preposição antes de "que"', 'Confirme "sujeito A" → "a que"'],
      why: 'O pronome relativo obriga a preposição exigida pelo termo regente a migrar para antes dele.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência verbal e nominal', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-012',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a palavra destacada foi empregada com sentido CORRETO (sem confusão paronímica):',
    options: [
      'O agente conduziu o suspeito em flagrante delito até a delegacia competente.',
      'A banca decidiu infligir as próprias regras do edital para beneficiar inscritos.',
      'O motorista passou despercebido pelos equipamentos obrigatórios ao sair sem cinto.',
      'A equipe realizou a iminente tarefa de revisar arquivos antigos sem urgência.',
      'O município garantiu a cessão de trânsito por tempo indeterminado sem tráfego.'
    ],
    answer: 0,
    explanation: '"Flagrante" significa evidente, no exato momento da prática do ato ("flagrante delito"); "fragrante" é que significa perfumado. Em B, violar regra é "infringir" (infligir é aplicar pena); em C, estar desprevenido é "desapercebido"; em D, "iminente" significa prestes a acontecer com urgência (não "sem urgência"); em E, interrupção é "cessação" (cessão é ato de ceder).',
    stepByStep: [
      'Teste cada parônimo no contexto:',
      'Flagrante (em ato evidente) × Fragrante (cheiroso) → letra A correta!',
      'Infringir (desrespeitar) × Infligir (aplicar punição); Desapercebido (desprevenido) × Despercebido (não notado); Cessão (ceder) × Cessação (parar).'
    ],
    whyWrong: [
      'Correta: "flagrante delito" indica crime cometido no momento evidente.',
      'Errada: violar regras é "infringir", não "infligir" (que significa aplicar pena/castigo).',
      'Errada: estar sem preparo/desprevenido é "desapercebido", não "despercebido".',
      'Errada: "iminente" significa próximo/urgente, contradizendo "sem urgência".',
      'Errada: interrupção é "cessação", não "cessão" (ato de ceder direito/uso).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'InfrINgir = INfringir a lei (violar). Infligir = aplicar pena. Flagrante = crime no ato. Cessão = ceder. Cessação = parar.',
      flow: ['Teste "flagrante delito" na A', 'Confirme o erro nos outros 4 pares', 'Marque letra A'],
      why: 'Parônimos e homônimos constam expressamente no conteúdo programático de Português deste edital.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Homônimos e parônimos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-rlm-001',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'easy',
    statement: 'Entre as sentenças abaixo, assinale aquela que NÃO constitui uma proposição lógica por não poder ser classificada como Verdadeira ou Falsa:',
    options: [
      'Parnaíba está situada no litoral do estado do Piauí.',
      'A prova objetiva da GCM Parnaíba possui 60 questões.',
      'Verifique se o condutor portava o documento obrigatório!',
      '5 + 8 = 15.',
      'Todo guarda municipal deve cumprir o estatuto.'
    ],
    answer: 2,
    explanation: 'Proposição lógica é toda sentença declarativa à qual se pode atribuir valor lógico (Verdadeiro ou Falso) — mesmo que seja claramente falsa como "5 + 8 = 15". Frases imperativas/ordens ("Verifique..."), perguntas e exclamações sem declaração não são proposições.',
    stepByStep: [
      'Procure sentenças que NÃO sejam declarativas (ordens, perguntas, exclamações ou sentenças abertas com incógnita sem valor).',
      'A letra C é uma ordem imperativa ("Verifique...!") → não é possível dizer se uma ordem é Verdadeira ou Falsa.'
    ],
    whyWrong: [
      'Errada: é frase declarativa verdadeira (é proposição).',
      'Errada: é frase declarativa verdadeira (é proposição).',
      'Correta: frase imperativa/ordem não possui valor lógico V ou F, logo não é proposição.',
      'Errada: embora falsa (5+8=13), é uma declaração matemática julgável como F, logo É proposição.',
      'Errada: é sentença declarativa universal (é proposição).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Não são proposições: Perguntas (?), Ordens (! / imperativo), Exclamações sem juízo e Sentenças abertas ("x + 2 = 5"). Declaração falsa É proposição!',
      flow: ['Procure pergunta, ordem ou "x" solto', 'Achou imperativo ("Verifique!")', 'Marque letra C'],
      why: 'O erro mais comum é achar que "5 + 8 = 15" não é proposição só porque é falsa.'
    },
    sources: [{ title: 'Khan Academy — Introdução à Lógica Proposicional', locator: 'Propositions and truth values', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'phb-rlm-002',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Sabe-se que a proposição composta "Ou a viatura seguiu para o Porto das Barcas, ou permaneceu na Pedra do Sal" é FALSA. Logo, pode-se concluir com certeza que:',
    options: [
      'A viatura seguiu para o Porto das Barcas e não permaneceu na Pedra do Sal.',
      'Ambas as afirmações têm o mesmo valor lógico (ou ambas são verdadeiras, ou ambas são falsas).',
      'A viatura certamente permaneceu na Pedra do Sal.',
      'Apenas a primeira afirmação é verdadeira.',
      'Pelo menos uma das afirmações é necessariamente verdadeira.'
    ],
    answer: 1,
    explanation: 'O conectivo "Ou..., ou..." representa a **disjunção exclusiva** (P ⊻ Q), que só é verdadeira quando os valores lógicos são DIFERENTES (V e F, ou F e V). Portanto, quando ela é FALSA, ambas as proposições simples têm valores lógicos IGUAIS (ou V e V, ou F e F).',
    stepByStep: [
      'Identifique o conectivo: "Ou P, ou Q" = disjunção exclusiva.',
      'Tabela do "Ou... ou": V com F = V; F com V = V; V com V = F; F com F = F.',
      'Como o resultado é FALSO, as duas partes têm exatamente o mesmo valor lógico.'
    ],
    whyWrong: [
      'Errada: se uma fosse V e a outra F, o "Ou... ou" seria VERDADEIRO.',
      'Correta: na disjunção exclusiva, resultado falso indica valores lógicos idênticos (VV ou FF).',
      'Errada: não dá para afirmar se ambas foram V ou ambas foram F.',
      'Errada: se só a primeira fosse V, a composta seria verdadeira.',
      'Errada: ambas podem ser falsas.'
    ],
    shortcut: {
      type: 'EXATO',
      text: '"Ou P, ou Q" (exclusivo): Iguais = FALSO | Diferentes = VERDADEIRO. É o exato oposto do "Se e somente se".',
      flow: ['Viu "Ou..., ou..." FALSO?', 'Iguais dão Falso (VV ou FF)', 'Marque valores lógicos iguais'],
      why: 'Saber que P ⊻ Q é o oposto da bicondicional (P ↔ Q) resolve tabelas-verdade instantaneamente.'
    },
    sources: [{ title: 'Khan Academy — Lógica Proposicional', locator: 'Logical connectives', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'phb-rlm-003',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'hard',
    statement: 'Qual proposição é logicamente EQUIVALENTE a "Se o condutor usa cinto de segurança, então reduz o risco de lesão grave"?',
    options: [
      'O condutor não usa cinto de segurança ou reduz o risco de lesão grave.',
      'O condutor usa cinto de segurança e não reduz o risco de lesão grave.',
      'Se o condutor não usa cinto de segurança, então não reduz o risco de lesão grave.',
      'Se o condutor reduz o risco de lesão grave, então usa cinto de segurança.',
      'O condutor usa cinto de segurança ou não reduz o risco de lesão grave.'
    ],
    answer: 0,
    explanation: 'Pela equivalência da condicional com disjunção (regra do "NEYMAR"): P → Q equivale a **~P ∨ Q** (nega a primeira, troca "se... então" por "ou", e mantém a segunda). Assim: "O condutor NÃO usa cinto de segurança OU reduz o risco de lesão grave".',
    stepByStep: [
      'Chame P = "usa cinto" e Q = "reduz o risco".',
      'Não há nenhuma opção com ~Q → ~P correta; então use a 2ª equivalência: ~P ∨ Q.',
      'Negue P ("não usa cinto") + OU + mantenha Q ("reduz o risco") → letra A.'
    ],
    whyWrong: [
      'Correta: aplica ~P ∨ Q, que tem exatamente a mesma tabela-verdade de P → Q.',
      'Errada: P ∧ ~Q é a NEGAÇÃO da condicional, não sua equivalência.',
      'Errada: ~P → ~Q sem inverter a ordem é falsa equivalência.',
      'Errada: Q → P (recíproca) não equivale a P → Q.',
      'Errada: P ∨ ~Q inverte os sinais da disjunção equivalente.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Não achou a contrapositiva (~Q → ~P)? Aplique o NEYMAR em P → Q: NEga P + "ou" + MArtém Q (~P ∨ Q).',
      flow: ['Negue a 1ª parte (não usa cinto)', 'Troque por OU', 'Mantenha a 2ª parte intacta'],
      why: 'As duas equivalências de P → Q (~Q → ~P e ~P ∨ Q) cobrem 100% das questões desse tema.'
    },
    sources: [{ title: 'Khan Academy — Equivalência Condicional', locator: 'Conditional equivalence', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'phb-rlm-004',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Após um reajuste de 20%, a taxa administrativa de determinado serviço municipal passou a custar R$ 180,00. Qual era o valor dessa taxa ANTES do reajuste?',
    options: [
      'R$ 144,00',
      'R$ 150,00',
      'R$ 156,00',
      'R$ 160,00',
      'R$ 162,00'
    ],
    answer: 1,
    explanation: 'Um aumento de 20% transforma o valor original V em 1,20 × V (120% de V). Se 120% equivale a R$ 180,00, então V = 180 ÷ 1,20 = R$ 150,00. Conferindo: 20% de 150 = 30; 150 + 30 = 180.',
    stepByStep: [
      'Chame o valor antigo de 100%; após +20%, o novo valor representa 120%.',
      'Monte: 120% = 180 → 10% = 180 ÷ 12 = 15.',
      'Logo, 100% = 10 × 15 = R$ 150,00.'
    ],
    whyWrong: [
      'Errada: R$ 144,00 é resultado do erro clássico de tirar 20% de 180 (180 − 36 = 144).',
      'Correta: 150 + 20% de 150 (30) = R$ 180,00.',
      'Errada: não corresponde a 180 ÷ 1,20.',
      'Errada: 160 + 20% daria 192, não 180.',
      'Errada: erro de cálculo.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Para voltar antes de +20%, NUNCA tire 20% de 180! Divida por 1,2 (ou divida por 12 para achar 10% e multiplique por 10).',
      flow: ['180 = 120%', '180 ÷ 12 = 15 (vale 10%)', '15 × 10 = R$ 150,00'],
      why: 'O erro de subtrair 20% do valor já reajustado está sempre na alternativa A para pegar quem tem pressa.'
    },
    sources: [{ title: 'Khan Academy — Porcentagens Reversas', locator: 'Benchmark percentages and reverse percentage', url: 'https://www.khanacademy.org/math/6th-grade-illustrative-math/unit-3-unit-rates-and-percentages/lesson-13-benchmark-percentages/v/common-percentages' }]
  },
  {
    id: 'phb-rlm-005',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Uma viatura em patrulhamento percorre um trecho contínuo da orla em 24 minutos mantendo velocidade média constante de 60 km/h. Se realizar o mesmo percurso a 48 km/h devido ao fluxo intenso, o tempo gasto será de:',
    options: [
      '19 minutos',
      '28 minutos',
      '30 minutos',
      '32 minutos',
      '36 minutos'
    ],
    answer: 2,
    explanation: 'Velocidade e tempo são grandezas INVERSAMENTE proporcionais para uma mesma distância (distância = velocidade × tempo). Logo: 60 × 24 = 48 × t → 1440 = 48t → t = 1440 ÷ 48 = 30 minutos.',
    stepByStep: [
      'Perceba que menos velocidade exige MAIS tempo (inversamente proporcional).',
      'Multiplique em linha: 60 × 24 = 48 × t.',
      'Simplifique: (60 ÷ 12 = 5; 48 ÷ 12 = 4) → 5 × 24 = 4 × t → 120 = 4t → t = 30 min.'
    ],
    whyWrong: [
      'Errada: usou regra de três direta (menor velocidade dando menor tempo é fisicamente impossível!).',
      'Errada: aproximação incorreta.',
      'Correta: (60 × 24) ÷ 48 = 30 minutos.',
      'Errada: erro de divisão.',
      'Errada: corresponderia à velocidade de 40 km/h.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Menor velocidade = MAIOR tempo (elimine de cara 19 min!). Simplifique 60/48 dividindo por 12 (= 5/4): 24 × 5 ÷ 4 = 30 min.',
      flow: ['Velocidade caiu de 60 para 48 (4/5)', 'Tempo sobe na razão inversa (5/4)', '24 × 5 ÷ 4 = 30 minutos'],
      why: 'Reduzir a razão 60:48 para 5:4 transforma a conta em cálculo mental imediato.'
    },
    sources: [{ title: 'Khan Academy — Taxas e Proporção Inversa', locator: 'Rates and inverse proportion', url: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates/a/rate-review' }]
  },
  {
    id: 'phb-rlm-006',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'easy',
    statement: 'Sejam os conjuntos A = {1, 2, 3, 4, 5} e B = {3, 4, 5, 6, 7}. Quantos elementos pertencem ao conjunto diferença (A − B) unido com (B − A)?',
    options: [
      '2',
      '3',
      '4',
      '5',
      '7'
    ],
    answer: 2,
    explanation: 'A − B são os elementos que estão apenas em A: {1, 2} (2 elementos). B − A são os elementos que estão apenas em B: {6, 7} (2 elementos). A união {1, 2} ∪ {6, 7} = {1, 2, 6, 7}, totalizando **4** elementos.',
    stepByStep: [
      'Ache a interseção A ∩ B = {3, 4, 5}.',
      'A − B tira a interseção de A = {1, 2} (2 elementos).',
      'B − A tira a interseção de B = {6, 7} (2 elementos). Total = 2 + 2 = 4.'
    ],
    whyWrong: [
      'Errada: 2 é apenas a quantidade de A − B (ou de B − A) isoladamente.',
      'Errada: 3 é o tamanho da interseção {3, 4, 5}.',
      'Correta: {1, 2, 6, 7} possui 4 elementos (diferença simétrica).',
      'Errada: 5 é o tamanho de A ou de B.',
      'Errada: 7 é o tamanho da união A ∪ B.'
    ],
    shortcut: {
      type: 'EXATO',
      text: '(A − B) ∪ (B − A) significa "somente A ou somente B" = Total da união (7) − Interseção (3) = 4.',
      flow: ['Total distintos = 7', 'Repetem-se 3 elementos ({3,4,5})', '7 − 3 = 4 elementos exclusivos'],
      why: 'A diferença simétrica equivale a retirar a interseção da união.'
    },
    sources: [{ title: 'OpenStax — Teoria dos Conjuntos', locator: 'Set operations and symmetric difference', url: 'https://openstax.org/books/prealgebra/pages/5-5-averages-and-probability' }]
  },
  {
    id: 'phb-rlm-007',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'hard',
    statement: 'Considere verdadeiras as premissas: "Todos os guardas do turno A conhecem o CTB" e "Alguns moradores do bairro conhecem o CTB". Logo, conclui-se LOGICAMENTE que:',
    options: [
      'Alguns moradores do bairro são guardas do turno A.',
      'Todos os guardas do turno A são moradores do bairro.',
      'Nenhum morador do bairro é guarda do turno A.',
      'Quem conhece o CTB pertence necessariamente ao turno A.',
      'Não é possível garantir que algum morador do bairro seja guarda do turno A.'
    ],
    answer: 4,
    explanation: 'Pelo diagrama lógico: o círculo "Turno A" está inteiramente dentro do círculo "Conhecem o CTB". Já o círculo "Moradores do bairro" tem interseção com "Conhecem o CTB", mas essa interseção pode estar fora do círculo "Turno A". Assim, não se pode garantir vínculo entre moradores e turno A.',
    stepByStep: [
      'Desenhe um círculo maior "Conhecem o CTB".',
      'Coloque o círculo "Turno A" inteiramente dentro dele.',
      'Faça "Moradores" cruzar "Conhecem o CTB" — ele pode encostar ou NÃO encostar em "Turno A". Logo, nada se garante entre os dois.'
    ],
    whyWrong: [
      'Errada: o círculo dos moradores pode tocar apenas a área fora de Turno A.',
      'Errada: nada obriga os guardas a morarem naquele bairro.',
      'Errada: eles PODEM ser guardas (não é impossível, só não é garantido).',
      'Errada: inverte a inclusão ("Todo A é B" não significa "Todo B é A").',
      'Correta: não há relação necessária entre moradores e turno A.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Se "Todo A é B" e "Algum C é B", o círculo C pode tocar B SEM encostar em A! Nunca force interseção que as premissas não obrigam.',
      flow: ['A dentro de B', 'C cruza B (pode ficar longe de A)', 'Logo, nada se garante entre A e C'],
      why: 'O silogismo inválido mais famoso em diagramas lógicos.'
    },
    sources: [{ title: 'Khan Academy — Diagramas Lógicos e Dedução', locator: 'Categorical reasoning', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'phb-tic-001',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'easy',
    statement: 'No Microsoft Windows 10 ou 11, ao selecionar um arquivo em uma pasta local do computador e pressionar a combinação de teclas `Shift + Delete`, o sistema operacional irá:',
    options: [
      'Mover o arquivo para a Lixeira, permitindo restauração simples posterior.',
      'Copiar o arquivo para a Área de Transferência mantendo o original na pasta.',
      'Excluir o arquivo de forma permanente, sem enviá-lo para a Lixeira.',
      'Renomear automaticamente o arquivo acrescentando o sufixo de backup.',
      'Compactar o arquivo em formato `.zip` na mesma pasta de origem.'
    ],
    answer: 2,
    explanation: 'Pressionar apenas `Delete` envia arquivos de discos locais para a Lixeira. Já `Shift + Delete` ignora a Lixeira e executa a exclusão permanente (após confirmação do usuário).',
    stepByStep: [
      'Lembre da diferença entre `Delete` e `Shift + Delete` no Windows.',
      '`Delete` = manda para a Lixeira; `Shift + Delete` = pula a Lixeira (exclusão definitiva).'
    ],
    whyWrong: [
      'Errada: mover para a Lixeira é a ação da tecla `Delete` simples.',
      'Errada: copiar é `Ctrl + C`.',
      'Correta: `Shift + Delete` apaga sem passar pela Lixeira.',
      'Errada: renomear arquivo selecionado no Explorer é `F2`.',
      'Errada: não compacta arquivos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Atalhos Windows Explorer: Delete = Lixeira | Shift+Delete = Apaga direto | F2 = Renomear | Ctrl+Shift+N = Nova pasta.',
      flow: ['Viu Shift + Delete?', 'Shift pula a Lixeira', 'Marque exclusão permanente'],
      why: 'Esses quatro atalhos do Windows são presença constante em provas da IGEDUC.'
    },
    sources: [{ title: 'Microsoft Support — Atalhos de Teclado do Windows', locator: 'Atalhos do Explorador de Arquivos', url: 'https://support.microsoft.com/pt-br/windows/atalhos-de-teclado-no-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec' }]
  },
  {
    id: 'phb-tic-002',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'Na suíte LibreOffice (bastante utilizada em órgãos públicos), os formatos padrão nativos gerados ao salvar documentos respectivamente no Writer (textos), Calc (planilhas) e Impress (apresentações) são:',
    options: [
      '.docx, .xlsx e .pptx',
      '.odt, .ods e .odp',
      '.rtf, .csv e .pdf',
      '.txt, .xls e .ppt',
      '.odp, .odt e .ods'
    ],
    answer: 1,
    explanation: 'O LibreOffice adota o padrão aberto OpenDocument Format (ODF): `.odt` (OpenDocument Text) para o Writer, `.ods` (OpenDocument Spreadsheet) para o Calc e `.odp` (OpenDocument Presentation) para o Impress.',
    stepByStep: [
      'Lembre das iniciais em inglês após "od" (OpenDocument):',
      'T = Text (.odt → Writer); S = Spreadsheet (.ods → Calc); P = Presentation (.odp → Impress).',
      'Confira a ordem pedida no enunciado: Writer, Calc, Impress → .odt, .ods, .odp.'
    ],
    whyWrong: [
      'Errada: `.docx`, `.xlsx`, `.pptx` são os padrões nativos do Microsoft Office.',
      'Correta: `.odt` (Writer), `.ods` (Calc) e `.odp` (Impress).',
      'Errada: são formatos universais/intercâmbio, não os nativos do LibreOffice.',
      'Errada: mistura texto puro com formatos antigos do MS Office.',
      'Errada: embaralhou a ordem das extensões.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'OD + inicial em inglês: Text = .odT | Spreadsheet = .odS | Presentation = .odP.',
      flow: ['Writer = Text (.odt)', 'Calc = Spreadsheet (.ods)', 'Impress = Presentation (.odp)'],
      why: 'Saber que o final T/S/P vem do inglês evita confundir as três extensões ODF.'
    },
    sources: [{ title: 'LibreOffice — Documentação Oficial', locator: 'Formatos de arquivo OpenDocument', url: 'https://pt-br.libreoffice.org/' }]
  },
  {
    id: 'phb-tic-003',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'Em uma planilha do Excel/Calc em português, se A1=10, A2="texto", A3=20 e A4 estiver vazia, qual será o resultado da função `=MÉDIA(A1:A4)`?',
    options: [
      '7,5',
      '10',
      '15',
      '30',
      '#VALOR!'
    ],
    answer: 2,
    explanation: 'A função `MÉDIA` (AVERAGE) soma apenas os valores numéricos do intervalo (10 + 20 = 30) e divide pela quantidade de células que contêm números (2 células: A1 e A3), ignorando textos e células vazias. Logo: 30 ÷ 2 = **15**.',
    stepByStep: [
      'Identifique quais células em A1:A4 têm números: apenas A1 (10) e A3 (20).',
      'Textos ("texto") e células vazias (A4) são ignorados tanto na soma quanto na contagem do divisor.',
      'Média = (10 + 20) ÷ 2 = 15.'
    ],
    whyWrong: [
      'Errada: 7,5 dividiria 30 por 4 (contando texto e vazia no divisor — erro clássico!).',
      'Errada: 10 dividiria 30 por 3 (contando A2 ou A4).',
      'Correta: soma 10 + 20 = 30 e divide por 2 células numéricas = 15.',
      'Errada: 30 é a SOMA, não a MÉDIA.',
      'Errada: a função MÉDIA em intervalo não gera erro `#VALOR!` por conter texto ou vazia.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Na função `MÉDIA(intervalo)`, células VAZIAS e TEXTOS são ignorados! Só entra na conta o que é NÚMERO (mas `0` entra na conta!).',
      flow: ['Conte quantos NÚMEROS há no intervalo (2)', 'Some-os (10+20 = 30)', '30 ÷ 2 = 15'],
      why: 'Distinguir célula vazia de célula com zero (0) evita cair no distrator 7,5.'
    },
    sources: [{ title: 'Microsoft Support — Excel', locator: 'Função MÉDIA', url: 'https://support.microsoft.com/pt-br/excel' }]
  },
  {
    id: 'phb-tic-004',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Um funcionário da prefeitura recebeu um programa disfarçado de "atualizador oficial de boletos", executou-o e, sem que percebesse, o software abriu acesso remoto oculto para invasores na máquina. Esse tipo de código malicioso caracteriza um:',
    options: [
      'Cavalo de Troia (Trojan)',
      'Firewall',
      'Adware inofensivo',
      'Cookie de sessão',
      'Certificado digital ICP-Brasil'
    ],
    answer: 0,
    explanation: 'O **Cavalo de Troia (Trojan)** é um programa malicioso que chega disfarçado de software legítimo ou útil (como atualizador, jogo ou cartão), e ao ser executado pelo usuário instala ações ocultas como backdoors/acesso remoto ou coleta de dados.',
    stepByStep: [
      'Observe a característica central: disfarçado de programa legítimo ("atualizador oficial") + executa função oculta maligna.',
      'Isso define o Cavalo de Troia (Trojan).'
    ],
    whyWrong: [
      'Correta: Trojan se disfarça de software legítimo para executar ações maliciosas ocultas.',
      'Errada: firewall é mecanismo de proteção de rede.',
      'Errada: adware exibe propagandas, não abre acesso remoto oculto como característica principal.',
      'Errada: cookie é pequeno arquivo de texto usado por sites para guardar preferências/sessão.',
      'Errada: certificado digital autentica identidade eletrônica.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Disfarçado de "presente/programa útil" que abre porta oculta = Cavalo de Troia (Trojan). Se propaga sozinho na rede = Worm.',
      flow: ['Chegou disfarçado de algo legítimo?', 'Usuário executou achando seguro?', 'Marque Trojan'],
      why: 'A analogia histórica do Cavalo de Troia explica perfeitamente o mecanismo do malware.'
    },
    sources: [{ title: 'CERT.br — Cartilha de Segurança para Internet', locator: 'Códigos Maliciosos — Cavalo de Troia', url: 'https://cartilha.cert.br/malware/' }]
  },
  {
    id: 'phb-tic-005',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Qual é a principal diferença técnica entre um **Vírus** e um **Worm (Verme)** segundo a classificação do CERT.br?',
    options: [
      'O vírus infecta exclusivamente celulares Android, enquanto o worm ataca apenas servidores Linux.',
      'O vírus precisa inserir-se em um arquivo/programa hospedeiro e ser executado; o worm propaga-se automaticamente pelas redes explorando vulnerabilidades, sem precisar de hospedeiro.',
      'O worm depende sempre que o usuário clique em um anexo de e-mail para se replicar, ao passo que o vírus se propaga sozinho sem rede.',
      'O vírus é uma ferramenta defensiva de criptografia e o worm é um protocolo de e-mail.',
      'Não existe nenhuma diferença prática entre ambos, sendo sinônimos exatos.'
    ],
    answer: 1,
    explanation: 'Segundo o CERT.br, o **vírus** precisa de um arquivo ou programa hospedeiro para se alojar e depende da execução desse hospedeiro para se propagar. Já o **worm** é um programa completo que se propaga automaticamente pelas redes enviando cópias de si mesmo, explorando falhas de sistemas/serviços.',
    stepByStep: [
      'Compare a dependência de hospedeiro:',
      'Vírus = precisa de hospedeiro + ação do usuário para executar e infectar outros arquivos.',
      'Worm = autônomo, propaga-se automaticamente pela rede consumindo banda/recursos.'
    ],
    whyWrong: [
      'Errada: ambos podem atingir diversos sistemas operacionais.',
      'Correta: distingue exatamente a dependência de hospedeiro (vírus) da autopropagação em rede (worm).',
      'Errada: inverte as definições.',
      'Errada: ambos são códigos maliciosos (malwares).',
      'Errada: possuem mecanismos de propagação distintos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Vírus = precisa de HOSPEDEIRO (como vírus biológico). Worm = anda SOZINHO pela rede automaticamente.',
      flow: ['Precisa de hospedeiro? Vírus', 'Propaga-se sozinho na rede? Worm', 'Marque letra B'],
      why: 'A comparação com a biologia torna impossível confundir vírus com worm.'
    },
    sources: [{ title: 'CERT.br — Cartilha de Segurança', locator: 'Diferença entre Vírus e Worm', url: 'https://cartilha.cert.br/malware/' }]
  },
  {
    id: 'phb-tic-006',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Ao enviar um comunicado oficial por e-mail para 40 guardas municipais sem que um destinatário veja o endereço eletrônico dos demais colegas, o remetente deve inserir os endereços no campo:',
    options: [
      'Para (To)',
      'Cc (Com cópia)',
      'Cco (Com cópia oculta)',
      'Assunto (Subject)',
      'Responder a (Reply-To)'
    ],
    answer: 2,
    explanation: 'O campo **Cco** (Com cópia oculta — em inglês *Bcc*, Blind Carbon Copy) envia a mensagem aos destinatários mantendo seus endereços ocultos uns dos outros. Já os campos "Para" e "Cc" exibem os endereços a todos.',
    stepByStep: [
      'Identifique o requisito: privacidade entre destinatários (ninguém vê os e-mails alheios).',
      'Diferencie Cc (cópia visível) de Cco (cópia oculta).'
    ],
    whyWrong: [
      'Errada: "Para" deixa todos os endereços visíveis.',
      'Errada: "Cc" (cópia) também deixa todos visíveis.',
      'Correta: "Cco" (cópia oculta) preserva a privacidade dos destinatários entre si.',
      'Errada: "Assunto" contém apenas o título da mensagem.',
      'Errada: "Responder a" define o endereço de retorno quando alguém clicar em responder.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Cc = Cópia aberta (todos veem). Cco = Cópia OCULTA (esconde os endereços entre si).',
      flow: ['Quer esconder destinatários?', 'Use a letra O de Oculta → Cco', 'Marque letra C'],
      why: 'Questão clássica e rápida de correio eletrônico.'
    },
    sources: [{ title: 'CERT.br — Uso Seguro de E-mail', locator: 'Campos Para, Cc e Cco', url: 'https://cartilha.cert.br/uso-seguro/' }]
  },
  {
    id: 'phb-tic-007',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'hard',
    statement: 'Sobre os conceitos de **Intranet** e **Extranet** em uma instituição pública municipal, assinale a afirmação correta:',
    options: [
      'A intranet utiliza protocolos totalmente incompatíveis com os da internet pública, dispensando navegadores.',
      'A intranet é uma rede privada de acesso restrito a usuários autorizados da organização, utilizando os mesmos protocolos base da internet (como TCP/IP e HTTP/HTTPS).',
      'Qualquer cidadão na internet aberta acessa livremente a intranet de um órgão sem autenticação ou VPN.',
      'A extranet corresponde exclusivamente à conexão física via cabo USB entre uma impressora e um computador.',
      'O termo intranet designa o conjunto de cabos submarinos intercontinentais da rede mundial.'
    ],
    answer: 1,
    explanation: 'A **intranet** é uma rede corporativa privada que adota as mesmas tecnologias e protocolos da internet (TCP/IP, HTTP/HTTPS, navegadores web), porém com acesso restrito a integrantes autorizados da organização. Quando parte controlada dela é estendida a parceiros externos autenticados, chama-se **extranet**.',
    stepByStep: [
      'Lembre: Internet = pública; Intranet = privada/interna; Extranet = privada estendida a parceiros externos.',
      'Todas usam a mesma pilha de protocolos TCP/IP e navegadores web.'
    ],
    whyWrong: [
      'Errada: a intranet usa exatamente os mesmos protocolos TCP/IP e HTTP/HTTPS da internet.',
      'Correta: rede privada restrita baseada nos mesmos protocolos web da internet.',
      'Errada: sem autenticação/autorização não há acesso à intranet.',
      'Errada: extranet é extensão controlada da rede corporativa a usuários externos autorizados.',
      'Errada: cabos submarinos integram a infraestrutura física da internet global.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Intranet = mesma tecnologia da Internet (TCP/IP + navegador), porém PRIVADA (restrita ao órgão).',
      flow: ['Mesmos protocolos da web? Sim', 'Acesso restrito ao órgão? Sim', 'Marque letra B'],
      why: 'A pegadinha recorrente é afirmar que intranet não usa TCP/IP nem navegador.'
    },
    sources: [{ title: 'CERT.br — Redes e Comunicação', locator: 'Internet, Intranet e Extranet', url: 'https://cartilha.cert.br/redes/' }]
  },
  {
    id: 'phb-reg-001',
    topicId: 'phb-reg-historia',
    canonicalTopicId: 'parnaiba-regionais-historia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'História e formação político-administrativa de Parnaíba',
    difficulty: 'easy',
    statement: 'O município de Parnaíba comemora anualmente seu aniversário de elevação à categoria de cidade em qual data histórica, formalizada pela Lei Provincial nº 166?',
    options: [
      '19 de outubro de 1822',
      '14 de agosto de 1844',
      '15 de novembro de 1889',
      '24 de janeiro de 1823',
      '7 de setembro de 1822'
    ],
    answer: 1,
    explanation: 'Parnaíba foi elevada à categoria de cidade em **14 de agosto de 1844**, pela Lei Provincial nº 166 (celebrando-se todo 14 de agosto o aniversário da cidade). Já 19 de outubro de 1822 marca a adesão de Parnaíba à Independência do Brasil (data hoje celebrada como o Dia do Piauí).',
    stepByStep: [
      'Distinga as duas datas históricas mais importantes de Parnaíba:',
      '19/10/1822 = Adesão à Independência do Brasil (Simplício Dias da Silva).',
      '14/08/1844 = Elevação à categoria de Cidade (Lei Provincial nº 166).'
    ],
    whyWrong: [
      'Errada: 19/10/1822 foi a adesão à Independência do Brasil em Parnaíba (Dia do Piauí).',
      'Correta: 14 de agosto de 1844 marca a elevação de Parnaíba à categoria de cidade.',
      'Errada: 15/11/1889 é a Proclamação da República do Brasil.',
      'Errada: 24/01/1823 foi a adesão da capital Oeiras à Independência no Piauí.',
      'Errada: 7/09/1822 é o Grito do Ipiranga (Independência nacional).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Parnaíba: 19/10/1822 = Independência (Dia do Piauí) | 14/08/1844 = Elevação à CIDADE (Aniversário de Parnaíba).',
      flow: ['Pergunta pede elevação à CIDADE?', 'Lembre: 14 de agosto de 1844', 'Não confunda com 19 de outubro de 1822'],
      why: 'As duas datas (19/10/1822 e 14/08/1844) quase sempre aparecem lado a lado nas alternativas.'
    },
    sources: [{ title: 'IBGE Cidades — História de Parnaíba (PI)', locator: 'Histórico — Formação Administrativa', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-002',
    topicId: 'phb-reg-historia',
    canonicalTopicId: 'parnaiba-regionais-historia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'História e formação político-administrativa de Parnaíba',
    difficulty: 'medium',
    statement: 'Na história econômica e urbana de Parnaíba durante o século XVIII, o surgimento e a consolidação do **Porto das Barcas** estiveram diretamente associados:',
    options: [
      'À extração exclusiva de minério de ferro na serra litorânea.',
      'Ao escoamento da pecuária do interior e ao ciclo das oficinas de charque (charqueadas).',
      'À instalação de refinarias petrolíferas estatais no período colonial.',
      'À cultura cafeeira em grandes fazendas de altitude.',
      'À construção de ferrovia ligando diretamente o litoral ao estado de São Paulo no século XVIII.'
    ],
    answer: 1,
    explanation: 'Com a Carta Régia de 1701 (que afastou a criação de gado do litoral), o Rio Parnaíba tornou-se via estratégica de escoamento da pecuária sertaneja. No século XVIII desenvolveu-se no Porto das Barcas uma forte indústria de **charque (carne seca/salgada)**, impulsionando a cidade como polo comercial e exportador.',
    stepByStep: [
      'Ligue Porto das Barcas (Parnaíba, séc. XVIII) ao ciclo econômico que lhe deu fama: pecuária + charqueadas.',
      'A carne salgada (charque) seguia pelo Rio Parnaíba e pelo mar a partir do Porto das Barcas.'
    ],
    whyWrong: [
      'Errada: não houve extração de minério de ferro como base do Porto das Barcas.',
      'Correta: o Porto das Barcas consolidou-se pelo escoamento pecuário e pelo ciclo do charque.',
      'Errada: não havia refinarias petrolíferas no Brasil colonial.',
      'Errada: Parnaíba é planície litorânea, não polo cafeeiro de altitude.',
      'Errada: ferrovias só surgiram no Brasil na segunda metade do século XIX.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Parnaíba colonial (Porto das Barcas) = Rio Parnaíba + Pecuária + Charqueadas (Simplício Dias da Silva).',
      flow: ['Viu Porto das Barcas / séc. XVIII?', 'Ligue a pecuária e charque', 'Marque letra B'],
      why: 'O ciclo do charque explica a arquitetura e a riqueza do conjunto histórico do Porto das Barcas.'
    },
    sources: [{ title: 'IBGE Cidades — História de Parnaíba (PI)', locator: 'Ciclo do charque e Porto das Barcas', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-003',
    topicId: 'phb-reg-historia',
    canonicalTopicId: 'parnaiba-regionais-historia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'História e formação político-administrativa de Parnaíba',
    difficulty: 'medium',
    statement: 'Qual grupo indígena habitava historicamente a região costeira onde hoje se encontra Parnaíba e o Delta, e qual é a tradução mais aceita do topônimo tupi-guarani "Parnaíba"?',
    options: [
      'Tabajaras / "terra das palmeiras altas"',
      'Tremembés / "rio de águas barrentas" (ou rio caudaloso/perigoso)',
      'Guaranis / "vale dos ventos frios"',
      'Xavantes / "enseada de pedras brancas"',
      'Caetés / "ilha dos manguezais"'
    ],
    answer: 1,
    explanation: 'Antes da colonização, a faixa litorânea entre o Piauí e o Ceará era habitada pelos indígenas **Tremembés** (famosos pela resistência e destreza na água). O nome tupi-guarani *Parnaíba* (Paraná-íba) é tradicionalmente interpretado como **"rio de águas barrentas"** (ou rio caudaloso/veloz).',
    stepByStep: [
      'Identifique o povo originário do litoral norte piauiense: índios **Tremembés**.',
      'Associe a etimologia tupi de Parnaíba: "rio de águas barrentas".'
    ],
    whyWrong: [
      'Errada: Tabajaras habitaram áreas serranas/interioranas; a tradução não corresponde.',
      'Correta: Tremembés (povo originário) e "rio de águas barrentas" (significado de Parnaíba).',
      'Errada: Guaranis não eram o grupo costeiro típico da foz do Parnaíba.',
      'Errada: Xavantes são do Centro-Oeste.',
      'Errada: Caetés habitavam o litoral de Pernambuco/Alagoas.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Litoral de Parnaíba = índios TREMEMBÉS ("peixes racionais"). Parnaíba = "rio de águas barrentas".',
      flow: ['Povo originário litorâneo → Tremembés', 'Significado → rio de águas barrentas', 'Marque letra B'],
      why: 'Os Tremembés são referência histórica central na ocupação do Delta e litoral.'
    },
    sources: [{ title: 'IBGE Cidades — Parnaíba (PI)', locator: 'Origens e topônimo', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-004',
    topicId: 'phb-reg-historia',
    canonicalTopicId: 'parnaiba-regionais-historia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'História e formação político-administrativa de Parnaíba',
    difficulty: 'hard',
    statement: 'Quem liderou o movimento que proclamou a adesão de Parnaíba à Independência do Brasil em 19 de outubro de 1822, fato que conferiu ao município protagonismo político no norte piauiense?',
    options: [
      'Simplício Dias da Silva',
      'Duque de Caxias',
      'Frei Caneca',
      'Domingos Jorge Velho',
      'Mafrense (Domingos Afonso)'
    ],
    answer: 0,
    explanation: '**Simplício Dias da Silva** foi a principal liderança política e econômica de Parnaíba à época, articulando o pronunciamento de 19 de outubro de 1822 pela adesão à Independência do Brasil (meses antes de Oeiras e da Batalha do Jenipapo).',
    stepByStep: [
      'Associe o líder de Parnaíba em 1822: Simplício Dias da Silva.',
      'Domingos Afonso Mafrense atuou nas sesmarias do séc. XVII/XVIII; Duque de Caxias foi pacificador imperial posterior; Frei Caneca liderou a Confederação do Equador em Pernambuco.'
    ],
    whyWrong: [
      'Correta: Simplício Dias da Silva liderou o movimento independentista em Parnaíba em 19/10/1822.',
      'Errada: Duque de Caxias atuou no Maranhão/Sul décadas depois (Balaiada e outras campanhas).',
      'Errada: Frei Caneca foi líder pernambucano da Confederação do Equador (1824).',
      'Errada: Domingos Jorge Velho foi bandeirante do século XVII.',
      'Errada: Domingos Afonso Mafrense foi desbravador do século XVII/XVIII no interior piauiense.'
    ],
    shortcut: {
      type: 'EXATO',
      text: '19/10/1822 em Parnaíba = Simplício Dias da Silva (também dá nome a uma das principais vias/referências locais).',
      flow: ['Independência em Parnaíba (1822)', 'Líder histórico: Simplício Dias da Silva', 'Marque letra A'],
      why: 'Figura histórica mais associada à emancipação e ao casarão histórico de Parnaíba.'
    },
    sources: [{ title: 'IBGE Cidades — História de Parnaíba (PI)', locator: 'Independência e Simplício Dias da Silva', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-005',
    topicId: 'phb-reg-geografia-economia',
    canonicalTopicId: 'parnaiba-regionais-geografia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'Geografia, Delta do Parnaíba, cultura e economia',
    difficulty: 'easy',
    statement: 'Quanto aos limites geográficos oficiais do município de Parnaíba (PI), o município limita-se a LESTE, a OESTE e ao NORTE, respectivamente, com:',
    options: [
      'Luís Correia e Ilha Grande (Leste); Araioses-MA pelo Rio Parnaíba (Oeste); Oceano Atlântico (Norte).',
      'Teresina (Leste); Fortaleza-CE (Oeste); Buriti dos Lopes (Norte).',
      'Camocim-CE (Leste); Piripiri (Oeste); Luís Correia (Norte).',
      'Ilha Grande (Leste); Cocal (Oeste); Rio Parnaíba ao Sul.',
      'Bom Princípio do Piauí (Leste); Luís Correia (Oeste); Araioses-MA (Norte).'
    ],
    answer: 0,
    explanation: 'Os limites geográficos de Parnaíba são: ao **Norte**, Oceano Atlântico; ao **Sul**, Buriti dos Lopes e Bom Princípio do Piauí; a **Leste**, Luís Correia e Ilha Grande; e a **Oeste**, Araioses (no estado do Maranhão), separado pelo Rio Parnaíba.',
    stepByStep: [
      'Visualize o mapa do litoral do Piauí (de oeste para leste: MA → Parnaíba → Luís Correia/Ilha Grande → CE).',
      'Norte = mar (Oceano Atlântico). Oeste = Maranhão (Araioses-MA, cruzando o Rio Parnaíba).',
      'Leste = Luís Correia e Ilha Grande. Sul = Buriti dos Lopes e Bom Princípio do Piauí.'
    ],
    whyWrong: [
      'Correta: apresenta exatamente os limites leste, oeste e norte de Parnaíba.',
      'Errada: Teresina fica a mais de 300 km ao sul e Fortaleza fica no Ceará.',
      'Errada: Camocim e Piripiri não fazem limite com Parnaíba.',
      'Errada: Cocal não faz limite oeste e o Atlântico está ao Norte.',
      'Errada: inverte posições cardeais.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Rosa dos ventos de Parnaíba: Norte = Atlântico | Oeste = Araioses (MA) | Leste = Luís Correia e Ilha Grande | Sul = Buriti dos Lopes e Bom Princípio.',
      flow: ['Norte = Oceano Atlântico', 'Oeste = Maranhão (Araioses)', 'Leste = Luís Correia / Ilha Grande'],
      why: 'Saber que o Rio Parnaíba faz a divisa oeste com o Maranhão elimina rapidamente opções erradas.'
    },
    sources: [{ title: 'IBGE Cidades — Parnaíba (PI)', locator: 'Território e limites municipais', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-006',
    topicId: 'phb-reg-geografia-economia',
    canonicalTopicId: 'parnaiba-regionais-geografia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'Geografia, Delta do Parnaíba, cultura e economia',
    difficulty: 'easy',
    statement: 'Parnaíba é internacionalmente conhecida como a porta de entrada do **Delta do Parnaíba**, formação hidrográfica singular porque constitui:',
    options: [
      'O único delta em mar aberto localizado nas Américas, formando um arquipélago com dezenas de ilhas entre o Piauí e o Maranhão.',
      'O maior estuário artificial construído para geração hidrelétrica no Nordeste brasileiro.',
      'Uma bacia lacustre fechada sem comunicação direta com o Oceano Atlântico.',
      'Um canyon rochoso situado exclusivamente no território do estado do Ceará.',
      'A foz subterrânea do Rio São Francisco no litoral piauiense.'
    ],
    answer: 0,
    explanation: 'O Delta do Parnaíba é o **único delta em mar aberto das Américas** (e um dos três maiores deltas oceânicos do mundo, ao lado do Nilo e do Mekong), dividindo-se em braços que formam mais de 70 ilhas e ilhotas entre os estados do Piauí e do Maranhão.',
    stepByStep: [
      'Lembre da singularidade geográfica do Delta do Parnaíba: único delta em mar aberto das Américas.',
      'Forma dezenas de ilhas, manguezais, dunas e igarapés na divisa PI/MA.'
    ],
    whyWrong: [
      'Correta: único delta em mar aberto das Américas, com dezenas de ilhas entre PI e MA.',
      'Errada: é formação natural, não estuário artificial hidrelétrico.',
      'Errada: deságua diretamente no Oceano Atlântico.',
      'Errada: situa-se entre o Piauí e o Maranhão, não é canyon no Ceará.',
      'Errada: pertence à bacia do Rio Parnaíba, não ao Rio São Francisco.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Delta do Parnaíba = ÚNICO delta em mar aberto das Américas (PI/MA).',
      flow: ['Busque "único delta em mar aberto das Américas"', 'Descarte Ceará ou São Francisco', 'Marque letra A'],
      why: 'É a característica geográfica mais célebre do município e do litoral piauiense.'
    },
    sources: [{ title: 'Ministério do Turismo / Governo Federal', locator: 'Delta do Parnaíba e Rota das Emoções', url: 'https://www.gov.br/turismo/pt-br' }]
  },
  {
    id: 'phb-reg-007',
    topicId: 'phb-reg-geografia-economia',
    canonicalTopicId: 'parnaiba-regionais-geografia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'Geografia, Delta do Parnaíba, cultura e economia',
    difficulty: 'medium',
    statement: 'Sobre os aspectos econômicos, turísticos e energéticos atuais do município de Parnaíba, assinale a alternativa CORRETA:',
    options: [
      'A Praia da Pedra do Sal, situada em Parnaíba, abriga parque de geração de energia eólica e destaca-se no turismo litorâneo.',
      'A economia parnaibana depende exclusivamente da agricultura de soja irrigada, inexistindo setor de serviços.',
      'O município possui o menor PIB do litoral piauiense e não exerce influência comercial regional.',
      'A carcinicultura e a pesca artesanal são atividades proibidas em todo o estuário local.',
      'A cidade é a capital administrativa do estado do Piauí desde a reforma de 1852.'
    ],
    answer: 0,
    explanation: 'A **Praia da Pedra do Sal** fica em Parnaíba (na Ilha Grande de Santa Isabel) e combina atividade turística com um complexo de energia eólica. Além disso, Parnaíba é a segunda maior cidade do Piauí, polo regional de comércio, educação, saúde, ecoturismo (Rota das Emoções), pesca e carcinicultura.',
    stepByStep: [
      'Confirme os pontos econômicos reais de Parnaíba: polo comercial/serviços do norte do PI, turismo (Porto das Barcas, Pedra do Sal, Delta), energia eólica (Pedra do Sal), pesca e carcinicultura.',
      'Descarte a capital (que é Teresina desde 1852) e a ausência de serviços.'
    ],
    whyWrong: [
      'Correta: a Praia da Pedra do Sal pertence a Parnaíba e reúne turismo costeiro e geração eólica.',
      'Errada: o setor de comércio e serviços é o maior motor do PIB parnaibano.',
      'Errada: Parnaíba é o segundo maior município e polo econômico do estado.',
      'Errada: pesca e carcinicultura integram a economia primária regional.',
      'Errada: a capital do Piauí transferiu-se de Oeiras para Teresina em 1852.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Parnaíba = 2ª maior cidade do PI + Praia da Pedra do Sal (eólica) + Porto das Barcas + Turismo/Serviços/Pesca.',
      flow: ['Praia da Pedra do Sal = Parnaíba (com parque eólico)', 'Capital do PI = Teresina (não Parnaíba)', 'Marque letra A'],
      why: 'Turismo, serviços e energia eólica na Pedra do Sal são marcas econômicas atuais do município.'
    },
    sources: [{ title: 'IBGE Cidades — Parnaíba (PI)', locator: 'Economia, população e posição estadual', url: 'https://cidades.ibge.gov.br/brasil/pi/parnaiba' }]
  },
  {
    id: 'phb-reg-008',
    topicId: 'phb-reg-geografia-economia',
    canonicalTopicId: 'parnaiba-regionais-geografia',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos Regionais de Parnaíba',
    topic: 'Geografia, Delta do Parnaíba, cultura e economia',
    difficulty: 'hard',
    statement: 'Parnaíba integra um importante roteiro turístico interestadual que conecta três unidades da federação pelo litoral nordestino (Ceará, Piauí e Maranhão), unindo Jericoacoara, o Delta do Parnaíba e os Lençóis Maranhenses. Esse roteiro denomina-se oficialmente:',
    options: [
      'Rota das Emoções',
      'Circuito do Ouro Imperial',
      'Corredor Transamazônico',
      'Rota dos Imigrantes',
      'Caminho das Missões'
    ],
    answer: 0,
    explanation: 'A **Rota das Emoções** é o consagrado roteiro turístico integrado que liga Jericoacoara (CE), o Delta do Parnaíba (PI) e os Lençóis Maranhenses (MA), consolidando Parnaíba como ponto estratégico de ecoturismo e serviços.',
    stepByStep: [
      'Ligue os três destinos litorâneos do Nordeste citados: Jericoacoara (CE) + Delta do Parnaíba (PI) + Lençóis Maranhenses (MA).',
      'O nome oficial do roteiro turístico integrado é Rota das Emoções.'
    ],
    whyWrong: [
      'Correta: Rota das Emoções conecta CE, PI (Delta do Parnaíba) e MA.',
      'Errada: circuito histórico de Minas Gerais.',
      'Errada: rodovia/corredor da região Norte.',
      'Errada: roteiro turístico da região Sul/Sudeste.',
      'Errada: roteiro histórico do Rio Grande do Sul.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Jeri (CE) + Delta do Parnaíba (PI) + Lençóis (MA) = ROTA DAS EMOÇÕES.',
      flow: ['Identifique os 3 estados (CE–PI–MA)', 'Associe ao Delta do Parnaíba', 'Marque Rota das Emoções'],
      why: 'É um dos itens mais cobrados quando se trata de turismo e integração regional de Parnaíba.'
    },
    sources: [{ title: 'Ministério do Turismo — Rota das Emoções', locator: 'Roteiros integrados CE–PI–MA', url: 'https://www.gov.br/turismo/pt-br' }]
  },
  {
    id: 'phb-legmun-001',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'easy',
    statement: 'De acordo com as alterações promovidas pela Lei Complementar Municipal nº 096/2025 e previstas no Edital nº 001/2026 para ingresso na Guarda Civil Municipal de Parnaíba, quanto ao requisito etário exige-se:',
    options: [
      'Idade mínima de 18 anos e máxima de 30 anos na data da inscrição.',
      'Idade mínima de 21 anos e máxima de 35 anos até a homologação.',
      'Idade mínima de 18 anos completos até a data da matrícula no curso de formação, sem limite máximo de idade.',
      'Idade mínima de 25 anos e máxima de 40 anos para ambos os sexos.',
      'Idade máxima de 28 anos, dispensada a maioridade civil na posse.'
    ],
    answer: 2,
    explanation: 'A Lei Complementar Municipal nº 096/2025 alterou a legislação local da GCM de Parnaíba para **retirar o limite máximo de idade** de ingresso, mantendo-se a exigência constitucional e do Estatuto Geral (Lei nº 13.022/2014) de idade mínima de **18 anos** (aferida até a matrícula no curso de formação, conforme o edital).',
    stepByStep: [
      'Lembre da grande novidade da LC nº 096/2025 em Parnaíba: fim do limite máximo de idade.',
      'Manteve-se a idade mínima de 18 anos completos até a matrícula no curso de formação.'
    ],
    whyWrong: [
      'Errada: não há mais limite máximo de 30 anos após a LC 096/2025.',
      'Errada: idade mínima é 18 anos (Lei 13.022/2014), não 21, e sem limite máximo.',
      'Correta: 18 anos mínimos até a matrícula no curso de formação, sem teto máximo de idade.',
      'Errada: idades incompatíveis com a legislação vigente.',
      'Errada: maioridade (18 anos) é obrigatória pela Lei 13.022/2014 e não há teto de 28 anos.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'LC 096/2025 de Parnaíba = RETIROU o limite máximo de idade! Só exige mínimo de 18 anos.',
      flow: ['Lembre da LC 096/2025', 'Elimine qualquer opção com teto (30/35/40 anos)', 'Marque 18 anos sem limite máximo'],
      why: 'Atualização recente e explícita no Edital nº 001/2026 de Parnaíba.'
    },
    sources: [
      { title: 'Lei Complementar Municipal nº 096/2025 — Município de Parnaíba (PI)', locator: 'Alteração do limite etário de ingresso na GCM', url: 'https://igeduc.selecao.net.br/informacoes/190/' },
      { title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 10, inciso V (idade mínima de 18 anos)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }
    ]
  },
  {
    id: 'phb-legmun-002',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'medium',
    statement: 'No ordenamento jurídico do Município de Parnaíba (PI), a **Lei Complementar Municipal nº 010/2017** ficou marcada institucionalmente por dispor sobre:',
    options: [
      'A extinção completa da Guarda Civil Municipal e transferência de seu efetivo à Polícia Militar.',
      'A unificação dos quadros de Agentes de Trânsito e Guardas Civis Municipais de Parnaíba.',
      'A privatização do patrulhamento das praças e escolas municipais.',
      'A transformação da Guarda Civil Municipal em órgão de polícia judiciária estadual.',
      'A vedação de atuação dos guardas municipais na fiscalização viária urbana.'
    ],
    answer: 1,
    explanation: 'A Lei Complementar Municipal nº 010/2017 promoveu a unificação dos quadros de **Agentes de Trânsito e Guardas Civis Municipais** em Parnaíba, razão pela qual Legislação de Trânsito tem peso máximo (25 pontos) na prova objetiva da GCM Parnaíba.',
    stepByStep: [
      'Conecte a LC nº 010/2017 com a estrutura da prova de Parnaíba (que cobra 10 questões de Trânsito com peso 2,5).',
      'A LC 010/2017 unificou os quadros de Agentes de Trânsito e Guardas Civis Municipais.'
    ],
    whyWrong: [
      'Errada: a GCM não foi extinta nem incorporada à PM.',
      'Correta: a LC nº 010/2017 unificou Agentes de Trânsito e Guardas Civis Municipais.',
      'Errada: atividade de segurança pública municipal é estatal/civil, não privatizada.',
      'Errada: GCM não é polícia judiciária estadual.',
      'Errada: a norma exatamente integrou a atuação de trânsito à corporação.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'LC 010/2017 (Parnaíba) = Unificou Agentes de Trânsito + GCM (explica por que Trânsito vale 25 pontos na prova!).',
      flow: ['Viu LC 010/2017?', 'Ligue: Trânsito + GCM unificados', 'Marque letra B'],
      why: 'Entender a razão histórica da unificação ajuda a memorizar tanto a lei quanto o peso do CTB na prova.'
    },
    sources: [
      { title: 'Lei Complementar Municipal nº 010/2017 — Município de Parnaíba (PI)', locator: 'Unificação dos quadros de Agentes de Trânsito e GCM', url: 'https://igeduc.selecao.net.br/informacoes/190/' },
      { title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 5º, inciso VI (competência de trânsito)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }
    ]
  },
  {
    id: 'phb-legmun-003',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'easy',
    statement: 'Qual norma municipal de Parnaíba constitui o diploma originário que dispõe sobre a criação, a organização, as atribuições, o regime de trabalho, a jornada e as escalas da Guarda Civil Municipal (destacando-se especialmente os arts. 28 a 31 no conteúdo programático)?',
    options: [
      'Lei Municipal nº 1.989/2003',
      'Lei Federal nº 9.503/1997',
      'Decreto-Lei nº 2.848/1940',
      'Lei Complementar nº 101/2000',
      'Lei Federal nº 8.112/1990'
    ],
    answer: 0,
    explanation: 'A **Lei Municipal nº 1.989/2003** é a norma local de criação e organização da Guarda Civil Municipal de Parnaíba (PI), expressamente cobrada na disciplina Legislação Municipal do Edital nº 001/2026, com destaque programático aos arts. 28 a 31 (regime de trabalho, jornada e escalas).',
    stepByStep: [
      'Identifique qual alternativa traz uma lei municipal específica de Parnaíba.',
      'Todas as outras opções são leis federais famosas (CTB, Código Penal, LRF e Estatuto dos Servidores Federais).'
    ],
    whyWrong: [
      'Correta: Lei Municipal nº 1.989/2003 cria e organiza a GCM de Parnaíba.',
      'Errada: Lei nº 9.503/1997 é o Código de Trânsito Brasileiro (federal).',
      'Errada: Decreto-Lei nº 2.848/1940 é o Código Penal (federal).',
      'Errada: LC nº 101/2000 é a Lei de Responsabilidade Fiscal (federal).',
      'Errada: Lei nº 8.112/1990 é o Estatuto dos Servidores Públicos Civis da União.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Lei base da GCM de Parnaíba = Lei Municipal nº 1.989/2003 (criação, atribuições e jornada/escalas nos arts. 28–31).',
      flow: ['Pergunta sobre lei criadora da GCM Parnaíba', 'Descarte leis federais (CTB, CP, LRF, 8.112)', 'Marque Lei 1.989/2003'],
      why: 'É fundamental fixar a numeração da lei de criação local.'
    },
    sources: [{ title: 'Lei Municipal nº 1.989/2003 — Município de Parnaíba (PI)', locator: 'Criação, atribuições e arts. 28 a 31 (jornada e escalas)', url: 'https://igeduc.selecao.net.br/informacoes/190/' }]
  },
  {
    id: 'phb-legmun-004',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'medium',
    statement: 'Além dos requisitos gerais para o cargo público, o Edital nº 001/2026 da GCM de Parnaíba exige escolaridade de nível médio completo e habilitação para condução de veículos (CNH) no mínimo nas categorias:',
    options: [
      'Categoria A apenas.',
      'Categoria B apenas.',
      'Categorias AB (ou superior).',
      'Categoria D exclusivamente.',
      'Dispensada CNH para todos os cargos operacionais.'
    ],
    answer: 2,
    explanation: 'Conforme o Edital nº 001/2026 e a legislação municipal consolidada da GCM de Parnaíba (unificada com agentes de trânsito), exige-se **CNH categorias AB ou superior** (permitindo conduzir tanto motocicletas quanto automóveis em serviço), além de ensino médio completo e mínimo de 18 anos.',
    stepByStep: [
      'Lembre da unificação GCM + Agente de Trânsito e do patrulhamento com viaturas e motos.',
      'O edital exige CNH nas categorias AB (ou superior).'
    ],
    whyWrong: [
      'Errada: apenas categoria A (moto) não habilita para conduzir viaturas de 4 rodas.',
      'Errada: apenas categoria B (carro) não habilita para motocicletas.',
      'Correta: exige-se CNH categorias AB ou superior.',
      'Errada: categoria D não é o mínimo exigido.',
      'Errada: CNH AB é requisito obrigatório do edital.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Requisitos GCM Parnaíba 2026: Ensino Médio completo + 18 anos (sem teto máximo) + CNH AB ou superior.',
      flow: ['Moto (A) + Carro (B) = CNH AB', 'Confirme escolaridade: nível médio', 'Marque letra C'],
      why: 'Como a corporação opera viaturas e motocicletas, exige as duas categorias.'
    },
    sources: [
      { title: 'Lei nº 13.022/2014 e Lei Complementar Municipal nº 010/2017 — Parnaíba', locator: 'Escolaridade média e habilitação funcional', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' },
      { title: 'Normas do Concurso GCM Parnaíba — IGEDUC (Edital 001/2026)', locator: 'Requisitos do cargo (CNH AB)', url: 'https://igeduc.selecao.net.br/informacoes/190/' }
    ]
  },
  {
    id: 'phb-legmun-005',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'medium',
    statement: 'Em harmonia com a Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), as leis municipais organizadoras da Guarda Civil Municipal de Parnaíba devem assegurar como competência específica da corporação, EXCETO:',
    options: [
      'Zelar pelos bens, equipamentos e prédios públicos do Município.',
      'Prevenir e inibir, pela presença e vigilância, infrações penais ou administrativas e atos infracionais que atentem contra bens, serviços e instalações municipais.',
      'Atuar, preventiva e permanentemente, no território do Município, para a proteção sistêmica da população que utiliza os bens, serviços e instalações municipais.',
      'Exercício da competência de trânsito que lhes for conferida nas vias e logradouros municipais, nos termos do CTB, ou concorrentemente mediante convênio.',
      'Presidir inquéritos policiais para investigação de homicídios e latrocínios em substituição ao Delegado de Polícia Civil.'
    ],
    answer: 4,
    explanation: 'O art. 5º da Lei nº 13.022/2014 lista as competências específicas das guardas municipais — incluindo zelar por bens/prédios, prevenção de infrações, proteção sistêmica da população usuária e competências de trânsito (art. 5º, VI). Presidir inquérito policial e investigar crimes compete privativamente às Polícias Judiciárias (Civil/Federal), sendo vedado à GCM (art. 5º, caput e art. 144, § 4º CF).',
    stepByStep: [
      'O comando pede a opção EXCETO (o que NÃO é competência da GCM).',
      'As letras A, B, C e D reproduzem incisos reais do art. 5º da Lei nº 13.022/2014.',
      'A letra E atribui à GCM função exclusiva de Delegado de Polícia Civil (inquérito policial) → falsa!'
    ],
    whyWrong: [
      'Errada: é competência específica prevista no art. 5º, I da Lei 13.022/2014.',
      'Errada: é competência específica prevista no art. 5º, II da Lei 13.022/2014.',
      'Errada: é competência específica prevista no art. 5º, III da Lei 13.022/2014.',
      'Errada: é competência específica prevista no art. 5º, VI da Lei 13.022/2014 (além da LC local 010/2017).',
      'Correta (exceção): presidir inquérito policial cabe à Polícia Civil/Federal, jamais à Guarda Municipal.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'GCM tem competência PREVENTIVA + TRÂNSITO municipal + encaminhamento ao delegado em flagrante (art. 5º, XIV). NUNCA preside inquérito nem substitui polícia judiciária!',
      flow: ['Comando pede EXCETO', 'Ache atribuição de investigação/inquérito', 'Marque letra E'],
      why: 'Os limites entre guarda municipal (prevenção) e polícia judiciária (investigação) são sempre cobrados.'
    },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 5º (Competências específicas)', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-legmun-006',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'medium',
    statement: 'Segundo as regras de ingresso e etapas do Edital nº 001/2026 da GCM de Parnaíba, qual é a carga horária prevista para a etapa do Curso de Formação Profissional e o critério mínimo na Prova Objetiva?',
    options: [
      'Curso de Formação de 120 horas; mínimo de 50 pontos na prova objetiva e mínimo obrigatório de 50% por disciplina.',
      'Curso de Formação de 200 horas (eliminatório); mínimo de 60 pontos do total de 100 na prova objetiva, sem exigência de nota mínima por disciplina isolada.',
      'Curso de Formação facultativo após a posse; mínimo de 70 pontos apenas em Conhecimentos Específicos.',
      'Curso de Formação de 400 horas; mínimo de 40 pontos na soma total.',
      'Dispensa Curso de Formação para portadores de CNH AB; mínimo de 60 pontos por bloco.'
    ],
    answer: 1,
    explanation: 'No Edital nº 001/2026 da GCM de Parnaíba (IGEDUC), a prova objetiva vale 100 pontos no total (60 questões com pesos diferenciados), exigindo o mínimo de **60 pontos** no conjunto da prova para não ser eliminado (sem nota mínima isolada por disciplina). O Curso de Formação Profissional tem carga prevista de **200 horas** e caráter eliminatório.',
    stepByStep: [
      'Confira os parâmetros do Edital 001/2026: Prova = 60 questões / 100 pontos.',
      'Corte eliminatório = 60 pontos no total (sem corte mínimo por matéria isolada).',
      'Curso de Formação = 200 horas, eliminatório.'
    ],
    whyWrong: [
      'Errada: o mínimo total é 60 pontos (não 50) e o curso é de 200h.',
      'Correta: curso eliminatório de 200h + mínimo de 60 pontos no total da objetiva.',
      'Errada: o curso de formação é etapa eliminatória obrigatória.',
      'Errada: carga e corte não correspondem ao edital.',
      'Errada: nenhum requisito dispensa o curso de formação.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'GCM Parnaíba 2026: 60 questões = 100 pontos | Corte = 60 pontos no total | Curso de Formação = 200 horas (eliminatório).',
      flow: ['Total = 100 pontos', 'Mínimo = 60 pontos gerais', 'Curso = 200h'],
      why: 'Conhecer a regra de corte evita estratégias erradas (ex.: negligenciar Trânsito, que sozinha vale 25 pontos).'
    },
    sources: [
      { title: 'Lei nº 13.022/2014 e Normas do Certame GCM Parnaíba', locator: 'Capacitação e critérios de seleção', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' },
      { title: 'Página Oficial do Concurso GCM Parnaíba — Instituto IGEDUC', locator: 'Etapas, pontuação e curso de formação de 200h', url: 'https://igeduc.selecao.net.br/informacoes/190/' }
    ]
  },
  {
    id: 'phb-legmun-007',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'hard',
    statement: 'Nos termos do art. 5º, inciso XIV, e do art. 14 da Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais, parâmetro obrigatório para as legislações municipais), diante de flagrante delito constatado durante o serviço, compete ao guarda municipal:',
    options: [
      'Lavrar o auto de prisão em flagrante delito e arbitrar fiança diretamente na sede da guarda.',
      'Encaminhar o infrator ao delegado de polícia diante de flagrante delito, preservando o local do crime, quando possível e sempre que necessário.',
      'Manter o detido recolhido em cela administrativa municipal por até 48 horas antes de comunicar o juiz.',
      'Instaurar inquérito policial sumário e ouvir testemunhas sob termo de compromisso judicial.',
      'Abster-se de intervir em qualquer situação de flagrante por falta de atribuição legal.'
    ],
    answer: 1,
    explanation: 'O art. 5º, inciso XIV, da Lei nº 13.022/2014 determina que incumbe às guardas municipais encaminhar ao delegado de polícia, diante de flagrante delito, o autor da infração, preservando o local do crime, quando possível e sempre que necessário.',
    stepByStep: [
      'Recorde o papel da Guarda Municipal no flagrante (art. 5º, XIV da Lei 13.022/2014):',
      '1) Encaminhar o autor ao Delegado de Polícia; 2) Preservar o local do crime.',
      'Quem lavra o APFD e arbitra fiança é o Delegado de Polícia, nunca a Guarda.'
    ],
    whyWrong: [
      'Errada: lavrar auto de prisão em flagrante e arbitrar fiança são atos da autoridade policial (Delegado).',
      'Correta: texto fiel ao art. 5º, inciso XIV, da Lei nº 13.022/2014.',
      'Errada: não existe prisão administrativa em cela municipal.',
      'Errada: guarda municipal não instaura inquérito policial.',
      'Errada: além da faculdade de qualquer do povo (art. 301 CPP), a Lei 13.022 prevê expressamente o dever de atuação no flagrante.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'GCM no flagrante (art. 5º, XIV, Lei 13.022/14): Encaminha ao DELEGADO + Preserva o LOCAL. Não lavra APFD nem arbitra fiança!',
      flow: ['Flagrante pela GCM', 'Encaminha ao Delegado + Preserva local', 'Marque letra B'],
      why: 'Dispositivo literal muito cobrado em provas de guardas municipais.'
    },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 5º, inciso XIV', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-legmun-008',
    topicId: 'phb-legmun-gcm',
    canonicalTopicId: 'parnaiba-legmun-gcm',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação Municipal',
    topic: 'Lei nº 1.989/2003 e Leis Complementares da GCM Parnaíba',
    difficulty: 'medium',
    statement: 'Considerando o conjunto normativo cobrado em Legislação Municipal no Edital nº 001/2026 de Parnaíba (Lei nº 1.989/2003 e Leis Complementares nº 023/2013, 010/2017, 014/2017, 020/2018, 053/2021 e 096/2025), a jornada semanal regular prevista em edital para o cargo de Guarda Civil Municipal é de:',
    options: [
      '20 horas semanais, exclusivamente em horário comercial.',
      '30 horas semanais, vedado o trabalho noturno e em feriados.',
      '40 horas semanais, em regime de plantão/escala.',
      '60 horas semanais sem direito a descanso remunerado.',
      '12 horas semanais em sobreaviso domiciliar.'
    ],
    answer: 2,
    explanation: 'Conforme o Edital nº 001/2026 e a legislação municipal da GCM de Parnaíba, a jornada de trabalho do cargo é de **40 horas semanais**, cumprida em **regime de plantão/escala** (atendendo às necessidades contínuas da segurança preventiva e viária).',
    stepByStep: [
      'Confira a carga horária divulgada no Edital nº 001/2026 de Parnaíba: 40 horas semanais em regime de plantão.',
      'Descarte jornadas incompatíveis com o serviço operacional contínuo (20h comerciais ou proibição de plantão noturno).'
    ],
    whyWrong: [
      'Errada: a carga é de 40h, não 20h em horário comercial.',
      'Errada: o serviço da GCM inclui plantões diurnos, noturnos e em feriados.',
      'Correta: 40 horas semanais em regime de plantão conforme edital e legislação local.',
      'Errada: 60h sem descanso violaria limites constitucionais.',
      'Errada: não é sobreaviso de 12h.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'GCM Parnaíba 2026: 40 horas semanais em regime de plantão (remuneração inicial R$ 5.184,00).',
      flow: ['Jornada = 40h semanais', 'Regime = plantão/escala', 'Marque letra C'],
      why: 'Dado objetivo do edital alinhado ao regime operacional da Lei 1.989/2003.'
    },
    sources: [{ title: 'Lei Municipal nº 1.989/2003 e Página Oficial IGEDUC GCM Parnaíba', locator: 'Arts. 28 a 31 — Regime de trabalho e jornada de 40h', url: 'https://igeduc.selecao.net.br/informacoes/190/' }]
  }
];
