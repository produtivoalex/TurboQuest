const makeQ = (
  id, topicId, canonicalTopicId, roles, coverageTag, difficulty,
  statement, options, answer, explanation, stepByStep, whyWrong, shortcut, sources
) => ({
  id,
  topicId,
  canonicalTopicId,
  roles,
  subject: 'Conhecimentos Bancários',
  topic: topicId === 'bank-sfn-estrutura'
    ? 'Sistema Financeiro Nacional (CMN, BACEN, CVM e Bancos)'
    : topicId === 'bank-produtos-garantias'
      ? 'Produtos Bancários, FGC e Garantias (Aval, Fiança, Alienação)'
      : topicId === 'bank-lavagem-compliance'
        ? 'Prevenção à Lavagem de Dinheiro, COAF e Compliance'
        : topicId === 'bank-pix-open-cambio'
          ? 'Política Monetária (Copom/Selic), Câmbio, PIX e Open Finance'
          : topicId === 'bank-bnb-fne-microcredito'
            ? 'FNE, Crediamigo, Agroamigo e Desenvolvimento do Nordeste (BNB)'
            : 'FGTS, PIS, Habitação e Programas Sociais (Caixa)',
  coverageTag,
  difficulty,
  statement,
  options,
  answer,
  explanation,
  stepByStep,
  whyWrong,
  shortcut,
  sources
});

