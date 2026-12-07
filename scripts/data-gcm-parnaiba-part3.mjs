export const PARNAIBA_PART3_QUESTIONS = [
  {
    id: 'phb-ctb-015',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'Segundo o art. 40 do CTB (com alterações da Lei nº 14.071/2020), o condutor manterá acesos os faróis do veículo, por meio da utilização da luz baixa:',
    options: [
      'Durante a noite apenas, sendo dispensado em túneis providos de iluminação pública.',
      'Durante a noite e, durante o dia, nos túneis e sob chuva, neblina ou cerração (e nas rodovias de pista simples situadas fora dos perímetros urbanos para veículos sem DRL).',
      'Apenas em rodovias de pista dupla dentro do perímetro urbano municipal.',
      'Exclusivamente com farol alto em vias locais sem sinalização.',
      'Somente para veículos de transporte coletivo de passageiros.'
    ],
    answer: 1,
    explanation: 'Conforme o art. 40, I, do CTB (redação da Lei nº 14.071/2020), o uso de luz baixa é obrigatório à noite e, durante o dia, nos túneis, sob chuva, neblina ou cerração, além das rodovias de pista simples fora dos perímetros urbanos (caso o veículo não disponha de luz de rodagem diurna — DRL).',
    stepByStep: [
      'Separe as regras do farol baixo (art. 40, CTB):',
      '1) À noite: sempre obrigatório.',
      '2) De dia: túneis + chuva/neblina/cerração + rodovia de pista simples fora da área urbana (se não tiver DRL).'
    ],
    whyWrong: [
      'Errada: túneis exigem luz baixa acesa mesmo durante o dia e mesmo com iluminação pública.',
      'Correta: reproduz fielmente a redação vigente do art. 40 do CTB.',
      'Errada: em pista dupla ou dentro de perímetro urbano sem chuva/neblina/túnel não há obrigatoriedade diurna.',
      'Errada: farol alto contínuo ofusca outros condutores (infração!).',
      'Errada: transporte coletivo em faixa exclusiva usa farol baixo, mas a regra geral vale para todos os veículos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Farol baixo de dia (Lei 14.071/20): Túnel + Chuva/Neblina/Cerração + Rodovia PISTA SIMPLES fora da cidade (sem DRL).',
      flow: ['Túnel sempre exige luz baixa', 'Pista simples rural sem DRL exige', 'Marque letra B'],
      why: 'A Lei 14.071/2020 alterou a regra antiga da rodovia (que valia até para pista dupla).'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 40, incisos I e II (Lei 14.071/2020)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-016',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'medium',
    statement: 'De acordo com o art. 64 e art. 168 do CTB (com redação atualizada pela Lei nº 14.071/2020), as crianças com idade inferior a _____ anos que não tenham atingido _____ de altura devem ser transportadas nos bancos traseiros usando individualmente cinto de segurança ou dispositivo de retenção equivalente:',
    options: [
      '7 anos / 1,30 m',
      '10 anos / 1,45 m',
      '12 anos / 1,50 m',
      '8 anos / 1,40 m',
      '5 anos / 1,20 m'
    ],
    answer: 1,
    explanation: 'A Lei nº 14.071/2020 alterou o art. 64 do CTB para exigir o critério duplo: crianças com idade inferior a **10 anos** que não tenham atingido **1,45 m (um metro e quarenta e cinco centímetros)** de altura devem ser transportadas nos bancos traseiros, com dispositivo de retenção adequado (bebê conforto, cadeirinha ou assento de elevação).',
    stepByStep: [
      'Lembre dos dois parâmetros da Lei 14.071/2020 no art. 64 do CTB:',
      'Idade < 10 anos E altura < 1,45 m → banco traseiro com dispositivo adequado.',
      'Descumprir gera infração gravíssima (art. 168).'
    ],
    whyWrong: [
      'Errada: 7 anos e 1,30 m não correspondem ao art. 64.',
      'Correta: menos de 10 anos e menos de 1,45 m de altura (art. 64 CTB).',
      'Errada: 12 anos e 1,50 m extrapolam o limite legal.',
      'Errada: 8 anos e 1,40 m não são os parâmetros do CTB.',
      'Errada: 5 anos e 1,20 m estão abaixo da regra vigente.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Banco da frente só com 10 anos OU 1,45 m de altura (art. 64 CTB, Lei 14.071/20)!',
      flow: ['Idade mínima: 10 anos', 'Altura mínima: 1,45 m', 'Marque letra B'],
      why: 'Se a criança tem 9 anos mas já mede 1,46 m, pode ir na frente; se tem 10 anos completos, também.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Arts. 64 e 168 (Lei 14.071/2020)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-017',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'hard',
    statement: 'Segundo o art. 244 do CTB, conduzir motocicleta, motoneta ou ciclomotor transportando criança menor de _____ anos ou que não tenha, nas circunstâncias, condições de cuidar de sua própria segurança constitui infração gravíssima com suspensão do direito de dirigir:',
    options: [
      '7 (sete) anos',
      '10 (dez) anos',
      '12 (doze) anos',
      '14 (quatorze) anos',
      '5 (cinco) anos'
    ],
    answer: 1,
    explanation: 'A Lei nº 14.071/2020 elevou a idade mínima para transporte de criança na garupa de motocicleta, motoneta ou ciclomotor de 7 para **10 (dez) anos** (art. 244, inciso V, do CTB). Trata-se de infração gravíssima, com multa e suspensão do direito de dirigir.',
    stepByStep: [
      'Atenção à atualização da Lei 14.071/2020: antes eram 7 anos, agora são 10 anos!',
      'Menor de 10 anos na moto = infração gravíssima + suspensão do direito de dirigir (art. 244, V).'
    ],
    whyWrong: [
      'Errada: 7 anos era a regra antiga antes de 2021 (pegadinha clássica!).',
      'Correta: idade mínima atual é de 10 anos (art. 244, V, CTB).',
      'Errada: 12 anos não é o limite do art. 244.',
      'Errada: 14 anos não é o limite do CTB.',
      'Errada: 5 anos está incorreto.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Criança na moto (art. 244, V) = mínimo 10 ANOS (antes era 7 anos — não caia na regra velha!).',
      flow: ['Lembre da mudança de 7 → 10 anos', 'Descarte 7 anos', 'Marque 10 anos'],
      why: 'O número 10 unificou tanto o banco dianteiro de carros (art. 64) quanto a garupa de motos (art. 244, V).'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 244, inciso V (Lei 14.071/2020)', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-018',
    topicId: 'phb-ctb-normas-gerais',
    canonicalTopicId: 'ctb-normas-competencias',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Normas gerais de circulação, conduta e competência municipal (CTB)',
    difficulty: 'medium',
    statement: 'De acordo com os conceitos do Anexo I do Código de Trânsito Brasileiro (CTB), a diferença oficial entre **PARADA** e **ESTACIONAMENTO** reside no fato de que:',
    options: [
      'Parada é a imobilização por até 15 minutos, e estacionamento acima de 15 minutos.',
      'Parada é a imobilização do veículo com a finalidade e pelo tempo estritamente necessário para efetuar embarque ou desembarque de passageiros; estacionamento é a imobilização por tempo superior ao necessário para embarque ou desembarque.',
      'Parada exige desligar o motor e acionar o pisca-alerta; estacionamento mantém o motor ligado.',
      'Parada ocorre apenas em garagens privadas e estacionamento apenas em vias arteriais.',
      'Não existe distinção jurídica no Anexo I do CTB entre ambos.'
    ],
    answer: 1,
    explanation: 'O Anexo I do CTB define **Parada** pela finalidade e tempo estritamente necessários ao **embarque ou desembarque de passageiros** (independentemente de minutos fixos ou de pisca-alerta ligado!). Imobilização por tempo superior (ou para carga/descarga de mercadorias, conforme art. 47, parágrafo único) é **Estacionamento**.',
    stepByStep: [
      'Não existe tempo em minutos no CTB (nem 5, nem 10, nem 15 minutos!).',
      'Parada = só embarque/desembarque de passageiros pelo tempo estritamente necessário.',
      'Carga e descarga é considerada estacionamento (art. 47, parágrafo único).'
    ],
    whyWrong: [
      'Errada: o CTB não fixa limite em minutos (como 15 minutos).',
      'Correta: definições literais do Anexo I do Código de Trânsito Brasileiro.',
      'Errada: desligar motor ou ligar pisca-alerta não define parada nem estacionamento.',
      'Errada: ambos ocorrem na via pública.',
      'Errada: o Anexo I distingue claramente os dois conceitos (gerando infrações diferentes nos arts. 181 e 182).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'CTB NÃO tem "5 ou 15 minutos"! Parada = só embarque/desembarque de passageiros. Passou disso ou fez carga/descarga = Estacionamento!',
      flow: ['Elimine qualquer alternativa com minutos', 'Foque em embarque/desembarque de passageiros', 'Marque letra B'],
      why: 'Motoristas costumam achar que "5 minutinhos com pisca-alerta" é parada — no CTB é estacionamento.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Anexo I e Art. 47', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-019',
    topicId: 'phb-ctb-infracoes',
    canonicalTopicId: 'ctb-infracoes-penalidades',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Infrações, categorias de CNH, penalidades e medidas',
    difficulty: 'easy',
    statement: 'Conforme o art. 252, parágrafo único, do CTB, dirigir veículo utilizando-se de **telefone celular** (segurando-o ou manuseando-o) configura infração de natureza:',
    options: [
      'Leve',
      'Média',
      'Grave',
      'Gravíssima',
      'Apenas advertência educativa'
    ],
    answer: 3,
    explanation: 'Pelo art. 252, parágrafo único, do CTB (incluído pela Lei nº 13.281/2016), caso o condutor esteja **segurando ou manuseando telefone celular**, a infração passa a ser **gravíssima** (7 pontos). Usar fones de ouvido ou celular no viva-voz sem segurar/manusear enquadra-se no inciso VI (infração média).',
    stepByStep: [
      'Diferencie os dois casos do art. 252:',
      'Inciso VI (fones nos ouvidos ou falando sem segurar/manusear? fones nos ouvidos = média).',
      'Parágrafo único (segurando ou manuseando celular ao dirigir) = GRAVÍSSIMA.'
    ],
    whyWrong: [
      'Errada: nunca é leve.',
      'Errada: média aplica-se a fones de ouvido conectados ou aparelho sem segurar/manusear (inciso VI).',
      'Errada: foi agravada para gravíssima pela Lei 13.281/2016.',
      'Correta: art. 252, parágrafo único — segurar ou manusear celular = gravíssima.',
      'Errada: há multa gravíssima prevista.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Segurando ou manuseando celular ao dirigir (art. 252, § único) = GRAVÍSSIMA (7 pontos).',
      flow: ['Segurando ou manuseando celular', 'Parágrafo único do art. 252', 'Marque Gravíssima'],
      why: 'Infração cotidianamente fiscalizada por guardas municipais e agentes de trânsito.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 252, inciso VI e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-ctb-020',
    topicId: 'phb-ctb-crimes-sinalizacao',
    canonicalTopicId: 'ctb-crimes-transito',
    roles: ['gcm-parnaiba'],
    subject: 'Legislação de Trânsito',
    topic: 'Sinalização viária e crimes de trânsito',
    difficulty: 'hard',
    statement: 'Segundo o art. 308 do CTB, participar, na direção de veículo automotor, em via pública, de corrida, disputa ou competição automobilística ou ainda de exibição ou demonstração de perícia em manobra de veículo automotor, NÃO autorizada pela autoridade competente, gerando situação de risco à incolumidade pública ou privada ("racha"), configura:',
    options: [
      'Mera infração administrativa de trânsito sem repercussão penal.',
      'Crime de trânsito punido com detenção de 6 meses a 3 anos, multa e suspensão ou proibição de se obter a permissão ou habilitação para dirigir (com penas qualificadas de reclusão se resultar lesão grave ou morte).',
      'Contravenção penal punida exclusivamente com pena de multa.',
      'Crime apenas se houver colisão com morte no local.',
      'Conduta atípica se realizada em via local durante a madrugada.'
    ],
    answer: 1,
    explanation: 'O art. 308 do CTB tipifica a participação em corrida/disputa/exibição não autorizada ("racha") gerando risco à incolumidade pública ou privada como **crime de perigo concreto**, punido com detenção de 6 meses a 3 anos, multa e suspensão/proibição da habilitação — além de formas qualificadas com reclusão se resultar lesão corporal grave (§ 1º) ou morte (§ 2º).',
    stepByStep: [
      'Identifique o crime do art. 308 do CTB ("racha" ou manobra arriscada não autorizada com situação de risco).',
      'Não exige morte nem colisão efetiva para configurar o crime base (basta gerar situação de risco).'
    ],
    whyWrong: [
      'Errada: além da infração gravíssima administrativa (art. 173/174), é crime previsto no art. 308.',
      'Correta: resume fielmente o tipo penal e as sanções do art. 308, caput e §§ 1º e 2º.',
      'Errada: é crime do CTB (não mera contravenção).',
      'Errada: o caput se consuma com a situação de risco; morte ou lesão grave qualificam o delito (§§ 1º e 2º).',
      'Errada: via pública inclui vias locais em qualquer horário.'
    ],
    shortcut: {
      type: 'EXATO',
      text: '"Racha" / manobra não autorizada com risco (art. 308 CTB) = CRIME (não precisa bater!) + infração gravíssima 10x na esfera administrativa.',
      flow: ['Competição não autorizada + risco', 'Art. 308 CTB = Crime', 'Marque letra B'],
      why: 'O art. 308 costuma ser cobrado junto com os crimes dos arts. 305 e 306.'
    },
    sources: [{ title: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997)', locator: 'Art. 308, caput e §§ 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm' }]
  },
  {
    id: 'phb-pt-013',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os agentes não apenas orientaram os motoristas, mas também reorganizaram o tráfego na avenida principal", a locução correlativa "não apenas... mas também" introduz ideia de:',
    options: [
      'Oposição excludente',
      'Adição com ênfase argumentativa',
      'Concessão condicional',
      'Alternância de hipóteses',
      'Explicação causal'
    ],
    answer: 1,
    explanation: 'A correlação "não só... mas também" / "não apenas... mas também" tem valor **aditivo** (soma duas ações realizadas pelos agentes), dando ainda realce argumentativo ao segundo elemento.',
    stepByStep: [
      'Note que os agentes fizeram as DUAS coisas (orientaram E reorganizaram).',
      'Logo, "mas também" aqui não opõe — ele SOMA (valor aditivo).'
    ],
    whyWrong: [
      'Errada: não há exclusão nem contrariedade entre as duas ações.',
      'Correta: locução coordenativa aditiva com ênfase.',
      'Errada: não expressa condição nem concessão.',
      'Errada: alternância seria "ou... ou".',
      'Errada: não indica relação de causa.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Nem todo "mas" é adversativo! "Não só / não apenas ... MAS TAMBÉM" = ADIÇÃO (soma dois fatos).',
      flow: ['Veja "mas também" após "não apenas"', 'Os dois fatos aconteceram juntos?', 'Marque Adição'],
      why: 'Bancas adoram colocar "mas também" achando que o aluno vai marcar oposição só por ver a palavra "mas".'
    },
    sources: [{ title: 'INEP — Coesão Textual', locator: 'Conjunções coordenativas aditivas', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-014',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o emprego do "porquê" (por que / porque / por quê / porquê) está inteiramente correto:',
    options: [
      'Não entendemos o por que de tanta lentidão na via expressa.',
      'Os guardas perguntaram por quê o sinal estava desligado desde cedo.',
      'A via foi interditada porque houve rompimento da rede elétrica.',
      'Você sabe o porquê da interdição? Sim, por que a árvore caiu.',
      'O motivo por quê a multa foi anulada constava do processo.'
    ],
    answer: 2,
    explanation: 'Em C, "porque" (junto e sem acento) funciona corretamente como conjunção explicativa/causal ("visto que / pois"). Em A e D (1ª parte), após artigo "o", seria "o porquê" (substantivo). Em B, no meio da frase sem pausa final, seria "por que". Em D (resposta), seria "porque". Em E, equivalendo a "pelo qual", seria "por que" (separado sem acento).',
    stepByStep: [
      'Revise os 4 porquês:',
      '1) "porque" = resposta/explicação (= pois/visto que).',
      '2) "por que" = pergunta ou = pelo qual.',
      '3) "por quê" = fim de frase/antes de pausa.',
      '4) "porquê" = substantivo (com artigo: "o porquê").'
    ],
    whyWrong: [
      'Errada: precedido do artigo "o", deve ser junto com acento ("o porquê").',
      'Errada: no meio da frase interrogativa indireta, é sem acento ("por que o sinal...").',
      'Correta: conjunção causal/explicativa = "porque" (junto, sem acento).',
      'Errada: na segunda parte ("Sim, por que..."), equivale a "pois" → deveria ser "porque".',
      'Errada: "o motivo pelo qual" escreve-se separado e sem acento ("por que").'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Pois = porque | Pelo qual / Pergunta = por que | Fim de frase = por quê | Com artigo ("o") = o porquê.',
      flow: ['Troque por "pois" → porque', 'Troque por "pelo qual" → por que', 'Tem "o" antes → o porquê'],
      why: 'Substituir por "pois" e "pelo qual" resolve quase todas as dúvidas dos 4 porquês.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Uso dos porquês', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-015',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Transpondo a frase da voz ativa para a voz passiva analítica: "A equipe da Guarda Municipal isolará a área do evento", a forma verbal resultante correta (mantendo o mesmo tempo e modo verbal) é:',
    options: [
      'A área do evento foi isolada pela equipe da Guarda Municipal.',
      'A área do evento será isolada pela equipe da Guarda Municipal.',
      'A área do evento seria isolada pela equipe da Guarda Municipal.',
      'A área do evento tinha sido isolada pela equipe da Guarda Municipal.',
      'A equipe da Guarda Municipal será isolada pela área do evento.'
    ],
    answer: 1,
    explanation: 'Na transposição para a voz passiva analítica, o objeto direto ("a área do evento") vira sujeito paciente, e o verbo principal ("isolará" — futuro do presente do indicativo) desdobra-se no auxiliar **SER no mesmo tempo** ("será") + particípio ("isolada").',
    stepByStep: [
      'Identifique o tempo do verbo original: "isolará" = futuro do presente.',
      'Coloque o verbo SER no futuro do presente ("será") + particípio ("isolada").',
      'Resultado: "A área do evento será isolada pela equipe da Guarda Municipal."'
    ],
    whyWrong: [
      'Errada: "foi isolada" está no pretérito perfeito (mudou o tempo verbal!).',
      'Correta: mantém o futuro do presente ("será isolada").',
      'Errada: "seria isolada" é futuro do pretérito.',
      'Errada: "tinha sido isolada" é pretérito mais-que-perfeito composto.',
      'Errada: inverteu o sentido lógico da frase.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Voz ativa → passiva: o verbo SER copia exatamente o tempo do verbo original! ("isolará" [futuro] → "SERÁ isolada").',
      flow: ['Veja o tempo de "isolará" (futuro)', 'Verbo SER no futuro = "será"', 'Marque letra B'],
      why: 'O erro mais comum em voz passiva é trocar o tempo verbal na resposta.'
    },
    sources: [{ title: 'INEP — Matriz de Língua Portuguesa', locator: 'Vozes verbais e preservação temporal', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-016',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o emprego dos dois-pontos (:) e da vírgula respeita a norma-padrão:',
    options: [
      'O kit do agente inclui: colete balístico, rádio comunicador, lanterna e apito.',
      'O agente levou na viatura, água, protetor solar, prancheta e talonário.',
      'Os documentos, exigidos no edital, devem ser apresentados na etapa final.',
      'Prefiro patrulhar a pé, do que permanecer na guarita fixa.',
      'Parnaíba situada no litoral piauiense recebe milhares de turistas no Delta.'
    ],
    answer: 0,
    explanation: 'Na letra A, os dois-pontos introduzem adequadamente uma enumeração explicativa ("colete balístico, rádio comunicador, lanterna e apito"). Em B, há vírgula proibida entre verbo ("levou") e objeto. Em C, "exigidos no edital" é restritivo e não deve ficar entre vírgulas se delimita quais documentos. Em D, "preferir" não usa vírgula nem "do que". Em E, faltam duas vírgulas isolando o aposto/explicação ("situada no litoral piauiense").',
    stepByStep: [
      'Verifique a letra A: dois-pontos anunciando enumeração de itens = uso padrão clássico.',
      'Confirme erros em B (vírgula após verbo/adjunto antes do objeto), D ("do que"), E (falta isolar expressão explicativa intercalada).'
    ],
    whyWrong: [
      'Correta: dois-pontos introduzindo enumeração.',
      'Errada: separa o verbo "levou" de seus objetos diretos.',
      'Errada: isola indevidamente termo restritivo essencial ("exigidos no edital").',
      'Errada: erro de regência ("do que") e vírgula indevida.',
      'Errada: faltam vírgulas isolando "situada no litoral piauiense".'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Dois-pontos (:) antes de enumeração é correto; vírgula separando verbo de objeto ou omitida em aposto intercalado está errada.',
      flow: ['Identifique enumeração após dois-pontos', 'Confirme ordem nas demais', 'Marque letra A'],
      why: 'Sinais de pontuação em enumerações aparecem com frequência em provas municipais.'
    },
    sources: [{ title: 'Academia Brasileira de Letras — Pontuação', locator: 'Uso dos dois-pontos e vírgula', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-const-008',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-direitos-fundamentais',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'medium',
    statement: 'Segundo o art. 5º, inciso XII, da Constituição Federal, é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, SALVO, no último caso (interceptação telefônica):',
    options: [
      'Por ordem do delegado de polícia em casos de urgência administrativa.',
      'Por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.',
      'Por determinação do comandante da Guarda Municipal em ocorrências de trânsito.',
      'Para fins de processo administrativo disciplinar sem prévia autorização judicial.',
      'A qualquer tempo, mediante solicitação simples de agente de fiscalização.'
    ],
    answer: 1,
    explanation: 'O art. 5º, inciso XII, da CF/88 estabelece a cláusula de **reserva de jurisdição** para a interceptação das comunicações telefônicas: exige **ordem judicial**, nas hipóteses e forma da lei (Lei nº 9.296/1996), exclusivamente para fins de **investigação criminal ou instrução processual penal**.',
    stepByStep: [
      'Verifique quem pode quebrar o sigilo das comunicações telefônicas: APENAS JUIZ (reserva de jurisdição).',
      'Para qual finalidade constitucional: apenas investigação criminal ou instrução processual penal.'
    ],
    whyWrong: [
      'Errada: delegado de polícia não pode autorizar interceptação telefônica sem ordem judicial.',
      'Correta: texto literal do art. 5º, inciso XII, da CF/88.',
      'Errada: guarda municipal não tem competência para interceptação telefônica.',
      'Errada: não se decreta interceptação telefônica diretamente para PAD (admite-se apenas prova emprestada do processo penal autorizada pelo juiz).',
      'Errada: viola frontalmente a reserva de jurisdição.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Interceptação telefônica (art. 5º, XII) = SÓ ORDEM JUDICIAL + SÓ investigação criminal ou instrução processual penal!',
      flow: ['Quem autoriza? Juiz', 'Para quê? Só criminal/penal', 'Marque letra B'],
      why: 'Cláusula de reserva de jurisdição é um dos temas mais testados no art. 5º.'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 5º, inciso XII', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-const-009',
    topicId: 'phb-const-direitos-seguranca',
    canonicalTopicId: 'const-seguranca-art144',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Constitucional',
    topic: 'Princípios fundamentais, art. 5º, Administração e art. 144 CF/88',
    difficulty: 'hard',
    statement: 'Segundo o art. 144, § 10, da Constituição Federal (incluído pela EC nº 82/2014), a segurança viária compreende a educação, engenharia e fiscalização de trânsito, além de outras atividades previstas em lei, e compete, no âmbito dos Estados, do Distrito Federal e dos Municípios:',
    options: [
      'Exclusivamente às Forças Armadas mediante decreto estadual.',
      'Aos respectivos órgãos ou entidades executivos e seus agentes de trânsito, estruturados em Carreira, na forma da lei.',
      'Apenas às empresas privadas concessionárias de estacionamento rotativo.',
      'Privativamente à Polícia Federal em todo o perímetro urbano municipal.',
      'A comissões temporárias sem vínculo com o serviço público.'
    ],
    answer: 1,
    explanation: 'O art. 144, § 10, II, da Constituição Federal dispõe que a segurança viária compete, no âmbito dos Estados, do DF e dos Municípios, aos respectivos **órgãos ou entidades executivos e seus agentes de trânsito, estruturados em Carreira, na forma da lei** — dispositivo fundamental para a carreira dos agentes de trânsito e das guardas municipais integradas ao trânsito.',
    stepByStep: [
      'Lembre da EC 82/2014 que trouxe a "segurança viária" expressamente para dentro do art. 144 (§ 10) da Constituição.',
      'Nos Estados, DF e Municípios, compete aos órgãos executivos e seus agentes de trânsito estruturados em carreira.'
    ],
    whyWrong: [
      'Errada: Forças Armadas não exercem a fiscalização ordinária de trânsito urbano.',
      'Correta: texto expresso do art. 144, § 10, inciso II, da CF/88.',
      'Errada: poder de polícia sancionador de trânsito é indelegável a particulares.',
      'Errada: Polícia Federal não exerce fiscalização de trânsito municipal.',
      'Errada: exige agentes estruturados em carreira na forma da lei.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Art. 144, § 10 CF (Segurança Viária) = Educação + Engenharia + Fiscalização → Agentes de trânsito estruturados em CARREIRA.',
      flow: ['Segurança viária na CF (art. 144 § 10)', 'Órgãos executivos + agentes em carreira', 'Marque letra B'],
      why: 'Dispositivo constitucional diretamente conectado ao cargo de GCM Parnaíba (que atua no trânsito).'
    },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 144, § 10 (EC nº 82/2014)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-penal-008',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'De acordo com o art. 18 do Código Penal Brasileiro, diz-se o crime **doloso** quando o agente quis o resultado ou assumiu o risco de produzi-lo, e **culposo** quando o agente deu causa ao resultado por:',
    options: [
      'Imprudência, negligência ou imperícia.',
      'Dolo eventual ou culpa consciente apenas.',
      'Coação moral irresistível ou obediência hierárquica.',
      'Caso fortuito ou força maior inevitável.',
      'Erro de proibição escusável.'
    ],
    answer: 0,
    explanation: 'Nos termos do art. 18, inciso II, do Código Penal, diz-se o crime **culposo** quando o agente deu causa ao resultado por **imprudência, negligência ou imperícia** (modalidades de inobservância do dever objetivo de cuidado). Salvo os casos expressos em lei, ninguém pode ser punido por fato previsto como crime, senão quando o pratica dolosamente (parágrafo único).',
    stepByStep: [
      'Identifique as três modalidades clássicas da culpa no art. 18, II do CP:',
      'Imprudência (agir precipitado), Negligência (falta de cautela/omissão) e Imperícia (falta de técnica profissional).'
    ],
    whyWrong: [
      'Correta: texto literal do art. 18, inciso II, do Código Penal.',
      'Errada: dolo eventual é espécie de dolo (art. 18, I).',
      'Errada: são causas excludentes de culpabilidade (art. 22 CP).',
      'Errada: caso fortuito/força maior excluem até o nexo/conduta.',
      'Errada: erro de proibição inevitável isenta de pena por ausência de potencial consciência da ilicitude (art. 21 CP).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Crime culposo (art. 18, II CP) = PIN (Perícia [imperícia], Imprudência, Negligência). Regra: só pune culpa se a lei disser expressamente!',
      flow: ['Lembre do tripé da culpa (PIN)', 'Imprudência, negligência, imperícia', 'Marque letra A'],
      why: 'Redação literal do art. 18 do Código Penal.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 18, incisos I e II e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-009',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Segundo o art. 312, §§ 2º e 3º, do Código Penal, se o funcionário público concorre culposamente para o crime de outrem (peculato culposo) e **repara o dano ANTES da sentença irrecorrível**:',
    options: [
      'Tem a pena reduzida apenas de um sexto.',
      'Extingue-se a punibilidade.',
      'Responde igualmente pelo peculato doloso sem qualquer benefício.',
      'Fica sujeito à suspensão condicional apenas após cumprir metade da pena.',
      'Não recebe nenhum efeito penal favorável, servindo apenas na esfera cível.'
    ],
    answer: 1,
    explanation: 'No **peculato culposo** (art. 312, §§ 2º e 3º, do CP), a reparação do dano, se precede à sentença irrecorrível (trânsito em julgado), **extingue a punibilidade**; se lhe é posterior, **reduz de metade** a pena imposta.',
    stepByStep: [
      'Observe o tipo penal: peculato CULPOSO (não é o doloso!).',
      'Reparou ANTES da sentença irrecorrível = EXTINGUE A PUNIBILIDADE.',
      'Reparou DEPOIS da sentença irrecorrível = REDUZ PELA METADE.'
    ],
    whyWrong: [
      'Errada: após a sentença reduz de metade (não 1/6), e antes extingue a punibilidade.',
      'Correta: texto expresso do art. 312, § 3º, primeira parte, do Código Penal.',
      'Errada: o § 3º prevê expressamente a extinção da punibilidade.',
      'Errada: não depende de cumprimento de metade da pena.',
      'Errada: produz efeito penal máximo (extinção da punibilidade).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Peculato CULPOSO (art. 312, § 3º): Reparou ANTES do trânsito = EXTINGUE punibilidade! Reparou DEPOIS = REDUZ metade!',
      flow: ['Peculato culposo + reparação ANTES da sentença irrecorrível', 'Extingue a punibilidade', 'Marque letra B'],
      why: 'Esse benefício exclusivo do peculato culposo (não vale para o doloso!) é campeão de provas.'
    },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 312, §§ 2º e 3º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-adm-008',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Quanto ao **Poder Hierárquico** na Administração Pública, diferencie corretamente **delegação** e **avocação** de competências administrativas (arts. 11 a 15 da Lei nº 9.784/1999):',
    options: [
      'A edição de atos de caráter normativo e a decisão de recursos administrativos podem ser livremente delegadas a qualquer subordinado.',
      'Um órgão administrativo pode delegar parte de sua competência a outros órgãos ou titulares, ainda que não lhe sejam hierarquicamente subordinados, quando conveniente; já a avocação só ocorre em caráter excepcional e por motivos relevantes devidamente justificados em relação a órgão hierarquicamente inferior.',
      'A avocação é a regra geral cotidiana e dispensa qualquer justificativa formal.',
      'A competência administrativa pode ser renunciada definitivamente pelo agente público competente.',
      'As matérias de competência exclusiva de órgão ou autoridade admitem delegação ampla.'
    ],
    answer: 1,
    explanation: 'Conforme a Lei nº 9.784/1999 (arts. 11 a 15): a competência é **irrenunciável**; a **delegação** é possível inclusive fora da linha hierárquica (desde que não seja edição de atos normativos, decisão de recursos ou matéria de competência exclusiva — mnemônico **CE-NO-RA**); já a **avocação** (trazer de volta/assumir competência de subordinado) é **excepcional**, temporária, exige motivos relevantes justificados e só alcança órgão **hierarquicamente inferior**.',
    stepByStep: [
      'Lembre do que NÃO pode ser delegado (CE-NO-RA): Competência Exclusiva, atos NOrmativos, decisão de Recursos Administrativos.',
      'Delegação: aceita mesmo sem subordinação hierárquica.',
      'Avocação: excepcional + justificada + só de subordinado inferior.'
    ],
    whyWrong: [
      'Errada: atos normativos, decisões de recursos e competências exclusivas NÃO podem ser delegados (art. 13).',
      'Correta: reproduz exatamente os arts. 12 e 15 da Lei nº 9.784/1999.',
      'Errada: a avocação é medida excepcional e exige motivos relevantes justificados (art. 15).',
      'Errada: a competência é irrenunciável (art. 11).',
      'Errada: competência exclusiva é indelegável (art. 13, III).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Delegação: NÃO pode CE-NO-RA (Competência Exclusiva, NOrmativo, Recurso Adm) e vale até sem hierarquia. Avocação: EXCEPCIONAL + só para subordinado!',
      flow: ['Cheque CE-NO-RA indelegável', 'Avocação = excepcional + inferior', 'Marque letra B'],
      why: 'Os arts. 11–15 da Lei 9.784/99 consolidam toda a teoria de delegação e avocação.'
    },
    sources: [{ title: 'Lei nº 9.784/1999 — Processo Administrativo Federal', locator: 'Arts. 11 a 15', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm' }]
  },
  {
    id: 'phb-dh-008',
    topicId: 'phb-dh-essencial',
    canonicalTopicId: 'dh-teoria-dudh',
    roles: ['gcm-parnaiba'],
    subject: 'Direitos Humanos',
    topic: 'DUDH, Pacto de São José, CF/88 e uso progressivo da força',
    difficulty: 'medium',
    statement: 'Na classificação doutrinária das **gerações (ou dimensões) dos Direitos Humanos**, os direitos civis e políticos (liberdades individuais e limitação ao arbítrio estatal, como vida, liberdade e voto) e os direitos sociais, econômicos e culturais (como saúde, educação e trabalho) correspondem, respectivamente, à:',
    options: [
      'Primeira dimensão (liberdade) e segunda dimensão (igualdade material).',
      'Segunda dimensão e terceira dimensão (fraternidade/solidariedade).',
      'Terceira dimensão e primeira dimensão.',
      'Quarta dimensão e segunda dimensão.',
      'Primeira dimensão para ambos, pois surgiram juntos no século XVIII.'
    ],
    answer: 0,
    explanation: 'Pela divisão clássica inspirada no lema da Revolução Francesa (Karel Vasak): **1ª dimensão** = Liberdade (direitos civis e políticos — prestações negativas do Estado); **2ª dimensão** = Igualdade (direitos sociais, econômicos e culturais — prestações positivas do Estado); **3ª dimensão** = Fraternidade/Solidariedade (direitos difusos e coletivos, como meio ambiente e paz).',
    stepByStep: [
      'Associe o lema "Liberdade, Igualdade, Fraternidade" às 3 dimensões clássicas:',
      '1ª = Liberdade (civis e políticos).',
      '2ª = Igualdade (sociais, econômicos e culturais).',
      '3ª = Fraternidade (meio ambiente, paz, autodeterminação).'
    ],
    whyWrong: [
      'Correta: 1ª dimensão (civis/políticos = liberdade) e 2ª dimensão (sociais/econômicos/culturais = igualdade).',
      'Errada: deslocou ambas em uma geração.',
      'Errada: inverteu a ordem histórica.',
      'Errada: 4ª dimensão (Paulo Bonavides) refere-se à democracia, informação e pluralismo/bioética.',
      'Errada: direitos sociais consolidaram-se na 2ª dimensão (Constituições do México 1917 e Weimar 1919).'
    ],
    shortcut: {
      type: 'EXATO',
      text: '1ª Dimensão = Liberdade (civis/políticos) | 2ª = Igualdade (sociais/econômicos) | 3ª = Fraternidade (meio ambiente/paz).',
      flow: ['Civis e políticos → 1ª (Liberdade)', 'Sociais e econômicos → 2ª (Igualdade)', 'Marque letra A'],
      why: 'O tripé Liberdade–Igualdade–Fraternidade é a referência universal dessa classificação.'
    },
    sources: [{ title: 'ONU / UNICEF — Declaração Universal dos Direitos Humanos', locator: 'Dimensões dos Direitos Humanos (arts. 3º–28)', url: 'https://www.unicef.org/brazil/declaracao-universal-dos-direitos-humanos' }]
  }
];
