export const LOTE2_PT_A = [
  {
    id: 'phb-pt-017',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'easy',
    statement: 'Leia o período: "Como as ruas do centro estavam alagadas após a chuva intensa, a equipe desviou o tráfego pelas vias adjacentes." A conjunção "Como", nesse contexto, introduz ideia de:',
    options: ['Comparação', 'Causa', 'Conformidade', 'Concessão', 'Finalidade'],
    answer: 1,
    explanation: 'Quando "como" inicia o período equivalendo a "já que / visto que / porque", exerce valor **causal** (o alagamento foi a causa do desvio do tráfego).',
    stepByStep: ['Substitua "Como" por "Já que / Visto que": "Já que as ruas estavam alagadas, a equipe desviou...".', 'Como manteve exatamente o sentido, trata-se de oração subordinada adverbial causal.'],
    whyWrong: [
      'Errada: comparação compara dois seres/qualidades ("rápido como um raio").',
      'Correta: "como" anteposto = "visto que / já que" (causa).',
      'Errada: conformidade equivale a "conforme / segundo".',
      'Errada: concessão equivale a "embora / ainda que".',
      'Errada: finalidade equivale a "para que".'
    ],
    shortcut: { type: 'EXATO', text: '"Como" no INÍCIO da frase = CAUSA ("Já que / Visto que")!', flow: ['Como no início = Já que', 'Valor causal'], why: 'Posição inicial quase sempre revela o valor causal de "como".' },
    sources: [{ title: 'INEP — Matriz de Coesão e Compreensão Textual', locator: 'Relações lógico-discursivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-018',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os guardas realizaram dezenas de orientações educativas; a comunidade, contudo, ainda precisa colaborar no respeito às faixas", o conectivo "contudo" pode ser substituído, sem prejuízo de sentido, por:',
    options: ['Porquanto', 'Entretanto', 'Portanto', 'Outrossim', 'Por conseguinte'],
    answer: 1,
    explanation: '"Contudo" é conjunção coordenativa adversativa (contraste/ressalva). "Entretanto" pertence exatamente ao mesmo grupo adversativo (= mas, porém, todavia).',
    stepByStep: ['Identifique o valor de "contudo": oposição/contraste.', 'Entre as opções, apenas "Entretanto" é adversativa.'],
    whyWrong: [
      'Errada: "porquanto" significa "porque" (explicativa/causal).',
      'Correta: "entretanto" é sinônimo adversativo de "contudo".',
      'Errada: "portanto" é conclusiva.',
      'Errada: "outrossim" é aditiva (= além disso).',
      'Errada: "por conseguinte" é conclusiva.'
    ],
    shortcut: { type: 'EXATO', text: 'Adversativas (mas, porém, contudo, todavia, entretanto, no entanto) são intercambiáveis entre si.', flow: ['Contudo = contraste', 'Sinônimo = Entretanto'], why: 'Grupo fechado das adversativas.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Conjunções adversativas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-019',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Leia: "Em vez de punir apenas no papel, a gestão prefere educar no dia a dia; o resultado dessa prática aparece na redução de acidentes." A figura de linguagem presente na oposição entre "punir" e "educar" ou em construções como "claro e escuro" denomina-se:',
    options: ['Antítese', 'Metonímia', 'Eufemismo', 'Catacrese', 'Sinestesia'],
    answer: 0,
    explanation: 'A **antítese** consiste na aproximação de palavras ou ideias de sentidos opostos (como *punir* × *educar*, *claro* × *escuro*, *vida* × *morte*) para realçar o contraste.',
    stepByStep: ['Identifique termos de sentidos contrários próximos na mesma frase → Antítese.'],
    whyWrong: [
      'Correta: aproximação de ideias opostas = antítese.',
      'Errada: metonímia substitui por contiguidade (ex.: ler Machado de Assis = ler a obra dele).',
      'Errada: eufemismo suaviza expressão desagradável.',
      'Errada: catacrese é metáfora desgastada por falta de termo próprio ("braço da cadeira").',
      'Errada: sinestesia mistura sentidos sensoriais diferentes ("cheiro doce").'
    ],
    shortcut: { type: 'EXATO', text: 'Ideias OPOSTAS lado a lado (sem contradição lógica absurda) = Antítese! (Se for contradição absurda na mesma coisa, ex. "fogo frio", é Paradoxo).', flow: ['Oposição clara = Antítese'], why: 'Figura recorrente em provas.' },
    sources: [{ title: 'INEP — Língua Portuguesa', locator: 'Figuras de linguagem', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-020',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "O agente pediu ao motorista que apresentasse o documento, mas **ele** não **o** encontrou no porta-luvas", os pronomes destacados retomam, respectivamente:',
    options: [
      'O agente / o porta-luvas.',
      'O motorista / o documento.',
      'O agente / o documento.',
      'O motorista / o agente.',
      'O documento / o motorista.'
    ],
    answer: 1,
    explanation: 'Pelo sentido lógico do contexto (coesão referencial), quem procura no porta-luvas é o **motorista** ("ele") e o objeto procurado que deveria ser apresentado é o **documento** ("o").',
    stepByStep: ['Substitua os pronomes pelos referentes lógicos: "mas [o motorista] não encontrou [o documento] no porta-luvas".'],
    whyWrong: [
      'Errada: não faz sentido o agente procurar o porta-luvas.',
      'Correta: "ele" retoma motorista e "o" retoma documento.',
      'Errada: quem não encontrou no próprio carro foi o motorista.',
      'Errada: o objeto direto "o" não retoma o agente.',
      'Errada: inverte sujeito e objeto.'
    ],
    shortcut: { type: 'EXATO', text: 'Substitua o pronome pelo substantivo dentro da oração e leia em voz mental para confirmar.', flow: ['"ele" = motorista', '"o" = documento'], why: 'Checagem rápida de coesão referencial.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Coesão pronominal', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-021',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'hard',
    statement: 'Leia: "O servidor deixou este mundo após décadas de dedicação exemplar à segurança comunitária." A expressão "deixou este mundo" (em lugar de "morreu") exemplifica qual figura de linguagem?',
    options: ['Hipérbole', 'Eufemismo', 'Ironia', 'Gradação', 'Personificação'],
    answer: 1,
    explanation: 'O **eufemismo** consiste em suavizar uma expressão considerada dura, triste ou chocante (como substituir "morreu" por "deixou este mundo", "partiu" ou "descansou").',
    stepByStep: ['Suavização de ideia desagradável/triste = Eufemismo.'],
    whyWrong: [
      'Errada: hipérbole é exagero intencional.',
      'Correta: suavizar a palavra "morreu" = eufemismo.',
      'Errada: ironia diz o contrário do que se pensa para criticar.',
      'Errada: gradação apresenta ideias em progressão crescente ou decrescente.',
      'Errada: personificação atribui ações humanas a seres inanimados.'
    ],
    shortcut: { type: 'EXATO', text: 'Suavizou palavra pesada (morte, demissão, roubo)? = EUFEMISMO.', flow: ['"Deixou este mundo" = suavização', 'Eufemismo'], why: 'Definição clássica de eufemismo.' },
    sources: [{ title: 'INEP — Língua Portuguesa', locator: 'Figuras de pensamento', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-022',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os guardas preservaram o patrimônio público, **visto que** a prevenção evita prejuízos maiores ao município", a locução destacada exerce valor semântico de:',
    options: ['Condição', 'Concessão', 'Causa / Explicação', 'Finalidade', 'Proporção'],
    answer: 2,
    explanation: '"Visto que" (assim como *já que*, *uma vez que*, *dado que*, *porque*) introduz uma justificativa/motivo ou causa para o que foi afirmado na oração principal.',
    stepByStep: ['Troque "visto que" por "porque" ou "já que": mantém o sentido exato de causa/razão.'],
    whyWrong: [
      'Errada: condição usaria "caso", "desde que".',
      'Errada: concessão usaria "embora", "conquanto".',
      'Correta: "visto que" tem valor causal/explicativo.',
      'Errada: finalidade usaria "para que", "a fim de que".',
      'Errada: proporção usaria "à medida que".'
    ],
    shortcut: { type: 'EXATO', text: 'Visto que / Já que / Uma vez que = CAUSA.', flow: ['Visto que = porque/já que'], why: 'Locução conjuntiva causal padrão.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Conectivos causais', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-023',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'hard',
    statement: 'Assinale a opção em que a oração reduzida de gerúndio "Agindo com firmeza e respeito, a equipe conquistou a confiança do bairro" foi desenvolvida corretamente preservando o sentido de **modo/causa** ou **condição** mais coerente sem erro gramatical:',
    options: [
      'Quando agiu com firmeza e respeito, ou seja, porque agiu com firmeza e respeito, a equipe conquistou a confiança do bairro.',
      'Embora agisse com firmeza e respeito, a equipe conquistou a confiança do bairro.',
      'Caso agirá com firmeza e respeito, a equipe conquistou a confiança do bairro.',
      'À medida que agiu, portanto conquistou a confiança do bairro.',
      'Para que agisse com firmeza, conquistando a confiança do bairro.'
    ],
    answer: 0,
    explanation: 'A oração reduzida "Agindo com firmeza..." tem o mesmo tempo pretérito da principal ("conquistou") e expressa causa/tempo (foi por agir / quando agiu assim que conquistou). "Embora" (B) cria contraste incoerente; "Caso agirá" (C) tem erro de modo verbal (exigiria subjuntivo); D usa dois conectivos conflitantes; E perde o verbo principal.',
    stepByStep: ['Desenvolva o gerúndio mantendo o tempo verbal compatível com "conquistou" (pretérito) e a relação lógica coerente (tempo/causa).'],
    whyWrong: [
      'Correta: mantém coerência lógica e correção verbal.',
      'Errada: "embora" inverte para concessão sem sentido lógico.',
      'Errada: "caso" exige futuro/imperfeito do subjuntivo, nunca futuro do presente ("agirá").',
      'Errada: "à medida que... portanto" mistura subordinada com coordenativa quebrando o período.',
      'Errada: falta oração principal com verbo finito.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Desenvolver oração reduzida: 1) Mantenha a relação lógica coerente; 2) Cheque se "caso/se/embora" está com o verbo no SUBJUNTIVO!', flow: ['Teste coerência lógica + modo verbal'], why: 'Questão típica de reescrita e desenvolvimento de orações.' },
    sources: [{ title: 'INEP — Matriz de Coesão', locator: 'Desenvolvimento de orações reduzidas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-024',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os moradores leram todo o **Estatuto** para conhecer seus direitos", o emprego de "Estatuto" (documento impresso/texto) ou dizer "a **cidade** inteira comemorou o aniversário de Parnaíba" (o lugar pelos habitantes) exemplifica, no segundo caso, a figura denominada:',
    options: ['Metonímia', 'Onomatopeia', 'Aliteração', 'Anacoluto', 'Pleonasmo'],
    answer: 0,
    explanation: 'Dizer "a cidade inteira comemorou" (substituindo os moradores pelo nome do lugar onde vivem) é um exemplo clássico de **metonímia** (substituição de um termo por outro com o qual mantém relação de proximidade/contiguidade: continente pelo conteúdo, lugar pelos habitantes, autor pela obra).',
    stepByStep: ['Lugar pelos habitantes ("a cidade comemorou") = Metonímia.'],
    whyWrong: [
      'Correta: metonímia por substituição lógica (continente/lugar pelos moradores).',
      'Errada: onomatopeia imita sons.',
      'Errada: aliteração repete consoantes.',
      'Errada: anacoluto é quebra da estrutura sintática.',
      'Errada: pleonasmo é repetição de ideia.'
    ],
    shortcut: { type: 'EXATO', text: 'Substituição lógica real (autor pela obra, marca pelo produto, lugar pelos moradores, parte pelo todo) = METONÍMIA.', flow: ['"A cidade comemorou" = moradores', 'Metonímia'], why: 'Conceito clássico de metonímia.' },
    sources: [{ title: 'INEP — Língua Portuguesa', locator: 'Figuras de palavras — Metonímia', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-025',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que TODAS as palavras são acentuadas por serem **oxítonas** (ou monossílabos tônicos equivalentes dentro das regras oficiais, sendo aqui todas oxítonas polissílabas):',
    options: [
      'Parabéns, também, café, cipó.',
      'Lápis, táxi, vírus, júri.',
      'Médico, rápido, código, trânsito.',
      'Árvore, sofás, pêssego, fácil.',
      'Saúde, país, baú, juízo.'
    ],
    answer: 0,
    explanation: '**Pa-ra-béns**, **tam-bém**, **ca-fé** e **ci-pó** têm a última sílaba tônica e terminam em -ém/-ens, -e e -o, sendo acentuadas pela regra das **oxítonas** (terminadas em a, e, o, em/ens). Em B são paroxítonas; em C proparoxítonas; em D mistura proparoxítona/oxítona/paroxítona; em E há hiatos.',
    stepByStep: ['Separe as sílabas e ache a tônica na última sílaba (oxítona): pa-ra-BÉNS, tam-BÉM, ca-FÉ, ci-PÓ.'],
    whyWrong: [
      'Correta: todas as quatro são oxítonas terminadas em em/ens, e, o.',
      'Errada: lápis, táxi, vírus e júri são paroxítonas.',
      'Errada: médico, rápido, código e trânsito são proparoxítonas.',
      'Errada: mistura proparoxítona (árvore/pêssego), oxítona (sofás) e paroxítona (fácil).',
      'Errada: saúde, país, baú e juízo acentuam-se pela regra do hiato (i/u tônico).'
    ],
    shortcut: { type: 'EXATO', text: 'Oxítonas acentuadas terminam em: A(s), E(s), O(s), EM/ENS.', flow: ['Última sílaba forte + A/E/O/EM', 'Marque letra A'], why: 'Regra fundamental das oxítonas.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Acentuação das oxítonas', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-026',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Segundo o Novo Acordo Ortográfico, assinale a alternativa em que o uso do **hífen** está inteiramente CORRETO:',
    options: [
      'Auto-escola, infra-estrutura, micro-ondas.',
      'Autoescola, infraestrutura, micro-ondas.',
      'Auto-escola, infraestrutura, microondas.',
      'Autoescola, infra-estrutura, microondas.',
      'Anti-social, super-homem, co-autor.'
    ],
    answer: 1,
    explanation: 'Pelo Novo Acordo Ortográfico: 1) Vogais **diferentes** se juntam sem hífen (**autoescola**, **infraestrutura**); 2) Vogais **iguais** exigem hífen (**micro-ondas**, anti-inflamatório); 3) Prefixo terminado em vogal + R/S dobra a consoante (**antissocial**, nunca anti-social); 4) H após prefixo mantém hífen (**super-homem**); 5) Prefixo **co-** nunca usa hífen (**coautor**).',
    stepByStep: ['Regra dos prefixos no Novo Acordo:', 'Iguais = separa com hífen (micro-ondas).', 'Diferentes = junta tudo (autoescola, infraestrutura).'],
    whyWrong: [
      'Errada: "autoescola" e "infraestrutura" não têm mais hífen (vogais diferentes).',
      'Correta: junta vogais diferentes (autoescola, infraestrutura) e separa iguais (micro-ondas).',
      'Errada: "micro-ondas" tem hífen (o + o) e "autoescola" não tem.',
      'Errada: "infraestrutura" não tem hífen e "micro-ondas" tem.',
      'Errada: o correto é "antissocial" e "coautor".'
    ],
    shortcut: { type: 'EXATO', text: 'Hífen nos prefixos: Os OPOSTOS se atraem (vogais diferentes = junta! autoescola); Os IGUAIS se repelem (vogais iguais = hífen! micro-ondas)!', flow: ['Diferentes = junta', 'Iguais = hífen'], why: 'Macete imbatível do Novo Acordo Ortográfico.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Emprego do hífen', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-027',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a opção em que o acento diferencial foi empregado corretamente conforme o Acordo Ortográfico vigente:',
    options: [
      'Ele pôde comparecer ontem, mas hoje não pode ir ao plantão.',
      'O agente pára o trânsito sempre que há travessia escolar.',
      'Os guardas têm de conferir o pêlo do cão farejador.',
      'Ela vem ao posto, e eles também vem de manhã.',
      'O motorista mantêm a atenção na pista molhada.'
    ],
    answer: 0,
    explanation: 'O Novo Acordo manteve o acento diferencial obrigatório em **pôde** (pretérito perfeito do indicativo) vs **pode** (presente), e em **pôr** (verbo) vs **por** (preposição), além da distinção de número **tem/têm** e **vem/vêm** (e derivados: **mantém/mantêm**). Aboliu os acentos de *para* (verbo) e *pelo* (substantivo).',
    stepByStep: ['Pôde (passado) vs Pode (presente) = MANTIDO!', 'Pára e pêlo = ABOLIDOS!', 'Eles vêm (plural com circunflexo) / Ele mantém (singular com agudo).'],
    whyWrong: [
      'Correta: "pôde" (passado) e "pode" (presente) mantêm o acento diferencial.',
      'Errada: "para" (verbo parar) perdeu o acento diferencial.',
      'Errada: "pelo" perdeu o acento diferencial.',
      'Errada: no plural ("eles"), deve ser "vêm" com acento circunflexo.',
      'Errada: no singular ("O motorista"), "mantém" leva acento agudo (circunflexo é só no plural "eles mantêm").'
    ],
    shortcut: { type: 'EXATO', text: 'Acentos diferenciais que SOBRARAM: pôde (passado), pôr (verbo), tem/têm, vem/vêm (e derivados: mantém/mantêm). Pára e pêlo perderam!', flow: ['pôde/pode e pôr/por mantidos', 'Plural: têm, vêm, mantêm'], why: 'Lista fechada de acentos diferenciais vigentes.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Acento diferencial', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-028',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'hard',
    statement: 'Considerando as regras vigentes da ortografia oficial da Língua Portuguesa, assinale a única alternativa em que há erro de grafia:',
    options: [
      'Exceção, privilégio, paralisação.',
      'Beneficência, empecilho, pesquisa.',
      'Analisar, improvisar, conscientização.',
      'Privilégio, excessão, paralização.',
      'Adivinhar, entretido, reivindicar.'
    ],
    answer: 3,
    explanation: 'Na alternativa D há dois erros clássicos de ortografia: o correto é **exceção** (com Ç, nunca "excessão") e **paralisação** (com S, pois deriva de *paralisia*, nunca com Z).',
    stepByStep: ['"Exceção" escreve-se com C/Ç.', '"Paralisação" vem de paralisia (com S) → paralisar/paralisação.'],
    whyWrong: [
      'Errada: todas grafadas corretamente.',
      'Errada: todas grafadas corretamente ("empecilho" é com E, "beneficência" sem i extra).',
      'Errada: analisar/improvisar têm S no radical (análise, improviso).',
      'Correta (contém erro): "excessão" e "paralização" estão grafadas incorretamente.',
      'Errada: adivinhar (sem D mudo), entretido (não "intertido"), reivindicar (sem N antes do D) estão corretas.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Campeãs de erro ortográfico: Exceção (Ç) | Paralisação (S) | Analisar (S) | Privilégio (I) | Beneficente (sem I).', flow: ['Achou "excessão" e "paralização"?', 'Estão erradas!'], why: 'Palavras que aparecem constantemente em questões de ortografia.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Ortografia oficial', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-029',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Quanto ao emprego de **há** (verbo haver) e **a** (preposição) na indicação de tempo, assinale a frase CORRETA:',
    options: [
      'O edital foi publicado a duas semanas, e a prova acontecerá há quatro meses.',
      'O edital foi publicado há duas semanas, e a prova acontecerá daqui a quatro meses.',
      'Fazem duas semanas que as inscrições abriram, há contar de segunda.',
      'A cerimônia ocorreu a três dias atrás na prefeitura.',
      'Estamos há poucos metros do cruzamento principal.'
    ],
    answer: 1,
    explanation: 'Usa-se **há** (verbo haver) para tempo **passado/decorrido** (= faz), e **a** (preposição) para tempo **futuro** ou distância espacial ("daqui a quatro meses", "a poucos metros"). Além disso, não se deve usar "há... atrás" juntos (pleonasmo vicioso).',
    stepByStep: ['Passado = HÁ (= faz).', 'Futuro ou distância = A ("daqui a 4 meses", "a poucos metros").'],
    whyWrong: [
      'Errada: inverteu passado ("há") com futuro ("a").',
      'Correta: passado ("há duas semanas") e futuro ("daqui a quatro meses").',
      'Errada: "Faz" (singular) e "a contar de" (preposição antes de verbo).',
      'Errada: "a" (errado para passado) + "atrás" (redundante se fosse com "há").',
      'Errada: distância espacial usa preposição "a" ("a poucos metros"), nunca "há".'
    ],
    shortcut: { type: 'EXATO', text: 'Tempo PASSADO = HÁ (troque por "faz"). Tempo FUTURO ou DISTÂNCIA = A! Nunca use "há... atrás" juntos.', flow: ['Passado → HÁ', 'Futuro / Distância → A'], why: 'Regra simples de uso de há vs a.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Uso de há e a', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-030',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que há crase obrigatória antes de pronome demonstrativo ("àquele", "àquela", "àquilo"):',
    options: [
      'O agente entregou o protocolo àquele servidor responsável pelo setor.',
      'Aquela viatura passou por manutenção preventiva ontem.',
      'Conhecemos aquele bairro desde a infância.',
      'O cidadão elogiou aquela equipe pelo atendimento rápido.',
      'Visitaram aquele monumento histórico no centro.'
    ],
    answer: 0,
    explanation: 'Em "entregou o protocolo àquele servidor", o verbo "entregar" exige preposição **a** (entregar algo **a** alguém) + o **a** inicial do pronome **aquele**, ocorrendo a crase (**àquele**). Nos demais casos, os verbos não exigem preposição "a" ou o pronome é sujeito.',
    stepByStep: ['Troque "àquele" por "a esse": se precisar da preposição "a" ("entregou A esse servidor"), há crase ("àquele")!'],
    whyWrong: [
      'Correta: entregar algo A alguém → A + aquele = àquele.',
      'Errada: "Aquela viatura" é sujeito (não admite preposição).',
      'Errada: "conhecer" é VTD (sem preposição).',
      'Errada: "elogiar" é VTD (sem preposição).',
      'Errada: "visitar" é VTD (sem preposição).'
    ],
    shortcut: { type: 'EXATO', text: 'Para testar crase em aquele/aquela/aquilo, troque por "ESSE/ESSA/ISSO": se aparecer "A esse", tem crase ("àquele")!', flow: ['Entregou A esse servidor = Àquele'], why: 'Teste mecânico 100% seguro.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Crase com pronomes demonstrativos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-031',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'hard',
    statement: 'Considerando o emprego da crase antes de nomes de lugares (topônimos) e das palavras "casa" e "terra", assinale a alternativa CORRETA:',
    options: [
      'A equipe viajou à Teresina para o curso de capacitação.',
      'Os guardas retornaram à casa cansados após o plantão de doze horas.',
      'O navio chegou à terra firme depois da travessia no Delta.',
      'O grupo seguiu à Parnaíba histórica para conhecer o Porto das Barcas.',
      'Ele voltou à Brasília na semana passada.'
    ],
    answer: 3,
    explanation: '1) Topônimos: "Volto DE Teresina / Parnaíba / Brasília → crase NÃO há!". Porém, quando o topônimo vem **especificado/modificado** ("Parnaíba histórica"), passa a admitir artigo definido feminino, tornando a crase obrigatória ("à Parnaíba histórica")! 2) "Casa" (no sentido de próprio lar, sem especificação) e "terra" (chão firme em oposição a bordo) não levam crase.',
    stepByStep: ['Regra "Vou a, volto da = crase há! Vou a, volto de = crase para quê?": Teresina, Parnaíba e Brasília sozinhas não aceitam artigo.', 'Mas se especificar ("à Parnaíba histórica"), passa a aceitar artigo e leva crase!'],
    whyWrong: [
      'Errada: "Volto de Teresina" → "a Teresina" (sem crase).',
      'Errada: "casa" no sentido de próprio lar sem adjunto ("de seus pais") não leva crase ("retornaram a casa").',
      'Errada: "terra" em oposição a mar/bordo não leva crase ("chegou a terra firme").',
      'Correta: topônimo especificado ("Parnaíba histórica") exige artigo e leva crase.',
      'Errada: "Volto de Brasília" → "a Brasília" (sem crase).'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Cidade sem artigo (Volto DE Parnaíba) = sem crase. Cidade ESPECIFICADA (à Parnaíba histórica) = COM crase! "Casa" (lar próprio) e "Terra" (chão firme) sem especificação = sem crase.', flow: ['Topônimo modificado = à Parnaíba histórica'], why: 'Exceção clássica de crase com topônimos.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Crase com topônimos, casa e terra', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-032',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Na frase "Os agentes permaneceram atentos **durante** a madrugada e **conforme** o plano operacional", os vocábulos destacados classificam-se morfologicamente, respectivamente, como:',
    options: [
      'Advérbio e pronome relativo.',
      'Preposição e conjunção (ou preposição acidental conformativa).',
      'Substantivo e adjetivo.',
      'Verbo e interjeição.',
      'Artigo e numeral.'
    ],
    answer: 1,
    explanation: '"Durante" liga o verbo ao substantivo "a madrugada" atuando como **preposição** (acidental, indicando tempo); "conforme" estabelece relação de conformidade com "o plano operacional" (conjunção conformativa / preposição acidental).',
    stepByStep: ['"Durante" = preposição acidental temporal.', '"Conforme" = conjunção/preposição conformativa.'],
    whyWrong: [
      'Errada: não são advérbio nem pronome relativo.',
      'Correta: identifica as classes relacionais adequadas.',
      'Errada: não nomeiam seres nem qualificam substantivos.',
      'Errada: não expressam ação verbal nem emoção súbita.',
      'Errada: não determinam gênero/número nem quantidade.'
    ],
    shortcut: { type: 'EXATO', text: 'Palavras invariáveis que ligam termos (durante, perante, após, mediante) = Preposições; que ligam orações/conformidade (conforme, segundo) = Conjunções.', flow: ['Termos invariáveis relacionais'], why: 'Análise morfológica contextual.' },
    sources: [{ title: 'INEP — Morfologia', locator: 'Classes de palavras invariáveis', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-033',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a palavra **"que"** funciona morfologicamente como **pronome relativo** (retomando um antecedente):',
    options: [
      'O comando informou que a escala foi publicada.',
      'É necessário que todos cumpram o regulamento.',
      'A viatura que patrulhava o porto recebeu novas sirenes.',
      'Que belo trabalho realizou a equipe hoje!',
      'Estudou tanto que alcançou a aprovação.'
    ],
    answer: 2,
    explanation: 'Em C, **"que"** retoma o substantivo antecedente "A viatura" e pode ser substituído por **"a qual"** ("A viatura A QUAL patrulhava o porto"), provando tratar-se de **pronome relativo**. Em A e B é conjunção integrante ("isso"); em D é advérbio/pronome exclamativo; em E é conjunção consecutiva.',
    stepByStep: ['Teste do "o qual / a qual": se der certo trocando "que" por "a qual", é PRONOME RELATIVO!'],
    whyWrong: [
      'Errada: "informou ISSO" → conjunção integrante.',
      'Errada: "É necessário ISSO" → conjunção integrante.',
      'Correta: "A viatura A QUAL patrulhava" → pronome relativo.',
      'Errada: termo exclamativo de intensidade.',
      'Errada: conjunção subordinativa consecutiva ("tanto... que").'
    ],
    shortcut: { type: 'EXATO', text: 'Trocou "que" por "O QUAL / A QUAL"? = Pronome Relativo! Trocou a oração toda por "ISSO"? = Conjunção Integrante!', flow: ['"A viatura A QUAL patrulhava"', 'Pronome Relativo'], why: 'O teste mais rápido e seguro de morfologia do "que".' },
    sources: [{ title: 'INEP — Morfossintaxe', locator: 'Funções do vocábulo que', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-034',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Na frase "Os agentes chegaram **cedo** ao posto e agiram **rapidamente**", as palavras destacadas pertencem à classe dos:',
    options: ['Adjetivos', 'Advérbios', 'Substantivos', 'Pronomes', 'Numerais'],
    answer: 1,
    explanation: '"Cedo" (advérbio de tempo) e "rapidamente" (advérbio de modo) são palavras invariáveis que modificam os verbos ("chegaram" e "agiram"), classificando-se como **advérbios**.',
    stepByStep: ['Modificam verbos indicando tempo e modo e são invariáveis → Advérbios.'],
    whyWrong: [
      'Errada: adjetivos modificam substantivos e variam em gênero/número.',
      'Correta: ambos são advérbios (tempo e modo).',
      'Errada: não nomeiam seres.',
      'Errada: não substituem nem acompanham substantivos.',
      'Errada: não indicam número/ordem.'
    ],
    shortcut: { type: 'EXATO', text: 'Modifica VERBO, ADJETIVO ou outro ADVÉRBIO (e nunca varia) = Advérbio.', flow: ['"Chegaram cedo" / "agiram rapidamente"', 'Advérbios'], why: 'Conceito base de classes gramaticais.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Advérbios', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-035',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a palavra destacada NÃO sofre flexão de plural (permanece invariável como advérbio):',
    options: [
      'Os agentes estão **alertas** ou **alerta**? (Na frase: "Os guardas ficaram alerta durante a ronda.")',
      'Eles receberam **bastantes** elogios pelo trabalho.',
      'Seguem **anexas** as fichas cadastrais dos inscritos.',
      'Os servidores estão **quites** com o setor de pessoal.',
      'As próprias agentes responderam **muito obrigadas**.'
    ],
    answer: 0,
    explanation: 'Na frase "Os guardas ficaram **alerta** durante a ronda", "alerta" atua como **advérbio** (= atentamente, de prontidão) e permanece **invariável** no singular. Já *bastantes* (adjetivo/pronome antes de substantivo), *anexas*, *quites* e *obrigadas* flexionam-se normalmente.',
    stepByStep: ['"Alerta" = em estado de vigilância (advérbio invariável): "ficaram alerta".'],
    whyWrong: [
      'Correta: "alerta" como advérbio não vai para o plural.',
      'Errada: "bastantes elogios" varia (= muitos elogios).',
      'Errada: "anexas" concorda com "as fichas".',
      'Errada: "quites" concorda com "os servidores".',
      'Errada: "obrigadas" concorda com "as agentes".'
    ],
    shortcut: { type: 'EXATO', text: 'Ficaram ALERTA (sem S!) = advérbio invariável. Bastantes elogios / anexas / quites / obrigadas = flexionam!', flow: ['Alerta = invariável'], why: 'Reforça concordância nominal em contexto prático.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Invariabilidade adverbial', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-036',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o verbo está conjugado INCORRETAMENTE segundo a norma-padrão:',
    options: [
      'Se o guarda **mantiver** a calma, a abordagem ocorrerá sem incidentes.',
      'Quando você **ver** o sinal aberto, avance com atenção.',
      'Se nós **reouvermos** os objetos furtados, devolveremos ao dono.',
      'Quando eles **puserem** os cones na via, o desvio estará pronto.',
      'Se o condutor **tiver** habilitação válida, será liberado.'
    ],
    answer: 1,
    explanation: 'O futuro do subjuntivo do verbo **ver** é **vir** ("Quando você **vir** o sinal aberto..."), e não "ver". Nos demais itens: *mantiver* (derivado de ter), *reouvermos* (derivado de haver — defectivo, mas no futuro do subjuntivo segue haver → houvermos → reouvermos), *puserem* (pôr) e *tiver* (ter) estão corretos.',
    stepByStep: ['Ver no futuro do subjuntivo = VIR ("Quando eu vir, quando você vir").', 'Vir no futuro do subjuntivo = VIER ("Quando você vier aqui").'],
    whyWrong: [
      'Errada: "mantiver" (derivado de ter) está correto.',
      'Correta (contém erro): o futuro do subjuntivo de ver é "vir" ("Quando você vir").',
      'Errada: "reouvermos" segue o verbo haver ("houvermos") e está correto.',
      'Errada: "puserem" está correto.',
      'Errada: "tiver" está correto.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Futuro do Subjuntivo: VER → "Quando eu VIR" | VIR → "Quando eu VIER"! Nunca diga "quando eu ver"!', flow: ['"Quando você ver" = ERRADO', 'Certo = "Quando você vir"'], why: 'Um dos erros verbais mais comuns no português e em provas.' },
    sources: [{ title: 'Academia Brasileira de Letras — Conjugação Verbal', locator: 'Verbos irregulares e defectivos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-037',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'easy',
    statement: 'No período "Choveu intensamente durante toda a noite; **por conseguinte**, alguns trechos da avenida amanheceram interditados", a expressão destacada introduz uma:',
    options: ['Causa', 'Conclusão / Consequência', 'Oposição', 'Condição', 'Alternância'],
    answer: 1,
    explanation: '"Por conseguinte" é conjunção coordenativa conclusiva (equivale a *portanto*, *logo*, *assim*), indicando o resultado/conclusão lógica da chuva intensa.',
    stepByStep: ['"Por conseguinte" = portanto / logo → Conclusão.'],
    whyWrong: [
      'Errada: a causa é a primeira oração ("Choveu").',
      'Correta: conjunção conclusiva.',
      'Errada: não há contraste.',
      'Errada: não é hipótese condicional.',
      'Errada: não alterna opções.'
    ],
    shortcut: { type: 'EXATO', text: 'Por conseguinte = Portanto = Conclusão.', flow: ['Por conseguinte = logo/portanto'], why: 'Conectivo clássico.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Conectivos conclusivos', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-038',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os agentes encontraram o veículo cujo proprietário havia registrado queixa de furto", o pronome relativo **"cujo"** estabelece relação de:',
    options: [
      'Lugar físico',
      'Posse (entre "veículo" e "proprietário")',
      'Tempo decorrido',
      'Causa e efeito',
      'Modo de ação'
    ],
    answer: 1,
    explanation: 'O pronome relativo **cujo(a)** indica **posse**, ligando o possuidor antecedente ("veículo") ao termo possuído/associado ("proprietário": o proprietário *do veículo*). Nunca admite artigo depois dele ("cujo o" é erro grave!).',
    stepByStep: ['"Veículo cujo proprietário" = proprietário DO veículo (ideia de posse).'],
    whyWrong: [
      'Errada: lugar físico usa "onde".',
      'Correta: "cujo" expressa posse entre antecedente e consequente.',
      'Errada: tempo usa "quando".',
      'Errada: não é causal.',
      'Errada: não é modal.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'CUJO = POSSE ("do qual") + NUNCA leva artigo depois ("cujo o" e "cuja a" são sempre errados!).', flow: ['Cujo = posse', 'Sem artigo após cujo'], why: 'Cobra sentido e uso gramatical do relativo cujo.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Pronome relativo cujo', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-039',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'hard',
    statement: 'Leia: "A prevenção salva mais do que a repressão tardia; **essa** costuma agir quando o dano já ocorreu, enquanto **aquela** atua antes do conflito." No contexto, os termos em destaque referem-se, respectivamente, a:',
    options: [
      'Prevenção / repressão tardia.',
      'Repressão tardia / prevenção.',
      'Dano / conflito.',
      'Ambas retomam prevenção.',
      'Ambas retomam repressão tardia.'
    ],
    answer: 1,
    explanation: 'Na oposição entre dois elementos citados anteriormente ("a prevenção" [1º, mais distante] e "a repressão tardia" [2º, mais próximo]), **esta/essa** retoma o termo mais próximo (**repressão tardia** — age quando o dano já ocorreu) e **aquela** retoma o termo mais distante (**prevenção** — atua antes do conflito).',
    stepByStep: ['Mais próximo ("essa") = repressão tardia.', 'Mais distante ("aquela") = prevenção.'],
    whyWrong: [
      'Errada: inverteu os referentes.',
      'Correta: "essa" retoma o último citado (repressão tardia) e "aquela" o primeiro (prevenção).',
      'Errada: dano e conflito aparecem depois dos pronomes.',
      'Errada: cada pronome retoma um termo distinto.',
      'Errada: "aquela" retoma o primeiro termo.'
    ],
    shortcut: { type: 'EXATO', text: '1º citado (longe) = AQUELA | 2º citado (perto) = ESTA/ESSA.', flow: ['Repressão = perto', 'Prevenção = longe'], why: 'Confirmação pelo sentido do texto.' },
    sources: [{ title: 'INEP — Coesão Referencial', locator: 'Uso de demonstrativos anafóricos', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-040',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a **divisão silábica** está inteiramente CORRETA segundo as regras do sistema ortográfico:',
    options: [
      'Sub-ma-ri-no / pers-pi-caz / ex-ce-ção.',
      'Sub-ma-ri-no / per-spi-caz / e-xce-ção.',
      'Su-bma-ri-no / pers-pi-caz / ex-ce-ção.',
      'Sub-ma-ri-no / pers-pi-caz / ex-ce-çã-o.',
      'Sub-ma-ri-no / persp-i-caz / ex-ce-ção.'
    ],
    answer: 0,
    explanation: 'Em A: `sub-ma-ri-no` (consoante muda "b" fecha sílaba anterior antes de consoante "m"), `pers-pi-caz` (grupo consonantal `rs` fecha sílaba), `ex-ce-ção` (dígrafo `xc` separa-se, e ditongo `ão` não se separa).',
    stepByStep: ['Consoantes não seguidas de L/R (como `bm` em submarino) separam-se: `sub-ma-ri-no`.', 'Dígrafo `xc` separa-se: `ex-ce-ção`. Ditongo `ão` nunca se separa.'],
    whyWrong: [
      'Correta: todas as três separações estão corretas.',
      'Errada: `e-xce-ção` separa incorretamente.',
      'Errada: `su-bma-ri-no` deixa consoante muda no início de sílaba.',
      'Errada: `ão` é ditongo inseparável.',
      'Errada: `persp-i-caz` separa incorretamente o `p` da vogal `i`.'
    ],
    shortcut: { type: 'EXATO', text: 'Separam-se: RR, SS, SC, SÇ, XC e encontros consonantais sem L/R (`sub-ma-ri-no`, `ad-vo-ga-do`). Nunca separam: CH, LH, NH, QU, GU e ditongos (`ção`).', flow: ['sub-ma-ri-no', 'ex-ce-ção'], why: 'Regras básicas de separação silábica.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Divisão silábica', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-041',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que a frase apresenta uso correto de **aonde** (em contraste com **onde**):',
    options: [
      'Aonde fica a sede da Guarda Civil Municipal de Parnaíba?',
      'Você sabe aonde os agentes estão estacionados agora?',
      'Desconheço aonde você pretende ir com tanta pressa.',
      'A praça aonde ocorre a cerimônia está iluminada.',
      'O posto aonde trabalho fica perto do Porto das Barcas.'
    ],
    answer: 2,
    explanation: '**Aonde** equivale a "a que lugar" e só deve ser usado com verbos que indicam **movimento / destino** (ir a, chegar a, dirigir-se a). Como em C temos o verbo "ir" ("ir a algum lugar"), "aonde você pretende ir" está perfeito! Nos demais exemplos, os verbos indicam permanência/localização estática (ficar em, estar em, ocorrer em, trabalhar em), exigindo **onde**.',
    stepByStep: ['Verbo de movimento que pede "a" (ir a, chegar a) = AONDE.', 'Verbo parado que pede "em" (ficar em, estar em, trabalhar em) = ONDE.'],
    whyWrong: [
      'Errada: "ficar em" exige "Onde".',
      'Errada: "estar em" exige "Onde".',
      'Correta: quem vai, vai A algum lugar → "aonde você pretende ir".',
      'Errada: "ocorrer em" exige "onde".',
      'Errada: "trabalhar em" exige "onde".'
    ],
    shortcut: { type: 'EXATO', text: 'ONDE = parado (EM). AONDE = movimento (A + onde → ir, chegar, dirigir-se)!', flow: ['Verbo "ir"? → Aonde', 'Verbo parado? → Onde'], why: 'Distinção clássica de regência com onde/aonde.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Onde e aonde', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-042',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Indique a alternativa em que o emprego de **mal** (com L) ou **mau** (com U) está CORRETO em toda a frase:',
    options: [
      'O mau atendimento prejudicou o serviço, mas o agente não passou mal.',
      'Ele sempre foi um mal motorista e dirigia muito mau na chuva.',
      'Apesar do mal tempo, ninguém se sentiu mau durante a operação.',
      'O equipamento estava mau calibrado, causando um mal resultado.',
      'Quando o servidor passa mau, deve procurar o serviço médico.'
    ],
    answer: 0,
    explanation: '**Mau** (com U) é adjetivo e opõe-se a **bom** ("mau atendimento" = bom atendimento). **Mal** (com L) é advérbio (ou substantivo/conjunção) e opõe-se a **bem** ("passou mal" = passou bem).',
    stepByStep: ['Troque por BOM: se couber, é MAU.', 'Troque por BEM: se couber, é MAL.'],
    whyWrong: [
      'Correta: "bom atendimento" (mau) e "passou bem" (mal).',
      'Errada: "bom motorista" (mau) e "dirigia bem" (mal).',
      'Errada: "bom tempo" (mau) e "sentiu bem" (mal).',
      'Errada: "bem calibrado" (mal) e "bom resultado" (mau).',
      'Errada: "passa bem" → "passa mal".'
    ],
    shortcut: { type: 'EXATO', text: 'MAU = BOM (o U parece um B deitado!) | MAL = BEM (o L parece um E de pé!).', flow: ['Bom = Mau', 'Bem = Mal'], why: 'Regra de substituição 100% precisa.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Mal e mau', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-043',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "O guarda municipal, **que atua próximo às escolas**, orienta pais e alunos na travessia", o termo destacado exerce a função de:',
    options: [
      'Oração subordinada substantiva objetiva direta.',
      'Oração subordinada adjetiva explicativa.',
      'Oração subordinada adverbial concessiva.',
      'Oração coordenada sindética conclusiva.',
      'Oração subordinada adjetiva restritiva.'
    ],
    answer: 1,
    explanation: 'Iniciada pelo pronome relativo "que" e **isolada entre vírgulas**, a oração "que atua próximo às escolas" caracteriza o substantivo "O guarda municipal" de forma generalizante, sendo uma **oração subordinada adjetiva explicativa**.',
    stepByStep: ['Iniciada por pronome relativo ("que") = Oração Adjetiva.', 'Vem entre vírgulas = Explicativa. (Sem vírgulas = Restritiva).'],
    whyWrong: [
      'Errada: substantiva completa verbo sem pronome relativo.',
      'Correta: pronome relativo + vírgulas = adjetiva explicativa.',
      'Errada: não tem conjunção concessiva.',
      'Errada: não é coordenada conclusiva.',
      'Errada: restritiva vem sem vírgulas.'
    ],
    shortcut: { type: 'EXATO', text: 'Oração com pronome relativo ("que/o qual") + vírgulas = Adjetiva EXPLICATIVA.', flow: ['Pronome relativo + entre vírgulas', 'Adjetiva explicativa'], why: 'Classificação sintática direta.' },
    sources: [{ title: 'INEP — Sintaxe do Período Composto', locator: 'Orações subordinadas adjetivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-044',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a crase está **PROIBIDA** (ou seja, a frase apresentada contém ERRO ao empregar o acento grave):',
    options: [
      'Às vezes, a fiscalização precisa interditar a rua temporariamente.',
      'O turno começou às 13h e terminou às 19h.',
      'O guarda dirigiu-se à pé até a praça central.',
      'Entregamos o documento à diretora da escola municipal.',
      'A viatura seguiu à esquerda após o semáforo.'
    ],
    answer: 2,
    explanation: '"Pé" é palavra **masculina** — jamais ocorre crase antes de palavra masculina (o correto é **"a pé"**). Nas demais opções: "às vezes" (locução adverbial feminina), "às 13h / às 19h" (hora exata determinada), "à diretora" (preposição + artigo) e "à esquerda" (locução adverbial feminina) estão corretas.',
    stepByStep: ['Verifique o gênero de cada termo após "à": "pé" é masculino ("o pé") → crase proibida ("a pé").'],
    whyWrong: [
      'Errada: "às vezes" é locução adverbial feminina correta.',
      'Errada: antes de horas exatas determinadas usa-se crase ("às 13h").',
      'Correta (contém erro): "pé" é substantivo masculino; "a pé" não tem crase.',
      'Errada: "à diretora" exige crase.',
      'Errada: "à esquerda" é locução adverbial feminina com crase.'
    ],
    shortcut: { type: 'EXATO', text: 'Antes de palavra MASCULINA (a pé, a cavalo, a prazo, a óleo) = SEM CRASE! (Salvo "à moda de": bife à milanesa).', flow: ['"Pé" = masculino', 'Sem crase'], why: 'Uma das proibições absolutas mais cobradas.' },
    sources: [{ title: 'Academia Brasileira de Letras — Normas Ortográficas', locator: 'Proibições de crase', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-045',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o emprego do **"senão"** ou **"se não"** está inteiramente CORRETO:',
    options: [
      'Estude com atenção, se não perderá o prazo das inscrições.',
      'Não havia outra saída, senão acionar o reforço da equipe.',
      'Se não chover, faremos o simulado ao ar livre; caso contrário, não haverá problema, se não mudarmos de sala.',
      'Senão apresentar a CNH válida, o candidato não tomará posse.',
      'O guarda não fez nada, se não cumprir a lei.'
    ],
    answer: 1,
    explanation: '**Se não** (separado) indica condição ("caso não" → *Se não apresentar a CNH...*). **Senão** (junto) equivale a *a não ser / do contrário / mas sim* ("Não havia outra saída, a não ser acionar o reforço").',
    stepByStep: ['Troque por "CASO NÃO": se der certo, é SE NÃO (separado).', 'Troque por "A NÃO SER / DO CONTRÁRIO": se der certo, é SENÃO (junto).'],
    whyWrong: [
      'Errada: equivale a "do contrário" → deveria ser "senão perderá".',
      'Correta: equivale a "a não ser / exceto" → "senão acionar".',
      'Errada: no final equivale a "a não ser que" / condição incorreta.',
      'Errada: equivale a "Caso não apresente" → "Se não apresentar".',
      'Errada: equivale a "a não ser cumprir" → "senão cumprir".'
    ],
    shortcut: { type: 'EXATO', text: 'Caso não = SE NÃO (separado). Do contrário / A não ser / Mas sim = SENÃO (junto)!', flow: ['"A não ser" = senão', '"Caso não" = se não'], why: 'Teste simples para nunca errar senão vs se não.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Senão e se não', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-046',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Leia: "O regulamento interno não só organiza as escalas de plantão, **como também** protege os direitos dos servidores." A expressão destacada expressa:',
    options: ['Comparação', 'Adição', 'Conformidade', 'Causa', 'Concessão'],
    answer: 1,
    explanation: '"Não só... como também" (assim como "não apenas... mas também") constitui locução coordenativa aditiva clássica, pois soma duas ações ou qualidades atribuídas ao sujeito ("organiza" e "protege").',
    stepByStep: ['"Não só A, como também B" = A e B acontecem juntos → Adição.'],
    whyWrong: [
      'Errada: não compara graus entre dois seres.',
      'Correta: valor aditivo.',
      'Errada: não indica conformidade.',
      'Errada: não indica causa.',
      'Errada: não indica ressalva concessiva.'
    ],
    shortcut: { type: 'EXATO', text: 'Não só... como também = ADIÇÃO (não confunda "como" aqui com comparação!).', flow: ['Não só... como também', 'Adição'], why: 'Pegadinha comum com a palavra "como".' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Locuções aditivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-047',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que o plural do substantivo composto está CORRETO segundo a norma-padrão:',
    options: [
      'Guarda-chuvas / guardas-civis / decretos-leis.',
      'Guardas-chuvas / guarda-civis / decreto-leis.',
      'Guarda-chuvas / guarda-civil / decretos-lei.',
      'Guardas-chuva / guardas-civis / decretos-lei.',
      'Guarda-chuva / guardas-civil / decretos-leis.'
    ],
    answer: 0,
    explanation: '1) **Guarda-chuva**: verbo (*guardar*) + substantivo (*chuva*) → só o 2º varia (**guarda-chuvas**). 2) **Guarda-civil**: substantivo (*guarda*) + adjetivo (*civil*) → ambos variam (**guardas-civis**). 3) **Decreto-lei**: substantivo + substantivo → variam ambos (**decretos-leis** ou, quando o 2º especifica o 1º, também se aceita *decretos-lei*, mas em A os três estão perfeitamente corretos!).',
    stepByStep: ['Verbo + Substantivo (guarda-chuva): verbo não varia → guarda-chuvas.', 'Substantivo + Adjetivo (guarda-civil): os dois variam → guardas-civis.'],
    whyWrong: [
      'Correta: aplica perfeitamente as regras de flexão dos compostos.',
      'Errada: "guarda" em guarda-chuva é verbo (não vai para o plural).',
      'Errada: "guarda" em guarda-civil é substantivo (profissional) e varia.',
      'Errada: "guardas-chuva" está incorreto.',
      'Errada: "guarda-chuva" no singular não responde ao plural pedido.'
    ],
    shortcut: { type: 'EXATO', text: 'Guarda-chuva (verbo guardar) → só o 2º varia: guarda-chuvas. Guarda-civil (pessoa + adjetivo) → os 2 variam: guardas-civis!', flow: ['Verbo + subst = só 2º', 'Subst + adj = ambos'], why: 'Exemplo direto ligado ao nome do cargo.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Plural dos substantivos compostos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-048',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Na frase "Os agentes **os** orientaram com clareza durante a blitz", o pronome oblíquo átono **"os"** exerce a função sintática de:',
    options: ['Sujeito', 'Objeto direto', 'Objeto indireto', 'Adjunto adnominal', 'Predicativo do sujeito'],
    answer: 1,
    explanation: 'Os pronomes oblíquos átonos **o, a, os, as** (e variantes *lo, la, no, na*) funcionam como **objeto direto** (completando verbo transitivo direto: "orientar alguém"). Já *lhe / lhes* funcionam em regra como objeto indireto.',
    stepByStep: ['o / a / os / as = Objeto Direto.', 'lhe / lhes = Objeto Indireto.'],
    whyWrong: [
      'Errada: pronomes oblíquos átonos não são sujeito (salvo em orações reduzidas após verbos causativos/sensitivos).',
      'Correta: "orientar" é VTD e "os" é seu objeto direto.',
      'Errada: objeto indireto usaria "lhes" com VTI.',
      'Errada: não modifica substantivo.',
      'Errada: não expressa estado do sujeito.'
    ],
    shortcut: { type: 'EXATO', text: 'O / A / OS / AS = Objeto Direto | LHE / LHES = Objeto Indireto!', flow: ['"os" = Objeto Direto'], why: 'Regra de ouro de sintaxe pronominal.' },
    sources: [{ title: 'INEP — Sintaxe', locator: 'Função sintática dos pronomes oblíquos', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  }
];
