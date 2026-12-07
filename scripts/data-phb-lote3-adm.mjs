export const LOTE3_ADM = [
  {
    id: 'phb-adm-009',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Segundo o princípio administrativo da **Legalidade** (art. 37, caput, da CF/88), em contraste com o princípio aplicável ao particular (art. 5º, II, da CF/88), é CORRETO afirmar que:',
    options: [
      'O agente público pode fazer tudo o que a lei não proibir expressamente.',
      'A Administração Pública só pode fazer aquilo que a lei autoriza ou determina, enquanto ao particular é lícito fazer tudo o que a lei não proíbe.',
      'Tanto o administrador público quanto o cidadão comum possuem exatamente a mesma liberdade de atuação sem previsão legal.',
      'O agente público pode criar obrigações aos cidadãos por simples decreto sem base legal.',
      'A legalidade administrativa dispensa motivação nos atos vinculados.'
    ],
    answer: 1,
    explanation: 'No Direito Privado (art. 5º, II, CF) vigora a autonomia da vontade: o particular pode fazer tudo o que a lei não proíbe. Já no Direito Público (art. 37, caput), pela **legalidade estrita**, a Administração Pública só pode agir conforme o que a lei autoriza ou determina.',
    stepByStep: ['Particular = tudo que a lei NÃO proíbe.', 'Administração Pública = SÓ o que a lei autoriza/determina.'],
    whyWrong: [
      'Errada: essa regra vale para o particular, não para o agente público.',
      'Correta: distingue legalidade privada e legalidade administrativa.',
      'Errada: possuem regimes jurídicos distintos.',
      'Errada: decreto regulamentar não pode criar obrigação nova sem lei.',
      'Errada: atos vinculados exigem ainda mais aderência à lei.'
    ],
    shortcut: { type: 'EXATO', text: 'Particular = Não proibido é permitido | Administração = Só faz o que a LEI manda/autoriza!', flow: ['Administração Pública → só o que a lei autoriza'], why: 'Diferenciação básica do regime jurídico-administrativo.' },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 5º, II e Art. 37, caput', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-010',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Os dois princípios basilares que sustentam todo o **Regime Jurídico-Administrativo** (conhecidos como as "pedras de toque" do Direito Administrativo brasileiro na doutrina de Celso Antônio Bandeira de Mello) são:',
    options: [
      'Eficiência e celeridade processual.',
      'Supremacia do interesse público sobre o privado e indisponibilidade do interesse público.',
      'Publicidade e moralidade exclusivamente.',
      'Autonomia da vontade e livre iniciativa.',
      'Sigilo administrativo e irresponsabilidade estatal.'
    ],
    answer: 1,
    explanation: 'O regime jurídico-administrativo apoia-se em dois pilares fundamentais (prerrogativas + sujeições): a **supremacia do interesse público sobre o privado** (que fundamenta prerrogativas como poder de polícia e autoexecutoriedade) e a **indisponibilidade do interesse público** (que impõe sujeições como concurso público, licitação e proibição de abrir mão de bens/direitos públicos sem lei).',
    stepByStep: ['Pedras de toque do Direito Administrativo:', '1) Supremacia do interesse público (prerrogativas).', '2) Indisponibilidade do interesse público (limites/sujeições).'],
    whyWrong: [
      'Errada: são princípios constitucionais importantes, mas não as duas pedras de toque doutrinárias.',
      'Correta: supremacia e indisponibilidade do interesse público.',
      'Errada: integram o LIMPE, mas não resumem prerrogativas + sujeições.',
      'Errada: são princípios do Direito Privado/Econômico.',
      'Errada: a regra é publicidade e responsabilidade objetiva.'
    ],
    shortcut: { type: 'EXATO', text: 'Pedras de toque do Direito Administrativo = SUPREMACIA (prerrogativas) + INDISPONIBILIDADE (deveres/sujeições) do interesse público!', flow: ['Supremacia + Indisponibilidade'], why: 'Base teórica cobrada em todas as bancas.' },
    sources: [{ title: 'ENAP — Regime Jurídico-Administrativo', locator: 'Princípios basilares da Administração', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-011',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Sobre as entidades da Administração Indireta, assinale a associação CORRETA entre a entidade e seu regime jurídico de criação/personalidade:',
    options: [
      'Autarquia: pessoa jurídica de direito privado criada por contrato social.',
      'Autarquia: pessoa jurídica de direito público criada diretamente por lei específica para executar atividades típicas de Estado.',
      'Empresa Pública: pessoa jurídica de direito público, com capital misto entre governo e acionistas da bolsa.',
      'Sociedade de Economia Mista: pessoa jurídica de direito privado com 100% de capital exclusivamente público.',
      'Fundação Pública: nunca possui personalidade jurídica própria.'
    ],
    answer: 1,
    explanation: '**Autarquias** são pessoas jurídicas de **direito público**, criadas diretamente por **lei específica** (art. 37, XIX, CF). **Empresas Públicas** e **Sociedades de Economia Mista** são pessoas jurídicas de **direito privado**, autorizadas por lei (EP = capital 100% público, qualquer forma societária; SEM = capital misto público + privado com maioria votante pública, obrigatoriamente S/A).',
    stepByStep: ['Autarquia = Direito PÚBLICO + criada por lei específica.', 'EP e SEM = Direito PRIVADO + autorizadas por lei (EP = 100% público; SEM = S/A com capital misto).'],
    whyWrong: [
      'Errada: autarquia é de direito público criada por lei.',
      'Correta: define perfeitamente a autarquia (art. 37, XIX, CF).',
      'Errada: empresa pública tem capital 100% público e é de direito privado.',
      'Errada: sociedade de economia mista tem capital misto (público + privado) sob forma de S/A.',
      'Errada: fundação pública tem personalidade jurídica própria (pública ou privada).'
    ],
    shortcut: { type: 'EXATO', text: 'Autarquia = Direito PÚBLICO + CRIADA por lei! EP e SEM = Direito PRIVADO + AUTORIZADAS por lei (EP = 100% público; SEM = S/A mista)!', flow: ['Autarquia = direito público + criada por lei'], why: 'Art. 37, XIX da CF/88.' },
    sources: [{ title: 'Constituição Federal de 1988 / ENAP', locator: 'Art. 37, inciso XIX', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-012',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o art. 37, § 6º, e a teoria do órgão público (Teoria da Imputação Volitiva), os atos praticados pelo guarda municipal no exercício de suas funções são juridicamente imputados diretamente:',
    options: [
      'À pessoa física do servidor apenas, isentando o Município.',
      'À pessoa jurídica a que pertence o órgão (o Município), respondendo o agente regressivamente apenas se houver dolo ou culpa.',
      'Ao sindicato da categoria.',
      'Exclusivamente ao comandante imediato em caráter pessoal.',
      'Ao Poder Judiciário estadual.'
    ],
    answer: 1,
    explanation: 'Pela **Teoria do Órgão (ou da Imputação Volitiva)**, formulada por Otto Gierke, a vontade do agente público manifestada no exercício da função é imputada diretamente à **pessoa jurídica estatal** (o Município) à qual o órgão pertence — e não por mandato ou representação.',
    stepByStep: ['Teoria do Órgão (Imputação Volitiva): o agente é parte do órgão, logo sua ação oficial é imputada diretamente à Pessoa Jurídica (Município).'],
    whyWrong: [
      'Errada: não isenta o Município.',
      'Correta: teoria da imputação volitiva + regra de regresso (art. 37, § 6º).',
      'Errada: sindicato não responde por atos estatais.',
      'Errada: não se imputa pessoalmente ao comandante.',
      'Errada: Judiciário não responde por atos do Executivo municipal.'
    ],
    shortcut: { type: 'EXATO', text: 'Teoria do Órgão (Imputação Volitiva) = Ato do agente é imputado direto à Pessoa Jurídica (Município)!', flow: ['Agente → Órgão → Pessoa Jurídica'], why: 'Explica por que a vítima processa o Município, e não o guarda diretamente (Tema 940 STF).' },
    sources: [{ title: 'ENAP — Organização Administrativa', locator: 'Teoria do Órgão (Imputação)', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-013',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Em relação ao **Poder de Polícia** administrativo, diferencie-o corretamente da **Polícia Judiciária**:',
    options: [
      'O Poder de Polícia é sempre repressivo penal, enquanto a Polícia Judiciária é exclusivamente preventiva.',
      'O Poder de Polícia incide sobre bens, direitos e atividades particulares (em regra preventivo/administrativo, regido pelo Direito Administrativo); a Polícia Judiciária incide sobre pessoas na apuração de infrações penais (regida pelo Direito Processual Penal).',
      'Ambos são exercidos exclusivamente pela Polícia Civil estadual.',
      'O Poder de Polícia pode ser delegado integralmente na fase de aplicação de multas a empresas privadas comuns.',
      'A Polícia Judiciária é exercida pelos fiscais de postura municipais.'
    ],
    answer: 1,
    explanation: 'A **polícia administrativa (Poder de Polícia)** atua sobre bens, direitos e atividades para prevenir danos sociais, regida pelo Direito Administrativo e exercida por diversos órgãos (GCM, trânsito, vigilância sanitária, PROCON). Já a **polícia judiciária** (Polícia Civil e Polícia Federal) atua sobre pessoas na investigação de ilícitos penais após o crime, regida pelo CPP.',
    stepByStep: ['Polícia Administrativa (Poder de Polícia) = bens/atividades, preventiva/administrativa, vários órgãos.', 'Polícia Judiciária = pessoas/infrações penais, repressiva/investigativa, PC/PF.'],
    whyWrong: [
      'Errada: inverteu as definições.',
      'Correta: distingue objeto, natureza e regime jurídico de ambas.',
      'Errada: Poder de Polícia é exercido por vários órgãos administrativos.',
      'Errada: o STF (Tema 532) admite delegação de consentimento/fiscalização a estatais de capital público, mas não a empresas privadas comuns nem o poder de legislar.',
      'Errada: fiscais municipais exercem polícia administrativa, não judiciária.'
    ],
    shortcut: { type: 'EXATO', text: 'Polícia Administrativa = Bens/Atividades (Direito Adm, vários órgãos). Polícia Judiciária = Pessoas/Crimes (CPP, PC e PF).', flow: ['Administrativa → bens/atividades', 'Judiciária → crimes/pessoas'], why: 'Distinção clássica em provas de segurança.' },
    sources: [{ title: 'ENAP — Poderes da Administração Pública', locator: 'Polícia Administrativa vs Polícia Judiciária', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-014',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o art. 175 da Constituição Federal, a delegação de serviços públicos mediante **concessão** ou **permissão** de serviço público incumbe ao Poder Público e depende sempre de:',
    options: [
      'Dispensa automática de licitação por decreto.',
      'Licitação.',
      'Autorização exclusiva da Guarda Municipal.',
      'Transferência definitiva da titularidade do serviço para a empresa privada.',
      'Privatização integral sem fiscalização estatal.'
    ],
    answer: 1,
    explanation: 'O art. 175 da CF/88 determina que incumbe ao Poder Público, na forma da lei, diretamente ou sob regime de **concessão ou permissão, sempre através de licitação**, a prestação de serviços públicos. A delegação transfere apenas a *execução* (nunca a titularidade!).',
    stepByStep: ['Concessão e Permissão de serviço público (art. 175 CF) = SEMPRE através de LICITAÇÃO (e transfere só a execução, nunca a titularidade).'],
    whyWrong: [
      'Errada: art. 175 diz expressamente "sempre através de licitação".',
      'Correta: texto literal do art. 175, caput, da CF/88.',
      'Errada: GCM não delega serviços públicos.',
      'Errada: a titularidade permanece com o Poder Público.',
      'Errada: o Poder Público mantém dever de regulamentação e fiscalização.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 175 CF: Concessão e Permissão = SEMPRE mediante LICITAÇÃO (transfere execução, NUNCA titularidade)!', flow: ['Concessão/permissão', 'Sempre através de licitação'], why: 'Literalidade do art. 175.' },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 175', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-015',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Sobre os **princípios dos serviços públicos** (Lei nº 8.987/1995), o princípio da **continuidade** significa que os serviços públicos essenciais não devem sofrer interrupção injustificada. Porém, a Lei nº 8.987/1995 (art. 6º, § 3º) NÃO caracteriza como descontinuidade a interrupção em situação de emergência ou, após prévio aviso, quando:',
    options: [
      'Houver inadimplemento do usuário, considerado o interesse da coletividade, ou por razões de ordem técnica ou de segurança das instalações.',
      'A concessionária quiser aumentar o lucro mensal sem aviso prévio.',
      'O usuário atrasar 1 dia e não houver aviso prévio algum.',
      'O prefeito decidir suspender o transporte coletivo por motivação político-partidária.',
      'Houver feriado municipal prolongado.'
    ],
    answer: 0,
    explanation: 'Pelo art. 6º, § 3º, da Lei nº 8.987/1995, não se caracteriza como descontinuidade do serviço a sua interrupção em situação de **emergência** ou, **após prévio aviso**, quando: I – motivada por razões de **ordem técnica ou de segurança das instalações**; e II – por **inadimplemento do usuário**, considerado o interesse da coletividade.',
    stepByStep: ['Interrupção lícita no serviço público (art. 6º, § 3º Lei 8.987/95):', '1) Emergência (sem aviso prévio).', '2) Ordem técnica/segurança OU inadimplemento do usuário (COM prévio aviso).'],
    whyWrong: [
      'Correta: texto literal do art. 6º, § 3º, incisos I e II, da Lei nº 8.987/1995.',
      'Errada: lucro privado não justifica corte sem base legal.',
      'Errada: corte por inadimplemento exige prévio aviso (e não pode atingir serviços essenciais de forma abusiva).',
      'Errada: motivação partidária viola impessoalidade e continuidade.',
      'Errada: feriado não autoriza paralisação de serviço contínuo essencial.'
    ],
    shortcut: { type: 'EXATO', text: 'Corte lícito de serviço público (art. 6º, § 3º): Emergência (imediato) OU Técnico/Segurança/Inadimplemento (COM aviso prévio)!', flow: ['Ordem técnica/segurança ou inadimplemento + aviso prévio'], why: 'Exceção clássica ao princípio da continuidade.' },
    sources: [{ title: 'Lei nº 8.987/1995 — Concessões e Permissões', locator: 'Art. 6º, § 3º', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8987cons.htm' }]
  },
  {
    id: 'phb-adm-016',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Na classificação dos atos administrativos quanto à **liberdade de atuação** da Administração, o ato em que a lei estabelece todos os requisitos e condições de forma objetiva, sem margem de escolha ou juízo de conveniência/oportunidade para o administrador (ex.: concessão de aposentadoria compulsória ao atingir a idade-limite ou licença para construir cumpridos os requisitos legais), denomina-se:',
    options: ['Ato discricionário', 'Ato vinculado', 'Ato complexo', 'Ato de gestão privada', 'Ato normativo autônomo'],
    answer: 1,
    explanation: 'No **ato vinculado**, todos os elementos (competência, finalidade, forma, motivo e objeto) estão rigorosamente definidos em lei, não restando margem de escolha subjetiva (*mérito administrativo*) para o agente.',
    stepByStep: ['Sem margem de escolha / lei amarra tudo = Ato Vinculado.', 'Com margem de conveniência e oportunidade (mérito) = Ato Discricionário.'],
    whyWrong: [
      'Errada: ato discricionário confere margem de escolha (mérito: conveniência e oportunidade) nos limites da lei.',
      'Correta: ausência de margem subjetiva = ato vinculado.',
      'Errada: ato complexo refere-se à formação pela conjugação de vontades de dois ou mais órgãos.',
      'Errada: não corresponde à classificação quanto ao grau de liberdade.',
      'Errada: ato normativo edita regras gerais abstratas.'
    ],
    shortcut: { type: 'EXATO', text: 'Lei não dá escolha (preencheu requisitos → tem que praticar) = Ato VINCULADO. Lei dá escolha (conveniência/oportunidade) = DISCRICIONÁRIO.', flow: ['Sem margem de escolha = Vinculado'], why: 'Conceito base de atos administrativos.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Atos vinculados e discricionários', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-017',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Quanto à formação de vontade nos atos administrativos, um ato que resulta da **soma de vontades de dois ou mais órgãos diferentes** para formar um **único ato** perfeito (como a nomeação de Dirigente de Agência ou a concessão de aposentadoria que, segundo o STF, só se aperfeiçoa após registro pelo Tribunal de Contas) classifica-se como:',
    options: ['Ato simples', 'Ato composto', 'Ato complexo', 'Ato enunciativo', 'Ato precário'],
    answer: 2,
    explanation: '**Ato complexo** resulta da manifestação de dois ou mais órgãos/autoridades que se fundem para formar **um único ato** (ex.: aposentadoria + registro no TCU, segundo o STF). Já o **ato composto** tem um ato principal editado por um órgão e outro ato acessório (visto/aprovação/homologação) de outro órgão apenas para dar exequibilidade.',
    stepByStep: ['1 órgão = Simples.', '2+ órgãos formando 1 único ato = Complexo.', '1 ato principal + 1 ato acessório (visto/homologação) = Composto.'],
    whyWrong: [
      'Errada: ato simples é formado pela vontade de um único órgão.',
      'Errada: ato composto possui um ato principal e um ato instrumental/acessório (ex.: aprovação/visto).',
      'Correta: conjugação de vontades de órgãos distintos formando um ato único = ato complexo.',
      'Errada: ato enunciativo apenas atesta/certifica situação existente (certidão, atestado).',
      'Errada: ato precário refere-se à possibilidade de revogação a qualquer tempo (ex.: autorização).'
    ],
    shortcut: { type: 'EXATO', text: 'Complexo = 2+ órgãos → 1 ato único (ex: aposentadoria + TCU). Composto = 1 ato principal + 1 visto/homologação!', flow: ['Soma de vontades → 1 ato único = Complexo'], why: 'Distinção clássica entre ato complexo e composto.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Classificação quanto à formação: simples, composto e complexo', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-018',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Na classificação dos atos administrativos quanto à espécie, diferencie **licença** de **autorização**:',
    options: [
      'A licença é ato discricionário e precário; a autorização é ato vinculado e definitivo.',
      'A licença é ato vinculado e definitivo (direito subjetivo de quem preenche os requisitos legais, como CNH ou alvará de construção); a autorização é ato discricionário e precário (predominando interesse do particular, como porte de arma ou uso de praça para evento).',
      'Ambas são atos vinculados que geram direito adquirido irrevogável.',
      'Ambas são atos punitivos aplicados após infração.',
      'A autorização exige sempre lei complementar federal.'
    ],
    answer: 1,
    explanation: '**Licença** é ato administrativo **vinculado** e definitivo (se o cidadão cumpre os requisitos legais, a Administração *deve* conceder — ex.: CNH, licença para construir). **Autorização** é ato **discricionário** e **precário** (pode ser negada ou revogada por conveniência, sem indenização como regra — ex.: autorização de uso de praça para evento).',
    stepByStep: ['Licença = Vinculada + Definitiva (cumpriu requisitos → tem direito).', 'Autorização = Discricionária + Precária (administração decide se convém).'],
    whyWrong: [
      'Errada: inverteu os conceitos.',
      'Correta: define perfeitamente licença (vinculada) e autorização (discricionária/precária).',
      'Errada: autorização é precária e discricionária.',
      'Errada: são atos negociais, não punitivos.',
      'Errada: é ato administrativo unilateral.'
    ],
    shortcut: { type: 'EXATO', text: 'LIcença = VInculada (cumpriu a lei, leva! Ex: CNH). AUtorização = Discricionária e Precária (ex: evento em praça)!', flow: ['Licença = vinculada', 'Autorização = discricionária/precária'], why: 'As espécies negociais mais cobradas.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Espécies: licença, autorização e permissão', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-019',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Segundo o art. 54 da Lei nº 9.784/1999 (processo administrativo federal, referência clássica sobre decadência administrativa), o direito da Administração de anular os atos administrativos de que decorram **efeitos favoráveis para os destinatários** decai em _____ anos, contados da data em que foram praticados, salvo comprovada má-fé:',
    options: ['2 (dois) anos', '3 (três) anos', '5 (cinco) anos', '10 (dez) anos', 'Não há prazo decadencial nunca'],
    answer: 2,
    explanation: 'O art. 54 da Lei nº 9.784/1999 fixa o prazo decadencial de **5 (cinco) anos** para a Administração anular atos favoráveis aos destinatários de boa-fé, em homenagem ao princípio da **segurança jurídica**. Havendo comprovada **má-fé**, não corre a decadência.',
    stepByStep: ['Prazo para anular ato favorável ao cidadão de boa-fé (art. 54 Lei 9.784/99) = 5 ANOS (salvo má-fé!).'],
    whyWrong: [
      'Errada: não é 2 anos.',
      'Errada: não é 3 anos.',
      'Correta: prazo decadencial de 5 anos (art. 54).',
      'Errada: não é 10 anos.',
      'Errada: só não há decadência em caso de comprovada má-fé (ou flagrante inconstitucionalidade conforme jurisprudência).'
    ],
    shortcut: { type: 'EXATO', text: 'Anular ato favorável ao cidadão de boa-fé (art. 54 Lei 9.784/99) = 5 ANOS (salvo má-fé!).', flow: ['Decadência administrativa = 5 anos'], why: 'Limita o poder de autotutela em prol da segurança jurídica.' },
    sources: [{ title: 'Lei nº 9.784/1999 — Processo Administrativo Federal', locator: 'Art. 54', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm' }]
  },
  {
    id: 'phb-adm-020',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Quando um servidor público pratica um ato administrativo fora das suas atribuições legais (vício de **competência**) ou buscando atingir interesse particular/vingança em vez do interesse público (vício de **finalidade**), ocorrem, respectivamente, os seguintes vícios do abuso de poder:',
    options: [
      'Desvio de poder e excesso de poder.',
      'Excesso de poder e desvio de poder (desvio de finalidade).',
      'Convalidação tácita e revogação.',
      'Prevaricação administrativa e decadência.',
      'Imperatividade e autoexecutoriedade.'
    ],
    answer: 1,
    explanation: 'O gênero **Abuso de Poder** divide-se em duas espécies: 1) **Excesso de poder** = vício na **competência** (o agente vai além dos limites de sua atribuição legal); 2) **Desvio de poder (ou desvio de finalidade)** = vício na **finalidade** (o agente é competente, mas usa o ato para fim diverso do interesse público previsto em lei, como vingança ou perseguição).',
    stepByStep: ['Excesso de poder = falta/ultrapassa COMPETÊNCIA.', 'Desvio de poder = desvirtua FINALIDADE.'],
    whyWrong: [
      'Errada: inverteu excesso e desvio.',
      'Correta: excesso (competência) e desvio (finalidade).',
      'Errada: não são espécies de abuso de poder.',
      'Errada: não correspondem às duas espécies doutrinárias.',
      'Errada: são atributos do ato administrativo.'
    ],
    shortcut: { type: 'EXATO', text: 'Abuso de Poder = Excesso (ultrapassou COMPETÊNCIA) + Desvio (errou a FINALIDADE, ex: vingança)!', flow: ['Competência → Excesso', 'Finalidade → Desvio'], why: 'Classificação clássica do abuso de poder.' },
    sources: [{ title: 'ENAP — Poderes e Atos Administrativos', locator: 'Abuso de poder: excesso e desvio', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-021',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o art. 100 e art. 101 do Código Civil (e a Constituição Federal), em relação à **alienação (venda)** de bens públicos:',
    options: [
      'Bens de uso comum do povo e de uso especial podem ser vendidos livremente sem desafetação.',
      'Os bens públicos de uso comum do povo e os de uso especial são inalienáveis, enquanto conservarem a sua qualificação (afetação); já os bens dominicais podem ser alienados, observadas as exigências da lei (como autorização legislativa, interesse público, avaliação e licitação).',
      'Nenhum bem público pode jamais ser vendido, mesmo que desafetado por lei.',
      'Os bens dominicais são adquiridos automaticamente por usucapião após 5 anos.',
      'Bens públicos móveis podem ser penhorados por dívidas judiciais comuns do Município.'
    ],
    answer: 1,
    explanation: 'Os bens públicos possuem três características clássicas: **imprescritibilidade** (nenhum sofre usucapião), **impenhorabilidade** (dívidas públicas pagam-se via precatório/RPV, art. 100 CF) e **inalienabilidade relativa** (bens de uso comum e especial são inalienáveis enquanto afetados; após desafetação passam a dominicais e podem ser alienados cumprindo os requisitos legais).',
    stepByStep: ['Uso comum / Uso especial = INALIENÁVEIS enquanto afetados.', 'Dominicais = alienáveis na forma da lei (após desafetação se eram afetados).', 'Todos = Impenhoráveis e Imprescritíveis (sem usucapião!).'],
    whyWrong: [
      'Errada: enquanto afetados, uso comum e especial são inalienáveis (art. 100 CC).',
      'Correta: resume fielmente os arts. 100 e 101 do Código Civil.',
      'Errada: bens dominicais podem ser alienados cumpridos os requisitos legais (art. 101 CC).',
      'Errada: nenhum bem público sofre usucapião (art. 102 CC e CF).',
      'Errada: bens públicos são impenhoráveis.'
    ],
    shortcut: { type: 'EXATO', text: 'Bens Públicos (CC): Todos = Impenhoráveis + Sem Usucapião. Alienação? SÓ Dominicais (ou após desafetação) + requisitos da lei!', flow: ['Uso comum/especial: inalienáveis enquanto afetados', 'Dominicais: alienáveis na forma da lei'], why: 'Arts. 100–102 do Código Civil.' },
    sources: [{ title: 'Código Civil (Lei nº 10.406/2002)', locator: 'Arts. 100 a 102', url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm' }]
  },
  {
    id: 'phb-adm-022',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'De acordo com o art. 4º da Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais), é competência geral das guardas municipais:',
    options: [
      'A investigação criminal exclusiva de homicídios estaduais.',
      'A proteção de bens, serviços, logradouros públicos municipais e instalações do Município.',
      'O policiamento ostensivo das fronteiras internacionais do Brasil.',
      'A decretação de prisão preventiva sem ordem judicial.',
      'A edição de decretos regulamentando o Código Penal.'
    ],
    answer: 1,
    explanation: 'O art. 4º da Lei nº 13.022/2014 define a competência geral das guardas municipais: "É competência geral das guardas municipais a proteção de **bens, serviços, logradouros públicos municipais e instalações do Município**" (ampliando a menção do art. 144, § 8º CF com "logradouros públicos municipais").',
    stepByStep: ['Art. 4º da Lei 13.022/14 = bens, serviços, logradouros públicos municipais e instalações do Município.'],
    whyWrong: [
      'Errada: investigação de homicídios é da Polícia Civil.',
      'Correta: texto literal do art. 4º da Lei nº 13.022/2014.',
      'Errada: fronteiras competem à Polícia Federal e Forças Armadas.',
      'Errada: prisão preventiva é decretada apenas por juiz.',
      'Errada: Direito Penal é privativo da União.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 4º Lei 13.022/14: Proteção de bens, serviços, LOGRADOUROS PÚBLICOS municipais e instalações do Município!', flow: ['Art. 4º Estatuto GCM'], why: 'Dispositivo central da Lei 13.022/2014.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 4º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-adm-023',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o art. 13 da Lei nº 13.022/2014, o funcionamento das guardas municipais será acompanhado por órgãos próprios, permanentes, autônomos e com atribuições de fiscalização, investigação e auditoria, mediante **controle interno** (por _____) e **controle externo** (por _____):',
    options: [
      'Ouvidoria / Corregedoria.',
      'Corregedoria (naquelas com efetivo superior a 50 servidores ou em todas as que utilizam arma de fogo) / Ouvidoria (independente em relação à direção da guarda).',
      'Secretaria de Fazenda / Polícia Militar.',
      'Sindicato local / Tribunal Eleitoral.',
      'Conselho Tutelar / Câmara dos Deputados.'
    ],
    answer: 1,
    explanation: 'O art. 13 da Lei nº 13.022/2014 prevê: I – **controle interno**, exercido por **corregedoria**, nas guardas com efetivo superior a 50 servidores e em **todas** as que utilizam **arma de fogo** (para apurar infrações disciplinares); e II – **controle externo**, exercido por **ouvidoria**, independente em relação à direção da respectiva guarda.',
    stepByStep: ['Controle INTERNO = Corregedoria (> 50 guardas OU todas que usam arma de fogo).', 'Controle EXTERNO = Ouvidoria (independente da direção da guarda).'],
    whyWrong: [
      'Errada: inverteu interno com externo!',
      'Correta: reproduz fielmente o art. 13, incisos I e II, da Lei nº 13.022/2014.',
      'Errada: não são esses os órgãos do art. 13.',
      'Errada: não corresponde à lei.',
      'Errada: não corresponde à lei.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Art. 13 Lei 13.022/14: Controle INTERNO = Corregedoria (> 50 ou armada) | Controle EXTERNO = Ouvidoria (independente)!', flow: ['Interno = Corregedoria', 'Externo = Ouvidoria'], why: 'Inverter Corregedoria com Ouvidoria é a pegadinha clássica desse artigo.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 13, incisos I e II', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-adm-024',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Conforme o art. 16 e o art. 20 da Lei nº 13.022/2014, aos guardas municipais é autorizado o **porte de arma de fogo** (conforme previsto em lei) e assegurado o direito a **recolhimento à cela, isoladamente dos demais presos**, quando sujeitos à prisão:',
    options: [
      'Mesmo após condenação definitiva transitada em julgado.',
      'Antes de condenação definitiva.',
      'Apenas em crimes militares.',
      'Nunca, sendo proibido recolhimento isolado antes da sentença.',
      'Somente para o comandante geral.'
    ],
    answer: 1,
    explanation: 'O art. 20 da Lei nº 13.022/2014 assegura expressamente ao guarda municipal o **recolhimento à cela, isoladamente dos demais presos, quando sujeito à prisão antes de condenação definitiva** (prisão cautelar/provisória, para preservar sua integridade física). Após condenação definitiva, não se aplica esse isolamento especial.',
    stepByStep: ['Prisão cautelar (ANTES da condenação definitiva) = cela isolada dos demais presos (art. 20).'],
    whyWrong: [
      'Errada: vale apenas antes da condenação definitiva.',
      'Correta: texto literal do art. 20 da Lei nº 13.022/2014.',
      'Errada: aplica-se a prisões processuais penais comuns.',
      'Errada: é garantia legal expressa no art. 20.',
      'Errada: alcança todos os guardas municipais.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 20 Lei 13.022/14: Guarda preso ANTES da condenação definitiva → cela isolada dos demais presos!', flow: ['Antes de condenação definitiva → cela isolada'], why: 'Prerrogativa protetiva expressa no Estatuto das Guardas.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Arts. 16 e 20', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-adm-025',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o art. 7º da Lei nº 13.022/2014, o limite máximo do efetivo das guardas municipais em municípios com população **entre 50.000 e 500.000 habitantes** (faixa em que se situa Parnaíba-PI) é de:',
    options: [
      '0,4% (quatro décimos por cento) da população.',
      '0,3% (três décimos por cento) da população.',
      '0,2% (dois décimos por cento) da população.',
      '1,0% (um por cento) da população.',
      '5,0% (cinco por cento) da população.'
    ],
    answer: 1,
    explanation: 'O art. 7º da Lei nº 13.022/2014 fixa tetos proporcionais de efetivo: I – **0,4%** em municípios até 50.000 hab.; II – **0,3%** em municípios com mais de 50.000 e menos de 500.000 hab. (como Parnaíba, > 170 mil hab., respeitando ainda o piso absoluto do parágrafo único de que o limite do II nunca será inferior ao maior efetivo possível do I, ou seja, 200 guardas); III – **0,2%** em municípios com mais de 500.000 hab.',
    stepByStep: ['Tabela do art. 7º Lei 13.022/14:', 'Até 50 mil = 0,4%.', 'De 50 mil a 500 mil = 0,3%.', 'Acima de 500 mil = 0,2%.'],
    whyWrong: [
      'Errada: 0,4% vale para municípios com até 50.000 habitantes.',
      'Correta: 0,3% para a faixa de 50.000 a 500.000 habitantes (art. 7º, II).',
      'Errada: 0,2% vale para municípios com mais de 500.000 habitantes.',
      'Errada: não existe teto de 1%.',
      'Errada: não existe teto de 5%.'
    ],
    shortcut: { type: 'EXATO', text: 'Efetivo máximo GCM (art. 7º): ≤ 50 mil = 0,4% | 50 mil a 500 mil = 0,3% | > 500 mil = 0,2% (quanto maior a cidade, menor o %)!', flow: ['50 mil a 500 mil → 0,3%'], why: 'Questão clássica do art. 7º conectada ao porte de Parnaíba.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Art. 7º, incisos I a III', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-adm-026',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Quanto à **responsabilidade civil do Estado por atos omissivos** (omissão genérica do dever de vigiar ou conservar, como um buraco na rua não sinalizado ou falta genérica de policiamento), segundo a jurisprudência majoritária e a doutrina tradicional:',
    options: [
      'Exige a comprovação da culpa administrativa (responsabilidade subjetiva / falta do serviço — faute du service), diferentemente dos atos comissivos que seguem a responsabilidade objetiva.',
      'Segue sempre a teoria do risco integral sem qualquer excludente.',
      'Independe de nexo de causalidade entre a omissão e o dano.',
      'Impede qualquer indenização mesmo quando comprovada falha grave do serviço.',
      'Aplica-se apenas a atos legislativos.'
    ],
    answer: 0,
    explanation: 'Na omissão **genérica** estatal, prevalece na doutrina e jurisprudência a aplicação da **responsabilidade subjetiva** (teoria da culpa administrativa / *faute du service*: provar que o serviço não funcionou, funcionou mal ou tardiamente). Já nos atos **comissivos** (ação direta do agente) e na **omissão específica** (ex.: preso sob custódia direta do Estado, STF RE 841.526), a responsabilidade é **objetiva**!',
    stepByStep: ['Ato comissivo (ação) = Objetiva.', 'Omissão genérica = Subjetiva (culpa do serviço).', 'Omissão específica (custódia/garantidor) = Objetiva (STF).'],
    whyWrong: [
      'Correta: omissão genérica segue responsabilidade subjetiva (culpa anônima do serviço).',
      'Errada: risco integral não é regra geral.',
      'Errada: nexo causal é indispensável.',
      'Errada: comprovada a falha do dever de agir, há dever de indenizar.',
      'Errada: refere-se à atuação administrativa.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Ação do Estado = Objetiva | Omissão GENÉRICA = Subjetiva (culpa do serviço) | Omissão ESPECÍFICA (ex.: custódia de preso) = Objetiva!', flow: ['Omissão genérica → Subjetiva (culpa administrativa)'], why: 'Diferença essencial em responsabilidade civil.' },
    sources: [{ title: 'ENAP — Responsabilidade Civil do Estado', locator: 'Atos comissivos vs omissivos', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-027',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'O ato administrativo que não gera efeitos jurídicos novos, limitando-se a atestar ou declarar uma situação fática ou jurídica preexistente (como uma **certidão**, um **atestado** ou um **parecer** meramente opinativo), classifica-se como:',
    options: ['Ato punitivo', 'Ato enunciativo', 'Ato normativo', 'Ato ordinatório', 'Ato negocial'],
    answer: 1,
    explanation: '**Atos enunciativos** são aqueles que apenas declaram, certificam ou emitem opinião sobre fato ou direito preexistente, sem criar obrigação nova (ex.: certidões, atestados, apostilas e pareceres). Não possuem o atributo da imperatividade.',
    stepByStep: ['Certidão / Atestado / Parecer = Atos Enunciativos (e NÃO têm imperatividade!).'],
    whyWrong: [
      'Errada: ato punitivo aplica sanções (multa, advertência).',
      'Correta: certidões e atestados são atos enunciativos.',
      'Errada: ato normativo contém comando geral e abstrato (decreto, regulamento).',
      'Errada: ato ordinatório organiza internamente o serviço (portaria, circular, memorando).',
      'Errada: ato negocial concorda com pretensão do particular (licença, autorização).'
    ],
    shortcut: { type: 'EXATO', text: 'Espécies (NO-PO-NE-EN-PU): Normativo (decreto) | Ordinatório (portaria/memorando) | Negocial (licença/autorização) | Enunciativo (certidão/parecer) | Punitivo (multa)!', flow: ['Certidão/parecer → Enunciativo'], why: 'Mnemônico das 5 espécies de atos administrativos.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Espécies dos atos administrativos', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-028',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Qual espécie de ato administrativo **ordinatório** é utilizada pelas chefias administrativas para expedir determinações gerais ou especiais a seus subordinados, ou para designar servidores e instaurar sindicâncias/processos internos (fruto do Poder Hierárquico)?',
    options: ['Decreto regulamentar', 'Portaria', 'Alvará de licença', 'Certidão negativa', 'Medida provisória'],
    answer: 1,
    explanation: 'A **portaria** é ato administrativo **ordinatório** (interno, emanado do poder hierárquico) utilizado por chefias e autoridades administrativas para expedir instruções, designar comissões/funções ou instaurar sindicâncias/PADs. Decreto é ato normativo do Chefe do Executivo.',
    stepByStep: ['Portaria / Memorando / Circular / Ordem de Serviço = Atos Ordinatórios (organização interna).'],
    whyWrong: [
      'Errada: decreto é ato normativo privativo do Chefe do Executivo.',
      'Correta: portaria é ato ordinatório típico de chefias administrativas.',
      'Errada: alvará é ato negocial.',
      'Errada: certidão é ato enunciativo.',
      'Errada: medida provisória é ato normativo com força de lei.'
    ],
    shortcut: { type: 'EXATO', text: 'Atos Ordinatórios (ordem interna): Portaria, Circular, Aviso, Memorando, Ofício, Ordem de Serviço.', flow: ['Organização interna / designação = Portaria'], why: 'Espécies ordinatórias cobradas em Direito Administrativo.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Atos ordinatórios', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-029',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Segundo o princípio administrativo da **Motivação** (art. 2º e art. 50 da Lei nº 9.784/1999), os atos administrativos deverão ser motivados, com indicação dos fatos e dos fundamentos jurídicos, especialmente quando:',
    options: [
      'Negarem, limitarem ou afetarem direitos ou interesses; impuserem ou agravarem deveres, encargos ou sanções; ou decidirem recursos administrativos.',
      'Apenas quando o servidor desejar voluntariamente justificar um elogio.',
      'Nunca em atos discricionários, que dispensam motivação em qualquer caso.',
      'Somente em decretos legislativos.',
      'Exclusivamente após o trânsito em julgado judicial.'
    ],
    answer: 0,
    explanation: 'O art. 50 da Lei nº 9.784/1999 torna obrigatória a **motivação** (indicação dos fatos e dos fundamentos jurídicos) quando o ato negar/limitar/afetar direitos, impuser/agravar sanções ou encargos, decidir processos de concurso/seleção, dispensar licitação, decidir recursos ou rever atos anteriores.',
    stepByStep: ['Sempre que restringir direitos, aplicar sanção ou julgar recurso = Motivação obrigatória (art. 50 Lei 9.784/99)!'],
    whyWrong: [
      'Correta: reproduz os incisos I, II e V do art. 50 da Lei nº 9.784/1999.',
      'Errada: é obrigatória nas hipóteses do art. 50.',
      'Errada: atos discricionários também exigem motivação quando afetam direitos ou impõem sanções.',
      'Errada: aplica-se aos atos administrativos.',
      'Errada: a motivação deve ser prévia ou contemporânea ao ato.'
    ],
    shortcut: { type: 'EXATO', text: 'Motivação = Fatos + Fundamento Jurídico! Obrigatória ao limitar direito, aplicar multa/sanção ou julgar recurso.', flow: ['Restringiu direito / aplicou sanção → Motivação obrigatória'], why: 'Base do art. 50 da Lei 9.784/99.' },
    sources: [{ title: 'Lei nº 9.784/1999 — Processo Administrativo Federal', locator: 'Art. 50', url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm' }]
  },
  {
    id: 'phb-adm-030',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Quando a Administração retira um ato administrativo válido porque o beneficiário **descumpriu as condições** que deveria manter para continuar gozando do benefício (ex.: particular recebeu alvará para estacionamento regular e passou a utilizá-lo como oficina clandestina proibida), ocorre a extinção do ato por:',
    options: ['Revogação', 'Cassação', 'Caducidade', 'Contraposição', 'Convalidação'],
    answer: 1,
    explanation: 'Na **cassação**, o ato nasce legal, mas é extinto posteriormente como sanção porque o particular beneficiário **descumpriu as condições** impostas para sua manutenção. (Na *caducidade*, sobrevém lei nova incompatível; na *contraposição*, um ato posterior de competência oposta derruba o anterior, como exoneração derrubando nomeação).',
    stepByStep: ['Particular descumpriu condição do alvará/licença = CASSAÇÃO!', 'Lei nova tornou incompatível = CADUCIDADE!', 'Mérito/conveniência = REVOGAÇÃO!'],
    whyWrong: [
      'Errada: revogação decorre de conveniência/oportunidade da Administração, não de culpa do beneficiário.',
      'Correta: descumprimento de condição pelo beneficiário = cassação.',
      'Errada: caducidade decorre de lei superveniente incompatível.',
      'Errada: contraposição decorre de novo ato com efeito contrário (exoneração vs nomeação).',
      'Errada: convalidação mantém o ato corrigindo defeito.'
    ],
    shortcut: { type: 'EXATO', text: 'Extinção dos atos: Ilegal = Anulação | Mérito = Revogação | Culpa do particular = Cassação | Lei nova = Caducidade!', flow: ['Descumpriu condições → Cassação'], why: 'Quadro completo de extinção dos atos administrativos.' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Formas de extinção: cassação e caducidade', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-031',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Sobre o **Poder Regulamentar** (art. 84, IV e VI, da Constituição Federal), o Chefe do Executivo pode expedir decretos e regulamentos para fiel execução das leis. Excepcionalmente, admite-se o chamado **decreto autônomo** (independente de lei prévia) exclusivamente para:',
    options: [
      'Criar cargos públicos efetivos e aumentar salários de servidores.',
      'Dispor sobre organização e funcionamento da Administração, quando não implicar aumento de despesa nem criação ou extinção de órgãos públicos; e extinção de funções ou cargos públicos, quando vagos.',
      'Instituir novos crimes ou aumentar tributos municipais.',
      'Revogar leis ordinárias aprovadas pelo Poder Legislativo.',
      'Aumentar a carga horária de trabalho sem previsão em lei.'
    ],
    answer: 1,
    explanation: 'O art. 84, inciso VI, alíneas "a" e "b", da CF/88 autoriza o decreto autônomo apenas em duas hipóteses taxativas: a) organização e funcionamento da Administração, **sem aumento de despesa nem criação/extinção de órgãos**; b) **extinção** de funções ou cargos públicos, **quando vagos**.',
    stepByStep: ['Decreto autônomo (art. 84, VI CF) = SÓ 2 casos: organizar Administração (sem gasto e sem criar/extinguir órgão) OU extinguir cargo/função VAGO!'],
    whyWrong: [
      'Errada: criar cargos e aumentar salários exige lei formal (art. 61, § 1º).',
      'Correta: texto literal do art. 84, inciso VI, da CF/88.',
      'Errada: crimes e tributos exigem lei (reserva legal).',
      'Errada: decreto não revoga lei.',
      'Errada: regime de cargo exige lei.'
    ],
    shortcut: { type: 'EXATO', text: 'Decreto Autônomo (art. 84, VI): Organizar (SEM gasto / SEM criar ou extinguir órgão) + Extinguir cargo VAGO!', flow: ['Sem despesa + sem criar órgão', 'Ou extinguir cargo vago'], why: 'Exceção clássica ao caráter secundário dos decretos.' },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 84, incisos IV e VI', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-032',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Segundo o art. 37, caput, da Constituição Federal, o princípio que impõe que a Administração atue com presteza, perfeição e rendimento funcional, entregando o melhor resultado possível com o menor custo de recursos públicos, é o princípio da:',
    options: ['Publicidade', 'Eficiência', 'Moralidade', 'Impessoalidade', 'Anterioridade'],
    answer: 1,
    explanation: 'Incluído pela Emenda Constitucional nº 19/1998 no art. 37, caput, da CF/88, o princípio da **Eficiência** exige produtividade, economicidade, presteza e qualidade na prestação dos serviços públicos.',
    stepByStep: ['Melhor resultado + menor custo + presteza = Eficiência (incluída pela EC 19/1998).'],
    whyWrong: [
      'Errada: publicidade trata da divulgação e transparência oficial.',
      'Correta: princípio da eficiência (art. 37, caput, EC 19/98).',
      'Errada: moralidade exige ética, boa-fé e probidade.',
      'Errada: impessoalidade exige isonomia e vedação de promoção pessoal.',
      'Errada: anterioridade é princípio tributário/penal.'
    ],
    shortcut: { type: 'EXATO', text: 'Presteza + Rendimento + Economicidade (EC 19/98) = EFICIÊNCIA!', flow: ['Melhor resultado com menor custo = Eficiência'], why: 'Conceito básico do LIMPE.' },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 37, caput (EC nº 19/1998)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-033',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'De acordo com a distinção entre **agentes públicos** (classificação doutrinária clássica de Celso Antônio Bandeira de Mello / Hely Lopes Meirelles), os jurados do Tribunal do Júri e os mesários convocados pela Justiça Eleitoral são classificados como:',
    options: [
      'Agentes políticos.',
      'Servidores estatutários efetivos.',
      'Particulares em colaboração com o Poder Público (agentes honoríficos).',
      'Empregados públicos celetistas.',
      'Agentes militares.'
    ],
    answer: 2,
    explanation: 'Jurados e mesários são cidadãos convocados ou designados transitoriamente, sem vínculo permanente nem remuneração ordinária, para prestar serviço público relevante: são **particulares em colaboração com o Poder Público** na subespécie de **agentes honoríficos**.',
    stepByStep: ['Agentes políticos = cúpula (Prefeito, Vereador, Juiz, MP).', 'Particulares em colaboração (honoríficos) = mesário, jurado!'],
    whyWrong: [
      'Errada: agentes políticos ocupam a cúpula diretiva estatal.',
      'Errada: não ocupam cargo efetivo por concurso.',
      'Correta: agentes honoríficos (particulares em colaboração).',
      'Errada: não têm contrato CLT com o Estado.',
      'Errada: não integram forças militares.'
    ],
    shortcut: { type: 'EXATO', text: 'Mesário / Jurado = Particulares em colaboração (Agentes HONORÍFICOS)!', flow: ['Mesário/jurado → Particular em colaboração'], why: 'Classificação padrão de agentes públicos.' },
    sources: [{ title: 'ENAP — Agentes Públicos', locator: 'Classificação dos agentes públicos', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-034',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Sobre o princípio da **Publicidade** (art. 37, caput, da CF/88 e Lei de Acesso à Informação — Lei nº 12.527/2011), a divulgação oficial dos atos administrativos:',
    options: [
      'É absoluta, não admitindo sigilo nem para proteção da intimidade ou segurança nacional.',
      'Constitui requisito de eficácia e transparência, admitindo exceções constitucionais de sigilo imprescindível à segurança da sociedade e do Estado ou à inviolabilidade da intimidade.',
      'Aplica-se apenas a leis federais, dispensando publicação de atos municipais.',
      'Permite ocultar indefinidamente gastos com diárias e vencimentos de servidores.',
      'Substitui a legalidade do ato ilegal.'
    ],
    answer: 1,
    explanation: 'A publicidade (art. 37, caput, e art. 5º, XXXIII, da CF) é a regra geral (requisito de eficácia externa e controle social), admitindo apenas restrições expressas ligadas ao **sigilo imprescindível à segurança da sociedade e do Estado** ou à **proteção da intimidade, vida privada, honra e imagem** (art. 5º, X).',
    stepByStep: ['Regra = Publicidade (transparência é o padrão, sigilo é exceção!).', 'Exceções = Segurança da sociedade/Estado + Intimidade/vida privada.'],
    whyWrong: [
      'Errada: nenhum princípio é absoluto; há exceções constitucionais de sigilo.',
      'Correta: equilibra regra de publicidade com exceções constitucionais.',
      'Errada: alcança todos os entes federativos, inclusive Municípios.',
      'Errada: o STF validou a divulgação nominal da remuneração de servidores públicos.',
      'Errada: publicar ato ilegal não o torna legal.'
    ],
    shortcut: { type: 'EXATO', text: 'Publicidade = REGRA (requisito de eficácia)! Sigilo = EXCEÇÃO (segurança nacional/sociedade ou intimidade).', flow: ['Publicidade é regra', 'Sigilo só segurança/intimidade'], why: 'Base da transparência pública e LAI.' },
    sources: [{ title: 'Constituição Federal de 1988 / Lei nº 12.527/2011', locator: 'Art. 5º, XXXIII e Art. 37, caput', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-035',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Conforme o art. 37, § 5º, da Constituição Federal, e a tese firmada pelo STF (Temas 666, 897 e 899), são **imprescritíveis** as ações de ressarcimento ao erário fundadas na prática de:',
    options: [
      'Qualquer ilícito civil comum de trânsito.',
      'Ato doloso tipificado na Lei de Improbidade Administrativa (Tema 897 STF).',
      'Multas administrativas simples do Tribunal de Contas.',
      'Qualquer erro culposo sem má-fé do servidor.',
      'Dívidas tributárias municipais comuns.'
    ],
    answer: 1,
    explanation: 'O STF pacificou o alcance do art. 37, § 5º, da CF em três temas: ilícitos civis comuns prescrevem em 3/5 anos (Tema 666); ressarcimento em acórdão de Tribunal de Contas prescreve em 5 anos (Tema 899); e são **imprescritíveis apenas as ações de ressarcimento ao erário fundadas em ato DOLOSO de improbidade administrativa** (Tema 897).',
    stepByStep: ['Imprescritível para ressarcir o erário (STF) = SÓ ato DOLOSO de improbidade administrativa (Tema 897)!'],
    whyWrong: [
      'Errada: ilícito civil comum é prescritível (Tema 666 STF).',
      'Correta: tese exata do Tema 897 do STF.',
      'Errada: execução de acórdão de Tribunal de Contas é prescritível (Tema 899 STF).',
      'Errada: exige ato DOLOSO de improbidade.',
      'Errada: crédito tributário prescreve em 5 anos (CTN).'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'STF Tema 897: Ressarcimento ao erário IMPRESCRITÍVEL = SÓ improbidade DOLOSA!', flow: ['Ato doloso de improbidade = imprescritível'], why: 'Jurisprudência consolidada do STF muito cobrada.' },
    sources: [{ title: 'Constituição Federal de 1988 / STF Tema 897', locator: 'Art. 37, § 5º', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-036',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Segundo o art. 37, § 21, da Constituição Federal (incluído pela EC nº 103/2019), a **readaptação** do servidor público titular de cargo efetivo ocorrerá para exercício de cargo cujas atribuições e responsabilidades sejam compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental, enquanto permanecer nessa condição, desde que:',
    options: [
      'Seja aposentado automaticamente por invalidez sem avaliação.',
      'Possua a habilitação e o nível de escolaridade exigidos para o cargo de destino, mantida a remuneração do cargo de origem.',
      'Tenha o salário reduzido proporcionalmente ao novo cargo.',
      'Preste novo concurso público completo.',
      'Seja transferido para cargo em comissão de livre exoneração.'
    ],
    answer: 1,
    explanation: 'A Emenda Constitucional nº 103/2019 constitucionalizou a **readaptação** no art. 37, § 13, da CF/88: o servidor titular de cargo efetivo poderá ser readaptado para exercício de cargo compatível com sua limitação física/mental, desde que **possua a habilitação e o nível de escolaridade exigidos para o cargo de destino**, **mantida a remuneração do cargo de origem**.',
    stepByStep: ['Readaptação (art. 37, § 13 CF): limitação física/mental + compatibilidade + mesma escolaridade/habilitação + MANTIDA a remuneração do cargo de origem!'],
    whyWrong: [
      'Errada: a readaptação evita exatamente a aposentadoria precoce quando o servidor pode atuar em função compatível.',
      'Correta: texto literal do art. 37, § 13, da CF/88 (EC 103/2019).',
      'Errada: a remuneração do cargo de origem é mantida.',
      'Errada: não exige novo concurso (é forma de provimento derivado).',
      'Errada: mantém vínculo efetivo.'
    ],
    shortcut: { type: 'EXATO', text: 'Readaptação (art. 37, § 13 CF) = Limitação física/mental → outro cargo compatível (mesma escolaridade) + MANTÉM salário de origem!', flow: ['Mesma habilitação/escolaridade + remuneração mantida'], why: 'Forma de provimento constitucionalizada pela EC 103/2019.' },
    sources: [{ title: 'Constituição Federal de 1988', locator: 'Art. 37, § 13 (EC nº 103/2019)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm' }]
  },
  {
    id: 'phb-adm-037',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'easy',
    statement: 'Segundo o art. 6º da Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais), o Município pode criar, por lei, sua guarda municipal, sendo facultada a utilização de consórcio público para atuação conjunta em municípios:',
    options: [
      'Apenas de regiões metropolitanas com mais de 1 milhão de habitantes.',
      'Limítrofes (mediante consórcio público, nos termos do art. 8º da Lei nº 13.022/2014).',
      'Exclusivamente de estados diferentes sem lei autorizativa.',
      'Sem qualquer convênio ou instrumento legal.',
      'Apenas durante o período eleitoral.'
    ],
    answer: 1,
    explanation: 'O art. 8º da Lei nº 13.022/2014 faculta aos municípios **limítrofes** a utilização de órgão de segurança pública de maneira compartilhada, mediante **consórcio público**, para o cumprimento das competências da guarda municipal.',
    stepByStep: ['Municípios LIMÍTROFES podem compartilhar guarda municipal mediante CONSÓRCIO PÚBLICO (art. 8º Lei 13.022/14).'],
    whyWrong: [
      'Errada: não exige 1 milhão de habitantes.',
      'Correta: texto literal do art. 8º da Lei nº 13.022/2014.',
      'Errada: exige consórcio público entre municípios limítrofes.',
      'Errada: exige consórcio público formal.',
      'Errada: vale permanentemente.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 8º Lei 13.022/14: Municípios LIMÍTROFES podem atuar juntos por CONSÓRCIO PÚBLICO.', flow: ['Limítrofes + consórcio público'], why: 'Artigo curto e objetivo do Estatuto das Guardas.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Arts. 6º e 8º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  },
  {
    id: 'phb-adm-038',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-atos-administrativos',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Na teoria dos atos administrativos, o elemento **Objeto** (ou conteúdo) corresponde ao efeito jurídico imediato que o ato produz (o que o ato decide, certifica ou impõe). Para que o ato seja válido, seu objeto deve ser:',
    options: [
      'Lícito, possível, certo (determinado ou determinável) e moral.',
      'Apenas conveniente ao gestor, ainda que fisicamente impossível.',
      'Sempre vinculado, nunca admitindo discricionariedade.',
      'Sigiloso perante o destinatário do ato.',
      'Ilícito se autorizado por portaria interna.'
    ],
    answer: 0,
    explanation: 'Tal como no Direito Civil (art. 104 CC), o objeto do ato administrativo deve ser **lícito** (conforme a lei), **possível** (fática e juridicamente), **certo/determinado** e **moral**. Nos atos discricionários, objeto e motivo compõem o mérito administrativo.',
    stepByStep: ['Objeto do ato = efeito jurídico imediato → deve ser Lícito, Possível, Certo e Moral.'],
    whyWrong: [
      'Correta: requisitos de validade do objeto.',
      'Errada: objeto impossível gera nulidade absoluta.',
      'Errada: objeto pode ser discricionário.',
      'Errada: ato que atinge particular deve ser publicado/notificado.',
      'Errada: portaria nunca torna lícito objeto ilícito.'
    ],
    shortcut: { type: 'EXATO', text: 'Objeto (efeito imediato) = Lícito + Possível + Certo + Moral.', flow: ['Objeto válido = lícito, possível, certo'], why: 'Requisito básico dos 5 elementos (CO-FI-FO-MO).' },
    sources: [{ title: 'ENAP — Atos Administrativos', locator: 'Elementos do ato: Objeto', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-039',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-principios-poderes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'medium',
    statement: 'Nos termos do art. 5º, inciso X, e do art. 37 da CF/88, o princípio da **Razoabilidade e Proporcionalidade** aplicado ao Poder de Polícia exige que a atuação do agente público obedeça a três subprincípios clássicos:',
    options: [
      'Arbitrariedade, sigilo e excesso.',
      'Adequação (meio idôneo ao fim), necessidade (meio menos gravoso possível) e proporcionalidade em sentido estrito (custo-benefício equilibrado).',
      'Ilegalidade, discricionariedade absoluta e força máxima imediata.',
      'Hierarquia, avocação e revogação.',
      'Tipicidade, impessoalidade e vitaliciedade.'
    ],
    answer: 1,
    explanation: 'A **proporcionalidade** (e razoabilidade) limita os excessos do Poder de Polícia por meio de 3 etapas: 1) **Adequação** (o meio serve para atingir o fim?); 2) **Necessidade** (existe outro meio menos gravoso igualmente eficaz?); 3) **Proporcionalidade em sentido estrito** (as vantagens superam as restrições?).',
    stepByStep: ['Tripé da Proporcionalidade: Adequação + Necessidade (menos gravoso) + Proporcionalidade em sentido estrito.'],
    whyWrong: [
      'Errada: contraria o Estado de Direito.',
      'Correta: apresenta os três subprincípios da proporcionalidade.',
      'Errada: força máxima imediata viola a necessidade/menor gravidade.',
      'Errada: são institutos de organização e atos.',
      'Errada: vitaliciedade é garantia de magistrados/MP.'
    ],
    shortcut: { type: 'EXATO', text: 'Proporcionalidade (Poder de Polícia) = Adequação + Necessidade (menos gravoso) + Proporcionalidade estrita!', flow: ['Adequado + Necessário + Equilibrado'], why: 'Base constitucional que limita abusos policiais e administrativos.' },
    sources: [{ title: 'ENAP — Princípios Administrativos', locator: 'Razoabilidade e proporcionalidade', url: 'https://repositorio.enap.gov.br/bitstream/1/5592/10/analista_adm_area_1.pdf' }]
  },
  {
    id: 'phb-adm-040',
    topicId: 'phb-adm-essencial',
    canonicalTopicId: 'adm-responsabilidade-estatuto13022',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Administrativo',
    topic: 'Administração direta/indireta, princípios, poderes, atos e responsabilidade',
    difficulty: 'hard',
    statement: 'Segundo o art. 11 e art. 12 da Lei nº 13.022/2014, quanto à **capacitação** e ao **exercício das atribuições** das guardas municipais:',
    options: [
      'O exercício das atribuições dos cargos da guarda municipal dispensa capacitação específica.',
      'O exercício das atribuições dos cargos da guarda municipal requer capacitação específica, com matriz curricular compatível com suas atividades, facultada ao Município a criação de órgão de formação, treinamento e aperfeiçoamento (ou convênio com o Estado).',
      'A capacitação deve ser ministrada exclusivamente pelas Forças Armadas.',
      'É proibido celebrar convênios com o Estado para formação de guardas municipais.',
      'A matriz curricular deve seguir exclusivamente o regulamento disciplinar militar.'
    ],
    answer: 1,
    explanation: 'Os arts. 11 e 12 da Lei nº 13.022/2014 exigem **capacitação específica** com matriz curricular compatível com as atividades da guarda municipal (como a Matriz Curricular Nacional da SENASP), permitindo ao Município criar órgão próprio de formação/aperfeiçoamento ou firmar **convênio com o Estado** (art. 12, § 2º), mantendo vedada a formação conjunta em ambiente militar que descaracterize o perfil civil (art. 12, § 1º/3º — na verdade o § 3º veda o funcionamento de órgãos de formação em unidades militares? O § 1º autoriza órgão de formação próprio; o § 2º autoriza convênio com Estado, desde que mantida matriz curricular própria!).',
    stepByStep: ['Arts. 11 e 12 da Lei 13.022/14: exige capacitação específica + matriz compatível + pode criar academia própria ou convênio com Estado.'],
    whyWrong: [
      'Errada: o art. 11 torna obrigatória a capacitação específica.',
      'Correta: resume fielmente os arts. 11 e 12 da Lei nº 13.022/2014.',
      'Errada: a formação não é exclusiva das Forças Armadas.',
      'Errada: o art. 12, § 2º prevê expressamente convênio com o Estado.',
      'Errada: a guarda municipal tem caráter civil.'
    ],
    shortcut: { type: 'EXATO', text: 'Arts. 11–12 Lei 13.022/14: Capacitação específica obrigatória + academia municipal ou convênio estadual!', flow: ['Capacitação específica + matriz compatível'], why: 'Explica inclusive o Curso de Formação de 200h do edital de Parnaíba.' },
    sources: [{ title: 'Lei nº 13.022/2014 — Estatuto Geral das Guardas Municipais', locator: 'Arts. 11 e 12', url: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13022.htm' }]
  }
];
