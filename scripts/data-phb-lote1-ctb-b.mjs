export const LOTE1_CTB_B = [
  {
    id: 'phb-ctb-051',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 44 do CTB, ao aproximar-se de qualquer tipo de cruzamento, o condutor do veículo deve:',
    options: [
      'Acelerar para cruzar o mais rápido possível antes do outro fluxo.',
      'Demonstrar prudência especial, transitando em velocidade moderada, de forma que possa deter seu veículo com segurança para dar passagem a pedestre e a veículos que tenham o direito de preferência.',
      'Acionar o pisca-alerta em todos os cruzamentos urbanos.',
      'Usar luz alta intermitente durante o dia para pedir passagem.',
      'Ignorar pedestres caso não haja faixa pintada no solo.'
    ],
    answer: 1,
    explanation: 'O art. 44 do CTB exige que, ao se aproximar de qualquer cruzamento, o condutor demonstre **prudência especial**, transitando em **velocidade moderada**, pronto para parar com segurança e dar passagem a pedestres e veículos preferenciais.',
    stepByStep: ['Aproximação de cruzamento = prudência especial + velocidade moderada (art. 44 CTB).'],
    whyWrong: [
      'Errada: acelerar em cruzamento contraria o dever de prudência.',
      'Correta: texto literal do art. 44 do CTB.',
      'Errada: pisca-alerta só se usa em imobilizações ou emergência (art. 40, V).',
      'Errada: luz alta contínua ofusca.',
      'Errada: pedestres têm proteção mesmo fora da faixa quando já iniciaram travessia.'
    ],
    shortcut: { type: 'EXATO', text: 'Cruzamento (art. 44 CTB) = Prudência especial + Velocidade moderada.', flow: ['Art. 44 CTB', 'Prudência especial + velocidade moderada'], why: 'Norma geral básica de direção defensiva no CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 44', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-052',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Conforme o art. 40, inciso V, do CTB, o condutor utilizará o **pisca-alerta** exclusivamente nas seguintes situações:',
    options: [
      'Em movimento sob chuva forte nas vias urbanas.',
      'Em imobilizações ou situações de emergência, e quando a regulamentação da via assim o determinar.',
      'Sempre que estacionar em fila dupla para compras rápidas.',
      'Ao entrar em rotatórias sem semáforo.',
      'Para indicar conversão à direita ou à esquerda.'
    ],
    answer: 1,
    explanation: 'Pelo art. 40, V, do CTB, o pisca-alerta só deve ser usado em **imobilizações ou situações de emergência**, ou quando a **regulamentação da via assim o determinar** (e não em movimento sob chuva, nem para justificar fila dupla!).',
    stepByStep: ['Pisca-alerta = imobilização / emergência / determinação da via (art. 40, V).'],
    whyWrong: [
      'Errada: sob chuva em movimento usa-se luz baixa, NÃO pisca-alerta!',
      'Correta: texto literal do art. 40, inciso V, do CTB.',
      'Errada: pisca-alerta não torna lícita a fila dupla.',
      'Errada: usa-se seta direcional para conversões/saídas.',
      'Errada: conversão usa luz indicadora de direção (seta), não pisca-alerta.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Chuva em movimento = LUZ BAIXA (não pisca-alerta!). Pisca-alerta = imobilização, emergência ou placa mandando.', flow: ['Imobilização/emergência/sinalização = Pisca-alerta'], why: 'Pegadinha clássica sobre uso do pisca-alerta na chuva.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 40, inciso V', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-053',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Nos termos do art. 175 do CTB, utilizar-se de veículo para demonstrar ou exibir manobra perigosa, mediante arrancada brusca, derrapagem ou frenagem com deslizamento ou arrastamento de pneus, constitui:',
    options: [
      'Infração média apenas.',
      'Infração grave sem suspensão.',
      'Infração gravíssima, multa (10x), suspensão do direito de dirigir e apreensão/remoção do veículo (além de recolhimento da CNH).',
      'Infração leve em pátios abertos.',
      'Conduta permitida fora do horário comercial.'
    ],
    answer: 2,
    explanation: 'O art. 175 do CTB pune exibir manobra perigosa ("cavalo de pau", arrancada/frenagem com arrastamento de pneus) como infração **gravíssima**, com multa multiplicada por **10**, suspensão do direito de dirigir, recolhimento da CNH e remoção do veículo (e em dobro na reincidência em 12 meses).',
    stepByStep: ['Manobra perigosa / derrapagem (art. 175) = Gravíssima 10x + suspensão CNH + remoção/recolhimento.'],
    whyWrong: [
      'Errada: não é média.',
      'Errada: prevê suspensão e fator 10x.',
      'Correta: art. 175 do CTB (gravíssima 10x + suspensão + medidas administrativas).',
      'Errada: não é leve.',
      'Errada: proibida em qualquer horário na via pública.'
    ],
    shortcut: { type: 'EXATO', text: 'Racha (173), Competição (174) e Manobra perigosa (175) = GRAVÍSSIMA 10x + Suspensão + Recolhe CNH + Remove veículo!', flow: ['Arts. 173–175 CTB', 'Gravíssima 10x + Suspensão'], why: 'Bloco uniforme de punição severa no CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 175', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-054',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 203 do CTB, ultrapassar pela **contramão** outro veículo nas curvas, aclives e declives sem visibilidade suficiente, nas faixas de pedestre, nas pontes/viadutos/túneis, ou onde houver linha contínua amarela constitui:',
    options: [
      'Infração média.',
      'Infração grave.',
      'Infração gravíssima com multa multiplicada por 5 (5x).',
      'Infração leve.',
      'Infração gravíssima sem fator multiplicador.'
    ],
    answer: 2,
    explanation: 'Pelo art. 203 do CTB (com redação da Lei nº 12.971/2014), ultrapassar pela contramão em locais proibidos (curvas/aclives sem visibilidade, faixas de pedestres, pontes/viadutos/túneis, veículos parados em fila e linha contínua amarela) é infração **gravíssima**, com multa multiplicada por **5 (5x)** (e em dobro na reincidência em 12 meses).',
    stepByStep: ['Ultrapassagem proibida pela contramão (art. 203) = Gravíssima 5x (diferente de forçar passagem entre veículos, art. 191, que é 10x!).'],
    whyWrong: [
      'Errada: não é média.',
      'Errada: é gravíssima 5x.',
      'Correta: art. 203 do CTB — gravíssima com fator multiplicador 5x.',
      'Errada: não é leve.',
      'Errada: possui multiplicador 5x.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Ultrapassar na contramão em local proibido (art. 203) = Gravíssima 5x. Forçar passagem entre veículos (art. 191) = Gravíssima 10x!', flow: ['Art. 203 = 5x', 'Art. 191 = 10x'], why: 'Saber os multiplicadores (5x vs 10x) resolve questões de nível médio/difícil.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 203, incisos I a V', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-055',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 220 do CTB, deixar de reduzir a velocidade do veículo de forma compatível com a segurança do trânsito ao aproximar-se de passeatas, aglomerações, cortejos, ou quando houver má visibilidade/chuva/neblina, constitui infração:',
    options: ['Leve', 'Média', 'Grave (ou gravíssima se próximo a escola/hospital/embarque)', 'Gravíssima apenas para ônibus', 'Sem previsão no CTB'],
    answer: 2,
    explanation: 'No art. 220 do CTB, a maior parte dos incisos (passeatas, chuva/neblina, trecho em obras, cruzamento não sinalizado etc.) configura infração **grave**; já os incisos XIII e XIV (aproximar-se de escola, hospital, estação de embarque/desembarque ou local de intensa movimentação de pedestres sem reduzir a velocidade) elevam para **gravíssima**.',
    stepByStep: ['Art. 220: regra geral = Grave; perto de escola/hospital/estação de pedestres (XIII e XIV) = Gravíssima.'],
    whyWrong: [
      'Errada: não é leve.',
      'Errada: não é média.',
      'Correta: descreve exatamente a regra geral (grave) e a exceção qualificada (gravíssima) do art. 220.',
      'Errada: vale para todos os veículos.',
      'Errada: está tipificada no art. 220.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 220 (não reduzir velocidade): Regra = GRAVE | Escola / Hospital / Estação (XIII e XIV) = GRAVÍSSIMA!', flow: ['Passeata/chuva/obras = Grave', 'Escola/hospital = Gravíssima'], why: 'Estrutura típica de cobrança do art. 220.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 220, incisos I a XIV', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-056',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Segundo o art. 189 do CTB, deixar de dar passagem aos veículos precedidos de batedores, de socorro de incêndio e salvamento, de polícia, de operação e fiscalização de trânsito e às ambulâncias, quando em serviço de urgência e devidamente identificados por dispositivos regulamentados de alarme sonoro e iluminação intermitente, é infração:',
    options: ['Leve', 'Média', 'Grave', 'Gravíssima', 'Apenas advertência'],
    answer: 3,
    explanation: 'Deixar de dar passagem a veículos de emergência em serviço de urgência devidamente identificados (art. 189 do CTB) é infração **gravíssima** (7 pontos + multa).',
    stepByStep: ['Não abrir passagem para ambulância/polícia/bombeiro em urgência = art. 189 = Gravíssima.'],
    whyWrong: [
      'Errada: não é leve.',
      'Errada: não é média.',
      'Errada: não é grave.',
      'Correta: art. 189 do CTB — infração gravíssima.',
      'Errada: não é mera advertência.'
    ],
    shortcut: { type: 'EXATO', text: 'Bloqueou ambulância/viatura/bombeiro em urgência (art. 189) ou seguiu atrás aproveitando o corredor (art. 190)? Art. 189 = Gravíssima; Art. 190 = Grave.', flow: ['Não deu passagem (189) = Gravíssima'], why: 'Distinção útil entre art. 189 e art. 190.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 189 e 190', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-057',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Conforme o art. 193 do CTB, transitar com o veículo em **calçadas, passeios, passarelas, ciclovias, ciclofaixas, ilhas, refúgios, ajardinamentos, canteiros centrais e divisores de pista** constitui:',
    options: [
      'Infração média.',
      'Infração grave.',
      'Infração gravíssima, com penalidade de multa multiplicada por 3 (3x).',
      'Infração leve para motocicletas.',
      'Permitido para desviar de congestionamentos.'
    ],
    answer: 2,
    explanation: 'Transitar (circular em movimento) sobre calçadas, passeios, ciclovias ou canteiros (art. 193 do CTB) é infração **gravíssima**, com multa multiplicada por **3 (3x)**.',
    stepByStep: [
      'Separe ESTACIONAR na calçada (art. 181, VIII = Grave + remoção) de TRANSITAR na calçada (art. 193 = Gravíssima 3x!).'
    ],
    whyWrong: [
      'Errada: é gravíssima 3x.',
      'Errada: grave é estacionar (181, VIII); transitar (193) é gravíssima 3x.',
      'Correta: art. 193 do CTB — gravíssima (3x).',
      'Errada: moto na calçada também comete gravíssima 3x.',
      'Errada: nunca é permitido desviar de congestionamento pela calçada.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'ESTACIONAR na calçada (181, VIII) = Grave + Remoção. TRANSITAR na calçada/ciclovia (193) = Gravíssima 3x!', flow: ['Em movimento sobre calçada = art. 193 = Gravíssima 3x'], why: 'A diferença entre estacionar e transitar na calçada é muito testada.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 193', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-058',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 195 do CTB, **desobedecer às ordens emanadas da autoridade competente de trânsito ou de seus agentes** configura:',
    options: ['Infração leve', 'Infração média', 'Infração grave', 'Infração gravíssima', 'Crime inafiançável'],
    answer: 2,
    explanation: 'Pelo art. 195 do CTB, desobedecer às ordens emanadas da autoridade competente de trânsito ou de seus agentes é infração **grave** (5 pontos) e penalidade de multa.',
    stepByStep: ['Desobedecer ordem do agente de trânsito = art. 195 CTB = Infração GRAVE.'],
    whyWrong: [
      'Errada: não é leve.',
      'Errada: não é média.',
      'Correta: art. 195 do CTB — infração grave.',
      'Errada: apesar de parecer gravíssima, o art. 195 classifica como GRAVE.',
      'Errada: não é crime inafiançável.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Pegadinha clássica! Desobedecer ordem do agente de trânsito (art. 195) = GRAVE (5 pontos), não gravíssima!', flow: ['Art. 195 CTB', 'Natureza = Grave'], why: 'Muitos candidatos chutam gravíssima por achar que ordem do agente está no topo da hierarquia.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 195', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-059',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 230, inciso V, do CTB, conduzir o veículo que **não esteja registrado e devidamente licenciado** constitui:',
    options: [
      'Infração média e retenção apenas.',
      'Infração grave e recolhimento da CNH.',
      'Infração gravíssima, penalidade de multa e medida administrativa de remoção do veículo.',
      'Infração leve, se o IPVA estiver quitado.',
      'Infração gravíssima sem medida administrativa.'
    ],
    answer: 2,
    explanation: 'Conduzir veículo não registrado ou não devidamente licenciado (art. 230, V, CTB) é infração **gravíssima**, com multa e medida administrativa de **remoção do veículo** ao pátio (salvo regularização imediata no local quando possível nos termos da Lei 14.229/2021).',
    stepByStep: ['Veículo sem registro/licenciamento (art. 230, V) = Gravíssima + multa + remoção.'],
    whyWrong: [
      'Errada: não é média nem apenas retenção.',
      'Errada: é gravíssima e prevê remoção.',
      'Correta: art. 230, V, do CTB.',
      'Errada: IPVA pago não substitui o licenciamento anual (CRLV-e).',
      'Errada: prevê remoção do veículo.'
    ],
    shortcut: { type: 'EXATO', text: 'Sem licenciamento / sem placa / chassi adulterado (art. 230 I, IV, V) = GRAVÍSSIMA + Remoção!', flow: ['Sem licenciamento (art. 230, V)', 'Gravíssima + Remoção'], why: 'Item constante em operações de blitz.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 230, inciso V', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-060',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'Segundo o art. 271, § 9º, do CTB, quando o veículo estiver irregularmente estacionado e o condutor ou responsável **estiver presente** no momento da chegada do guincho e se dispuser a sanar a irregularidade retirando o veículo antes do início da operação de remoção:',
    options: [
      'Não caberá remoção ao depósito nem cobrança de guincho, mantendo-se a autuação pela infração cometida (salvo quando o veículo não puder circular com segurança).',
      'O agente deve rebocar o veículo obrigatoriamente assim mesmo para punir o infrator.',
      'Cancela-se também a multa administrativa pelo estacionamento proibido.',
      'Aplica-se suspensão automática da CNH por 6 meses.',
      'Cobra-se taxa integral de diária do pátio municipal.'
    ],
    answer: 0,
    explanation: 'Pelo art. 271, §§ 9º e 9º-A, do CTB, não caberá remoção nos casos em que a irregularidade puder ser sanada no local da infração (ou quando o condutor regulariza a situação antes da operação de remoção), mantendo-se porém a lavratura do auto de infração pela falta já cometida.',
    stepByStep: ['A remoção é medida administrativa para desobstruir/garantir segurança, não punição.', 'Se o condutor retira o carro antes de iniciar o guinchamento e pode circular com segurança, não se remove — mas a multa continua valendo!'],
    whyWrong: [
      'Correta: evita remoção desnecessária quando sanada antes, preservando a autuação.',
      'Errada: remoção não é vingança; se sanada antes, não se guincha.',
      'Errada: sanar depois não apaga a infração cometida.',
      'Errada: não existe suspensão automática por isso.',
      'Errada: sem ingresso no depósito não há diária.'
    ],
    shortcut: { type: 'EXATO', text: 'Motorista apareceu antes do guincho e pode sair com segurança? NÃO remove, MAS mantém a multa!', flow: ['Sanada antes da remoção', 'Sem guincho + com multa'], why: 'Princípio da proporcionalidade no art. 271 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 271, § 9º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-061',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Conforme o art. 145 do CTB, para habilitar-se nas categorias **D** ou **E** (ou para conduzir veículo de transporte coletivo de passageiros, de escolares, de emergência ou de produto perigoso), o candidato deverá preencher, entre outros, o requisito de ser maior de:',
    options: ['18 anos', '19 anos', '21 anos', '25 anos', '30 anos'],
    answer: 2,
    explanation: 'O art. 145, inciso I, do CTB exige **ser maior de 21 (vinte e um) anos** para habilitar-se nas categorias D e E ou conduzir veículos de transporte coletivo, escolares, de emergência ou produtos perigosos.',
    stepByStep: ['CNH A/B/C = 18 anos (imputável).', 'CNH D / E / emergência / escolar / coletivo / perigoso = maior de 21 anos (art. 145, I).'],
    whyWrong: [
      'Errada: 18 anos basta para A, B e C (após 1 ano de B).',
      'Errada: não é 19 anos.',
      'Correta: art. 145, inciso I, do CTB — maior de 21 anos.',
      'Errada: não é 25 anos.',
      'Errada: não é 30 anos.'
    ],
    shortcut: { type: 'EXATO', text: 'Idade mínima CNH D, E e cursos especializados (emergência/escolar/coletivo) = 21 ANOS (art. 145, I CTB).', flow: ['D, E ou veículo de emergência', '21 anos'], why: 'Dado numérico clássico do art. 145.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 145, inciso I', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-062',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 143, § 1º, e art. 145 do CTB, para habilitar-se na categoria **C** (veículo de carga > 3.500 kg de PBT), o condutor deve estar habilitado no mínimo há _____ ano(s) na categoria **B** e não ter cometido mais de uma infração gravíssima nos últimos 12 meses:',
    options: ['6 meses', '1 ano', '2 anos', '3 anos', '5 anos'],
    answer: 1,
    explanation: 'Pelo art. 143, § 1º, do CTB, para habilitar-se na **categoria C**, o condutor deverá estar habilitado no mínimo há **1 (um) ano** na **categoria B** e não ter cometido mais de uma infração gravíssima nos últimos 12 meses (alteração da Lei nº 14.071/2020 — antes exigia zero grave/gravíssima/reincidente em média).',
    stepByStep: ['Para C: mínimo 1 ano de B.', 'Para D: mínimo 2 anos de B ou 1 ano de C.', 'Para E: mínimo 1 ano de C (ou D).'],
    whyWrong: [
      'Errada: não existe prazo de 6 meses para C.',
      'Correta: mínimo de 1 ano na categoria B.',
      'Errada: 2 anos de B é exigência para pular direto da B para a D.',
      'Errada: não é 3 anos.',
      'Errada: não é 5 anos.'
    ],
    shortcut: { type: 'EXATO', text: 'Escada de mudança de categoria: B → C (1 ano de B) | B → D (2 anos de B) ou C → D (1 ano de C) | C/D → E (1 ano de C ou D).', flow: ['B para C = 1 ano'], why: 'Resumo completo dos interstícios entre categorias.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 143, § 1º e 145', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-063',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Conforme o art. 231, inciso VII, do CTB, transitar com o veículo efetuando transporte remunerado de pessoas ou bens, quando não for licenciado para esse fim (salvo casos de força maior ou com permissão da autoridade competente — transporte clandestino), configura:',
    options: [
      'Infração leve.',
      'Infração média.',
      'Infração gravíssima, penalidade de multa e medida administrativa de remoção do veículo.',
      'Infração grave apenas.',
      'Conduta livre sem necessidade de autorização municipal.'
    ],
    answer: 2,
    explanation: 'Pela Lei nº 13.855/2019, o transporte remunerado irregular (clandestino) de passageiros ou bens no art. 231, inciso VIII (e transporte escolar irregular no VII) foi elevado para infração **gravíssima** + multa + **remoção do veículo**.',
    stepByStep: ['Transporte remunerado clandestino de passageiros/bens sem licença = Gravíssima + Remoção (art. 231, VIII).'],
    whyWrong: [
      'Errada: não é leve.',
      'Errada: era média antes de 2019, hoje é gravíssima.',
      'Correta: gravíssima + multa + remoção do veículo.',
      'Errada: é gravíssima.',
      'Errada: transporte remunerado depende de autorização/licenciamento específico.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Transporte clandestino / escolar sem autorização (art. 231, VII e VIII) = GRAVÍSSIMA + Remoção (atualizado pela Lei 13.855/2019).', flow: ['Transporte clandestino', 'Gravíssima + Remoção'], why: 'Tema relevante para fiscalização municipal urbana.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 231, incisos VII e VIII', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-064',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 176 do CTB, deixar o condutor envolvido em sinistro **com vítima** de prestar ou providenciar socorro à vítima, podendo fazê-lo; de adotar providências para evitar perigo para o trânsito no local; de preservar o local para facilitar o trabalho da polícia e da perícia; ou de identificar-se ao policial e prestar-lhe informações, configura:',
    options: [
      'Infração grave com 5 pontos.',
      'Infração gravíssima, multa (5x), suspensão do direito de dirigir e recolhimento do documento de habilitação.',
      'Infração média com advertência.',
      'Infração gravíssima sem suspensão.',
      'Apenas responsabilidade civil, sem infração administrativa.'
    ],
    answer: 1,
    explanation: 'O art. 176 do CTB pune essas condutas após sinistro com vítima como infração **gravíssima**, multa multiplicada por **5 (5x)**, **suspensão do direito de dirigir** e recolhimento da CNH (sem prejuízo de eventual crime do art. 304 ou 305 se aplicável).',
    stepByStep: ['Sinistro com vítima + omissão/abandono/não preservação (art. 176) = Gravíssima 5x + suspensão CNH + recolhimento CNH.'],
    whyWrong: [
      'Errada: é gravíssima 5x com suspensão.',
      'Correta: texto fiel ao art. 176 do CTB.',
      'Errada: não é média.',
      'Errada: impõe suspensão do direito de dirigir.',
      'Errada: além da esfera penal/civil, gera grave sanção administrativa.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 176 CTB (omissão em sinistro com vítima) = Gravíssima 5x + Suspensão + Recolhimento da CNH.', flow: ['Art. 176 CTB', 'Gravíssima 5x + Suspensão'], why: 'Cobra os deveres do condutor no local do sinistro.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 176, incisos I a V', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-065',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'easy',
    statement: 'Na sinalização semafórica de controle de fluxo de veículos (Anexo II do CTB), a indicação luminosa de cor **amarela** (isolada, antes do vermelho) significa:',
    options: [
      'Acelerar imediatamente para atravessar o cruzamento antes que feche.',
      'Atenção, devendo o condutor deter o veículo, salvo se já estiver em condição em que não possa parar com segurança.',
      'Conversão obrigatória à direita.',
      'Via exclusiva de ônibus urbanos.',
      'Parada obrigatória imediata mesmo se estiver no meio do cruzamento.'
    ],
    answer: 1,
    explanation: 'Pelo Anexo II do CTB, a luz amarela no semáforo indica **Atenção**: o condutor deve parar o veículo, salvo se já se encontrar tão próximo do cruzamento que a parada não possa ser feita com segurança (caso em que deve concluir a travessia com cautela).',
    stepByStep: ['Luz amarela = Atenção: parar se houver segurança para deter o veículo antes da linha de retenção.'],
    whyWrong: [
      'Errada: acelerar no amarelo é direção agressiva e perigosa.',
      'Correta: definição oficial do Anexo II do CTB.',
      'Errada: não indica conversão obrigatória.',
      'Errada: não designa faixa exclusiva.',
      'Errada: se já está no meio do cruzamento ou sem distância segura de frenagem, deve concluir com segurança.'
    ],
    shortcut: { type: 'EXATO', text: 'Amarelo = ATENÇÃO (parar, salvo se já não puder fazê-lo com segurança).', flow: ['Luz amarela', 'Parar se houver segurança'], why: 'Conceito básico do Anexo II.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Sinalização Semafórica', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-066',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Nos gestos do **condutor** previstos no Anexo II do CTB (quando sinaliza com o braço esquerdo fora do veículo), estender o braço esquerdo horizontalmente **para fora, com o antebraço dobrado para cima (em ângulo reto)** significa:',
    options: [
      'Dobrar à esquerda.',
      'Dobrar à direita.',
      'Diminuir a marcha ou parar.',
      'Seguir em frente com urgência.',
      'Dar marcha à ré.'
    ],
    answer: 1,
    explanation: 'Nos gestos do condutor (Anexo II do CTB): braço esquerdo estendido horizontalmente reto = **dobrar à esquerda**; antebraço dobrado **para cima** = **dobrar à direita**; braço movimentado **para cima e para baixo** (ou inclinado para baixo) = **diminuir a marcha ou parar**.',
    stepByStep: [
      'Braço esquerdo reto para fora = Esquerda.',
      'Braço esquerdo dobrado para CIMA = Direita.',
      'Braço esquerdo para cima e para baixo (oscilando) = Diminuir a marcha ou parar.'
    ],
    whyWrong: [
      'Errada: dobrar à esquerda é braço totalmente estendido horizontalmente.',
      'Correta: antebraço esquerdo dobrado para cima = dobrar à direita.',
      'Errada: diminuir/parar é movimento oscilante vertical do braço.',
      'Errada: não existe gesto de condutor para acelerar.',
      'Errada: não existe gesto de braço específico para ré.'
    ],
    shortcut: { type: 'EXATO', text: 'Gestos do condutor (braço esquerdo): Reto = Esquerda | Dobrado p/ CIMA = Direita | Balançando p/ baixo = Diminuir/Parar.', flow: ['Antebraço p/ cima', 'Dobrar à direita'], why: 'Questão clássica do Anexo II do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Gestos de Condutores', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-067',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Nos termos do art. 291, § 1º, do CTB, aos crimes de **lesão corporal culposa na direção de veículo automotor** (art. 303), aplicam-se as regras dos arts. 74, 76 e 88 da Lei nº 9.099/1995 (composição civil, transação penal e representação), EXCETO se o agente estiver:',
    options: [
      'Conduzindo veículo de cor escura à noite.',
      'Sob a influência de álcool ou qualquer outra substância psicoativa; participando de corrida/disputa não autorizada ("racha"); ou transitando em velocidade superior à máxima permitida em 50 km/h.',
      'Com o licenciamento vencido há menos de 30 dias.',
      'Sem o triângulo de sinalização no porta-malas.',
      'Com apenas um passageiro no banco de trás.'
    ],
    answer: 1,
    explanation: 'O art. 291, § 1º, do CTB afasta os benefícios despenalizadores da Lei nº 9.099/95 (e torna a ação penal pública incondicionada + exige inquérito policial) quando o autor da lesão corporal culposa (art. 303) estiver: I – sob influência de álcool/psicoativos; II – em racha/exibição não autorizada; III – em velocidade superior à máxima em **50 km/h** (atenção: 50 km/h a mais, não 50%!).',
    stepByStep: [
      '3 exceções do art. 291, § 1º na lesão culposa (art. 303):',
      '1) Álcool/droga; 2) Racha/exibição não autorizada; 3) Excesso de +50 km/h acima da máxima.'
    ],
    whyWrong: [
      'Errada: cor do veículo ou horário noturno não afastam a Lei 9.099.',
      'Correta: elenca exatamente os três incisos do art. 291, § 1º, do CTB.',
      'Errada: atraso no licenciamento não consta do art. 291, § 1º.',
      'Errada: falta de triângulo não consta do art. 291, § 1º.',
      'Errada: irrelevante para o art. 291, § 1º.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Lesão culposa (art. 303) perde os benefícios da Lei 9.099 se tiver: Álcool/droga OU Racha OU +50 km/h (50 km/h, não 50%!).', flow: ['Álcool + Racha + +50 km/h', 'Sem Lei 9.099 + Inquérito Policial'], why: 'A diferença entre "50 km/h" (art. 291 § 1º) e "50%" (art. 218 III) é pegadinha clássica.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 291, §§ 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-068',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'hard',
    statement: 'Segundo o art. 307 do CTB, violar a suspensão ou a proibição de se obter a permissão ou a habilitação para dirigir veículo automotor **imposta com fundamento neste Código**:',
    options: [
      'Gera apenas multa administrativa, nunca crime.',
      'Configura crime de trânsito punido com detenção de seis meses a um ano e multa, com nova imposição adicional de idêntico prazo de suspensão ou de proibição.',
      'Só é crime se houver atropelamento.',
      'Aplica-se inclusive se a suspensão foi exclusivamente administrativa, segundo o STJ, sem qualquer distinção.',
      'É punida apenas com advertência judicial.'
    ],
    answer: 1,
    explanation: 'O art. 307 do CTB tipifica a violação da suspensão ou proibição imposta com fundamento no CTB com **detenção de 6 meses a 1 ano e multa, com nova imposição adicional de idêntico prazo de suspensão/proibição**. (Observação importante: o STJ entende que o tipo penal do art. 307 refere-se à violação de suspensão/proibição **judicial**, enquanto dirigir com suspensão administrativa pura configura a infração gravíssima do art. 162, II + cassação do art. 263, I!).',
    stepByStep: ['Conheça a pena literal do art. 307: detenção 6m–1a + multa + nova suspensão/proibição por igual prazo.'],
    whyWrong: [
      'Errada: é crime previsto no art. 307 do CTB.',
      'Correta: texto literal do art. 307, caput, do CTB.',
      'Errada: não exige atropelamento.',
      'Errada: o STJ distingue suspensão judicial (crime do art. 307) de suspensão administrativa (infração do art. 162, II / cassação).',
      'Errada: prevê detenção e multa.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 307 CTB: Violou suspensão/proibição JUDICIAL = Detenção 6m–1a + multa + dobra/novo prazo igual de suspensão!', flow: ['Art. 307 CTB', 'Detenção + multa + novo prazo igual'], why: 'Literalidade do art. 307.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 307', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-069',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'De acordo com o art. 24, inciso VI, do CTB, a competência para executar a fiscalização de trânsito em vias terrestres, edificações de uso público e edificações privadas de uso coletivo (como estacionamentos de shoppings), autuar e aplicar medidas administrativas pelas infrações de circulação, estacionamento e parada nas vias municipais, pertence:',
    options: [
      'Exclusivamente à Polícia Rodoviária Federal.',
      'Aos órgãos e entidades executivos de trânsito dos Municípios (e aos agentes por eles designados, incluindo guardas municipais com competência de trânsito nos termos da lei).',
      'Apenas ao Exército Brasileiro.',
      'Exclusivamente ao Ministério Público Estadual.',
      'A síndicos de condomínios privados sem vínculo público.'
    ],
    answer: 1,
    explanation: 'O art. 24, VI, do CTB (com inclusão da Lei nº 13.281/2016) atribui aos órgãos executivos de trânsito dos **Municípios** a fiscalização inclusive em edificações privadas de uso coletivo (exclusivamente para vagas reservadas a PcD/idosos) e nas vias municipais, podendo ser exercida por agentes de trânsito ou guardas municipais designados/conveniados (STF Tema 472 e Lei 13.022/2014, art. 5º, VI).',
    stepByStep: ['Fiscalização urbana municipal (inclusive vagas PcD/idosos em shoppings = uso coletivo) pertence ao órgão executivo de trânsito municipal.'],
    whyWrong: [
      'Errada: PRF atua em rodovias e estradas federais.',
      'Correta: competência municipal do art. 24, VI, do CTB.',
      'Errada: Exército não fiscaliza trânsito urbano.',
      'Errada: MP não é órgão executivo de trânsito.',
      'Errada: poder de polícia sancionador é estatal indelegável.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 24, VI CTB: Município fiscaliza vias urbanas E vagas especiais em estacionamento privado de uso coletivo (ex.: shopping).', flow: ['Município = art. 24 CTB', 'GCM pode atuar (STF Tema 472 / LC 010/2017)'], why: 'Liga diretamente o CTB à atuação da GCM de Parnaíba.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 24, inciso VI', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-070',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Nos termos do art. 280, § 4º, do CTB, o **agente da autoridade de trânsito** competente para lavrar o auto de infração poderá ser:',
    options: [
      'Exclusivamente servidor da Polícia Rodoviária Federal.',
      'Servidor civil, estatutário ou celetista ou, ainda, policial militar designado pela autoridade de trânsito com jurisdição sobre a via no âmbito de sua competência.',
      'Qualquer cidadão que fotografe uma infração com seu telefone celular.',
      'Funcionário terceirizado de empresa privada de guincho.',
      'Exclusivamente delegado de polícia civil.'
    ],
    answer: 1,
    explanation: 'O art. 280, § 4º, do CTB define expressamente que o agente da autoridade de trânsito competente para lavrar o auto de infração poderá ser **servidor civil, estatutário ou celetista ou, ainda, policial militar designado pela autoridade de trânsito** com jurisdição sobre a via.',
    stepByStep: ['Quem pode lavrar auto de infração (art. 280, § 4º): servidor civil (estatutário ou celetista) ou PM designado por convênio/autoridade.'],
    whyWrong: [
      'Errada: PRF atua nas rodovias federais, não tem exclusividade nacional.',
      'Correta: texto literal do art. 280, § 4º, do CTB.',
      'Errada: cidadão comum não lavra auto de infração.',
      'Errada: terceirizado de guincho não possui poder de polícia para autuar.',
      'Errada: delegado não é o agente exclusivo de trânsito.'
    ],
    shortcut: { type: 'EXATO', text: 'Agente autuador (art. 280, § 4º): Servidor civil (estatutário/celetista) OU Policial Militar designado!', flow: ['Art. 280, § 4º CTB', 'Servidor civil ou PM designado'], why: 'Literalidade do § 4º do art. 280.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 280, § 4º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-071',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 181, inciso XVII, do CTB, estacionar o veículo em **desacordo com as condições regulamentadas especificamente pela sinalização** (ex.: placa "Estacionamento Regulamentado" fora do horário ou sem o cartão/tíquete de zona azul) constitui infração:',
    options: ['Leve', 'Média', 'Grave, com multa e remoção do veículo', 'Gravíssima', 'Sem previsão de remoção'],
    answer: 2,
    explanation: 'A Lei nº 13.146/2015 elevou o art. 181, inciso XVII (estacionar em desacordo com as condições regulamentadas pela sinalização — placa "Estacionamento Regulamentado") de infração leve para **infração grave**, com multa e **remoção do veículo**.',
    stepByStep: ['Desacordo com Estacionamento Regulamentado (art. 181, XVII) = GRAVE + Remoção.'],
    whyWrong: [
      'Errada: era leve antes de 2015; foi elevada para grave.',
      'Errada: não é média.',
      'Correta: art. 181, XVII — grave + multa + remoção.',
      'Errada: gravíssima é vaga de PcD/idoso (inciso XX).',
      'Errada: prevê remoção do veículo.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Estacionamento Regulamentado irregular (art. 181, XVII) = GRAVE + Remoção (não é mais leve!).', flow: ['Art. 181, XVII', 'Grave + Remoção'], why: 'Alteração consolidada pela Lei 13.146/2015.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 181, inciso XVII', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-072',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'De acordo com o art. 181, inciso IX, do CTB, estacionar o veículo onde houver **guia de calçada (meio-fio) rebaixada destinada à entrada ou saída de veículos** (garagem) constitui:',
    options: [
      'Infração leve sem remoção.',
      'Infração média, multa e remoção do veículo.',
      'Infração gravíssima com suspensão da CNH.',
      'Permitido se o condutor deixar o pisca-alerta ligado.',
      'Infração apenas se houver placa de proibido estacionar junto ao portão.'
    ],
    answer: 1,
    explanation: 'Pelo art. 181, inciso IX, do CTB, estacionar bloqueando guia rebaixada destinada à entrada ou saída de veículos é infração **média** (4 pontos), com penalidade de multa e medida administrativa de **remoção do veículo** — independentemente de haver placa no portão.',
    stepByStep: ['Estacionar em guia rebaixada / garagem (art. 181, IX) = Infração MÉDIA + Remoção do veículo.'],
    whyWrong: [
      'Errada: é média e cabe remoção.',
      'Correta: art. 181, inciso IX — média + multa + remoção.',
      'Errada: não é gravíssima nem suspende CNH.',
      'Errada: pisca-alerta não autoriza fechar garagem.',
      'Errada: a própria guia rebaixada já configura a proibição legal.'
    ],
    shortcut: { type: 'EXATO', text: 'Fechou garagem / guia rebaixada (art. 181, IX) = MÉDIA + Remoção!', flow: ['Guia rebaixada = Média + Remoção'], why: 'Ocorrência diária atendida pela GCM/trânsito.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 181, inciso IX', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-073',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 96 do CTB, os veículos classificam-se quanto à **tração**, à **espécie** e à **categoria**. Quanto à **categoria**, uma viatura oficial pertencente à Prefeitura Municipal de Parnaíba classifica-se como veículo:',
    options: ['Particular', 'De aluguel', 'Oficial', 'De aprendizagem', 'De representação diplomática'],
    answer: 2,
    explanation: 'O art. 96, inciso III, do CTB classifica os veículos quanto à categoria em: a) **oficial**; b) representação diplomática/consular; c) particular; d) de aluguel; e) de aprendizagem. Viaturas da União, Estados, DF e Municípios pertencem à categoria **oficial**.',
    stepByStep: ['Tração: automotor/elétrico/animal/reboque. Espécie: passageiros/carga/misto/especial/tração/coleção. Categoria: Oficial, Particular, Aluguel, Aprendizagem, Diplomática.'],
    whyWrong: [
      'Errada: particular é veículo privado sem fim oficial/aluguel.',
      'Errada: aluguel é táxi, ônibus de concessão, frete.',
      'Correta: veículos de entes públicos pertencem à categoria oficial (art. 96, III, a).',
      'Errada: aprendizagem é carro de autoescola.',
      'Errada: diplomática é de embaixadas/consulados.'
    ],
    shortcut: { type: 'EXATO', text: 'Classificação art. 96 CTB: Viatura municipal = Categoria OFICIAL.', flow: ['Categoria de viatura pública = Oficial'], why: 'Classificação simples e frequente do art. 96.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 96, inciso III', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-074',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 148-A do CTB, os condutores das categorias **C, D e E** deverão comprovar resultado negativo em **exame toxicológico** para a obtenção e a renovação da CNH, além da realização de exame toxicológico periódico a cada _____ para condutores com idade inferior a 70 anos:',
    options: ['1 ano', '2 anos e 6 meses', '3 anos', '5 anos', '10 anos'],
    answer: 1,
    explanation: 'Nos termos do art. 148-A, § 2º, do CTB, condutores das categorias C, D e E com idade inferior a 70 anos devem realizar exame toxicológico periódico a cada **2 anos e 6 meses** (30 meses), contado da obtenção ou renovação da CNH.',
    stepByStep: ['Exame toxicológico periódico (categorias C, D e E, < 70 anos) = a cada 2 anos e 6 meses (30 meses).'],
    whyWrong: [
      'Errada: não é anual.',
      'Correta: art. 148-A, § 2º — a cada 2 anos e 6 meses.',
      'Errada: 3 anos é a validade do exame médico para ≥ 70 anos.',
      'Errada: 5 anos é a validade do exame médico para 50–69 anos.',
      'Errada: 10 anos é a validade do exame médico para < 50 anos.'
    ],
    shortcut: { type: 'EXATO', text: 'Toxicológico periódico (C, D, E < 70 anos) = 2 anos e 6 meses (30 meses)!', flow: ['Art. 148-A, § 2º', '2 anos e 6 meses'], why: 'Prazo muito cobrado após a Lei 14.071/2020 e atualizações.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 148-A, § 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-075',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'Segundo o art. 67-C do CTB, em relação ao **tempo de direção** dos motoristas profissionais de transporte rodoviário de passageiros e de cargas, é vedado ao motorista dirigir por mais de _____ horas ininterruptas:',
    options: ['3 horas e meia', '4 horas', '5 horas e meia', '8 horas', '10 horas'],
    answer: 2,
    explanation: 'Pelo art. 67-C do CTB (Lei nº 13.103/2015), é vedado ao motorista profissional dirigir por mais de **5 horas e meia ininterruptas** veículos de transporte rodoviário coletivo de passageiros ou de cargas (exigindo descanso de 30 minutos a cada 6 horas na condução de cargas ou 30 min a cada 4h em passageiros).',
    stepByStep: ['Teto ininterrupto sem parada para motorista profissional (art. 67-C) = 5 horas e meia (5h30).'],
    whyWrong: [
      'Errada: não é 3h30.',
      'Errada: 4h é o intervalo para descanso de 30 min em transporte de passageiros.',
      'Correta: máximo de 5 horas e meia ininterruptas (art. 67-C).',
      'Errada: 8h é jornada diária trabalhista padrão, não condução ininterrupta.',
      'Errada: não é 10 horas.'
    ],
    shortcut: { type: 'EXATO', text: 'Motorista profissional (art. 67-C): máximo 5h30 ininterruptas ao volante!', flow: ['Art. 67-C CTB', '5 horas e meia ininterruptas'], why: 'Regra de segurança viária do capítulo III-A do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 67-C', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-076',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Conforme o art. 268 do CTB, o infrator será submetido a **curso de reciclagem** na forma estabelecida pelo CONTRAN nas seguintes hipóteses, EXCETO:',
    options: [
      'Quando, sendo contumaz, for necessário à sua reeducação.',
      'Quando suspenso do direito de dirigir.',
      'Quando se envolver em sinistro grave para o qual haja contribuído, independentemente de processo judicial.',
      'Quando condenado judicialmente por delito de trânsito.',
      'Sempre que cometer uma única infração leve isolada.'
    ],
    answer: 4,
    explanation: 'O art. 268 do CTB enumera as hipóteses de curso de reciclagem: I – contumaz; II – suspenso do direito de dirigir; III – sinistro grave para o qual haja contribuído; IV – condenado judicialmente por delito de trânsito; V – a qualquer tempo, se constatado que coloca em risco a segurança do trânsito. Uma única infração leve isolada nunca impõe reciclagem.',
    stepByStep: ['Cheque o art. 268: contumaz, suspenso, sinistro grave, condenado por crime de trânsito ou risco à segurança.', 'Uma única infração leve (E) nunca gera curso de reciclagem.'],
    whyWrong: [
      'Errada: consta no art. 268, I.',
      'Errada: consta no art. 268, II.',
      'Errada: consta no art. 268, III.',
      'Errada: consta no art. 268, IV.',
      'Correta (exceção): uma única infração leve não obriga curso de reciclagem.'
    ],
    shortcut: { type: 'EXATO', text: 'Curso de reciclagem (art. 268): Suspenso / Contumaz / Sinistro grave / Condenado por crime de trânsito. Nunca por 1 multa leve!', flow: ['Comando pede EXCETO', '1 única infração leve não gera reciclagem'], why: 'Eliminação lógica pelo art. 268.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 268', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-077',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 290 do CTB, implicam **encerramento da instância administrativa** de julgamento de infrações e penalidades:',
    options: [
      'Apenas a decisão da JARI em primeira instância, sem possibilidade de recurso.',
      'O julgamento do recurso pelo órgão colegiado de segunda instância (CETRAN, CONTRANDIFE ou colegiado especial/CONTRAN) ou a não interposição do recurso no prazo legal.',
      'A simples lavratura do auto de infração pelo guarda na via pública.',
      'O pagamento da multa antes da defesa prévia impede o recurso? Não, mas encerra sempre na JARI.',
      'O parecer do Ministério Público em 5 dias.'
    ],
    answer: 1,
    explanation: 'Pelo art. 290 do CTB, implica encerramento da instância administrativa o **julgamento do recurso** pelas Juntas/órgãos de 2ª instância (arts. 288 e 289: CETRAN, CONTRANDIFE ou colegiado/CONTRAN conforme o caso) ou a **não interposição do recurso no prazo legal** (além da preclusão/não apresentação).',
    stepByStep: ['Instância administrativa tem 2 graus: JARI (1ª) → CETRAN/CONTRANDIFE/colegiado (2ª).', 'Encerra ao julgar em 2ª instância ou perder o prazo do recurso (art. 290).'],
    whyWrong: [
      'Errada: da decisão da JARI cabe recurso em 30 dias ao CETRAN/CONTRANDIFE (art. 288).',
      'Correta: reproduz fielmente o art. 290 do CTB.',
      'Errada: lavratura apenas inicia o procedimento, cabendo defesa prévia e recursos.',
      'Errada: o pagamento da multa não impede a interposição de recurso (art. 286, § 2º).',
      'Errada: não há parecer do MP nessa fase.'
    ],
    shortcut: { type: 'EXATO', text: 'Encerra instância administrativa (art. 290): Julgamento da 2ª instância (CETRAN) OU perda do prazo! (Pagar a multa NÃO impede recorrer!).', flow: ['Art. 290 CTB', '2ª instância ou não recorrer no prazo'], why: 'Importante lembrar também que pagar a multa não tira o direito de recorrer.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 286, 288 e 290', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-078',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'easy',
    statement: 'Segundo o art. 297 do CTB, a **multa reparatória** nos crimes de trânsito consiste no pagamento, mediante depósito judicial em favor da vítima ou de seus sucessores, de quantia calculada com base no prejuízo material resultante do crime, e:',
    options: [
      'Substitui a pena privativa de liberdade em todos os casos.',
      'Não poderá ser superior ao valor do prejuízo demonstrado no processo.',
      'Reverte integralmente para os cofres do órgão municipal de trânsito.',
      'É fixada pelo agente de trânsito no momento da abordagem.',
      'Dispensa prova do prejuízo material.'
    ],
    answer: 1,
    explanation: 'Nos termos do art. 297 do CTB, a multa reparatória é destinada à vítima/sucessores (não aos cofres públicos!), depende de prejuízo material resultante do crime, e **não poderá ser superior ao valor do prejuízo demonstrado no processo** (§ 1º).',
    stepByStep: ['Multa reparatória (art. 297) vai para a VÍTIMA (não para o órgão de trânsito) e limita-se ao prejuízo material provado (§ 1º).'],
    whyWrong: [
      'Errada: é pena/medida reparatória autônoma, não substitui automaticamente.',
      'Correta: texto literal do art. 297, § 1º, do CTB.',
      'Errada: vai para a vítima ou seus sucessores.',
      'Errada: é aplicada pelo juiz na sentença penal.',
      'Errada: exige prejuízo material demonstrado no processo.'
    ],
    shortcut: { type: 'EXATO', text: 'Multa reparatória (art. 297 CTB) = Vai para a VÍTIMA + teto = prejuízo material demonstrado!', flow: ['Favor da vítima', 'Teto = prejuízo demonstrado'], why: 'Regra específica do art. 297.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 297, caput e § 1º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-079',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 280 do CTB, ocorrendo infração prevista na legislação de trânsito, lavrar-se-á auto de infração, do qual constará obrigatoriamente, entre outros elementos:',
    options: [
      'Apenas o nome completo do condutor, dispensando a placa se o carro estiver em movimento.',
      'Tipificação da infração; local, data e hora do cometimento; caracteres da placa de identificação do veículo, sua marca e espécie, e outros elementos julgados necessários à sua identificação; o prontuário do condutor, sempre que possível; identificação do órgão/entidade e da autoridade ou agente autuador ou equipamento que comprovar a infração.',
      'Assinatura obrigatória do infrator, sem a qual o auto de infração é nulo de pleno direito.',
      'Valor exato da multa em reais já convertido com juros.',
      'Comprovante de residência atualizado do proprietário.'
    ],
    answer: 1,
    explanation: 'O art. 280 do CTB lista os requisitos do auto de infração (tipificação, local/data/hora, placa/marca/espécie, prontuário sempre que possível, identificação do órgão/agente/equipamento). Atenção: a **assinatura do infrator NÃO é obrigatória** para validade do auto (quando presente e assina, vale apenas como notificação da autuação pelo § 3º).',
    stepByStep: ['Confira os incisos I a V do art. 280 CTB.', 'Lembre da pegadinha: assinatura do infrator NÃO é obrigatória (não anula o auto se ele se recusar a assinar!).'],
    whyWrong: [
      'Errada: placa é elemento essencial; nome do condutor nem sempre é possível na abordagem remota.',
      'Correta: reproduz fielmente os incisos I a V do art. 280 do CTB.',
      'Errada: recusa em assinar não invalida o auto de infração.',
      'Errada: não exige cálculo em reais no auto.',
      'Errada: não consta do auto de infração.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Auto de Infração (art. 280): Assinatura do infrator NÃO é obrigatória! Se ele assinar na hora, vale como notificação da autuação.', flow: ['Descarte "assinatura obrigatória"', 'Confirme placa/tipificação/local/data/hora/agente'], why: 'Uma das dúvidas práticas mais frequentes sobre autuações.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 280, incisos I a VI', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-080',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'Conforme o art. 270, § 2º, do CTB, não sendo possível sanar a falha no local da infração (em caso de retenção), o veículo, desde que ofereça condições de segurança para circulação, poderá ser liberado e entregue a condutor regularmente habilitado, mediante:',
    options: [
      'Recolhimento do Certificado de Licenciamento Anual (CLA/CRLV), contra apresentação de recibo, assinalando-se prazo razoável ao condutor para regularizar a situação, não superior a 30 dias.',
      'Apreensão definitiva do veículo com leilão automático em 10 dias.',
      'Recolhimento permanente da CNH por 12 meses.',
      'Pagamento imediato da multa em dinheiro ao agente na pista.',
      'Autorização assinada pelo prefeito municipal.'
    ],
    answer: 0,
    explanation: 'Pelo art. 270, § 2º, do CTB, quando não for possível sanar a falha no local da infração, desde que o veículo ofereça condições de segurança para circulação, será liberado a condutor habilitado mediante **recolhimento do Certificado de Licenciamento Anual**, contra recibo, com prazo de regularização **não superior a 30 dias**.',
    stepByStep: ['Retenção sem conserto imediato + carro seguro para rodar = libera mediante recolhimento do CLA/CRLV + prazo de até 30 dias para vistoria/regularização.'],
    whyWrong: [
      'Correta: texto literal do art. 270, § 2º, do CTB.',
      'Errada: leilão ocorre após 60 dias em depósito (art. 328), não na retenção segura.',
      'Errada: não recolhe CNH por 12 meses nesse caso.',
      'Errada: agente nunca recebe dinheiro de multa na via.',
      'Errada: não há intervenção do prefeito.'
    ],
    shortcut: { type: 'EXATO', text: 'Retenção segura sem conserto na hora (art. 270, § 2º) = Recolhe CLA/CRLV + prazo de até 30 DIAS para regularizar!', flow: ['Oferece segurança?', 'Recolhe CLA + até 30 dias'], why: 'Literalidade do § 2º do art. 270.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 270, § 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  }
];
