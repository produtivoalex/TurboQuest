export const PARNAIBA_TOPICS_PART2 = [
  {
    id: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    subject: 'Legislação de Trânsito',
    label: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    summary: 'Velocidades máximas em vias sem sinalização, distância lateral ao ultrapassar ciclistas, uso de faróis e competências do órgão executivo municipal (art. 24 CTB).',
    keyRules: [
      'Velocidades urbanas sem sinalização (art. 61): Trânsito Rápido = 80 km/h | Arterial = 60 km/h | Coletora = 40 km/h | Local = 30 km/h.',
      'Ao passar ou ultrapassar bicicleta, guardar distância lateral mínima de 1,50 m (art. 201).',
      'Veículos de emergência (polícia, bombeiro, ambulância, fiscalização de trânsito quando em serviço de urgência) têm prioridade de passagem e livre circulação/estacionamento/parada quando com dispositivos sonoro e luminoso acionados (art. 29, VII).'
    ],
    watchOut: 'Velocidade MÍNIMA em qualquer via não pode ser inferior à METADE da máxima estabelecida (art. 62)!'
  },
  {
    id: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    subject: 'Legislação de Trânsito',
    label: 'Infrações, categorias de CNH, penalidades e medidas',
    summary: 'Categorias A–E da CNH, prazos de validade do exame de aptidão física/mental (Lei 14.071/2020), infrações gravíssimas com multiplicador e medidas administrativas.',
    keyRules: [
      'Validade do exame de aptidão física/mental (art. 147, § 2º): 10 anos (< 50 anos); 5 anos (50 a 69 anos); 3 anos (≥ 70 anos).',
      'Recusa ao bafômetro (art. 165-A) e direção sob álcool (art. 165): gravíssima 10x + suspensão por 12 meses + recolhimento CNH + retenção.',
      'Estacionar em vaga de idoso ou PcD sem credencial (art. 181, XX): infração GRAVÍSSIMA + multa + remoção do veículo.'
    ],
    watchOut: 'Estacionar em fila dupla = grave; em passeio/calçada = grave + remoção; em vaga de PcD/idoso = gravíssima + remoção!'
  },
  {
    id: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    subject: 'Legislação de Trânsito',
    label: 'Sinalização viária e crimes de trânsito',
    summary: 'Classificação dos sinais (regulamentação, advertência, indicação, obras), gestos do agente/condutor e crimes de trânsito (arts. 302–312 do CTB).',
    keyRules: [
      'Placas de Regulamentação: fundo branco, borda vermelha, circular (exceções de formato: PARE = octogonal; Dê a preferência = triangular invertida).',
      'Placas de Advertência: fundo amarelo, losango (alertam para perigos potenciais, não geram multa por si sós como regra).',
      'Fuga do local do sinistro para fugir à responsabilidade penal ou civil (art. 305 CTB) é crime declarado constitucional pelo STF.'
    ],
    watchOut: 'Não confundir placa de Regulamentação (imperativa) com placa de Advertência (alerta preventivo amarelo).'
  },
  {
    id: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    subject: 'Direito Constitucional',
    label: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    summary: 'Fundamentos da República (art. 1º), objetivos (art. 3º), direitos individuais/coletivos (art. 5º), princípios da Administração (art. 37) e segurança pública/Guardas Municipais (art. 144, § 8º).',
    keyRules: [
      'Fundamentos (SO-CI-DI-VA-PLU — art. 1º): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político.',
      'Objetivos fundamentais (CON-GA-ER-PRO — art. 3º): CONstruir sociedade livre/justa/solidária; GArantir desenvolvimento nacional; ERradicar pobreza/marginalização; PROmover bem de todos sem preconceitos.',
      'Art. 144, § 8º: proteção de bens, serviços e instalações municipais (STF Tema 656/ADPF 995 reconhece atuação na segurança pública urbana dentro dos limites legais).'
    ],
    watchOut: 'Bancas misturam fundamentos (art. 1º: substantivos) com objetivos (art. 3º: verbos no infinitivo!) e princípios das relações internacionais (art. 4º).'
  },
  {
    id: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    subject: 'Direito Penal',
    label: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    summary: 'Princípio da anterioridade/legalidade (art. 1º), lei penal no tempo/espaço, excludentes de ilicitude (art. 23), crimes contra a pessoa, patrimônio e Administração Pública.',
    keyRules: [
      'A lei penal não retroage, salvo para beneficiar o réu (art. 5º, XL CF e art. 2º CP — abolitio criminis e novatio legis in mellius).',
      'Crime praticado por funcionário público contra a Administração: peculato (apropriar/desviar bem que tem posse), concussão (exigir), corrupção passiva (solicitar/receber/aceitar), prevaricação (sentimento pessoal).',
      'Tempo do crime (art. 4º CP) = momento da AÇÃO ou OMISSÃO (Teoria da Atividade). Lugar do crime (art. 6º CP) = tanto onde ocorreu a ação/omissão quanto onde se produziu ou deveria produzir o resultado (Teoria da Ubiquidade).'
    ],
    watchOut: 'Decore o macete LUTA: LUgar = Ubiquidade | Tempo = Atividade!'
  },
  {
    id: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    subject: 'Direito Administrativo',
    label: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    summary: 'Descentralização (cria entidades da indireta: autarquias, fundações, EP, SEM) vs desconcentração (órgãos sem personalidade), poderes, atos e responsabilidade civil do Estado.',
    keyRules: [
      'Administração Indireta (FASE): Fundações públicas, Autarquias, Sociedades de Economia Mista e Empresas Públicas — todas têm personalidade jurídica própria!',
      'Órgãos públicos (como secretarias ou a própria GCM se vinculada diretamente ao Executivo) NÃO têm personalidade jurídica própria (fruto de desconcentração).',
      'Atributos dos atos administrativos (PATI): Presunção de legitimidade/veracidade, Autoexecutoriedade, Tipicidade e Imperatividade.'
    ],
    watchOut: 'DesCOncentração = cria Órgãos (dentro da mesma pessoa jurídica). DesCEntralização = cria Entidades (nova pessoa jurídica).'
  },
  {
    id: 'phb-dh-essencial',
    canonicalTopicId: 'dh-uso-forca-seguranca',
    subject: 'Direitos Humanos',
    label: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    summary: 'Direitos humanos fundamentais na ordem internacional e constitucional, garantias processuais do preso, vedação à tortura e parâmetros legais de emprego da força.',
    keyRules: [
      'Preso tem direito à identificação dos responsáveis por sua prisão ou interrogatório policial e ao direito de permanecer calado (art. 5º, LXIII e LXIV CF).',
      'Lei nº 9.455/1997 (Crime de Tortura): inafiançável, insuscetível de graça/anistia; o agente que se omite diante de tortura tendo dever de evitá-la/apurá-la também responde (pena de detenção).',
      'Uso progressivo da força começa com presença visual e verbalização, passando a controle físico e instrumentos menos letais antes de qualquer força letal.'
    ],
    watchOut: 'Na Lei de Tortura, a omissão diante da tortura quando havia dever de evitar/apurar é punida com detenção (não se isenta de pena!).'
  }
];

