export const LOTE1_CTB_A = [
  {
    id: 'phb-ctb-021',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'Nos termos do art. 61, § 1º, II, do Código de Trânsito Brasileiro, onde não existir sinalização regulamentadora, a velocidade máxima permitida nas **estradas** (vias rurais não pavimentadas) para todos os veículos é de:',
    options: ['40 km/h', '50 km/h', '60 km/h', '80 km/h', '90 km/h'],
    answer: 2,
    explanation: 'O art. 61, § 1º, II, "b", do CTB estabelece que nas estradas (vias rurais não pavimentadas) a velocidade máxima sem sinalização é de **60 km/h** para todos os tipos de veículos.',
    stepByStep: [
      'Diferencie rodovia (rural pavimentada) de estrada (rural não pavimentada).',
      'Em estradas sem sinalização: limite único de 60 km/h.'
    ],
    whyWrong: [
      'Errada: 40 km/h é o limite de via coletora urbana.',
      'Errada: 50 km/h não é limite padrão rural do art. 61.',
      'Correta: 60 km/h nas estradas (art. 61, § 1º, II, b).',
      'Errada: 80 km/h é via de trânsito rápido urbana.',
      'Errada: 90 km/h vale para veículos pesados em rodovias.'
    ],
    shortcut: { type: 'EXATO', text: 'Estrada (terra / não pavimentada) sem placa = 60 km/h único!', flow: ['Estrada = não pavimentada', 'Limite único art. 61 = 60 km/h'], why: 'Distinção clássica entre rodovia e estrada.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 61, § 1º, II, b', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-022',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 61 do CTB (com redação da Lei nº 13.281/2016), nas **rodovias de pista dupla** sem sinalização regulamentadora, as velocidades máximas para **automóveis, camionetas e motocicletas** e para **os demais veículos** (como caminhões e ônibus) são, respectivamente:',
    options: ['110 km/h e 90 km/h', '100 km/h e 80 km/h', '120 km/h e 100 km/h', '90 km/h e 80 km/h', '110 km/h e 80 km/h'],
    answer: 0,
    explanation: 'Nas rodovias de pista dupla (art. 61, § 1º, II, "a", 1): **110 km/h** para automóveis, camionetas, caminhonetes e motocicletas; e **90 km/h** para os demais veículos. (Em pista simples: 100 km/h e 90 km/h).',
    stepByStep: [
      'Pista dupla: leves/motos = 110 km/h; pesados/demais = 90 km/h.',
      'Pista simples: leves/motos = 100 km/h; pesados/demais = 90 km/h.'
    ],
    whyWrong: [
      'Correta: 110 km/h (leves/motos) e 90 km/h (demais veículos) em pista dupla.',
      'Errada: 100 km/h é o limite de pista simples para automóveis/motos.',
      'Errada: 120 km/h não é limite padrão sem placa no CTB.',
      'Errada: 90 km/h é o teto dos demais veículos, não dos automóveis em pista dupla.',
      'Errada: para os demais veículos é 90 km/h (não 80 km/h).'
    ],
    shortcut: { type: 'EXATO', text: 'Rodovia pista DUPLA = 110 / 90 km/h | Rodovia pista SIMPLES = 100 / 90 km/h.', flow: ['Pista dupla → 110 (leves) e 90 (demais)'], why: 'Os demais veículos ficam em 90 km/h tanto em pista dupla quanto em simples.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 61, § 1º, II, a', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-023',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'De acordo com o art. 29, inciso I, e art. 30 do CTB, a circulação de veículos nas vias terrestres abertas à circulação pública far-se-á pelo lado _____, admitindo-se as exceções devidamente sinalizadas; e a ultrapassagem deverá ser feita pela _____, salvo quando o veículo a ser ultrapassado estiver sinalizando o propósito de entrar à esquerda:',
    options: [
      'esquerdo / direita',
      'direito / esquerda',
      'direito / direita sempre',
      'central / esquerda',
      'esquerdo / esquerda'
    ],
    answer: 1,
    explanation: 'Pelo art. 29, I, a circulação faz-se pelo **lado direito** da via; e pelo art. 29, IX, a ultrapassagem de outro veículo em movimento deverá ser feita pela **esquerda**, obedecida a sinalização regulamentar e as demais normas, exceto quando o veículo a ser ultrapassado estiver sinalizando entrar à esquerda.',
    stepByStep: [
      'Mão brasileira de circulação: lado direito (art. 29, I).',
      'Regra geral de ultrapassagem: pela esquerda (art. 29, IX).'
    ],
    whyWrong: [
      'Errada: inverteu os lados.',
      'Correta: circulação pela direita e ultrapassagem pela esquerda.',
      'Errada: ultrapassar pela direita em regra é infração.',
      'Errada: não se circula pelo eixo central.',
      'Errada: não se circula pela esquerda no Brasil.'
    ],
    shortcut: { type: 'EXATO', text: 'Circula pela DIREITA; ultrapassa pela ESQUERDA (salvo se o da frente for entrar à esquerda).', flow: ['Circulação = direita', 'Ultrapassagem = esquerda'], why: 'Norma básica do art. 29 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 29, incisos I e IX', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-024',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 36 do CTB, o condutor que for ingressar numa via procedente de um lote lindeiro (garagem, posto de combustível ou estacionamento privado) deverá:',
    options: [
      'Ter preferência absoluta sobre os veículos da via principal se já estiver com o pisca ligado.',
      'Dar preferência aos veículos e pedestres que por ela estejam transitando.',
      'Buzinar continuamente e ingressar sem reduzir a marcha.',
      'Aguardar apenas os veículos pesados, tendo preferência sobre ciclistas e pedestres.',
      'Entrar diretamente na faixa da esquerda para ganhar velocidade.'
    ],
    answer: 1,
    explanation: 'O art. 36 do CTB determina que o condutor que for ingressar numa via, procedente de um lote lindeiro a essa via, deverá dar preferência aos veículos e pedestres que por ela estejam transitando.',
    stepByStep: [
      'Quem sai de lote lindeiro (garagem/estacionamento) entra na via pública vindo de área privada.',
      'Portanto, deve ceder preferência tanto a veículos quanto a pedestres (art. 36).'
    ],
    whyWrong: [
      'Errada: pisca não dá preferência a quem sai de garagem/lote lindeiro.',
      'Correta: texto expresso do art. 36 do CTB.',
      'Errada: buzina contínua é infração e não confere preferência.',
      'Errada: pedestres na calçada têm prioridade absoluta.',
      'Errada: deve ingressar com segurança pela faixa mais próxima, cedendo passagem.'
    ],
    shortcut: { type: 'EXATO', text: 'Saiu de garagem / posto / lote lindeiro (art. 36 CTB)? Dá preferência a TODOS (veículos e pedestres).', flow: ['Origem: lote lindeiro', 'Preferência: quem já está na via/calçada'], why: 'Regra clara do art. 36 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 36', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-025',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'De acordo com o art. 70 do CTB, os pedestres que estiverem atravessando a via sobre as faixas delimitadas para esse fim terão prioridade de passagem, EXCETO:',
    options: [
      'Em vias arteriais sem semáforo.',
      'Nos locais com sinalização semafórica, onde deverão ser respeitadas as disposições do respectivo código (sinal luminoso).',
      'Quando estiver chovendo forte.',
      'Em horários de pico comercial.',
      'Diante de motocicletas e ônibus.'
    ],
    answer: 1,
    explanation: 'O art. 70 do CTB garante prioridade de passagem ao pedestre na faixa, exceto nos locais com sinalização semafórica (onde vale o foco do semáforo). Além disso, onde houver foco de pedestres, concluída a travessia iniciada no verde, os condutores devem aguardar o término (art. 70, parágrafo único).',
    stepByStep: [
      'Faixa SEM semáforo = prioridade do pedestre.',
      'Faixa COM semáforo = obedece ao sinal luminoso.'
    ],
    whyWrong: [
      'Errada: sem semáforo, a prioridade é do pedestre.',
      'Correta: exceção expressa do art. 70, caput, do CTB.',
      'Errada: chuva não retira a prioridade do pedestre.',
      'Errada: horário de pico não afasta a regra.',
      'Errada: todos os veículos devem respeitar a faixa.'
    ],
    shortcut: { type: 'EXATO', text: 'Faixa de pedestre: SEM semáforo = Pedestre manda | COM semáforo = Semáforo manda (art. 70 CTB).', flow: ['Tem semáforo no local?', 'Sim → respeita foco luminoso'], why: 'Literalidade do art. 70 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 70', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-026',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'hard',
    statement: 'Segundo o art. 68, § 1º, do CTB, o ciclista desmontado empurrando a bicicleta equipara-se em direitos e deveres:',
    options: [
      'Ao condutor de ciclomotor.',
      'Ao pedestre.',
      'Ao motociclista.',
      'Ao veículo de tração animal.',
      'Ao veículo de carga leve.'
    ],
    answer: 1,
    explanation: 'Nos termos do art. 68, § 1º, do CTB, o ciclista **desmontado empurrando a bicicleta equipara-se ao pedestre** em direitos e deveres (podendo utilizar calçadas e faixas de pedestres).',
    stepByStep: [
      'Pedalando = veículo (bicicleta).',
      'Desmontado empurrando = equipara-se ao PEDESTRE (art. 68, § 1º).'
    ],
    whyWrong: [
      'Errada: ciclomotor é veículo motorizado até 50cc.',
      'Correta: texto expresso do art. 68, § 1º, do CTB.',
      'Errada: motocicleta é veículo automotor.',
      'Errada: tração animal envolve semovente.',
      'Errada: não é veículo de carga.'
    ],
    shortcut: { type: 'EXATO', text: 'Ciclista DESMONTADO empurrando a bike = PEDESTRE (art. 68, § 1º CTB).', flow: ['Desmontou e empurrou?', 'Vira pedestre'], why: 'Regra clássica de provas de trânsito.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 68, § 1º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-027',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'No Sistema Nacional de Trânsito (art. 7º e art. 16 do CTB), qual órgão colegiado funciona junto a cada órgão executivo de trânsito para **julgar os recursos interpostos contra penalidades** impostas por esse órgão?',
    options: [
      'CONTRAN',
      'DENATRAN / SENATRAN',
      'JARI (Junta Administrativa de Recursos de Infrações)',
      'Polícia Rodoviária Federal',
      'DETRAN exclusivamente'
    ],
    answer: 2,
    explanation: 'Nos termos dos arts. 16 e 17 do CTB, junto a cada órgão ou entidade executivos de trânsito ou rodoviário funcionará uma **JARI (Junta Administrativa de Recursos de Infrações)**, órgão colegiado responsável pelo julgamento em 1ª instância dos recursos interpostos contra penalidades por eles impostas.',
    stepByStep: [
      'CONTRAN = normativo máximo federal. SENATRAN = executivo máximo da União. DETRAN = executivo estadual.',
      'JARI = órgão colegiado julgador de recursos administrativos em 1ª instância.'
    ],
    whyWrong: [
      'Errada: CONTRAN é órgão máximo normativo e consultivo.',
      'Errada: SENATRAN (antigo DENATRAN) é o órgão máximo executivo de trânsito da União.',
      'Correta: JARI julga recursos contra penalidades impostas pelo respectivo órgão.',
      'Errada: PRF é órgão de fiscalização rodoviária federal.',
      'Errada: DETRAN é órgão executivo estadual.'
    ],
    shortcut: { type: 'EXATO', text: 'Julga recurso de multa em 1ª instância = JARI (art. 16 CTB); 2ª instância estadual/municipal = CETRAN.', flow: ['Recurso contra multa', '1ª instância = JARI'], why: 'Organização básica do SNT.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 16 e 17', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-028',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 29, § 2º, do CTB, respeitadas as normas de circulação e conduta, em ordem decrescente de responsabilidade pela segurança no trânsito, os veículos de **maior porte** serão sempre responsáveis pela segurança dos:',
    options: [
      'De menor porte, os motorizados pelos não motorizados e, juntos, pela incolumidade dos pedestres.',
      'De menor porte apenas, não havendo dever especial em relação a ciclistas ou pedestres.',
      'Pedestres apenas, sendo os ciclistas equiparados aos caminhões.',
      'Veículos de emergência exclusivamente.',
      'Veículos mais rápidos da faixa da esquerda.'
    ],
    answer: 0,
    explanation: 'O art. 29, § 2º, do CTB consagra o princípio da proteção ao mais vulnerável: os veículos de **maior porte** serão sempre responsáveis pela segurança dos **menores**, os **motorizados** pelos **não motorizados** e, juntos, pela **incolumidade dos pedestres**.',
    stepByStep: [
      'Monte a pirâmide de responsabilidade (art. 29, § 2º):',
      'Maior porte cuida do menor porte → Motorizado cuida do não motorizado → Todos cuidam do PEDESTRE.'
    ],
    whyWrong: [
      'Correta: texto literal do art. 29, § 2º, do CTB.',
      'Errada: inclui expressamente não motorizados e pedestres.',
      'Errada: ciclistas são não motorizados protegidos pelos motorizados.',
      'Errada: não se limita a veículos de emergência.',
      'Errada: não existe essa regra.'
    ],
    shortcut: { type: 'EXATO', text: 'Maior protege Menor → Motorizado protege Não Motorizado → Todos protegem Pedestre (art. 29, § 2º).', flow: ['Hierarquia de proteção', 'Pedestre no topo da proteção'], why: 'Princípio basilar do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 29, § 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-029',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'hard',
    statement: 'De acordo com o art. 38 e art. 39 do CTB, durante a manobra de mudança de direção para a **esquerda** em via urbana de mão única, o condutor deve aproximar-se o máximo possível do:',
    options: [
      'Bordo direito da pista.',
      'Bordo esquerdo da pista.',
      'Centro exato da pista em qualquer hipótese.',
      'Acostamento direito para depois cruzar todas as faixas.',
      'Passeio direito antes da conversão.'
    ],
    answer: 1,
    explanation: 'Pelo art. 38, parágrafo único, II, do CTB: ao sair da via pelo lado esquerdo em via de **sentido único** (mão única), o condutor deve aproximar-se o máximo possível do **bordo esquerdo** da pista. (Se fosse via de mão dupla, aproximar-se-ia do eixo/linha divisória central).',
    stepByStep: [
      'Identifique o sentido da via: MÃO ÚNICA (sentido único).',
      'Conversão à esquerda em mão única: encosta no bordo ESQUERDO.',
      'Conversão à esquerda em mão dupla: encosta no eixo/linha divisória central.'
    ],
    whyWrong: [
      'Errada: bordo direito é para conversão à direita (ou para aguardar à direita em rodovias sem faixa própria).',
      'Correta: mão única + dobra à esquerda = bordo esquerdo.',
      'Errada: centro/eixo divisório é a regra para via de MÃO DUPLA.',
      'Errada: essa manobra excepcional do art. 37 vale para rodovias/vias sem local apropriado à esquerda.',
      'Errada: não se sobe ou encosta no passeio direito para virar à esquerda em mão única.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Virar à ESQUERDA: Via Mão ÚNICA → bordo esquerdo | Via Mão DUPLA → linha divisória/centro.', flow: ['Mão única + esquerda = bordo esquerdo', 'Mão dupla + esquerda = centro'], why: 'A diferença entre mão única e mão dupla no art. 38 cai muito.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 38, parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-030',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'Segundo o art. 41 do CTB, o condutor de veículo só poderá fazer uso da **buzina**, desde que em toque breve, nas seguintes situações:',
    options: [
      'Para apressar o veículo da frente quando o semáforo acaba de abrir.',
      'Para fazer as advertências necessárias a fim de evitar sinistros e, fora das áreas urbanas, quando for conveniente advertir a um condutor que se tem o propósito de ultrapassá-lo.',
      'Livremente entre 22h e 6h próximo a hospitais para avisar chegada de visitantes.',
      'Em qualquer cruzamento urbano mesmo sem risco de colisão.',
      'De forma prolongada para chamar passageiros na calçada.'
    ],
    answer: 1,
    explanation: 'O art. 41 do CTB autoriza a buzina apenas em **toque breve**: I – para fazer as advertências necessárias a fim de evitar sinistros; II – fora das áreas urbanas, quando for conveniente advertir a um condutor que se tem o propósito de ultrapassá-lo. Usar entre 22h e 6h ou prolongadamente/em locais proibidos é infração leve (art. 227).',
    stepByStep: [
      'Buzina só em TOQUE BREVE.',
      '2 hipóteses do art. 41: evitar acidente/sinistro (qualquer lugar) OU avisar ultrapassagem FORA de área urbana.'
    ],
    whyWrong: [
      'Errada: apressar veículo no semáforo não é hipótese do art. 41.',
      'Correta: texto exato dos incisos I e II do art. 41 do CTB.',
      'Errada: proibido buzinar entre 22h e 6h e perto de hospitais/escolas (art. 227).',
      'Errada: sem risco de sinistro não se deve buzinar.',
      'Errada: toque prolongado é infração do art. 227.'
    ],
    shortcut: { type: 'EXATO', text: 'Buzina (art. 41): TOQUE BREVE apenas para (1) evitar sinistro ou (2) avisar ultrapassagem FORA da área urbana.', flow: ['Toque breve', 'Evitar sinistro ou ultrapassar fora da cidade'], why: 'Uso indevido de buzina gera infração leve do art. 227.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 41 e 227', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-031',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 218 do CTB, transitar em velocidade superior à máxima permitida para o local em **mais de 50%** da máxima permitida constitui:',
    options: [
      'Infração média com multa simples.',
      'Infração grave com 5 pontos na CNH.',
      'Infração gravíssima, multa multiplicada por 3 (3x) e suspensão imediata do direito de dirigir.',
      'Infração gravíssima sem fator multiplicador e sem suspensão.',
      'Apenas advertência por escrito ao proprietário.'
    ],
    answer: 2,
    explanation: 'O art. 218 do CTB escalona o excesso de velocidade em 3 faixas: I – até 20% acima = Média; II – mais de 20% até 50% acima = Grave; III – **mais de 50% acima = Gravíssima**, multa (3x) e **suspensão do direito de dirigir**.',
    stepByStep: [
      'Memorize as 3 faixas do art. 218:',
      'Até 20% = Média.',
      'De > 20% até 50% = Grave.',
      'Acima de 50% = Gravíssima (3x) + Suspensão da CNH.'
    ],
    whyWrong: [
      'Errada: média vale apenas até 20% acima.',
      'Errada: grave vale de > 20% até 50% acima.',
      'Correta: > 50% acima = gravíssima (3x) + suspensão do direito de dirigir (art. 218, III).',
      'Errada: possui fator 3x e suspensão.',
      'Errada: gravíssima nunca se converte em advertência.'
    ],
    shortcut: { type: 'EXATO', text: 'Excesso de velocidade (art. 218): ≤ 20% = Média | > 20% a 50% = Grave | > 50% = Gravíssima (3x) + Suspensão!', flow: ['> 50% da máxima', 'Gravíssima 3x + Suspensão'], why: 'Escala clássica de velocidade no CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 218, incisos I, II e III', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-032',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Nos termos do art. 167 do CTB, deixar o condutor ou passageiro de usar o cinto de segurança, conforme previsto no art. 65, configura:',
    options: [
      'Infração leve e retenção do veículo até colocação do cinto.',
      'Infração média sem medida administrativa.',
      'Infração grave, multa e retenção do veículo até colocação do cinto pelo infrator.',
      'Infração gravíssima com remoção obrigatória ao pátio.',
      'Infração apenas quando o passageiro estiver no banco dianteiro.'
    ],
    answer: 2,
    explanation: 'Pelo art. 167 do CTB, deixar o condutor ou passageiro de usar o cinto de segurança é infração **grave** (5 pontos), com penalidade de multa e medida administrativa de **retenção do veículo até colocação do cinto pelo infrator** (aplicando-se tanto aos bancos dianteiros quanto aos traseiros!).',
    stepByStep: [
      'Falta de cinto (art. 167): Grave + multa + retenção até colocar o cinto.',
      'Vale para todos os ocupantes (frente e trás).'
    ],
    whyWrong: [
      'Errada: não é leve; é grave.',
      'Errada: é grave e tem retenção.',
      'Correta: grave + multa + retenção até colocação do cinto.',
      'Errada: é grave (não gravíssima) e cabe retenção (não remoção ao pátio).',
      'Errada: o art. 65 exige uso do cinto em todas as vias e em todos os assentos.'
    ],
    shortcut: { type: 'EXATO', text: 'Sem cinto de segurança (art. 167) = GRAVE + Retenção até colocar! (Criança sem cadeirinha art. 168 = GRAVÍSSIMA!).', flow: ['Adulto sem cinto = Grave', 'Criança sem cadeirinha = Gravíssima'], why: 'Comparar art. 167 com art. 168 evita trocar Grave por Gravíssima.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 65 e 167', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-033',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 162, inciso I, do CTB, dirigir veículo sem possuir Carteira Nacional de Habilitação, Permissão para Dirigir ou Autorização para Conduzir Ciclomotor configura:',
    options: [
      'Infração grave, multa simples e remoção imediata do veículo sem possibilidade de entrega a condutor habilitado.',
      'Infração gravíssima, multa (3x) e medida administrativa de retenção do veículo até a apresentação de condutor habilitado.',
      'Infração média e advertência por escrito.',
      'Infração gravíssima com cassação da CNH inexistente.',
      'Infração leve se o veículo estiver com o licenciamento em dia.'
    ],
    answer: 1,
    explanation: 'Pelo art. 162, I, do CTB (com redação da Lei 13.281/2016), dirigir sem possuir CNH/PPD/ACC é infração **gravíssima**, multa (3x) e medida administrativa de **retenção do veículo até a apresentação de condutor habilitado**.',
    stepByStep: [
      'Dirigir SEM possuir CNH (art. 162, I): Gravíssima + multa 3x + retenção até apresentar condutor habilitado.',
      'Diferencie de dirigir SEM PORTAR o documento (art. 232): infração LEVE + retenção até apresentação (e dispensada se o agente consultar no sistema!).'
    ],
    whyWrong: [
      'Errada: é gravíssima (3x) e cabe retenção para apresentar condutor habilitado.',
      'Correta: texto exato do art. 162, I, do CTB.',
      'Errada: não é média nem cabe advertência.',
      'Errada: não há CNH para cassar se a pessoa não é habilitada.',
      'Errada: licenciamento regular não afasta a infração gravíssima.'
    ],
    shortcut: { type: 'EXATO', text: 'Sem POSSUIR CNH (162, I) = Gravíssima 3x + Retenção até condutor habilitado. Sem PORTAR CNH (232) = Leve (dispensada se sistema confirmar).', flow: ['Sem possuir CNH = Gravíssima 3x', 'Retenção até condutor habilitado'], why: 'Não confundir falta de habilitação (162, I) com esquecimento do porte (232).' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 162, I e 232', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-034',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 208 do CTB, avançar o sinal vermelho do semáforo ou o de parada obrigatória (exceto onde houver sinalização que permita a livre conversão à direita prevista no art. 44-A) configura:',
    options: [
      'Infração média',
      'Infração grave',
      'Infração gravíssima',
      'Infração leve',
      'Infração grave apenas no período diurno'
    ],
    answer: 2,
    explanation: 'Avançar o sinal vermelho do semáforo ou o de parada obrigatória (art. 208 do CTB) é infração **gravíssima** (7 pontos + multa), ressalvada a conversão livre à direita quando houver sinalização indicativa permitindo (art. 44-A).',
    stepByStep: [
      'Avançar sinal vermelho ou placa PARE = art. 208 CTB.',
      'Natureza: Gravíssima (sem multiplicador).'
    ],
    whyWrong: [
      'Errada: não é média.',
      'Errada: é gravíssima, não grave.',
      'Correta: art. 208 do CTB — infração gravíssima.',
      'Errada: não é leve.',
      'Errada: vale em qualquer horário (salvo sinalização específica ou justificativa de emergência/agente).'
    ],
    shortcut: { type: 'EXATO', text: 'Avançou sinal vermelho ou placa PARE (art. 208) = GRAVÍSSIMA!', flow: ['Art. 208 CTB', 'Gravíssima (7 pts)'], why: 'Uma das infrações mais conhecidas do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 44-A e 208', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-035',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'Segundo o art. 257, § 7º e § 8º, do CTB, não sendo imediata a identificação do infrator, o principal condutor ou o proprietário do veículo terá o prazo de _____ dias, contado da notificação da autuação, para apresentá-lo, na forma em que dispuser o CONTRAN, sob pena de o proprietário ser considerado responsável pela infração:',
    options: [
      '10 (dez) dias',
      '15 (quinze) dias',
      '30 (trinta) dias',
      '45 (quarenta e cinco) dias',
      '60 (sessenta) dias'
    ],
    answer: 2,
    explanation: 'A Lei nº 14.071/2020 ampliou o prazo do art. 257, § 7º, do CTB de 15 para **30 (trinta) dias**, contados da notificação da autuação, para que o proprietário indique o real condutor infrator (FICI).',
    stepByStep: [
      'Atenção à atualização da Lei 14.071/2020 no art. 257, § 7º:',
      'Antigamente era 15 dias; hoje o prazo para indicação de condutor é de 30 DIAS!'
    ],
    whyWrong: [
      'Errada: não é 10 dias.',
      'Errada: 15 dias era o prazo antigo antes da Lei 14.071/2020!',
      'Correta: prazo vigente de 30 dias (art. 257, § 7º).',
      'Errada: não é 45 dias.',
      'Errada: não é 60 dias.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Indicação de condutor (art. 257, § 7º) = 30 DIAS (Lei 14.071/2020 dobrou de 15 para 30 dias!).', flow: ['Notificação de autuação → indicar condutor', 'Prazo atualizado = 30 dias'], why: 'Bancas adoram colocar 15 dias como pegadinha da lei antiga.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 257, § 7º (Lei 14.071/2020)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-036',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 281, parágrafo único, inciso II, do CTB (com redação da Lei nº 14.229/2021), o auto de infração será arquivado e seu registro julgado insubsistente se, no prazo máximo de _____ dias, não for expedida a notificação da autuação:',
    options: [
      '15 (quinze) dias',
      '30 (trinta) dias',
      '60 (sessenta) dias',
      '90 (noventa) dias',
      '180 (cento e oitenta) dias'
    ],
    answer: 1,
    explanation: 'O art. 281, parágrafo único, II, do CTB determina o arquivamento do auto de infração se, no prazo máximo de **30 (trinta) dias**, não for expedida a notificação da autuação. (Já o prazo para expedir a notificação da penalidade após defesa é de 180 dias ou 360 dias se houver defesa prévia, conforme art. 282, § 6º).',
    stepByStep: [
      'Separe as duas notificações:',
      '1) Notificação da AUTUAÇÃO: prazo máximo de expedição = 30 DIAS (art. 281).',
      '2) Notificação da PENALIDADE: 180 dias (sem defesa) ou 360 dias (com defesa prévia).'
    ],
    whyWrong: [
      'Errada: 15 dias não é o prazo do art. 281.',
      'Correta: prazo máximo de 30 dias para expedir a notificação da autuação.',
      'Errada: 60 dias não é esse prazo.',
      'Errada: 90 dias não consta no art. 281.',
      'Errada: 180 dias é o prazo da notificação da penalidade (art. 282, § 6º), não da autuação.'
    ],
    shortcut: { type: 'EXATO', text: 'Expedição da Notificação de AUTUAÇÃO (art. 281) = máximo 30 dias! (Penalidade = 180/360 dias).', flow: ['Autuação → 30 dias', 'Penalidade → 180/360 dias'], why: 'O prazo de 30 dias do art. 281 é clássico em recursos administrativos.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 281 e 282', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-037',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'De acordo com o art. 263 do CTB, a penalidade de **CASSAÇÃO** do documento de habilitação será aplicada nas seguintes hipóteses, EXCETO:',
    options: [
      'Quando, suspenso o direito de dirigir, o infrator conduzir qualquer veículo.',
      'No caso de reincidência, no prazo de 12 meses, das infrações previstas no inciso III do art. 162 e nos arts. 163, 164, 165, 173, 174 e 175.',
      'Quando condenado judicialmente por delito de trânsito, observado o disposto no art. 160.',
      'Quando o condutor acumular pela primeira vez 20 pontos em infrações médias no período de 12 meses.',
      'Todas as hipóteses anteriores ensejam cassação sem exceção.'
    ],
    answer: 3,
    explanation: 'O art. 263 prevê cassação quando: I – dirigir estando suspenso; II – reincidir em 12 meses nas infrações gravíssimas listadas (categoria errada, entregar/permitir a inabilitado/embriagado, dirigir sob álcool, racha/manobra); III – condenado judicialmente por delito de trânsito. Acúmulo de pontos (20/30/40) gera **SUSPENSÃO** (art. 261), nunca cassação direta.',
    stepByStep: [
      'Diferencie SUSPENSÃO (art. 261: pontos ou infrações específicas mandatórias) de CASSAÇÃO (art. 263: dirigir suspenso, reincidência qualificada em 12m, condenação por crime de trânsito).',
      'Acúmulo de pontos gera suspensão, não cassação.'
    ],
    whyWrong: [
      'Errada: dirigir estando suspenso gera cassação (art. 263, I).',
      'Errada: reincidência em 12 meses nessas infrações gera cassação (art. 263, II).',
      'Errada: condenação judicial por delito de trânsito gera cassação (art. 263, III).',
      'Correta (exceção): pontos geram suspensão (art. 261), nunca cassação direta.',
      'Errada: a letra D não é hipótese de cassação.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Pontos = SUSPENSÃO (art. 261). Dirigir suspenso / Reincidir nas graves listadas / Crime de trânsito condenado = CASSAÇÃO (art. 263).', flow: ['Pontos → Suspensão', 'Dirigir suspenso → Cassação'], why: 'Após cassação, o condutor só pode se reabilitar depois de 2 anos refazendo todos os exames.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 261 e 263', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-038',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 257, §§ 2º e 3º, do CTB, ao **proprietário** do veículo caberá sempre a responsabilidade pela infração referente:',
    options: [
      'Ao excesso de velocidade e avanço de sinal vermelho.',
      'À prévia regularização e preenchimento das formalidades e condições exigidas para o trânsito do veículo na via terrestre, conservação e inalterabilidade de suas características, componentes, agregados, habilitação legal e compatível de seus condutores.',
      'Exclusivamente ao uso de cinto de segurança pelos passageiros traseiros.',
      'À direção na contramão em vias de mão dupla.',
      'Ao manuseio de telefone celular durante a marcha.'
    ],
    answer: 1,
    explanation: 'O art. 257, §§ 2º e 3º, separa responsabilidades: ao **proprietário** cabem as infrações ligadas ao veículo (documentação, equipamentos obrigatórios, pneus, placas, entregar a inabilitado); ao **condutor** cabem os atos praticados na direção do veículo (velocidade, semáforo, cinto, contramão, celular).',
    stepByStep: [
      'Separe Proprietário × Condutor no art. 257:',
      'Proprietário = condições/documentos/equipamentos do veículo + quem ele deixa dirigir.',
      'Condutor = manobras e conduta no ato de dirigir.'
    ],
    whyWrong: [
      'Errada: velocidade e sinal vermelho são atos na direção (condutor).',
      'Correta: texto fiel ao art. 257, § 2º, do CTB.',
      'Errada: falta de cinto é responsabilidade do condutor (art. 257, § 3º).',
      'Errada: contramão é ato do condutor.',
      'Errada: celular é ato na direção (condutor).'
    ],
    shortcut: { type: 'EXATO', text: 'Problema do VEÍCULO (documento, pneu, farol queimado) = Proprietário. Ato DIRIGINDO (sinal, velocidade, celular) = Condutor.', flow: ['Veículo/regularização → Proprietário', 'Direção/manobra → Condutor'], why: 'Critério objetivo do art. 257 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 257, §§ 2º e 3º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-039',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Conforme o art. 172 do CTB, atirar do veículo ou abandonar na via objetos ou substâncias constitui infração de natureza:',
    options: ['Leve', 'Média', 'Grave', 'Gravíssima', 'Atípica administrativamente'],
    answer: 1,
    explanation: 'O art. 172 do CTB tipifica atirar do veículo ou abandonar na via objetos ou substâncias como infração **média** (4 pontos) e penalidade de multa.',
    stepByStep: [
      'Jogar lixo/objetos do carro ou abandonar na via (art. 172) = Infração MÉDIA.'
    ],
    whyWrong: [
      'Errada: não é leve.',
      'Correta: art. 172 do CTB — infração média.',
      'Errada: não é grave.',
      'Errada: não é gravíssima.',
      'Errada: é infração prevista no capítulo XV do CTB.'
    ],
    shortcut: { type: 'EXATO', text: 'Atirar/abandonar objetos da via (art. 172) = Infração MÉDIA.', flow: ['Art. 172 CTB', 'Natureza Média'], why: 'Infração ambiental/urbana frequentemente cobrada.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 172', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-040',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 244, inciso I, do CTB, conduzir motocicleta, motoneta ou ciclomotor **sem usar capacete de segurança** ou vestuário de acordo com as normas e especificações aprovadas pelo CONTRAN é infração:',
    options: [
      'Grave, apenas com multa.',
      'Média, com retenção do veículo.',
      'Gravíssima, com multa, suspensão do direito de dirigir e retenção do veículo até regularização e recolhimento do documento de habilitação (observada a legislação vigente).',
      'Leve, se em via local de bairro.',
      'Gravíssima apenas para o passageiro, sendo média para o condutor.'
    ],
    answer: 2,
    explanation: 'Pelo art. 244, I e II, do CTB, conduzir motocicleta/motoneta/ciclomotor sem capacete de segurança (ou transportando passageiro sem capacete) é infração **gravíssima**, sujeita a multa, **suspensão do direito de dirigir** e retenção do veículo até regularização.',
    stepByStep: [
      'Moto sem capacete (condutor ou passageiro, art. 244, I e II): Gravíssima + suspensão do direito de dirigir + retenção até regularizar.'
    ],
    whyWrong: [
      'Errada: é gravíssima com suspensão, não grave.',
      'Errada: não é média.',
      'Correta: gravíssima + multa + suspensão + medida administrativa.',
      'Errada: vale em qualquer via.',
      'Errada: tanto condutor quanto passageiro sem capacete geram infração gravíssima ao condutor.'
    ],
    shortcut: { type: 'EXATO', text: 'Moto sem capacete / criança < 10 anos / farol apagado (art. 244 I, II, IV, V) = GRAVÍSSIMA + Suspensão da CNH!', flow: ['Sem capacete (art. 244)', 'Gravíssima + Suspensão'], why: 'Os incisos I a V do art. 244 têm exatamente essa dupla punição.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 244, incisos I e II', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-041',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'easy',
    statement: 'Na sinalização horizontal do CTB (Anexo II), as **linhas longitudinais divisórias de fluxos de sentidos opostos** (mão dupla) são pintadas na cor:',
    options: [
      'Branca',
      'Amarela',
      'Azul',
      'Vermelha',
      'Verde'
    ],
    answer: 1,
    explanation: 'Pelo Anexo II do CTB, a **cor amarela** na sinalização horizontal é usada para separar fluxos de **sentidos opostos**, regulamentar proibição de estacionamento/parada e demarcar espaços específicos. A **cor branca** separa fluxos de **mesmo sentido**, faixas de pedestres e legendas.',
    stepByStep: [
      'Fluxos de sentidos OPOSTOS (mão dupla) = AMARELA.',
      'Fluxos de MESMO sentido (mão única) = BRANCA.'
    ],
    whyWrong: [
      'Errada: branca separa fluxos do mesmo sentido.',
      'Correta: amarela separa fluxos de sentidos opostos.',
      'Errada: azul demarca áreas especiais (ex.: PcD/zona azul).',
      'Errada: vermelha demarca ciclovias/ciclofaixas ou símbolos de emergência.',
      'Errada: verde não é padrão para divisão de fluxo oposto.'
    ],
    shortcut: { type: 'EXATO', text: 'Cor da faixa no asfalto: Sentidos OPOSTOS = Amarela (atenção, perigo de frente!) | MESMO sentido = Branca.', flow: ['Sentidos opostos', 'Amarela'], why: 'Padrão universal de sinalização viária no Brasil.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Sinalização Horizontal', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-042',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Sobre a linha longitudinal amarela divisória de fluxos opostos no formato **contínua de um lado e seccionada (tracejada) do outro**, é CORRETO afirmar que a ultrapassagem é permitida:',
    options: [
      'Para ambos os sentidos de circulação.',
      'Proibida para ambos os sentidos.',
      'Apenas para os veículos que circulam no sentido correspondente ao lado da linha seccionada (tracejada).',
      'Apenas para os veículos que circulam no sentido correspondente ao lado da linha contínua.',
      'Somente para motocicletas em qualquer lado.'
    ],
    answer: 2,
    explanation: 'Na linha mista (dupla amarela sendo uma contínua e outra seccionada), a ultrapassagem só é permitida para o fluxo que está ao lado da **linha seccionada/tracejada**; quem está ao lado da **linha contínua** está proibido de ultrapassar.',
    stepByStep: [
      'Olhe a linha mais próxima do seu carro: se for SECCIONADA (tracejada), pode ultrapassar com segurança; se for CONTÍNUA, proibido ultrapassar.'
    ],
    whyWrong: [
      'Errada: quem está do lado contínuo não pode ultrapassar.',
      'Errada: quem está do lado seccionado pode ultrapassar.',
      'Correta: permite apenas pelo lado da linha seccionada.',
      'Errada: inverte a regra.',
      'Errada: motocicletas seguem a mesma sinalização horizontal.'
    ],
    shortcut: { type: 'EXATO', text: 'Linha seccionada (furada) do seu lado = pode passar. Linha contínua (fechada) = paredão, proibido passar!', flow: ['Olhe a linha junto à sua faixa', 'Seccionada = livre'], why: 'Regra visual direta do Anexo II.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Marcas Longitudinais', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-043',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Segundo o Anexo II do CTB, as placas de **Sinalização de Advertência** possuem função de alertar os usuários da via para condições potencialmente perigosas, indicando sua natureza. Sua forma e cores padrão são:',
    options: [
      'Circular, fundo branco e borda vermelha.',
      'Quadrada com uma diagonal na vertical (losango), fundo amarelo e símbolos/orla pretos.',
      'Retangular, fundo azul e letras brancas.',
      'Octogonal, fundo vermelho e letras brancas.',
      'Retangular, fundo laranja e símbolos brancos.'
    ],
    answer: 1,
    explanation: 'As placas de **Advertência** têm formato quadrado com uma das diagonais na vertical (**losango**), **fundo amarelo** e símbolos/orla em **preto** (exceto placas especiais como Cruz de Santo André e sentido único/duplo ou obras que usam laranja).',
    stepByStep: [
      'Regulamentação = Circular, branca e vermelha.',
      'Advertência = Losango AMARELO com preto.',
      'Obras = fundo LARANJA.',
      'Indicação/Serviços = Azul/Verde/Marrom.'
    ],
    whyWrong: [
      'Errada: essa é a descrição da sinalização de Regulamentação.',
      'Correta: losango amarelo com preto = Advertência.',
      'Errada: retangular azul é placa de Indicação/Serviços.',
      'Errada: octogonal vermelha é a R-1 (PARE, Regulamentação).',
      'Errada: laranja identifica sinalização temporária de Obras.'
    ],
    shortcut: { type: 'EXATO', text: 'Vermelha/Branca = Regulamentação (OBRIGA). Amarela losango = Advertência (ALERTA). Laranja = Obras.', flow: ['Advertência = alerta', 'Losango amarelo'], why: 'Classificação visual das placas do Anexo II.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo II — Sinalização Vertical de Advertência', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-044',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'hard',
    statement: 'Conforme o art. 302, § 3º, do CTB (incluído pela Lei nº 13.546/2017), se o agente praticar **homicídio culposo na direção de veículo automotor** sob a influência de álcool ou de qualquer outra substância psicoativa que determine dependência, a pena será:',
    options: [
      'Detenção de 6 meses a 2 anos, apenas.',
      'Reclusão de 5 (cinco) a 8 (oito) anos, e suspensão ou proibição do direito de se obter a permissão ou a habilitação para dirigir veículo automotor.',
      'Apenas multa pecuniária e prestação de serviços.',
      'Detenção de 1 a 3 anos com fiança arbitrada pelo delegado.',
      'Isenção de pena criminal caso pague indenização civil à família.'
    ],
    answer: 1,
    explanation: 'A Lei nº 13.546/2017 incluiu o § 3º no art. 302 do CTB, tornando qualificado o homicídio culposo na direção quando o motorista está sob influência de álcool/psicoativos, com pena de **reclusão de 5 a 8 anos** (não cabendo fiança na delegacia por ter pena máxima > 4 anos!) além da suspensão/proibição da CNH.',
    stepByStep: [
      'Homicídio culposo simples no trânsito (art. 302, caput) = detenção 2 a 4 anos.',
      'Com álcool/droga (§ 3º) = RECLUSÃO 5 a 8 anos + suspensão/proibição da habilitação.'
    ],
    whyWrong: [
      'Errada: 6 meses a 2 anos é a pena base da lesão corporal culposa simples (art. 303).',
      'Correta: texto literal do art. 302, § 3º, do CTB.',
      'Errada: é crime grave punido com reclusão.',
      'Errada: por ser reclusão de 5 a 8 anos (máxima > 4 anos), não cabe fiança arbitrada pelo delegado.',
      'Errada: indenização civil não extingue crime de homicídio.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Homicídio culposo no trânsito COM ÁLCOOL (art. 302, § 3º) = RECLUSÃO de 5 a 8 anos!', flow: ['Art. 302 § 3º (álcool + morte)', 'Reclusão 5 a 8 anos'], why: 'Pena qualificada importante após a Lei 13.546/2017.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 302, § 3º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-045',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Nos termos do art. 310 do CTB, permitir, confiar ou entregar a direção de veículo automotor a pessoa não habilitada, com habilitação cassada ou com o direito de dirigir suspenso, ou, ainda, a quem, por seu estado de saúde, física ou mental, ou por embriaguez, não esteja em condições de conduzi-lo com segurança:',
    options: [
      'Só configura crime se houver acidente com vítima.',
      'Constitui crime de perigo abstrato (Súmula 575 do STJ), consumando-se com a simples entrega do veículo, independentemente de ocorrência de lesão ou perigo concreto.',
      'Configura apenas infração administrativa, nunca crime.',
      'Só pune quem entrega o carro a menor de 12 anos.',
      'É atípico se o proprietário estiver no banco do carona.'
    ],
    answer: 1,
    explanation: 'Conforme a **Súmula 575 do STJ**, constitui crime a conduta de permitir, confiar ou entregar a direção de veículo automotor a pessoa que não seja habilitada, ou que se encontre em qualquer das situações previstas no art. 310 do CTB, **independentemente da ocorrência de lesão ou de perigo de dano concreto** (crime de perigo abstrato).',
    stepByStep: [
      'Diferencie art. 309 (dirigir sem CNH → EXIGE perigo de dano!) de art. 310 (entregar direção a não habilitado → Súmula 575 STJ: NÃO exige perigo de dano, é perigo abstrato!).'
    ],
    whyWrong: [
      'Errada: não depende de acidente ou vítima.',
      'Correta: entendimento consolidado na Súmula 575 do STJ.',
      'Errada: é crime previsto no art. 310 do CTB (detenção de 6 meses a 1 ano, ou multa).',
      'Errada: alcança qualquer pessoa não habilitada, cassada, suspensa ou embriagada.',
      'Errada: estar no carona não afasta a entrega ilícita da direção.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Art. 309 (Dirigir sem CNH) = EXIGE perigo de dano! Art. 310 (Entregar a sem CNH) = NÃO exige perigo concreto (Súmula 575 STJ)!', flow: ['Art. 310 = entregar', 'Súmula 575 STJ = perigo abstrato (não exige acidente)'], why: 'Essa comparação entre art. 309 e art. 310 é clássica em provas de trânsito.' },
    sources: [{ title: 'Código de Trânsito Brasileiro / STJ Súmula 575', locator: 'Art. 310 do CTB', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-046',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'medium',
    statement: 'Segundo o art. 311 do CTB, trafegar em velocidade incompatível com a segurança nas proximidades de escolas, hospitais, estações de embarque e desembarque de passageiros, logradouros estreitos, ou onde haja grande movimentação ou concentração de pessoas, **gerando perigo de dano**, configura:',
    options: [
      'Apenas infração média.',
      'Crime de trânsito punido com detenção de seis meses a um ano, ou multa.',
      'Crime apenas se houver atropelamento fatal.',
      'Infração leve sem repercussão penal.',
      'Crime exclusivo de veículos de carga.'
    ],
    answer: 1,
    explanation: 'O art. 311 do CTB tipifica essa conduta perigosa perto de escolas, hospitais e aglomerações, quando **gera perigo de dano**, como crime de trânsito punido com detenção de 6 meses a 1 ano, ou multa.',
    stepByStep: [
      'Observe os elementos do art. 311: velocidade incompatível + locais sensíveis (escola/hospital/aglomeração) + perigo de dano.',
      'É crime autônomo do CTB (detenção 6 meses a 1 ano, ou multa).'
    ],
    whyWrong: [
      'Errada: gera responsabilidade penal pelo art. 311.',
      'Correta: texto literal do art. 311 do CTB.',
      'Errada: consuma-se com a geração de perigo concreto de dano.',
      'Errada: não é infração leve.',
      'Errada: aplica-se a qualquer condutor.'
    ],
    shortcut: { type: 'EXATO', text: 'Velocidade incompatível perto de escola/hospital/multidão + perigo de dano = Crime do art. 311 CTB.', flow: ['Escola/hospital + velocidade incompatível + perigo', 'Crime do art. 311'], why: 'Literalidade do art. 311 do CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 311', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-047',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'hard',
    statement: 'De acordo com o art. 312 do CTB, inovar artificiosamente, em caso de sinistro automobilístico com vítima, na pendência do respectivo procedimento policial preparatório, inquérito policial ou processo penal, o estado de lugar, de coisa ou de pessoa, a fim de induzir a erro o agente policial, o perito, ou o juiz (fraude processual no trânsito):',
    options: [
      'É fato atípico se ninguém morrer.',
      'Configura crime de trânsito próprio (detenção de seis meses a um ano, ou multa), ainda que não iniciado o procedimento policial preparatório.',
      'Configura apenas infração leve de obstrução da via.',
      'Só é punido se praticado pelo delegado.',
      'Extingue-se caso o veículo seja removido por guincho particular.'
    ],
    answer: 1,
    explanation: 'O art. 312 do CTB pune a fraude processual no trânsito: inovar artificiosamente em acidente com vítima o estado de lugar, coisa ou pessoa para induzir a erro policial, perito ou juiz — **ainda que não iniciado, quando da inovação, o procedimento policial, inquérito ou processo** (parágrafo único).',
    stepByStep: [
      'Alterar cena de acidente com vítima para enganar perícia/polícia/juiz = art. 312 CTB.',
      'Detalhe do parágrafo único: pune mesmo antes da instauração formal do inquérito.'
    ],
    whyWrong: [
      'Errada: basta haver vítima (lesão já basta, não exige morte).',
      'Correta: texto expresso do art. 312, caput e parágrafo único, do CTB.',
      'Errada: é crime de trânsito.',
      'Errada: pode ser praticado por qualquer pessoa envolvida ou terceiro.',
      'Errada: remover dolosamente para fraudar cena consuma o crime.'
    ],
    shortcut: { type: 'EXATO', text: 'Alterar cena de sinistro com vítima para enganar perito/policial/juiz = Crime do art. 312 CTB (mesmo antes do inquérito!).', flow: ['Acidente com vítima + fraude de cena', 'Art. 312 CTB'], why: 'Diferente da fraude processual comum do CP (art. 347), tem tipo específico no CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 312, caput e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-048',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 181, inciso VIII, do CTB, estacionar o veículo **no passeio (calçada)** ou sobre faixa destinada a pedestre, sobre ciclovia ou ciclofaixa, bem como nas ilhas, refúgios, ao lado ou sobre canteiros centrais, divisores de pista de rolamento, marcas de canalização, gramados ou jardim público, constitui infração:',
    options: [
      'Leve, sem remoção.',
      'Média, com retenção.',
      'Grave, penalidade de multa e medida administrativa de remoção do veículo.',
      'Gravíssima apenas para caminhões.',
      'Atípica se o motorista estiver dentro do carro com motor ligado.'
    ],
    answer: 2,
    explanation: 'O art. 181, inciso VIII, do CTB tipifica estacionar na calçada/passeio, faixa de pedestre, ciclovia ou canteiro como infração **grave** (5 pontos), punida com multa e sujeita à medida administrativa de **remoção do veículo**.',
    stepByStep: [
      'Estacionar na calçada/faixa/ciclovia = art. 181, VIII.',
      'Natureza = Grave + Remoção do veículo.'
    ],
    whyWrong: [
      'Errada: é grave e tem remoção.',
      'Errada: não é média.',
      'Correta: grave + multa + remoção (art. 181, VIII).',
      'Errada: vale para qualquer veículo automotor.',
      'Errada: ficar dentro do carro não descaracteriza estacionamento se não for embarque/desembarque imediato.'
    ],
    shortcut: { type: 'EXATO', text: 'Estacionou na calçada / faixa / ciclovia (art. 181, VIII)? Infração GRAVE + Remoção!', flow: ['Calçada/faixa/ciclovia = Grave + Remoção', 'Vaga PcD/Idoso = Gravíssima + Remoção'], why: 'Diferencia exatamente os incisos VIII e XX do art. 181.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 181, inciso VIII', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-049',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'easy',
    statement: 'Segundo o art. 140 do CTB, são requisitos cumulativos para habilitar-se a conduzir veículo automotor e elétrico, EXCETO:',
    options: [
      'Ser penalmente imputável.',
      'Saber ler e escrever.',
      'Possuir Carteira de Identidade ou equivalente.',
      'Possuir escolaridade mínima de nível médio completo.',
      'Todos os anteriores são obrigatórios para qualquer categoria.'
    ],
    answer: 3,
    explanation: 'O art. 140 do CTB exige apenas três requisitos básicos para habilitar-se: I – ser penalmente imputável (18 anos); II – saber ler e escrever; III – possuir Carteira de Identidade ou equivalente. Não se exige nível médio completo para tirar CNH.',
    stepByStep: [
      'Confira os 3 incisos do art. 140 CTB: penalmente imputável + saber ler e escrever + RG/identidade.',
      'Nível médio completo é requisito do cargo de GCM, não da CNH.'
    ],
    whyWrong: [
      'Errada: imputabilidade penal (18 anos) é exigida (art. 140, I).',
      'Errada: saber ler e escrever é exigido (art. 140, II).',
      'Errada: RG ou equivalente é exigido (art. 140, III).',
      'Correta (exceção): o CTB não exige ensino médio completo para obter CNH.',
      'Errada: a letra D não consta do art. 140.'
    ],
    shortcut: { type: 'EXATO', text: 'Requisitos para CNH (art. 140): Imputável (18+) + Saber ler e escrever + Identidade (NÃO exige ensino médio!).', flow: ['Art. 140 CTB', 'Não exige nível médio'], why: 'Questão frequente de pegadinha.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 140', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-050',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'Segundo o art. 290-A do CTB (Sistema de Notificação Eletrônica — SNE), o infrator que optar pelo sistema de notificação eletrônica e reconhecer o cometimento da infração (não apresentando defesa prévia nem recurso) poderá efetuar o pagamento da multa com desconto de até:',
    options: [
      '20% do seu valor.',
      '30% do seu valor.',
      '40% do seu valor.',
      '50% do seu valor.',
      '60% do seu valor.'
    ],
    answer: 2,
    explanation: 'Pelo art. 284, § 1º, do CTB: o pagamento normal até o vencimento tem desconto de 20% (80% do valor). Se o infrator aderir ao **Sistema de Notificação Eletrônica (SNE)** e optar por não apresentar defesa prévia nem recurso, reconhecendo o cometimento da infração, o desconto sobe para **40%** (paga 60% do valor).',
    stepByStep: [
      'Pagamento comum até o vencimento = 20% de desconto.',
      'Pelo SNE reconhecendo a infração sem defesa/recurso = 40% de desconto.'
    ],
    whyWrong: [
      'Errada: 20% é o desconto padrão comum sem SNE.',
      'Errada: não é 30%.',
      'Correta: até 40% de desconto via SNE (art. 284, § 1º).',
      'Errada: não é 50%.',
      'Errada: 60% é o valor pago após o desconto de 40%.'
    ],
    shortcut: { type: 'EXATO', text: 'Desconto de multa (art. 284): Comum até vencimento = 20% off | Pelo SNE (sem recurso) = 40% off!', flow: ['SNE + sem recurso = 40% de desconto'], why: 'Regra atualizada do SNE no CTB.' },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 284, caput e § 1º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  }
];