const C3 = ['bnb', 'bb', 'cef', 'nucleo-bancario'];
const SRC_BCB = [{ title: 'Banco Central do Brasil — Sistema Financeiro Nacional', locator: 'Estrutura e Regulação do SFN', url: 'https://www.bcb.gov.br/' }];
const SRC_4595 = [{ title: 'Lei nº 4.595/1964 (Sistema Financeiro Nacional)', locator: 'Arts. 3º, 4º e 10', url: 'https://www.planalto.gov.br/ccivil_03/leis/l4595.htm' }];
const SRC_9613 = [{ title: 'Lei nº 9.613/1998 (Lavagem de Dinheiro e COAF)', locator: 'Arts. 1º, 9º, 10 e 11', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9613.htm' }];
const SRC_7827 = [{ title: 'Lei nº 7.827/1989 (Fundo Constitucional do Nordeste - FNE)', locator: 'Arts. 2º, 3º e 5º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7827.htm' }];
const SRC_8036 = [{ title: 'Lei nº 8.036/1990 (FGTS)', locator: 'Arts. 4º, 5º e 7º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm' }];

export const BANCARIAS_CB_QUESTIONS = [
  makeQ(
    'bank-cb-001', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'easy',
    'No Sistema Financeiro Nacional (SFN), qual órgão atua como instância normativa máxima responsável por formular a política da moeda e do crédito, sem exercer funções executivas de fiscalização bancária direta?',
    [
      'Conselho Monetário Nacional (CMN).',
      'Banco Central do Brasil (BACEN).',
      'Comissão de Valores Mobiliários (CVM).',
      'Superintendência de Seguros Privados (SUSEP).',
      'Banco do Brasil S.A.'
    ],
    0,
    'Nos termos da Lei nº 4.595/1964, o Conselho Monetário Nacional (CMN) é o órgão deliberativo e normativo máximo do SFN, formulando diretrizes monetárias e creditícias. Quem executa e fiscaliza as instituições financeiras é o Banco Central do Brasil (BACEN).',
    ['Identifique o órgão puramente normativo de cúpula do subsistema monetário.', 'Separe CMN (normatiza) de BACEN (executa e fiscaliza).'],
    ['Correto: o CMN é órgão exclusivamente normativo do SFN.', 'O BACEN é entidade supervisora/executiva que fiscaliza os bancos.', 'A CVM supervisiona o mercado de valores mobiliários.', 'A SUSEP fiscaliza seguros privados, capitalização e previdência aberta.', 'O Banco do Brasil é instituição financeira operadora.'],
    { type: 'ATENÇÃO', text: 'CMN = só NORMATIZA; BACEN = EXECUTA e FISCALIZA.', flow: ['Cúpula do SFN', 'Apenas normas', 'CMN'], why: 'Pegadinha mais frequente da Cesgranrio em SFN.' },
    SRC_4595
  ),
  makeQ(
    'bank-cb-002', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'easy',
    'Qual entidade supervisora do Sistema Financeiro Nacional detém competência exclusiva para emitir papel-moeda e moeda metálica no Brasil e atuar como "banco dos bancos"?',
    [
      'Casa da Moeda do Brasil de forma autônoma.',
      'Banco Central do Brasil (BACEN).',
      'Comissão de Valores Mobiliários (CVM).',
      'Conselho Monetário Nacional (CMN).',
      'Caixa Econômica Federal.'
    ],
    1,
    'Conforme o art. 10 da Lei nº 4.595/1964 e a CF/88 (art. 164), compete exclusivamente ao Banco Central do Brasil (BACEN) emitir moeda, receber depósitos compulsórios, realizar redesconto de liquidez ("banco dos bancos") e fiscalizar as instituições financeiras.',
    ['Associe emissão de moeda e redesconto de liquidez ao Banco Central.', 'Lembre que a Casa da Moeda apenas imprime fisicamente sob encomenda do BACEN.'],
    ['A Casa da Moeda fabrica os bilhetes físicos, mas a competência de emissão monetária é do BACEN.', 'Correto: o BACEN detém o monopólio de emissão e atua como emprestador de última instância.', 'A CVM regula ações, debêntures e fundos no mercado de capitais.', 'O CMN apenas formula diretrizes normativas.', 'A Caixa é banco múltiplo/público operador, sem poder emissor.'],
    { type: 'EXATO', text: 'BACEN = emite moeda + banco dos bancos + fiscaliza bancos + guarda reservas.', flow: ['Art. 10 Lei 4.595/64', 'Emissão e redesconto', 'BACEN'], why: 'Resumo direto das atribuições clássicas do Banco Central.' },
    SRC_4595
  ),
  makeQ(
    'bank-cb-003', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'Uma instituição financeira deseja operar como Banco Múltiplo no Brasil. Para atender às normas do Conselho Monetário Nacional e do Banco Central, essa instituição deve possuir no mínimo:',
    [
      'Duas carteiras operacionais, sendo uma delas obrigatoriamente comercial ou de investimento.',
      'Quatro carteiras simultâneas, incluindo obrigatoriamente crédito rural e seguro.',
      'Apenas a carteira de crédito, financiamento e investimento (financeira).',
      'Três carteiras de câmbio vinculadas a bolsas de valores estrangeiras.',
      'Autorização do Senado Federal e carteira exclusiva de previdência complementar.'
    ],
    0,
    'Um Banco Múltiplo deve ser constituído sob a forma de sociedade anônima e operar no mínimo duas carteiras dentre comercial, de investimento, de desenvolvimento (só bancos públicos), de crédito imobiliário, de crédito/financiamento/investimento e de arrendamento mercantil — sendo uma delas obrigatoriamente Comercial ou de Investimento.',
    ['Verifique a regra mínima de composição de um Banco Múltiplo.', 'Exige >= 2 carteiras, e pelo menos 1 deve ser Comercial ou de Investimento.'],
    ['Correto: no mínimo duas carteiras, com presença obrigatória de Comercial ou Investimento.', 'Não são exigidas quatro carteiras nem carteira de seguros (seguros ficam fora do banco).', 'Operar só financeira caracteriza uma SCFI, não banco múltiplo.', 'Não há exigência de três carteiras de câmbio.', 'Previdência complementar fechada é fiscalizada pela PREVIC em entidades próprias.'],
    { type: 'EXATO', text: 'Banco Múltiplo = mínimo 2 carteiras (1 obrigatória: Comercial OU Investimento).', flow: ['>= 2 carteiras', 'Comercial ou Investimento', 'Banco Múltiplo'], why: 'Regra numérica muito cobrada pela Cesgranrio.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-004', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'Um investidor pretende comprar debêntures públicas de uma companhia aberta listada na bolsa e cotas de um fundo de investimento financeiro. Qual autarquia federal é responsável por fiscalizar esse mercado de valores mobiliários?',
    [
      'Comissão de Valores Mobiliários (CVM).',
      'Superintendência de Seguros Privados (SUSEP).',
      'Superintendência Nacional de Previdência Complementar (PREVIC).',
      'Conselho de Controle de Atividades Financeiras (COAF).',
      'Tribunal de Contas da União (TCU).'
    ],
    0,
    'A Comissão de Valores Mobiliários (CVM), criada pela Lei nº 6.385/1976 e vinculada ao Ministério da Fazenda, supervisiona e fiscaliza o mercado de capitais / valores mobiliários (ações, debêntures, fundos de investimento, companhias abertas e bolsas).',
    ['Identifique os ativos envolvidos: debêntures de companhia aberta e fundos.', 'Associe o mercado de capitais à autarquia supervisora CVM.'],
    ['Correto: a CVM regula e fiscaliza valores mobiliários, companhias abertas e fundos.', 'SUSEP fiscaliza seguros, resseguros, previdência aberta e capitalização.', 'PREVIC fiscaliza fundos de pensão fechados.', 'COAF atua na inteligência financeira contra lavagem de dinheiro.', 'TCU realiza controle externo das contas públicas federais.'],
    { type: 'EXATO', text: 'BACEN = bancos/moeda | CVM = bolsa/ações/debêntures/fundos | SUSEP = seguros | PREVIC = previdência fechada.', flow: ['Mercado de capitais', 'Debêntures / Ações', 'CVM'], why: 'Mapa das 4 supervisoras do SFN.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-005', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'Na organização atual do Conselho Monetário Nacional (CMN), definida pela legislação vigente, quais autoridades compõem esse colegiado normativo?',
    [
      'Ministro da Fazenda (presidente), Ministro do Planejamento e Orçamento e Presidente do Banco Central do Brasil.',
      'Presidente da República, Presidente da CVM e dez diretores de bancos privados.',
      'Presidente do BACEN, Presidente do Banco do Brasil e Presidente da Caixa.',
      'Ministro da Justiça, Procurador-Geral da República e Presidente da B3.',
      'Cinco representantes de cooperativas de crédito eleitos pelo Congresso.'
    ],
    0,
    'O CMN é integrado atualmente por três membros: o Ministro da Fazenda (que o preside), o Ministro do Planejamento e Orçamento e o Presidente do Banco Central do Brasil.',
    ['Lembre a composição enxuta de 3 membros do CMN.', 'Ministro da Fazenda (presidente) + Ministro do Planejamento e Orçamento + Presidente do BACEN.'],
    ['Correto: composição oficial atual de 3 membros do CMN.', 'Bancos privados e Presidente da República não integram o CMN.', 'BB e Caixa são bancos operadores subordinados às normas, não membros do CMN.', 'Ministério da Justiça, PGR e B3 não compõem o CMN.', 'Cooperativas não elegem membros para o CMN.'],
    { type: 'EXATO', text: 'CMN (3 membros): Fazenda (preside) + Planejamento + Presidente do BACEN.', flow: ['Composição CMN', '3 autoridades', 'Fazenda + Planejamento + BC'], why: 'Atualização institucional frequente em provas bancárias.' },
    SRC_4595
  ),
  makeQ(
    'bank-cb-006', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'easy',
    'Qual é a característica essencial dos Bancos Comerciais que os diferencia dos Bancos de Investimento dentro do subsistema de intermediação financeira?',
    [
      'Captar depósitos à vista (conta corrente movimentável por cheque/PIX/cartão) e conceder crédito de curto e médio prazo.',
      'Operar exclusivamente financiamento imobiliário rural sem receber depósitos.',
      'Administrar planos de previdência complementar fechada de empresas estatais.',
      'Emitir apólices de seguro de vida e títulos de capitalização diretamente.',
      'Atuar apenas em fusões e aquisições societárias sem conta corrente.'
    ],
    0,
    'Os Bancos Comerciais são os principais criadores de moeda escritural: captam recursos via depósitos à vista (conta corrente) e a prazo, fornecendo capital de giro e crédito de curto e médio prazo a pessoas físicas e jurídicas. Bancos de Investimento não captam depósitos à vista.',
    ['Lembre qual instituição pode captar depósito à vista (criar moeda escritural).', 'Associe conta corrente + curto/médio prazo aos Bancos Comerciais.'],
    ['Correto: captação de depósitos à vista é marca típica de Bancos Comerciais e Múltiplos com carteira comercial.', 'Financiamento sem depósito à vista não define banco comercial.', 'Previdência fechada é operada por EFPCs (fundos de pensão).', 'Seguros e capitalização pertencem a seguradoras e sociedades de capitalização.', 'Fusões e aquisições sem depósito à vista são típicas de Bancos de Investimento.'],
    { type: 'EXATO', text: 'Banco Comercial = capta depósito à vista (cria moeda escritural). Banco de Investimento = NÃO capta à vista.', flow: ['Depósito à vista', 'Curto/médio prazo', 'Banco Comercial'], why: 'Distinção clássica entre carteiras bancárias.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-007', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'Um grupo de pequenos comerciantes e agricultores deseja constituir uma instituição financeira sem fins lucrativos para prestar serviços bancários mútuos aos próprios associados. Essa entidade enquadra-se no SFN como:',
    [
      'Cooperativa de Crédito, regulada e fiscalizada pelo Banco Central do Brasil.',
      'Sociedade de Arrendamento Mercantil voltada ao mercado externo.',
      'Banco de Desenvolvimento Estadual exclusivo de capital estrangeiro.',
      'Corretora de Câmbio autônoma sem autorização do BACEN.',
      'Entidade Aberta de Previdência Complementar fiscalizada pela SUSEP.'
    ],
    0,
    'As Cooperativas de Crédito (LC nº 130/2009) são instituições financeiras sem fins lucrativos pertencentes aos próprios cooperados, prestando serviços como conta corrente, crédito e aplicações financeiras sob autorização e supervisão do BACEN.',
    ['Identifique os elementos: associação mútua sem fins lucrativos entre associados.', 'Associe à Cooperativa de Crédito (supervisionada pelo BACEN).'],
    ['Correto: cooperativas de crédito integram o SFN sob supervisão do BACEN.', 'Leasing (arrendamento mercantil) é operação societária mercantil.', 'Bancos de desenvolvimento são instituições públicas estaduais ou federais.', 'Toda corretora de câmbio exige autorização e fiscalização do BACEN.', 'Previdência aberta não é intermediação de conta/crédito mútuo.'],
    { type: 'EXATO', text: 'Cooperativa de Crédito = sociedade de pessoas, sem fins lucrativos, fiscalizada pelo BACEN.', flow: ['Associados / cooperados', 'Sem fins lucrativos', 'Cooperativa de Crédito'], why: 'Presente tanto no BNB quanto no BB e na Caixa.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-008', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'As Sociedades de Crédito Direto (SCD) e as Sociedades de Empréstimo entre Pessoas (SEP), conhecidas como fintechs de crédito reguladas pelo CMN, diferenciam-se principalmente porque:',
    [
      'A SCD empresta recursos próprios por meio de plataforma eletrônica sem captar depósitos do público; a SEP intermedia operações peer-to-peer (entre credores e tomadores) na plataforma.',
      'Ambas captam depósitos à vista em conta corrente garantidos pelo Tesouro Nacional.',
      'A SEP empresta exclusivamente recursos do orçamento da União a fundo perdido.',
      'A SCD só pode operar agências físicas presenciais sem uso de internet.',
      'Nenhuma das duas necessita de autorização prévia do Banco Central para funcionar.'
    ],
    0,
    'Na regulamentação do CMN (Resolução CMN nº 5.050/2022, antiga 4.656/2018), a SCD realiza operações de crédito exclusivamente com capital próprio via plataforma eletrônica, vedada captação do público; já a SEP intermedia empréstimos entre pessoas (peer-to-peer lending). Ambas dependem de autorização do BACEN.',
    ['Diferencie SCD (Dinheiro próprio) de SEP (Empréstimo entre Pessoas).', 'Lembre que ambas são digitais e autorizadas pelo BACEN.'],
    ['Correto: define exatamente SCD (capital próprio) e SEP (intermediação entre pessoas).', 'Nenhuma das duas capta depósitos à vista do público.', 'Recursos vêm de capital próprio (SCD) ou investidores/credores privados (SEP).', 'Operam justamente por meio de plataforma eletrônica.', 'Ambas exigem autorização prévia de funcionamento do BACEN.'],
    { type: 'MÉTODO RÁPIDO', text: 'SCD = Crédito Direto (capital PRÓPRIO). SEP = Empréstimo entre Pessoas (P2P).', flow: ['Fintechs de crédito', 'SCD = próprio | SEP = P2P', 'Autorizadas pelo BACEN'], why: 'Tema moderno recorrente nas provas da Cesgranrio.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-009', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'easy',
    'Um cliente pessoa física possui R$ 200.000,00 aplicados em CDB e R$ 100.000,00 em poupança no mesmo banco (total de R$ 300.000,00). Caso ocorra a liquidação extrajudicial desse banco, qual valor máximo o Fundo Garantidor de Créditos (FGC) indenizará a esse CPF nessa instituição?',
    [
      'R$ 300.000,00 integrais, sem limite por instituição.',
      'R$ 250.000,00, respeitando o teto por CPF/CNPJ e por instituição financeira ou conglomerado.',
      'R$ 100.000,00, pois o CDB não possui cobertura do FGC.',
      'R$ 200.000,00, pois a caderneta de poupança é excluída do FGC.',
      'Zero, visto que apenas títulos públicos do Tesouro Direto têm FGC.'
    ],
    1,
    'O FGC garante até R$ 250.000,00 por CPF/CNPJ e por conglomerado financeiro (com teto global de R$ 1.000.000,00 a cada 4 anos), somando depósitos elegíveis (poupança, conta corrente, CDB, RDB, LCI, LCA). Como o total no mesmo banco é R$ 300 mil, recebe até R$ 250.000,00.',
    ['Verifique se ambos os produtos têm FGC: CDB e Poupança têm!', 'Some o saldo no mesmo conglomerado: 200k + 100k = 300k.', 'Aplique o teto de R$ 250.000,00 por CPF/conglomerado.'],
    ['Há teto de R$ 250 mil por CPF e por conglomerado.', 'Correto: CDB e poupança somam no mesmo limite de R$ 250 mil por instituição.', 'CDB possui cobertura normal do FGC.', 'Poupança também é coberta pelo FGC.', 'Tesouro Direto é garantido pelo Tesouro Nacional, não pelo FGC.'],
    { type: 'ATENÇÃO', text: 'FGC: R$ 250 mil por CPF/conglomerado (teto R$ 1 milhão em 4 anos). Cobre: CC, Poupança, CDB, RDB, LCI, LCA.', flow: ['200k CDB + 100k Poupança', 'Mesmo banco', 'Recebe teto R$ 250 mil'], why: 'Questão matemática/regulatória campeã de prova.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-010', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Entre os investimentos abaixo ofertados em agências e plataformas bancárias, qual deles NÃO conta com a proteção do Fundo Garantidor de Créditos (FGC) em caso de quebra da instituição emissora ou administradora?',
    [
      'Letra de Crédito Imobiliário (LCI).',
      'Certificado de Depósito Bancário (CDB).',
      'Debêntures e cotas de Fundos de Investimento.',
      'Letra de Crédito do Agronegócio (LCA).',
      'Recibo de Depósito Bancário (RDB).'
    ],
    2,
    'O FGC cobre créditos bancários típicos (depósitos à vista, poupança, CDB, RDB, LCI, LCA, LH). Já debêntures (títulos corporativos de empresas não financeiras) e fundos de investimento (que têm patrimônio separado sob gestão, não dívida bancária) NÃO são cobertos pelo FGC.',
    ['Separe títulos emitidos por bancos (têm FGC) de títulos corporativos/fundos.', 'Confirme que Debêntures e Fundos não possuem garantia do FGC.'],
    ['LCI tem cobertura do FGC.', 'CDB tem cobertura do FGC.', 'Correto: nem debêntures nem fundos de investimento contam com cobertura do FGC.', 'LCA tem cobertura do FGC.', 'RDB tem cobertura do FGC.'],
    { type: 'ATENÇÃO', text: 'SEM FGC: Fundos de Investimento, Debêntures, CRI, CRA e Ações.', flow: ['Ativos sem FGC', 'Não são passivo bancário', 'Debêntures e Fundos'], why: 'Os distratores quase sempre tentam enganar com LCI/LCA vs CRI/CRA/Debêntures.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-011', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Qual é a principal diferença jurídica e operacional entre o Certificado de Depósito Bancário (CDB) e o Recibo de Depósito Bancário (RDB)?',
    [
      'O CDB é título transferível por endosso e negociável no mercado secundário; o RDB é intransferível e inegociável.',
      'O RDB é isento de Imposto de Renda para pessoa física; o CDB sofre IOF permanente de 50%.',
      'O CDB não possui proteção do FGC; o RDB é garantido exclusivamente pela CVM.',
      'O RDB só pode ser emitido em dólar norte-americano para exportadores.',
      'O CDB é exclusivo de cooperativas de crédito e nunca pode ser resgatado antecipadamente.'
    ],
    0,
    'Tanto o CDB quanto o RDB são títulos de renda fixa emitidos por instituições financeiras para captação a prazo, ambos tributados por IR regressivo e cobertos pelo FGC. A diferença fundamental está na negociabilidade: o CDB pode ser transferido por endosso (negociável antes do vencimento no mercado secundário), enquanto o RDB é inegociável e intransferível.',
    ['Compare CDB vs RDB: ambos são renda fixa bancária com IR e FGC.', 'Lembre a diferença-chave: CDB = negociável/endossável; RDB = intransferível.'],
    ['Correto: descreve exatamente a diferença de negociabilidade entre CDB e RDB.', 'Ambos seguem a tabela regressiva de IR (22,5% a 15%).', 'Ambos têm cobertura do FGC.', 'Ambos são títulos domésticos em reais.', 'CDB é emitido por bancos comerciais/investimento/múltiplos.'],
    { type: 'EXATO', text: 'CDB = transferível por endosso. RDB = Recibo intransferível/inegociável.', flow: ['CDB vs RDB', 'Mesmo IR e FGC', 'Diferença: negociabilidade'], why: 'Comparação clássica em Conhecimentos Bancários.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-012', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'easy',
    'Na tributação padrão do Imposto de Renda sobre rendimentos de aplicações financeiras de renda fixa (como CDB e Tesouro Direto) resgatadas após 720 dias (mais de 2 anos), qual alíquota incide exclusivamente sobre o lucro?',
    [
      '22,5%.',
      '20,0%.',
      '17,5%.',
      '15,0%.',
      '0% (isento após 2 anos).'
    ],
    3,
    'A tabela regressiva do IR para renda fixa tributada segue os prazos: até 180 dias = 22,5%; de 181 a 360 dias = 20%; de 361 a 720 dias = 17,5%; acima de 720 dias = 15% (alíquota mínima), incidente apenas sobre os rendimentos.',
    ['Monte a escada regressiva de 180 em 180 / 360 / 720 dias.', 'Acima de 720 dias cai para a alíquota mínima de 15%.'],
    ['22,5% vale para prazos de até 180 dias.', '20,0% vale de 181 a 360 dias.', '17,5% vale de 361 a 720 dias.', 'Correto: acima de 720 dias aplica-se 15% sobre o rendimento.', 'CDB não se torna isento por prazo; isenção para PF ocorre em LCI/LCA/Poupança.'],
    { type: 'MÉTODO RÁPIDO', text: 'Tabela IR Renda Fixa: 22,5% (<=180d) -> 20% (<=360d) -> 17,5% (<=720d) -> 15% (>720d).', flow: ['Prazo > 720 dias', 'Tabela regressiva', 'Alíquota 15%'], why: 'Saber os 4 degraus resolve questões de CDB, Fundos LP e Tesouro.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-013', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Na concessão de crédito bancário, um cliente oferece seu veículo ou imóvel por meio de contrato em que a propriedade resolúvel do bem passa ao banco credor até a quitação da dívida, mantendo o devedor a posse direta do bem. Essa garantia denomina-se:',
    [
      'Alienação fiduciária em garantia.',
      'Aval cambiário puro.',
      'Fiança bancária pessoal.',
      'Caução de duplicata mercantil sem registro.',
      'Penhor mercantil de ações sem posse do devedor.'
    ],
    0,
    'Na alienação fiduciária em garantia (muito usada em financiamento de veículos e imóveis), o devedor (fiduciante) transfere ao credor (fiduciário) a propriedade resolúvel do bem, permanecendo com a posse direta para uso; quitada a dívida, a propriedade plena retorna automaticamente ao devedor.',
    ['Identifique a transferência da propriedade resolúvel com posse direta do devedor.', 'Associe ao financiamento de veículos e imóveis: alienação fiduciária.'],
    ['Correto: descreve exatamente o mecanismo da alienação fiduciária.', 'Aval é garantia pessoal em título de crédito.', 'Fiança é garantia pessoal prestada por terceiro.', 'Caução de duplicata recai sobre direito creditório, não propriedade resolúvel de bem móvel/imóvel.', 'No penhor tradicional, em regra a posse do bem móvel se transfere ou há regra própria, diferente da alienação fiduciária.'],
    { type: 'EXATO', text: 'Alienação Fiduciária = Banco fica com a propriedade resolúvel; Cliente fica com a posse direta.', flow: ['Garantia real', 'Propriedade resolúvel ao credor', 'Alienação fiduciária'], why: 'Garantia real mais importante do crédito bancário moderno.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-014', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Em operações de crédito, qual distinção jurídica diferencia corretamente as garantias pessoais de AVAL e FIANÇA?',
    [
      'O aval é garantia típica de títulos de crédito (autônoma e solidária, sem benefício de ordem), enquanto a fiança é garantia contratual acessória que admite benefício de ordem se não renunciado.',
      'A fiança é exclusiva de notas promissórias e dispensa contrato escrito.',
      'O aval incide sobre bens imóveis urbanos mediante hipoteca registrada.',
      'Na fiança, o fiador jamais pode exigir que primeiro sejam executados os bens do devedor principal.',
      'Aval e fiança são garantias reais sobre metais preciosos depositados em cofre.'
    ],
    0,
    'Aval e fiança são garantias fidejussórias (pessoais). O aval é declaração cambial lançada em título de crédito (cheque, nota promissória, letra de câmbio), gerando obrigação autônoma e solidária sem benefício de ordem. A fiança é contrato acessório, no qual o fiador pode invocar benefício de ordem (art. 827 CC), salvo renúncia expressa.',
    ['Classifique ambas como garantias pessoais (fidejussórias).', 'Lembre: Aval = título de crédito (sem benefício de ordem); Fiança = contrato (com benefício de ordem em regra).'],
    ['Correto: distingue perfeitamente aval (cambial) e fiança (contratual).', 'Fiança exige forma escrita (art. 819 CC) e é contratual, não cambial.', 'Garantia sobre imóvel é hipoteca ou alienação fiduciária.', 'Justamente na fiança existe em regra o benefício de ordem, salvo renúncia.', 'Garantia sobre bens móveis/metais é penhor (garantia real).'],
    { type: 'EXATO', text: 'Garantias Pessoais: AVAL (título de crédito, sem benefício de ordem) vs FIANÇA (contrato, tem benefício de ordem salvo renúncia).', flow: ['Aval = Título', 'Fiança = Contrato', 'Ambas são garantias pessoais'], why: 'Diferenciação clássica da Cesgranrio em garantias bancárias.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-015', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Uma pessoa física procura o banco buscando um título de renda fixa com isenção de Imposto de Renda sobre os rendimentos e lastreado em operações de financiamento do setor agropecuário. Qual produto atende exatamente a esse perfil?',
    [
      'Letra de Crédito do Agronegócio (LCA).',
      'Certificado de Depósito Bancário (CDB).',
      'Recibo de Depósito Bancário (RDB).',
      'Debênture comum não incentivada.',
      'Fundo de Renda Fixa Referenciado DI.'
    ],
    0,
    'A Letra de Crédito do Agronegócio (LCA) é título emitido por instituições financeiras com lastro em direitos creditórios do agronegócio, contando com isenção de Imposto de Renda para pessoa física e proteção do FGC.',
    ['Associe isenção de IR para PF + lastro no agronegócio.', 'LCI = Imobiliário; LCA = Agronegócio.'],
    ['Correto: LCA possui lastro no agronegócio e isenção de IR para pessoa física.', 'CDB é tributado pela tabela regressiva de IR.', 'RDB também sofre tributação normal de IR.', 'Debêntures comuns têm tributação normal de IR e não têm FGC.', 'Fundos DI sofrem come-cotas e IR regressivo.'],
    { type: 'EXATO', text: 'LCI (Imobiliário) e LCA (Agronegócio) = Isentas de IR para PF + cobertura do FGC.', flow: ['Lastro agro', 'Isenta de IR (PF)', 'LCA'], why: 'Produto muito presente no portfólio de BNB, BB e Caixa.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-016', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'easy',
    'Qual modalidade de cartão bancário debita imediatamente o valor da compra na conta corrente do cliente no momento da transação, sem financiar o saldo para vencimento futuro em fatura?',
    [
      'Cartão de débito.',
      'Cartão de crédito rotativo.',
      'Cartão consignado parcelado.',
      'Letra financeira subordinada.',
      'Cheque especial pós-fixado.'
    ],
    0,
    'O cartão de débito funciona como meio de pagamento à vista vinculado diretamente ao saldo disponível em conta corrente (ou conta de pagamento), realizando o débito imediato sem concessão de crédito.',
    ['Identifique pagamento à vista com débito imediato em conta.', 'Confirme Cartão de Débito.'],
    ['Correto: cartão de débito liquida diretamente no saldo disponível em conta.', 'Cartão de crédito gera fatura com vencimento futuro e possibilidade de rotativo.', 'Cartão consignado é modalidade de crédito com desconto em folha.', 'Letra financeira é título de captação bancária de longo prazo.', 'Cheque especial é limite de crédito pré-aprovado na conta corrente.'],
    { type: 'EXATO', text: 'Débito = sai na hora do saldo em conta. Crédito = fatura futura (limite de crédito).', flow: ['Transação à vista', 'Saldo em conta', 'Cartão de débito'], why: 'Conceito básico de produtos e meios de pagamento.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-017', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Na modalidade de empréstimo conhecida como Crédito Consignado em folha de pagamento, as taxas de juros costumam ser significativamente menores do que no crédito pessoal comum porque:',
    [
      'As parcelas são descontadas diretamente do salário ou benefício previdenciário do tomador antes do recebimento, reduzindo drasticamente o risco de inadimplência.',
      'O Banco Central proíbe a cobrança de qualquer juro ou IOF em operações consignadas.',
      'O empréstimo consignado é garantido por hipoteca de imóvel residencial do empregador.',
      'As parcelas só são pagas após a aposentadoria integral do trabalhador.',
      'O banco não precisa consultar margem consignável nem capacidade de pagamento.'
    ],
    0,
    'No crédito consignado, a prestação é retida diretamente na folha de pagamento (servidores, celetistas conveniados ou aposentados/pensionistas do INSS) até o limite da margem consignável legal. Essa redução expressiva do risco de crédito permite taxas de juros bem mais baixas.',
    ['Relacione menor risco de inadimplência a menor taxa de juros (spread bancário).', 'Identifique o desconto direto em folha/benefício dentro da margem consignável.'],
    ['Correto: o desconto direto em folha reduz o risco de crédito e barateia a taxa.', 'Há incidência normal de juros pactuados e IOF (respeitados tetos quando aplicáveis).', 'Não há hipoteca do empregador.', 'As parcelas são mensais e imediatas na folha.', 'A verificação da margem consignável é obrigatória.'],
    { type: 'EXATO', text: 'Consignado = desconto direto em folha -> menor risco -> juros menores.', flow: ['Desconto em folha', 'Risco reduzido', 'Menor taxa de juros'], why: 'Relação risco x retorno/spread é base em produtos de crédito.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-018', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'hard',
    'Sobre a diferença entre Fundo de Investimento Aberto e Fundo de Investimento Fechado no mercado financeiro brasileiro, assinale a alternativa CORRETA:',
    [
      'No fundo aberto, os cotistas podem solicitar resgate de suas cotas a qualquer momento conforme o regulamento; no fundo fechado, as cotas só são resgatadas ao término do prazo de duração, sendo negociadas no mercado secundário antes disso.',
      'O fundo fechado é garantido pelo FGC até R$ 250 mil, enquanto o fundo aberto não tem CNPJ.',
      'No fundo aberto é proibida a entrada de novos cotistas após a primeira semana de funcionamento.',
      'Fundos fechados não precisam de administrador nem de custodiante registrados na CVM.',
      'Cotas de fundos abertos podem ser negociadas livremente em bolsa entre terceiros como ações.'
    ],
    0,
    'Em fundos abertos, admite-se ingresso de novos recursos e resgate de cotas pelos investidores conforme liquidez do regulamento. Em fundos fechados (como muitos FIIs), o patrimônio é fechado após a captação, não havendo resgate antecipado: quem quiser sair antes vende suas cotas a outro investidor no mercado secundário (bolsa/balcão).',
    ['Diferencie entrada/saída no fundo: Aberto = resgata no fundo; Fechado = vende no mercado secundário.', 'Confirme que nenhum fundo tem FGC.'],
    ['Correto: define perfeitamente a liquidez e o resgate em fundos abertos e fechados.', 'Nenhum fundo de investimento tem cobertura do FGC e todos possuem CNPJ.', 'Fundos abertos justamente permitem novas aplicações continuamente.', 'Todo fundo regulado exige administrador e custodiante habilitados na CVM.', 'Cotas de fundos abertos não são negociadas entre terceiros em bolsa; são resgatadas junto ao fundo.'],
    { type: 'EXATO', text: 'Fundo Aberto = aplica e resgata direto no fundo. Fundo Fechado = só resgata no fim (ou vende cota na bolsa).', flow: ['Aberto -> resgate direto', 'Fechado -> mercado secundário', 'Regulação CVM'], why: 'Diferenciação frequente em questões da Cesgranrio sobre fundos.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-019', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'easy',
    'Na prevenção à lavagem de dinheiro (Lei nº 9.613/1998), o processo criminoso divide-se classicamente em três etapas independentes ou simultâneas. A fase em que o criminoso realiza múltiplas transferências, compras de ativos e empresas de fachada para dificultar o rastreamento da origem ilícita chama-se:',
    [
      'Ocultação (ou estratificação / layering).',
      'Colocação (ou placement).',
      'Integração (ou integration).',
      'Compensação interbancária.',
      'Securitização de recebíveis.'
    ],
    0,
    'As três fases da lavagem de dinheiro são: 1) Colocação (inserir o dinheiro ilícito no sistema financeiro/econômico); 2) Ocultação/Estratificação (multiplicar camadas e transações para quebrar a trilha contábil e esconder a origem); 3) Integração (reintroduzir o capital com aparência formal lícita na economia).',
    ['Ordene as 3 etapas: Colocação -> Ocultação -> Integração.', 'Associe quebra de rastro/camadas complexas à Ocultação (Estratificação).'],
    ['Correto: ocultação/estratificação visa distanciar o recurso da fonte ilícita por meio de camadas.', 'Colocação é a entrada inicial do dinheiro sujo no sistema.', 'Integração é a etapa final em que o dinheiro volta aparentemente lícito.', 'Compensação interbancária é liquidação regular entre bancos.', 'Securitização é operação financeira lícita de transformação de créditos em títulos.'],
    { type: 'MÉTODO RÁPIDO', text: 'COI: Colocação (entra) -> Ocultação (disfarça o rastro) -> Integração (volta limpo).', flow: ['Múltiplas camadas', 'Quebra do rastro', 'Ocultação'], why: 'Mnemônico COI resolve qualquer questão sobre as 3 fases.' },
    SRC_9613
  ),
  makeQ(
    'bank-cb-020', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'medium',
    'Conforme a Lei nº 9.613/1998, ao identificar uma operação suspeita de lavagem de dinheiro realizada por cliente na agência, qual deve ser a conduta legal do banco e de seus empregados quanto à comunicação ao COAF?',
    [
      'Comunicar ao COAF no prazo legal, mantendo sigilo absoluto perante o cliente e sem dar-lhe ciência de tal comunicação.',
      'Chamar o cliente à gerência para avisá-lo formalmente de que seu nome foi reportado ao COAF.',
      'Aguardar condenação penal transitada em julgado antes de registrar qualquer aviso ao COAF.',
      'Publicar a operação suspeita no mural da agência e em diário oficial local.',
      'Devolver o dinheiro em espécie ao cliente sem manter registro cadastral.'
    ],
    0,
    'O art. 11, inciso II, da Lei nº 9.613/1998 determina que a comunicação de operação suspeita ao COAF deve ser feita abstendo-se a instituição de dar ciência de tal ato a qualquer pessoa, inclusive àquela à qual se refira a informação (sigilo absoluto), ficando o comunicante de boa-fé isento de responsabilidade civil ou administrativa.',
    ['Verifique o dever de comunicação ao COAF (art. 11 da Lei 9.613/98).', 'Lembre a regra de ouro: NUNCA avisar o cliente (vedação de tipping-off).'],
    ['Correto: comunica ao COAF sob sigilo absoluto, sem cientificar o cliente.', 'Dar ciência ao cliente viola expressamente a Lei nº 9.613/1998.', 'A comunicação é preventiva diante de indícios, não espera sentença penal.', 'Exposição pública violaria o sigilo legal.', 'Devolver sem registro contraria o dever de manutenção de cadastros e registros (art. 10).'],
    { type: 'ATENÇÃO', text: 'Comunicação ao COAF = SEM avisar o cliente + isenção de responsabilidade civil/adm de boa-fé.', flow: ['Operação suspeita', 'Comunica ao COAF', 'Sigilo total ao cliente'], why: 'Questão recorrente sobre conduta do bancário na agência.' },
    SRC_9613
  ),
  makeQ(
    'bank-cb-021', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'medium',
    'Pelas normas do Banco Central e da Lei nº 9.613/1998, por qual prazo mínimo as instituições financeiras devem conservar o cadastro dos clientes e os registros de todas as transações realizadas, contados do encerramento da conta ou da conclusão da operação?',
    [
      '5 (cinco) anos, no mínimo (podendo ser ampliado em normas específicas para até 10 anos em certos controles regulatórios).',
      '6 (seis) meses apenas.',
      '1 (um) ano contado da abertura da conta.',
      '30 (trinta) dias após a compensação do cheque.',
      'Não há obrigação legal de guardar registros após o saque.'
    ],
    0,
    'O art. 10, § 2º, da Lei nº 9.613/1998 exige que os cadastros e registros de transações sejam conservados durante o período mínimo de 5 (cinco) anos a partir do encerramento da conta ou da conclusão da transação (podendo a autoridade competente ampliar esse prazo — e a Circular BACEN nº 3.978/2020 prevê guarda por 10 anos para registros/análises PLD/FT).',
    ['Identifique o prazo mínimo expresso na Lei nº 9.613/1998 (art. 10, § 2º).', 'Confirme: mínimo de 5 anos após encerramento/conclusão.'],
    ['Correto: prazo mínimo legal de 5 anos previsto no art. 10, § 2º, da Lei 9.613/1998.', '6 meses é muito inferior ao prazo legal.', '1 ano não atende à lei.', '30 dias não atende à lei.', 'A guarda documental é obrigação legal essencial da PLD.'],
    { type: 'EXATO', text: 'Lei 9.613/98 Art. 10, § 2º: guarda mínima de 5 anos (e Circular BC 3.978 prevê 10 anos nos dossiês PLD).', flow: ['Cadastro e registros', 'Art. 10, § 2º', 'Mínimo 5 anos'], why: 'Prazos de guarda documental caem muito em Compliance.' },
    SRC_9613
  ),
  makeQ(
    'bank-cb-022', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'medium',
    'No contexto da prevenção à lavagem de dinheiro (PLD/FT), a sigla PEP designa Pessoa Exposta Politicamente. Quando uma PEP solicita abertura de conta ou movimentação vultosa, o banco deve:',
    [
      'Adotar procedimentos reforçados de diligência, conhecer a origem do patrimônio/recursos e obter autorização de instância superior (alta administração) conforme a política interna.',
      'Recusar automaticamente a abertura de conta a qualquer cidadão com cargo público.',
      'Dispensar identificação de CPF e comprovante de endereço por cortesia institucional.',
      'Deixar de monitorar as movimentações durante todo o mandato eletivo.',
      'Transferir a responsabilidade cadastral integralmente ao cliente.'
    ],
    0,
    'Ser PEP não impede a pessoa de ter conta bancária, mas exige abordagem baseada em risco (ABR) com diligência reforçada: identificar a origem dos recursos/patrimônio, monitorar de forma mais rigorosa e obter aprovação gerencial/superior prevista na Circular BACEN nº 3.978/2020.',
    ['Entenda que PEP não é proibida de abrir conta.', 'Aplique o critério de risco: diligência reforçada + origem dos recursos + aprovação superior.'],
    ['Correto: resume o tratamento regulatório de PEP na abordagem baseada em risco.', 'Não há proibição automática de relacionamento bancário para PEPs.', 'A identificação cadastral (KYC) é justamente reforçada, nunca dispensada.', 'O monitoramento de PEP é intensificado, não suspenso.', 'O dever de diligência é da instituição financeira.'],
    { type: 'EXATO', text: 'PEP = pode ter conta, mas exige diligência reforçada (origem dos recursos + alçada superior).', flow: ['Pessoa Exposta Politicamente', 'Abordagem Baseada em Risco', 'Diligência reforçada'], why: 'Tema recorrente sobre KYC (Conheça seu Cliente).' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-023', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'easy',
    'Na governança corporativa e gestão de riscos bancários, qual é o significado prático do princípio "KYC" (Know Your Customer / Conheça seu Cliente)?',
    [
      'Conjunto de procedimentos para identificar, verificar a identidade, compreender o perfil econômico-financeiro e monitorar a compatibilidade das operações do cliente.',
      'Programa promocional para sortear brindes sem exigir documentos na abertura de conta.',
      'Autorização para compartilhar senhas bancárias do cliente com correspondentes não autorizados.',
      'Política que proíbe a exigência de comprovante de renda em financiamentos.',
      'Sistema de desconto automático em folha sem consentimento do servidor.'
    ],
    0,
    'O KYC (Conheça seu Cliente) é pilar básico de prevenção à lavagem de dinheiro e fraudes: consiste em coletar, validar e atualizar dados cadastrais, identificar o beneficiário final, avaliar a capacidade financeira e detectar movimentações incompatíveis com o perfil declarado.',
    ['Traduza KYC: Conheça seu Cliente.', 'Relacione à verificação de identidade + compatibilidade renda/movimentação.'],
    ['Correto: descreve exatamente os objetivos do KYC bancário.', 'KYC exige documentação confiável, nunca dispensa.', 'Senhas são sigilosas e intransferíveis.', 'Comprovação de renda/capacidade financeira integra a análise de perfil.', 'Não tem relação com desconto sem consentimento.'],
    { type: 'EXATO', text: 'KYC = Conheça seu Cliente (identificar + validar + comparar perfil x movimentação).', flow: ['Cadastro válido', 'Capacidade financeira', 'Monitoramento contínuo'], why: 'Base do Compliance bancário.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-024', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'medium',
    'O sigilo das operações ativas e passivas e dos serviços prestados pelas instituições financeiras é regulado pela Lei Complementar nº 105/2001. Segundo essa lei, a quebra do sigilo bancário pode ocorrer sem autorização judicial específica quando:',
    [
      'Houver comunicação de operações suspeitas aos órgãos competentes na forma prevista para prevenção à lavagem de dinheiro (COAF) ou troca de informações cadastrais/fiscais nos estritos termos legais.',
      'Qualquer vizinho ou jornalista solicitar o extrato bancário na gerência.',
      'Um gerente decidir publicar saldos de clientes inadimplentes em rede social.',
      'Um concorrente comercial pedir os dados da conta para pesquisa de mercado.',
      'Qualquer funcionário do banco desejar consultar a conta de celebridades por curiosidade.'
    ],
    0,
    'A LC nº 105/2001 protege o sigilo bancário, prevendo que não constitui violação a troca de informações entre instituições para fins cadastrais, o fornecimento ao BACEN/CVM em fiscalização, a comunicação ao COAF (Lei nº 9.613/98) e o acesso pelo Fisco nos termos do art. 6º (validado pelo STF na ADI 2390).',
    ['Verifique as hipóteses legais que não violam o sigilo na LC 105/2001.', 'Descarte acesso por curiosidade, vizinhos, imprensa ou exposição de inadimplentes.'],
    ['Correto: comunicações legais ao COAF e hipóteses estritas da LC 105/2001 são lícitas.', 'Imprensa ou terceiros particulares não têm acesso ao sigilo bancário.', 'Expor cliente inadimplente viola o sigilo bancário e o CDC.', 'Concorrentes não têm direito a dados sigilosos.', 'Consulta interna imotivada sem necessidade funcional configura violação de sigilo e falta grave.'],
    { type: 'EXATO', text: 'LC 105/2001: sigilo bancário NÃO impede comunicação legal ao COAF, BACEN/CVM e Fisco na forma da lei.', flow: ['LC 105/2001', 'Exceções legais', 'COAF / Supervisores / Fisco'], why: 'Conecta ética bancária, compliance e sigilo.' },
    SRC_9613
  ),
  makeQ(
    'bank-cb-025', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'easy',
    'Quando o Comitê de Política Monetária (Copom) do Banco Central decide ELEVAR a taxa básica de juros (Selic Meta) em cenário de pressão inflacionária, trata-se de uma política monetária:',
    [
      'Contracionista (restritiva), que encarece o crédito e desestimula o consumo agregado para conter a inflação.',
      'Expansionista, visando injetar mais moeda em circulação e acelerar o consumo imediato.',
      'Fiscal tributária, pois altera diretamente as alíquotas do Imposto de Renda.',
      'Cambial de câmbio fixo absoluto decretada pelo Congresso.',
      'Neutra, sem qualquer impacto sobre o custo do dinheiro na economia.'
    ],
    0,
    'Elevar a taxa Selic encarece empréstimos e torna mais atrativa a renda fixa, reduzindo consumo e investimento no curto prazo para ancorar expectativas e conter a inflação — característica clássica da política monetária contracionista (restritiva).',
    ['Identifique a ação do Copom: SUBIR Selic.', 'Mais juros = menos crédito/consumo = Política Contracionista.'],
    ['Correto: subida da Selic configura política monetária contracionista.', 'Política expansionista ocorre quando o Copom REDUZ a taxa Selic.', 'Política fiscal trata de tributos e gastos públicos (não é função do Copom).', 'O Brasil adota regime de câmbio flutuante, não câmbio fixo.', 'A Selic influencia toda a curva de juros da economia.'],
    { type: 'MÉTODO RÁPIDO', text: 'Sobe Selic / Sobe compulsório / Vende títulos = CONTRACIONISTA (freia inflação).', flow: ['Copom sobe Selic', 'Crédito fica caro', 'Política Contracionista'], why: 'Questão clássica do módulo de política monetária.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-026', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'medium',
    'Para enxugar rapidamente o excesso de liquidez (moeda em circulação) na economia por meio das operações de mercado aberto (Open Market), qual operação o Banco Central realiza?',
    [
      'Vende títulos públicos federais aos bancos/mercado, retirando reais de circulação.',
      'Compra títulos públicos federais em grande volume, injetando reais nos bancos.',
      'Reduz a alíquota do depósito compulsório para zero por cento.',
      'Diminui a taxa de redesconto de liquidez abaixo da inflação.',
      'Imprime cédulas novas e distribui gratuitamente aos bancos comerciais.'
    ],
    0,
    'No Open Market (operações de mercado aberto), quando o Banco Central VENDE títulos públicos, ele entrega o papel e recolhe dinheiro (reais) da economia — enxugando a liquidez (política contracionista). Quando COMPRA títulos, ele injeta reais no sistema (política expansionista).',
    ['Pense no fluxo do dinheiro: o BC quer TIRAR dinheiro da economia.', 'Para tirar dinheiro, o BC entrega títulos e recebe dinheiro = VENDE títulos.'],
    ['Correto: vender títulos retira moeda de circulação (enxuga liquidez).', 'Comprar títulos injeta dinheiro na economia (expansionista).', 'Reduzir compulsório libera mais dinheiro para empréstimos (expansionista).', 'Baratear redesconto estimula liquidez (expansionista).', 'Injetar cédulas amplia a base monetária.'],
    { type: 'MÉTODO RÁPIDO', text: 'Open Market: BC VENDE título -> ENTRA dinheiro no BC (tira da economia). BC COMPRA título -> SAI dinheiro do BC (injeta).', flow: ['Enxugar liquidez', 'BC entrega papel, pega R$', 'VENDE títulos'], why: 'Pensar em "para onde vai o dinheiro" impede errar compra vs venda no Open Market.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-027', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'easy',
    'Sobre o PIX, arranjo de pagamentos instantâneos instituído pelo Banco Central do Brasil, assinale a alternativa CORRETA:',
    [
      'Permite transferências e pagamentos instantâneos em poucos segundos, 24 horas por dia e 7 dias por semana, inclusive finais de semana e feriados.',
      'Funciona apenas em dias úteis bancários entre 06h30 e 17h00, como a TED tradicional.',
      'Exige obrigatoriamente que remetente e destinatário tenham conta no mesmo banco.',
      'Demora até dois dias úteis para compensação financeira do saldo na conta do recebedor.',
      'Só pode ser utilizado com cartão de crédito internacional habilitado.'
    ],
    0,
    'O PIX opera de forma ininterrupta (24/7/365) com liquidação instantânea em segundos entre contas de diferentes instituições financeiras e de pagamento via Sistema de Pagamentos Instantâneos (SPI) do BACEN.',
    ['Lembre as características centrais do PIX: 24/7, instantâneo, gratuito para PF em regra, multinstituições.', 'Descarte limitações antigas de TED/DOC/boleto.'],
    ['Correto: disponibilidade contínua 24/7 e liquidação em segundos.', 'Limitação a horário útil era característica de TED e DOC.', 'O PIX interopera entre qualquer instituição participante do SPI.', 'Liquidação instantânea ocorre em segundos, não em dias úteis.', 'O PIX utiliza saldo em conta, não exigindo cartão de crédito internacional.'],
    { type: 'EXATO', text: 'PIX (BACEN): 24h/7d, liquidação em segundos via SPI, entre diferentes bancos/fintechs.', flow: ['Pagamentos instantâneos', 'SPI / BACEN', '24/7 em segundos'], why: 'Tema essencial sobre meios de pagamento no Brasil.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-028', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'medium',
    'No ecossistema do Open Finance regulado pelo Banco Central do Brasil, qual é a condição jurídica indispensável para que uma instituição participante acesse os dados cadastrais ou transacionais de um cliente mantidos em outro banco?',
    [
      'Consentimento prévio, expresso e específico do próprio cliente titular dos dados, por prazo determinado e revogável a qualquer momento.',
      'Solicitação unilateral do gerente do novo banco sem avisar o consumidor.',
      'Envio automático obrigatório de todas as contas do país sem autorização.',
      'Decisão judicial prévia em processo cível para cada consulta de saldo.',
      'Pagamento de taxa fixa anual ao FGC pelo compartilhamento.'
    ],
    0,
    'O Open Finance (Sistema Financeiro Aberto) baseia-se no princípio de que os dados pertencem ao cliente: qualquer compartilhamento entre instituições autorizadas depende de consentimento prévio, livre, informado e específico do cliente, com finalidade e prazo definidos e possibilidade de revogação a qualquer tempo.',
    ['Lembre o princípio central do Open Finance: o dono do dado é o cliente.', 'Exige consentimento prévio, específico e revogável.'],
    ['Correto: o consentimento do titular é obrigatório, delimitado e revogável.', 'Sem autorização do cliente, há violação de sigilo bancário e LGPD.', 'Não há compartilhamento automático sem consentimento.', 'Não exige ordem judicial quando há consentimento válido do cliente.', 'Não existe taxa paga ao FGC para Open Finance.'],
    { type: 'EXATO', text: 'Open Finance = dados são do cliente -> exige consentimento prévio, específico e revogável.', flow: ['Open Finance', 'Titular dos dados', 'Consentimento prévio'], why: 'Ponto mais cobrado sobre Open Finance e LGPD bancária.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-029', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'medium',
    'Em um cenário de forte valorização do Real frente ao Dólar norte-americano (queda da taxa de câmbio R$/US$, por exemplo de R$ 5,80 para R$ 4,90), qual efeito econômico direto tende a ocorrer no comércio exterior brasileiro?',
    [
      'As importações de bens estrangeiros ficam mais baratas em reais, enquanto o exportador brasileiro recebe menos reais por cada dólar exportado.',
      'As exportações brasileiras ficam automaticamente mais caras lá fora em reais e os produtos importados dobram de preço.',
      'O Banco Central passa a proibir toda remessa internacional de moeda.',
      'Os títulos do Tesouro Selic deixam de pagar juros aos investidores.',
      'O real perde poder de compra imediato para compras em dólar.'
    ],
    0,
    'Quando o dólar cai frente ao real (apreciação do Real), comprar produtos ou viajar ao exterior fica mais barato em reais (estimulando importações e ajudando a conter inflação de tradables). Por outro lado, o exportador que fatura em dólar converte suas receitas por menos reais.',
    ['Teste com um exemplo numérico: produto de US$ 100 cai de R$ 580 para R$ 490.', 'Importar fica mais barato; exportar rende menos reais por dólar.'],
    ['Correto: apreciação do real barateia importações e reduz receita em reais por dólar exportado.', 'Inverteu o efeito sobre importações.', 'Não gera proibição de remessas.', 'Câmbio flutuante não cancela remuneração do Tesouro Selic.', 'O poder de compra do real em dólar justamente aumenta.'],
    { type: 'MÉTODO RÁPIDO', text: 'Dólar CAI (Real forte) = Bom para IMPORTAR / viajar; Exportador ganha menos R$ por dólar.', flow: ['Dólar cai', 'Importação mais barata', 'Exportador recebe menos R$'], why: 'Fazer conta mental com US$ 100 elimina qualquer confusão.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-030', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'medium',
    'Qual é a definição correta de Depósito Compulsório (recolhimento compulsório) como instrumento clássico de política monetária do Banco Central?',
    [
      'Parcela dos depósitos captados pelos bancos comerciais que deve ser obrigatoriamente mantida retida junto ao Banco Central, limitando a criação de moeda escritural via empréstimos.',
      'Imposto municipal cobrado sobre saques em caixas eletrônicos 24 horas.',
      'Taxa opcional paga por clientes que aplicam em ações na bolsa de valores.',
      'Reserva de lucro distribuída livremente como dividendo aos acionistas.',
      'Seguro obrigatório contra roubo de agências bancárias.'
    ],
    0,
    'O depósito compulsório obriga os bancos a reter parte de seus depósitos à vista, a prazo e de poupança no Banco Central. Ao elevar a alíquota do compulsório, o BACEN reduz o multiplicador bancário e a capacidade dos bancos de emprestar (política contracionista).',
    ['Associe compulsório à reserva obrigatória dos bancos no BACEN.', 'Mais compulsório = menos dinheiro emprestado = menos moeda escritural.'],
    ['Correto: reserva obrigatória dos bancos junto ao BACEN que controla o multiplicador monetário.', 'Não é imposto municipal.', 'Não é taxa opcional de bolsa.', 'Não é dividendo distribuível.', 'Não é seguro patrimonial de agência.'],
    { type: 'EXATO', text: 'Compulsório = % dos depósitos retido no BACEN. Sobe compulsório -> menos crédito (contracionista).', flow: ['Instrumento do BC', 'Retém parte dos depósitos', 'Controla multiplicador bancário'], why: 'Um dos três instrumentos clássicos junto com Open Market e Redesconto.' },
    SRC_4595
  ),
  makeQ(
    'bank-cb-031', 'bank-sfn-estrutura', 'bank-sfn', C3, 'common', 'medium',
    'Qual instituição financeira pública federal funciona como principal banco de fomento de longo prazo no Brasil para grandes projetos de infraestrutura, indústria, inovação e transição energética?',
    [
      'Banco Nacional de Desenvolvimento Econômico e Social (BNDES).',
      'Comissão de Valores Mobiliários (CVM).',
      'Fundo Garantidor de Créditos (FGC).',
      'Conselho Nacional de Seguros Privados (CNSP).',
      'Superintendência de Seguros Privados (SUSEP).'
    ],
    0,
    'O BNDES é empresa pública federal que atua como principal instrumento de financiamento de longo prazo e fomento ao desenvolvimento econômico, industrial, de infraestrutura e social no país, integrando o subsistema operador do SFN.',
    ['Identifique o banco público federal de fomento de longo prazo.', 'Confirme o BNDES.'],
    ['Correto: o BNDES financia investimentos de longo prazo em infraestrutura e indústria.', 'CVM é autarquia reguladora/supervisora do mercado de capitais.', 'FGC é entidade privada sem fins lucrativos garantidora de créditos.', 'CNSP é órgão normativo de seguros.', 'SUSEP é autarquia supervisora de seguros.'],
    { type: 'EXATO', text: 'Banco de Desenvolvimento federal de longo prazo = BNDES.', flow: ['Longo prazo / Infraestrutura', 'Banco de Desenvolvimento', 'BNDES'], why: 'Presença frequente nos editais de SFN.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-032', 'bank-produtos-garantias', 'bank-produtos', C3, 'common', 'medium',
    'Em mercados de renda variável e derivativos negociados em bolsa (B3), o que caracteriza uma operação de HEDGE?',
    [
      'Estratégia de proteção financeira contra oscilações adversas de preços, juros ou câmbio (ex.: exportador que trava o dólar futuro para eliminar risco cambial).',
      'Aposta puramente especulativa sem qualquer ativo ou risco real subjacente.',
      'Fraude contábil para esconder prejuízos no balanço trimestral.',
      'Transferência ilegal de divisas para paraísos fiscais sem registro.',
      'Empréstimo compulsório cobrado sobre poupança acima de R$ 50 mil.'
    ],
    0,
    'No mercado financeiro, Hedge significa proteção/cobertura de risco: empresas exportadoras, importadoras ou produtores rurais utilizam contratos futuros, opções ou swaps para fixar preços ou taxas de câmbio e proteger suas margens contra volatilidade futura.',
    ['Associe Hedge a "cerca / proteção" contra risco de preço ou câmbio.', 'Diferencie de especulação (assume risco buscando lucro) e arbitragem (lucra com distorção de preços sem risco).'],
    ['Correto: hedge é proteção contra oscilações adversas de mercado.', 'Assumir risco buscando apenas ganho na oscilação é especulação, não hedge.', 'Hedge é operação financeira legítima e regulada.', 'Não tem relação com evasão de divisas.', 'Não é empréstimo compulsório.'],
    { type: 'EXATO', text: '3 perfis em derivativos: Hedger (proteção) | Especulador (assume risco) | Arbitrador (diferença de preços).', flow: ['Proteção de risco', 'Trava câmbio/preço', 'Hedge'], why: 'Tríade clássica de mercado de capitais e câmbio.' },
    SRC_BCB
  ),
  makeQ(
    'bank-cb-033', 'bank-lavagem-compliance', 'bank-lavagem', C3, 'common', 'hard',
    'Sobre a responsabilidade administrativa e a governança do COAF (Conselho de Controle de Atividades Financeiras), previsto na Lei nº 9.613/1998, é correto afirmar que o COAF tem por finalidade:',
    [
      'Receber, examinar e identificar ocorrências suspeitas de atividades ilícitas previstas na Lei de Lavagem de Dinheiro, disciplinando e aplicando penas administrativas aos setores sem órgão regulador próprio e comunicando às autoridades competentes.',
      'Julgar criminalmente os réus acusados de lavagem de dinheiro aplicando pena de reclusão.',
      'Substituir o Banco Central na emissão de notas de real e fixação da taxa Selic.',
      'Autorizar a abertura de agências bancárias comerciais em todo o país.',
      'Garantir depósitos à vista em falências bancárias até R$ 250 mil.'
    ],
    0,
    'O COAF atua como Unidade de Inteligência Financeira (UIF) do Brasil: recebe comunicações de operações suspeitas, produz relatórios de inteligência financeira (RIFs) encaminhados ao MP/Polícia quando há indícios fundados, e regula/pune administrativamente setores obrigados que não possuam órgão fiscalizador próprio.',
    ['Defina o papel institucional do COAF como Unidade de Inteligência Financeira.', 'Lembre que ele não julga crimes nem aplica pena de prisão (isso cabe ao Poder Judiciário).'],
    ['Correto: descreve com precisão as atribuições do COAF na Lei nº 9.613/1998.', 'Condenação criminal e pena de reclusão competem exclusivamente ao Poder Judiciário.', 'Emissão de moeda e Selic são funções do BACEN/Copom.', 'Autorização de agências bancárias compete ao BACEN.', 'Garantia de depósitos até R$ 250 mil é função do FGC.'],
    { type: 'EXATO', text: 'COAF = Unidade de Inteligência Financeira (recebe alertas, produz RIF e aplica sanção administrativa subsidiária).', flow: ['Lei 9.613/98', 'Inteligência Financeira', 'COAF'], why: 'Questão clássica sobre os limites de atuação do COAF.' },
    SRC_9613
  ),
  makeQ(
    'bank-cb-034', 'bank-pix-open-cambio', 'bank-politica-monetaria', C3, 'common', 'medium',
    'Na economia brasileira, o regime cambial vigente desde 1999 é o de câmbio flutuante (com eventuais intervenções pontuais do Banco Central via leilões/swaps para conter volatilidade excessiva, chamado de "flutuação suja"). Nesse regime, a taxa de câmbio é determinada principalmente:',
    [
      'Pela oferta e demanda de divisas estrangeiras no mercado de câmbio.',
      'Por tabela fixa decretada anualmente pela Câmara dos Deputados.',
      'Pelo valor fixo do salário mínimo nacional.',
      'Exclusivamente pela cotação do ouro em reservas municipais.',
      'Por sorteio mensal realizado pelo Conselho Monetário Nacional.'
    ],
    0,
    'No regime de câmbio flutuante, o preço da moeda estrangeira (como o dólar frente ao real) varia livremente conforme o equilíbrio entre oferta e demanda de divisas (exportações, importações, investimentos estrangeiros, remessas), podendo o BACEN atuar pontualmente para prover liquidez ou suavizar choques.',
    ['Identifique o regime cambial brasileiro atual: câmbio flutuante.', 'Associe a formação de preço à lei da oferta e da demanda de divisas.'],
    ['Correto: oferta e demanda de moeda estrangeira formam a taxa no câmbio flutuante.', 'Não há taxa fixa decretada pelo Legislativo.', 'O salário mínimo não fixa a taxa de câmbio.', 'Não há padrão-ouro municipal.', 'Taxa de câmbio resulta de mercado, não de sorteio.'],
    { type: 'EXATO', text: 'Tripé macroeconômico (desde 1999): Câmbio Flutuante + Metas de Inflação + Responsabilidade Fiscal.', flow: ['Câmbio flutuante', 'Oferta x Demanda', 'Intervenção pontual do BC'], why: 'Conceito estrutural de economia monetária e cambial.' },
    SRC_BCB
  ),
  // --- 6 QUESTÕES EXCLUSIVAS BNB (bank-cb-035 .. bank-cb-040) ---
  makeQ(
    'bank-cb-035', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'easy',
    'Nos termos da Lei nº 7.827/1989, o Fundo Constitucional de Financiamento do Nordeste (FNE), administrado pelo Banco do Nordeste do Brasil (BNB), tem como objetivo central:',
    [
      'Contribuir para o desenvolvimento econômico e social da Região Nordeste por meio da execução de programas de financiamento aos setores produtivos, em consonância com o plano regional de desenvolvimento.',
      'Financiar exclusivamente campanhas publicitárias de grandes bancos privados do Sudeste.',
      'Cobrir déficits de previdência complementar fechada de servidores federais em Brasília.',
      'Substituir o FGC na cobertura de contas correntes em todo o território nacional.',
      'Aplicar recursos unicamente em títulos públicos estrangeiros na Europa.'
    ],
    0,
    'A Lei nº 7.827/1989 (art. 2º) instituiu o FNE com a finalidade de contribuir para o desenvolvimento econômico e social do Nordeste, mediante execução de programas de financiamento aos setores produtivos (agropecuário, industrial, agroindustrial, comercial, serviços e infraestrutura regional) operados pelo BNB.',
    ['Consulte o art. 2º da Lei nº 7.827/1989.', 'Associe o FNE ao fomento produtivo regional operado pelo Banco do Nordeste.'],
    ['Correto: reproduz a finalidade legal do FNE prevista no art. 2º da Lei nº 7.827/1989.', 'Não financia bancos privados do Sudeste.', 'Não tem relação com previdência de servidores em Brasília.', 'Não tem função de fundo garantidor de depósitos.', 'Recursos do FNE destinam-se ao setor produtivo regional.'],
    { type: 'EXATO', text: 'FNE (Lei 7.827/89) -> Operado pelo BNB -> Fomento aos setores produtivos da região.', flow: ['Art. 2º Lei 7.827/89', 'Operador: BNB', 'Desenvolvimento regional'], why: 'Questão obrigatória em toda prova do Banco do Nordeste.' },
    SRC_7827
  ),
  makeQ(
    'bank-cb-036', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'medium',
    'Sobre a área de abrangência legal de atuação do Banco do Nordeste do Brasil (BNB) e de aplicação dos recursos do FNE, é CORRETO afirmar que ela compreende:',
    [
      'Os nove estados da Região Nordeste e ainda os municípios do norte de Minas Gerais e do norte do Espírito Santo inseridos na área de atuação da SUDENE.',
      'Apenas os estados costeiros do Nordeste (Ceará, Pernambuco e Bahia), excluindo o Piauí e o Maranhão.',
      'Exclusivamente o estado do Ceará, onde fica a sede administrativa do banco.',
      'Todo o território da Região Norte amazônica, em substituição ao Banco da Amazônia.',
      'Apenas as capitais estaduais nordestinas, sendo vedado operar na zona rural.'
    ],
    0,
    'A área de atuação do BNB e do FNE coincide com a área de atuação da SUDENE: abrange todos os 9 estados do Nordeste (AL, BA, CE, MA, PB, PE, PI, RN e SE) mais a porção norte de Minas Gerais (incluindo vales do Jequitinhonha e Mucuri) e o norte do Espírito Santo.',
    ['Lembre que BNB/FNE seguem a área da SUDENE.', '9 estados do Nordeste + Norte de MG + Norte do ES.'],
    ['Correto: inclui os 9 estados nordestinos além do norte de MG e norte do ES.', 'Piauí, Maranhão e todos os estados do NE integram a área de atuação.', 'A sede fica em Fortaleza (CE), mas a atuação cobre toda a área da SUDENE.', 'A Região Norte é atendida pelo BASA (FNO).', 'O setor rural e o semiárido são justamente prioridades do FNE.'],
    { type: 'ATENÇÃO', text: 'Área do BNB/FNE = 9 estados do Nordeste + Norte de MG + Norte do ES (área SUDENE)!', flow: ['Área SUDENE', '9 estados NE + N-MG + N-ES', 'Pegadinha clássica BNB'], why: 'A Cesgranrio adora testar se o candidato sabe da inclusão do norte de MG e ES.' },
    SRC_7827
  ),
  makeQ(
    'bank-cb-037', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'medium',
    'Na concessão de financiamentos com recursos do FNE pelo Banco do Nordeste (art. 3º da Lei nº 7.827/1989), a legislação estabelece tratamento preferencial e prioritário para:',
    [
      'Atividades produtivas de mini e pequenos produtores rurais, micro e pequenas empresas, uso de matérias-primas/mão de obra locais e projetos localizados no semiárido.',
      'Apenas multinacionais estrangeiras sediadas fora da região Nordeste.',
      'Especulação financeira em bolsas de derivativos internacionais.',
      'Grandes shoppings de luxo em capitais do Sul do país.',
      'Empréstimos pessoais exclusivos para consumo de bens importados.'
    ],
    0,
    'O art. 3º da Lei nº 7.827/1989 determina diretrizes prioritárias claras para o FNE: apoio a mini/pequenos produtores rurais e micro/pequenas empresas, redução de desigualdades intra-regionais com atenção especial ao semiárido, uso sustentável do meio ambiente e aproveitamento de vocações e mão de obra regionais.',
    ['Verifique os beneficiários prioritários no art. 3º da Lei nº 7.827/1989.', 'Confirme: pequenos produtores, MPEs e semiárido.'],
    ['Correto: traduz as diretrizes prioritárias do art. 3º da Lei nº 7.827/1989.', 'O foco é o produtor e empresário local/regional, não multinacionais fora da região.', 'Recursos do FNE financiam produção real, não especulação financeira.', 'Sul do país está fora da área de atuação do FNE.', 'FNE financia atividades produtivas, não consumo suntuário importado.'],
    { type: 'EXATO', text: 'Prioridade do FNE (Art. 3º): Mini/pequenos produtores + Micro/pequenas empresas + Semiárido.', flow: ['Art. 3º Lei 7.827/89', 'Pequeno porte + Semiárido', 'Foco produtivo'], why: 'Alinha o estudo exatamente à missão institucional do BNB.' },
    SRC_7827
  ),
  makeQ(
    'bank-cb-038', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'easy',
    'Qual programa do Banco do Nordeste do Brasil é reconhecido nacional e internacionalmente como o maior programa de microcrédito produtivo orientado urbano da América Latina, atuando frequentemente com metodologia de aval solidário?',
    [
      'Crediamigo.',
      'Tesouro Direto Urbano.',
      'Fundo de Garantia do Tempo de Serviço (FGTS).',
      'Programa Nacional de Desestatização.',
      'Sistema de Pagamentos de Câmbio Aberto.'
    ],
    0,
    'O Crediamigo é o programa de microfinança produtiva orientada urbana do Banco do Nordeste voltado a microempreendedores formais e informais, utilizando orientação negocial e grupos com aval solidário. Já no meio rural familiar atua o Agroamigo.',
    ['Diferencie os dois programas de microcrédito do BNB: Crediamigo (urbano) e Agroamigo (rural).', 'Associe microcrédito urbano com aval solidário ao Crediamigo.'],
    ['Correto: Crediamigo é o programa de microcrédito produtivo urbano do BNB.', 'Tesouro Direto é programa de venda de títulos públicos federais.', 'FGTS é operado pela Caixa Econômica Federal.', 'Não é programa de microcrédito do BNB.', 'Não corresponde a programa do BNB.'],
    { type: 'EXATO', text: 'BNB Microcrédito: Crediamigo = URBANO | Agroamigo = RURAL (PRONAF B).', flow: ['Microcrédito BNB', 'Urbano = Crediamigo', 'Rural = Agroamigo'], why: 'Questão clássica e garantida em provas do BNB.' },
    SRC_7827
  ),
  makeQ(
    'bank-cb-039', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'medium',
    'No atendimento à agricultura familiar de baixa renda no campo dentro da área de atuação do Banco do Nordeste, qual programa opera com microcrédito rural produtivo orientado no âmbito do PRONAF B?',
    [
      'Agroamigo.',
      'Crediamigo exclusivamente imobiliário.',
      'Poupança Habitacional da Caixa.',
      'Cheque Especial Corporativo.',
      'Cartão BNDES Exportação.'
    ],
    0,
    'O Agroamigo é o programa de microfinança rural do Banco do Nordeste operacionalizado no âmbito do PRONAF (Grupo B), levando crédito orientado e assistência técnica básica aos agricultores familiares de menor renda da região.',
    ['Identifique microcrédito RURAL produtivo orientado do BNB (PRONAF B).', 'Confirme: Agroamigo.'],
    ['Correto: Agroamigo atende agricultores familiares rurais enquadrados no PRONAF.', 'Crediamigo é voltado ao microempreendedor urbano.', 'Poupança habitacional é produto ligado à Caixa.', 'Não é programa de microcrédito rural familiar.', 'Cartão BNDES volta-se a micro/pequenas empresas para compra de bens.'],
    { type: 'EXATO', text: 'Agroamigo = microcrédito RURAL do BNB (PRONAF B).', flow: ['Agricultura familiar', 'PRONAF B / BNB', 'Agroamigo'], why: 'Par inseparável com o Crediamigo no edital do BNB.' },
    SRC_7827
  ),
  makeQ(
    'bank-cb-040', 'bank-bnb-fne-microcredito', 'bank-bnb-regional', ['bnb'], 'bnb', 'hard',
    'De acordo com a Constituição Federal (art. 159, I, "c") e a Lei nº 7.827/1989, de onde provém a principal fonte ordinária de recursos que abastece o Fundo Constitucional de Financiamento do Nordeste (FNE)?',
    [
      'De percentual da arrecadação federal do Imposto sobre a Renda (IR) e do Imposto sobre Produtos Industrializados (IPI) destinado aos Fundos Constitucionais (sendo 1,8% para o FNE dentro dos 3% totais do FNO/FNE/FCO).',
      'De tarifa mensal descontada obrigatoriamente de todas as contas poupança do Nordeste.',
      'Exclusivamente de multas de trânsito arrecadadas pelas guardas municipais.',
      'De doações voluntárias sem previsão constitucional ou orçamentária.',
      'Da venda obrigatória de imóveis residenciais da União na Amazônia.'
    ],
    0,
    'Pelo art. 159, I, "c", da CF/88 e art. 6º da Lei nº 7.827/1989, a União entrega 3% do produto da arrecadação do IR e do IPI para aplicação em programas de financiamento ao setor produtivo das Regiões Norte, Nordeste e Centro-Oeste, cabendo 1,8% ao Nordeste (FNE), 0,6% ao Norte (FNO) e 0,6% ao Centro-Oeste (FCO).',
    ['Consulte o art. 159, I, "c", da CF/88.', 'Lembre os percentuais: 3% de IR + IPI -> 1,8% FNE, 0,6% FNO, 0,6% FCO.'],
    ['Correto: 1,8% da arrecadação de IR + IPI financia o FNE (maior fatia dos 3% constitucionais).', 'Não há cobrança sobre poupança.', 'Multas de trânsito não financiam o FNE.', 'O FNE tem fonte constitucional obrigatória no art. 159 da CF/88.', 'Não provém da venda de imóveis amazônicos.'],
    { type: 'EXATO', text: 'Fonte do FNE (CF art. 159, I, "c"): 3% de (IR + IPI) -> 1,8% FNE | 0,6% FNO | 0,6% FCO.', flow: ['Art. 159, I, c CF', 'IR + IPI', '1,8% para o FNE'], why: 'Detalhe constitucional muito cobrado no cargo de Analista Bancário do BNB.' },
    SRC_7827
  ),
  // --- 4 QUESTÕES EXCLUSIVAS CAIXA (bank-cb-041 .. bank-cb-044) ---
  makeQ(
    'bank-cb-041', 'bank-cef-fgts-habitacao', 'bank-cef-social', ['cef'], 'cef', 'easy',
    'Nos termos da Lei nº 8.036/1990, qual papel institucional específico a Caixa Econômica Federal exerce na gestão do Fundo de Garantia do Tempo de Serviço (FGTS)?',
    [
      'Agente Operador do FGTS, responsável por centralizar os recursos, manter as contas vinculadas e expedir atos normativos operacionais.',
      'Conselho Curador supremo com exclusividade para legislar sobre alíquotas trabalhistas.',
      'Sindicato patronal arrecadador de contribuições partidárias.',
      'Órgão judiciário trabalhista que julga reclamações de demissão.',
      'Empresa privada seguradora sem vínculo com políticas habitacionais.'
    ],
    0,
    'A Lei nº 8.036/1990 (arts. 4º e 7º) define a Caixa Econômica Federal como Agente Operador do FGTS, cabendo-lhe centralizar os recursos, manter e controlar as contas vinculadas e operar os repasses sob as diretrizes do Conselho Curador do FGTS.',
    ['Separe os papéis no FGTS: Conselho Curador (gestor/normativo) vs Caixa (Agente Operador).', 'Confirme a Caixa como Agente Operador.'],
    ['Correto: a Caixa Econômica Federal é o Agente Operador legal do FGTS.', 'O Conselho Curador é colegiado tripartite separado da Caixa.', 'Não tem função sindical.', 'Julgamento trabalhista cabe à Justiça do Trabalho.', 'A Caixa é empresa pública federal 100% estatal ligada à habitação e programas sociais.'],
    { type: 'ATENÇÃO', text: 'FGTS: Caixa = Agente OPERADOR | Conselho Curador = define normas/orçamento.', flow: ['Lei 8.036/1990', 'Papel da Caixa', 'Agente Operador do FGTS'], why: 'Pegadinha clássica em provas da Caixa Econômica Federal.' },
    SRC_8036
  ),
  makeQ(
    'bank-cb-042', 'bank-cef-fgts-habitacao', 'bank-cef-social', ['cef'], 'cef', 'easy',
    'De acordo com a Lei nº 8.036/1990 (art. 15), qual percentual da remuneração paga ou devida ao trabalhador deve ser depositado mensalmente pelo empregador na conta vinculada do FGTS, sem desconto no salário do empregado?',
    [
      '8% (e 2% no caso de contrato de aprendizagem).',
      '15% descontados diretamente do salário líquido do empregado.',
      '20% pagos apenas no mês de dezembro de cada ano.',
      '1% recolhido somente quando o trabalhador solicita financiamento imobiliário.',
      '30% divididos igualmente entre empresa e sindicato.'
    ],
    0,
    'Pelo art. 15 da Lei nº 8.036/1990, o empregador deposita mensalmente 8% da remuneração paga ou devida a cada trabalhador (2% para menor aprendiz), sendo encargo exclusivo do empregador (sem desconto do salário).',
    ['Verifique a alíquota mensal padrão do FGTS: 8%.', 'Lembre a exceção do aprendiz (2%) e que NÃO é descontado do empregado.'],
    ['Correto: 8% em regra (2% para aprendiz), sem desconto salarial.', 'Não há desconto no salário do empregado nem alíquota de 15%.', 'O depósito é mensal, não anual.', 'É obrigação trabalhista mensal contínua.', 'Alíquota incorreta e sem relação sindical.'],
    { type: 'EXATO', text: 'FGTS mensal (Art. 15): 8% em regra | 2% aprendiz | 0% de desconto no salário.', flow: ['Art. 15 Lei 8.036/90', 'Encargo do empregador', '8% (2% aprendiz)'], why: 'Regra fundamental do FGTS cobrada na Caixa.' },
    SRC_8036
  ),
  makeQ(
    'bank-cb-043', 'bank-cef-fgts-habitacao', 'bank-cef-social', ['cef'], 'cef', 'medium',
    'Além do FGTS e do financiamento habitacional popular (como o Minha Casa, Minha Vida), qual atribuição exclusiva entre os bancos brasileiros a Caixa Econômica Federal detém historicamente por força de lei federal?',
    [
      'A execução exclusiva das Loterias Federais e o monopólio do penhor civil de joias e objetos preciosos.',
      'A emissão exclusiva de papel-moeda em substituição ao Banco Central.',
      'A regulação e fiscalização de todas as seguradoras privadas no lugar da SUSEP.',
      'O monopólio das operações de câmbio de exportação agrícola.',
      'A guarda exclusiva das reservas internacionais em ouro da União.'
    ],
    0,
    'Por força do Decreto-Lei nº 759/1969 e legislação correlata, a Caixa Econômica Federal detém com exclusividade a operação das Loterias Federais da União e o monopólio das operações de penhor civil permanente (penhor de joias/objetos preciosos), além de seu papel central em habitação e programas sociais.',
    ['Identifique os dois monopólios históricos da Caixa: Loterias Federais e Penhor Civil.', 'Descarte funções típicas do BACEN ou SUSEP.'],
    ['Correto: Loterias Federais e penhor civil são competências exclusivas da Caixa.', 'Emissão de moeda é competência do BACEN.', 'Fiscalização de seguradoras compete à SUSEP.', 'Câmbio comercial é operado por diversos bancos autorizados.', 'Reservas internacionais são administradas pelo BACEN.'],
    { type: 'EXATO', text: 'Exclusividades da Caixa: Agente Operador FGTS + Loterias Federais + Penhor Civil.', flow: ['Caixa Econômica Federal', 'Monopólios legais', 'Loterias + Penhor Civil'], why: 'Conhecimento institucional clássico de provas da Caixa.' },
    SRC_8036
  ),
  makeQ(
    'bank-cb-044', 'bank-cef-fgts-habitacao', 'bank-cef-social', ['cef'], 'cef', 'medium',
    'No atendimento bancário da Caixa Econômica Federal relativo ao saque-aniversário do FGTS (Lei nº 8.036/1990, art. 20-A e seguintes), caso o trabalhador optante por essa sistemática seja demitido sem justa causa, ele terá direito a sacar:',
    [
      'Apenas o valor referente à multa rescisória (40% sobre o saldo), não podendo sacar o saldo integral da conta vinculada naquela demissão.',
      'O saldo integral da conta somado a uma multa extra de 100% paga pelo BACEN.',
      'Nenhum valor, perdendo inclusive a multa rescisória de 40% definitivamente.',
      'Somente valores aplicados em ações da bolsa na mesma agência.',
      'O dobro do saldo existente mediante empréstimo compulsório.'
    ],
    0,
    'Ao optar pelo saque-aniversário do FGTS, o trabalhador saca anualmente um percentual do saldo no mês de seu aniversário, mas abre mão do saque integral do saldo em caso de demissão sem justa causa — recebendo nessa hipótese apenas a multa rescisória de 40% (e mantendo o direito ao saldo em outras hipóteses como aposentadoria ou casa própria).',
    ['Compare saque-rescisão (regra padrão) vs saque-aniversário.', 'No saque-aniversário, demissão sem justa causa libera somente a multa rescisória (40%).'],
    ['Correto: no saque-aniversário, o trabalhador demitido sem justa causa saca apenas a multa rescisória.', 'Não há saque integral do saldo nessa modalidade (nem multa extra do BACEN).', 'A multa rescisória de 40% continua garantida ao trabalhador.', 'Não há vínculo com ações em bolsa.', 'Não existe dobra de saldo.'],
    { type: 'ATENÇÃO', text: 'Saque-Aniversário FGTS + demissão sem justa causa = saca SÓ a multa rescisória (não saca o saldo total).', flow: ['Modalidade Saque-Aniversário', 'Demissão sem justa causa', 'Só multa de 40%'], why: 'Tema prático muito cobrado no atendimento da Caixa.' },
    SRC_8036
  )
];