export const PARNAIBA_PART2_QUESTIONS = [
  {
    id: 'phb-ctb-001',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'De acordo com o art. 61 do Código de Trânsito Brasileiro, onde NÃO existir sinalização regulamentadora de velocidade, as velocidades máximas permitidas nas vias urbanas **de trânsito rápido**, **arteriais**, **coletoras** e **locais** serão, respectivamente:',
    options: [
      '80 km/h, 60 km/h, 40 km/h e 30 km/h.',
      '100 km/h, 70 km/h, 50 km/h e 30 km/h.',
      '80 km/h, 60 km/h, 50 km/h e 40 km/h.',
      '90 km/h, 60 km/h, 40 km/h e 20 km/h.',
      '70 km/h, 50 km/h, 40 km/h e 30 km/h.'
    ],
    answer: 0,
    explanation: 'O art. 61, § 1º, I, do CTB fixa os limites urbanos padrão sem sinalização: Trânsito Rápido = **80 km/h**; Arterial = **60 km/h**; Coletora = **40 km/h**; Local = **30 km/h**.',
    stepByStep: [
      'Liste as 4 vias urbanas em ordem decrescente de fluxo: Trânsito Rápido → Arterial → Coletora → Local.',
      'Associe as velocidades do art. 61: 80 → 60 → 40 → 30 km/h.'
    ],
    whyWrong: [
      'Correta: sequência exata do art. 61, § 1º, I do CTB.',
      'Errada: 100 km/h é de rodovia de pista dupla para automóveis/caminhonetes/motos (com 110 km/h para pista dupla).',
      'Errada: coletora é 40 km/h e local é 30 km/h (não 50 e 40).',
      'Errada: 90 km/h é limite de rodovia pista simples/veículos pesados, não trânsito rápido urbano.',
      'Errada: trânsito rápido é 80 km/h e arterial é 60 km/h.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Vias urbanas sem placa (TACL): Trânsito rápido 80 | Arterial 60 | Coletora 40 | Local 30. (A mínima é sempre metade da máxima!)',
      flow: ['TACL = 80 - 60 - 40 - 30', 'Confirme ordem decrescente', 'Marque letra A'],
      why: 'O mnemônico TACL (80-60-40-30) garante acerto instantâneo em velocidade urbana.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 61 e 62', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-002',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'Segundo o art. 201 do CTB, deixar de guardar a distância lateral mínima ao passar ou ultrapassar bicicleta configura infração média. Qual é essa distância lateral mínima obrigatória?',
    options: [
      '0,50 metro',
      '1,00 metro',
      '1,50 metro',
      '2,00 metros',
      '2,50 metros'
    ],
    answer: 2,
    explanation: 'O art. 201 do Código de Trânsito Brasileiro exige que o condutor guarde a distância lateral mínima de **1,50 m (um metro e cinquenta centímetros)** ao passar ou ultrapassar bicicleta, sob pena de infração média e multa.',
    stepByStep: [
      'Lembre da proteção ao usuário mais vulnerável no CTB: ciclista exige distância lateral de segurança.',
      'Medida legal expressa no art. 201: 1,50 m.'
    ],
    whyWrong: [
      'Errada: 0,50 m coloca o ciclista em risco extremo.',
      'Errada: a lei exige 1,50 m, não 1,00 m.',
      'Correta: art. 201 do CTB exige 1,50 m.',
      'Errada: não é 2,00 m.',
      'Errada: não é 2,50 m.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Passou por bicicleta (art. 201 CTB) = 1,50 m lateral (infração média).',
      flow: ['Ciclista na via', 'Distância lateral mínima = 1,50 m', 'Marque letra C'],
      why: 'Valor numérico clássico das normas gerais e infrações do CTB.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 201', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-003',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Conforme o art. 29, inciso VII, do CTB, os veículos destinados a socorro de incêndio e salvamento, os de polícia, os de fiscalização e operação de trânsito e as ambulâncias gozam de livre circulação, estacionamento e parada quando:',
    options: [
      'Estiverem em deslocamento administrativo comum, ainda que sem qualquer dispositivo acionado.',
      'Estiverem em serviço de urgência, de policiamento ostensivo ou de preservação da ordem pública, devidamente identificados por dispositivos regulamentares de alarme sonoro e iluminação intermitente.',
      'Obtiverem autorização prévia por escrito do DETRAN para cada cruzamento da rota.',
      'Trafegarem apenas em vias arteriais durante a madrugada.',
      'Estiverem conduzindo autoridade municipal em agenda protocolar sem urgência.'
    ],
    answer: 1,
    explanation: 'Pelo art. 29, VII, do CTB (com redação atualizada), a prioridade de passagem e livre circulação, estacionamento e parada só ocorre quando em **serviço de urgência**, de **policiamento ostensivo** ou de **preservação da ordem pública**, com dispositivos regulamentares de alarme sonoro e iluminação intermitente acionados (e ainda assim observando os cuidados das alíneas "a" a "d").',
    stepByStep: [
      'Cheque os requisitos cumulativos do art. 29, VII: finalidade legal (urgência / policiamento ostensivo / preservação da ordem pública) + dispositivos sonoro e luminoso intermitente.',
      'Em deslocamento comum sem urgência (ou agenda protocolar), não têm carta branca para avançar sinal ou estacionar irregularmente.'
    ],
    whyWrong: [
      'Errada: deslocamento administrativo comum não confere livre circulação/parada nem prioridade.',
      'Correta: reproduz fielmente as condições do art. 29, inciso VII, do CTB.',
      'Errada: não existe autorização prévia por cruzamento.',
      'Errada: vale em qualquer via e horário quando preenchidos os requisitos legais.',
      'Errada: agenda protocolar sem urgência não autoriza as prerrogativas de urgência.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Viatura tem prioridade/livre parada APENAS em serviço de urgência, policiamento ostensivo ou ordem pública + alarme sonoro E luz intermitente!',
      flow: ['Exige serviço de urgência/policiamento', 'Exige dispositivos sonoro e luminoso', 'Marque letra B'],
      why: 'Lembre também que quando o dispositivo está só luminoso (parado no local), goza de livre parada/estacionamento, mas prioridade em marcha exige ambos com cautela.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 29, inciso VII', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-004',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 62 do CTB, a velocidade mínima em uma via urbana arterial sem sinalização regulamentadora de velocidade (onde a máxima é 60 km/h) NÃO poderá ser inferior a:',
    options: [
      '15 km/h',
      '20 km/h',
      '30 km/h',
      '40 km/h',
      '45 km/h'
    ],
    answer: 2,
    explanation: 'Pelo art. 62 do CTB, a velocidade mínima não poderá ser inferior à **metade da velocidade máxima estabelecida**, respeitadas as condições operacionais de trânsito e da via. Como a arterial sem placa tem máxima de 60 km/h, a mínima é 60 ÷ 2 = **30 km/h**.',
    stepByStep: [
      'Ache a máxima da via arterial sem placa (art. 61): 60 km/h.',
      'Aplique o art. 62: mínima = metade da máxima → 60 ÷ 2 = 30 km/h.'
    ],
    whyWrong: [
      'Errada: 15 km/h seria metade de via local (30 km/h).',
      'Errada: 20 km/h seria metade de via coletora (40 km/h).',
      'Correta: metade de 60 km/h = 30 km/h.',
      'Errada: 40 km/h é metade de via de trânsito rápido (80 km/h).',
      'Errada: não corresponde à regra legal da metade.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Arterial = 60 km/h → Mínima = metade = 30 km/h (art. 62 CTB).',
      flow: ['Arterial = 60 km/h', 'Divida por 2 (art. 62)', '30 km/h'],
      why: 'Questão dupla que testa os arts. 61 e 62 juntos.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 61 e 62', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-005',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'hard',
    statement: 'De acordo com o art. 58 do CTB, quando NÃO houver ciclovia, ciclofaixa ou acostamento, ou quando não for possível a utilização destes, a circulação de bicicletas deverá ocorrer:',
    options: [
      'Sobre os passeios/calçadas destinados a pedestres, com preferência absoluta sobre eles.',
      'Nos bordos da pista de rolamento, no mesmo sentido de circulação regulamentado para a via, com preferência sobre os veículos automotores.',
      'Nos bordos da pista de rolamento, em sentido contrário ao fluxo dos veículos automotores (na contramão).',
      'Pelo eixo central da faixa da esquerda destinada a ultrapassagens rápidas.',
      'Exclusivamente empurrada a pé, sendo proibida a condução montada na pista.'
    ],
    answer: 1,
    explanation: 'O art. 58 do CTB determina que, nas vias urbanas e rurais de pista dupla, a circulação de bicicletas deverá ocorrer, quando não houver ciclovia, ciclofaixa ou acostamento, nos **bordos da pista de rolamento**, no **mesmo sentido de circulação** regulamentado para a via, com **preferência sobre os veículos automotores**.',
    stepByStep: [
      'Verifique a posição da bicicleta sem ciclovia/ciclofaixa/acostamento: bordos da pista.',
      'Verifique o sentido: MESMO sentido dos carros (nunca na contramão!).',
      'Verifique a preferência: bicicleta tem preferência sobre os veículos automotores.'
    ],
    whyWrong: [
      'Errada: circulação montada na calçada só é permitida quando devidamente sinalizada pela autoridade (art. 59).',
      'Correta: reproduz exatamente a regra do art. 58 do CTB.',
      'Errada: pedalar na contramão viola o art. 58 (é no mesmo sentido da via!).',
      'Errada: deve circular nos bordos da pista, não no eixo da faixa da esquerda.',
      'Errada: não há proibição de pedalar nos bordos.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Bicicleta sem ciclovia/acostamento (art. 58 CTB): BORDOS da pista + MESMO SENTIDO da via + PREFERÊNCIA sobre carros!',
      flow: ['Mesmo sentido (não contramão!)', 'Bordos da pista', 'Preferência sobre automotores'],
      why: 'Muitas pessoas acham que bicicleta deve andar na contramão — o CTB manda ir no MESMO sentido.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 58 e 59', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-006',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Com as alterações da Lei nº 14.071/2020 no art. 147, § 2º, do CTB, qual é o prazo máximo de validade do exame de aptidão física e mental para renovação da CNH de um condutor com **35 anos de idade** (sem indicação médica de redução)?',
    options: [
      '3 anos',
      '5 anos',
      '8 anos',
      '10 anos',
      '15 anos'
    ],
    answer: 3,
    explanation: 'Pela Lei nº 14.071/2020 (art. 147, § 2º, CTB), o exame de aptidão física e mental tem validade de: **10 anos** para condutores com idade inferior a 50 anos; **5 anos** para condutores com idade igual ou superior a 50 e inferior a 70 anos; e **3 anos** para condutores com 70 anos ou mais.',
    stepByStep: [
      'Identifique a faixa etária do condutor: 35 anos (< 50 anos).',
      'Tabela do art. 147, § 2º: < 50 = 10 anos | 50 a 69 = 5 anos | ≥ 70 = 3 anos.',
      'Resultado: 10 anos.'
    ],
    whyWrong: [
      'Errada: 3 anos vale para quem tem 70 anos ou mais.',
      'Errada: 5 anos vale para quem tem entre 50 e 69 anos (ou regra antiga antes de 2020).',
      'Errada: não existe faixa de 8 anos no CTB.',
      'Correta: abaixo de 50 anos, validade padrão de 10 anos.',
      'Errada: não existe validade de 15 anos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Validade CNH (art. 147 § 2º): Menor de 50 → 10 anos | 50 a 69 → 5 anos | 70 ou mais → 3 anos.',
      flow: ['Idade = 35 anos (< 50)', 'Faixa < 50 = 10 anos', 'Marque letra D'],
      why: 'Tabela atualizada pela Lei 14.071/2020, muito frequente em concursos.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 147, § 2º (Lei 14.071/2020)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-007',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Um veículo é encontrado estacionado na vaga reservada exclusivamente a pessoas com deficiência (PcD) sem a credencial obrigatória exibida no painel. Conforme o art. 181, inciso XX, do CTB, a natureza da infração e a medida administrativa aplicável são:',
    options: [
      'Infração leve e advertência verbal apenas.',
      'Infração média e retenção do veículo no local.',
      'Infração grave e recolhimento da CNH do proprietário.',
      'Infração gravíssima, penalidade de multa e medida administrativa de remoção do veículo.',
      'Infração gravíssima sem medida administrativa de remoção.'
    ],
    answer: 3,
    explanation: 'O art. 181, inciso XX, do CTB tipifica estacionar nas vagas reservadas às pessoas com deficiência ou idosos sem credencial que comprove tal condição como infração **gravíssima**, punida com multa e sujeita à medida administrativa de **remoção do veículo**.',
    stepByStep: [
      'Classifique o estacionamento irregular em vaga PcD/idoso (art. 181, XX): foi elevado para GRAVÍSSIMA.',
      'Medida administrativa padrão de estacionamento irregular impeditivo/reservado: REMOÇÃO do veículo.'
    ],
    whyWrong: [
      'Errada: não é leve nem existe advertência verbal como penalidade.',
      'Errada: não é média nem cabe mera retenção (carro estacionado muitas vezes está sem motorista).',
      'Errada: foi elevada para gravíssima e não prevê recolhimento de CNH.',
      'Correta: gravíssima + multa + remoção do veículo (art. 181, XX).',
      'Errada: prevê expressamente a remoção do veículo.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Vaga de Idoso ou PcD sem credencial (art. 181, XX) = GRAVÍSSIMA + Remoção! (Não caia na pegadinha de marcar Grave).',
      flow: ['Vaga PcD/idoso sem credencial', 'Natureza = Gravíssima', 'Medida = Remoção'],
      why: 'Muitos estacionamentos no art. 181 são médios/graves, mas vaga PcD/idoso é gravíssima!'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 181, inciso XX', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-008',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Durante fiscalização de trânsito, o motorista recusou-se a se submeter ao teste do etilômetro (bafômetro), mesmo sem apresentar sinais visíveis de embriaguez. Nos termos do art. 165-A do CTB, essa recusa configura:',
    options: [
      'Exercício legítimo do direito ao silêncio sem qualquer sanção administrativa ou multa.',
      'Infração gravíssima (multa multiplicada por 10) + suspensão do direito de dirigir por 12 meses + recolhimento do documento de habilitação e retenção do veículo.',
      'Infração média com multa simples e apenas 4 pontos na carteira.',
      'Crime de desobediência imediata com prisão em flagrante obrigatória sem fiança.',
      'Infração grave punida exclusivamente com advertência por escrito.'
    ],
    answer: 1,
    explanation: 'O art. 165-A do CTB (declarado constitucional pelo STF no RE 1.224.374) tipifica a recusa ao teste, exame clínico ou perícia para certificar influência de álcool como **infração gravíssima**, com multa (10x), suspensão do direito de dirigir por 12 meses, recolhimento do documento de habilitação e retenção do veículo.',
    stepByStep: [
      'A recusa ao bafômetro (art. 165-A) tem as mesmas penalidades administrativas de dirigir alcoolizado (art. 165).',
      'Gravíssima (10x) + suspensão 12 meses + recolhimento CNH + retenção do veículo.',
      'Não é crime automático sozinha (crime do art. 306 exige sinais notórios ou medição criminal).'
    ],
    whyWrong: [
      'Errada: o STF validou a sanção administrativa autônoma do art. 165-A.',
      'Correta: descreve exatamente as penalidades e medidas administrativas do art. 165-A.',
      'Errada: é gravíssima 10x, não média.',
      'Errada: mera recusa sem sinais notórios não configura crime automático do art. 306.',
      'Errada: nunca cabe advertência por escrito para infração gravíssima.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Recusar bafômetro (art. 165-A) = Mesma sanção administrativa do art. 165: Gravíssima 10x + Suspensão 12 meses + Recolhe CNH + Retém veículo.',
      flow: ['Recusa ao teste = art. 165-A', 'Gravíssima 10x + 12 meses suspensão', 'Não é crime automático sem sinais'],
      why: 'O STF pacificou a constitucionalidade da multa e suspensão pela recusa.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 165-A', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-009',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'Qual categoria da Carteira Nacional de Habilitação (CNH) é exigida para conduzir combinação de veículos em que a unidade tratora se enquadre nas categorias B, C ou D e cuja unidade acoplada (reboque, semirreboque, trailer ou articulada) tenha **6.000 kg ou mais** de peso bruto total, ou cuja lotação exceda a 8 lugares?',
    options: [
      'Categoria B',
      'Categoria C',
      'Categoria D',
      'Categoria E',
      'Autorização para Conduzir Ciclomotor (ACC)'
    ],
    answer: 3,
    explanation: 'Nos termos do art. 143, inciso V, do CTB, a **Categoria E** habilita para conduzir combinação de veículos em que a unidade tratora se enquadre nas categorias B, C ou D e cuja unidade acoplada (reboque/semirreboque/trailer/articulada) tenha 6.000 kg ou mais de PBT, ou lotação superior a 8 lugares.',
    stepByStep: [
      'Observe os dois critérios da questão: unidade tratora (B, C ou D) + unidade acoplada com 6.000 kg ou mais de PBT (ou > 8 lugares).',
      'Combinação pesada com reboque ≥ 6.000 kg = Categoria E (art. 143, V).'
    ],
    whyWrong: [
      'Errada: Categoria B cobre até 3.500 kg de PBT e até 8 lugares (além do motorista).',
      'Errada: Categoria C cobre veículo de carga > 3.500 kg PBT (com reboque abaixo de 6.000 kg).',
      'Errada: Categoria D cobre transporte de passageiros > 8 lugares (além do motorista), sem combinação pesada da E.',
      'Correta: definição literal da Categoria E no art. 143, V do CTB.',
      'Errada: ACC é apenas para ciclomotores de até 50 cm³ / 4 kW.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Categorias CNH (art. 143): B ≤ 3.500kg / ≤ 8 lug | C carga > 3.500kg | D passageiros > 8 lug | E combinação com acoplado ≥ 6.000kg!',
      flow: ['Viu unidade acoplada ≥ 6.000 kg?', 'Lembre de combinação pesada = E', 'Marque Categoria E'],
      why: 'Os marcos 3.500 kg (B/C), 8 lugares (D) e 6.000 kg acoplado (E) resumem o art. 143.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 143, incisos I a V', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-010',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Sobre a Permissão para Dirigir (PPD), válida por 1 (um) ano após aprovação nos exames de habilitação, segundo o art. 148, § 3º, do CTB, a CNH definitiva só será conferida ao término desse período se o permissionário NÃO tiver cometido:',
    options: [
      'Nenhuma infração leve ou média durante o ano.',
      'Nenhuma infração de natureza grave ou gravíssima, nem for reincidente em infração média.',
      'Mais de duas infrações leves ou uma infração média apenas.',
      'Nenhuma advertência verbal registrada pelo município.',
      'Qualquer infração de trânsito, mesmo uma única infração leve isolada.'
    ],
    answer: 1,
    explanation: 'O art. 148, § 3º, do CTB estabelece que a CNH definitiva será conferida ao término de 1 ano da PPD desde que o condutor **não tenha cometido nenhuma infração de natureza grave ou gravíssima, nem seja reincidente em infração média**. Infrações leves ou uma única média não impedem a CNH definitiva.',
    stepByStep: [
      'Verifique o que derruba a PPD (1 ano):',
      '1) 1 Grave; OU 2) 1 Gravíssima; OU 3) Reincidente em Média (2+ médias).',
      '1 média isolada ou infrações leves NÃO impedem a definitiva.'
    ],
    whyWrong: [
      'Errada: infrações leves e 1 única média NÃO cancelam o direito à CNH definitiva.',
      'Correta: texto literal do art. 148, § 3º, do CTB.',
      'Errada: apenas 1 grave já impede; e várias leves não impedem.',
      'Errada: não existe advertência verbal impeditiva.',
      'Errada: uma infração leve isolada não impede a CNH definitiva.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Na PPD (1 ano): o que faz perder? 1 Grave, 1 Gravíssima ou 2+ Médias (reincidente). Leve nunca faz perder a PPD!',
      flow: ['Procure: 0 Grave, 0 Gravíssima, sem reincidência em Média', 'Descarte opções que punem infração leve', 'Marque letra B'],
      why: 'O erro mais comum é pensar que qualquer multa (até leve) cancela a PPD.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 148, §§ 2º e 3º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-011',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'easy',
    statement: 'Na sinalização vertical de trânsito prevista no CTB, quais são as duas placas de **Regulamentação** que possuem formato diferente do padrão circular justamente para serem reconhecidas mesmo à distância ou de costas?',
    options: [
      '"Lombada" e "Área Escolar"',
      '"Parada Obrigatória" (R-1, formato octogonal) e "Dê a Preferência" (R-2, formato triangular invertido)',
      '"Sentido Proibido" e "Proibido Estacionar"',
      '"Curva Acentuada à Direita" e "Passagem Sinalizada de Pedestres"',
      '"Velocidade Máxima Permitida" e "Proibido Ultrapassar"'
    ],
    answer: 1,
    explanation: 'As placas de regulamentação têm formato circular como regra geral, com apenas duas exceções clássicas de formato no Anexo II do CTB: a placa **R-1 (Parada Obrigatória — PARE)**, em formato **octogonal** (8 lados), e a placa **R-2 (Dê a Preferência)**, em formato de **triângulo equilátero com vértice para baixo**.',
    stepByStep: [
      'Lembre das 2 únicas exceções de formato nas placas de regulamentação:',
      'R-1 PARE = octógono (8 lados). R-2 Dê a Preferência = triângulo invertido.',
      'Todas as demais de regulamentação são circulares.'
    ],
    whyWrong: [
      'Errada: Lombada e Área Escolar são placas de advertência (losango amarelo).',
      'Correta: R-1 (octogonal) e R-2 (triângulo invertido).',
      'Errada: Sentido Proibido e Proibido Estacionar têm formato circular.',
      'Errada: Curva Acentuada é de advertência (losango).',
      'Errada: Velocidade Máxima e Proibido Ultrapassar têm formato circular.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Regulamentação = Circular, EXCETO: R-1 PARE (8 lados / octógono) e R-2 Dê a Preferência (triângulo de ponta-cabeça).',
      flow: ['Exceções das placas de regulamentação', 'PARE (octogonal) + Dê a Preferência (triângulo)', 'Marque letra B'],
      why: 'O formato exclusivo permite que até quem vem na transversal identifique o PARE pelas costas da placa.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Sinalização Vertical de Regulamentação', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-012',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Na sinalização por gestos do agente de trânsito (Anexo II do CTB), um silvo breve de apito significa _____; dois silvos breves significam _____; e um silvo longo significa _____. Assinale a sequência CORRETA:',
    options: [
      'Pare / Siga / Diminua a marcha.',
      'Siga / Pare / Diminua a marcha.',
      'Diminua a marcha / Pare / Siga.',
      'Siga / Diminua a marcha / Pare.',
      'Pare / Atenção / Siga imediatamente.'
    ],
    answer: 1,
    explanation: 'Conforme o Anexo II do CTB (Sinais Sonoros do Agente): **1 silvo breve** = Siga; **2 silvos breves** = Pare; **1 silvo longo** = Diminua a marcha.',
    stepByStep: [
      'Memorize a tabela oficial dos 3 sinais sonoros do Anexo II do CTB:',
      '1 breve = Siga (curto e rápido → andar).',
      '2 breves = Pare (PA-RE → duas sílabas = 2 breves!).',
      '1 longo = Diminua a marcha (som arrastado → desacelerar).'
    ],
    whyWrong: [
      'Errada: inverteu 1 breve com 2 breves.',
      'Correta: 1 breve = Siga; 2 breves = Pare; 1 longo = Diminua a marcha.',
      'Errada: sequência invertida.',
      'Errada: trocou "Pare" com "Diminua a marcha".',
      'Errada: não corresponde às expressões oficiais do Anexo II.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Macete do apito: PA-RE (2 sílabas = 2 silvos breves) | SI-GA (1 toque rápido = 1 silvo breve) | Longo = Diminua a marcha.',
      flow: ['1 breve → Siga', '2 breves → Pare', '1 longo → Diminua a marcha'],
      why: 'Associar "PA-RE" a 2 toques curtos impede confundir 1 breve com 2 breves.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Sinais Sonoros', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-013',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Segundo o art. 298 do CTB, são circunstâncias que sempre AGRAVAM as penalidades dos crimes de trânsito, EXCETO:',
    options: [
      'Cometer o crime com dano potencial para duas ou mais pessoas ou com grande risco de grave dano patrimonial a terceiros.',
      'Utilizar o veículo sem placas, com placas falsas ou adulteradas.',
      'Praticar o crime sem possuir Permissão para Dirigir ou Carteira de Habilitação.',
      'Prestar pronto e integral socorro à vítima imediatamente após a colisão.',
      'Cometer o crime sobre faixa de trânsito temporária ou permanentemente destinada a pedestres.'
    ],
    answer: 3,
    explanation: 'O art. 298 do CTB lista sete agravantes dos crimes de trânsito (dano potencial a 2+ pessoas, veículo sem placa/placa falsa, sem PPD/CNH, com categoria diferente, em transporte de passageiros/carga, utilizando veículo modificado sem autorização, ou sobre faixa de pedestres). Prestar pronto e integral socorro não agrava a pena — pelo contrário, afasta flagrante/fiança (art. 301).',
    stepByStep: [
      'O enunciado pede a opção EXCETO (a que NÃO agrava a pena no art. 298).',
      'As letras A, B, C e E constam literalmente nos incisos I, II, III e VII do art. 298.',
      'Prestar socorro (D) nunca é agravante.'
    ],
    whyWrong: [
      'Errada: é agravante do art. 298, inciso I.',
      'Errada: é agravante do art. 298, inciso II.',
      'Errada: é agravante do art. 298, inciso III.',
      'Correta (exceção): prestar socorro imediato nunca agrava o crime (e evita flagrante/fiança pelo art. 301).',
      'Errada: é agravante do art. 298, inciso VII.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Procure a conduta positiva (prestar socorro) quando pedirem "EXCETO" entre agravantes criminais.',
      flow: ['Comando pede EXCETO agravante', 'Identifique conduta benéfica (socorrer vítima)', 'Marque letra D'],
      why: 'Agravantes sempre revelam maior reprovabilidade; prestar socorro reduz danos e é incentivado pelo CTB.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 298', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-014',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'hard',
    statement: 'O motorista que se envolve em acidente de trânsito sem vítimas (ou com danos materiais) e afasta-se do local do sinistro para fugir à responsabilidade penal ou civil que lhe possa ser atribuída pratica o crime tipificado no:',
    options: [
      'Art. 304 do CTB (omissão de socorro), mesmo sem haver vítima ferida.',
      'Art. 305 do CTB (fuga do local do acidente), dispositivo reconhecido como constitucional pelo STF.',
      'Art. 310 do CTB (entregar direção a pessoa não habilitada).',
      'Fato atípico, pois o STF declarou inconstitucional punir a fuga do local por violar a não autoincriminação.',
      'Art. 309 do CTB (dirigir sem habilitação gerando perigo de dano).'
    ],
    answer: 1,
    explanation: 'O art. 305 do CTB tipifica afastar-se o condutor do veículo do local do sinistro, para fugir à responsabilidade penal ou civil que lhe possa ser atribuída. No Tema 907 (RE 971.959), o **STF declarou o art. 305 constitucional**, afastando a alegação de violação ao direito à não autoincriminação.',
    stepByStep: [
      'Identifique a conduta: afastar-se do local para fugir à responsabilidade penal ou civil = art. 305 do CTB.',
      'Lembre da posição pacificada do STF (Tema 907): o art. 305 É CONSTITUCIONAL!'
    ],
    whyWrong: [
      'Errada: o art. 304 trata especificamente de deixar de prestar socorro à vítima.',
      'Correta: art. 305 do CTB, declarado constitucional pelo STF.',
      'Errada: art. 310 refere-se a permitir/confiar direção a inabilitado ou sem condições.',
      'Errada: pegadinha clássica — o STF julgou o art. 305 CONSTITUCIONAL, não inconstitucional.',
      'Errada: art. 309 trata de dirigir sem CNH/PPD gerando perigo de dano.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Art. 305 CTB (Fugir do local do acidente para escapar de responsabilidade) = CRIME válido e CONSTITUCIONAL segundo o STF (Tema 907)!',
      flow: ['Fuga para escapar de responsabilidade = art. 305', 'STF decidiu: É constitucional', 'Marque letra B'],
      why: 'A tese de inconstitucionalidade (letra D) é o distrator nº 1 em questões sobre o art. 305.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro / STF Tema 907', locator: 'Art. 305 do CTB', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-const-001',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'easy',
    statement: 'Segundo o art. 1º da Constituição Federal de 1988, a República Federativa do Brasil constitui-se em Estado Democrático de Direito e tem como **fundamentos**, EXCETO:',
    options: [
      'A soberania',
      'A cidadania',
      'A dignidade da pessoa humana',
      'A erradicação da pobreza e da marginalização',
      'O pluralismo político'
    ],
    answer: 3,
    explanation: 'Os 5 **fundamentos** do art. 1º (SO-CI-DI-VA-PLU) são: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo político. Já "erradicar a pobreza e a marginalização" é um dos **objetivos fundamentais** previstos no art. 3º (que começam com verbos no infinitivo: construir, garantir, erradicar, promover).',
    stepByStep: [
      'Aplique o mnemônico SO-CI-DI-VA-PLU para o art. 1º (fundamentos).',
      'Veja que "erradicação da pobreza" deriva de verbo no infinitivo do art. 3º (objetivo fundamental).',
      'Como o enunciado pede EXCETO, marque a letra D.'
    ],
    whyWrong: [
      'Errada: soberania é fundamento (art. 1º, I).',
      'Errada: cidadania é fundamento (art. 1º, II).',
      'Errada: dignidade da pessoa humana é fundamento (art. 1º, III).',
      'Correta (exceção): erradicar a pobreza e a marginalização é objetivo fundamental (art. 3º, III).',
      'Errada: pluralismo político é fundamento (art. 1º, V).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Art. 1º Fundamentos = SO-CI-DI-VA-PLU (substantivos). Art. 3º Objetivos = Verbos (CONstruir, GArantir, ERradicar, PROmover).',
      flow: ['Comando pede EXCETO fundamento', 'Ache o item ligado a verbo do art. 3º (erradicar)', 'Marque letra D'],
      why: 'Separar art. 1º (substantivos) de art. 3º (verbos) resolve instantaneamente.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Arts. 1º e 3º', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-002',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'medium',
    statement: 'De acordo com o art. 5º, inciso XVI, da Constituição Federal, todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, desde que:',
    options: [
      'Obtenham autorização prévia e discricionária da autoridade policial municipal.',
      'Não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente.',
      'Paguem taxa municipal de ocupação de solo urbano com 30 dias de antecedência.',
      'Tenham finalidade exclusivamente partidária ou sindical.',
      'Sejam convocados por decreto do Chefe do Poder Executivo.'
    ],
    answer: 1,
    explanation: 'O art. 5º, XVI, da CF/88 assegura o direito de reunião pacífica, sem armas, em locais abertos ao público, **independentemente de autorização**, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido **prévio aviso** à autoridade competente.',
    stepByStep: [
      'Lembre da diferença crucial do art. 5º, XVI: NÃO exige autorização, exige apenas PRÉVIO AVISO.',
      'Condições: pacífica + sem armas + local aberto ao público + não frustrar outra reunião anterior no mesmo local + prévio aviso.'
    ],
    whyWrong: [
      'Errada: a Constituição proíbe exigir autorização prévia.',
      'Correta: texto literal do art. 5º, inciso XVI, da CF/88.',
      'Errada: não se exige pagamento de taxa para o exercício do direito constitucional de reunião.',
      'Errada: a reunião pode ter qualquer finalidade lícita (cultural, cívica, religiosa, política etc.).',
      'Errada: qualquer cidadão ou grupo pode convocar reunião pacífica.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Direito de Reunião (art. 5º, XVI): SEM armas + SEM autorização + COM prévio aviso (para não frustrar outra reunião no mesmo local).',
      flow: ['Elimine "autorização prévia"', 'Exija "prévio aviso"', 'Marque letra B'],
      why: 'Trocar "prévio aviso" por "autorização" é a pegadinha clássica desse inciso.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 5º, inciso XVI', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-003',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-administracao-publica',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'medium',
    statement: 'Segundo o art. 37, inciso II, da Constituição Federal, a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, RESSALVADAS:',
    options: [
      'As contratações para cargos efetivos da área de segurança municipal.',
      'As nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.',
      'As promoções automáticas de terceirizados após cinco anos de serviço.',
      'As indicações para funções de confiança abertas a pessoas sem vínculo efetivo.',
      'As admissões por parentesco até o terceiro grau com a autoridade nomeante.'
    ],
    answer: 1,
    explanation: 'O art. 37, II, da CF/88 ressalva da regra do concurso público apenas as nomeações para **cargo em comissão declarado em lei de livre nomeação e exoneração** (que, pelo inciso V, destinam-se apenas a atribuições de direção, chefia e assessoramento).',
    stepByStep: [
      'Lembre da exceção constitucional ao concurso público no art. 37, II: cargo em comissão (livre nomeação e exoneração).',
      'Súmula Vinculante 13 veda nepotismo até 3º grau (E errada); função de confiança exige efetivo (D errada).'
    ],
    whyWrong: [
      'Errada: cargo efetivo de GCM exige obrigatoriamente concurso público.',
      'Correta: texto expresso do art. 37, inciso II, parte final, da CF/88.',
      'Errada: transposição ou efetivação sem concurso é inconstitucional (SV 43).',
      'Errada: funções de confiança são exercidas exclusivamente por servidores efetivos (art. 37, V).',
      'Errada: prática de nepotismo vedada pela Súmula Vinculante 13 do STF.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Exceção ao concurso no art. 37, II = Cargo em COMISSÃO (direção, chefia, assessoramento) de livre nomeação e exoneração.',
      flow: ['Regra: concurso público', 'Ressalva expressa: cargo em comissão', 'Marque letra B'],
      why: 'Redação literal do inciso II do art. 37.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 37, incisos II e V', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-004',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'medium',
    statement: 'Sobre os direitos constitucionais do preso previstos no art. 5º da Constituição Federal, assinale a alternativa CORRETA:',
    options: [
      'A prisão de qualquer pessoa será comunicada ao juiz em até 30 dias após a lavratura do auto.',
      'O preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.',
      'O direito ao silêncio aplica-se apenas na fase judicial, sendo obrigatório responder ao interrogatório policial.',
      'É admitida a pena de trabalhos forçados para crimes hediondos definidos em lei.',
      'A pena passará da pessoa do condenado para seus herdeiros até o limite da multa penal.'
    ],
    answer: 1,
    explanation: 'O art. 5º, LXIV, da CF/88 garante expressamente ao preso o direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial. A comunicação ao juiz e à família deve ser IMEDIATA (LXII); o silêncio vale desde a fase policial (LXIII); são proibidas penas de trabalhos forçados (XLVII); e nenhuma pena passa da pessoa do condenado (XLV — só obrigação civil de reparar o dano até a herança).',
    stepByStep: [
      'Verifique as garantias penais do art. 5º:',
      'LXII: prisão comunicada IMEDIATAMENTE ao juiz e à família/pessoa indicada.',
      'LXIII: direito ao silêncio e assistência de família/advogado.',
      'LXIV: direito à identificação dos responsáveis pela prisão/interrogatório.'
    ],
    whyWrong: [
      'Errada: a comunicação da prisão deve ser imediata (art. 5º, LXII).',
      'Correta: texto expresso do art. 5º, inciso LXIV, da CF/88.',
      'Errada: o direito ao silêncio vale desde a abordagem/interrogatório policial.',
      'Errada: art. 5º, XLVII veda penas de morte (salvo guerra declarada), perpétuas, de trabalhos forçados, de banimento e cruéis.',
      'Errada: multa penal NÃO passa aos herdeiros (intranscendência da pena, art. 5º, XLV); apenas reparação civil/perdimento até a herança.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Direitos do preso (art. 5º): Comunicação IMEDIATA | Silêncio desde já | Identificação de quem prendeu/interrogou | Sem trabalhos forçados.',
      flow: ['Cheque "comunicação imediata" (A errada)', 'Cheque "identificação dos responsáveis" (B certa)', 'Descarte trabalhos forçados e multa aos herdeiros'],
      why: 'Os incisos XLV, XLVII e LXII–LXIV formam um bloco essencial para qualquer cargo policial/GCM.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 5º, incisos XLV, XLVII, LXII, LXIII e LXIV', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-005',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-seguranca-art144',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'hard',
    statement: 'Segundo o art. 144, § 4º e § 5º, da Constituição Federal, a apuração das infrações penais (exceto as militares) e o policiamento ostensivo estadual cabem, respectivamente:',
    options: [
      'Às Polícias Militares e aos Corpos de Bombeiros Militares.',
      'Às Polícias Civis (ressalvada a competência da União) e às Polícias Militares.',
      'Às Guardas Municipais e às Polícias Penais.',
      'À Polícia Rodoviária Federal e às Polícias Civis.',
      'À Polícia Federal e às Guardas Municipais exclusivamente.'
    ],
    answer: 1,
    explanation: 'Pelo art. 144, § 4º, às **Polícias Civis**, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares. Pelo § 5º, às **Polícias Militares** cabem a polícia ostensiva e a preservação da ordem pública.',
    stepByStep: [
      '1ª atribuição (apuração de infrações penais estaduais, exceto militares) = Polícia Civil (§ 4º).',
      '2ª atribuição (policiamento ostensivo estadual) = Polícia Militar (§ 5º).'
    ],
    whyWrong: [
      'Errada: PM não apura crimes comuns (salvo crimes militares); CBM faz defesa civil.',
      'Correta: Polícias Civis (apuração/polícia judiciária estadual) e Polícias Militares (policiamento ostensivo).',
      'Errada: nem GCM nem Polícia Penal exercem essas atribuições constitucionais.',
      'Errada: PRF faz patrulhamento ostensivo de rodovias federais.',
      'Errada: Polícia Federal apura crimes federais (da União), e GCM não tem exclusividade de polícia ostensiva estadual.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Investigação estadual (polícia judiciária) = Polícia Civil. Ostensivo + Ordem Pública = Polícia Militar.',
      flow: ['Apuração de crimes (exceto militares) = PC', 'Ostensivo estadual = PM', 'Marque letra B'],
      why: 'Separação básica entre polícia judiciária e ostensiva no art. 144.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 144, §§ 4º e 5º', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-006',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-administracao-publica',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'medium',
    statement: 'De acordo com o art. 41, § 1º, da Constituição Federal, o servidor público estável SÓ perderá o cargo em virtude de:',
    options: [
      'Decisão unilateral e imotivada do prefeito por redução de orçamento.',
      'Sentença judicial transitada em julgado; processo administrativo em que lhe seja assegurada ampla defesa; ou procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.',
      'Sindicância sumária sem direito a advogado ou contraditório.',
      'Troca de mandato eletivo municipal a cada quatro anos.',
      'Transferência para outra secretaria municipal.'
    ],
    answer: 1,
    explanation: 'O art. 41, § 1º, da CF/88 lista as três hipóteses de perda do cargo do servidor estável (somando-se ainda a exoneração excepcional por excesso de despesa com pessoal do art. 169, § 4º): sentença judicial transitada em julgado, processo administrativo com ampla defesa e avaliação periódica de desempenho (na forma de lei complementar, com ampla defesa).',
    stepByStep: [
      'Recorde as hipóteses do art. 41, § 1º da CF/88: sentença transitada em julgado, PAD com ampla defesa e avaliação periódica de desempenho (LC) com ampla defesa.',
      'Demissão sem ampla defesa ou por mera troca de prefeito viola a estabilidade.'
    ],
    whyWrong: [
      'Errada: exoneração por despesa de pessoal (art. 169, § 4º) exige redução prévia de comissionados e não estáveis antes de atingir estáveis com indenização — nunca decisão imotivada.',
      'Correta: elenca exatamente os três incisos do art. 41, § 1º da CF/88.',
      'Errada: sindicância sem ampla defesa não pode demitir servidor estável.',
      'Errada: estabilidade protege exatamente contra perseguições na troca de gestão.',
      'Errada: remoção/lotação em outra secretaria não acarreta perda do cargo.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Perda do cargo estável (art. 41, § 1º): Sentença transitada + PAD (ampla defesa) + Avaliação periódica (LC + ampla defesa). (+ Art. 169 § 4º em caso extremo fiscal).',
      flow: ['Exige sentença transitada ou PAD/avaliação com ampla defesa', 'Descarte exoneração imotivada', 'Marque letra B'],
      why: 'Redação literal do § 1º do art. 41 da Constituição.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 41, § 1º', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-007',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'hard',
    statement: 'Qual ação constitucional pode ser proposta por **qualquer cidadão** (no gozo dos direitos políticos) visando anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural?',
    options: [
      'Mandado de Segurança Coletivo',
      'Ação Civil Pública',
      'Ação Popular',
      'Mandado de Injunção',
      'Arguição de Descumprimento de Preceito Fundamental'
    ],
    answer: 2,
    explanation: 'Nos termos do art. 5º, LXXIII, da CF/88, **qualquer cidadão** é parte legítima para propor **Ação Popular** que vise a anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência.',
    stepByStep: [
      'Observe o legitimado ativo exclusivo: "qualquer cidadão" (pessoa física eleitora).',
      'Observe o objeto: anular ato lesivo ao patrimônio público, moralidade, meio ambiente ou patrimônio histórico.',
      'Ação Popular (art. 5º, LXXIII).'
    ],
    whyWrong: [
      'Errada: Mandado de Segurança Coletivo é impetrado por partido político, sindicato, entidade de classe ou associação.',
      'Errada: Ação Civil Pública é proposta pelo MP, Defensoria, entes públicos e associações (não por cidadão individual).',
      'Correta: Ação Popular é privativa do cidadão (eleitor) nos termos do art. 5º, LXXIII.',
      'Errada: Mandado de Injunção supre omissão legislativa.',
      'Errada: ADPF tem legitimados restritos do art. 103 da CF.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Autor = "qualquer CIDADÃO" (eleitor) + Objeto = patrimônio público/moralidade/meio ambiente → AÇÃO POPULAR (art. 5º, LXXIII).',
      flow: ['Legitimado = cidadão', 'Objeto = ato lesivo ao patrimônio/moralidade', 'Marque Ação Popular'],
      why: 'O cidadão só tem legitimidade ativa na Ação Popular (não na Ação Civil Pública).'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 5º, inciso LXXIII', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-penal-001',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Segundo os arts. 4º e 6º do Código Penal Brasileiro, quanto ao **tempo do crime** e ao **lugar do crime**, o Brasil adotou, respectivamente, as teorias:',
    options: [
      'Do resultado e da atividade.',
      'Da atividade (momento da ação ou omissão) e da ubiquidade (lugar da ação/omissão ou do resultado).',
      'Da ubiquidade e do resultado.',
      'Da territorialidade absoluta e da atividade.',
      'Do resultado para ambos.'
    ],
    answer: 1,
    explanation: 'Pelo art. 4º do CP, considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado (**Teoria da Atividade**). Pelo art. 6º do CP, considera-se praticado o crime no lugar em que ocorreu a ação ou omissão, bem como onde se produziu ou deveria produzir-se o resultado (**Teoria da Ubiquidade / Mista**).',
    stepByStep: [
      'Aplique o mnemônico **LUTA**:',
      '**LU**gar = **U**biquidade (tanto onde agiu quanto onde ocorreu/deveria ocorrer o resultado).',
      '**T**empo = **A**tividade (momento da ação/omissão).'
    ],
    whyWrong: [
      'Errada: inverteu as teorias e incluiu teoria do resultado.',
      'Correta: Tempo = Atividade (art. 4º); Lugar = Ubiquidade (art. 6º).',
      'Errada: trocou lugar com tempo.',
      'Errada: territorialidade refere-se à aplicação da lei penal no espaço (art. 5º).',
      'Errada: a teoria do resultado vale para o termo inicial da prescrição ou competência do CPP (art. 70), não para os arts. 4º e 6º do CP.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Mnemônico LUTA no Código Penal: LUgar = Ubiquidade | Tempo = Atividade.',
      flow: ['Lembra de LUTA', 'Tempo (T) → Atividade (A)', 'Lugar (LU) → Ubiquidade (U)'],
      why: 'O mnemônico LUTA resolve essa pergunta clássica em 3 segundos.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 4º e 6º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-002',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'O servidor público que se apropria de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou o desvia, em proveito próprio ou alheio, comete o crime de:',
    options: [
      'Concussão (art. 316)',
      'Peculato (art. 312)',
      'Prevaricação (art. 319)',
      'Corrupção passiva (art. 317)',
      'Condescendência criminosa (art. 320)'
    ],
    answer: 1,
    explanation: 'Trata-se da definição literal do **peculato** (peculato-apropriação e peculato-desvio) prevista no art. 312, caput, do Código Penal.',
    stepByStep: [
      'Verifique o núcleo da conduta: servidor já tem a POSSE lícita do bem/dinheiro em razão do cargo e dele se apropria ou o desvia.',
      'Apropriação/desvio de bem sob posse funcional = Peculato (art. 312).'
    ],
    whyWrong: [
      'Errada: concussão é exigir vantagem indevida.',
      'Correta: texto literal do art. 312, caput, do Código Penal.',
      'Errada: prevaricação é omitir/retardar ato de ofício por sentimento pessoal.',
      'Errada: corrupção passiva é solicitar, receber ou aceitar promessa de vantagem indevida.',
      'Errada: condescendência criminosa é deixar de responsabilizar subordinado por indulgência.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Apropriar ou desviar bem público/particular de que tem posse pelo cargo = PECULATO (art. 312 CP).',
      flow: ['Posse em razão do cargo + apropriação/desvio', 'Art. 312 CP', 'Marque Peculato'],
      why: 'Os verbos "apropriar-se" e "desviar" identificam imediatamente o peculato.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 312, caput', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-003',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Um particular oferece dinheiro a um guarda municipal para que este deixe de autuar seu veículo estacionado em local proibido. O guarda recusa firmemente a oferta e dá voz de prisão ao motorista. Diante da recusa imediata do agente, o motorista:',
    options: [
      'Não cometeu crime algum, pois a corrupção ativa exige aceitação pelo servidor.',
      'Responde apenas por tentativa de corrupção ativa.',
      'Consumou o crime de corrupção ativa (art. 333 do CP), pois trata-se de crime formal que se consuma com o simples oferecimento ou promessa.',
      'Praticou crime de concussão por iniciativa própria.',
      'Cometeu apenas infração administrativa de trânsito.'
    ],
    answer: 2,
    explanation: 'A **corrupção ativa** (art. 333 do CP — oferecer ou prometer vantagem indevida a funcionário público para determiná-lo a praticar, omitir ou retardar ato de ofício) é **crime formal**: consuma-se no instante em que o funcionário toma conhecimento da oferta ou promessa, independentemente de aceitá-la ou recusá-la.',
    stepByStep: [
      'Identifique o autor: particular oferecendo vantagem para o guarda omitir ato de ofício (autuação).',
      'Classifique o crime (art. 333 CP): Corrupção Ativa, de natureza FORMAL.',
      'Crime formal consuma-se com a mera oferta/promessa, mesmo que o agente público recuse!'
    ],
    whyWrong: [
      'Errada: a recusa do servidor não torna o fato atípico.',
      'Errada: como é crime formal, não fica na tentativa quando o agente ouve a proposta.',
      'Correta: corrupção ativa consuma-se com o simples ato de oferecer ou prometer vantagem indevida.',
      'Errada: concussão é crime próprio de funcionário público que exige vantagem.',
      'Errada: oferecer propina a agente público é crime previsto no Código Penal.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Corrupção Ativa (particular oferece) e Passiva (agente solicita) são crimes FORMAIS: consumam-se na hora da fala, mesmo que o outro recuse!',
      flow: ['Particular ofereceu vantagem?', 'Agente recusou?', 'Mesmo assim: Corrupção Ativa CONSUMADA'],
      why: 'Não exige a entrega do dinheiro nem a aceitação pelo servidor para consumar.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 333', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-004',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Para fins penais, nos termos do art. 327 do Código Penal Brasileiro, o conceito de "funcionário público":',
    options: [
      'Abrange exclusivamente servidores estatutários concursados que tenham estabilidade.',
      'Exclui ocupantes de cargo em comissão ou função transitória sem remuneração.',
      'Considera funcionário público quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública (equiparando-se ainda quem exerce cargo em entidade paraestatal ou empresa contratada para atividade típica da Administração).',
      'Aplica-se apenas a membros do Poder Executivo Federal.',
      'Não alcança guardas civis municipais por não integrarem o art. 144, I a VI.'
    ],
    answer: 2,
    explanation: 'O art. 327 do CP traz conceito penal amplo: considera-se funcionário público, para os efeitos penais, quem, **embora transitoriamente ou sem remuneração**, exerce cargo, emprego ou função pública (incluindo o § 1º os equiparados em entidades paraestatais e contratadas/conveniadas para atividade típica da Administração Pública).',
    stepByStep: [
      'Lembre que o conceito PENAL de funcionário público (art. 327 CP) é muito mais amplo que o conceito administrativo.',
      'Alcança temporários, comissionados, estagiários em função pública, jurados, mesários sem remuneração e equiparados do § 1º.'
    ],
    whyWrong: [
      'Errada: não exige concurso público nem estabilidade.',
      'Errada: abrange expressamente quem atua transitoriamente ou sem remuneração.',
      'Correta: reproduz fielmente o art. 327, caput e § 1º, do Código Penal.',
      'Errada: alcança todas as esferas (União, Estados, DF e Municípios).',
      'Errada: guardas civis municipais são servidores públicos efetivos e funcionários públicos para fins penais.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Art. 327 CP = Conceito AMPLO! Inclui temporário, sem remuneração (mesário/jurado) e equiparado de empresa em atividade típica estatal.',
      flow: ['"Embora transitoriamente ou sem remuneração"', 'Inclui equiparados do § 1º', 'Marque letra C'],
      why: 'Bancas tentam restringir o art. 327 apenas a estatutários estáveis — sempre falso.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 327, caput e § 1º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-005',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme a distinção do Código Penal entre os crimes patrimoniais, quando o agente constrange alguém, mediante violência ou grave ameaça, com o intuito de obter para si ou para outrem indevida vantagem econômica, a fazer, tolerar que se faça ou deixar de fazer alguma coisa (ex.: obrigar a vítima a digitar senha bancária sob ameaça), configura-se:',
    options: [
      'Furto qualificado pela fraude',
      'Extorsão (art. 158 do Código Penal)',
      'Apropriação indébita (art. 168 do Código Penal)',
      'Receptação culposa (art. 180 do Código Penal)',
      'Estelionato simples (art. 171 do Código Penal)'
    ],
    answer: 1,
    explanation: 'Constranger alguém, mediante violência ou grave ameaça, e com o intuito de obter vantagem econômica indevida, a fazer, tolerar ou deixar de fazer algo é o crime de **Extorsão** (art. 158 do CP). Na extorsão, a participação/comportamento da vítima sob coação é indispensável (como digitar senha ou transferir valor); no roubo, o agente pode subtrair diretamente sem colaboração da vítima.',
    stepByStep: [
      'Verifique se há violência/grave ameaça obrigando a vítima a FAZER algo (ex.: digitar senha/Pix).',
      'Obrigou vítima sob violência/ameaça a fazer algo para vantagem econômica = Extorsão (art. 158 CP).'
    ],
    whyWrong: [
      'Errada: furto não envolve violência ou grave ameaça à pessoa.',
      'Correta: definição literal e clássica da extorsão (art. 158 do CP).',
      'Errada: apropriação indébita não tem coação; pressupõe posse lícita anterior.',
      'Errada: receptação ocorre após crime anterior, ao adquirir/ocultar produto criminoso.',
      'Errada: estelionato usa fraude/engano sem violência ou grave ameaça.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Violência/Ameaça para SUBTRAIR direto = Roubo (157). Violência/Ameaça para OBRIGAR A VÍTIMA a fazer/entregar algo (ex.: senha) = Extorsão (158).',
      flow: ['Vítima foi obrigada a agir sob ameaça?', 'Comportamento da vítima é essencial?', 'Marque Extorsão'],
      why: 'Súmula 96 do STJ inclusive lembra que a extorsão é crime formal, consumando-se independente da obtenção da vantagem.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 158', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-006',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Sobre a aplicação da lei penal no tempo (art. 2º do Código Penal e art. 5º, XL, da CF/88), assinale a afirmação CORRETA:',
    options: [
      'A lei penal nova mais severa aplica-se retroativamente a crimes cometidos antes de sua vigência.',
      'Ninguém pode ser punido por fato que lei posterior deixa de considerar crime (abolitio criminis), cessando em virtude dela a execução e os efeitos penais da sentença condenatória.',
      'A abolitio criminis apaga inclusive os efeitos civis da sentença condenatória, extinguindo a obrigação de indenizar a vítima.',
      'A lei penal mais benéfica nunca pode retroagir após o trânsito em julgado da condenação.',
      'Leis excepcionais e temporárias perdem validade sobre fatos praticados durante sua vigência assim que termina o prazo fixado.'
    ],
    answer: 1,
    explanation: 'Pelo art. 2º, caput, do Código Penal, ninguém pode ser punido por fato que lei posterior deixa de considerar crime (*abolitio criminis*), cessando em virtude dela a execução e os **efeitos penais** da sentença condenatória (permanecendo os efeitos civis de indenização!). A lei mais benéfica retroage inclusive após o trânsito em julgado (art. 2º, parágrafo único), e leis excepcionais/temporárias têm ultratividade (art. 3º).',
    stepByStep: [
      'Cheque o art. 2º do CP: abolitio criminis faz cessar execução e EFEITOS PENAIS (mantém os efeitos civis!).',
      'Lei mais benéfica (novatio legis in mellius) aplica-se mesmo após condenação definitiva (parágrafo único).',
      'Lei temporária/excepcional continua valendo para fatos praticados durante sua vigência (ultratividade, art. 3º).'
    ],
    whyWrong: [
      'Errada: lei penal mais gravosa (in pejus) nunca retroage (art. 5º, XL CF).',
      'Correta: texto literal do art. 2º, caput, do Código Penal.',
      'Errada: a abolitio criminis NÃO extingue os efeitos civis (dever de indenizar permanece).',
      'Errada: o art. 2º, parágrafo único manda aplicar a lei mais benigna ainda que já haja sentença condenatória transitada em julgado.',
      'Errada: o art. 3º prevê a ultratividade das leis excepcionais e temporárias.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Abolitio criminis cessa execução + efeitos PENAIS (efeitos CIVIS ficam!). Lei benéfica retroage SEMPRE (mesmo após trânsito em julgado).',
      flow: ['Elimine retroatividade de lei pior', 'Lembre que efeitos civis continuam', 'Marque texto do art. 2º CP'],
      why: 'O contraste entre efeitos penais (cessam) e efeitos civis (mantêm-se) é clássico.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 2º e 3º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-007',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 129 do Código Penal, resulta em **lesão corporal de natureza GRAVÍSSIMA** (art. 129, § 2º — pena de reclusão de 2 a 8 anos) quando da agressão decorre:',
    options: [
      'Incapacidade para as ocupações habituais por mais de trinta dias.',
      'Perigo de vida apenas.',
      'Debilidade permanente de membro, sentido ou função.',
      'Deformidade permanente ou incapacidade permanente para o trabalho.',
      'Aceleração de parto com nascimento com vida.'
    ],
    answer: 3,
    explanation: 'No art. 129 do CP: são **graves** (§ 1º, 1 a 5 anos): incapacidade > 30 dias, perigo de vida, debilidade permanente de membro/sentido/função e aceleração de parto. São **gravíssimas** (§ 2º, 2 a 8 anos, mnemônico **PE-I-D-E-A**): incapacidade Permanente para o trabalho, Enfermidade incurável, Inutilização/perda de membro/sentido/função, Deformidade permanente e Aborto.',
    stepByStep: [
      'Separe lesão GRAVE (§ 1º) de GRAVÍSSIMA (§ 2º):',
      'Grave = > 30 dias, perigo de vida, debilidade permanente, aceleração de parto.',
      'Gravíssima = Incapacidade permanente p/ trabalho, Enfermidade incurável, Perda/inutilização de membro/sentido/função, Deformidade permanente, Aborto.'
    ],
    whyWrong: [
      'Errada: incapacidade > 30 dias é lesão GRAVE (§ 1º, I).',
      'Errada: perigo de vida é lesão GRAVE (§ 1º, II).',
      'Errada: debilidade permanente é lesão GRAVE (§ 1º, III — perda/inutilização é que é gravíssima!).',
      'Correta: deformidade permanente e incapacidade permanente para o trabalho estão no § 2º (gravíssima).',
      'Errada: aceleração de parto é lesão GRAVE (§ 1º, IV — aborto é que é gravíssima!).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Grave (§ 1º) vs Gravíssima (§ 2º): Debilidade = Grave | Perda/Inutilização = Gravíssima! Aceleração de parto = Grave | Aborto = Gravíssima! > 30 dias = Grave | Incapacidade permanente trabalho = Gravíssima!',
      flow: ['Compare o grau da sequela', 'Deformidade/Incapacidade permanente = § 2º', 'Marque letra D'],
      why: 'Comparar os pares (debilidade × perda; aceleração × aborto) evita qualquer confusão.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 129, §§ 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-adm-001',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Quando a Prefeitura cria secretarias municipais ou divisões internas dentro da própria pessoa jurídica do Município para distribuir competências administrativas sem criar nova pessoa jurídica, ocorre o fenômeno administrativo da:',
    options: [
      'Descentralização por outorga legal',
      'Desconcentração administrativa',
      'Delegação por concessão de serviço público',
      'Privatização estrutural',
      'Avocação hierárquica externa'
    ],
    answer: 1,
    explanation: 'A **desconcentração** ocorre dentro de uma mesma pessoa jurídica, criando órgãos públicos despersonalizados (como ministérios, secretarias e departamentos) vinculados por hierarquia. Já a **descentralização** cria ou transfere atribuições para outra pessoa jurídica (autarquias, empresas públicas, concessionárias).',
    stepByStep: [
      'Observe se foi criada uma NOVA pessoa jurídica ou apenas órgãos internos sem personalidade.',
      'Mesma pessoa jurídica + criação de órgãos = Desconcentração (CO = Cria Órgãos).'
    ],
    whyWrong: [
      'Errada: descentralização por outorga cria outra pessoa jurídica (entidades da Administração Indireta).',
      'Correta: distribuição interna de competências criando órgãos sem personalidade = desconcentração.',
      'Errada: concessão é descentralização por colaboração a empresa privada.',
      'Errada: não envolve venda/transferência ao setor privado.',
      'Errada: avocação é assumir competência de subordinado dentro da mesma estrutura.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'DesCOncentração = Cria Órgãos (sem CNPJ próprio/mesma pessoa, tem hierarquia). DesCEntralização = Cria Entidades (outra pessoa jurídica, só controle finalístico/tutela).',
      flow: ['Mesma pessoa jurídica (órgãos)?', 'Use o CO: DesCOncentração', 'Marque letra B'],
      why: 'O macete CO (órgãos) vs CE (entidades) resolve 100% dessas questões.'
    },
    sources: [{ title: 'ENAP — Organização da Administração Pública', locator: 'Desconcentração e descentralização', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-002',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Assinale a alternativa que lista EXCLUSIVAMENTE entidades integrantes da Administração Pública Indireta segundo o Decreto-Lei nº 200/1967 e a Constituição Federal:',
    options: [
      'Ministérios, Secretarias Municipais, Autarquias e Fundações Públicas.',
      'Autarquias, Fundações Públicas, Empresas Públicas e Sociedades de Economia Mista.',
      'Prefeituras, Câmaras Municipais, Autarquias e Tribunais de Contas.',
      'Órgãos autônomos, Empresas Públicas, Guardas Municipais e Concessionárias.',
      'Sindicatos, Organizações Sociais, Autarquias e Ministérios.'
    ],
    answer: 1,
    explanation: 'A Administração Indireta brasileira é composta exclusivamente por quatro espécies de entidades dotadas de personalidade jurídica própria (mnemônico **FASE**): **F**undações Públicas, **A**utarquias, **S**ociedades de Economia Mista e **E**mpresas Públicas.',
    stepByStep: [
      'Aplique o mnemônico FASE para a Administração Indireta.',
      'Elimine qualquer lista que misture órgãos (Ministérios, Secretarias, Prefeituras, Câmaras) ou particulares (Concessionárias, Sindicatos, OS).'
    ],
    whyWrong: [
      'Errada: Ministérios e Secretarias são órgãos da Administração Direta.',
      'Correta: traz apenas as 4 entidades do rol da Administração Indireta (FASE).',
      'Errada: Prefeituras, Câmaras e Tribunais de Contas pertencem à Administração Direta/Poderes.',
      'Errada: Concessionárias são particulares delegatárias e órgãos integram a Direta.',
      'Errada: Sindicatos e OS são entidades privadas (Terceiro Setor/classe), não integram a Indireta.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Administração Indireta = FASE (Fundações Públicas, Autarquias, Sociedades de Economia Mista e Empresas Públicas).',
      flow: ['Lembre de FASE', 'Corte Secretarias/Ministérios/Concessionárias', 'Marque letra B'],
      why: 'O rol da Administração Indireta no ordenamento brasileiro é taxativo nessas 4 entidades.'
    },
    sources: [{ title: 'ENAP — Organização Administrativa', locator: 'Administração Direta e Indireta (FASE)', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-003',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'O atributo do ato administrativo segundo o qual os atos administrativos podem impor obrigações a terceiros, constituindo-os unilateralmente em obrigação independentemente de sua concordância, denomina-se:',
    options: [
      'Tipicidade',
      'Imperatividade',
      'Presunção de veracidade',
      'Razoabilidade',
      'Subjetividade'
    ],
    answer: 1,
    explanation: 'Pela **imperatividade** (poder extroverso do Estado), os atos administrativos que criam obrigações ou restrições impõem-se unilateralmente ao particular, independentemente de sua anuência. (Atenção: atos ampliativos de benefício ou meramente enunciativos, como certidões, não têm imperatividade).',
    stepByStep: [
      'Relembre os 4 atributos do PATI: Presunção de legitimidade, Autoexecutoriedade, Tipicidade, Imperatividade.',
      'Imposição unilateral sem concordância do particular = Imperatividade.'
    ],
    whyWrong: [
      'Errada: tipicidade exige que o ato corresponda a figura definida previamente em lei.',
      'Correta: imperatividade é a imposição unilateral independentemente da concordância do administrado.',
      'Errada: presunção de veracidade presume verdadeiros os fatos alegados pela Administração até prova em contrário.',
      'Errada: razoabilidade é princípio administrativo, não atributo específico do ato.',
      'Errada: não é atributo dos atos administrativos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Atributos PATI: Presunção (vale até prova contrária) | Autoexecutoriedade (faz sem juiz) | Tipicidade (previsto em lei) | Imperatividade (impõe sem pedir licença).',
      flow: ['"Impõe obrigações sem concordância"', 'Ligue impor → Imperatividade', 'Marque letra B'],
      why: 'Associar cada letra do PATI à sua palavra-chave resolve qualquer questão de atributos.'
    },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Atributos do ato administrativo (PATI)', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-004',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Um agente público lavra um auto de infração no exercício de suas funções, descrevendo fatos ocorridos na via pública. Quanto à presunção de legitimidade e veracidade desse ato administrativo, é CORRETO afirmar que ela:',
    options: [
      'É absoluta (jure et de jure), não admitindo prova em contrário pelo cidadão.',
      'É relativa (juris tantum), invertendo o ônus da prova para quem alega a invalidade ou falsidade.',
      'Depende de confirmação judicial prévia para começar a produzir efeitos.',
      'Aplica-se apenas a decretos assinados pelo Chefe do Poder Executivo.',
      'Impede a revisão do ato pela própria Administração mediante autotutela.'
    ],
    answer: 1,
    explanation: 'Todos os atos administrativos gozam de presunção **relativa** (*juris tantum*) de legitimidade e veracidade: presumem-se verdadeiros e legais até que o interessado produza prova em contrário (invertendo o ônus da prova, sem impedir o controle judicial nem a autotutela).',
    stepByStep: [
      'Verifique a natureza da presunção: relativa (*juris tantum*), nunca absoluta.',
      'Consequência prática: o ato já produz efeitos imediatos e cabe ao particular provar eventual erro/abuso.'
    ],
    whyWrong: [
      'Errada: se fosse absoluta, o cidadão não poderia contestar multa ou ato ilegal — o que violaria o art. 5º, XXXV da CF.',
      'Correta: presunção relativa (juris tantum), cabendo ao contestante provar o vício.',
      'Errada: o ato produz efeitos imediatamente após sua perfeição/publicação.',
      'Errada: aplica-se a todo ato administrativo, inclusive autos lavrados por agentes públicos.',
      'Errada: a Administração pode e deve rever atos ilegais pela autotutela (Súmula 473 STF).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Presunção de legitimidade/veracidade é SEMPRE RELATIVA (juris tantum)! Qualquer alternativa que disser "absoluta" está errada.',
      flow: ['Procurar "relativa (juris tantum)"', 'Descartar "absoluta"', 'Marque letra B'],
      why: 'O adjetivo "absoluta" invalida a alternativa em 100% das provas de Direito Administrativo.'
    },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Presunção de legitimidade e veracidade', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-005',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Sobre os **bens públicos** no Código Civil (arts. 98 a 103), uma praça pública municipal, o prédio onde funciona a sede da Guarda Civil Municipal e um terreno desafetado sem destinação específica pertencente ao Município classificam-se, respectivamente, como bens:',
    options: [
      'De uso especial, de uso comum do povo e dominical.',
      'De uso comum do povo, de uso especial e dominical.',
      'Dominical, de uso comum do povo e de uso especial.',
      'De uso especial, dominical e de uso comum do povo.',
      'Particulares afetados, de uso comum e imprescritíveis.'
    ],
    answer: 1,
    explanation: 'Segundo o art. 99 do Código Civil: 1) **Uso comum do povo**: rios, mares, estradas, ruas e **praças**; 2) **Uso especial**: edifícios ou terrenos destinados a serviço ou estabelecimento da Administração (**sede da GCM**, escolas, hospitais); 3) **Dominicais**: os que constituem o patrimônio disponível sem destinação específica (como terrenos desafetados).',
    stepByStep: [
      '1º Praça pública (uso livre por todos) = Uso comum do povo.',
      '2º Sede da GCM (prédio para serviço público) = Uso especial.',
      '3º Terreno sem destinação/desafetado = Dominical.'
    ],
    whyWrong: [
      'Errada: inverteu uso comum com uso especial.',
      'Correta: sequência exata conforme o art. 99 do Código Civil.',
      'Errada: praça não é bem dominical.',
      'Errada: inverteu as três categorias.',
      'Errada: bens de município são bens públicos, não particulares.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Bens Públicos (art. 99 CC): Praça/Rua = Uso COMUM | Prédio de escola/GCM/hospital = Uso ESPECIAL | Terreno vazio desafetado (pode ser alienado após lei) = DOMINICAL.',
      flow: ['Praça = uso comum', 'Prédio da GCM = uso especial', 'Sem destinação = dominical'],
      why: 'Os exemplos literais do art. 99 CC aparecem quase inalterados nas questões.'
    },
    sources: [{ title: 'Código Civil (Lei nº 10.406/2002)', locator: 'Arts. 98 a 101 (Bens públicos)', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm' }]
  },
  {
    id: 'phb-adm-006',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Quanto ao regime jurídico da responsabilidade civil do Estado por **omissão** (ex.: falta de conservação ou omissão específica de dever de guarda), e quanto às causas excludentes da responsabilidade objetiva estatal, é CORRETO afirmar que:',
    options: [
      'O Brasil adota a teoria do risco integral como regra geral, nunca admitindo excludentes como culpa exclusiva da vítima.',
      'A culpa exclusiva da vítima, o caso fortuito ou força maior e o fato exclusivo de terceiro podem romper o nexo de causalidade e afastar a responsabilidade estatal na teoria do risco administrativo.',
      'Bens públicos dominicais são livremente sujeitos a usucapião por particulares após 10 anos de posse mansa.',
      'A responsabilidade por dano ambiental e nuclear segue a mesma regra subjetiva da omissão genérica.',
      'Concessionárias de serviço público não respondem objetivamente pelos danos causados a usuários e terceiros.'
    ],
    answer: 1,
    explanation: 'O art. 37, § 6º, da CF adota como regra geral a **teoria do risco administrativo** (responsabilidade objetiva que ADMITE excludentes de nexo causal: culpa exclusiva da vítima, fato exclusivo de terceiro e caso fortuito/força maior). A teoria do risco integral só se aplica excepcionalmente (ex.: dano nuclear). Além disso, nenhum bem público (nem dominical!) está sujeito a usucapião (art. 183, § 3º CF e Súmula 340 STF), e concessionárias respondem objetivamente (art. 37, § 6º).',
    stepByStep: [
      'Lembre da diferença entre Risco Administrativo (regra geral: admite excludentes do nexo causal) e Risco Integral (exceção absoluta: dano nuclear etc.).',
      'Cheque também: bens públicos NÃO sofrem usucapião (nem os dominicais!) e concessionárias de serviço público respondem objetivamente.'
    ],
    whyWrong: [
      'Errada: a regra geral brasileira é o risco ADMINISTRATIVO (admite excludentes), não risco integral.',
      'Correta: na teoria do risco administrativo, romper o nexo causal (culpa exclusiva da vítima, caso fortuito/força maior, fato exclusivo de terceiro) afasta o dever de indenizar.',
      'Errada: nenhum bem público (nem dominical) pode ser adquirido por usucapião (art. 183, § 3º e art. 191, parágrafo único da CF).',
      'Errada: dano nuclear (art. 21, XXIII, d, CF) e ambiental seguem responsabilidade objetiva sob risco integral.',
      'Errada: o art. 37, § 6º inclui expressamente as pessoas jurídicas de direito privado prestadoras de serviços públicos (como concessionárias).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Regra do Estado (art. 37 § 6º) = Risco ADMINISTRATIVO (objetiva COM excludentes: culpa exclusiva da vítima, força maior, fato exclusivo de 3º). E NENHUM bem público sofre usucapião!',
      flow: ['Risco Administrativo admite excludentes', 'Descarte Risco Integral como regra', 'Marque letra B'],
      why: 'Saber que o risco administrativo admite ruptura do nexo causal resolve as questões mais avançadas.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 37, § 6º e Art. 183, § 3º', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-007',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Quando a Administração Pública anula seus próprios atos eivados de vício de ilegalidade, ou os revoga por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, exerce o princípio da:',
    options: [
      'Inafastabilidade da jurisdição',
      'Autotutela administrativa (Súmula 473 do STF)',
      'Indisponibilidade absoluta da forma',
      'Reserva legal tributária',
      'Moralidade privada'
    ],
    answer: 1,
    explanation: 'Pela **Súmula 473 do STF**, a Administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial. Isso concretiza o princípio da **Autotutela**.',
    stepByStep: [
      'Identifique o poder/princípio de a própria Administração rever seus atos sem esperar provocação judicial.',
      'Anular ilegal + revogar inconveniente = Autotutela (Súmula 473 STF).'
    ],
    whyWrong: [
      'Errada: inafastabilidade (art. 5º, XXXV CF) garante acesso ao Poder Judiciário.',
      'Correta: princípio da autotutela consagrado pelas Súmulas 346 e 473 do STF.',
      'Errada: não corresponde ao controle interno de ilegalidade e mérito.',
      'Errada: reserva legal tributária pertence ao Direito Tributário.',
      'Errada: o princípio administrativo é a moralidade pública.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Administração corrige seus próprios atos (anula ilegal / revoga inconveniente) = AUTOTUTELA (Súmula 473 STF).',
      flow: ['"Administração anula/revoga seus próprios atos"', 'Súmula 473 STF', 'Marque Autotutela'],
      why: 'Súmula 473 do STF é uma das mais citadas em provas administrativas.'
    },
    sources: [{ title: 'STF — Súmula 473 / Lei nº 9.784/1999 (art. 53)', locator: 'Autotutela administrativa', url: 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=1602' }]
  },
  {
    id: 'phb-dh-001',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-teoria-dudh',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'easy',
    statement: 'O art. 11 da Declaração Universal dos Direitos Humanos (1948) consagra uma garantia penal fundamental segundo a qual todo ser humano acusado de um ato delituoso tem o direito de ser presumido inocente até que:',
    options: [
      'Seja indiciado pela autoridade policial em boletim de ocorrência.',
      'A sua culpabilidade tenha sido provada de acordo com a lei, em julgamento público no qual lhe tenham sido asseguradas todas as garantias necessárias à sua defesa.',
      'Seja preso em flagrante delito ou denunciado na imprensa local.',
      'Preste declarações iniciais na delegacia sem presença de defensor.',
      'Complete 48 horas de custódia preventiva administrativa.'
    ],
    answer: 1,
    explanation: 'O art. 11, item 1, da DUDH assegura a **presunção de inocência**: todo ser humano acusado de ato delituoso tem o direito de ser presumido inocente até que a sua culpabilidade tenha sido provada de acordo com a lei, em julgamento público no qual lhe tenham sido asseguradas todas as garantias necessárias à sua defesa.',
    stepByStep: [
      'Identifique o princípio do art. 11 da DUDH: presunção de inocência.',
      'Só cai com prova legal de culpabilidade em julgamento público com todas as garantias de defesa.'
    ],
    whyWrong: [
      'Errada: indiciamento policial não afasta presunção de inocência.',
      'Correta: texto fiel ao art. 11.1 da Declaração Universal dos Direitos Humanos.',
      'Errada: prisão em flagrante ou exposição midiática não decreta culpa definitiva.',
      'Errada: não dispensa defesa nem julgamento legal.',
      'Errada: não existe perda da presunção de inocência por prazo de custódia.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Presunção de inocência (art. 11 DUDH / art. 5º LVII CF): só cai após prova legal + julgamento com ampla defesa (trânsito em julgado na CF/88).',
      flow: ['Presumido inocente até...', 'Prova legal + julgamento público + garantias de defesa', 'Marque letra B'],
      why: 'Base comum entre a DUDH e o art. 5º, LVII da Constituição brasileira.'
    },
    sources: [{ title: 'ONU / UNICEF — Declaração Universal dos Direitos Humanos', locator: 'Art. 11, item 1', url: 'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos' }]
  },
  {
    id: 'phb-dh-002',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-pacto-sao-jose',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'medium',
    statement: 'O art. 7º, item 5, do Pacto de São José da Costa Rica determina que toda pessoa detida ou retida deve ser conduzida, sem demora, à presença de um juiz ou outra autoridade autorizada pela lei a exercer funções judiciais. No Brasil, esse dispositivo fundamenta diretamente:',
    options: [
      'O interrogatório coercitivo sem advogado.',
      'A audiência de custódia.',
      'A prisão administrativa para averiguação sem flagrante.',
      'O segredo absoluto sobre o local da detenção perante a família.',
      'A dispensa de exame de corpo de delito em lesões aparentes.'
    ],
    answer: 1,
    explanation: 'A condução rápida da pessoa presa à presença do juiz ("sem demora", no Brasil regulamentada em até 24 horas pelo CNJ e art. 310 do CPP) para verificar a legalidade da prisão e eventual ocorrência de tortura/maus-tratos é a **audiência de custódia**, fundamentada diretamente no art. 7º, item 5, do Pacto de São José da Costa Rica.',
    stepByStep: [
      'Conecte "preso conduzido sem demora à presença de um juiz" (art. 7º, 5 do Pacto) ao instituto processual brasileiro.',
      'Instituto correspondente = Audiência de custódia.'
    ],
    whyWrong: [
      'Errada: o preso tem direito a assistência de advogado e ao silêncio.',
      'Correta: a audiência de custódia implementa diretamente o art. 7º, 5 da Convenção Americana.',
      'Errada: prisão para averiguação sem flagrante ou mandado judicial é inconstitucional.',
      'Errada: a prisão deve ser comunicada imediatamente à família ou pessoa indicada.',
      'Errada: o exame de corpo de delito é garantia essencial contra tortura.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Art. 7º, item 5, Pacto de São José ("conduzido sem demora ao juiz") = AUDIÊNCIA DE CUSTÓDIA (24h).',
      flow: ['Preso → presença do juiz sem demora', 'Pacto de São José', 'Marque Audiência de custódia'],
      why: 'Tema central na interseção entre Direitos Humanos e atuação das forças de segurança.'
    },
    sources: [{ title: 'OEA — Convenção Americana sobre Direitos Humanos', locator: 'Art. 7º, item 5', url: 'https://www.oas.org/dil/port/tratados_B-32_Convencao_Americana_sobre_Direitos_Humanos.htm' }]
  },
  {
    id: 'phb-dh-003',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-uso-forca-seguranca',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'medium',
    statement: 'Segundo a Lei nº 13.060/2014 (uso de instrumentos de menor potencial ofensivo pelos agentes de segurança pública), sempre que do uso da força resultar ferimento em pessoas, é obrigatório ao agente/órgão:',
    options: [
      'Aguardar o término do turno para verificar se houve reclamação formal.',
      'Assegurar a imediata prestação de assistência e socorro médico aos feridos, bem como comunicar o ocorrido à família ou à pessoa por eles indicada.',
      'Omitir o registro no boletim caso o ferido tenha resistido à abordagem.',
      'Recolher o ferido sem atendimento médico diretamente ao presídio estadual.',
      'Impedir que qualquer equipe de saúde acesse o local antes da perícia administrativa.'
    ],
    answer: 1,
    explanation: 'O art. 3º da Lei nº 13.060/2014 (em sintonia com os Princípios Básicos da ONU sobre Uso da Força) obriga que, sempre que do uso da força praticada pelos agentes de segurança pública decorrerem ferimentos em pessoas, deverá ser assegurada a **imediata prestação de assistência e socorro médico aos feridos**, bem como a **comunicação do ocorrido à família ou à pessoa por eles indicada**.',
    stepByStep: [
      'Recorde o dever ético e legal após qualquer uso da força com feridos (art. 3º da Lei 13.060/2014 e ONU):',
      '1) Socorro médico imediato; 2) Comunicação à família ou pessoa indicada; 3) Registro em relatório circunstanciado.'
    ],
    whyWrong: [
      'Errada: a assistência médica deve ser IMEDIATA.',
      'Correta: texto fiel ao art. 3º da Lei nº 13.060/2014.',
      'Errada: é obrigatório registrar e justificar qualquer uso da força com lesão.',
      'Errada: prioridade absoluta é o socorro médico à vida e integridade.',
      'Errada: socorro médico tem prioridade sobre formalidades.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Feriu ao usar a força (Lei 13.060/14, art. 3º)? Duas obrigações imediatas: Socorro médico + Avisar família/pessoa indicada!',
      flow: ['Uso da força causou ferimento', 'Socorro imediato + comunicar família', 'Marque letra B'],
      why: 'Proteção à vida e transparência regem os protocolos de força.'
    },
    sources: [{ title: 'Lei nº 13.060/2014', locator: 'Art. 3º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13060.htm' }]
  },
  {
    id: 'phb-dh-004',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-uso-forca-seguranca',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'medium',
    statement: 'De acordo com a Lei nº 9.455/1997 (Lei dos Crimes de Tortura), aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las:',
    options: [
      'Fica isento de responsabilidade penal, respondendo apenas na esfera administrativa.',
      'Incorre na mesma pena de reclusão do autor executor da tortura (2 a 8 anos), sem distinção.',
      'Incorre na pena de detenção de um a quatro anos (tortura-omissão).',
      'Responde apenas se houver morte da vítima.',
      'Só pode ser punido se tiver participado financeiramente do delito.'
    ],
    answer: 2,
    explanation: 'O art. 1º, § 2º, da Lei nº 9.455/1997 pune a chamada **tortura imprópria / omissão**: "Aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de **detenção de um a quatro anos**." (Atenção: não é reclusão de 2 a 8 anos como o executor, e sim detenção de 1 a 4 anos!).',
    stepByStep: [
      'Diferencie quem PRATICA a tortura (reclusão 2 a 8 anos) de quem SE OMITE tendo dever de evitar ou apurar (§ 2º).',
      'Omissão na Lei de Tortura (§ 2º) = detenção de 1 a 4 anos.'
    ],
    whyWrong: [
      'Errada: a omissão é crime autônomo previsto no art. 1º, § 2º.',
      'Errada: pegadinha clássica — a pena do omitente é menor (detenção 1 a 4 anos), não a mesma de reclusão 2 a 8 anos.',
      'Correta: texto exato do art. 1º, § 2º, da Lei nº 9.455/1997.',
      'Errada: não depende de resultado morte.',
      'Errada: basta omissão dolosa diante do dever de evitar ou apurar.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Lei de Tortura (9.455/97): Executor = Reclusão 2–8 anos. Quem se OMITE (dever de evitar/apurar) = DETENÇÃO 1–4 anos (crime próprio!).',
      flow: ['Omitiu tendo dever de evitar/apurar?', 'Responde por crime!', 'Pena = detenção 1 a 4 anos'],
      why: 'A diferença entre reclusão (2–8) e detenção (1–4) na omissão é a questão mais cobrada dessa lei.'
    },
    sources: [{ title: 'Lei nº 9.455/1997 — Crimes de Tortura', locator: 'Art. 1º, § 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9455.htm' }]
  },
  {
    id: 'phb-dh-005',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-teoria-dudh',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'easy',
    statement: 'Segundo o art. 3º da Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais), qual é o PRIMEIRO princípio mínimo de atuação enumerado para as guardas municipais?',
    options: [
      'Emprego prioritário de armamento letal em todas as rondas.',
      'Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.',
      'Subordinação disciplinar direta às Forças Armadas.',
      'Repressão criminal investigativa com dispensa de mandado judicial.',
      'Sigilo total das operações perante a ouvidoria municipal.'
    ],
    answer: 1,
    explanation: 'O art. 3º da Lei nº 13.022/2014 estabelece cinco princípios mínimos de atuação das guardas municipais, colocando em **inciso I**: "proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas" (seguidos de preservação da vida/redução do sofrimento, patrulhamento preventivo, compromisso com evolução social e uso progressivo da força).',
    stepByStep: [
      'Recorde o art. 3º da Lei 13.022/2014 (os 5 princípios mínimos).',
      'Inciso I = proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.'
    ],
    whyWrong: [
      'Errada: o inciso V consagra o uso progressivo da força, não armamento letal prioritário.',
      'Correta: texto literal do art. 3º, inciso I, da Lei nº 13.022/2014.',
      'Errada: GCM tem caráter civil municipal.',
      'Errada: GCM não exerce investigação criminal repressiva.',
      'Errada: a lei prevê controle externo/interno por ouvidoria e corregedoria.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Art. 3º Lei 13.022/14 (Princípios GCM): I - Direitos humanos/cidadania | II - Preservação da vida | III - Patrulhamento preventivo | IV - Evolução social | V - Uso progressivo da força.',
      flow: ['1º princípio do Estatuto da GCM', 'Proteção dos direitos humanos fundamentais', 'Marque letra B'],
      why: 'Saber que Direitos Humanos abre o art. 3º do Estatuto une Direitos Humanos e Legislação Municipal.'
    },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 3º, incisos I a V', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-dh-006',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-pacto-sao-jose',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'hard',
    statement: 'No Sistema Interamericano de Direitos Humanos (regido pela Convenção Americana), diferencie corretamente os papéis da **Comissão Interamericana de Direitos Humanos** e da **Corte Interamericana de Direitos Humanos**:',
    options: [
      'Apenas indivíduos isolados podem ingressar com ação judicial direta na Corte Interamericana sem passar antes pela Comissão.',
      'A Comissão recebe petições individuais e emite recomendações/relatórios; apenas os Estados-Partes e a própria Comissão têm direito de submeter um caso à Corte Interamericana (que profere sentenças vinculantes).',
      'A Comissão tem sede em San José da Costa Rica e profere sentenças condenatórias definitivas contra municípios.',
      'A Corte Interamericana tem competência exclusivamente consultiva, não julgando violações concretas.',
      'Ambas exigem dispensa prévia de esgotamento dos recursos internos do país em todos os casos.'
    ],
    answer: 1,
    explanation: 'No Sistema Interamericano: **indivíduos e ONGs** apresentam petições à **Comissão Interamericana** (órgão quasi-judicial com sede em Washington, que investiga e faz recomendações). Somente **Estados-Partes** e a **Comissão** podem submeter o caso à **Corte Interamericana** (órgão jurisdicional com sede em San José, Costa Rica, que profere sentenças definitivas e vinculantes). Regra geral exige esgotamento prévio dos recursos internos.',
    stepByStep: [
      'Lembre quem pode acionar a Corte Interamericana diretamente: APENAS Comissão ou Estados-Partes (nunca o cidadão sozinho!).',
      'Cidadão/ONG peticiona à Comissão (Washington); a Corte (San José) julga e emite sentenças obrigatórias.'
    ],
    whyWrong: [
      'Errada: pelo art. 61 da Convenção Americana, indivíduos NÃO têm acesso direto à Corte.',
      'Correta: descreve com precisão a divisão de competências e legitimados do sistema interamericano.',
      'Errada: a sede da Comissão fica em Washington D.C. (EUA) e quem profere sentença é a Corte (San José).',
      'Errada: a Corte tem função contenciosa (julga casos e condena Estados) além da função consultiva.',
      'Errada: o esgotamento prévio dos recursos internos é requisito de admissibilidade (com exceções de demora injustificada/inexistência).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Sistema Interamericano: Cidadão → Comissão (Washington, recomendações) → Corte (San José, sentença obrigatória; SÓ Comissão ou Estado acionam a Corte!).',
      flow: ['Indivíduo NÃO vai direto à Corte', 'Comissão = recebe petições e recomenda', 'Corte = julga e sentença vincula'],
      why: 'Saber que o cidadão não aciona a Corte diretamente resolve a maior parte das questões do Sistema OEA.'
    },
    sources: [{ title: 'OEA — Convenção Americana sobre Direitos Humanos', locator: 'Arts. 44, 46 e 61', url: 'https://www.oas.org/dil/port/tratados_B-32_Convencao_Americana_sobre_Direitos_Humanos.htm' }]
  },
  {
    id: 'phb-dh-007',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-uso-forca-seguranca',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'medium',
    statement: 'Na escala do **uso diferenciado (progressivo) da força** pelos agentes de segurança pública, diante de um cidadão que desobedece verbalmente a uma ordem de afastamento sem portar armas e sem apresentar agressão física, a conduta técnica e proporcional mais adequada inicialmente é:',
    options: [
      'Empregar disparo de advertência com arma de fogo para o alto.',
      'Aplicar imediatamente golpe traumático na região da cabeça.',
      'Manter distância segura, empregar verbalização firme e clara e, se necessário ao controle físico proporcional, recorrer a técnicas de controle de contato ou instrumentos de menor potencial ofensivo conforme resistência.',
      'Imobilizar com algemas antes mesmo de dirigir qualquer orientação verbal.',
      'Abandonar o atendimento para evitar qualquer interação com o cidadão.'
    ],
    answer: 2,
    explanation: 'O modelo do uso progressivo da força exige proporcionalidade ao nível de resistência/ameaça: para resistência passiva ou verbalização hostil sem arma/agressão letal, prioriza-se **presença, verbalização firme** e, apenas se insuficiente diante de resistência física, técnicas de controle suaves/de contato ou menos letais. Disparos de advertência são contraindicados pelas normas de segurança e Lei 13.060/2014.',
    stepByStep: [
      'Avalie o nível de ameaça do cidadão: desobediência verbal, desarmado, sem agressão física.',
      'Aplique a resposta proporcional: distância de segurança + verbalização clara (e não arma de fogo nem golpe traumático letal).'
    ],
    whyWrong: [
      'Errada: "tiro de advertência" não é técnica recomendada pelos manuais de uso da força nem pela Lei 13.060/2014 devido ao risco de ricochete e vítimas.',
      'Errada: golpe em região letal (cabeça) contra resistência meramente verbal é absolutamente desproporcional.',
      'Correta: aplica legalidade, necessidade e proporcionalidade na gradação da força.',
      'Errada: algemas exigem resistência, receio de fuga ou perigo físico (SV 11).',
      'Errada: o agente não deve se omitir do dever preventivo.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Escada do Uso da Força: Presença física → Verbalização → Controle de contato → Técnicas de submissão → Menor potencial ofensivo → Força letal (só risco de morte/lesão grave). Nunca "tiro de advertência"!',
      flow: ['Meça a resistência (só verbal)', 'Responda no mesmo degrau (verbalização + distância)', 'Descarte tiro de advertência e golpe letal'],
      why: 'Provas de segurança cobram sempre a correspondência exata entre o nível da agressão e o degrau da força.'
    },
    sources: [{ title: 'Lei nº 13.060/2014 / Portaria Interministerial nº 4.226/2010', locator: 'Diretrizes sobre Uso da Força', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13060.htm' }]
  }
];
