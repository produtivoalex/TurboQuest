export const LOTE2_PENAL = [
  {
    id: 'phb-penal-010',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Conforme o art. 1º do Código Penal e o art. 5º, XXXIX, da Constituição Federal, não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal. Esse enunciado consagra os princípios da:',
    options: [
      'Insignificância e da fragmentariedade.',
      'Legalidade (reserva legal) e da anterioridade da lei penal.',
      'Extraterritorialidade e da analogia in malam partem.',
      'Responsabilidade objetiva e da presunção de culpa.',
      'Intranscendência e da ultratividade gravosa.'
    ],
    answer: 1,
    explanation: 'O art. 1º do CP ("Não há crime sem lei anterior que o defina. Não há pena sem prévia cominação legal.") consagra o princípio da **legalidade/reserva legal** (exige lei em sentido estrito, vedando medida provisória ou costume para criar crimes) e da **anterioridade** (a lei deve ser anterior ao fato praticado).',
    stepByStep: ['Sem lei = Reserva Legal/Legalidade.', 'Lei anterior/prévia = Anterioridade.'],
    whyWrong: [
      'Errada: insignificância exclui tipicidade material; fragmentariedade limita o Direito Penal aos bens mais relevantes.',
      'Correta: texto literal do art. 1º do Código Penal.',
      'Errada: analogia in malam partem (prejudicial ao réu) é proibida no Direito Penal.',
      'Errada: Direito Penal exige responsabilidade subjetiva (dolo ou culpa).',
      'Errada: ultratividade gravosa é proibida.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 1º CP: "Sem lei" (Reserva Legal) + "anterior / prévia" (Anterioridade). Medida Provisória NÃO cria crime!', flow: ['Art. 1º CP', 'Legalidade + Anterioridade'], why: 'Base constitucional e penal do art. 1º.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 1º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-011',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 5º, §§ 1º e 2º, do Código Penal (territorialidade), para os efeitos penais consideram-se como **extensão do território nacional**:',
    options: [
      'Apenas as embaixadas brasileiras no exterior.',
      'As embarcações e aeronaves brasileiras, de natureza pública ou a serviço do governo brasileiro onde quer que se encontrem, bem como as aeronaves e embarcações brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espaço aéreo correspondente ou em alto-mar.',
      'Exclusivamente navios militares ancorados em portos nacionais.',
      'Somente o mar territorial brasileiro até 12 milhas náuticas, excluindo aeronaves.',
      'Qualquer navio privado estrangeiro em alto-mar tripulado por um brasileiro.'
    ],
    answer: 1,
    explanation: 'O art. 5º, § 1º, do CP define o território nacional por extensão: **embarcações e aeronaves públicas/a serviço do governo brasileiro** (onde quer que estejam!) e **mercantes/privadas brasileiras** quando em **alto-mar ou espaço aéreo correspondente**. (Atenção: embaixadas NÃO são extensão do território nacional — apenas gozam de inviolabilidade diplomática!).',
    stepByStep: ['Navio/avião PÚBLICO brasileiro = território brasileiro em qualquer lugar do mundo.', 'Navio/avião PRIVADO brasileiro = território brasileiro em alto-mar / espaço aéreo correspondente.', 'Embaixadas NÃO são território brasileiro por extensão!'],
    whyWrong: [
      'Errada: pegadinha clássica — embaixadas são invioláveis, mas não extensão do território nacional.',
      'Correta: texto literal do art. 5º, § 1º, do Código Penal.',
      'Errada: inclui também aeronaves e embarcações privadas em alto-mar.',
      'Errada: inclui aeronaves públicas e privadas em espaço correspondente.',
      'Errada: navio privado estrangeiro em alto-mar segue a lei de sua bandeira.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Território por extensão (art. 5º, § 1º CP): Navio/Avião PÚBLICO (qualquer lugar) + Navio/Avião PRIVADO BR (alto-mar). Embaixada NÃO é extensão!', flow: ['Descarte "embaixadas"', 'Público: qualquer lugar | Privado: alto-mar'], why: 'Pegadinha mais cobrada sobre territorialidade penal.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 5º, §§ 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-012',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme o art. 14, inciso II e parágrafo único, do Código Penal, diz-se **tentado** o crime quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente. Salvo disposição em contrário, pune-se a tentativa com:',
    options: [
      'A mesma pena do crime consumado sem qualquer redução.',
      'A pena correspondente ao crime consumado, diminuída de um a dois terços.',
      'Apenas pena de multa, extinguindo a privativa de liberdade.',
      'A pena diminuída de metade em todos os casos.',
      'Isenção total de pena em virtude de não haver resultado.'
    ],
    answer: 1,
    explanation: 'Pelo art. 14, parágrafo único, do Código Penal, salvo disposição em contrário (como nos chamados crimes de atentado/empreendimento), pune-se a tentativa com a pena correspondente ao crime consumado, **diminuída de um a dois terços** (1/3 a 2/3, conforme a maior ou menor proximidade da consumação).',
    stepByStep: ['Tentativa = início da execução + não consumação por motivo ALHEIO à vontade.', 'Pena = consumado reduzido de 1/3 a 2/3 (art. 14, parágrafo único).'],
    whyWrong: [
      'Errada: há redução obrigatória de 1/3 a 2/3 como regra geral.',
      'Correta: texto literal do art. 14, parágrafo único, do CP.',
      'Errada: aplica-se a mesma espécie de pena reduzida.',
      'Errada: a fração legal é de um a dois terços, não metade fixa.',
      'Errada: a tentativa é punível.'
    ],
    shortcut: { type: 'EXATO', text: 'Tentativa (art. 14, § único CP): Pena do consumado reduzida de 1/3 a 2/3!', flow: ['Circunstância alheia à vontade', 'Reduz de 1/3 a 2/3'], why: 'Literalidade do art. 14.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 14, inciso II e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-013',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Um agente inicia a execução de um furto dentro de uma loja vazia e, sem que ninguém o perceba ou o interrompa, decide livremente abandonar a ação e ir embora sem levar nada. Conforme o art. 15 do Código Penal, configura-se:',
    options: [
      'Tentativa punível de furto.',
      'Desistência voluntária, respondendo o agente apenas pelos atos já praticados.',
      'Arrependimento posterior, com redução de 1/3 a 2/3 da pena.',
      'Crime impossível por ineficácia do meio.',
      'Furto consumado na modalidade privilegiada.'
    ],
    answer: 1,
    explanation: 'Pelo art. 15 do CP ("O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos atos já praticados"): como ele interrompeu os atos executórios **por vontade própria** (podendo prosseguir!), houve **desistência voluntária** ("ponte de ouro"), afastando a tentativa do crime pretendido.',
    stepByStep: ['Diferencie os institutos dos arts. 14, 15 e 16:', 'Queria continuar mas foi impedido (fator externo) = Tentativa (art. 14).', 'Podia continuar mas parou por vontade própria = Desistência Voluntária (art. 15).', 'Terminou os atos mas impediu o resultado antes da consumação = Arrependimento Eficaz (art. 15).', 'Consumou sem violência e reparou o dano até a denúncia = Arrependimento Posterior (art. 16).'],
    whyWrong: [
      'Errada: tentativa exige circunstância ALHEIA à vontade do agente.',
      'Correta: desistência voluntária — só responde pelos atos já praticados (ex.: se arrombou porta, responde por dano).',
      'Errada: arrependimento posterior (art. 16) ocorre APÓS a consumação do crime.',
      'Errada: a loja estava disponível e o meio era idôneo.',
      'Errada: não houve subtração consumada.'
    ],
    shortcut: { type: 'EXATO', text: 'Fórmula de Frank: Tentativa = "Quero, mas NÃO posso". Desistência Voluntária = "Posso continuar, mas NÃO quero" (só responde pelos atos já praticados)!', flow: ['Abandonou podendo continuar', 'Desistência voluntária (art. 15)'], why: 'A Fórmula de Frank resolve na hora tentativa vs desistência voluntária.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 14, 15 e 16', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-014',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 16 do Código Penal (**arrependimento posterior**), nos crimes cometidos **sem violência ou grave ameaça** à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente:',
    options: [
      'Extingue-se a punibilidade automaticamente.',
      'A pena será reduzida de um a dois terços.',
      'O agente responde apenas pelos atos preparatórios.',
      'Converte-se a pena privativa em advertência.',
      'Não gera qualquer redução de pena após a consumação.'
    ],
    answer: 1,
    explanation: 'O art. 16 do CP prevê o **arrependimento posterior** como causa obrigatória de diminuição de pena de **1/3 a 2/3** quando: 1) o crime foi cometido **sem violência ou grave ameaça à pessoa**; 2) houve reparação integral do dano ou restituição da coisa; 3) por ato voluntário do agente; 4) **até o recebimento da denúncia ou da queixa**.',
    stepByStep: ['Crime SEM violência/grave ameaça + reparou/restituiu voluntariamente ATÉ O RECEBIMENTO DA DENÚNCIA = Arrependimento Posterior (reduz pena de 1/3 a 2/3).'],
    whyWrong: [
      'Errada: no arrependimento posterior não extingue a punibilidade — reduz a pena de 1/3 a 2/3.',
      'Correta: texto literal do art. 16 do Código Penal.',
      'Errada: o crime já foi consumado; não afasta tipicidade.',
      'Errada: não há conversão automática em advertência.',
      'Errada: é causa obrigatória de redução de pena.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Arrependimento Posterior (art. 16 CP): Crime SEM violência/ameaça + reparação voluntária ATÉ o RECEBIMENTO da denúncia → Reduz pena de 1/3 a 2/3!', flow: ['Sem violência + até recebimento da denúncia', 'Reduz 1/3 a 2/3'], why: 'Atenção ao marco temporal: recebimento da denúncia (não oferecimento!).' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 16', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-015',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Nos termos do art. 17 do Código Penal (**crime impossível**), não se pune a tentativa quando:',
    options: [
      'A vítima reage e impede a fuga do assaltante.',
      'Por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime.',
      'O agente erra o alvo por falta de pontaria (erro na execução).',
      'O agente desiste voluntariamente antes do resultado.',
      'A polícia chega imediatamente após o início dos atos executórios.'
    ],
    answer: 1,
    explanation: 'O art. 17 do CP consagra o **crime impossível** (tentativa inidônea): não se pune a tentativa quando, por **ineficácia absoluta do meio** (ex.: tentar matar alguém com açúcar achando ser veneno, ou arma totalmente quebrada incapaz de disparar) ou por **absoluta impropriedade do objeto** (ex.: atirar em alguém que já estava morto há horas), é impossível consumar-se o crime.',
    stepByStep: ['Crime impossível (art. 17) = ineficácia ABSOLUTA do meio OU absoluta impropriedade do objeto.', 'Se a ineficácia for apenas relativa (ex.: sistema de alarme ou vigilância no local, Súmula 567 STJ), há tentativa punível!'],
    whyWrong: [
      'Errada: reação da vítima gera tentativa punível (circunstância alheia).',
      'Correta: texto literal do art. 17 do Código Penal.',
      'Errada: erro na execução (*aberratio ictus*, art. 73) não torna o crime impossível.',
      'Errada: desistência voluntária é art. 15.',
      'Errada: chegada da polícia é tentativa punível.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Crime impossível (art. 17) exige ineficácia/impropriedade ABSOLUTA! Câmera de segurança ou segurança na loja (Súmula 567 STJ) NÃO tornam o furto impossível!', flow: ['Absoluta ineficácia do meio / impropriedade do objeto'], why: 'A Súmula 567 do STJ complementa sempre esse tema.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 17', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-016',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo os arts. 26 a 28 do Código Penal (**imputabilidade penal**), sobre a **embriaguez** e a **emoção/paixão**, é CORRETO afirmar que:',
    options: [
      'A emoção e a paixão excluem sempre a imputabilidade penal.',
      'A embriaguez voluntária ou culposa, pelo álcool ou substância de efeitos análogos, exclui a imputabilidade penal.',
      'Não excluem a imputabilidade penal: a emoção ou a paixão, bem como a embriaguez, voluntária ou culposa, pelo álcool ou substância de efeitos análogos.',
      'Os menores de 18 anos são penalmente imputáveis pelo Código Penal em crimes hediondos.',
      'A embriaguez completa proveniente de caso fortuito ou força maior nunca isenta de pena.'
    ],
    answer: 2,
    explanation: 'Pelo art. 28 do CP, **NÃO excluem a imputabilidade penal**: I – a **emoção ou a paixão**; II – a **embriaguez, voluntária ou culposa**, pelo álcool ou substância de efeitos análogos (teoria da *actio libera in causa*). Só isenta de pena a embriaguez **completa** proveniente de **caso fortuito ou força maior** que retire inteiramente a capacidade de entender/querer (art. 28, § 1º).',
    stepByStep: ['Emoção / Paixão = NÃO excluem imputabilidade.', 'Embriaguez voluntária ou culposa = NÃO exclui (responde pelo crime!).', 'Embriaguez completa + caso fortuito/força maior = isenta de pena (§ 1º).'],
    whyWrong: [
      'Errada: emoção e paixão não excluem imputabilidade (art. 28, I).',
      'Errada: embriaguez voluntária/culposa não exclui imputabilidade (art. 28, II).',
      'Correta: texto fiel ao art. 28, incisos I e II, do Código Penal.',
      'Errada: menores de 18 anos são penalmente inimputáveis (art. 27 CP e art. 228 CF), sujeitos ao ECA.',
      'Errada: a embriaguez completa por caso fortuito ou força maior isenta de pena (art. 28, § 1º).'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 28 CP: Emoção, Paixão e Embriaguez voluntária/culposa NÃO isentam de pena! Só isenta embriaguez COMPLETA por caso fortuito/força maior.', flow: ['Art. 28, I e II CP', 'Não excluem imputabilidade'], why: 'Regra fundamental da culpabilidade no CP.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 27 e 28', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-017',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Nos termos do art. 22 do Código Penal, se o fato é cometido sob **coação moral irresistível** ou em **estrita obediência a ordem, não manifestamente ilegal, de superior hierárquico**:',
    options: [
      'Respondem igualmente o coator/autor da ordem e o subordinado executor.',
      'Só é punível o autor da coação ou da ordem (excluindo-se a culpabilidade do executor por inexigibilidade de conduta diversa).',
      'Não se pune nem o coator nem o executor.',
      'Exclui-se a ilicitude do fato para ambos.',
      'Aplica-se apenas se a ordem for manifestamente ilegal.'
    ],
    answer: 1,
    explanation: 'O art. 22 do CP trata de duas causas excludentes da **culpabilidade** (por inexigibilidade de conduta diversa): na coação **moral** irresistível e na obediência hierárquica a ordem **não manifestamente ilegal**, **só é punível o autor da coação ou da ordem**. (Atenção: se a coação for *física* irresistível, exclui a própria conduta/tipicidade; se a ordem for *manifestamente ilegal*, ambos respondem!).',
    stepByStep: ['Coação moral irresistível / ordem não manifestamente ilegal (art. 22) → exclui culpabilidade do executor → só pune o autor da coação/ordem!'],
    whyWrong: [
      'Errada: o subordinado executor não é punido se a ordem não era manifestamente ilegal.',
      'Correta: texto literal do art. 22 do Código Penal.',
      'Errada: o autor da coação ou da ordem responde pelo crime.',
      'Errada: são excludentes de culpabilidade, não de ilicitude.',
      'Errada: se a ordem for manifestamente ilegal, o subordinado também responde pelo crime.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Art. 22 CP: Coação MORAL irresistível ou ordem NÃO manifestamente ilegal → só pune quem mandou/coagiu! (Ordem manifestamente ilegal = os dois respondem!).', flow: ['Art. 22 CP', 'Só é punível o autor da coação/ordem'], why: 'Essencial para agentes públicos submetidos a hierarquia.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 22', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-018',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo os arts. 29 e 30 do Código Penal (**concurso de pessoas**), quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade, sendo que as **circunstâncias e condições de caráter pessoal** (como ser funcionário público no peculato):',
    options: [
      'Comunicam-se sempre aos coautores particulares, mesmo quando não elementares do crime.',
      'Não se comunicam, salvo quando elementares do crime.',
      'Nunca se comunicam em hipótese alguma, nem quando elementares do crime.',
      'Impedem qualquer punição de particular em concurso com servidor.',
      'Aumentam automaticamente a pena do partícipe em dobro.'
    ],
    answer: 1,
    explanation: 'Pelo art. 30 do CP, "não se comunicam as circunstâncias e as condições de caráter pessoal, **salvo quando elementares do crime**". Assim, se um particular auxilia um guarda municipal a praticar peculato (sabendo da condição funcional), a elementar "funcionário público" comunica-se ao particular, e ambos respondem por peculato! Já a reincidência (que não é elementar) não se comunica.',
    stepByStep: ['Regra (art. 30): condições pessoais NÃO se comunicam.', 'Exceção: QUANDO ELEMENTARES DO CRIME (ex.: ser funcionário público no peculato), comunicam-se se o coautor souber!'],
    whyWrong: [
      'Errada: só comunicam quando elementares do crime (ex.: reincidência ou menoridade não se comunicam).',
      'Correta: texto literal do art. 30 do Código Penal.',
      'Errada: quando elementares do crime, comunicam-se.',
      'Errada: particular pode responder por crime funcional em concurso com servidor.',
      'Errada: não há aumento automático em dobro.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 30 CP: Circunstâncias pessoais NÃO se comunicam, SALVO quando ELEMENTARES do crime (ex: particular + servidor no peculato = ambos peculato!).', flow: ['Salvo quando elementares do crime'], why: 'Regra fundamental do concurso de agentes.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 29 e 30', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-019',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Segundo o art. 121, § 2º, do Código Penal, é considerado **homicídio qualificado** (e hediondo) aquele praticado, EXCETO:',
    options: [
      'Mediante paga ou promessa de recompensa, ou por outro motivo torpe.',
      'Por motivo fútil.',
      'Com emprego de veneno, fogo, explosivo, asfixia, tortura ou outro meio insidioso ou cruel.',
      'Por motivo de relevante valor social ou moral, sob domínio de violenta emoção logo após injusta provocação da vítima.',
      'Para assegurar a execução, a ocultação, a impunidade ou vantagem de outro crime.'
    ],
    answer: 3,
    explanation: 'Agir por motivo de relevante valor social ou moral, ou sob o domínio de violenta emoção logo em seguida a injusta provocação da vítima, configura **homicídio privilegiado** (art. 121, § 1º — causa de diminuição de pena de 1/6 a 1/3, e NÃO qualificado!). Todas as outras hipóteses constam nos incisos I, II, III e V do § 2º.',
    stepByStep: ['Privilegiado (§ 1º): relevante valor social/moral ou violenta emoção logo após injusta provocação.', 'Qualificado (§ 2º): paga/torpe, fútil, meio cruel/traição, conexão, feminicídio, contra agente de segurança pública (§ 2º, VII), menor de 14 anos.'],
    whyWrong: [
      'Errada: motivo torpe / paga é qualificadora (§ 2º, I).',
      'Errada: motivo fútil é qualificadora (§ 2º, II).',
      'Errada: meio cruel/insidioso é qualificadora (§ 2º, III).',
      'Correta (exceção): configura homicídio PRIVILEGIADO (§ 1º), nunca qualificado.',
      'Errada: conexão teleológica/consequencial é qualificadora (§ 2º, V).'
    ],
    shortcut: { type: 'EXATO', text: 'Relevante valor social/moral ou violenta emoção após provocação = Homicídio PRIVILEGIADO (§ 1º, reduz 1/6 a 1/3 — NÃO é hediondo!).', flow: ['Comando pede EXCETO qualificado', 'Ache o privilegiado (§ 1º)'], why: 'Separação clássica entre § 1º e § 2º do art. 121.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 121, §§ 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-020',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme o art. 121, § 2º, inciso VII, do Código Penal, é **homicídio qualificado** aquele praticado contra autoridade ou agente descrito nos arts. 142 e 144 da Constituição Federal, integrantes do sistema prisional e da Força Nacional de Segurança Pública, **no exercício da função ou em decorrência dela**, ou contra seu cônjuge, companheiro ou parente consanguíneo até o _____ grau, em razão dessa condição:',
    options: ['Primeiro grau', 'Segundo grau', 'Terceiro grau', 'Quarto grau', 'Apenas cônjuge, excluídos parentes'],
    answer: 2,
    explanation: 'O art. 121, § 2º, inciso VII, do Código Penal (qualificadora funcional — crime hediondo) abrange o homicídio contra agentes de segurança pública (no exercício ou em razão da função) ou contra seu cônjuge, companheiro ou parente consanguíneo até **terceiro grau**, em razão dessa condição.',
    stepByStep: ['Qualificadora funcional (art. 121, § 2º, VII): agente + cônjuge/companheiro + parente CONSANGUÍNEO até 3º grau, em razão da função!'],
    whyWrong: [
      'Errada: o limite legal é terceiro grau.',
      'Errada: vai até terceiro grau (inclui tios e sobrinhos consanguíneos).',
      'Correta: texto literal do art. 121, § 2º, inciso VII, do CP.',
      'Errada: quarto grau (primos) fica fora.',
      'Errada: inclui parentes consanguíneos até terceiro grau.'
    ],
    shortcut: { type: 'EXATO', text: 'Homicídio funcional (art. 121, § 2º, VII) = Agente + Cônjuge/Companheiro + Parente CONSANGUÍNEO até 3º GRAU (em razão da função)!', flow: ['Consanguíneo até 3º grau'], why: 'Dispositivo ligado diretamente à proteção dos agentes de segurança.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 121, § 2º, inciso VII', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-021',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 135 do Código Penal (**omissão de socorro**), deixar de prestar assistência, quando possível fazê-lo sem risco pessoal, à criança abandonada ou extraviada, ou à pessoa inválida ou ferida, ao desamparo ou em grave e iminente perigo, ou não pedir, nesses casos, o socorro da autoridade pública:',
    options: [
      'Só configura crime se o agente causou a situação de perigo.',
      'É crime omissivo próprio que se consuma com a simples abstenção, podendo a pena ser aumentada de metade se da omissão resulta lesão corporal de natureza grave, e triplicada se resulta a morte.',
      'Configura apenas contravenção penal.',
      'Exige que o agente enfrente risco grave à própria vida para salvar terceiros.',
      'Não se aplica se o omitente for servidor público.'
    ],
    answer: 1,
    explanation: 'A omissão de socorro (art. 135 CP) é crime omissivo próprio praticado por quem **não** causou o perigo e deixa de socorrer (ou pedir socorro público) podendo fazê-lo **sem risco pessoal**. Pelo parágrafo único, a pena aumenta-se de **metade** se resulta lesão grave, e é **triplicada** se resulta morte.',
    stepByStep: ['Omissão de socorro (art. 135): "sem risco pessoal" + se não puder agir, pedir socorro à autoridade.', 'Majorantes (§ único): +1/2 (lesão grave) e 3x (morte).'],
    whyWrong: [
      'Errada: quem causou o perigo responde pelo resultado como garantidor (art. 13, § 2º, c), não pelo art. 135 puro.',
      'Correta: descreve o tipo penal e as causas de aumento do art. 135, parágrafo único.',
      'Errada: é crime do Código Penal (detenção 1 a 6 meses, ou multa).',
      'Errada: o tipo exige "quando possível fazê-lo sem risco pessoal".',
      'Errada: aplica-se a qualquer pessoa.'
    ],
    shortcut: { type: 'EXATO', text: 'Omissão de socorro (art. 135 CP): Agir sem risco pessoal (ou chamar autoridade). Lesão grave = +1/2 | Morte = Triplica!', flow: ['Art. 135 CP', 'Lesão grave = +1/2 | Morte = 3x'], why: 'Literalidade do art. 135 e parágrafo único.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 135, caput e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-022',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Segundo o art. 147 do Código Penal, **ameaçar** alguém, por palavra, escrito ou gesto, ou qualquer outro meio simbólico, de causar-lhe mal injusto e grave:',
    options: [
      'Procede-se mediante ação penal pública incondicionada.',
      'Somente se procede mediante representação da vítima.',
      'Só se configura se a ameaça for feita por escrito em documento registrado.',
      'Exige emprego de arma de fogo real.',
      'É fato atípico quando feita por gesto.'
    ],
    answer: 1,
    explanation: 'O crime de **ameaça** (art. 147 do CP) pode ser praticado por palavra, escrito, gesto ou meio simbólico (promessa de mal injusto e grave) e, pelo seu parágrafo único, **somente se procede mediante representação** do ofendido (ação penal pública condicionada à representação).',
    stepByStep: ['Ameaça (art. 147): mal injusto e grave (palavra, escrito, gesto ou símbolo) + Ação penal pública CONDICIONADA À REPRESENTAÇÃO.'],
    whyWrong: [
      'Errada: exige representação da vítima (parágrafo único).',
      'Correta: texto expresso do art. 147, parágrafo único, do CP.',
      'Errada: admite palavra, gesto ou qualquer meio simbólico.',
      'Errada: não exige arma de fogo.',
      'Errada: gesto é meio expressamente previsto no art. 147.'
    ],
    shortcut: { type: 'EXATO', text: 'Crime de Ameaça (art. 147 CP): Palavra, escrito, gesto ou símbolo + SÓ com REPRESENTAÇÃO da vítima!', flow: ['Art. 147, § único', 'Mediante representação'], why: 'Detalhe procedimental muito cobrado em ocorrências.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 147, caput e parágrafo único', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-023',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme o art. 150, § 3º, do Código Penal (**violação de domicílio**), NÃO constitui crime a entrada ou permanência em casa alheia ou em suas dependências:',
    options: [
      'Durante a noite, para realizar prisão sem flagrante por determinação administrativa.',
      'Durante o dia, com observância das formalidades legais, para efetuar prisão ou outra diligência; ou a qualquer hora do dia ou da noite, quando algum crime está sendo ali praticado ou na iminência de o ser.',
      'Em qualquer horário sem consentimento apenas para averiguação rotineira.',
      'Durante a noite por mandado judicial de busca simples.',
      'Em bares e restaurantes abertos ao público durante o funcionamento (que sequer são "casa" no conceito fechado, mas o § 3º trata exatamente da excludente legal!).'
    ],
    answer: 1,
    explanation: 'O art. 150, § 3º, do CP harmoniza-se com o art. 5º, XI, da CF/88: não é crime entrar/permanecer durante o **dia**, com formalidades legais, para efetuar prisão/diligência, ou a **qualquer hora** quando algum crime está sendo ali praticado ou na iminência de o ser (além de desastre e socorro).',
    stepByStep: ['De dia = ordem judicial/formalidades legais.', 'Qualquer hora = flagrante delito / crime em prática ou iminência / desastre / socorro.'],
    whyWrong: [
      'Errada: mandado judicial/diligência sem flagrante só se cumpre durante o dia.',
      'Correta: texto literal do art. 150, § 3º, incisos I e II, do Código Penal.',
      'Errada: mera averiguação não autoriza violação de domicílio.',
      'Errada: ordem judicial não autoriza ingresso noturno.',
      'Errada: bares/restaurantes abertos ao público excluem-se do conceito de "casa" (§ 5º), não sendo a resposta do § 3º.'
    ],
    shortcut: { type: 'EXATO', text: 'Art. 150, § 3º CP = espelho do art. 5º, XI CF: Dia (diligência legal) | Qualquer hora (crime sendo praticado ou na iminência).', flow: ['Dia + formalidade legal', 'Qualquer hora + crime em curso/iminência'], why: 'Integração direta entre CP e CF/88.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 150, §§ 3º e 5º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-024',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo a Súmula 582 do STJ e o art. 157 do Código Penal, consuma-se o crime de **roubo** (assim como o furto pela jurisprudência dos tribunais superiores):',
    options: [
      'Apenas quando o assaltante consegue sair da cidade com o bem e ter posse mansa e pacífica por mais de 24 horas.',
      'Com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente e recuperação da coisa roubada, sendo prescindível a posse mansa e pacífica ou desvigiada.',
      'Somente após a venda do objeto a terceiro receptador.',
      'Apenas se houver lesão corporal grave na vítima.',
      'Quando o agente apenas anuncia o assalto antes de tocar no bem.'
    ],
    answer: 1,
    explanation: 'Tanto o STF quanto o STJ (Súmula 582) adotam a teoria da **apprehensio (ou amotio)**: o roubo (e o furto) consumam-se no momento em que o agente obtém a posse da coisa subtraída, mesmo que por breve instante e ainda que perseguido e preso logo depois — sendo **desnecessária a posse mansa, pacífica ou desvigiada**.',
    stepByStep: ['Teoria adotada por STF/STJ (Súmula 582): Inverteu a posse (pegou e saiu correndo) = CONSUMADO, mesmo que preso na esquina seguinte!'],
    whyWrong: [
      'Errada: posse mansa e pacífica NÃO é exigida.',
      'Correta: enunciado literal da Súmula 582 do STJ.',
      'Errada: consuma-se na subtração, não na venda.',
      'Errada: grave ameaça já basta, não exige lesão.',
      'Errada: sem apreensão/inversão da posse do bem, fica na tentativa.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Súmula 582 STJ (Teoria da Amotio): Pegou o bem com violência/ameaça e foi preso logo após em perseguição? ROUBO CONSUMADO! (Não exige posse mansa!).', flow: ['Inversão da posse = consumado', 'Prescindível posse mansa/desvigiada'], why: 'Súmula essencial para distinguir roubo consumado de tentado.' },
    sources: [{ title: 'Código Penal Brasileiro / STJ Súmula 582', locator: 'Art. 157 e Súmula 582 STJ', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-025',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Um agente empresta sua bicicleta a um colega por um dia, mas o colega, que tinha a **posse legítima inicial** do bem, recusa-se a devolvê-la e a vende como se fosse sua. Qual crime patrimonial o colega praticou?',
    options: [
      'Furto simples',
      'Roubo impróprio',
      'Apropriação indébita (art. 168 do Código Penal)',
      'Estelionato',
      'Extorsão'
    ],
    answer: 2,
    explanation: 'Na **apropriação indébita** (art. 168 CP), o agente já recebe a coisa móvel de forma **lícita** (empréstimo, depósito, aluguel) e, depois, inverte o ânimo passando a agir como dono (vendendo ou negando restituição). No furto há subtração inicial ilícita; no estelionato a fraude vem antes da entrega.',
    stepByStep: ['Posse inicial LÍCITA (emprestou) + recusa em devolver / venda posterior = Apropriação Indébita (art. 168).'],
    whyWrong: [
      'Errada: no furto não há entrega voluntária lícita prévia.',
      'Errada: não houve violência nem grave ameaça.',
      'Correta: definição exata da apropriação indébita (art. 168 CP).',
      'Errada: no estelionato o dolo/fraude é anterior para enganar a vítima a entregar.',
      'Errada: não houve coação.'
    ],
    shortcut: { type: 'EXATO', text: 'Recebeu lícito e não devolveu = Apropriação Indébita (168) | Enganou antes para receber = Estelionato (171) | Subtraiu sem permissão = Furto (155).', flow: ['Posse lícita prévia + virou dono', 'Apropriação Indébita'], why: 'Triângulo clássico dos crimes patrimoniais sem violência.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 168', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-026',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 171 do Código Penal, obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, **induzindo ou mantendo alguém em erro, mediante artifício, ardil, ou qualquer outro meio fraudulento**, configura o crime de:',
    options: [
      'Furto mediante fraude apenas em todos os casos.',
      'Estelionato.',
      'Apropriação indébita.',
      'Receptação qualificada.',
      'Concussão.'
    ],
    answer: 1,
    explanation: 'Induzir ou manter a vítima em erro mediante fraude para que **a própria vítima entregue** a vantagem ilícita voluntariamente (enganada) é o crime de **Estelionato** (art. 171 CP). (No furto mediante fraude, a fraude serve para distrair a vítima e o agente subtrai o bem sem ela querer entregar!).',
    stepByStep: ['Fraude para a VÍTIMA entregar o bem/Pix enganada = Estelionato (art. 171).', 'Fraude para distrair enquanto o agente PEGA escondido = Furto mediante fraude (art. 155, § 4º, II).'],
    whyWrong: [
      'Errada: quando a vítima entrega enganada, é estelionato.',
      'Correta: texto literal do art. 171, caput, do Código Penal.',
      'Errada: apropriação indébita não tem fraude inicial.',
      'Errada: receptação envolve produto de crime anterior.',
      'Errada: concussão é crime funcional com exigência.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Vítima entrega enganada = Estelionato (171). Agente distrai e pega sem ela dar = Furto mediante fraude (155, § 4º, II).', flow: ['Induzir em erro para obter vantagem', 'Estelionato'], why: 'Distinção clássica entre estelionato e furto com fraude.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 171', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-027',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Um comerciante adquire um lote de bicicletas sabendo que são produto de furto ocorrido na semana anterior, para revendê-las em sua loja. Nos termos do art. 180 do Código Penal, ele responde por:',
    options: [
      'Furto qualificado pelo concurso.',
      'Receptação (podendo ser qualificada no § 1º pelo exercício de atividade comercial).',
      'Favorecimento pessoal.',
      'Apropriação de coisa achada.',
      'Fato atípico se não participou do furto original.'
    ],
    answer: 1,
    explanation: 'Adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que sabe ser produto de crime, ou influir para que terceiro de boa-fé a adquira, é o crime de **Receptação** (art. 180 CP) — e quando praticado no exercício de **atividade comercial ou industrial**, incide a forma **qualificada** (§ 1º, reclusão de 3 a 8 anos).',
    stepByStep: ['Adquirir/ocultar/vender coisa sabendo (ou devendo saber no comércio) ser produto de crime = Receptação (art. 180).'],
    whyWrong: [
      'Errada: não participou da subtração anterior.',
      'Correta: receptação (com qualificadora comercial do art. 180, § 1º).',
      'Errada: favorecimento pessoal auxilia autor de crime a escapar da autoridade (art. 348).',
      'Errada: coisa achada refere-se a bem perdido (art. 169, parágrafo único, II).',
      'Errada: receptação é crime autônomo mesmo sem participação no crime anterior.'
    ],
    shortcut: { type: 'EXATO', text: 'Comprou/escondeu produto de crime (art. 180) = Receptação! Em loja/comércio (§ 1º) = Receptação Qualificada (3 a 8 anos).', flow: ['Produto de crime + comércio', 'Receptação (art. 180)'], why: 'Crime muito frequente em ocorrências patrimoniais.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 180, caput e § 1º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-028',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Segundo o art. 331 do Código Penal, **desacatar funcionário público no exercício da função ou em razão dela** (ofendendo, humilhando ou menosprezando sua dignidade funcional):',
    options: [
      'Não é mais crime no Brasil, tendo sido revogado pelo STF.',
      'Continua sendo crime tipificado no art. 331 do Código Penal (detenção de seis meses a dois anos, ou multa), conforme entendimento mantido pelo STF e STJ.',
      'Só se configura se houver agressão física.',
      'É crime apenas contra juízes e promotores.',
      'É punido apenas com multa administrativa de trânsito.'
    ],
    answer: 1,
    explanation: 'Tanto o STJ quanto o **STF** (ADPF 496) confirmaram que o crime de **desacato** (art. 331 do CP) foi recepcionado pela Constituição de 1988 e é compatível com a liberdade de expressão e com o Pacto de São José, punindo a ofensa/menosprezo direto ao funcionário público no exercício da função ou em razão dela.',
    stepByStep: ['Desacato (art. 331 CP) = É CRIME vigente (validado pelo STF na ADPF 496)!', 'Exige presença do funcionário ofendido no exercício da função ou em razão dela.'],
    whyWrong: [
      'Errada: pegadinha clássica — o STF julgou o art. 331 CONSTITUCIONAL (ADPF 496).',
      'Correta: continua crime vigente no art. 331 do CP.',
      'Errada: agressão física configura vias de fato/lesão ou resistência (se para impedir ato legal).',
      'Errada: protege qualquer funcionário público (inclusive guarda municipal!).',
      'Errada: é crime previsto no Código Penal.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Desacato (art. 331 CP) NÃO foi revogado! STF (ADPF 496) manteve como CRIME válido!', flow: ['ADPF 496 STF', 'Desacato segue crime vigente'], why: 'Tema altamente cobrado para Guardas Municipais.' },
    sources: [{ title: 'Código Penal Brasileiro / STF ADPF 496', locator: 'Art. 331 do CP', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-029',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Um particular comparece à delegacia e imputa falsamente a um guarda municipal a prática de crime de corrupção, **sabendo que o guarda é inocente**, dando causa à instauração de investigação administrativa e inquérito policial contra ele. Esse particular praticou o crime de:',
    options: [
      'Comunicação falsa de crime (art. 340 do CP).',
      'Denunciação caluniosa (art. 339 do CP).',
      'Calúnia simples contra a honra apenas (art. 138 do CP).',
      'Falso testemunho (art. 342 do CP).',
      'Desobediência (art. 330 do CP).'
    ],
    answer: 1,
    explanation: 'Dar causa à instauração de inquérito policial, procedimento investigatório criminal, processo judicial, processo administrativo disciplinar, inquérito civil ou ação de improbidade administrativa contra **alguém determinado**, imputando-lhe crime ou infração ético-disciplinar de que o **sabe inocente**, configura **Denunciação Caluniosa** (art. 339 CP, crime contra a Administração da Justiça). Já o art. 340 (comunicação falsa) ocorre quando não se aponta autor determinado (ex.: inventa um roubo sem acusar pessoa específica).',
    stepByStep: ['Inventou crime SEM acusar ninguém específico = Comunicação falsa de crime (art. 340).', 'Acusou PESSOA DETERMINADA que sabe inocente, gerando investigação/processo = Denunciação caluniosa (art. 339)!'],
    whyWrong: [
      'Errada: art. 340 não imputa o crime a pessoa determinada.',
      'Correta: imputação falsa a pessoa determinada gerando investigação/PAD = denunciação caluniosa (art. 339).',
      'Errada: quando provoca instauração de inquérito/PAD oficial, a calúnia é absorvida pelo crime mais grave de denunciação caluniosa.',
      'Errada: falso testemunho é mentir como testemunha/perito/intérprete.',
      'Errada: não houve descumprimento de ordem legal.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Inventou crime sem culpar ninguém = Comunicação Falsa (340). Culpou alguém inocente gerando inquérito/PAD = Denunciação Caluniosa (339)!', flow: ['Pessoa determinada + sabe inocente + gerou inquérito/PAD', 'Denunciação Caluniosa (339)'], why: 'Diferenciação clássica entre os arts. 339 e 340 do CP.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 339 e 340', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-030',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 320 do Código Penal, deixar o funcionário, **por indulgência** (pena, tolerância excessiva), de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente, configura o crime de:',
    options: [
      'Prevaricação',
      'Condescendência criminosa',
      'Corrupção passiva privilegiada',
      'Abandono de função',
      'Advocacia administrativa'
    ],
    answer: 1,
    explanation: 'O art. 320 do CP tipifica a **Condescendência Criminosa**: deixar o superior, por **indulgência** (dó/pena/compaixão), de responsabilizar subordinado que cometeu infração no exercício do cargo (ou não comunicar à autoridade competente). Se fosse por sentimento pessoal geral sem ser relação superior-subordinado/indulgência (ex.: amizade com motorista), seria prevaricação.',
    stepByStep: ['Superior + subordinado infrator + não puniu/comunicou por INDULGÊNCIA = Condescendência Criminosa (art. 320 CP).'],
    whyWrong: [
      'Errada: prevaricação (art. 319) é genérica por interesse ou sentimento pessoal.',
      'Correta: texto literal do art. 320 do Código Penal.',
      'Errada: corrupção passiva privilegiada (art. 317, § 2º) ocorre quando cede a pedido ou influência de outrem.',
      'Errada: abandono de função (art. 323) é abandonar cargo público fora dos casos permitidos.',
      'Errada: advocacia administrativa (art. 321) é patrocinar interesse privado.'
    ],
    shortcut: { type: 'EXATO', text: 'Chefe que passa pano no subordinado por INDULGÊNCIA (pena/dó) = Condescendência Criminosa (art. 320 CP)!', flow: ['"por indulgência" + subordinado', 'Condescendência criminosa'], why: 'A palavra "indulgência" identifica exclusivamente o art. 320.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 320', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-031',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Um agente público recebe de um amigo influente um pedido para agilizar irregularmente um processo administrativo e, **cedendo a pedido ou influência de outrem**, deixa de praticar ato de ofício com infração de dever funcional (sem pedir nem receber dinheiro). Nos termos do art. 317, § 2º, do Código Penal, esse agente pratica:',
    options: [
      'Prevaricação simples.',
      'Corrupção passiva privilegiada.',
      'Concussão.',
      'Excesso de exação.',
      'Peculato-desvio.'
    ],
    answer: 1,
    explanation: 'Pelo art. 317, § 2º, do CP: se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, **cedendo a pedido ou influência de outrem**, pratica **corrupção passiva privilegiada** (detenção de 3 meses a 1 ano, ou multa). Na prevaricação (art. 319), não há pedido de terceiro — o móvel nasce do próprio servidor.',
    stepByStep: ['Cedendo a PEDIDO ou INFLUÊNCIA de outra pessoa (sem vantagem financeira) = Corrupção Passiva Privilegiada (art. 317, § 2º).', 'Sem pedido de terceiro (interesse/sentimento próprio) = Prevaricação (art. 319).'],
    whyWrong: [
      'Errada: na prevaricação o servidor age por sentimento próprio espontâneo, sem pedido de terceiro.',
      'Correta: texto literal do art. 317, § 2º, do Código Penal.',
      'Errada: concussão exige imposição de vantagem indevida.',
      'Errada: excesso de exação (art. 316, § 1º) refere-se à cobrança indevida/vexatória de tributo.',
      'Errada: peculato-desvio envolve desvio de bem público.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Agente errou sem ganhar dinheiro: Por vontade própria = Prevaricação (319) | Cedendo a PEDIDO/INFLUÊNCIA de alguém = Corrupção Passiva Privilegiada (317, § 2º)!', flow: ['"cedendo a pedido ou influência"', 'Corrupção passiva privilegiada'], why: 'Uma das distinções mais refinadas e cobradas nos crimes funcionais.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 317, § 2º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-032',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 322 do Código Penal (**violência arbitrária** — dispositivo cuja vigência convive com a Lei de Abuso de Autoridade segundo o STJ/STF para situações específicas) e a **Lei nº 13.869/2019 (Lei de Abuso de Autoridade)**, para que se configure crime de abuso de autoridade na Lei nº 13.869/2019, é indispensável:',
    options: [
      'Que o agente atue por mera culpa leve ou erro técnico de interpretação jurídica.',
      'Que as condutas sejam praticadas pelo agente com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal (dolo específico).',
      'Que o autor seja exclusivamente policial militar ou federal, excluídos guardas municipais.',
      'Que haja condenação prévia no Tribunal de Contas.',
      'Que ocorra exclusivamente fora do horário de expediente.'
    ],
    answer: 1,
    explanation: 'O art. 1º, §§ 1º e 2º, da Lei nº 13.869/2019 exige **dolo específico**: finalidade específica de prejudicar outrem, beneficiar a si/terceiro, ou agir por mero capricho ou satisfação pessoal. A divergência na interpretação da lei ou na avaliação de fatos/provas **não** configura abuso de autoridade (§ 2º). E a lei alcança qualquer agente público (inclusive guardas municipais, art. 2º).',
    stepByStep: ['Abuso de Autoridade (Lei 13.869/2019): exige DOLO ESPECÍFICO (prejudicar, beneficiar ou capricho/satisfação pessoal).', 'Não existe abuso de autoridade culposo nem por mera divergência interpretativa!'],
    whyWrong: [
      'Errada: não existe abuso de autoridade culposo nem por divergência razoável de interpretação (art. 1º, § 2º).',
      'Correta: texto literal do art. 1º, § 1º, da Lei nº 13.869/2019.',
      'Errada: alcança qualquer agente público, servidor ou não (art. 2º).',
      'Errada: não há condição prévia de Tribunal de Contas.',
      'Errada: pratica-se no exercício das funções ou a pretexto de exercê-las.'
    ],
    shortcut: { type: 'EXATO', text: 'Lei 13.869/19 (Abuso de Autoridade): Exige DOLO ESPECÍFICO (prejudicar, beneficiar ou capricho/satisfação pessoal). Erro interpretativo ≠ crime!', flow: ['Art. 1º, § 1º Lei 13.869/19', 'Dolo específico'], why: 'Cláusula central da nova Lei de Abuso de Autoridade.' },
    sources: [{ title: 'Lei nº 13.869/2019 — Lei de Abuso de Autoridade', locator: 'Arts. 1º e 2º', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm' }]
  },
  {
    id: 'phb-penal-033',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Nos termos da Lei nº 13.869/2019 (art. 13), **constranger o preso ou o detento**, mediante violência, grave ameaça ou redução de sua capacidade de resistência, a **exibir-se ou ter seu corpo ou parte dele exibido à curiosidade pública** ou produzir prova contra si mesmo:',
    options: [
      'É permitido pela liberdade de imprensa durante operações policiais.',
      'Constitui crime de abuso de autoridade (detenção de 1 a 4 anos e multa, sem prejuízo da pena cominada à violência).',
      'Configura apenas infração disciplinar leve.',
      'É lícito desde que haja autorização do delegado.',
      'Só é crime se o preso for absolvido depois.'
    ],
    answer: 1,
    explanation: 'O art. 13 da Lei nº 13.869/2019 tipifica expressamente como crime de abuso de autoridade constranger preso ou detento, com violência/grave ameaça/redução da resistência, a exibir-se à curiosidade pública, submeter-se a situação vexatória ou produzir prova contra si mesmo.',
    stepByStep: ['Expor preso à curiosidade pública ou forçar autoincriminação mediante constrangimento = Crime do art. 13 da Lei 13.869/2019.'],
    whyWrong: [
      'Errada: é expressamente vedado pelo art. 13 da Lei 13.869/2019 e art. 5º, XLIX da CF.',
      'Correta: art. 13 da Lei de Abuso de Autoridade.',
      'Errada: é crime com detenção de 1 a 4 anos e multa.',
      'Errada: delegado não pode autorizar crime.',
      'Errada: independe do resultado futuro do processo.'
    ],
    shortcut: { type: 'EXATO', text: 'Exibir preso à curiosidade pública / forçar prova contra si (art. 13 Lei 13.869/19) = Crime de Abuso de Autoridade (1 a 4 anos).', flow: ['Art. 13 Lei 13.869/19', 'Abuso de autoridade'], why: 'Norma prática essencial para a conduta operacional da GCM.' },
    sources: [{ title: 'Lei nº 13.869/2019 — Lei de Abuso de Autoridade', locator: 'Art. 13', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm' }]
  },
  {
    id: 'phb-penal-034',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Segundo o art. 146 do Código Penal, constranger alguém, mediante violência ou grave ameaça, ou depois de lhe haver reduzido, por qualquer outro meio, a capacidade de resistência, **a não fazer o que a lei permite, ou a fazer o que ela não manda**, configura:',
    options: [
      'Ameaça simples.',
      'Constrangimento ilegal.',
      'Extorsão qualificada.',
      'Sequestro.',
      'Prevaricação.'
    ],
    answer: 1,
    explanation: 'Trata-se da definição literal do crime de **constrangimento ilegal** (art. 146 do Código Penal). (Se o constrangimento ilegal visasse vantagem econômica indevida, seria extorsão; se praticado por agente público com abuso funcional, pode configurar abuso de autoridade).',
    stepByStep: ['Obrigar alguém (por violência/ameaça) a fazer o que a lei não manda ou não fazer o que a lei permite (sem fim econômico) = Constrangimento Ilegal (art. 146).'],
    whyWrong: [
      'Errada: ameaça é apenas prometer mal injusto e grave, sem obrigar comportamento específico.',
      'Correta: texto literal do art. 146, caput, do Código Penal.',
      'Errada: extorsão exige intuito de vantagem econômica indevida.',
      'Errada: sequestro (art. 148) priva liberdade de locomoção.',
      'Errada: prevaricação é crime funcional.'
    ],
    shortcut: { type: 'EXATO', text: 'Constrangimento ilegal (art. 146 CP): Violência/ameaça → fazer o que a lei não manda / não fazer o que ela permite (sem fim econômico!).', flow: ['Sem vantagem econômica', 'Constrangimento ilegal'], why: 'Crime base contra a liberdade individual.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 146', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-035',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme o art. 155, § 1º e § 4º, do Código Penal, no crime de **furto**, o repouso noturno (praticado durante o período de descanso noturno) atua juridicamente como:',
    options: [
      'Qualificadora que eleva a pena base para 2 a 8 anos.',
      'Causa de aumento de pena (aumenta a pena em um terço).',
      'Causa de diminuição de pena.',
      'Excludente de tipicidade.',
      'Mera circunstância atenuante genérica.'
    ],
    answer: 1,
    explanation: 'Pelo art. 155, § 1º, do CP, "A pena aumenta-se de **um terço (1/3)**, se o crime é praticado durante o **repouso noturno**". É causa de aumento de pena (majorante), diferente das qualificadoras do § 4º (rompimento de obstáculo, abuso de confiança, escalada/destreza, chave falsa, concurso de duas ou mais pessoas — que têm pena de 2 a 8 anos).',
    stepByStep: ['§ 1º Repouso noturno = Causa de aumento (+1/3).', '§ 4º Escalada, chave falsa, rompimento de obstáculo, concurso de pessoas = Qualificadoras (2 a 8 anos).'],
    whyWrong: [
      'Errada: 2 a 8 anos são as qualificadoras do § 4º.',
      'Correta: repouso noturno aumenta a pena de 1/3 (§ 1º).',
      'Errada: furto privilegiado (§ 2º: primário + pequeno valor) é que diminui a pena.',
      'Errada: não exclui tipicidade.',
      'Errada: é causa específica de aumento na 3ª fase.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Furto durante o REPOUSO NOTURNO (art. 155, § 1º) = Aumenta a pena em 1/3 (majorante, NÃO é qualificadora)!', flow: ['Repouso noturno = +1/3'], why: 'Bancas adoram chamar repouso noturno de "qualificadora" para derrubar o aluno.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 155, §§ 1º, 2º e 4º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-036',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-pessoa-patrimonio',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Segundo o art. 157, § 2º e § 2º-A, do Código Penal, no crime de **roubo**, se a violência ou ameaça é exercida com emprego de **arma de fogo** (de uso permitido), a pena:',
    options: [
      'Aumenta-se de um terço até metade.',
      'Aumenta-se de 2/3 (dois terços).',
      'Aplica-se em dobro se for arma branca.',
      'Não sofre qualquer aumento se a arma estiver desmuniciada e não for periciada? (Atenção: o CP no § 2º-A prevê aumento de 2/3 para arma de fogo, e § 2º-B dobra a pena se arma de fogo de uso restrito ou proibido!).',
      'Reduz-se de metade.'
    ],
    answer: 1,
    explanation: 'Com o Pacote Anticrime (Lei nº 13.964/2019), o Código Penal escalonou o uso de armas no roubo: **arma branca** (§ 2º, VII) = aumenta de **1/3 até metade**; **arma de fogo** (§ 2º-A, I) = aumenta de **2/3**; **arma de fogo de uso restrito ou proibido** (§ 2º-B) = aplica-se a pena **em dobro**!',
    stepByStep: ['Arma BRANCA (§ 2º, VII) = +1/3 a 1/2.', 'Arma de FOGO comum (§ 2º-A, I) = +2/3.', 'Arma de fogo RESTRITA/PROIBIDA (§ 2º-B) = Dobro (2x)!'],
    whyWrong: [
      'Errada: 1/3 a 1/2 aplica-se ao emprego de arma branca (§ 2º, VII).',
      'Correta: emprego de arma de fogo aumenta a pena em 2/3 (art. 157, § 2º-A, I).',
      'Errada: o dobro aplica-se a arma de fogo de uso restrito ou proibido (§ 2º-B).',
      'Errada: comentário meta não responde diretamente ao percentual legal pedido.',
      'Errada: jamais reduz a pena.'
    ],
    shortcut: { type: 'EXATO', text: 'Escada de armas no Roubo (art. 157): Arma Branca = +1/3 a 1/2 | Arma de Fogo = +2/3 | Arma de Fogo Restrita/Proibida = DOBRO!', flow: ['Arma de fogo comum → +2/3'], why: 'Atualização importante do Pacote Anticrime.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 157, §§ 2º, 2º-A e 2º-B', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-037',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Conforme o art. 316, § 1º, do Código Penal, se o funcionário exige tributo ou contribuição social que **sabe ou deveria saber indevido**, ou, quando devido, emprega na cobrança meio vexatório ou gravoso que a lei não autoriza, comete o crime de:',
    options: [
      'Peculato mediante erro de outrem.',
      'Excesso de exação.',
      'Corrupção passiva.',
      'Prevaricação.',
      'Modificação não autorizada de sistema.'
    ],
    answer: 1,
    explanation: 'O art. 316, § 1º, do CP tipifica o **excesso de exação** (espécie ligada à concussão): exigir tributo ou contribuição social que sabe/deveria saber indevido, ou empregar na cobrança meio vexatório ou gravoso não autorizado em lei.',
    stepByStep: ['Exigir TRIBUTO indevido ou cobrar tributo com meio vexatório = Excesso de Exação (art. 316, § 1º).'],
    whyWrong: [
      'Errada: peculato mediante erro de outrem (art. 313) é apropriar-se de dinheiro/utilidade recebido por erro alheio.',
      'Correta: texto literal do art. 316, § 1º, do Código Penal.',
      'Errada: corrupção passiva envolve solicitação/recebimento de vantagem indevida.',
      'Errada: prevaricação é omissão/prática ilegal de ato por sentimento pessoal.',
      'Errada: refere-se a crime informático funcional (art. 313-B).'
    ],
    shortcut: { type: 'EXATO', text: 'Exigir TRIBUTO indevido ou cobrar tributo de forma vexatória = Excesso de Exação (art. 316, § 1º)!', flow: ['Tributo + indevido/vexatório', 'Excesso de exação'], why: 'Literalidade do § 1º do art. 316.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 316, § 1º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-038',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'medium',
    statement: 'Segundo o art. 325 do Código Penal, revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação, configura o crime de:',
    options: [
      'Violação de sigilo funcional.',
      'Inserção de dados falsos em sistema.',
      'Advocacia administrativa.',
      'Usurpação de função pública.',
      'Tráfico de influência.'
    ],
    answer: 0,
    explanation: 'O art. 325 do CP tipifica a **violação de sigilo funcional**: revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação (equiparando-se quem permite empréstimo de senha ou acesso indevido a sistemas restritos da Administração no § 1º).',
    stepByStep: ['Revelar segredo funcional conhecido pelo cargo = Violação de sigilo funcional (art. 325).'],
    whyWrong: [
      'Correta: texto literal do art. 325 do Código Penal.',
      'Errada: inserção de dados falsos é o art. 313-A (peculato eletrônico).',
      'Errada: advocacia administrativa é art. 321.',
      'Errada: usurpação de função pública é art. 328 (particular fingindo ser funcionário).',
      'Errada: tráfico de influência é art. 332 (particular cobrando vantagem para supostamente influir em agente).'
    ],
    shortcut: { type: 'EXATO', text: 'Vazou segredo do cargo ou emprestou senha do sistema restrito = Violação de Sigilo Funcional (art. 325 CP).', flow: ['Segredo em razão do cargo', 'Violação de sigilo funcional'], why: 'Crime funcional relevante para quem acessa sistemas policiais/trânsito.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 325, caput e § 1º', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-039',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-crimes-administracao',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'easy',
    statement: 'Um particular veste um uniforme improvisado e se passa por agente público municipal, praticando atos de fiscalização sem ter qualquer investidura no cargo. Nos termos do art. 328 do Código Penal, esse particular pratica:',
    options: [
      'Exercício funcional ilegalmente antecipado.',
      'Usurpação de função pública.',
      'Peculato por extensão.',
      'Condescendência criminosa.',
      'Resistência qualificada.'
    ],
    answer: 1,
    explanation: 'O art. 328 do CP pune a **usurpação de função pública**: "Usurpar o exercício de função pública" (praticar ato inerente a cargo público sem estar investido nele). Se o agente ainda aufere vantagem, a pena aumenta para reclusão de 2 a 5 anos e multa (parágrafo único).',
    stepByStep: ['Particular que NÃO é agente público pratica atos do cargo = Usurpação de função pública (art. 328).'],
    whyWrong: [
      'Errada: art. 324 refere-se ao servidor já nomeado que assume antes de preencher requisitos legais.',
      'Correta: particular exercendo função pública sem investidura = usurpação (art. 328).',
      'Errada: peculato exige funcionário público.',
      'Errada: condescendência exige superior funcional.',
      'Errada: resistência é oposição com violência.'
    ],
    shortcut: { type: 'EXATO', text: 'Falsário que NÃO é servidor e pratica atos do cargo = Usurpação de Função Pública (art. 328 CP).', flow: ['Particular pratica ato público', 'Usurpação de função pública'], why: 'Crime praticado por particular contra a Administração.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Art. 328', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  },
  {
    id: 'phb-penal-040',
    topicId: 'phb-penal-essencial',
    canonicalTopicId: 'penal-teoria-excludentes',
    roles: ['gcm-parnaiba'],
    subject: 'Direito Penal',
    topic: 'Aplicação da lei penal, excludentes e crimes funcionais/patrimoniais',
    difficulty: 'hard',
    statement: 'Quanto ao **erro sobre elementos do tipo** (art. 20 do Código Penal) e ao **erro sobre a ilicitude do fato** (art. 21 do Código Penal), assinale a afirmação CORRETA:',
    options: [
      'O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, mas permite a punição por crime culposo, se previsto em lei.',
      'O desconhecimento da lei é sempre escusa absoluta que isenta de pena.',
      'O erro de proibição inevitável exclui a tipicidade formal.',
      'O erro de tipo nunca exclui o dolo, mesmo quando inevitável.',
      'O erro de proibição evitável isenta integralmente de pena.'
    ],
    answer: 0,
    explanation: '1) **Erro de tipo** (art. 20 CP — erro sobre fato/elemento do tipo): exclui **sempre o dolo** (seja evitável ou inevitável!), mas permite punição por crime culposo se previsto em lei (quando evitável). 2) **Erro de proibição** (art. 21 CP — erro sobre a ilicitude do fato): se **inevitável**, isenta de pena (exclui culpabilidade); se **evitável**, diminui a pena de 1/6 a 1/3. E o mero desconhecimento da lei é inescusável (art. 21, caput).',
    stepByStep: ['Erro de TIPO (art. 20) → exclui DOLO (pune culpa se houver).', 'Erro de PROIBIÇÃO (art. 21) → inevitável isenta de pena (exclui culpabilidade); evitável reduz de 1/6 a 1/3.'],
    whyWrong: [
      'Correta: texto literal do art. 20, caput, do Código Penal.',
      'Errada: o desconhecimento da lei é inescusável (art. 21, caput).',
      'Errada: erro de proibição atinge a culpabilidade (potencial consciência da ilicitude), não a tipicidade.',
      'Errada: erro de tipo exclui sempre o dolo.',
      'Errada: erro de proibição evitável apenas reduz a pena de 1/6 a 1/3.'
    ],
    shortcut: { type: 'EXATO', text: 'Erro de TIPO (art. 20) = exclui DOLO! Erro de PROIBIÇÃO (art. 21): Inevitável = isenta | Evitável = reduz 1/6 a 1/3.', flow: ['Erro de tipo → exclui dolo', 'Permite culpa se prevista'], why: 'Literalidade do art. 20 do CP.' },
    sources: [{ title: 'Código Penal Brasileiro', locator: 'Arts. 20 e 21', url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm' }]
  }
];
