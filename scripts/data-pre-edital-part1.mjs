export const PRE_EDITAL_MANIFEST = {
  id: 'pre-edital-seguranca-gcm',
  title: 'Pré-Edital · Segurança Pública & Guardas Municipais',
  mode: 'pre_edital',
  area: 'seguranca_publica',
  status: 'published',
  catalogAuditDate: '2026-12-06',
  saleReadiness: {
    status: 'ready',
    blockers: [],
    audioIncluded: false,
    note: 'Trilha contínua pré-edital com foco em base sólida, revisão espaçada de longo prazo e transição automática para editais específicos de GCM.'
  },
  ownerOnlyPublishing: true,
  productScope: {
    saleUnit: 'career_pre_edital',
    cargoSelection: 'inside_product',
    typeLabel: 'Pré-Edital · Carreira',
    positioning: 'Base sólida em 3 camadas antes do edital sair, com micro-teoria, explicação dos distratores e aproveitamento automático quando o edital for publicado.',
    bridgeTargets: ['gcm-parnaiba-2026']
  },
  exam: {
    board: 'Multibancas (IGEDUC · IBFC · FGV · Cebraspe)',
    category: 'pre_edital_carreira',
    categoryLabel: 'Pré-Edital · Segurança Pública / GCM',
    notice: 'Núcleo programático consolidado de concursos para Guardas Civis Municipais (nível médio)',
    totalQuestions: 60,
    alternatives: 5,
    pointsPerQuestion: 1,
    totalPoints: 60,
    minimumTotalPoints: 36,
    minimumPerSubjectPoint: 0,
    durationHours: 4,
    examDate: null,
    examTime: 'Simulado integrador de 60 questões (4h)'
  },
  layers: [
    {
      id: 'base',
      order: 1,
      name: 'Camada 1 · Base Universal',
      description: 'Língua Portuguesa, Raciocínio Lógico e TIC — presentes em praticamente 100% dos editais de GCM.',
      unlockThreshold: 0.65,
      subjects: ['Língua Portuguesa', 'Raciocínio Lógico e Matemático', 'Tecnologia da Informação e Comunicação']
    },
    {
      id: 'nucleo',
      order: 2,
      name: 'Camada 2 · Núcleo Jurídico & Operacional',
      description: 'Constitucional, Penal, Administrativo (incluindo Lei 13.022/2014), Direitos Humanos e CTB.',
      unlockThreshold: 0.65,
      subjects: ['Direito Constitucional', 'Direito Penal', 'Direito Administrativo', 'Direitos Humanos', 'Legislação de Trânsito']
    },
    {
      id: 'banca',
      order: 3,
      name: 'Camada 3 · Aprofundamento & Pegadinhas de Banca',
      description: 'Casos práticos, exceções legais e questões de nível difícil no estilo das principais bancas.',
      unlockThreshold: 0.75,
      subjects: ['Língua Portuguesa', 'Raciocínio Lógico e Matemático', 'Legislação de Trânsito', 'Direito Constitucional', 'Direito Penal', 'Direito Administrativo', 'Direitos Humanos']
    }
  ],
  roles: [
    {
      id: 'gcm-geral',
      name: 'Carreira Guarda Civil Municipal (Pré-Edital)',
      vacancies: 0,
      subjects: [
        { name: 'Língua Portuguesa', questions: 10, points: 10, pointsPerQuestion: 1, layer: 'base' },
        { name: 'Raciocínio Lógico e Matemático', questions: 6, points: 6, pointsPerQuestion: 1, layer: 'base' },
        { name: 'Tecnologia da Informação e Comunicação', questions: 6, points: 6, pointsPerQuestion: 1, layer: 'base' },
        { name: 'Direito Constitucional', questions: 8, points: 8, pointsPerQuestion: 1, layer: 'nucleo' },
        { name: 'Direito Penal', questions: 8, points: 8, pointsPerQuestion: 1, layer: 'nucleo' },
        { name: 'Direito Administrativo', questions: 8, points: 8, pointsPerQuestion: 1, layer: 'nucleo' },
        { name: 'Direitos Humanos', questions: 6, points: 6, pointsPerQuestion: 1, layer: 'nucleo' },
        { name: 'Legislação de Trânsito', questions: 8, points: 8, pointsPerQuestion: 1, layer: 'nucleo' }
      ]
    }
  ],
  sources: [
    { id: 'cf88', type: 'federal_constitution', title: 'Constituição da República Federativa do Brasil de 1988', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', status: 'current' },
    { id: 'lei13022', type: 'federal_statute', title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm', status: 'current' },
    { id: 'ctb', type: 'federal_code', title: 'Lei nº 9.503/1997 — Código de Trânsito Brasileiro (CTB)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm', status: 'current' },
    { id: 'cp', type: 'federal_code', title: 'Decreto-Lei nº 2.848/1940 — Código Penal Brasileiro', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm', status: 'current' },
    { id: 'dudh', type: 'international_treaty', title: 'Declaração Universal dos Direitos Humanos (ONU, 1948)', url: 'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos', status: 'current' },
    { id: 'certbr', type: 'technical_guide', title: 'Cartilha de Segurança para Internet — CERT.br', url: 'https://cartilha.cert.br/', status: 'current' }
  ],
  qualityGates: [
    'canonical-topic-map-complete',
    'micro-theory-available-per-topic',
    'all-five-options-justified',
    'step-by-step-and-shortcut-present',
    'substantive-official-sources',
    'full-60-question-mock-supported'
  ]
};

export const PRE_EDITAL_TOPICS_PART1 = [
  {
    id: 'pre-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    subject: 'Língua Portuguesa',
    label: 'Compreensão, inferência e coesão textual',
    layer: 'base',
    summary: 'Compreensão pede o que está literalmente dito no texto; interpretação pede conclusão válida a partir das pistas do autor. Coesão conecta ideias com pronomes e conectivos.',
    keyRules: [
      'Volte ao trecho exato e confira se a alternativa não extrapola nem restringe demais o sentido original.',
      'Conjunções adversativas (mas, porém, contudo, todavia) quebram expectativa; concessivas (embora, conquanto) admitem o fato sem anular a ideia principal.',
      'Pronome relativo "onde" exige lugar físico estático; para lei, documento ou situação use "em que" ou "no qual".'
    ],
    watchOut: 'Distratores clássicos trocam "pode contribuir" por "determina obrigatoriamente" ou invertem causa e consequência.'
  },
  {
    id: 'pre-pt-crase',
    canonicalTopicId: 'pt-crase',
    subject: 'Língua Portuguesa',
    label: 'Emprego do sinal indicativo de crase',
    layer: 'base',
    summary: 'A crase é a fusão da preposição "a" (exigida pelo termo anterior) com o artigo definido feminino "a(s)" ou com o "a" inicial de aquele/aquela/aquilo.',
    keyRules: [
      'Substitua o termo feminino por um masculino: se surgir "ao", há crase antes da feminina.',
      'Proibida antes de verbo, palavra masculina, pronomes indefinidos ("cada", "toda") e palavras repetidas ("dia a dia").',
      'Facultativa antes de possessivo feminino singular ("minha", "sua"), nome próprio feminino e após "até".'
    ],
    watchOut: 'Antes de "distância", só há crase quando a distância é especificada ("à distância de 100 metros"); sem especificação, não leva crase.'
  },
  {
    id: 'pre-pt-concordancia',
    canonicalTopicId: 'pt-concordancia',
    subject: 'Língua Portuguesa',
    label: 'Concordância verbal e nominal',
    layer: 'base',
    summary: 'O verbo concorda com o núcleo do sujeito; adjetivos, artigos e numerais concordam em gênero e número com o substantivo correspondente.',
    keyRules: [
      'Verbos impessoais: "haver" (existir/ocorrer) e "fazer" (tempo decorrido) ficam sempre na 3ª pessoa do singular.',
      'Com "se" apassivador (VTD + se + sujeito paciente), o verbo concorda com o sujeito ("Lavraram-se dois autos"). Com índice de indeterminação (VTI/VI + se), fica no singular ("Precisa-se de agentes").',
      'Expressão partitiva ("a maioria dos guardas"): verbo aceita singular ou plural.'
    ],
    watchOut: 'Sujeito nunca vem regido por preposição; ignore adjuntos adverbiais no plural entre o sujeito e o verbo.'
  },
  {
    id: 'pre-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    subject: 'Língua Portuguesa',
    label: 'Pontuação e regência verbal/nominal',
    layer: 'base',
    summary: 'A vírgula separa termos deslocados, explicativos ou coordenados, mas nunca deve separar sujeito de verbo nem verbo de complemento na ordem direta.',
    keyRules: [
      'Oração adjetiva explicativa vem entre vírgulas (generaliza todos); restritiva vem sem vírgulas (delimita um subconjunto).',
      'Regência clássica: "assistir" (ver) pede "a"; "visar" (objetivar) pede "a"; "obedecer/desobedecer" pede "a"; "preferir" pede "a" (não "do que").',
      '"Implicar" no sentido de acarretar é VTD (sem preposição "em").'
    ],
    watchOut: 'Na reescrita com pronomes relativos, verifique se a preposição exigida pelo verbo apareceu antes do "que/qual".'
  },
  {
    id: 'pre-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Proposições, negações e equivalências lógicas',
    layer: 'base',
    summary: 'Proposição é uma oração declarativa que pode ser julgada Verdadeira (V) ou Falsa (F). Perguntas, ordens e frases abertas sem valor definido não são proposições.',
    keyRules: [
      'Condicional (P → Q) só é FALSA quando P é V e Q é F ("Vera Fischer é falsa").',
      'Equivalências de P → Q: Contrapositiva (~Q → ~P) e Disjunção (~P ou Q).',
      'Negação de P → Q: mantém a 1ª e nega a 2ª (P e ~Q). Negação de "Todo A é B" é "Algum/Existe A que não é B".'
    ],
    watchOut: 'Nunca negue "Se P, então Q" usando outra condicional ("Se ~P, então ~Q").'
  },
  {
    id: 'pre-rlm-porcentagem',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Porcentagem, razão, proporção e regra de três',
    layer: 'base',
    summary: 'Porcentagens sucessivas aplicam fatores multiplicativos sobre a nova base; grandezas inversas exigem inverter a razão na regra de três.',
    keyRules: [
      'Aumento de x% multiplica por (1 + x/100); desconto de x% multiplica por (1 − x/100).',
      'Subir 20% e depois cair 20% dá 1,20 × 0,80 = 0,96 (queda líquida de 4%).',
      'Em regra de três composta, compare cada grandeza com a da incógnita: mais agentes → menos horas = inversamente proporcional.'
    ],
    watchOut: 'Não some nem subtraia percentuais sucessivos diretamente.'
  },
  {
    id: 'pre-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    subject: 'Raciocínio Lógico e Matemático',
    label: 'Conjuntos, diagramas lógicos e probabilidade',
    layer: 'base',
    summary: 'Problemas de dois conjuntos usam inclusão-exclusão para não somar a interseção duas vezes; probabilidade divide favoráveis pelo total de casos possíveis.',
    keyRules: [
      'União: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). "Nenhum" = Total − n(A ∪ B).',
      '"Exatamente um dos dois" = n(A) + n(B) − 2 × n(A ∩ B).',
      'Para "pelo menos um", tente o complemento: P = 1 − P(nenhum).'
    ],
    watchOut: 'Em diagramas lógicos, "Algum A é B" não impede que "Todo A seja B".'
  },
  {
    id: 'pre-tic-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    subject: 'Tecnologia da Informação e Comunicação',
    label: 'Segurança da informação, ameaças e backups',
    layer: 'base',
    summary: 'Segurança da informação protege confidencialidade, integridade, disponibilidade e autenticidade contra engenharia social e códigos maliciosos.',
    keyRules: [
      'Phishing usa páginas ou mensagens falsas para roubar senhas; Ransomware sequestra arquivos por criptografia e exige resgate.',
      'Firewall filtra tráfego de rede por portas/regras; Antivírus detecta malwares locais.',
      'Backup isolado/offline recupera dados após perda; sincronização automática pode replicar exclusões ou criptografia.'
    ],
    watchOut: 'Modo anônimo do navegador apenas não grava histórico/cookies locais; não esconde tráfego da rede/provedor.'
  },
  {
    id: 'pre-tic-office',
    canonicalTopicId: 'tic-planilhas-editores',
    subject: 'Tecnologia da Informação e Comunicação',
    label: 'Editores de texto, planilhas e atalhos',
    layer: 'base',
    summary: 'Planilhas usam referências relativas/absolutas e funções para contagem e soma; editores utilizam atalhos padronizados.',
    keyRules: [
      '$ trava a coluna ou linha imediatamente à direita ($A1 trava coluna; A$1 trava linha; $A$1 trava ambos).',
      'CONT.SE(intervalo; critério) conta quantas células atendem à condição; SOMA(A1:A5) soma todo o bloco de A1 até A5.',
      'Em navegadores e editores: Ctrl+Z desfaz, Ctrl+C copia, Ctrl+X recorta, Ctrl+V cola.'
    ],
    watchOut: 'Dois-pontos (:) significa "até" (intervalo contínuo); ponto-e-vírgula (;) significa "e" (argumentos separados).'
  },
  {
    id: 'pre-tic-redes',
    canonicalTopicId: 'tic-redes-sistemas',
    subject: 'Tecnologia da Informação e Comunicação',
    label: 'Redes, navegação web e sistemas operacionais',
    layer: 'base',
    summary: 'Redes comunicam dispositivos via protocolos (DNS, HTTP/HTTPS, TCP/IP); sistemas operacionais (Windows e Linux) gerenciam arquivos, permissões e processos.',
    keyRules: [
      'HTTPS protege a confidencialidade e integridade em trânsito via TLS, mas não garante que o domínio seja confiável.',
      'DNS traduz nomes amigáveis (URLs/domínios) em endereços IP.',
      'No e-mail, Cco (cópia oculta) esconde os destinatários entre si; Cc os mantém visíveis.'
    ],
    watchOut: 'Intranet usa a mesma tecnologia da web (TCP/IP, HTTP), porém restrita a uma organização.'
  }
];

export const PRE_EDITAL_PART1_QUESTIONS = [
  {
    id: 'pre-pt-001',
    topicId: 'pre-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão, inferência e coesão textual',
    difficulty: 'easy',
    statement: 'Leia o período: "Embora a presença ostensiva da Guarda Municipal reduza a sensação de insegurança nas praças, o policiamento preventivo não substitui as políticas sociais de iluminação e ocupação urbana." O conectivo "Embora" estabelece relação de:',
    options: [
      'Concessão, admitindo um efeito positivo sem anular a limitação apontada em seguida.',
      'Causa direta, indicando que a iluminação urbana depende exclusivamente da Guarda.',
      'Finalidade, expressando o objetivo principal das políticas sociais municipais.',
      'Condição obrigatória, exigindo políticas sociais antes de qualquer patrulhamento.',
      'Conclusão lógica, resumindo que a Guarda Municipal dispensa ações preventivas.'
    ],
    answer: 0,
    explanation: 'A conjunção subordinativa "embora" introduz uma oração concessiva: reconhece-se um fato real (redução da sensação de insegurança pela presença da Guarda), mas afirma-se que isso não impede a conclusão principal sobre políticas sociais.',
    stepByStep: [
      'Localize o conectivo que inicia a primeira oração: "Embora".',
      'Note que a segunda oração contrasta ou limita o alcance da primeira, sem negar que ela seja verdadeira.',
      'Na gramática normativa, "embora", "conquanto" e "ainda que" expressam concessão.'
    ],
    whyWrong: [
      'Correta: "embora" é conjunção concessiva típica.',
      'Errada: não há relação de causa nem exclusividade.',
      'Errada: finalidade seria expressa por "para que" ou "a fim de que".',
      'Errada: condição usaria "caso" ou "desde que".',
      'Errada: conclusão usaria "portanto" e inverteria o sentido.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Troque "Embora" por "Mesmo que" ou "Apesar de": se mantiver o sentido de ressalva, o valor é concessivo.',
      flow: ['Isole "Embora"', 'Teste "Mesmo que"', 'Confirme contraste sem anulação'],
      why: 'Concessão sempre admite um ponto válido antes de firmar a ideia principal.'
    },
    sources: [{ title: 'INEP — Matriz de Coesão e Compreensão Textual', locator: 'Tópico IV — Relações lógico-discursivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'pre-pt-002',
    topicId: 'pre-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão, inferência e coesão textual',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o uso do pronome relativo "onde" está plenamente adequado à norma-padrão quanto à regência e ao valor semântico do antecedente:',
    options: [
      'A legislação onde trata do porte institucional passou por atualização recente.',
      'A praça onde a equipe realizou a ronda noturna recebeu nova iluminação.',
      'O relatório onde constam as ocorrências do plantão foi entregue ao comando.',
      'A situação onde os agentes intervieram exigiu mediação de conflitos.',
      'O momento onde a viatura chegou ao local evitou o agravamento do dano.'
    ],
    answer: 1,
    explanation: 'Na norma-padrão, "onde" retoma exclusivamente lugar físico (ou espaço bem delimitado) com verbo de localização estática ("realizou a ronda na praça"). Lei, relatório, situação e momento exigem "em que" ou "no/na qual".',
    stepByStep: [
      'Observe o termo imediatamente anterior a "onde" em cada opção.',
      'Identifique qual antecedente representa lugar físico real ("a praça").',
      'Confirme a regência: realizou a ronda EM a praça ("na praça").'
    ],
    whyWrong: [
      'Errada: "legislação" não é lugar físico; exige "que trata".',
      'Correta: "praça" é lugar físico estático e pede preposição "em".',
      'Errada: "relatório" é documento; exige "em que constam".',
      'Errada: "situação" é substantivo abstrato; exige "em que intervieram".',
      'Errada: "momento" indica tempo; exige "em que" ou "quando".'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: '"Onde" = só lugar físico parado. Para lei, livro, época ou situação, troque por "em que".',
      flow: ['Ache a palavra antes de "onde"', 'É lugar físico?', 'Não é lugar = descarte'],
      why: 'O uso de "onde" sem antecedente espacial é um dos erros mais cobrados em concursos.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP e Gramática', locator: 'Pronomes relativos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-003',
    topicId: 'pre-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão, inferência e coesão textual',
    difficulty: 'hard',
    statement: 'Considere o enunciado: "Os guardas municipais preservaram o local do sinistro; todavia, o condutor já havia removido o veículo antes da chegada da equipe." Sem alterar o sentido original, "todavia" pode ser substituído por:',
    options: [
      'Por conseguinte',
      'Porquanto',
      'Não obstante',
      'Outrossim',
      'Dessarte'
    ],
    answer: 2,
    explanation: '"Todavia" expressa oposição/contraste (adversativa). "Não obstante" preserva esse mesmo sentido de ressalva/oposição. Os demais conectivos indicam conclusão ou adição/explicação.',
    stepByStep: [
      'Classifique "todavia": oposição (= porém, contudo, entretanto).',
      'Descarte conectivos conclusivos ("por conseguinte", "dessarte" = portanto).',
      'Descarte "porquanto" (explicativo = porque) e "outrossim" (aditivo = além disso).'
    ],
    whyWrong: [
      'Errada: "por conseguinte" indica conclusão (= portanto).',
      'Errada: "porquanto" indica explicação/causa (= porque).',
      'Correta: "não obstante" preserva valor adversativo/concessivo de contraste.',
      'Errada: "outrossim" indica acréscimo/adição (= além disso).',
      'Errada: "dessarte" indica conclusão (= desse modo/portanto).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Trio clássico das bancas: Porquanto = Porque; Outrossim = Além disso; Dessarte = Portanto.',
      flow: ['Todavia = contraste', 'Elimine os 3 conectivos formais clássicos', 'Confirme "Não obstante"'],
      why: 'Sabendo o valor exato desses conectivos eruditos, você elimina 4 opções sem hesitar.'
    },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Tópico IV — Conectores coesivos', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'pre-pt-004',
    topicId: 'pre-pt-crase',
    canonicalTopicId: 'pt-crase',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Emprego do sinal indicativo de crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente de acordo com a norma-padrão da Língua Portuguesa:',
    options: [
      'O agente dirigiu-se à cada morador da praça com cordialidade e clareza.',
      'Os novos recrutas passaram à cumprir a escala de plantão na segunda-feira.',
      'O veículo trafegava à uma velocidade incompatível com a via escolar.',
      'A guarnição encaminhou o relatório à secretaria municipal no fim do turno.',
      'A equipe permaneceu em prontidão de segunda à sexta durante o feriado.'
    ],
    answer: 3,
    explanation: 'Em "encaminhou o relatório à secretaria", o verbo "encaminhar" exige preposição "a" e "secretaria" admite artigo feminino "a" (equivalente a "ao setor"). Nas demais opções ocorrem casos proibidos de crase.',
    stepByStep: [
      'Troque "secretaria" por palavra masculina ("departamento"): "encaminhou ao departamento".',
      'A presença de "ao" confirma a crase obrigatória na letra D.',
      'Confira as proibições nas demais: pronome indefinido ("cada"), verbo ("cumprir"), artigo indefinido ("uma") e "de... a..." sem artigo inicial.'
    ],
    whyWrong: [
      'Errada: não se usa crase antes do pronome indefinido "cada".',
      'Errada: não existe crase antes de verbo ("cumprir").',
      'Errada: não se usa crase antes do artigo indefinido "uma".',
      'Correta: preposição "a" + artigo "a" antes de "secretaria".',
      'Errada: em "de segunda a sexta", sem artigo em "de", não há crase em "a".'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Paralelismo "de X a Y": se não tem artigo no "de", não tem crase no "a" (de segunda a sexta).',
      flow: ['Troque por masculino ("ao")', 'Confira proibições (verbo, cada, uma)', 'Verifique paralelismo'],
      why: 'Substituir por masculino + checar as 4 proibições resolve quase toda questão de crase.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Normas Ortográficas', locator: 'Emprego da crase', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-005',
    topicId: 'pre-pt-crase',
    canonicalTopicId: 'pt-crase',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Emprego do sinal indicativo de crase',
    difficulty: 'medium',
    statement: 'Indique a opção em que o uso do acento grave indicativo de crase é FACULTATIVO segundo a gramática normativa:',
    options: [
      'Os guardas compareceram à sede da corporação antes das sete horas.',
      'A viatura seguiu rumo à zona portuária para apoiar a fiscalização.',
      'O comandante entregou a ordem de serviço à sua auxiliar direta.',
      'O cidadão recorreu à legislação vigente para solicitar a autorização.',
      'A ocorrência aconteceu à noite, próximo ao terminal rodoviário.'
    ],
    answer: 2,
    explanation: 'Antes de pronome possessivo feminino singular ("sua", "minha", "nossa") precedido de preposição "a", o emprego do artigo definido feminino é opcional, tornando a crase facultativa.',
    stepByStep: [
      'Busque os 3 casos clássicos de crase facultativa: após "até", antes de nome próprio feminino e antes de possessivo feminino singular.',
      'Na letra C aparece o possessivo feminino singular "sua".',
      'Nas demais alternativas a crase é obrigatória.'
    ],
    whyWrong: [
      'Errada: diante de "sede", a crase é obrigatória.',
      'Errada: "rumo à zona portuária" exige crase obrigatória.',
      'Correta: antes de pronome possessivo feminino singular ("sua"), a crase é facultativa.',
      'Errada: "recorrer à legislação" tem crase obrigatória.',
      'Errada: "à noite" é locução adverbial feminina com crase obrigatória.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Crase facultativa = "Até minha Maria" (após "até", antes de possessivo feminino singular e antes de nome de mulher).',
      flow: ['Lembre os 3 casos facultativos', 'Localize o possessivo "sua"', 'Confirme que os outros são obrigatórios'],
      why: 'Esses três casos respondem pela quase totalidade das questões sobre crase facultativa.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Normas Ortográficas', locator: 'Casos facultativos de crase', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-006',
    topicId: 'pre-pt-crase',
    canonicalTopicId: 'pt-crase',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Emprego do sinal indicativo de crase',
    difficulty: 'hard',
    statement: 'Assinale a única frase em que o emprego (ou ausência) do sinal indicativo de crase está em total conformidade com a norma-padrão:',
    options: [
      'A equipe agiu à medida que novas informações chegavam pelo rádio.',
      'Os agentes responderam à toda solicitação enviada pela central.',
      'O guarda prestou esclarecimentos à respeito da interdição da via.',
      'A patrulha observou a movimentação à distância sem usar o giroflex.',
      'O infrator dirigia à moda antiga, ignorando à sinalização horizontal.'
    ],
    answer: 0,
    explanation: '"À medida que" é locução conjuntiva proporcional feminina e exige crase. Em B, "toda" é pronome indefinido (sem crase); em C, "respeito" é masculino; em D, "a distância" não está especificada (não leva crase); em E, "ignorar" é VTD e não exige preposição antes de "sinalização".',
    stepByStep: [
      'Verifique as locuções e regências de cada alternativa.',
      'Note que "a distância" só recebe crase quando determinada ("à distância de 50 metros"), logo D está errada.',
      'Confirme que "à medida que" na letra A é locução conjuntiva proporcional correta.'
    ],
    whyWrong: [
      'Correta: "à medida que" é locução conjuntiva proporcional feminina com crase obrigatória.',
      'Errada: não há crase antes do pronome indefinido "toda".',
      'Errada: "respeito" é substantivo masculino.',
      'Errada: "a distância" sem especificação métrica não leva crase.',
      'Errada: "ignorar" é transitivo direto e rejeita preposição antes de "sinalização".'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: '"A distância" sem medida = sem crase. "À distância de X metros" = com crase. E nunca use "à medida em que".',
      flow: ['Cheque "distância" sem medida', 'Cheque "toda" e "respeito"', 'Confirme "à medida que"'],
      why: 'Essas armadilhas aparecem juntas em questões de nível difícil.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Normas Ortográficas', locator: 'Locuções e casos especiais de crase', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-007',
    topicId: 'pre-pt-concordancia',
    canonicalTopicId: 'pt-concordancia',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância verbal e nominal',
    difficulty: 'easy',
    statement: 'Assinale a alternativa que respeita integralmente as regras de concordância verbal da norma-padrão:',
    options: [
      'Houveram diversas ocorrências de perturbação do sossego no fim de semana.',
      'Fazem três anos que a corporação adotou o patrulhamento comunitário.',
      'Existiam poucos agentes disponíveis para cobrir todo o perímetro central.',
      'Deve haverem novas viaturas equipadas para a ronda escolar neste semestre.',
      'Podem fazer dez meses desde a última manutenção preventiva da frota.'
    ],
    answer: 2,
    explanation: 'O verbo "existir" é pessoal e concorda normalmente com o sujeito ("poucos agentes disponíveis" → "existiam"). Já "haver" no sentido de existir e "fazer" indicando tempo decorrido são impessoais e ficam no singular, contaminando inclusive o verbo auxiliar ("Deve haver", "Pode fazer").',
    stepByStep: [
      'Diferencie "existir" (verbo pessoal, tem sujeito) de "haver" = existir (impessoal, sem sujeito).',
      'Identifique que "poucos agentes" é o sujeito plural de "existiam" na letra C.',
      'Confirme que nas demais frases os verbos impessoais foram pluralizados indevidamente.'
    ],
    whyWrong: [
      'Errada: "haver" no sentido de existir é impessoal → "Houve diversas ocorrências".',
      'Errada: "fazer" indicando tempo decorrido é impessoal → "Faz três anos".',
      'Correta: "existir" concorda no plural com o sujeito "poucos agentes disponíveis".',
      'Errada: em locução com "haver" impessoal, o auxiliar também fica no singular → "Deve haver".',
      'Errada: em locução com "fazer" temporal, o auxiliar fica no singular → "Pode fazer".'
    ],
    shortcut: {
      type: 'EXATO',
      text: '"Haver" (existir) e "Fazer" (tempo) = SEMPRE no singular (inclusive o verbo auxiliar antes deles). Já "Existir" concorda no plural!',
      flow: ['Ache o verbo (Haver/Fazer vs Existir)', 'Haver/Fazer = singular obrigatório', 'Existir = concorda com sujeito'],
      why: 'O auxiliar herda a impessoalidade do verbo principal.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática e VOLP', locator: 'Concordância de verbos impessoais', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-008',
    topicId: 'pre-pt-concordancia',
    canonicalTopicId: 'pt-concordancia',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância verbal e nominal',
    difficulty: 'medium',
    statement: 'Indique a opção em que a concordância do verbo acompanhado da partícula "se" está de acordo com a norma-padrão:',
    options: [
      'Necessitam-se de novos rádios comunicadores para as equipes de campo.',
      'Obedecem-se aos regulamentos disciplinares durante todo o serviço.',
      'Confiam-se nos protocolos de abordagem preventiva da corporação.',
      'Lavraram-se três autos de infração durante a operação noturna.',
      'Tratam-se de diretrizes estratégicas para o patrulhamento preventivo.'
    ],
    answer: 3,
    explanation: '"Lavrar" é verbo transitivo direto (quem lavra, lavra algo — sem preposição). Logo, o "se" é pronome apassivador e "três autos de infração" é o sujeito paciente no plural, exigindo o verbo no plural ("Lavraram-se"). Nos outros itens há preposição ("de", "a", "em"), o que torna o "se" índice de indeterminação e obriga o verbo a ficar no singular.',
    stepByStep: [
      'Verifique se após o verbo + "se" existe preposição ("de", "a", "em").',
      'Se houver preposição (A, B, C, E), o verbo NÃO tem sujeito determinado e fica obrigatoriamente na 3ª pessoa do singular.',
      'Na letra D ("Lavraram-se três autos"), não há preposição: "três autos" são lavrados → plural correto.'
    ],
    whyWrong: [
      'Errada: quem necessita, necessita DE algo → singular obrigatório ("Necessita-se de").',
      'Errada: quem obedece, obedece A algo → singular obrigatório ("Obedece-se aos").',
      'Errada: quem confia, confia EM algo → singular obrigatório ("Confia-se nos").',
      'Correta: VTD + "se" apassivador concorda com o sujeito plural "três autos de infração".',
      'Errada: "tratar-se de" exige singular obrigatório ("Trata-se de diretrizes").'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Tem preposição depois do "se" (de, a, em)? Verbo travado no SINGULAR. Não tem preposição? Concorda com o sujeito!',
      flow: ['Olhe logo após o verbo + se', 'Viu preposição (de/a/em)? Singular!', 'Sem preposição? Concorda com o substantivo'],
      why: 'Preposição impede o termo de funcionar como sujeito paciente na voz passiva sintética.'
    },
    sources: [{ title: 'INEP — Matriz de Língua Portuguesa', locator: 'Concordância com partícula se', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'pre-pt-009',
    topicId: 'pre-pt-concordancia',
    canonicalTopicId: 'pt-concordancia',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância verbal e nominal',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a concordância nominal está inteiramente correta segundo a norma culta:',
    options: [
      'Seguem anexo ao ofício as cópias autenticadas dos boletins de ocorrência.',
      'Os agentes estavam quites com as obrigações da escala mensal.',
      'É proibido a permanência de veículos particulares na área reservada.',
      'Havia bastantes motivos, mas os guardas ficaram meias apreensivos.',
      'Elas mesmas entregaram os equipamentos e disseram muito obrigados.'
    ],
    answer: 1,
    explanation: 'O adjetivo "quite" concorda em número com o sujeito plural ("Os agentes estavam quites"). Em A, "anexas"; em C, com artigo "a" antes de permanência, seria "proibida"; em D, "meio" advérbio é invariável ("meio apreensivos"); em E, mulher diz "muito obrigada(s)".',
    stepByStep: [
      'Analise cada palavra variável/invariável destacada nas frases.',
      'Lembre que "anexo" e "obrigado" concordam com o referente; "quite" vai para o plural ("quites"); "meio" = um pouco não varia.',
      'Na letra C, como "permanência" está determinada pelo artigo "a", exige feminino: "É proibida a permanência".'
    ],
    whyWrong: [
      'Errada: "anexo" é adjetivo e deve concordar com "as cópias" → "anexas".',
      'Correta: "quites" concorda no plural com "Os agentes".',
      'Errada: com artigo definido ("a permanência"), deve ser "É proibida a permanência".',
      'Errada: "meio" com sentido de "um pouco" é advérbio invariável → "meio apreensivos".',
      'Errada: "Elas" exige concordância no feminino → "muito obrigadas".'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Regra de ouro: "É proibido entrada" (sem artigo = masculino); "É proibida A entrada" (com artigo = feminino). E "meio" = "um pouco" nunca varia.',
      flow: ['Cheque artigo em "É proibido"', 'Meio = um pouco é invariável', 'Anexo/Quite/Obrigado concordam'],
      why: 'Esse bloco de 4 palavras representa a maioria das pegadinhas de concordância nominal.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Concordância nominal', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-010',
    topicId: 'pre-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Pontuação e regência verbal/nominal',
    difficulty: 'easy',
    statement: 'Assinale a alternativa pontuada corretamente, sem separar termos que mantêm relação sintática direta entre si:',
    options: [
      'Os guardas municipais que atuam no turno noturno, receberam novos coletes.',
      'Durante a fiscalização preventiva, os agentes orientaram os condutores.',
      'A secretaria municipal informou, que o curso de atualização começa amanhã.',
      'O comandante entregou aos novos servidores, os manuais operacionais.',
      'Os moradores da região central solicitaram, mais rondas no período vespertino.'
    ],
    answer: 1,
    explanation: 'Na letra B, "Durante a fiscalização preventiva" é um adjunto adverbial deslocado para o início da frase; separá-lo por vírgula é correto e recomendado. Nas demais opções, a vírgula separa indevidamente sujeito do verbo (A) ou verbo do complemento (C, D, E).',
    stepByStep: [
      'Identifique sujeito, verbo e complemento de cada frase.',
      'Elimine qualquer alternativa em que uma vírgula solitária apareça entre sujeito e verbo (A) ou entre verbo e objeto/oração objetiva (C, D, E).',
      'Confirme que na letra B a vírgula isola o adjunto adverbial de tempo anteposto.'
    ],
    whyWrong: [
      'Errada: uma vírgula única separa o sujeito composto/modificado do verbo "receberam".',
      'Correta: vírgula separa adequadamente o adjunto adverbial deslocado no início.',
      'Errada: não se separa por vírgula o verbo "informou" de seu objeto direto oracional.',
      'Errada: não se separa o verbo/objeto indireto do objeto direto por vírgula única.',
      'Errada: separa o verbo "solicitaram" de seu objeto direto "mais rondas".'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Nunca coloque UMA vírgula entre Sujeito e Verbo, nem entre Verbo e Complemento!',
      flow: ['Localize o verbo principal', 'Há vírgula sozinha antes ou logo depois dele?', 'Se sim, elimine na hora'],
      why: 'Só se aceita vírgula ali se forem DUAS vírgulas isolando termo intercalado no meio.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Pontuação', locator: 'Uso da vírgula na ordem direta', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'pre-pt-011',
    topicId: 'pre-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Pontuação e regência verbal/nominal',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a regência verbal obedece rigorosamente à norma-padrão:',
    options: [
      'Os agentes preferem o patrulhamento preventivo do que o atendimento burocrático.',
      'A equipe assistiu o treinamento prático sobre primeiros socorros no pátio.',
      'A nova norma visa o fortalecimento da segurança comunitária nos bairros.',
      'Os condutores devem obedecer às determinações dos agentes de trânsito.',
      'O atraso na entrega dos rádios implicou em ajustes na escala de rondas.'
    ],
    answer: 3,
    explanation: 'O verbo "obedecer" é transitivo indireto e exige preposição "a" (obedecer A algo → "obedecer às determinações"). Em A, "preferir" exige "a", nunca "do que"; em B, "assistir" no sentido de ver/presenciar exige "a" ("ao treinamento"); em C, "visar" = objetivar exige "a" ("ao fortalecimento"); em E, "implicar" = acarretar é VTD (sem "em").',
    stepByStep: [
      'Identifique o verbo principal de cada opção e sua acepção na frase.',
      'Cheque as 4 regências campeãs de prova: preferir A (não do que), assistir AO (ver), visar AO (objetivar), implicar (acarretar, sem EM) e obedecer A.',
      'Confirme que na letra D "obedecer às determinações" traz corretamente a preposição "a" + artigo "as".'
    ],
    whyWrong: [
      'Errada: quem prefere, prefere uma coisa A outra ("ao atendimento"), nunca "do que".',
      'Errada: no sentido de presenciar, "assistir" exige preposição "a" → "assistiu ao treinamento".',
      'Errada: no sentido de ter como objetivo, "visar" exige preposição "a" → "visa ao fortalecimento".',
      'Correta: "obedecer" é VTI com preposição "a", formando crase antes de "as determinações".',
      'Errada: "implicar" no sentido de acarretar é VTD → "implicou ajustes" (sem "em").'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Quarteto de regência: Preferir X A Y; Assistir AO jogo; Visar AO cargo; Obedecer AO regulamento; Implicar X (sem "em").',
      flow: ['Ache o verbo da questão', 'Teste preposição exigida', 'Descarte "preferir do que" e "implicar em"'],
      why: 'Esses cinco verbos concentram a maioria das cobranças de regência verbal.'
    },
    sources: [{ title: 'INEP — Matriz de Língua Portuguesa', locator: 'Regência verbal padrão', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'pre-pt-012',
    topicId: 'pre-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Língua Portuguesa',
    topic: 'Pontuação e regência verbal/nominal',
    difficulty: 'hard',
    statement: 'Compare: (I) "Os guardas, que concluíram o curso de trânsito, atuarão na fiscalização viária." e (II) "Os guardas que concluíram o curso de trânsito atuarão na fiscalização viária." Quanto ao sentido produzido pela pontuação, é correto afirmar que:',
    options: [
      'Em I, as vírgulas indicam que todos os guardas concluíram o curso; em II, apenas parte deles concluiu.',
      'Em I, apenas alguns guardas concluíram o curso; em II, todos os guardas sem exceção concluíram.',
      'Ambas possuem exatamente o mesmo sentido, sendo as vírgulas facultativas em orações adjetivas.',
      'A frase II está incorreta por omitir a vírgula obrigatória antes do pronome relativo "que".',
      'Em I, há erro grave por separar o sujeito do predicado com duas vírgulas intercaladas.'
    ],
    answer: 0,
    explanation: 'Em I, a oração adjetiva está entre vírgulas — é **explicativa**, atribuindo a característica a todo o conjunto ("todos os guardas concluíram"). Em II, não há vírgulas — é **restritiva**, delimitando apenas o subgrupo que concluiu o curso.',
    stepByStep: [
      'Identifique a oração iniciada por "que concluíram o curso de trânsito".',
      'Com vírgulas (I) = adjetiva explicativa (generaliza: todos os guardas).',
      'Sem vírgulas (II) = adjetiva restritiva (seleciona só aqueles que concluíram).'
    ],
    whyWrong: [
      'Correta: resume exatamente a oposição semântica entre explicativa (todos) e restritiva (subconjunto).',
      'Errada: inverte os sentidos de I e II.',
      'Errada: as vírgulas mudam substancialmente o sentido; não são meramente facultativas.',
      'Errada: orações restritivas nunca levam vírgulas.',
      'Errada: duas vírgulas isolando oração explicativa intercalada entre sujeito e verbo são perfeitamente corretas.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Adjetiva COM vírgulas = Explicativa (TODOS). Adjetiva SEM vírgulas = Restritiva (APENAS ALGUNS).',
      flow: ['Veja se o trecho com "que" tem vírgulas', 'Com vírgulas = todos', 'Sem vírgulas = só uma parte'],
      why: 'A mudança de sentido entre restritiva e explicativa é questão clássica de interpretação + pontuação.'
    },
    sources: [{ title: 'INEP — Pontuação e Sentido', locator: 'Orações adjetivas explicativas e restritivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'pre-rlm-001',
    topicId: 'pre-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, negações e equivalências lógicas',
    difficulty: 'easy',
    statement: 'Qual é a negação lógica correta da proposição composta: "Se o guarda municipal patrulha a praça, então a iluminação pública funciona"?',
    options: [
      'Se o guarda municipal não patrulha a praça, então a iluminação pública não funciona.',
      'O guarda municipal patrulha a praça e a iluminação pública não funciona.',
      'O guarda municipal não patrulha a praça ou a iluminação pública funciona.',
      'Se a iluminação pública não funciona, então o guarda municipal não patrulha a praça.',
      'O guarda municipal não patrulha a praça e a iluminação pública não funciona.'
    ],
    answer: 1,
    explanation: 'A negação da condicional (P → Q) usa a regra do "MANÉ" (MANTÉM a primeira e NEGA a segunda com conectivo E): ~(P → Q) ≡ P ∧ ~Q. Portanto: "O guarda municipal patrulha a praça E a iluminação pública não funciona".',
    stepByStep: [
      'Identifique P ("o guarda patrulha a praça") e Q ("a iluminação funciona").',
      'Aplique a regra da negação de "Se P, então Q": mantenha P, troque "se... então" por "e", e negue Q.',
      'Resultado: "O guarda municipal patrulha a praça e a iluminação pública não funciona".'
    ],
    whyWrong: [
      'Errada: negar os dois lados mantendo "se... então" não é negação nem equivalência.',
      'Correta: aplica exatamente P ∧ ~Q.',
      'Errada: ~P ∨ Q é uma equivalência da condicional, não sua negação.',
      'Errada: ~Q → ~P é a contrapositiva (equivalente), não a negação.',
      'Errada: não se nega a primeira parte (P permanece verdadeira).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Para NEGAR "Se P, então Q", use o MANÉ: MAntém P + "e" + NEga Q. Nunca responda com outro "Se... então".',
      flow: ['Identifique P e Q', 'Mantenha P intacta', 'Conecte com E + negue Q'],
      why: 'A condicional só é falsa no caso V → F; logo, negar a condicional é afirmar exatamente esse caso.'
    },
    sources: [{ title: 'Khan Academy — Raciocínio Condicional e Equivalência Lógica', locator: 'Conditional statements and negation', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'pre-rlm-002',
    topicId: 'pre-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, negações e equivalências lógicas',
    difficulty: 'medium',
    statement: 'Uma afirmação logicamente EQUIVALENTE à frase "Se o motorista avançou o sinal vermelho, então cometeu infração gravíssima" é:',
    options: [
      'Se o motorista não avançou o sinal vermelho, então não cometeu infração gravíssima.',
      'Se o motorista cometeu infração gravíssima, então avançou o sinal vermelho.',
      'O motorista avançou o sinal vermelho e não cometeu infração gravíssima.',
      'Se o motorista não cometeu infração gravíssima, então não avançou o sinal vermelho.',
      'O motorista não avançou o sinal vermelho e não cometeu infração gravíssima.'
    ],
    answer: 3,
    explanation: 'A equivalência clássica da condicional P → Q é a contrapositiva (~Q → ~P): inverte-se a ordem das proposições e negam-se ambas. Assim: "Se não cometeu infração gravíssima, então não avançou o sinal vermelho".',
    stepByStep: [
      'Chame P = "avançou o sinal vermelho" e Q = "cometeu infração gravíssima".',
      'Para achar uma equivalente com "Se... então", inverta a ordem e negue os dois lados (~Q → ~P).',
      'Isso resulta em "Se não cometeu infração gravíssima, então não avançou o sinal vermelho".'
    ],
    whyWrong: [
      'Errada: ~P → ~Q sem inverter a ordem não equivale a P → Q.',
      'Errada: Q → P (recíproca) não é equivalente.',
      'Errada: P ∧ ~Q é a negação, não a equivalência.',
      'Correta: contrapositiva (~Q → ~P) possui exatamente a mesma tabela-verdade.',
      'Errada: conjunção não equivale à condicional.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Equivalência de P → Q tem 2 receitas: (1) Volta negando (~Q → ~P) ou (2) NEYMAR (Nega P + OU + Mantém Q).',
      flow: ['Procure se há opção com "Se... então"', 'Inverta as partes e negue ambas', 'Confira se bate com ~Q → ~P'],
      why: 'Contrapositiva preserva todos os valores-verdade da implicação original.'
    },
    sources: [{ title: 'Khan Academy — Raciocínio Condicional e Contrapositiva', locator: 'Contrapositive equivalence', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'pre-rlm-003',
    topicId: 'pre-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, negações e equivalências lógicas',
    difficulty: 'hard',
    statement: 'Qual é a negação lógica da proposição categórica: "Todos os agentes daquela equipe possuem CNH categoria AB e realizaram o curso de direção defensiva"?',
    options: [
      'Nenhum agente daquela equipe possui CNH categoria AB ou realizou o curso de direção defensiva.',
      'Todos os agentes daquela equipe não possuem CNH categoria AB e não realizaram o curso.',
      'Existe pelo menos um agente daquela equipe que não possui CNH categoria AB ou não realizou o curso de direção defensiva.',
      'Alguns agentes daquela equipe não possuem CNH categoria AB e não realizaram o curso de direção defensiva.',
      'Nenhum agente daquela equipe possui CNH categoria AB e nenhum realizou o curso.'
    ],
    answer: 2,
    explanation: 'Para negar o quantificador universal "Todo", usa-se o existencial ("Existe pelo menos um / Algum ... que não"). E, dentro da propriedade composta ("A e B"), aplica-se a Lei de De Morgan: ~(A ∧ B) ≡ ~A ∨ ~B (troca "e" por "ou" e nega ambos).',
    stepByStep: [
      'Negue o quantificador "Todos": vira "Existe pelo menos um ... que não".',
      'Negue a conjunção interna ("possuem CNH E realizaram curso") usando De Morgan: vira "não possui CNH OU não realizou o curso".',
      'Junte os dois passos: alternativa C.'
    ],
    whyWrong: [
      'Errada: a negação de "Todo" nunca é "Nenhum".',
      'Errada: "Todos ... não" equivale a "Nenhum", que é contrário, não contraditório.',
      'Correta: troca "Todos" por "Existe pelo menos um" e aplica De Morgan no "e" → "ou".',
      'Errada: manteve o conectivo "e" em vez de trocar para "ou".',
      'Errada: usa "Nenhum" e mantém o "e".'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Nunca negue "Todo" com "Nenhum"! "Todo" vira "Existe pelo menos um / Algum" + negação do predicado (e se tiver "E", vira "OU").',
      flow: ['Todo → Existe pelo menos um', 'E → OU (De Morgan)', 'Negue cada condição'],
      why: 'Basta 1 contraexemplo sem uma das exigências para derrubar a regra "Todos têm A e B".'
    },
    sources: [{ title: 'Khan Academy — Lógica e Quantificadores', locator: 'Quantifiers and De Morgan laws', url: 'https://www.khanacademy.org/test-prep/lsat-prep/xdf35b2883be7178a%3Alsat-prep-lessons/xdf35b2883be7178a%3Alsat-prep-logic-toolbox/a/logic-toolbox--article--conditional-reasoning-logical-equivalence' }]
  },
  {
    id: 'pre-rlm-004',
    topicId: 'pre-rlm-porcentagem',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Durante uma campanha educativa de trânsito, o número mensal de autuações em uma avenida caiu 20% em março e, sobre o novo patamar, sofreu novo recuo de 25% em abril. A redução percentual acumulada nos dois meses foi de:',
    options: [
      '45%',
      '40%',
      '35%',
      '50%',
      '30%'
    ],
    answer: 1,
    explanation: 'Reduções sucessivas não se somam; multiplicam-se os fatores sobre base 100: após −20% resta 80 (fator 0,80); após −25% sobre 80 resta 80 × 0,75 = 60. Logo, de 100 para 60 houve queda de 40%.',
    stepByStep: [
      'Suponha um valor inicial fácil, como 100 autuações.',
      'Em março (−20%): 100 − 20 = 80 autuações.',
      'Em abril (−25% sobre 80): um quarto de 80 é 20 → 80 − 20 = 60. Redução total: 100 − 60 = 40%.'
    ],
    whyWrong: [
      'Errada: somar 20% + 25% = 45% ignora que o segundo desconto incide sobre base menor.',
      'Correta: 0,80 × 0,75 = 0,60 → queda de 40%.',
      'Errada: erro de cálculo na segunda etapa.',
      'Errada: superestima a queda acumulada.',
      'Errada: subestima a redução acumulada.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Use base 100! 100 → tira 20% = 80 → tira 25% (1/4 de 80 = 20) = 60. De 100 para 60 = 40% de queda.',
      flow: ['Fixe base 100', 'Aplique o 1º desconto → 80', 'Aplique o 2º sobre 80 → 60 (40% off)'],
      why: 'Simular com 100 elimina decimais e evita a armadilha de somar porcentagens.'
    },
    sources: [{ title: 'Khan Academy — Taxas e Porcentagens Sucessivas', locator: 'Benchmark percentages', url: 'https://www.khanacademy.org/math/6th-grade-illustrative-math/unit-3-unit-rates-and-percentages/lesson-13-benchmark-percentages/v/common-percentages' }]
  },
  {
    id: 'pre-rlm-005',
    topicId: 'pre-rlm-porcentagem',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Em um depósito municipal há 84 coletes balísticos divididos entre os tamanhos M e G na razão de 3 para 4, respectivamente. Quantos coletes de tamanho G existem a mais que os de tamanho M?',
    options: [
      '10',
      '12',
      '14',
      '16',
      '18'
    ],
    answer: 1,
    explanation: 'Na razão 3:4, o total possui 3 + 4 = 7 partes iguais. Cada parte vale 84 ÷ 7 = 12 coletes. Como G tem 4 partes e M tem 3 partes, a diferença é de exatamente 1 parte = 12 coletes.',
    stepByStep: [
      'Some as partes da razão: 3 + 4 = 7 partes.',
      'Divida o total pela soma das partes: 84 ÷ 7 = 12 coletes por parte.',
      'Diferença entre G (4 partes) e M (3 partes) = 1 parte = 12 coletes.'
    ],
    whyWrong: [
      'Errada: não corresponde à divisão por 7.',
      'Correta: 84 ÷ 7 = 12 (48 de tamanho G contra 36 de tamanho M; diferença = 12).',
      'Errada: confundiu 14 com 1/6 de 84.',
      'Errada: valor incompatível com a razão 3:4.',
      'Errada: erro de multiplicação das partes.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Some as partes (3 + 4 = 7), ache 1 parte (84 ÷ 7 = 12) e já multiplique pela diferença das partes (4 − 3 = 1).',
      flow: ['Some 3 + 4 = 7', '84 ÷ 7 = 12 por parte', 'Diferença = 1 parte = 12'],
      why: 'Não precisa calcular 3×12 e 4×12 para depois subtrair quando pedem só a diferença.'
    },
    sources: [{ title: 'Khan Academy — Razões e Taxas Unitárias', locator: 'Ratios and unit rates', url: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates/a/rate-review' }]
  },
  {
    id: 'pre-rlm-006',
    topicId: 'pre-rlm-porcentagem',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'hard',
    statement: 'Seis guardas municipais, trabalhando no mesmo ritmo durante 5 horas por dia, concluem a catalogação de equipamentos em 8 dias. Quantos dias levarão 10 guardas, trabalhando 4 horas por dia, para realizar a mesma tarefa?',
    options: [
      '4 dias',
      '5 dias',
      '6 dias',
      '8 dias',
      '10 dias'
    ],
    answer: 2,
    explanation: 'O esforço total da tarefa é constante: 6 guardas × 5 h/dia × 8 dias = 240 guardas-hora. Com 10 guardas trabalhando 4 h/dia, produzem 40 guardas-hora por dia. Logo: 240 ÷ 40 = 6 dias.',
    stepByStep: [
      'Calcule o total de horas-homem da equipe inicial: 6 × 5 × 8 = 240 horas-homem.',
      'Calcule quanto a nova equipe entrega por dia: 10 × 4 = 40 horas-homem/dia.',
      'Divida o trabalho total pela entrega diária: 240 ÷ 40 = 6 dias.'
    ],
    whyWrong: [
      'Errada: resultaria se a nova carga fosse de 60 h/dia.',
      'Errada: erro ao ignorar a redução de 5h para 4h diárias.',
      'Correta: 240 ÷ (10 × 4) = 6 dias.',
      'Errada: ignorou o aumento no número de guardas.',
      'Errada: aplicou relação direta onde era inversa.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Na regra de três de trabalho, multiplique tudo da equipe 1 (6 × 5 × 8 = 240) e divida pelo produto conhecido da equipe 2 (10 × 4 = 40).',
      flow: ['Trabalho total = 6 × 5 × 8 = 240', 'Nova produção/dia = 10 × 4 = 40', 'Dias = 240 ÷ 40 = 6'],
      why: 'Usar a invariância do trabalho total evita errar setas diretas/inversas.'
    },
    sources: [{ title: 'OpenStax — Estratégia de Resolução Algébrica', locator: 'Work and rate problems', url: 'https://openstax.org/books/intermediate-algebra/pages/2-2-use-a-problem-solving-strategy' }]
  },
  {
    id: 'pre-rlm-007',
    topicId: 'pre-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Conjuntos, diagramas lógicos e probabilidade',
    difficulty: 'easy',
    statement: 'Em um pelotão com 50 guardas, 32 possuem habilitação para condução de viatura de emergência e 26 possuem curso de atendimento pré-hospitalar (APH). Sabendo que 6 guardas não têm nenhuma dessas duas qualificações, quantos possuem ambas?',
    options: [
      '8',
      '12',
      '14',
      '16',
      '18'
    ],
    answer: 2,
    explanation: 'Quem possui pelo menos uma qualificação são 50 − 6 = 44 guardas. Pela fórmula da união: 44 = 32 + 26 − x → 44 = 58 − x → x = 14 guardas com ambas.',
    stepByStep: [
      'Tire os 6 que não têm nenhuma do total: 50 − 6 = 44.',
      'Some os dois conjuntos: 32 + 26 = 58.',
      'O excedente sobre 44 é a interseção: 58 − 44 = 14.'
    ],
    whyWrong: [
      'Errada: não descontou corretamente os 6 externos.',
      'Errada: erro de subtração em 58 − 44.',
      'Correta: (32 + 26) − (50 − 6) = 14.',
      'Errada: somou indevidamente.',
      'Errada: ignorou os 6 fora dos dois conjuntos (58 − 50 = 8 ou 50 − 32 = 18).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Interseção = (Soma dos dois grupos) − (Total − Nenhum). Aqui: (32 + 26) − (50 − 6) = 58 − 44 = 14.',
      flow: ['Total ativo = 50 − 6 = 44', 'Soma dos grupos = 32 + 26 = 58', 'Interseção = 58 − 44 = 14'],
      why: 'O excesso na soma corresponde exatamente aos elementos contados duas vezes.'
    },
    sources: [{ title: 'OpenStax — Probabilidade e Conjuntos', locator: 'Addition rule and sets', url: 'https://openstax.org/books/prealgebra/pages/5-5-averages-and-probability' }]
  },
  {
    id: 'pre-rlm-008',
    topicId: 'pre-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Conjuntos, diagramas lógicos e probabilidade',
    difficulty: 'medium',
    statement: 'Em uma urna para sorteio de escala de plantão há 4 fichas azuis e 6 fichas verdes, todas idênticas ao tato. Sorteando-se duas fichas sucessivamente e SEM reposição, qual é a probabilidade de que pelo menos uma delas seja azul?',
    options: [
      '1/3',
      '2/3',
      '1/2',
      '3/5',
      '2/5'
    ],
    answer: 1,
    explanation: 'Para "pelo menos uma azul", é mais rápido calcular 1 − P(nenhuma azul), isto é, 1 − P(ambas verdes). P(1ª verde) = 6/10; P(2ª verde) = 5/9. Logo P(ambas verdes) = (6/10)×(5/9) = 30/90 = 1/3. Portanto, P(pelo menos uma azul) = 1 − 1/3 = 2/3.',
    stepByStep: [
      'Calcule a chance do evento contrário ("nenhuma azul" = duas verdes).',
      'Sem reposição: 6/10 na 1ª retirada × 5/9 na 2ª = 30/90 = 1/3.',
      'Subtraia de 1: 1 − 1/3 = 2/3.'
    ],
    whyWrong: [
      'Errada: 1/3 é a probabilidade de saírem duas verdes (o complemento).',
      'Correta: 1 − (6/10 × 5/9) = 1 − 1/3 = 2/3.',
      'Errada: erro ao ignorar a redução do total sem reposição.',
      'Errada: corresponde a 6/10 (uma retirada só).',
      'Errada: corresponde a 4/10 (uma retirada só).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Viu "pelo menos um"? Calcule 1 − P(nenhum). E sem reposição, diminua 1 do numerador e 1 do denominador na 2ª ficha.',
      flow: ['P(ambas verdes) = (6/10)×(5/9) = 1/3', 'Complemento = 1 − 1/3', 'Resultado = 2/3'],
      why: 'Evita somar 3 casos separados (azul-verde + verde-azul + azul-azul).'
    },
    sources: [{ title: 'OpenStax — Probabilidade', locator: 'Complement rule and sampling without replacement', url: 'https://openstax.org/books/prealgebra/pages/5-5-averages-and-probability' }]
  },
  {
    id: 'pre-tic-001',
    topicId: 'pre-tic-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Segurança da informação, ameaças e backups',
    difficulty: 'easy',
    statement: 'Um servidor público recebeu e-mail supostamente enviado pelo RH da prefeitura solicitando recadastramento urgente em um link encurtado idêntico ao portal oficial, onde pediu CPF e senha de rede. Essa técnica de ataque denomina-se:',
    options: [
      'Ransomware',
      'Phishing',
      'Firewall',
      'Defacement',
      'DoS (Negação de Serviço)'
    ],
    answer: 1,
    explanation: 'Phishing é o golpe de engenharia social que usa e-mails, SMS ou páginas falsas imitando instituições legítimas para enganar o usuário e capturar senhas, dados pessoais ou bancários.',
    stepByStep: [
      'Observe o método: mensagem fraudulenta imitando órgão confiável ("RH") + senso de urgência + link falso pedindo senha.',
      'Esse conjunto define o ataque de Phishing.',
      'Ransomware sequestra arquivos; Firewall é ferramenta de defesa; DoS derruba disponibilidade; Defacement picha páginas web.'
    ],
    whyWrong: [
      'Errada: ransomware criptografa arquivos e cobra resgate.',
      'Correta: phishing usa engodo/engenharia social para roubar credenciais.',
      'Errada: firewall é controle defensivo de tráfego de rede.',
      'Errada: defacement altera a aparência visual de um site invadido.',
      'Errada: DoS sobrecarrega um serviço para tirá-lo do ar.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Isca falsa (e-mail/SMS do banco ou RH) pedindo clique e senha = Phishing ("pescaria" de dados).',
      flow: ['Identifique mensagem falsa + urgência', 'Objetivo é roubar senha/dados', 'Marque Phishing'],
      why: 'Na cartilha do CERT.br, phishing é classificado como fraude/engenharia social.'
    },
    sources: [{ title: 'CERT.br — Cartilha de Segurança para Internet', locator: 'Golpes na Internet — Phishing', url: 'https://cartilha.cert.br/golpes/' }]
  },
  {
    id: 'pre-tic-002',
    topicId: 'pre-tic-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Segurança da informação, ameaças e backups',
    difficulty: 'medium',
    statement: 'No posto administrativo da Guarda, todos os computadores tiveram seus arquivos locais e uma pasta sincronizada em nuvem criptografados por um ransomware. Qual medida garante a recuperação íntegra dos documentos anteriores ao incidente?',
    options: [
      'Habilitar a navegação anônima nos navegadores da unidade.',
      'Restaurar a partir de backup offline ou com versionamento imutável isolado.',
      'Renomear a extensão dos arquivos criptografados para ".pdf" ou ".docx".',
      'Instalar um firewall após a infecção para descriptografar o disco rígido.',
      'Limpar os cookies e o histórico de navegação do sistema operacional.'
    ],
    answer: 1,
    explanation: 'Quando um ransomware atinge arquivos locais e pastas sincronizadas em tempo real, apenas um backup isolado (offline, desconectado da máquina infectada) ou histórico de versões protegido/imutável permite recuperar os arquivos limpos sem pagar resgate.',
    stepByStep: [
      'Entenda o efeito do ransomware: ele criptografa os arquivos e a sincronização em nuvem replica a versão criptografada.',
      'Renomear extensão ou instalar firewall depois não reverte criptografia.',
      'A única recuperação segura é restaurar cópia de segurança isolada (backup offline/versionado).'
    ],
    whyWrong: [
      'Errada: modo anônimo não tem relação com recuperação nem descriptografia de arquivos.',
      'Correta: backup offline ou versionamento isolado garante recuperação íntegra.',
      'Errada: alterar a extensão do nome não converte nem descriptografa o conteúdo do arquivo.',
      'Errada: firewall filtra tráfego de rede; não remove criptografia já aplicada.',
      'Errada: cookies não contêm arquivos de trabalho.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Sincronização em nuvem NÃO substitui backup isolado: se o PC infectar, a nuvem sincroniza os arquivos estragados (salvo se houver versionamento/backup offline).',
      flow: ['Ransomware = criptografia', 'Sincronização simples replica o estrago', 'Solução = backup offline / versionado'],
      why: 'O princípio da disponibilidade depende de cópias isoladas do ambiente de produção.'
    },
    sources: [{ title: 'CERT.br — Cartilha de Segurança para Internet', locator: 'Códigos Maliciosos (Ransomware) e Backup', url: 'https://cartilha.cert.br/malware/' }]
  },
  {
    id: 'pre-tic-003',
    topicId: 'pre-tic-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Segurança da informação, ameaças e backups',
    difficulty: 'medium',
    statement: 'Na segurança da informação, garantir que um boletim de ocorrência eletrônico não foi alterado indevidamente entre o envio pelo agente e o recebimento na central diz respeito diretamente ao princípio da:',
    options: [
      'Disponibilidade',
      'Integridade',
      'Confidencialidade',
      'Portabilidade',
      'Elasticidade'
    ],
    answer: 1,
    explanation: 'Integridade assegura que a informação não foi modificada ou corrompida de forma não autorizada durante o armazenamento ou transmissão. Confidencialidade restringe quem lê; Disponibilidade garante o acesso quando necessário.',
    stepByStep: [
      'Associe cada palavra-chave da tríade CID:',
      'Confidencialidade = sigilo (só autorizados leem). Integridade = dado exato, sem adulteração. Disponibilidade = sistema acessível no momento do uso.',
      'Como o enunciado fala em "não foi alterado indevidamente", trata-se de Integridade.'
    ],
    whyWrong: [
      'Errada: disponibilidade refere-se a estar acessível/no ar quando necessário.',
      'Correta: integridade protege contra alteração ou corrupção indevida.',
      'Errada: confidencialidade impede leitura por pessoas não autorizadas.',
      'Errada: portabilidade não integra a tríade clássica de segurança.',
      'Errada: elasticidade é conceito de computação em nuvem, não desse princípio.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Tríade CID: Sigilo = Confidencialidade | Sem alteração = Integridade | Sempre acessível = Disponibilidade.',
      flow: ['Leia a ação protegida', '"Não alterado" = Integridade', 'Confirme sem confundir com sigilo'],
      why: 'Confundir integridade com confidencialidade é o erro mais comum em provas de TIC.'
    },
    sources: [{ title: 'CERT.br — Conceitos de Segurança', locator: 'Princípios básicos', url: 'https://cartilha.cert.br/conceitos/' }]
  },
  {
    id: 'pre-tic-004',
    topicId: 'pre-tic-office',
    canonicalTopicId: 'tic-planilhas-editores',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Editores de texto, planilhas e atalhos',
    difficulty: 'easy',
    statement: 'Em uma planilha do Excel ou LibreOffice Calc, a coluna A registra o tipo de ocorrência (A2:A50) e a fórmula digitada na célula C2 é `=CONT.SE(A2:A50;"Trânsito")`. O resultado retornado por essa fórmula indica:',
    options: [
      'A soma dos valores numéricos associados às linhas de "Trânsito".',
      'A quantidade de células no intervalo A2:A50 que contêm exatamente o texto "Trânsito".',
      'A média aritmética das ocorrências listadas de A2 até A50.',
      'A concatenação de todos os registros que começam com a palavra "Trânsito".',
      'A filtragem visual da tabela ocultando todas as linhas diferentes de "Trânsito".'
    ],
    answer: 1,
    explanation: 'A função `CONT.SE(intervalo; critério)` conta quantas células dentro do intervalo especificado atendem ao critério informado — no caso, quantas células entre A2 e A50 têm o texto "Trânsito".',
    stepByStep: [
      'Separe o nome da função: CONT = contar; SE = com condição.',
      'Identifique o intervalo (`A2:A50`) e o critério (`"Trânsito"`).',
      'Conclua que ela retorna uma contagem numérica de células, não soma nem filtro visual.'
    ],
    whyWrong: [
      'Errada: somar sob condição seria `SOMASE`, não `CONT.SE`.',
      'Correta: `CONT.SE` conta ocorrências que atendem ao critério.',
      'Errada: média sob condição seria `MÉDIASE`.',
      'Errada: `CONT.SE` retorna número inteiro, não texto concatenado.',
      'Errada: fórmulas calculam valores em células; não aplicam autofiltro visual.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Olhe o prefixo: CONT.SE = conta quantas; SOMASE = soma valores; MÉDIASE = faz média.',
      flow: ['Leia o prefixo CONT', 'Veja que não há intervalo de soma', 'Marque contagem de células'],
      why: 'O nome da função já entrega a operação matemática executada.'
    },
    sources: [{ title: 'Microsoft Support — Documentação do Excel', locator: 'Função CONT.SE', url: 'https://support.microsoft.com/pt-br/office/cont-se-fun%C3%A7%C3%A3o-cont-se-e0de10c6-f885-4e71-abb4-1f464816df34' }]
  },
  {
    id: 'pre-tic-005',
    topicId: 'pre-tic-office',
    canonicalTopicId: 'tic-planilhas-editores',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Editores de texto, planilhas e atalhos',
    difficulty: 'medium',
    statement: 'Na célula C2 de uma planilha está a fórmula `=B2*$D$1`. Ao copiar (Ctrl+C) a célula C2 e colar (Ctrl+V) na célula C5, a fórmula resultante em C5 será:',
    options: [
      '=B5*$D$4',
      '=B2*$D$1',
      '=B5*$D$1',
      '=E5*$D$1',
      '=B5*$D1'
    ],
    answer: 2,
    explanation: 'Ao copiar 3 linhas para baixo (da linha 2 para a 5, mesma coluna C), a referência relativa `B2` desloca 3 linhas e vira `B5`. Já `$D$1` possui cifrão na coluna (`$D`) e na linha (`$1`), permanecendo travada em `$D$1`.',
    stepByStep: [
      'Observe o deslocamento: de C2 para C5 são 0 colunas e +3 linhas.',
      'Aplique +3 linhas na parte sem cifrão (`B2` → `B5`).',
      'Mantenha intacto o que tem cifrão (`$D$1` → `$D$1`). Resultado: `=B5*$D$1`.'
    ],
    whyWrong: [
      'Errada: o `$1` trava a linha 1, impedindo que vire `$4`.',
      'Errada: `B2` é relativa e precisa atualizar ao descer de linha.',
      'Correta: `B2` atualiza para `B5` e `$D$1` permanece absoluta.',
      'Errada: não houve deslocamento de coluna (continuou na coluna C).',
      'Errada: o cifrão antes do 1 não desaparece ao copiar.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'O cifrão ($) é um cadeado: o que está logo depois dele NÃO muda ao copiar. Sem cadeado = muda conforme linhas/colunas copiadas.',
      flow: ['Conte quantas linhas/colunas andou (+3 linhas)', 'Atualize o que NÃO tem $ (B2→B5)', 'Repita igual o que tem $ ($D$1)'],
      why: 'Referência mista e absoluta funciona mecanicamente pelo mesmo princípio em Excel e Calc.'
    },
    sources: [{ title: 'Microsoft Support — Excel', locator: 'Referências relativas e absolutas', url: 'https://support.microsoft.com/pt-br/excel' }]
  },
  {
    id: 'pre-tic-006',
    topicId: 'pre-tic-office',
    canonicalTopicId: 'tic-planilhas-editores',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Editores de texto, planilhas e atalhos',
    difficulty: 'medium',
    statement: 'Considerando as células A1=10, A2=20, A3=30 e B1=40 em uma planilha eletrônica em português, qual valor será exibido pela fórmula `=SOMA(A1:A3;B1)`?',
    options: [
      '40',
      '50',
      '70',
      '100',
      'Erro de sintaxe (#VALOR!)'
    ],
    answer: 3,
    explanation: 'Os dois-pontos (`A1:A3`) indicam intervalo contínuo (10 + 20 + 30 = 60). O ponto-e-vírgula (`;`) separa o próximo argumento (`B1` = 40). Assim, a soma total é 60 + 40 = 100.',
    stepByStep: [
      'Resolva `A1:A3`: pega A1, A2 e A3 → 10 + 20 + 30 = 60.',
      'Interprete `;B1`: inclui também a célula B1 (= 40).',
      'Some os resultados: 60 + 40 = 100.'
    ],
    whyWrong: [
      'Errada: somou apenas A1 + A3 (ou só B1).',
      'Errada: somou apenas A1 + B1 (10 + 40 = 50), ignorando A2 e A3.',
      'Errada: somou A1 + A2 + B1, esquecendo A3.',
      'Correta: (10 + 20 + 30) + 40 = 100.',
      'Errada: a sintaxe com `:` e `;` é perfeitamente válida no Excel e Calc em português.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Dois-pontos (:) = "ATÉ" (pega tudo no meio). Ponto-e-vírgula (;) = "E" (pega só as citadas).',
      flow: ['A1:A3 = A1, A2, A3 (60)', ';B1 = + B1 (40)', 'Total = 100'],
      why: 'Bancas adoram testar se o candidato confunde `:` com `;`.'
    },
    sources: [{ title: 'Microsoft Support — Excel', locator: 'Função SOMA e operadores de referência', url: 'https://support.microsoft.com/pt-br/excel' }]
  },
  {
    id: 'pre-tic-007',
    topicId: 'pre-tic-redes',
    canonicalTopicId: 'tic-redes-sistemas',
    layer: 'base',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Redes, navegação web e sistemas operacionais',
    difficulty: 'easy',
    statement: 'Ao acessar o sistema interno da prefeitura pelo navegador, o agente percebe o cadeado e o prefixo `https://` na barra de endereço. Esse protocolo garante diretamente que:',
    options: [
      'O site visitado é 100% verdadeiro e livre de golpes de engenharia social.',
      'Os dados trafegados entre o navegador e o servidor são criptografados em trânsito.',
      'O computador do usuário está protegido contra qualquer vírus baixado de anexos.',
      'O endereço IP do usuário ficará invisível para o provedor de internet.',
      'Os arquivos salvos na área de trabalho não poderão ser apagados acidentalmente.'
    ],
    answer: 1,
    explanation: 'O HTTPS (HTTP sobre TLS/SSL) garante criptografia, integridade e autenticação do domínio durante o tráfego entre cliente e servidor. Porém, golpistas também podem registrar domínios parecidos com certificado HTTPS válido — o cadeado não garante idoneidade.',
    stepByStep: [
      'Lembre que HTTPS = HTTP + camada de criptografia TLS.',
      'Ele protege a comunicação em trânsito (entre navegador e servidor) contra interceptação.',
      'Descarte exageros absolutos ("100% livre de golpes", "protege contra qualquer vírus").'
    ],
    whyWrong: [
      'Errada: sites fraudulentos de phishing frequentemente usam HTTPS válido.',
      'Correta: HTTPS criptografa os dados trafegados entre navegador e servidor.',
      'Errada: HTTPS não substitui antivírus nem impede execução de malware local.',
      'Errada: o provedor de internet continua vendo a conexão ao IP/domínio de destino.',
      'Errada: protocolo web não protege arquivos locais contra exclusão.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Cadeado HTTPS = túnel criptografado até o servidor. NÃO significa "site honesto" nem "PC imune a vírus".',
      flow: ['HTTPS = criptografia em trânsito', 'Elimine promessas absolutas', 'Marque proteção do tráfego'],
      why: 'É comum usar a falácia "tem cadeado, então é seguro contra golpe" como distrator.'
    },
    sources: [{ title: 'CERT.br — Cartilha de Segurança', locator: 'Uso seguro da Internet — HTTPS', url: 'https://cartilha.cert.br/uso-seguro/' }]
  },
  {
    id: 'pre-tic-008',
    topicId: 'pre-tic-redes',
    canonicalTopicId: 'tic-redes-sistemas',
    layer: 'banca',
    roles: ['gcm-geral'],
    subject: 'Tecnologia da Informação e Comunicação',
    topic: 'Redes, navegação web e sistemas operacionais',
    difficulty: 'medium',
    statement: 'Ao digitar `https://portal.parnaiba.pi.gov.br` no navegador, qual serviço de rede é responsável por converter esse nome de domínio no endereço IP numérico do servidor correspondente?',
    options: [
      'DHCP',
      'DNS',
      'SMTP',
      'FTP',
      'POP3'
    ],
    answer: 1,
    explanation: 'O DNS (Domain Name System) funciona como a "lista telefônica" da internet, traduzindo nomes de domínio legíveis por humanos em endereços IP numéricos usados no roteamento.',
    stepByStep: [
      'Associe os principais protocolos de rede às suas funções:',
      'DNS = traduz nome ↔ IP; DHCP = distribui IPs automaticamente na rede local; SMTP/POP3 = e-mail; FTP = transferência de arquivos.',
      'Portanto, conversão de domínio em IP = DNS.'
    ],
    whyWrong: [
      'Errada: DHCP atribui automaticamente endereço IP aos dispositivos na rede local.',
      'Correta: DNS resolve nomes de domínio em endereços IP.',
      'Errada: SMTP é protocolo de envio de e-mails.',
      'Errada: FTP destina-se à transferência de arquivos.',
      'Errada: POP3 é protocolo de recebimento de e-mails.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'DNS = Nome → IP ("Dicionário de Nomes"). DHCP = entrega IP automático na rede.',
      flow: ['Comando pede: nome → IP', 'Lembre: DNS (Domain Name System)', 'Descarte protocolos de e-mail (SMTP/POP3)'],
      why: 'A confusão entre DNS e DHCP aparece em praticamente toda prova de TIC.'
    },
    sources: [{ title: 'CERT.br — Redes e Protocolos', locator: 'Mecanismos e protocolos da Internet', url: 'https://cartilha.cert.br/redes/' }]
  }
];
