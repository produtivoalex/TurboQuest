export const LOTE2_PT_B = [
  {
    id: 'phb-pt-049',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a **colocação pronominal** (próclise, mesóclise ou ênclise) obedece rigorosamente à norma-padrão:',
    options: [
      'Me entregaram o relatório no final do expediente.',
      'Não entregaram-me o relatório até o momento.',
      'Sempre orientam-nos sobre os procedimentos de abordagem.',
      'Ninguém se ausentou do posto antes da rendição.',
      'Quando apresentou-se o novo comandante, todos aplaudiram.'
    ],
    answer: 3,
    explanation: 'Em D, o pronome indefinido **"Ninguém"** é palavra atrativa obrigatória de **próclise** ("Ninguém se ausentou"). Em A, é proibido iniciar frase com pronome átono ("Me entregaram"); em B, "Não" atrai próclise ("Não me entregaram"); em C, "Sempre" atrai próclise ("Sempre nos orientam"); em E, "Quando" atrai próclise ("Quando se apresentou").',
    stepByStep: ['Identifique palavras atrativas de próclise: negação (não/nunca), advérbios (sempre/hoje/já), pronomes indefinidos (ninguém/tudo), conjunções subordinativas (quando/se/que).', 'Nunca inicie oração com pronome oblíquo átono!'],
    whyWrong: [
      'Errada: não se inicia frase com pronome oblíquo átono ("Entregaram-me").',
      'Errada: palavra negativa "Não" exige próclise ("Não me entregaram").',
      'Errada: advérbio "Sempre" sem vírgula atrai próclise ("Sempre nos orientam").',
      'Correta: pronome indefinido "Ninguém" atrai corretamente o "se" antes do verbo.',
      'Errada: conjunção subordinativa "Quando" atrai próclise ("Quando se apresentou").'
    ],
    shortcut: { type: 'EXATO', text: 'Palavras atrativas (NÃO, SEMPRE, NINGUÉM, QUANDO, QUE) puxam o pronome para ANTES do verbo! E NUNCA comece frase com Me/Te/Se/Nos!', flow: ['Ache palavra atrativa ("Ninguém")', 'Próclise obrigatória'], why: 'Regras básicas de colocação pronominal.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Colocação pronominal', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-050',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a concordância verbal com **porcentagens** e **expressões numéricas** está CORRETA:',
    options: [
      'Um por cento dos candidatos faltou (ou faltaram) à etapa física, mas trinta por cento da turma compareceu (ou compareceram).',
      'Dez por cento dos inscritos desistiu, sendo impossível o plural.',
      'Cerca de vinte agentes chegou cedo ao local da prova.',
      'Um e meio por cento dos veículos apresentaram falhas mecânicas.',
      'Mais de um guarda se cumprimentou fraternalmente ao fim do turno (no sentido de reciprocidade).'
    ],
    answer: 0,
    explanation: 'Com porcentagem + determinante ("da turma" / "dos candidatos"), o verbo pode concordar com o número percentual (1% = singular; 30% = plural) **ou** com o substantivo especificador ("dos candidatos" = plural; "da turma" = singular). Em B, "desistiram"; em C, "chegaram"; em D, "um e meio" (< 2) leva ao singular ("apresentou"); em E, reciprocidade exige plural ("cumprimentaram-se").',
    stepByStep: ['1% dos candidatos → singular (com 1%) ou plural (com candidatos).', '30% da turma → plural (com 30%) ou singular (com turma).'],
    whyWrong: [
      'Correta: reconhece corretamente a dupla possibilidade com determinante.',
      'Errada: com "10%" e "dos inscritos" (ambos no plural), o verbo vai obrigatoriamente ao plural ("desistiram").',
      'Errada: "Cerca de vinte agentes" exige plural ("chegaram").',
      'Errada: números abaixo de 2 ("um e meio por cento") concordam no singular com o numeral ("apresentou") ou com o determinante se plural.',
      'Errada: "Mais de um" com ideia de RECIPROCIDADE exige plural ("se cumprimentaram").'
    ],
    shortcut: { type: 'ATENÇÃO', text: '"Mais de um" = Singular, SALVO se tiver reciprocidade ("se abraçaram") ou repetição ("Mais de um guarda, mais de um agente falaram").', flow: ['Porcentagem + especificador admite dupla concordância'], why: 'Caso clássico de concordância verbal avançada.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Concordância com porcentagens e numerais', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-051',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'easy',
    statement: 'Indique a opção em que a concordância do verbo **ser** indicando **horas, datas ou distâncias** está CORRETA:',
    options: [
      'São uma hora da tarde quando o plantão começa.',
      'É duas horas da madrugada na escala noturna.',
      'Hoje é dia quinze de dezembro, ou são quinze de dezembro.',
      'Da sede até a praça é cinco quilômetros.',
      'Já deu sete horas no relógio da guarita.'
    ],
    answer: 2,
    explanation: 'Em datas: **"Hoje é dia 15"** (concordando com a palavra "dia") ou **"Hoje são 15"** (concordando com o numeral plural). Em horas/distâncias, o verbo **ser** concorda com o numeral ("É uma hora", "São duas horas", "São cinco quilômetros"). Já o verbo **dar/bater/soar** concorda com as horas se não houver sujeito expresso ("Já deram sete horas") ou com "o relógio" se sujeito claro ("O relógio deu sete horas").',
    stepByStep: ['Data: "É dia 15" ou "São 15".', 'Hora/distância com SER: concorda com o número ("É 1h", "São 2h", "São 5 km").'],
    whyWrong: [
      'Errada: "É uma hora" (singular).',
      'Errada: "São duas horas" (plural).',
      'Correta: admite ambas as formas para datas.',
      'Errada: "São cinco quilômetros" (plural).',
      'Errada: sem sujeito "o relógio" (que está com preposição "no"), "Já deram sete horas".'
    ],
    shortcut: { type: 'EXATO', text: 'Horas com SER: "É 1h" / "São 2h". Datas: "É dia 10" / "São 10". Relógio preposicionado ("no relógio"): "Deram 7 horas"!', flow: ['É dia X / São X', 'Concordância do verbo ser'], why: 'Regras de concordância impessoal do verbo ser.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Concordância do verbo ser', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-052',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a concordância do sujeito composto **posposto** (depois do verbo) está correta segundo a norma-padrão:',
    options: [
      'Chegou à sede o comandante e os inspetores.',
      'Faltam apenas eu e você na escala.',
      'Não se admite mais falhas e atrasos no setor.',
      'Houveram discussões entre o motorista e o agente.',
      'Existia muitas dúvidas sobre o percurso.'
    ],
    answer: 0,
    explanation: 'Quando o sujeito composto vem **depois** do verbo, o verbo pode ir para o plural ("Chegaram o comandante e os inspetores") **ou** concordar por atração com o núcleo mais próximo ("Chegou o comandante e os inspetores"). Em B, "Faltamos"; em C, "admitem-se" (VTD + se); em D, "Houve"; em E, "Existiam".',
    stepByStep: ['Sujeito composto DEPOIS do verbo: concorda no plural OU com o primeiro núcleo ("Chegou o comandante...").'],
    whyWrong: [
      'Correta: concordância atrativa legítima com o núcleo mais próximo ("o comandante").',
      'Errada: "eu e você" = nós → "Faltamos".',
      'Errada: "falhas e atrasos" é sujeito paciente plural → "Não se admitem".',
      'Errada: "haver" existencial é impessoal → "Houve".',
      'Errada: "existir" concorda com "muitas dúvidas" → "Existiam".'
    ],
    shortcut: { type: 'EXATO', text: 'Sujeito composto ANTES do verbo = Plural obrigatório. Sujeito composto DEPOIS do verbo = Plural OU concorda com o mais próximo!', flow: ['Verbo antes do sujeito composto', 'Aceita atração pelo 1º núcleo'], why: 'Regra clássica de posição do sujeito composto.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Concordância com sujeito composto posposto', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-053',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a opção em que a regência dos verbos **esquecer** e **lembrar** está rigorosamente CORRETA:',
    options: [
      'O motorista esqueceu do documento em casa.',
      'O agente lembrou-se o número da placa rapidamente.',
      'O motorista esqueceu-se do documento em casa (ou esqueceu o documento).',
      'Não me esqueci o prazo de inscrição do concurso.',
      'Eles lembraram do artigo exato do CTB sem pronome.'
    ],
    answer: 2,
    explanation: 'Os verbos **esquecer** e **lembrar** obedecem a uma regra simétrica: **sem pronome** são VTD (não usam "de": *esqueceu o documento*); **com pronome** (*esquecer-se*, *lembrar-se*) são VTI e exigem a preposição **"de"** (*esqueceu-se do documento*).',
    stepByStep: ['Tem pronome (-se/-me)? Tem "DE"!', 'Não tem pronome? Não tem "DE"!'],
    whyWrong: [
      'Errada: sem pronome ("se"), não pode usar "do" ("esqueceu o documento").',
      'Errada: com pronome ("lembrou-se"), exige "do" ("lembrou-se do número").',
      'Correta: usa pronome + "do" (ou sem pronome e sem "do").',
      'Errada: com "me" ("me esqueci"), exige "do" ("do prazo").',
      'Errada: sem pronome, não pode usar "do" ("lembraram o artigo").'
    ],
    shortcut: { type: 'EXATO', text: 'Esquecer / Lembrar: Os dois juntos ou nenhum! (SE + DE: "esqueceu-SE DO") ou (sem os dois: "esqueceu O").', flow: ['Tem SE/ME? Exige DE', 'Sem pronome? Sem DE'], why: 'Uma das regras mais cobradas de regência verbal.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência de esquecer e lembrar', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-054',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a **regência verbal** do verbo **aspirar**, **pagar**, **perdoar** ou **custar** está em consonância com a norma-padrão:',
    options: [
      'O candidato aspira o cargo de Guarda Civil Municipal desde o ano passado.',
      'A prefeitura pagou os fornecedores dentro do prazo legal.',
      'Custou muito caro para os agentes concluírem o treinamento sob sol forte.',
      'O cidadão pagou ao motorista da ambulância ou pagou a multa ao município.',
      'Os alunos custaram a entender a diferença entre infração e crime.'
    ],
    answer: 3,
    explanation: '1) **Pagar / Perdoar**: coisa = VTD (*pagou a multa*), pessoa = VTI com "a" (*pagou ao motorista*). 2) **Aspirar** no sentido de almejar/desejar = VTI com "a" (*aspira ao cargo*). 3) **Custar** no sentido de ser difícil tem como sujeito a oração ("Custou aos agentes concluir..."), e nunca "Os alunos custaram a entender" nem "para os agentes concluírem".',
    stepByStep: ['Pagar/Perdoar: paga-se ALGO (VTD) A ALGUÉM (VTI).', 'Aspirar = almejar exige "A" (ao cargo).', 'Custar = ser difícil não tem pessoa como sujeito ("Custou-me entender").'],
    whyWrong: [
      'Errada: no sentido de almejar, "aspirar" exige preposição "a" → "aspira ao cargo".',
      'Errada: "fornecedores" é pessoa, exigindo preposição "a" → "pagou aos fornecedores".',
      'Errada: "custou aos agentes concluir", sem preposição "para" no sujeito oracional.',
      'Correta: aplica exatamente "pagou a alguém" e "pagou algo a alguém".',
      'Errada: "custar" (= ser difícil) não aceita pessoa como sujeito ("Custou aos alunos entender").'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Pagar/Perdoar: Coisa sem "a" (pagou a conta) | Pessoa com "a" (pagou ao médico). Aspirar (almejar) = "ao cargo".', flow: ['Pagou algo (VTD) a alguém (VTI)'], why: 'Regências clássicas da norma culta.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência de pagar, perdoar, aspirar e custar', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-055',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Indique a frase em que o uso do **ponto e vírgula (;)** está plenamente adequado segundo a norma-padrão:',
    options: [
      'Os agentes; chegaram cedo ao posto central.',
      'Uns guardas patrulham as praças; outros fiscalizam o trânsito urbano.',
      'O comandante pediu; que todos mantivessem a postura.',
      'A equipe levou; lanterna, apito, rádio e colete.',
      'Quando o sinal abrir; avance com cuidado.'
    ],
    answer: 1,
    explanation: 'O **ponto e vírgula (;)** é usado corretamente para separar orações coordenadas que já possuem contraste/paralelismo ou pausas internas (como em B: "Uns...; outros..."), além de separar itens enumerados e anteceder conjunções adversativas/conclusivas deslocadas. Nunca separa sujeito de verbo, verbo de complemento ou oração adverbial curta anteposta.',
    stepByStep: ['Separe orações coordenadas paralelas/contrastantes com ";" → letra B.'],
    whyWrong: [
      'Errada: separa sujeito de verbo.',
      'Correta: separa orações coordenadas paralelas/contrastivas.',
      'Errada: separa verbo do objeto direto oracional.',
      'Errada: antes de enumeração usa-se dois-pontos (:), não ponto e vírgula.',
      'Errada: oração subordinada adverbial temporal anteposta separa-se por vírgula (,).'
    ],
    shortcut: { type: 'EXATO', text: 'Ponto e vírgula (;) separa orações coordenadas longas/paralelas ("Uns fazem X; outros fazem Y") e itens de enumeração.', flow: ['Paralelismo coordenado → ;'], why: 'Emprego padrão do ponto e vírgula.' },
    sources: [{ title: 'Academia Brasileira de Letras — Pontuação', locator: 'Ponto e vírgula', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-056',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'easy',
    statement: 'Qual alternativa traz um par de palavras **homônimas homófonas** (mesma pronúncia, mas grafia e significado diferentes) empregado corretamente na frase?',
    options: [
      'A **sessão** de treinamento durou duas horas na **seção** de trânsito.',
      'O prefeito assinou o termo de **seção** do terreno para a **cessão** plenária.',
      'Houve **conserto** musical da banda municipal na praça e **concerto** da viatura na oficina.',
      'O agente pediu **licença** ao **acento** reservado com **assento** agudo.',
      'O **cheque** do banco foi preenchido após o **xeque** de segurança no sistema.'
    ],
    answer: 0,
    explanation: '**Sessão** = reunião, intervalo de tempo/evento ("sessão de treinamento"). **Seção** (ou secção) = divisão, departamento ("seção de trânsito"). **Cessão** = ato de ceder. Em C está invertido (*concerto* = música; *conserto* = reparo); em D está invertido (*assento* = cadeira; *acento* = sinal gráfico); em E *xeque* é lance do xadrez/risco (verificação é *cheque/checagem*).',
    stepByStep: ['Sessão (evento/tempo) | Seção (setor/parte) | Cessão (ceder).', 'Concerto (música) | Conserto (reparo).', 'Assento (banco) | Acento (sinal gráfico).'],
    whyWrong: [
      'Correta: sessão (período de treinamento) e seção (setor de trânsito).',
      'Errada: inverteu "cessão" (ato de ceder) com "sessão" (reunião plenária).',
      'Errada: inverteu "concerto" (música) com "conserto" (reparo mecânico).',
      'Errada: inverteu "assento" (lugar) com "acento" (agudo).',
      'Errada: verificação de segurança é "checagem" ou "cheque" conforme contexto, não "xeque".'
    ],
    shortcut: { type: 'EXATO', text: 'SeSSão = Tempo/Reunião | SeÇão = Setor | CeSSão = Ceder | ConCerto = Música (Coro) | ConSerto = Reparo.', flow: ['Sessão = evento', 'Seção = setor'], why: 'Os pares homófonos mais cobrados em concursos.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Homônimos homófonos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-057',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Na frase "Os condutores **desatentos** avançaram a faixa e **infringiram** a lei", um sinônimo contextual adequado para "infringiram" e um antônimo para "desatentos" são, respectivamente:',
    options: [
      'Respeitaram / distraídos.',
      'Transgrediram / vigilantes.',
      'Infligiram / dispersos.',
      'Cumpriram / atentos.',
      'Acataram / cuidadosos.'
    ],
    answer: 1,
    explanation: '**Infringir** significa violar, desrespeitar, **transgredir** (sinônimo). O antônimo de **desatentos** (distraídos) é **vigilantes** / atentos.',
    stepByStep: ['Sinônimo de infringir = transgredir/violar.', 'Antônimo de desatentos = vigilantes/atentos.'],
    whyWrong: [
      'Errada: "respeitaram" é antônimo de infringir, e "distraídos" é sinônimo de desatentos.',
      'Correta: transgrediram (sinônimo) e vigilantes (antônimo).',
      'Errada: "infligir" significa aplicar pena (não é sinônimo de infringir).',
      'Errada: "cumpriram" é antônimo.',
      'Errada: "acataram" é antônimo.'
    ],
    shortcut: { type: 'EXATO', text: 'Cheque a ordem pedida: 1º sinônimo (infringir = transgredir), 2º antônimo (desatentos ≠ vigilantes).', flow: ['Sinônimo de infringir = transgredir', 'Antônimo de desatento = vigilante'], why: 'Atenção à ordem sinônimo/antônimo no comando.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Sinônimos e antônimos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-058',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a **vírgula** é obrigatória para isolar o **vocativo**:',
    options: [
      'Parnaíba, cidade litorânea do Piauí, destaca-se pelo Delta.',
      'Atenção, condutores, reduzam a velocidade perto da escola!',
      'Ontem à noite, a equipe realizou ronda no centro.',
      'Os guardas trouxeram lanternas, apitos, coletes e rádios.',
      'O agente agiu rápido, porém com cautela.'
    ],
    answer: 1,
    explanation: 'O **vocativo** é o termo usado para chamar ou interpelar o interlocutor ("condutores" em "Atenção, condutores, reduzam a velocidade!"), devendo vir sempre isolado por vírgula(s). Em A temos **aposto explicativo**; em C, adjunto adverbial deslocado; em D, enumeração; em E, oração adversativa.',
    stepByStep: ['Vocativo = chamamento direto ao ouvinte ("condutores", "senhores", "Maria").'],
    whyWrong: [
      'Errada: "cidade litorânea do Piauí" é aposto explicativo (explica Parnaíba, não chama ninguém).',
      'Correta: "condutores" é vocativo (chamamento direto aos motoristas).',
      'Errada: "Ontem à noite" é adjunto adverbial de tempo.',
      'Errada: enumeração de objetos diretos.',
      'Errada: vírgula antes de conjunção adversativa.'
    ],
    shortcut: { type: 'EXATO', text: 'Aposto = explica um termo ("Parnaíba, cidade litorânea,"). Vocativo = CHAMA alguém ("Atenção, condutores,").', flow: ['Chamamento = Vocativo'], why: 'Diferenciação clássica entre aposto e vocativo.' },
    sources: [{ title: 'INEP — Pontuação e Sintaxe', locator: 'Vocativo e aposto', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-059',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Na frase "O comando **não só** aprovou o novo plano, **mas também** elogiou a iniciativa", substituindo-se o verbo "aprovar" por "concordar" e mantendo-se o mesmo sentido lógico, qual reescrita respeita integralmente a **regência verbal**?',
    options: [
      'O comando não só concordou o novo plano, mas também elogiou a iniciativa.',
      'O comando não só concordou com o novo plano, mas também o elogiou (ou elogiou a iniciativa).',
      'O comando concordou e elogiou o novo plano.',
      'O comando não só concordou ao novo plano, mas também elogiou-lhe.',
      'O comando concordou-se do novo plano e elogiou-o.'
    ],
    answer: 1,
    explanation: 'Quem concorda, concorda **COM** algo (VTI com preposição "com"); quem elogia, elogia algo (VTD, sem preposição). Não se pode dar o mesmo complemento sem preposição a dois verbos de regências diferentes ("concordou e elogiou o plano" é erro de regência em C!).',
    stepByStep: ['Verifique a regência de cada verbo: concordar COM (VTI) + elogiar algo (VTD).', 'Como têm regências distintas, cada um deve receber seu complemento próprio (B).'],
    whyWrong: [
      'Errada: falta a preposição "com" após "concordou".',
      'Correta: respeita as duas regências ("concordou com..." e "elogiou...").',
      'Errada: erro clássico de juntar verbos de regências diferentes com um só complemento sem preposição.',
      'Errada: "concordar" não rege "a" e "elogiar" (VTD) não aceita "lhe".',
      'Errada: "concordar" não é pronominal nem rege "de".'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Nunca dê um único complemento a dois verbos de regências diferentes (ex: "Entrou e saiu DA sala" [errado] → "Entrou NA sala e saiu DELA"!).', flow: ['Concordar COM + Elogiar ALGO'], why: 'Erro de regência múltipla muito cobrado em nível médio/difícil.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência com múltiplos verbos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-060',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o verbo **haver** NÃO é impessoal e, portanto, **concorda no plural** com o sujeito:',
    options: [
      'Havia muitos candidatos na fila de inscrição.',
      'Os candidatos já haviam entregue toda a documentação exigida.',
      'Houve vários recursos após o gabarito preliminar.',
      'Deve haver boas oportunidades para os aprovados no cadastro de reserva.',
      'Há dois meses o edital começou a ser preparado.'
    ],
    answer: 1,
    explanation: 'O verbo **haver** só é impessoal (ficando no singular) quando significa **existir/ocorrer** ou indica **tempo decorrido**. Quando funciona como **verbo auxiliar** em tempos compostos (sinônimo de *ter*: "já haviam entregue" = "já tinham entregue"), ele é **pessoal** e concorda normalmente com o sujeito ("Os candidatos").',
    stepByStep: ['Teste trocar "haver" por TER: se virar "tinham entregue", é auxiliar pessoal → vai para o plural ("haviam")!'],
    whyWrong: [
      'Errada: "Havia" = existiam (impessoal, singular).',
      'Correta: "haviam entregue" = tinham entregue (auxiliar pessoal, plural).',
      'Errada: "Houve" = ocorreram (impessoal, singular).',
      'Errada: "Deve haver" = devem existir (impessoal, singular).',
      'Errada: "Há dois meses" = faz dois meses (impessoal, singular).'
    ],
    shortcut: { type: 'EXATO', text: 'Haver = Existir/Tempo → SINGULAR! Haver = Auxiliar (= TER, ex. "haviam chegado") → CONCORDA COM O SUJEITO!', flow: ['Troque por "tinham"', 'Auxiliar concorda no plural'], why: 'Exceção fundamental à impessoalidade de "haver".' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Haver como auxiliar vs impessoal', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-061',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'easy',
    statement: 'Na frase "Os guardas municipais **são responsáveis** pela vigilância preventiva dos prédios públicos", o verbo "ser" classifica-se como:',
    options: [
      'Verbo transitivo direto',
      'Verbo transitivo indireto',
      'Verbo de ligação (ligando sujeito ao predicativo do sujeito)',
      'Verbo intransitivo',
      'Verbo impessoal'
    ],
    answer: 2,
    explanation: 'O verbo **ser** liga o sujeito ("Os guardas municipais") a uma característica/atributo desse sujeito ("responsáveis pela vigilância..."), atuando como **verbo de ligação** com predicativo do sujeito (predicado nominal).',
    stepByStep: ['Verbos de estado (ser, estar, permanecer, continuar, parecer, ficar) + característica do sujeito = Verbo de Ligação.'],
    whyWrong: [
      'Errada: não há objeto direto.',
      'Errada: não há objeto indireto.',
      'Correta: liga sujeito ao predicativo "responsáveis".',
      'Errada: verbo de ligação não é intransitivo (exige predicativo).',
      'Errada: tem sujeito claro ("Os guardas municipais").'
    ],
    shortcut: { type: 'EXATO', text: 'Sujeito + Verbo de Estado (ser/estar/ficar/permanecer) + Adjetivo/Qualidade = Verbo de Ligação (Predicado Nominal).', flow: ['"são responsáveis" = estado/qualidade'], why: 'Análise sintática do predicado.' },
    sources: [{ title: 'INEP — Sintaxe da Oração', locator: 'Predicação verbal', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-062',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a palavra **"onde"** foi empregada de maneira **INCORRETA** e precisa ser substituída por "em que" ou "no qual":',
    options: [
      'A escola onde os guardas fazem a ronda matinal fica no bairro São Benedito.',
      'Visitamos o galpão onde ficam guardados os equipamentos de sinalização.',
      'O município onde nasci completou mais um aniversário em agosto.',
      'Vivemos uma época onde a prevenção digital é indispensável nas corporações.',
      'A avenida onde ocorreu o bloqueio já foi liberada.'
    ],
    answer: 3,
    explanation: '"Época" indica **tempo**, não lugar físico! Por isso, "uma época onde..." está errado; o correto é "uma época **em que** (ou **na qual**)". Nos itens A, B, C e E, "escola", "galpão", "município" e "avenida" são lugares físicos estáticos.',
    stepByStep: ['Cheque o antecedente de "onde": época = tempo (não é lugar físico) → erro em D!'],
    whyWrong: [
      'Errada: escola é lugar físico.',
      'Errada: galpão é lugar físico.',
      'Errada: município é lugar físico.',
      'Correta (uso incorreto apontado): "época" é tempo, exigindo "em que / na qual".',
      'Errada: avenida é lugar físico.'
    ],
    shortcut: { type: 'EXATO', text: 'Época / Momento / Ano / Lei / Relatório + "onde" = SEMPRE ERRADO! Use "em que".', flow: ['Época = tempo', 'Trocar por "em que"'], why: 'Reforça o filtro de lugar físico.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Emprego de onde', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-063',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Analisando a classificação do sujeito nas orações abaixo, assinale a única opção em que a frase apresenta **sujeito indeterminado**:',
    options: [
      'Choveu forte no litoral durante a madrugada.',
      'Precisa-se de novos rádios digitais para o patrulhamento.',
      'Publicaram-se os nomes dos aprovados no Diário Oficial.',
      'A equipe entregou os equipamentos ontem.',
      'Havia muitos turistas no Porto das Barcas.'
    ],
    answer: 1,
    explanation: 'Em B, temos verbo transitivo indireto (**Precisa-se DE...**) + partícula **"se"** atuando como **índice de indeterminação do sujeito** (não se sabe quem precisa; verbo travado no singular). Em A e E temos orações sem sujeito (verbos impessoais); em C, sujeito paciente ("os nomes dos aprovados"); em D, sujeito simples ("A equipe").',
    stepByStep: ['Choveu / Havia = oração SEM sujeito.', 'Publicaram-se os nomes = sujeito paciente ("os nomes").', 'Precisa-se DE = VTI + se = Sujeito Indeterminado!'],
    whyWrong: [
      'Errada: fenômeno da natureza = oração sem sujeito (sujeito inexistente).',
      'Correta: VTI + "se" (índice de indeterminação) = sujeito indeterminado.',
      'Errada: VTD + "se" (apassivador) = sujeito paciente determinado ("os nomes").',
      'Errada: sujeito simples determinado ("A equipe").',
      'Errada: "haver" existencial = oração sem sujeito.'
    ],
    shortcut: { type: 'EXATO', text: 'VTI/VI/VL + "SE" (com preposição depois, ex: Precisa-se DE, Trata-se DE, Vive-se BEM) = Sujeito Indeterminado! Choveu / Houve = Oração SEM sujeito!', flow: ['"Precisa-se de" = Indeterminado'], why: 'Diferença essencial entre sujeito indeterminado e oração sem sujeito.' },
    sources: [{ title: 'INEP — Sintaxe', locator: 'Tipos de sujeito', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-064',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'hard',
    statement: 'Leia as frases: (I) "O agente procedeu ao registro da ocorrência." e (II) "A denúncia procedia." Quanto à regência e ao sentido do verbo **proceder**, é CORRETO afirmar que:',
    options: [
      'Em I, significa "dar início / realizar" (VTI com preposição "a"); em II, significa "ter fundamento" (intransitivo).',
      'Em I, o verbo está errado por exigir objeto direto sem preposição ("procedeu o registro").',
      'Em II, significa "originar-se" obrigatoriamente com preposição "de".',
      'Em ambas as frases o verbo tem exatamente o mesmo sentido e transitividade.',
      'Em I, a preposição "a" poderia ser trocada por "para" sem alterar a norma culta.'
    ],
    answer: 0,
    explanation: 'O verbo **proceder** muda de sentido conforme a regência: 1) **Proceder A** algo (VTI) = realizar, dar andamento ("procedeu ao registro / ao inquérito"); 2) **Proceder** (VI) = ter fundamento, ser procedente ("a denúncia procedia"); 3) **Proceder DE** (VTI) = vir, originar-se ("o ônibus procede de Teresina").',
    stepByStep: ['Proceder A = realizar (VTI).', 'Proceder (sem complemento) = ter fundamento (VI).', 'Proceder DE = vir de (VTI).'],
    whyWrong: [
      'Correta: descreve com exatidão os dois sentidos e transitividades.',
      'Errada: "proceder o registro" sem preposição "a" é erro na norma culta.',
      'Errada: em "A denúncia procedia", significa ter fundamento.',
      'Errada: mudam sentido e transitividade.',
      'Errada: a preposição exigida é "a".'
    ],
    shortcut: { type: 'EXATO', text: 'Proceder A = realizar (VTI) | Proceder (puro) = ter fundamento (VI) | Proceder DE = vir de.', flow: ['Procedeu AO registro = realizou'], why: 'Verbo clássico de boletins e relatórios oficiais.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência do verbo proceder', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-065',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'easy',
    statement: 'Na frase "O município investiu em segurança, **isto é**, adquiriu novas viaturas e câmeras", a expressão destacada que introduz uma explicação ou retificação deve ser separada por:',
    options: [
      'Apenas ponto final.',
      'Vírgulas (antes e depois da expressão explicativa).',
      'Dois-pontos antes e ponto de interrogação depois.',
      'Nenhuma pontuação.',
      'Travessão só no final da frase.'
    ],
    answer: 1,
    explanation: 'Expressões explicativas ou retificativas intercaladas — como **isto é, ou seja, a saber, aliás, por exemplo** — devem vir isoladas por vírgulas (uma antes e outra depois).',
    stepByStep: ['Expressões explicativas intercaladas ("isto é", "ou seja", "por exemplo") ficam sempre entre vírgulas.'],
    whyWrong: [
      'Errada: ponto final quebraria a frase sem sentido.',
      'Correta: vírgulas isolando "isto é".',
      'Errada: não há pergunta.',
      'Errada: exige vírgulas obrigatórias.',
      'Errada: travessão único ao final não isola termo intercalado.'
    ],
    shortcut: { type: 'EXATO', text: 'Expressões explicativas ("isto é", "ou seja", "por exemplo") no meio da frase = SEMPRE entre vírgulas!', flow: ['", isto é,"'], why: 'Regra fixa de pontuação.' },
    sources: [{ title: 'Academia Brasileira de Letras — Pontuação', locator: 'Expressões explicativas', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-066',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que a **concordância nominal** está INCORRETA segundo a norma-padrão:',
    options: [
      'Havia menos ocorrências no turno da manhã do que no da noite.',
      'A sala tinha menas cadeiras disponíveis para os candidatos.',
      'É proibida a entrada de pessoas não autorizadas na área restrita.',
      'Os agentes estavam sós durante a ronda no parque.',
      'Comprei bastantes livros para estudar legislação municipal.'
    ],
    answer: 1,
    explanation: 'A palavra **"menas"** NÃO existe na Língua Portuguesa! O advérbio/pronome indefinido **menos** é sempre invariável ("menos cadeiras", "menos ocorrências"). Todas as outras frases estão perfeitas.',
    stepByStep: ['"Menas" nunca existe — use sempre "menos" (invariável).'],
    whyWrong: [
      'Errada: "menos ocorrências" está correto.',
      'Correta (contém erro): "menas" não existe na norma-padrão.',
      'Errada: "É proibida a entrada" (com artigo "a") está correto.',
      'Errada: "sós" (= sozinhos) concorda com "Os agentes" e está correto.',
      'Errada: "bastantes livros" (= muitos livros) está correto.'
    ],
    shortcut: { type: 'EXATO', text: '"Menas" NÃO existe! Use sempre MENOS. E "só" = sozinho varia ("ficaram sós"); "só" = apenas não varia!', flow: ['"Menas" = erro absoluto'], why: 'Clássico de concordância nominal.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Invariabilidade de menos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-067',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o verbo **assistir** exige preposição **"a"** (e está empregado corretamente com ela):',
    options: [
      'O socorrista assistiu ao ferido imediatamente após a queda.',
      'A equipe assistiu à palestra sobre direção defensiva no auditório.',
      'Esse direito assiste o cidadão sem qualquer restrição.',
      'Os guardas assistiram o evento de longe sem preposição.',
      'O médico assistiu à vítima apenas no sentido de ver televisão.'
    ],
    answer: 1,
    explanation: 'O verbo **assistir** possui três regências principais: 1) **Ver / presenciar** = VTI com **"a"** ("assistiu **à** palestra"); 2) **Caber direito** = VTI com **"a"** ("assiste **ao** cidadão"); 3) **Prestar assistência/ajudar** = VTD ("assistiu **o** ferido" — sem crase/preposição, embora também se admita VTI, na norma tradicional VTD é o preferido para diferenciar de ver!).',
    stepByStep: ['Assistir = VER/PRESENCIAR → VTI com preposição "a" → "assistiu à palestra".'],
    whyWrong: [
      'Errada: no sentido de prestar socorro médico, prefere-se VTD ("assistiu o ferido").',
      'Correta: no sentido de presenciar/ver, exige preposição "a" + artigo "a" = "à palestra".',
      'Errada: no sentido de caber direito, exige "a" ("assiste ao cidadão").',
      'Errada: no sentido de ver, exige preposição "a" ("assistiram ao evento").',
      'Errada: afirmação incoerente.'
    ],
    shortcut: { type: 'EXATO', text: 'Assistir = VER (à TV, ao jogo, à palestra) → TEM "A"! Assistir = AJUDAR/SOCORRER (o paciente) → SEM "A" (VTD).', flow: ['Ver/presenciar = assistir A'], why: 'Diferenciação clássica do verbo assistir.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Regência do verbo assistir', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-068',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Na frase "Entregaram-se as chaves **ao comandante**" e "A entrega foi feita **pelo agente**", os termos destacados classificam-se sintaticamente, respectivamente, como:',
    options: [
      'Objeto direto e objeto indireto.',
      'Objeto indireto e agente da passiva.',
      'Complemento nominal e adjunto adverbial.',
      'Sujeito paciente e vocativo.',
      'Adjunto adnominal e objeto direto.'
    ],
    answer: 1,
    explanation: '1) Quem entrega, entrega algo (sujeito paciente "as chaves" na passiva sintética) **a alguém** ("ao comandante" = **objeto indireto**). 2) Na voz passiva analítica ("foi feita"), quem pratica a ação introduzido por "por/pelo" é o **agente da passiva** ("pelo agente").',
    stepByStep: ['Entregou A alguém → Objeto Indireto ("ao comandante").', 'Voz passiva ("foi feita") + "por/pelo..." → Agente da Passiva ("pelo agente").'],
    whyWrong: [
      'Errada: "ao comandante" tem preposição "a" exigida pelo verbo entregar (objeto indireto) e "pelo agente" está na voz passiva.',
      'Correta: objeto indireto + agente da passiva.',
      'Errada: "ao comandante" completa verbo (não nome).',
      'Errada: "as chaves" é o sujeito paciente, não "ao comandante".',
      'Errada: não modificam substantivo nem são objeto direto.'
    ],
    shortcut: { type: 'EXATO', text: 'Verbo na passiva ("foi feito/a") + POR/PELO = Agente da Passiva!', flow: ['"ao comandante" = OI', '"pelo agente" = Agente da passiva'], why: 'Análise sintática da voz passiva.' },
    sources: [{ title: 'INEP — Sintaxe', locator: 'Termos integrantes e agente da passiva', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-069',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'easy',
    statement: 'Na frase "Os agentes trabalharam muito para que a comunidade **tivesse** tranquilidade no feriado", a oração destacada ("para que a comunidade tivesse tranquilidade") expressa:',
    options: ['Causa', 'Finalidade / Objetivo', 'Concessão', 'Proporção', 'Comparação'],
    answer: 1,
    explanation: 'As locuções **"para que"** e **"a fim de que"** introduzem orações subordinadas adverbiais **finais**, indicando o objetivo ou finalidade da ação principal.',
    stepByStep: ['"Para que" = com o objetivo de que → Finalidade.'],
    whyWrong: [
      'Errada: causa explica o motivo anterior, não o objetivo futuro.',
      'Correta: "para que" expressa finalidade.',
      'Errada: concessão usa "embora".',
      'Errada: proporção usa "à medida que".',
      'Errada: comparação usa "como / mais que".'
    ],
    shortcut: { type: 'EXATO', text: 'Para que / A fim de que = FINALIDADE (sempre com verbo no subjuntivo!).', flow: ['"para que" = finalidade'], why: 'Conectivo final padrão.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Orações adverbiais finais', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-070',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a opção em que o substantivo/adjetivo **complemento nominal** aparece corretamente diferenciado: em qual frase o termo destacado é **complemento nominal** (completa nome abstrato com sentido passivo)?',
    options: [
      'A decisão **do prefeito** foi publicada hoje.',
      'A obediência **às leis de trânsito** garante a segurança viária.',
      'A viatura **da corporação** passou pela praça.',
      'O carro **de polícia** estacionou na esquina.',
      'A casa **de madeira** fica próxima ao rio.'
    ],
    answer: 1,
    explanation: 'Em B, "obediência" é substantivo abstrato e **"às leis de trânsito"** sofre a ação de ser obedecido (sentido **passivo** — as leis são obedecidas), sendo portanto **complemento nominal**. Em A ("do prefeito" = quem decidiu, sentido ativo) e em C, D, E (substantivos concretos: viatura, carro, casa), os termos são **adjuntos adnominais**.',
    stepByStep: ['Substantivo CONCRETO + de X = Adjunto Adnominal (viatura, carro, casa).', 'Substantivo ABSTRATO + preposição + quem SOFRE a ação (as leis são obedecidas) = Complemento Nominal!'],
    whyWrong: [
      'Errada: "do prefeito" pratica a ação de decidir (sentido ativo) = adjunto adnominal.',
      'Correta: completa substantivo abstrato ("obediência") com sentido passivo = complemento nominal.',
      'Errada: "viatura" é substantivo concreto → adjunto adnominal.',
      'Errada: "carro" é substantivo concreto → adjunto adnominal.',
      'Errada: "casa" é substantivo concreto → adjunto adnominal.'
    ],
    shortcut: { type: 'ATENÇÃO', text: 'Adjunto Adnominal × Complemento Nominal: Concreto = SEMPRE Adjunto! Abstrato: fez a ação = Adjunto | sofreu a ação = Complemento Nominal!', flow: ['Obediência ÀS LEIS (leis são obedecidas = passivo)', 'Complemento Nominal'], why: 'Critério infalível para separar CN de AA.' },
    sources: [{ title: 'INEP — Sintaxe', locator: 'Complemento nominal vs Adjunto adnominal', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-071',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Na frase "Os agentes entregaram o boletim **ao delegado**, que **o** analisou imediatamente", os termos destacados exercem coesão e evitam repetição. Se quiséssemos substituir "o boletim" por "a ocorrência" e "ao delegado" por "à delegada", a reescrita correta seria:',
    options: [
      'Os agentes entregaram a ocorrência à delegada, que a analisou imediatamente.',
      'Os agentes entregaram a ocorrência a delegada, que lhe analisou imediatamente.',
      'Os agentes entregaram-na à delegada, que a analisou imediatamente.',
      'Os agentes entregaram a ocorrência à delegada, que analisou-a imediatamente.',
      'Ambas A e C estão corretas? Não: em A mantém "a ocorrência", e em C "que a analisou" também está certo, mas em D "analisou-a" após "que" fere a próclise!'
    ],
    answer: 0,
    explanation: 'A alternativa A substitui perfeitamente: "a ocorrência" (objeto direto), "à delegada" (crase obrigatória: entregaram A + A delegada) e "que **a** analisou" (pronome relativo "que" atrai próclise do objeto direto feminino "a"). Em B faltou crase e usou "lhe" para VTD; em D faltou próclise após "que"; em C faltou explicitar "a ocorrência" se não citada antes.',
    stepByStep: ['1) Entregar A + A delegada = "à delegada".', '2) "que" atrai o pronome antes do verbo ("que a analisou").'],
    whyWrong: [
      'Correta: crase obrigatória ("à delegada") + próclise obrigatória ("que a analisou").',
      'Errada: faltou crase ("à delegada") e "analisar" é VTD (usa "a", não "lhe").',
      'Errada: omitiria o substantivo "a ocorrência" que precisa aparecer na frase.',
      'Errada: o relativo "que" proíbe ênclise ("que analisou-a" está errado).',
      'Errada: comentário meta não substitui a reescrita pedida.'
    ],
    shortcut: { type: 'EXATO', text: 'Relativo "que" puxa próclise ("que a analisou") + "entregaram à delegada" (crase)!', flow: ['Crase em "à delegada"', 'Próclise após "que"'], why: 'Une crase, regência e colocação pronominal.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Reescrita e pronominalização', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-072',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que todas as palavras são formadas por **derivação prefixal** (acréscimo de prefixo antes do radical):',
    options: [
      'Infeliz, desleal, refazer.',
      'Felizmente, lealdade, fazedor.',
      'Infelizmente, deslealdade, aguardente.',
      'Guarda-roupa, planalto, passatempo.',
      'Combate, ataque, resgate (derivação regressiva).'
    ],
    answer: 0,
    explanation: '**In-feliz**, **des-leal** e **re-fazer** são formadas exclusivamente pelo acréscimo de prefixos (`in-`, `des-`, `re-`) às palavras primitivas (*feliz*, *leal*, *fazer*). Em B há sufixos; em C há prefixo + sufixo (parassintética/prefixal e sufixal); em D há composição.',
    stepByStep: ['Prefixo = vem ANTES da palavra base (in-, des-, re-, anti-).', 'Sufixo = vem DEPOIS (-mente, -dade, -dor).'],
    whyWrong: [
      'Correta: apenas prefixos (in-, des-, re-).',
      'Errada: derivação sufixal (-mente, -dade, -dor).',
      'Errada: derivação prefixal e sufixal + composição (aguardente).',
      'Errada: composição (justaposição/aglutinação).',
      'Errada: derivação regressiva (deverbal).'
    ],
    shortcut: { type: 'EXATO', text: 'Prefixo = PRÉ (antes): in-feliz, des-leal, re-fazer.', flow: ['Só prefixo antes do radical'], why: 'Estrutura e formação de palavras.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Formação de palavras', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-073',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o uso do **por que / porque / por quê / porquê** e a pontuação estão inteiramente corretos:',
    options: [
      'Por que o semáforo fechou tão rápido? Não sabemos o porquê.',
      'Porque o semáforo fechou tão rápido? Não sabemos o por que.',
      'Por quê o semáforo fechou tão rápido? Não sabemos o porquê.',
      'Por que o semáforo fechou tão rápido? Não sabemos o por quê.',
      'O motivo porquê fechou ainda é desconhecido.'
    ],
    answer: 0,
    explanation: '1) Início de pergunta direta = **Por que** (separado, sem acento). 2) Substantivo precedido de artigo ("o") = **porquê** (junto, com acento).',
    stepByStep: ['Pergunta direta no início = Por que.', 'Com artigo "o" antes = o porquê.'],
    whyWrong: [
      'Correta: "Por que" interrogativo inicial e "o porquê" substantivado.',
      'Errada: "Porque" é resposta, não pergunta; e falta acento em "o porquê".',
      'Errada: "por quê" com acento só vai antes de pausa/fim de frase.',
      'Errada: substantivado após "o" é junto ("o porquê").',
      'Errada: "o motivo pelo qual" = "por que" (separado sem acento).'
    ],
    shortcut: { type: 'EXATO', text: 'Início de pergunta = Por que | Fim de frase = por quê | "O ..." = o porquê | Resposta = porque.', flow: ['Pergunta = Por que', 'O porquê = substantivo'], why: 'Fixação dos 4 porquês.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Porquês', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-074',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'medium',
    statement: 'Indique a opção em que a palavra destacada apresenta sentido **conotativo** (figurado):',
    options: [
      'A viatura percorreu dez quilômetros na avenida principal.',
      'O agente vestiu o colete balístico antes de sair.',
      'A transparência administrativa é o **farol** que guia a confiança pública.',
      'O motorista apresentou a carteira de habilitação na blitz.',
      'O semáforo da praça central foi substituído ontem.'
    ],
    answer: 2,
    explanation: 'Sentido **denotativo** é o literal/dicionarizado; sentido **conotativo** é o figurado/metafórico. Em C, "farol" não é uma lâmpada física, mas sim metáfora para "referência/orientação moral" — uso conotativo.',
    stepByStep: ['Denotação = Dicionário (literal). Conotação = Contexto figurado.'],
    whyWrong: [
      'Errada: sentido literal de quilômetros.',
      'Errada: sentido literal de colete.',
      'Correta: "farol" usado figuradamente como guia/referência.',
      'Errada: sentido literal de carteira.',
      'Errada: sentido literal de semáforo.'
    ],
    shortcut: { type: 'EXATO', text: 'Denotação = D de Dicionário (real). Conotação = C de Criativo (figurado).', flow: ['"farol" figurado = Conotação'], why: 'Mnemônico D/C instantâneo.' },
    sources: [{ title: 'INEP — Semântica', locator: 'Denotação e conotação', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-075',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'hard',
    statement: 'Assinale a alternativa em que a **vírgula** altera o sentido por marcar uma **oração reduzida** ou **termo deslocado**, mantendo correção gramatical absoluta:',
    options: [
      'Os candidatos, estudaram muito para a prova.',
      'Com calma e atenção, o candidato resolveu as questões de trânsito.',
      'O edital prevê, sessenta questões objetivas.',
      'A banca organizará; a aplicação em abril.',
      'Todos os guardas, devem portar identificação.'
    ],
    answer: 1,
    explanation: 'Em B, "Com calma e atenção" é adjunto adverbial de modo deslocado para o início da oração e corretamente isolado por vírgula. Todas as demais opções cometem erro grave ao separar sujeito de verbo (A, E), verbo de objeto (C) ou usar ponto e vírgula separando verbo de objeto (D).',
    stepByStep: ['Elimine vírgula solitária entre S–V e V–O; confirme adjunto adverbial deslocado isolado em B.'],
    whyWrong: [
      'Errada: separa sujeito do verbo.',
      'Correta: adjunto adverbial de modo anteposto isolado por vírgula.',
      'Errada: separa verbo do objeto direto.',
      'Errada: ponto e vírgula separando verbo de objeto.',
      'Errada: separa sujeito do verbo.'
    ],
    shortcut: { type: 'EXATO', text: 'Adjunto adverbial deslocado no começo = vírgula correta. Entre Sujeito-Verbo ou Verbo-Objeto = proibida!', flow: ['Com calma e atenção, (adjunto deslocado)'], why: 'Checagem estrutural rápida.' },
    sources: [{ title: 'Academia Brasileira de Letras — Pontuação', locator: 'Ordem direta e adjuntos', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-076',
    topicId: 'phb-pt-ortografia-classes',
    canonicalTopicId: 'pt-crase',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Ortografia, acentuação, classes de palavras e crase',
    difficulty: 'medium',
    statement: 'Assinale a alternativa em que o emprego do **pronome pessoal** (reto vs oblíquo) está rigorosamente CORRETO:',
    options: [
      'Para mim fazer o simulado, preciso de silêncio.',
      'Entre eu e você não há dúvidas sobre o edital.',
      'O comandante entregou os relatórios para mim revisar.',
      'Para eu fazer o simulado, preciso de silêncio.',
      'Deixaram as chaves com nós dois? (quando correto é "conosco" ou "com nós dois" — porém na A e C há erro claro!).'
    ],
    answer: 3,
    explanation: 'Antes de verbo no infinitivo exercendo função de sujeito da ação ("fazer o simulado"), usa-se o pronome reto **eu** ("Para **eu** fazer"), pois "mim" nunca conjuga verbo! Além disso, após preposição sem verbo ("Entre..."), usa-se oblíquo tônico ("Entre mim e você", nunca "Entre eu e você").',
    stepByStep: ['Tem verbo depois ("fazer")? "Para EU fazer" (mim não faz nada!).', 'Não tem verbo ("Entre...")? "Entre MIM e você".'],
    whyWrong: [
      'Errada: "mim" não pode ser sujeito de "fazer".',
      'Errada: após preposição "Entre", usa-se "mim" ("Entre mim e você").',
      'Errada: "mim" não pode ser sujeito de "revisar" ("para eu revisar").',
      'Correta: "Para eu fazer" — "eu" é sujeito do verbo no infinitivo.',
      'Errada: contém comentário comparativo em vez de frase limpa.'
    ],
    shortcut: { type: 'EXATO', text: 'MIM não trabalha (não conjuga verbo)! Tem verbo depois? "Para EU fazer". Sem verbo depois? "Para MIM" / "Entre MIM e você".', flow: ['Tem verbo "fazer"?', 'Use EU'], why: 'Uma das regras mais cobradas em provas de nível médio.' },
    sources: [{ title: 'Academia Brasileira de Letras — Gramática', locator: 'Emprego de eu e mim', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-077',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'medium',
    statement: 'Leia: "Se o guarda municipal atuar com empatia e técnica, conquistará o respeito dos moradores." Se passarmos a condição para o plano hipotético mais distante (pretérito imperfeito do subjuntivo + futuro do pretérito), mantendo a correlação verbal correta, teremos:',
    options: [
      'Se o guarda municipal atuasse com empatia e técnica, conquistaria o respeito dos moradores.',
      'Se o guarda municipal atuasse com empatia e técnica, conquistará o respeito dos moradores.',
      'Se o guarda municipal atuar com empatia e técnica, conquistaria o respeito dos moradores.',
      'Quando o guarda municipal atuasse com empatia, conquistou o respeito.',
      'Se o guarda municipal atuou com empatia, conquistaria o respeito.'
    ],
    answer: 0,
    explanation: 'A correlação temporal padrão do português exige harmonia entre os modos e tempos: 1) Real/provável = Futuro do Subjuntivo (**atuar**) + Futuro do Presente (**conquistará**); 2) Hipotético = Pretérito Imperfeito do Subjuntivo (**atuasse**) + Futuro do Pretérito (**conquistaria**).',
    stepByStep: ['Casal perfeito 1: Se + atuar (futuro subj.) → conquistará.', 'Casal perfeito 2: Se + atuasse (-SSE) → conquistaria (-RIA).'],
    whyWrong: [
      'Correta: "-sse" (pretérito imperfeito do subjuntivo) combina perfeitamente com "-ria" (futuro do pretérito).',
      'Errada: mistura "-sse" com futuro do presente ("conquistará").',
      'Errada: mistura futuro do subjuntivo ("atuar") com futuro do pretérito ("conquistaria").',
      'Errada: "Quando" + "-sse" não combina com "conquistou".',
      'Errada: pretérito perfeito do indicativo com futuro do pretérito.'
    ],
    shortcut: { type: 'EXATO', text: 'Correlação verbal campeã: "-SSE" sempre casa com "-RIA" ("Se atuasse → conquistaria")!', flow: ['Se atuasse (-SSE)', 'conquistaria (-RIA)'], why: 'Esse casamento verbal resolve 95% das questões de correlação de tempos.' },
    sources: [{ title: 'INEP — Coesão e Tempos Verbais', locator: 'Correlação verbal', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-078',
    topicId: 'phb-pt-pontuacao-regencia',
    canonicalTopicId: 'pt-pontuacao-regencia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Significação das palavras, regência e pontuação',
    difficulty: 'easy',
    statement: 'Assinale a alternativa em que a grafia de **trás / traz / atrás** está inteiramente CORRETA:',
    options: [
      'A transparência trás confiança, e o agente olhou para traz.',
      'A transparência traz confiança, e o agente olhou para trás.',
      'A viatura deu marcha à traz e ficou atraz do caminhão.',
      'O motorista trazia o documento, mas deixou o carro para traz.',
      'Quem trás segurança ao bairro atua atrás dos resultados.'
    ],
    answer: 1,
    explanation: '**Traz** (com Z) é do verbo **trazer** ("traz confiança"). **Trás** (com S e acento) indica posição posterior, sempre acompanhado de preposição ("para trás", "por trás", "de trás"). **Atrás** (com S e acento) é advérbio de lugar.',
    stepByStep: ['Verbo trazer = TRAZ (Z).', 'Lugar posterior = TRÁS / ATRÁS (S + acento).'],
    whyWrong: [
      'Errada: inverteu "trás" e "traz".',
      'Correta: "traz" (verbo trazer) e "para trás" (posição).',
      'Errada: "atrás" e "para trás" levam S e acento.',
      'Errada: "para trás" leva S e acento.',
      'Errada: verbo trazer é "traz" com Z.'
    ],
    shortcut: { type: 'EXATO', text: 'Verbo TraZer = traZ (com Z!). Posição = trÁS / atrÁS (com S e acento!).', flow: ['Verbo = traZ', 'Lugar = trás / atrás'], why: 'Regra ortográfica simples e muito cobrada.' },
    sources: [{ title: 'Academia Brasileira de Letras — VOLP', locator: 'Traz, trás e atrás', url: 'https://www2.academia.org.br/nossa-lingua/vocabulario-ortografico' }]
  },
  {
    id: 'phb-pt-079',
    topicId: 'phb-pt-sintaxe',
    canonicalTopicId: 'pt-concordancia',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Concordância, regência e pontuação',
    difficulty: 'medium',
    statement: 'Na frase "Os moradores entregaram o pedido **ao secretário**", substituindo o termo destacado por um pronome oblíquo átono adequado à norma-padrão, obtém-se:',
    options: [
      'Os moradores entregaram-no o pedido.',
      'Os moradores entregaram-lhe o pedido.',
      'Os moradores o entregaram o pedido.',
      'Os moradores entregaram-lo o pedido.',
      'Os moradores entregaram a ele-o o pedido.'
    ],
    answer: 1,
    explanation: '"Ao secretário" é **objeto indireto** (quem entrega, entrega algo *a alguém*). Na norma-padrão, o pronome oblíquo átono que substitui objeto indireto de 3ª pessoa é **lhe** ("entregaram-lhe o pedido"). Os pronomes *o/a/os/as* só substituem objeto direto.',
    stepByStep: ['"ao secretário" tem preposição "a" = Objeto Indireto → substitui por LHE.'],
    whyWrong: [
      'Errada: "-no" é objeto direto (só substituiria "o pedido", não "ao secretário").',
      'Correta: "lhe" substitui corretamente o objeto indireto "ao secretário".',
      'Errada: "o" é objeto direto.',
      'Errada: "-lo" é objeto direto e só aparece após r/s/z.',
      'Errada: construção agramatical.'
    ],
    shortcut: { type: 'EXATO', text: 'Substituir "a ele / ao secretário" (Objeto Indireto) = LHE / LHES!', flow: ['Objeto Indireto ("ao secretário") → LHE'], why: 'Função pronominal de objeto indireto.' },
    sources: [{ title: 'INEP — Morfossintaxe', locator: 'Pronomes oblíquos o vs lhe', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  },
  {
    id: 'phb-pt-080',
    topicId: 'phb-pt-interpretacao',
    canonicalTopicId: 'pt-interpretacao-coesao',
    roles: ['gcm-parnaiba'],
    subject: 'Língua Portuguesa',
    topic: 'Compreensão textual, figuras de linguagem e coesão',
    difficulty: 'hard',
    statement: 'Leia: "A segurança pública municipal exige investimentos contínuos, capacitação técnica e diálogo com a população; **sem esses pilares**, as ações tornam-se meramente reativas." A expressão em destaque desempenha papel coesivo de:',
    options: [
      'Antecipação catafórica de elementos ainda não mencionados.',
      'Retomada anafórica resumitiva dos três elementos citados anteriormente, introduzindo condição negativa.',
      'Substituição metafórica sem ligação com a oração anterior.',
      'Conclusão positiva confirmando a eficácia de ações reativas.',
      'Adição de um quarto elemento inédito à lista.'
    ],
    answer: 1,
    explanation: '"Esses pilares" retoma de forma resumitiva (**anáfora encapsuladora**) os três elementos citados antes (*investimentos contínuos, capacitação técnica e diálogo*), e a preposição "sem" estabelece a condição negativa para a consequência ("as ações tornam-se reativas").',
    stepByStep: ['Anáfora = retoma o que JÁ foi dito ("esses pilares" = os 3 itens anteriores).', 'Catáfora = anuncia o que AINDA vai ser dito.'],
    whyWrong: [
      'Errada: catáfora anuncia o que vem depois; aqui retoma o que veio antes (anáfora).',
      'Correta: retoma anafórica e resumidamente os três pilares anteriores.',
      'Errada: há ligação coesiva direta com os termos anteriores.',
      'Errada: critica ações meramente reativas.',
      'Errada: resume os três citados, não adiciona quarto elemento.'
    ],
    shortcut: { type: 'EXATO', text: 'Retoma o que JÁ passou = ANÁFORA ("esses pilares"). Anuncia o que VEM depois = CATÁFORA.', flow: ['"esses pilares" = anáfora resumitiva'], why: 'Conceito de coesão referencial cobrado em provas interpretativas.' },
    sources: [{ title: 'INEP — Matriz de Coesão Textual', locator: 'Anáfora e catáfora', url: 'https://download.inep.gov.br/educacao_basica/prova_brasil_saeb/menu_do_professor/prova_lingua_portuguesa/matrizes_lp_4a_serie/TopicoIV_LP_4a_serie_EF_PROF.pdf' }]
  }
];
