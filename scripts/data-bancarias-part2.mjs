const q = (
  id, topicId, canonicalTopicId, roles, subject, topic, coverageTag, difficulty,
  statement, options, answer, explanation, stepByStep, whyWrong, shortcut, sources
) => ({
  id, topicId, canonicalTopicId, roles, subject, topic, coverageTag, difficulty,
  statement, options, answer, explanation, stepByStep, whyWrong, shortcut, sources
});

const C3 = ['bnb', 'bb', 'cef', 'nucleo-bancario'];
const BB_CEF = ['bb', 'cef'];
const SRC_PT = [{ title: 'Acordo Ortográfico e Gramática Normativa (ABL/VOLP)', locator: 'Norma-padrão da Língua Portuguesa', url: 'https://www.academia.org.br/' }];
const SRC_MF = [{ title: 'Matemática Financeira Aplicada — Banco Central do Brasil', locator: 'Juros, Taxas e Sistemas de Amortização', url: 'https://www.bcb.gov.br/' }];
const SRC_VD = [{ title: 'Código de Defesa do Consumidor (Lei nº 8.078/1990) e Súmula 297 STJ', locator: 'Arts. 6º, 39 e Relações Bancárias', url: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm' }];
const SRC_TI = [{ title: 'Cartilha de Segurança para Internet — CERT.br', locator: 'Segurança Digital, Nuvem e Dados', url: 'https://cartilha.cert.br/' }];
const SRC_AT = [{ title: 'Banco Central do Brasil — Inovação Financeira (Drex e Open Finance)', locator: 'Agenda BC#', url: 'https://www.bcb.gov.br/' }];
const SRC_IN = [{ title: 'Bank for International Settlements / BCB English Glossary', locator: 'Financial & Banking Terminology', url: 'https://www.bcb.gov.br/' }];

export const BANCARIAS_OTHER_QUESTIONS = [
  // --- LÍNGUA PORTUGUESA (12) ---
  q('bank-pt-001', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'easy',
    'Em um comunicado interno de agência bancária, lê-se: "Os clientes devem dirigir-se ___ gerência para entregar documentos ___ partir de segunda-feira, evitando filas ___ toa." Assinale a alternativa que preenche correta e respectivamente as lacunas:',
    ['à – a – à', 'a – à – a', 'à – à – à', 'a – a – a', 'à – a – a'], 0,
    'Em "dirigir-se à gerência", ocorre crase pela fusão da preposição "a" com o artigo feminino "a". Em "a partir de", não há crase antes de verbo no infinitivo. Em "à toa" (locução adverbial feminina de modo = sem motivo/em vão), emprega-se crase.',
    ['Teste "dirigir-se a + a gerência" = "à".', 'Antes de verbo ("partir"), nunca há crase.', 'Locução adverbial feminina "à toa" leva crase.'],
    ['Correto: à – a – à.', 'Errou a primeira e a segunda lacunas.', 'Não existe crase antes do verbo "partir".', 'Faltou crase na primeira e terceira lacunas.', 'Faltou crase na locução "à toa".'],
    { type: 'EXATO', text: 'Antes de verbo = NUNCA crase ("a partir"). Locução adverbial feminina ("à toa") = crase!', flow: ['à gerência', 'a partir (verbo)', 'à toa (locução)'], why: 'Clássico da Cesgranrio sobre crase.' }, SRC_PT),

  q('bank-pt-002', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Assinale a frase em que a concordância verbal está integralmente de acordo com a norma-padrão exigida pela banca Cesgranrio:',
    [
      'Fazem cinco anos que o banco lançou o programa de microcrédito regional.',
      'Devem haver soluções digitais mais rápidas para o atendimento ao correntista.',
      'Contrataram-se novos analistas para reforçar as agências do interior.',
      'Aluga-se salas comerciais próximas à agência central do município.',
      'Houveram muitos pedidos de renegociação durante o mutirão financeiro.'
    ], 2,
    'Em "Contrataram-se novos analistas", o "se" é partícula apassivadora (VTD + se + sujeito paciente plural "novos analistas"), logo o verbo concorda no plural. "Fazer" (tempo), "haver" (existir) e seu auxiliar "dever" ficam impessoais no singular; "Alugam-se salas" exige plural.',
    ['Identifique verbos impessoais ("fazer" tempo, "haver" existir = singular).', 'Na voz passiva sintética (VTD + se), o verbo concorda com o sujeito paciente.'],
    ['"Faz" (tempo decorrido) é impessoal e fica no singular.', '"Deve haver" transmite a impessoalidade de "haver" ao auxiliar.', 'Correto: "novos analistas foram contratados" -> plural obrigatório.', '"Alugam-se salas comerciais" exige verbo no plural.', '"Houve" (no sentido de existir) é impessoal no singular.'],
    { type: 'ATENÇÃO', text: 'VTD + se = verbo concorda com o sujeito (Contrataram-se analistas). Haver (existir) / Fazer (tempo) = sempre SINGULAR.', flow: ['"novos analistas" (plural)', 'Partícula apassivadora', 'Contrataram-se'], why: 'Dois tópicos favoritos da Cesgranrio na mesma questão.' }, SRC_PT),

  q('bank-pt-003', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'No período: "Embora o cenário macroeconômico estivesse desafiador, o banco ampliou o crédito produtivo", a oração destacada ("Embora...") exprime relação semântica de concessão. Qual alternativa reescreve o trecho mantendo exatamente o mesmo sentido lógico?',
    [
      'Conquanto o cenário macroeconômico estivesse desafiador, o banco ampliou o crédito produtivo.',
      'Porque o cenário macroeconômico estava desafiador, o banco ampliou o crédito produtivo.',
      'Caso o cenário macroeconômico estivesse desafiador, o banco ampliaria o crédito produtivo.',
      'Portanto o cenário macroeconômico estava desafiador, o banco ampliou o crédito produtivo.',
      'À medida que o cenário macroeconômico ficava desafiador, o banco ampliava o crédito.'
    ], 0,
    '"Embora" e "Conquanto" são conjunções subordinativas concessivas equivalentes (oposição/quebra de expectativa que não impede a ação principal). "Porque" indica causa, "Caso" indica condição, "Portanto" indica conclusão e "À medida que" indica proporção.',
    ['Identifique o valor de "Embora" = concessão.', 'Busque conjunção concessiva equivalente: "conquanto", "ainda que", "posto que", "apesar de".'],
    ['Correto: "Conquanto" é sinônimo perfeito de "Embora" (concessão).', '"Porque" transforma concessão em causa.', '"Caso" transforma em hipótese/condição.', '"Portanto" indica conclusão lógica.', '"À medida que" indica proporcionalidade.'],
    { type: 'EXATO', text: 'Concessivas clássicas: Embora = Conquanto = Ainda que = Posto que = Apesar de.', flow: ['Embora (concessão)', 'Troca equivalente', 'Conquanto'], why: 'Reescrita de conectivos cai em quase toda prova da Cesgranrio.' }, SRC_PT),

  q('bank-pt-004', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Quanto à colocação pronominal na norma-padrão em correspondências corporativas, assinale a única alternativa CORRETA:',
    [
      'Me encaminhe o relatório de crédito ainda hoje pela manhã.',
      'Não entregou-se o contrato assinado dentro do prazo previsto.',
      'Quando apresentou-se ao gerente, o cliente já trazia os documentos.',
      'Enviar-lhe-ei a proposta atualizada de financiamento logo após a reunião.',
      'Jamais omitir-se-iam dados relevantes no parecer de conformidade.'
    ], 3,
    'Em "Enviar-lhe-ei", a mesóclise está perfeitamente empregada com verbo no futuro do presente em início de oração sem palavra atrativa. Não se inicia frase com pronome oblíquo ("Me encaminhe"), e advérbios negativos ("Não", "Jamais") e conjunções ("Quando") atraem próclise.',
    ['Verifique proibições absolutas: início de frase com oblíquo e ênclise/mesóclise após palavra atrativa.', 'Confirme mesóclise correta no futuro em início de oração sem atração.'],
    ['Proibido iniciar oração com pronome oblíquo átono ("Encaminhe-me").', '"Não" atrai próclise ("Não se entregou").', '"Quando" atrai próclise ("Quando se apresentou").', 'Correto: futuro do presente sem palavra atrativa admite perfeitamente a mesóclise.', '"Jamais" é palavra negativa atrativa, exigindo próclise ("Jamais se omitiriam").'],
    { type: 'ATENÇÃO', text: 'Atrativos de Próclise (NÃO/NUNCA/QUANDO/QUE) vencem a mesóclise e a ênclise! Sem atrativo no início + futuro = Mesóclise.', flow: ['Início sem atrativo', 'Verbo no futuro', 'Enviar-lhe-ei'], why: 'Questão tradicional de colocação pronominal da Cesgranrio.' }, SRC_PT),

  q('bank-pt-005', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'easy',
    'Em relação à regência verbal na norma-padrão, assinale a frase que apresenta emprego CORRETO do verbo destacado:',
    [
      'O novo analista bancário visava ao cargo de gerência regional.',
      'Todos os clientes preferem mais o atendimento digital do que as filas presenciais.',
      'O gerente assistiu o jogo de futebol pela televisão após o expediente.',
      'O correntista obedeceu integralmente as normas do contrato sem preposição.',
      'A equipe chegou no auditório central antes da abertura da conferência.'
    ], 0,
    'O verbo "visar" no sentido de "almejar/objetivar" é transitivo indireto com preposição "a" ("visava ao cargo"). "Preferir" não admite "mais" nem "do que" ("preferem X a Y"); "assistir" (ver) exige preposição "a" ("ao jogo"); "obedecer" exige "a" ("às normas"); "chegar" exige preposição "a" ("ao auditório").',
    ['Analise a transitividade de cada verbo clássico em sua acepção na frase.', 'Confirme "visar a" = almejar/pretender.'],
    ['Correto: "visar" (almejar) rege preposição "a" -> "visava ao cargo".', 'Correto seria "preferem o atendimento digital às filas".', 'No sentido de ver/presenciar, é "assistiu ao jogo".', '"Obedecer" é VTI -> "obedeceu às normas".', 'Quem chega, chega A algum lugar -> "chegou ao auditório".'],
    { type: 'EXATO', text: 'Regências campeãs: Visar AO (almejar) | Assistir AO (ver) | Obedecer A | Preferir X A Y | Chegar A.', flow: ['Verbo visar = almejar', 'Exige preposição "a"', 'Visava ao cargo'], why: 'Os cinco verbos mais cobrados de regência.' }, SRC_PT),

  q('bank-pt-006', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'easy',
    'Assinale a alternativa em que a pontuação com vírgulas está plenamente CORRETA de acordo com a norma gramatical:',
    [
      'Os novos empregados da instituição financeira, iniciaram o treinamento na segunda-feira.',
      'O Comitê de Política Monetária, após longa reunião técnica, manteve a taxa básica de juros.',
      'A gerente entregou, ao cliente o contrato atualizado de financiamento.',
      'Precisamos atualizar o cadastro, porque o sistema bloqueia contas antigas, e sem registro.',
      'Quem trabalha no atendimento bancário, precisa desenvolver escuta ativa.'
    ], 1,
    'Em "O Comitê de Política Monetária, após longa reunião técnica, manteve a taxa...", as duas vírgulas isolam corretamente o adjunto adverbial deslocado intercalado entre sujeito e verbo. Nunca se separa sujeito e verbo (ou verbo e complemento) com uma única vírgula.',
    ['Elimine frases com uma única vírgula separando sujeito de verbo ou verbo de objeto.', 'Valide a dupla vírgula isolando adjunto adverbial deslocado.'],
    ['Erro grave: vírgula única separando sujeito ("Os novos empregados...") do verbo ("iniciaram").', 'Correto: o adjunto adverbial intercalado está isolado por duas vírgulas.', 'Vírgula isolada separando verbo ("entregou") do objeto indireto ("ao cliente").', 'Vírgula indevida antes de "e sem registro" quebrando paralelismo.', 'Vírgula separando sujeito oracional ("Quem trabalha...") do verbo ("precisa").'],
    { type: 'ATENÇÃO', text: 'Vírgula única entre Sujeito e Verbo = PROIBIDO. Termo intercalado entre eles = DUAS vírgulas!', flow: ['Adjunto intercalado', 'Entre sujeito e verbo', 'Isola com 2 vírgulas'], why: 'Regra número 1 de pontuação em concursos.' }, SRC_PT),

  q('bank-pt-007', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Leia o trecho: "O sistema financeiro moderno exige agilidade; contudo, a segurança das transações permanece inegociável." O conectivo "contudo" pode ser substituído, sem alteração de sentido e mantendo a coerência, por:',
    [
      'No entanto.',
      'Por conseguinte.',
      'Visto que.',
      'Portanto.',
      'Ademais.'
    ], 0,
    '"Contudo" é conjunção coordenativa adversativa (exprime oposição/contraste), equivalente a "mas", "porém", "todavia", "entretanto" e "no entanto". "Por conseguinte" e "portanto" são conclusivas; "visto que" é causal; "ademais" é aditiva.',
    ['Classifique "contudo" = adversativa.', 'Substitua por outra adversativa exata: "no entanto".'],
    ['Correto: "no entanto" é conjunção adversativa sinônima de "contudo".', '"Por conseguinte" expressa conclusão.', '"Visto que" expressa causa/explicação.', '"Portanto" expressa conclusão.', '"Ademais" expressa adição/acréscimo.'],
    { type: 'EXATO', text: 'Adversativas: Mas, Porém, Contudo, Todavia, Entretanto, No entanto.', flow: ['Contudo (oposição)', 'Adversativa', 'No entanto'], why: 'Substituição de conectivos decide questões de coesão.' }, SRC_PT),

  q('bank-pt-008', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Assinale a alternativa em que TODAS as palavras estão acentuadas corretamente segundo o Acordo Ortográfico vigente:',
    [
      'Heroi, ideia, assembleia, voo e bônus.',
      'Herói, ideia, assembleia, voo e bônus.',
      'Herói, idéia, assembléia, vôo e bônus.',
      'Heroi, idéia, assembleia, vôo e bonus.',
      'Herói, ideia, assembleia, vôo e bônus.'
    ], 1,
    'Segundo o Novo Acordo Ortográfico: ditongos abertos éi/ói perdem acento em paroxítonas ("ideia", "assembleia"), mas mantêm em oxítonas/monossílabos ("herói"); hiatos "oo" e "ee" perderam o acento ("voo"); "bônus" mantém acento por ser paroxítona terminada em "-us".',
    ['Verifique ditongo aberto em oxítona ("herói" tem) vs paroxítona ("ideia", "assembleia" não têm).', 'Verifique "voo" (sem acento) e "bônus" (paroxítona em -us com acento).'],
    ['"Herói" é oxítona terminada em ditongo aberto -ói, logo leva acento.', 'Correto: todas seguem rigorosamente o Acordo Ortográfico.', 'Mantém acentos antigos abolidos em "idéia", "assembléia" e "vôo".', 'Acentuação invertida em todas as palavras.', '"Vôo" perdeu o acento circunflexo no Acordo Ortográfico.'],
    { type: 'MÉTODO RÁPIDO', text: 'Ditongo aberto ÉI/ÓI: Oxítona tem (herói, papéis) | Paroxítona NÃO tem (ideia, assembleia). OO/EE nunca têm (voo, leem).', flow: ['Herói (oxítona)', 'Ideia/Assembleia/Voo (sem)', 'Bônus (com)'], why: 'Resumo completo da ortografia cobrada em nível médio.' }, SRC_PT),

  q('bank-pt-009', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Na frase: "A transparência bancária, ___ importância foi destacada pelo Banco Central, fortalece a confiança do poupador", qual pronome relativo preenche corretamente a lacuna?',
    [
      'cujo a',
      'cuja',
      'onde',
      'que a',
      'a qual'
    ], 1,
    'Quando o pronome relativo estabelece relação de posse entre dois substantivos ("a importância da transparência bancária"), emprega-se "cujo/cuja" concordando em gênero e número com o substantivo seguinte ("importância" -> feminino singular = "cuja"), sendo proibido usar artigo depois de "cujo/cuja".',
    ['Identifique posse: "importância DA transparência".', 'Concorde "cuja" com o substantivo posterior ("importância") sem artigo depois.'],
    ['Jamais se usa artigo ("a", "o") após cujo/cuja.', 'Correto: "cuja importância" indica posse e concorda com "importância".', '"Onde" retoma exclusivamente lugar físico.', '"que a" é coloquial e gramaticalmente inadequado nessa construção de posse.', '"a qual" não expressa posse entre os dois nomes nessa posição.'],
    { type: 'ATENÇÃO', text: 'CUJO/CUJA: indica posse + concorda com o termo SEGUINTE + NUNCA aceita artigo depois!', flow: ['Posse entre nomes', 'Concorda com "importância"', 'cuja'], why: 'Erro clássico que a Cesgranrio adora explorar em pronomes relativos.' }, SRC_PT),

  q('bank-pt-010', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Na interpretação de textos informativos bancários, qual é o erro clássico de extrapolação que o candidato deve evitar ao marcar uma alternativa?',
    [
      'Escolher uma afirmação que até pode ser verdadeira no mundo real ou no conhecimento prévio, mas que NÃO encontra respaldo ou inferência autorizada no texto-base.',
      'Identificar sinônimos fiéis para termos utilizados pelo autor no parágrafo.',
      'Reconhecer a tese principal defendida ao longo da argumentação.',
      'Relacionar um pronome anafórico ao termo antecedente citado na linha anterior.',
      'Observar a restrição expressa por advérbios como "apenas" ou "somente" presentes no texto.'
    ], 0,
    'Em provas da Cesgranrio, o distrator de extrapolação apresenta uma frase verdadeira e plausível fora do texto, mas não sustentada pelo que foi efetivamente escrito ou inferido no texto-base. A resposta correta deve sempre se apoiar estritamente nas evidências do texto.',
    ['Diferencie conhecimento externo do leitor de conteúdo comprovado no texto.', 'Reconheça a armadilha da extrapolação.'],
    ['Correto: descreve exatamente a armadilha da extrapolação textual.', 'Sinônimos fiéis são estratégia válida de paráfrase.', 'Identificar a tese central é competência básica de compreensão.', 'Retomada pronominal é mecanismo legítimo de coesão.', 'Observar restritores evita erros de interpretação.'],
    { type: 'ATENÇÃO', text: 'Compreensão de texto: "Verdade no mundo real ≠ Verdade no texto". Só vale o que o texto autoriza!', flow: ['Leitura objetiva', 'Sem extrapolar', 'Evidência no texto'], why: 'Mentalidade essencial para acertar interpretação na Cesgranrio.' }, SRC_PT),

  q('bank-pt-011', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Assinale a alternativa em que o emprego de "mal" ou "mau" e de "a fim de" ou "afim" está inteiramente CORRETO:',
    [
      'O cliente ficou de mal humor porque o aplicativo apresentou mau funcionamento, a fim de resolver logo.',
      'O sistema funcionou mal durante a manhã, mas a equipe atuou rápido a fim de restabelecer os serviços.',
      'Era um mau negócio, pois o cliente estava mal intencionado e afim de aplicar golpe.',
      'Mal chegou na agência, o gerente percebeu que a proposta tinha um mal retorno.',
      'As duas cooperativas têm objetivos a fim, embora tenham sido mal avaliadas antes.'
    ], 1,
    '"Mal" (antônimo de bem) é advérbio/conjunção ("funcionou mal"). "Mau" (antônimo de bom) é adjetivo ("mau humor", "mau negócio"). "A fim de" indica finalidade ("para"); "afim" (junto) significa semelhante/afinidade.',
    ['Troque mentalmente por BOM/BEM: Bom = Mau; Bem = Mal.', 'Troque finalidade por PARA: Para = A fim de (separado).'],
    ['"Mau humor" (bom humor) e "mal funcionamento" (bem) estão invertidos.', 'Correto: "funcionou mal" (bem) e "a fim de" (finalidade = para).', '"Afim de aplicar" está errado; finalidade usa "a fim de".', '"Mal retorno" deveria ser "mau retorno" (bom retorno).', 'Objetivos semelhantes exige "afins" (junto e no plural).'],
    { type: 'MÉTODO RÁPIDO', text: 'MAU <-> BOM | MAL <-> BEM | A FIM DE = para | AFIM = semelhante.', flow: ['Funcionou BEM -> MAL', 'Para restabelecer -> A FIM DE', 'Alternativa B'], why: 'Homônimos/parônimos frequentes em redação oficial e provas bancárias.' }, SRC_PT),

  q('bank-pt-012', 'bank-pt-cesgranrio', 'pt-interpretacao-coesao', C3, 'Língua Portuguesa', 'Português Padrão Cesgranrio (Interpretação, Crase, Concordância)', 'common', 'medium',
    'Na voz passiva analítica: "O Banco Central aprovou a nova norma de segurança", qual alternativa apresenta a transposição CORRETA para a voz passiva mantendo exatamente o mesmo tempo verbal?',
    [
      'A nova norma de segurança foi aprovada pelo Banco Central.',
      'A nova norma de segurança será aprovada pelo Banco Central.',
      'A nova norma de segurança era aprovada pelo Banco Central.',
      'Aprovar-se-á a nova norma de segurança pelo Banco Central.',
      'A nova norma de segurança tem sido aprovada pelo Banco Central.'
    ], 0,
    'Na voz ativa, "aprovou" está no pretérito perfeito do indicativo. Ao passar para a voz passiva analítica, o auxiliar "ser" deve assumir exatamente o mesmo tempo e modo ("foi") seguido do particípio ("aprovada"): "A nova norma de segurança foi aprovada pelo Banco Central".',
    ['Identifique o tempo do verbo na ativa: "aprovou" = pretérito perfeito.', 'Mantenha o auxiliar "ser" no pretérito perfeito: "foi" + particípio "aprovada".'],
    ['Correto: mantém o pretérito perfeito ("foi aprovada") e concorda com o sujeito paciente.', '"Será aprovada" muda para futuro do presente.', '"Era aprovada" muda para pretérito imperfeito.', 'Muda para futuro com partícula se e agente da passiva inadequado.', '"Tem sido aprovada" altera o aspecto verbal para pretérito perfeito composto.'],
    { type: 'EXATO', text: 'Transposição de voz: verbo SER da passiva copia exatamente o tempo/modo do verbo principal da ativa.', flow: ['aprovou (pret. perf.)', 'SER no pret. perf. = foi', 'foi aprovada'], why: 'Questão clássica de transformação sintática na Cesgranrio.' }, SRC_PT),

  // --- MATEMÁTICA FINANCEIRA E RLM (12) ---
  q('bank-mf-001', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'easy',
    'Um cliente aplicou R$ 10.000,00 em um título sob regime de JUROS COMPOSTOS à taxa de 10% ao ano, durante 2 anos. Qual será o montante acumulado ao final desse prazo?',
    ['R$ 12.000,00.', 'R$ 12.100,00.', 'R$ 11.000,00.', 'R$ 12.200,00.', 'R$ 13.310,00.'], 1,
    'Nos juros compostos, M = C × (1 + i)^t = 10.000 × (1,10)^2 = 10.000 × 1,21 = R$ 12.100,00. (No 1º ano rende 1.000 -> 11.000; no 2º ano rende 10% de 11.000 = 1.100 -> 12.100).',
    ['Aplique M = C × (1 + i)^t.', 'Calcule (1,1)^2 = 1,21 e multiplique por 10.000.'],
    ['12.000 seria o montante em juros SIMPLES (10% × 2 = 20%).', 'Correto: 10.000 × 1,21 = R$ 12.100,00.', '11.000 corresponde a apenas 1 ano.', '12.200 não corresponde a juros compostos de 10% em 2 anos.', '13.310 corresponderia a 3 anos (1,1^3 = 1,331).'],
    { type: 'MÉTODO RÁPIDO', text: 'Juros compostos 10% em 2 períodos = +21% (1,1 × 1,1 = 1,21)!', flow: ['(1 + 0,10)^2 = 1,21', '10.000 × 1,21', 'R$ 12.100,00'], why: 'Saber fatores de 1,1^2 (1,21) e 1,1^3 (1,331) economiza tempo precioso.' }, SRC_MF),

  q('bank-mf-002', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Na comparação entre os dois principais sistemas de amortização bancária no Brasil — Sistema de Amortização Constante (SAC) e Sistema Francês (Tabela Price) — assinale a afirmação CORRETA:',
    [
      'No sistema SAC, a cota de amortização é constante e as prestações são decrescentes ao longo do tempo; na Tabela Price, as prestações são constantes e a amortização é crescente.',
      'Na Tabela Price, os juros de cada prestação aumentam todos os meses até a última parcela.',
      'No sistema SAC, todas as prestações mensais têm exatamente o mesmo valor nominal.',
      'Em ambos os sistemas, o saldo devedor permanece constante até a quitação final.',
      'Na Tabela Price, a primeira prestação tem amortização maior que na primeira prestação do SAC para mesmo prazo e taxa.'
    ], 0,
    'No SAC, divide-se o saldo financiado pelo número de parcelas (amortização fixa); como os juros incidem sobre saldo devedor decrescente, as prestações vão caindo. Na Price, as prestações são iguais (constantes); como os juros diminuem ao longo do tempo, a parcela de amortização cresce a cada mês.',
    ['Compare os nomes: SAC = Amortização Constante (prestação cai); Price = Prestação Constante (amortização sobe).', 'Em ambos, juros caem porque o saldo devedor diminui a cada pagamento.'],
    ['Correto: resume com exatidão o comportamento de SAC e Price.', 'Em ambos os sistemas os juros decrescem com o tempo conforme cai o saldo devedor.', 'Prestações iguais ocorrem na Tabela Price, não no SAC.', 'O saldo devedor é amortizado (reduzido) mês a mês.', 'No SAC a amortização inicial é maior, por isso a 1ª parcela do SAC é maior que a da Price.'],
    { type: 'ATENÇÃO', text: 'SAC = Amortização Constante (Prestação CAI). PRICE = Prestação Constante (Amortização SOBE).', flow: ['SAC -> Amortização fixa', 'PRICE -> Parcela fixa', 'Juros caem nos dois'], why: 'Questão certa nas provas de BB, Caixa e BNB.' }, SRC_MF),

  q('bank-mf-003', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Um título com valor nominal de R$ 20.000,00 foi descontado 3 meses antes do vencimento sob regime de DESCONTO COMERCIAL SIMPLES ("por fora") à taxa de 2% ao mês. Qual foi o valor líquido recebido pelo cliente?',
    ['R$ 18.800,00.', 'R$ 19.200,00.', 'R$ 18.867,92.', 'R$ 19.600,00.', 'R$ 1.200,00.'], 0,
    'No desconto comercial simples ("por fora"), D = N × i × t = 20.000 × 0,02 × 3 = R$ 1.200,00. O valor atual/líquido é A = N − D = 20.000 − 1.200 = R$ 18.800,00.',
    ['Calcule o desconto simples por fora sobre o nominal: D = 20.000 × 2% × 3 = 1.200.', 'Subtraia do valor nominal: 20.000 − 1.200 = 18.800.'],
    ['Correto: desconto de R$ 1.200,00 resulta em valor líquido de R$ 18.800,00.', '19.200 corresponderia a apenas 2 meses de desconto.', '18.867,92 seria o desconto RACIONAL simples ("por dentro": 20.000 ÷ 1,06).', '19.600 corresponderia a apenas 1 mês.', '1.200 é apenas o valor do desconto, não o valor líquido recebido.'],
    { type: 'EXATO', text: 'Desconto Comercial Simples ("por fora"): incide direto sobre o Nominal (D = N·i·t -> A = N − D).', flow: ['D = 20.000 × 0,02 × 3 = 1.200', 'A = 20.000 − 1.200', 'R$ 18.800,00'], why: 'Bancos comerciais operam tipicamente com desconto por fora.' }, SRC_MF),

  q('bank-mf-004', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Um financiamento bancário cobra uma taxa nominal de 24% ao ano com capitalização mensal. Qual é a taxa efetiva mensal dessa operação e por que a taxa efetiva anual será MAIOR que 24%?',
    [
      'A taxa efetiva mensal é 2% ao mês (24% ÷ 12), e a taxa efetiva anual é (1,02)^12 − 1 ≈ 26,82% ao ano devido aos juros compostos mensais.',
      'A taxa efetiva mensal é 1% ao mês e a taxa efetiva anual é exatamente 24% ao ano.',
      'A taxa efetiva mensal é 2% ao mês e a taxa efetiva anual é exatamente 24% ao ano.',
      'A taxa efetiva anual será menor que 24%, ficando em 20% ao ano.',
      'Não existe relação matemática entre taxa nominal e taxa efetiva mensal.'
    ], 0,
    'Taxa nominal (24% a.a. com capitalização mensal) divide-se proporcionalmente pelo nº de períodos para achar a taxa efetiva do período de capitalização: 24% ÷ 12 = 2% ao mês. Capitalizando 2% ao mês por 12 meses, a taxa efetiva anual é (1,02)^12 − 1 ≈ 26,82%, sempre superior à nominal quando há mais de uma capitalização no ano.',
    ['Divida a taxa nominal anual pelo nº de capitalizações: 24% ÷ 12 = 2% a.m.', 'Note que capitalizar 2% ao mês por 12 meses gera taxa efetiva anual > 24%.'],
    ['Correto: 2% a.m. efetivos, gerando ~26,82% a.a. compostos.', 'Divisão por 12 dá 2%, não 1%.', '24% a.a. seria igual à nominal apenas se fosse juro simples ou capitalização anual.', 'Com juros compostos mensais, a efetiva anual é sempre MAIOR que a nominal.', 'Existe relação exata por divisão proporcional para o período de capitalização.'],
    { type: 'ATENÇÃO', text: 'Taxa NOMINAL (24% a.a. cap. mensal) -> divide por 12 = 2% a.m. EFETIVA -> efetiva anual > nominal!', flow: ['24% ÷ 12 = 2% a.m.', 'Composto por 12 meses', 'Efetiva anual (~26,82%) > 24%'], why: 'Questão clássica da Cesgranrio sobre taxa nominal vs efetiva.' }, SRC_MF),

  q('bank-mf-005', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Um empréstimo de R$ 60.000,00 foi contratado pelo Sistema de Amortização Constante (SAC) em 12 prestações mensais, à taxa de juros de 1% ao mês. Qual será o valor exato da PRIMEIRA prestação?',
    ['R$ 5.000,00.', 'R$ 5.600,00.', 'R$ 5.500,00.', 'R$ 6.000,00.', 'R$ 5.050,00.'], 1,
    'No SAC: Amortização = 60.000 ÷ 12 = R$ 5.000,00 por mês. No 1º mês, os juros incidem sobre o saldo inicial integral: J₁ = 60.000 × 1% = R$ 600,00. Logo, a 1ª prestação é P₁ = A + J₁ = 5.000 + 600 = R$ 5.600,00.',
    ['Calcule a amortização fixa: 60.000 ÷ 12 = 5.000.', 'Calcule os juros do 1º mês sobre o saldo inicial: 1% de 60.000 = 600.', 'Some: 5.000 + 600 = 5.600.'],
    ['5.000 é apenas a cota de amortização, sem os juros.', 'Correto: R$ 5.000 (amortização) + R$ 600 (juros) = R$ 5.600,00.', '5.500 corresponderia a juros de 500.', '6.000 exigiria juros de 1.000.', '5.050 corresponderia a juros sobre apenas 5.000.'],
    { type: 'MÉTODO RÁPIDO', text: '1ª parcela do SAC = (Saldo ÷ Prazo) + (Saldo × Taxa). Simples e direto!', flow: ['A = 60k ÷ 12 = 5.000', 'J1 = 1% de 60k = 600', 'P1 = R$ 5.600,00'], why: 'Questões de 1ª ou 2ª parcela do SAC caem em quase toda prova bancária.' }, SRC_MF),

  q('bank-mf-006', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Na questão anterior (financiamento SAC de R$ 60.000,00 em 12 meses a 1% a.m., 1ª prestação de R$ 5.600,00), de quanto será o decréscimo constante das prestações a cada mês e qual o valor da SEGUNDA prestação?',
    ['Cai R$ 50,00 por mês; 2ª prestação = R$ 5.550,00.', 'Cai R$ 60,00 por mês; 2ª prestação = R$ 5.540,00.', 'Cai R$ 100,00 por mês; 2ª prestação = R$ 5.500,00.', 'Mantém constante em R$ 5.600,00.', 'Cai R$ 500,00 por mês; 2ª prestação = R$ 5.100,00.'], 0,
    'No SAC, todo mês o saldo devedor cai pelo valor da amortização (R$ 5.000,00). Logo, os juros caem todo mês em 1% × 5.000 = R$ 50,00! Assim, a 2ª prestação vale 5.600 − 50 = R$ 5.550,00.',
    ['Calcule a redução mensal do saldo devedor: R$ 5.000,00.', 'Multiplique a taxa pelo valor da amortização: 1% × 5.000 = R$ 50,00 (razão da PA decrescente).', 'Subtraia R$ 50,00 da 1ª prestação: 5.600 − 50 = R$ 5.550,00.'],
    ['Correto: as prestações do SAC formam uma PA decrescente de razão r = −(i × A) = −50.', '60 seria 1% de 6.000, não de 5.000.', '100 exigiria taxa de 2%.', 'Prestações constantes ocorrem na Price.', '500 seria 10% de 5.000.'],
    { type: 'MÉTODO RÁPIDO', text: 'Segredo do SAC: a prestação cai TODO MÊS exatamente o valor de (Taxa × Amortização)!', flow: ['A = 5.000 | i = 1%', 'Queda mensal = 50', 'P2 = 5.550,00'], why: 'Atalho poderoso que permite achar até a 10ª prestação do SAC em segundos!' }, SRC_MF),

  q('bank-mf-007', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Se a inflação oficial acumulada em um ano foi de 5% e uma aplicação financeira rendeu uma taxa nominal aparente de 15,5% no mesmo ano, qual foi a TAXA REAL aproximada (ou exata pela Equação de Fisher) dessa aplicação?',
    ['10,0% ao ano.', '10,5% ao ano.', '11,5% ao ano.', '20,5% ao ano.', '9,5% ao ano.'], 0,
    'Pela Equação de Fisher: (1 + r_real) = (1 + i_aparente) ÷ (1 + inflação) = 1,155 ÷ 1,05 = 1,10. Portanto, a taxa real exata é 1,10 − 1 = 0,10 = 10,0% ao ano! (Não basta subtrair 15,5% − 5% = 10,5%).',
    ['Aplique Fisher: (1 + r) = (1 + 0,155) ÷ (1 + 0,05).', 'Divida 1,155 por 1,05 = 1,10 -> 10,0%.'],
    ['Correto: 1,155 ÷ 1,05 = 1,10 => taxa real exata de 10,0% a.a.', '10,5% é a armadilha de apenas subtrair as taxas sem dividir (1 + i)/(1 + inf).', '11,5% não resulta da fórmula de Fisher.', '20,5% soma inflação com taxa nominal.', '9,5% subestima o rendimento real.'],
    { type: 'ATENÇÃO', text: 'Taxa Real (Fisher): (1 + real) = (1 + aparente) ÷ (1 + inflação). NUNCA apenas subtraia!', flow: ['1,155 ÷ 1,05 = 1,10', 'Subtrai 1', '10% real'], why: 'A Cesgranrio cobra Fisher com números exatos como 1,155 ÷ 1,05!' }, SRC_MF),

  q('bank-mf-008', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'easy',
    'Um banco oferece duas taxas equivalentes no regime de juros simples: 3% ao mês equivale, em 1 ano (12 meses), à taxa simples anual de:',
    ['36% ao ano.', '42,58% ao ano.', '18% ao ano.', '24% ao ano.', '30% ao ano.'], 0,
    'No regime de juros SIMPLES, taxas equivalentes e proporcionais coincidem: basta multiplicar a taxa mensal pela quantidade de meses no ano -> 3% × 12 = 36% ao ano. (Já em juros compostos seria 1,03^12 − 1 ≈ 42,58%).',
    ['Verifique o regime: JUROS SIMPLES.', 'Multiplique 3% × 12 = 36% ao ano.'],
    ['Correto: em juros simples, 3% a.m. × 12 = 36% ao ano.', '42,58% seria a taxa equivalente em juros COMPOSTOS.', '18% equivale a apenas 6 meses (semestre).', '24% equivale a 2% ao mês.', '30% equivale a 2,5% ao mês.'],
    { type: 'EXATO', text: 'Juros Simples: taxa proporcional = taxa equivalente (multiplica direto). Juros Compostos: usa potência (1+i)^n.', flow: ['Juros Simples', '3% × 12 meses', '36% ao ano'], why: 'Atenção sempre ao regime informado no enunciado!' }, SRC_MF),

  q('bank-mf-009', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Na lógica proposicional aplicada a regras de concessão de crédito, considere verdadeira a condicional: "Se o score for alto, então o crédito será aprovado". Uma afirmação logicamente equivalente a essa regra é:',
    [
      'Se o crédito não for aprovado, então o score não é alto.',
      'Se o crédito for aprovado, então o score é alto.',
      'O score é alto e o crédito não é aprovado.',
      'Se o score não for alto, então o crédito não será aprovado.',
      'O score é alto ou o crédito não é aprovado.'
    ], 0,
    'A contrapositiva de P → Q é ~Q → ~P (nega ambos e inverte a ordem). Logo, "Se o score for alto → crédito aprovado" equivale a "Se o crédito não for aprovado → o score não é alto".',
    ['Aplique a contrapositiva de P → Q: ~Q → ~P.', 'Descarte a recíproca (Q → P) e a inversa (~P → ~Q).'],
    ['Correto: ~Q → ~P é logicamente equivalente a P → Q.', 'Q → P é a recíproca (não equivalente).', 'P ∧ ~Q é a negação da condicional.', '~P → ~Q é a inversa (não equivalente).', 'P ∨ ~Q equivale a Q → P, não a P → Q.'],
    { type: 'EXATO', text: 'Contrapositiva de P → Q: nega tudo e inverte (~Q → ~P).', flow: ['P → Q', 'Inverte e nega', '~Q → ~P'], why: 'Presente nas provas de BNB, BB e Caixa.' }, SRC_MF),

  q('bank-mf-010', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Em uma agência bancária, 60 clientes contrataram cartão de crédito, 50 contrataram seguro residencial e 20 contrataram ambos os produtos em certa semana. Quantos clientes distintos contrataram pelo menos um desses dois produtos?',
    ['90 clientes.', '110 clientes.', '130 clientes.', '70 clientes.', '80 clientes.'], 0,
    'Pelo princípio da inclusão-exclusão da teoria dos conjuntos, subtrai-se a interseção para não contar duas vezes quem contratou ambos: n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 60 + 50 − 20 = 90 clientes distintos.',
    ['Some os dois conjuntos: 60 + 50 = 110.', 'Subtraia a interseção contada duas vezes: 110 − 20 = 90.'],
    ['Correto: 60 + 50 − 20 = 90 clientes.', '110 ignora a subtração da interseção.', '130 soma a interseção em vez de subtrair.', '70 representa quem contratou SOMENTE um dos dois (40 + 30).', '80 decorre de conta incorreta.'],
    { type: 'EXATO', text: 'União = n(A) + n(B) − n(A ∩ B).', flow: ['60 + 50 = 110', '110 − 20', '90 clientes'], why: 'Conjuntos cai em RLM e Estatística.' }, SRC_MF),

  q('bank-mf-011', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'hard',
    'Sobre o comportamento dos montantes nos regimes de juros simples e juros compostos para uma mesma taxa positiva i > 0 e mesmo capital C > 0, é CORRETO afirmar que:',
    [
      'Para t = 1 período os montantes são iguais; para t > 1 período os juros compostos são maiores; e para 0 < t < 1 período (ex.: meio período) os juros simples geram montante ligeiramente maior.',
      'Os juros compostos são sempre maiores que os simples para qualquer t > 0, inclusive para t = 0,5.',
      'Os juros simples superam os juros compostos quando o prazo é de 10 anos.',
      'Para t = 1 período, os juros compostos já rendem o dobro dos juros simples.',
      'As duas curvas nunca se cruzam em nenhum ponto positivo.'
    ], 0,
    'Comparando (1 + i·t) com (1 + i)^t: em t = 0 e t = 1 os valores coincidem. Para 0 < t < 1, a reta dos juros simples passa ACIMA da curva exponencial dos compostos (M_simples > M_composto). A partir de t > 1, a exponencial dispara acima (M_composto > M_simples).',
    ['Teste em 3 faixas de tempo: 0 < t < 1, t = 1 e t > 1.', 'Lembre a pegadinha matemática de 0 < t < 1: simples > compostos!'],
    ['Correto: descreve exatamente a relação matemática entre a reta linear (simples) e a exponencial (composto).', 'Para 0 < t < 1, a exponencial fica abaixo da reta linear.', 'Em prazos longos (t > 1), os compostos superam amplamente os simples.', 'Em t = 1, M_simples = C(1+i) = M_composto.', 'As curvas se encontram exatamente em t = 0 e t = 1.'],
    { type: 'ATENÇÃO', text: '0 < t < 1: Simples > Composto | t = 1: Iguais | t > 1: Composto > Simples!', flow: ['t < 1 -> Simples vence', 't = 1 -> Empate', 't > 1 -> Composto vence'], why: 'Clássica questão teórica de Matemática Financeira da Cesgranrio.' }, SRC_MF),

  q('bank-mf-012', 'bank-matfin-juros-sistemas', 'matfin-juros-descontos', C3, 'Matemática Financeira e RLM', 'Juros, Taxas Equivalentes, Desconto, SAC e Price', 'common', 'medium',
    'Uma carteira de investimentos caiu 20% em um mês de turbulência de mercado. De quanto precisa subir no mês seguinte, sobre o novo patamar, apenas para voltar exatamente ao valor inicial?',
    ['20%.', '22%.', '25%.', '30%.', '40%.'], 2,
    'Suponha capital inicial = 100. Após queda de 20%, cai para 80. Para voltar de 80 para 100, precisa subir 20 sobre uma base de 80: 20 ÷ 80 = 1/4 = 0,25 = 25%.',
    ['Simule com base 100: 100 − 20% = 80.', 'Calcule o ganho necessário sobre 80: (100 − 80) ÷ 80 = 20 ÷ 80 = 25%.'],
    ['Subir 20% sobre 80 daria apenas 96 (80 × 1,20 = 96).', '22% daria 97,6.', 'Correto: 80 × 1,25 = 100 (alta necessária de 25%).', '30% daria 104.', '40% daria 112.'],
    { type: 'ATENÇÃO', text: 'Caiu 20% (0,80)? Para voltar a 1,00 faça 1 ÷ 0,80 = 1,25 => precisa subir 25%!', flow: ['100 -> 80', 'Falta 20 sobre 80', '20/80 = 25%'], why: 'Percentual assimétrico é recorrente em matemática financeira.' }, SRC_MF),

  // --- ATENDIMENTO, VENDAS E ÉTICA BANCÁRIA (16) ---
  q('bank-vd-001', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'Um cliente solicita financiamento imobiliário ou empréstimo pessoal na agência e o atendente afirma que o crédito só será aprovado se ele contratar também um título de capitalização e um seguro residencial. Essa conduta configura:',
    [
      'Venda casada, prática abusiva expressamente proibida pelo Código de Defesa do Consumidor (art. 39, I, do CDC).',
      'Cross-selling consultivo lícito e obrigatório pelas normas do Banco Central.',
      'Up-selling ético recomendado pelos órgãos de defesa do consumidor.',
      'Direito potestativo da instituição financeira amparado pela Súmula 297 do STJ.',
      'Operação de hedge cambial vinculada ao crédito.'
    ], 0,
    'Nos termos do art. 39, inciso I, do CDC (aplicável aos bancos conforme a Súmula 297 do STJ), é vedado condicionar o fornecimento de produto ou serviço ao fornecimento de outro produto ou serviço (venda casada). Oferta opcional é lícita; imposição condicional é ilegal.',
    ['Verifique se houve imposição condicionada ("só será aprovado se contratar outro produto").', 'Associe à proibição legal do art. 39, I, do CDC (venda casada).'],
    ['Correto: condicionar a concessão de crédito à compra de outro produto é venda casada ilícita.', 'Cross-selling é oferta complementar opcional; impor como condição é crime/ilícito consumerista.', 'Up-selling é upgrade opcional do mesmo produto.', 'A Súmula 297 do STJ justamente aplica o CDC contra práticas abusivas dos bancos.', 'Não tem relação com hedge cambial.'],
    { type: 'ATENÇÃO', text: 'Oferta opcional = Cross-selling (lícito). "Só libera se comprar seguro/título" = VENDA CASADA (proibida!).', flow: ['Condiciona crédito a outro produto', 'Art. 39, I CDC', 'Venda casada ilícita'], why: 'Questão mais cobrada sobre ética e CDC bancário na Cesgranrio.' }, SRC_VD),

  q('bank-vd-002', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'Durante o atendimento, após o cliente contratar uma conta corrente digital, o gerente identifica a necessidade de proteção familiar e oferece de forma opcional um seguro de vida complementar. Essa estratégia comercial denomina-se:',
    ['Cross-selling (venda cruzada).', 'Up-selling coercitivo.', 'Venda casada obrigatória.', 'Dumping bancário.', 'Churn involuntário.'], 0,
    'Cross-selling (venda cruzada) consiste em ofertar produtos ou serviços complementares àquele que o cliente já está adquirindo (ex.: conta + seguro ou cartão), sem imposição abusiva. Já Up-selling oferece uma versão superior/mais completa do mesmo produto.',
    ['Identifique oferta de produto COMPLEMENTAR distinto (conta + seguro).', 'Associe a Cross-selling; se fosse conta básica -> conta premium, seria Up-selling.'],
    ['Correto: ofertar produto complementar opcional caracteriza cross-selling.', 'Up-selling refere-se a upgrade de categoria do mesmo produto, e nunca coercitivo.', 'Sem imposição condicional, não há venda casada.', 'Dumping é prática de preço predatório abaixo do custo.', 'Churn é taxa de cancelamento/evasão de clientes.'],
    { type: 'EXATO', text: 'Cross-selling = produto COMPLEMENTAR. Up-selling = versão SUPERIOR do mesmo produto.', flow: ['Conta + Seguro opcional', 'Produto complementar', 'Cross-selling'], why: 'Conceito essencial em Vendas e Negociação (BB e Caixa).' }, SRC_VD),

  q('bank-vd-003', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Na metodologia de vendas consultivas SPIN Selling aplicada ao atendimento bancário, as perguntas de "Implicação" (I) têm como objetivo principal:',
    [
      'Fazer o cliente perceber as consequências e impactos financeiros negativos de não resolver o problema identificado (ex.: o custo acumulado de pagar juros altos no rotativo).',
      'Coletar apenas dados cadastrais iniciais como CPF, endereço e estado civil.',
      'Impor o fechamento imediato do contrato sem ouvir as objeções do cliente.',
      'Criticar a concorrência com informações falsas para gerar medo.',
      'Substituir a assinatura do termo de adesão por gravação informal.'
    ], 0,
    'No método SPIN: Situação (entender o contexto atual), Problema (identificar dores/necessidades), Implicação (explorar o impacto/custo de manter o problema sem solução) e Necessidade de Solução (levar o cliente a enxergar o valor da solução proposta).',
    ['Decore a sigla SPIN: S (Situação) -> P (Problema) -> I (Implicação) -> N (Necessidade de Solução).', 'Implicação = consequências/efeitos de não agir.'],
    ['Correto: perguntas de Implicação ampliam a percepção de urgência sobre os efeitos do problema.', 'Dados iniciais pertencem às perguntas de Situação.', 'Venda consultiva respeita o ritmo e as objeções do cliente.', 'Concorrência desleal viola o código de ética bancária.', 'Não dispensa formalização contratual.'],
    { type: 'MÉTODO RÁPIDO', text: 'SPIN: Situação (contexto) -> Problema (dor) -> Implicação (consequência da dor) -> Necessidade de Solução (benefício).', flow: ['I = Implicação', 'Consequência do problema', 'Gera senso de valor'], why: 'Técnica de vendas consultivas muito cobrada no Banco do Brasil.' }, SRC_VD),

  q('bank-vd-004', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'De acordo com a Súmula nº 297 do Superior Tribunal de Justiça (STJ), qual é a relação jurídica entre o Código de Defesa do Consumidor (CDC) e as operações realizadas por instituições financeiras?',
    [
      'O Código de Defesa do Consumidor é aplicável às instituições financeiras.',
      'O CDC aplica-se apenas a lojas comerciais, estando os bancos totalmente imunes às suas regras.',
      'O CDC só incide sobre contas poupança, não alcançando empréstimos nem cartões.',
      'As normas do CDC são substituídas por resoluções internas de cada banco privado.',
      'Bancos públicos estaduais e federais ficam isentos do CDC.'
    ], 0,
    'A Súmula nº 297 do STJ pacificou em definitivo: "O Código de Defesa do Consumidor é aplicável às instituições financeiras", garantindo dever de transparência, informação clara sobre taxas (CET), proibição de cláusulas abusivas e venda casada.',
    ['Recorde a redação literal da Súmula 297 do STJ.', 'Confirme aplicação plena do CDC aos bancos públicos e privados.'],
    ['Correto: redação literal da Súmula 297 do STJ.', 'Os bancos estão plenamente sujeitos ao CDC.', 'Alcança contratos bancários, cartões, financiamentos e serviços.', 'Normas internas nunca afastam lei federal de ordem pública (CDC).', 'Bancos públicos e privados respondem igualmente perante o CDC.'],
    { type: 'EXATO', text: 'Súmula 297 STJ: "O Código de Defesa do Consumidor é aplicável às instituições financeiras."', flow: ['Relação bancária', 'Súmula 297 STJ', 'CDC aplicável'], why: 'Súmula mais importante do atendimento bancário.' }, SRC_VD),

  q('bank-vd-005', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Na estratégia de atendimento Omnichannel (omnicanalidade) adotada pelos grandes bancos modernos, o diferencial central para a experiência do cliente consiste em:',
    [
      'Integrar perfeitamente todos os canais (app, internet banking, WhatsApp, central telefônica e agência física) de modo que o histórico e o atendimento continuem sem rupturas entre eles.',
      'Obrigar o cliente a repetir todo o relato do zero cada vez que muda do aplicativo para a agência.',
      'Fechar todos os canais digitais mantendo apenas atendimento por carta registrada.',
      'Criar canais isolados que não compartilham informações entre si (silos).',
      'Atender apenas clientes de alta renda nos canais digitais.'
    ], 0,
    'Enquanto o modelo Multicanal oferece vários canais separados (silos sem integração), o Omnichannel integra todos os pontos de contato em uma jornada única contínua: o cliente pode iniciar uma simulação no aplicativo e concluí-la na agência mantendo todo o contexto.',
    ['Diferencie Multicanal (vários canais isolados) de Omnichannel (canais integrados com continuidade).', 'Escolha integração contínua sem atrito.'],
    ['Correto: define com precisão a experiência integrada Omnichannel.', 'Repetir o relato do zero é falha clássica de canais não integrados.', 'Omnichannel valoriza tanto o digital quanto o presencial integrados.', 'Silos isolados caracterizam multicanalidade tradicional, não omnichannel.', 'Atendimento digital busca inclusão e escala para toda a base.'],
    { type: 'EXATO', text: 'Multicanal = vários canais separados. Omnichannel = todos os canais INTEGRADOS na mesma jornada.', flow: ['App + WhatsApp + Agência', 'Histórico unificado', 'Omnichannel'], why: 'Tema recorrente de marketing e atendimento bancário.' }, SRC_VD),

  q('bank-vd-006', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'No atendimento presencial de agências bancárias (Lei nº 10.048/2000 e Lei nº 14.626/2023), têm direito a atendimento prioritário imediato:',
    [
      'Pessoas com deficiência, pessoas com transtorno do espectro autista, pessoas idosas (60+ anos, com prioridade especial aos 80+), gestantes, lactantes, pessoas com crianças de colo, obesos e doadores de sangue (conforme lei).',
      'Apenas clientes que possuam aplicações financeiras superiores a R$ 500 mil.',
      'Somente servidores públicos federais fardados em serviço.',
      'Exclusivamente aposentados com mais de 75 anos, excluindo gestantes e pessoas com deficiência.',
      'Qualquer cliente que pague tarifa avulsa de urgência no caixa.'
    ], 0,
    'A Lei nº 10.048/2000 (atualizada pela Lei nº 14.626/2023) garante atendimento prioritário em instituições financeiras a pessoas com deficiência, pessoas com transtorno do espectro autista (TEA), idosos com 60+ anos (prioridade especial 80+), gestantes, lactantes, pessoas com criança de colo, obesos, pessoas com mobilidade reduzida e doadores de sangue (mediante comprovante nos termos legais).',
    ['Consulte o rol da Lei nº 10.048/2000 e suas atualizações.', 'Descarte critérios ilegais baseados em renda ou tarifa paga.'],
    ['Correto: contempla o rol legal atualizado de atendimento prioritário.', 'Renda ou saldo aplicado nunca define prioridade legal de atendimento.', 'Não é restrito a servidores fardados.', 'Gestantes e PcD estão expressamente protegidos na lei.', 'Não se cobra tarifa para exercer direito legal de prioridade.'],
    { type: 'EXATO', text: 'Prioridade Legal (Lei 10.048/00): PcD, TEA, Idoso 60+ (especial 80+), Gestante, Lactante, Criança de colo, Obeso, Mobilidade reduzida e Doador de sangue.', flow: ['Atendimento prioritário', 'Lei 10.048/2000', 'Independente de renda'], why: 'Lei obrigatória na rotina de qualquer caixa/atendente bancário.' }, SRC_VD),

  q('bank-vd-007', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'No relacionamento pós-venda e na fidelização de clientes bancários, o indicador NPS (Net Promoter Score) mede principalmente:',
    [
      'O grau de lealdade e disposição do cliente em recomendar o banco/serviço a amigos e familiares (classificando em Promotores, Neutros e Detratores).',
      'O lucro líquido trimestral obtido com tarifas de manutenção.',
      'A velocidade média de processamento do servidor de banco de dados.',
      'A quantidade de agências físicas fechadas no semestre.',
      'O percentual de inadimplência do cartão de crédito.'
    ], 0,
    'O NPS (Net Promoter Score) avalia a lealdade do cliente com base na pergunta "De 0 a 10, o quanto você recomendaria a empresa?": notas 9–10 são Promotores, 7–8 Neutros e 0–6 Detratores. O cálculo é (% Promotores − % Detratores).',
    ['Lembre a pergunta-chave do NPS: "O quanto você recomendaria...?".', 'NPS = % Promotores (9–10) − % Detratores (0–6).'],
    ['Correto: mede lealdade e propensão à recomendação.', 'Não mede lucro contábil de tarifas.', 'Não é métrica técnica de servidor de TI.', 'Não mede fechamento de agências.', 'Não mede inadimplência financeira.'],
    { type: 'EXATO', text: 'NPS = % Promotores (9–10) − % Detratores (0–6). Neutros (7–8) não entram na subtração!', flow: ['Lealdade do cliente', 'Notas 9-10 vs 0-6', 'NPS'], why: 'Métrica de qualidade de atendimento muito cobrada no BB e na Caixa.' }, SRC_VD),

  q('bank-vd-008', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Na negociação comercial bancária, quando um cliente apresenta uma objeção ("A taxa desse financiamento está alta comparada ao outro banco"), a postura consultiva mais eficaz e ética consiste em:',
    [
      'Praticar escuta ativa, validar a preocupação do cliente, comparar o Custo Efetivo Total (CET) e os benefícios reais agregados sem denegrir o concorrente.',
      'Interromper o cliente imediatamente dizendo que ele não entende de finanças.',
      'Inventar defeitos falsos sobre o banco concorrente para assustar o cliente.',
      'Omitir tarifas e seguros embutidos para exibir uma taxa mensal artificialmente menor.',
      'Encerrar o atendimento na hora porque objeção significa recusa definitiva.'
    ], 0,
    'Na venda consultiva ética, objeção representa pedido de esclarecimento ou comparação de valor: deve-se ouvir com empatia (escuta ativa), apresentar transparência total pelo CET (Custo Efetivo Total, exigência do BACEN/CDC) e argumentar com valor real sem antiética contra concorrentes.',
    ['Identifique a técnica de contorno de objeções: escuta ativa + transparência (CET) + valor.', 'Descarte agressividade, omissão de custos ou difamação de concorrente.'],
    ['Correto: escuta ativa, transparência pelo CET e foco em valor agregado.', 'Confrontar ou desqualificar o cliente destrói o rapport.', 'Difamar concorrentes viola a ética corporativa.', 'Omitir custos viola normas de transparência do BACEN e o CDC.', 'Objeção é oportunidade de diálogo, não recusa final automática.'],
    { type: 'EXATO', text: 'Contorno de objeções ético = Escuta ativa + Transparência do CET + Benefícios reais.', flow: ['Objeção de taxa', 'Escuta + CET claro', 'Valor sem antiética'], why: 'Padrão de resposta esperado pela Cesgranrio em Vendas.' }, SRC_VD),

  q('bank-vd-009', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'De acordo com as normas de transparência do Banco Central e do CDC, o Custo Efetivo Total (CET) informado obrigatoriamente ao cliente antes da contratação de um empréstimo representa:',
    [
      'A taxa percentual anual que engloba todos os encargos e despesas da operação (juros, tributos/IOF, tarifas, seguros obrigatórios ou opcionais contratados e demais custos).',
      'Apenas a taxa básica de juros nominal sem considerar IOF nem tarifas.',
      'Somente o valor da tarifa de abertura de cadastro isolada.',
      'O lucro líquido esperado pelo acionista do banco na operação.',
      'A multa aplicada exclusivamente se o cliente quitar antecipadamente.'
    ], 0,
    'O CET (Resolução CMN nº 3.517/2007 / consolidada) expressa em percentual anual todos os custos reais do crédito para o consumidor — somando taxa de juros, IOF, tarifas, registros e seguros vinculados — permitindo comparar propostas entre bancos de forma honesta.',
    ['Defina CET: Custo Efetivo TOTAL (juros + IOF + tarifas + despesas).', 'Serve para comparação transparente entre instituições.'],
    ['Correto: inclui juros e todos os demais encargos financeiros da operação.', 'Desconsiderar IOF e tarifas é justamente o erro que o CET corrige.', 'Não é apenas uma tarifa isolada.', 'Não mede lucro do acionista.', 'Quitação antecipada tem direito à redução proporcional de juros (art. 52, § 2º, CDC).'],
    { type: 'EXATO', text: 'CET = Juros + IOF + Tarifas + Despesas (tudo em % anual para comparar bancos!).', flow: ['Antes de contratar crédito', 'Todos os custos inclusos', 'CET'], why: 'Item fundamental de transparência no crédito bancário.' }, SRC_VD),

  q('bank-vd-010', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Segundo o art. 52, § 2º, do Código de Defesa do Consumidor, quando um cliente bancário decide realizar a liquidação (quitação) antecipada de um financiamento ou empréstimo parcelado, ele tem direito legal a:',
    [
      'Redução proporcional dos juros e demais acréscimos correspondentes ao período antecipado.',
      'Pagar todos os juros futuros até a última parcela como se não tivesse antecipado.',
      'Pagar uma multa punitiva adicional de 20% por quitar antes do vencimento.',
      'Perder o bem financiado caso pague mais de três parcelas juntas.',
      'Solicitar a devolução de todas as parcelas já pagas anteriormente.'
    ], 0,
    'O art. 52, § 2º, do CDC assegura ao consumidor a liquidação antecipada do débito, total ou parcialmente, mediante redução proporcional dos juros e demais acréscimos.',
    ['Consulte o art. 52, § 2º, do CDC.', 'Garante quitação antecipada com abatimento proporcional dos juros futuros.'],
    ['Correto: previsão expressa do art. 52, § 2º, do CDC.', 'Cobrar juros futuros não transcorridos é ilegal.', 'Não cabe multa punitiva por liquidação antecipada para pessoa física/microempresa nos termos regulatórios.', 'Quitação antecipa a liberação do bem, não a perda.', 'Parcelas vencidas e pagas liquidaram o período correspondente.'],
    { type: 'EXATO', text: 'CDC Art. 52, § 2º: quitou empréstimo antes? Tem direito à REDUÇÃO proporcional dos juros!', flow: ['Liquidação antecipada', 'Art. 52, § 2º CDC', 'Abatimento de juros'], why: 'Direito do consumidor muito cobrado em atendimento bancário.' }, SRC_VD),

  q('bank-vd-011', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'Na ética profissional e nas normas de compliance dos bancos públicos, qual conduta do empregado configura grave conflito de interesses e infração ética?',
    [
      'Aceitar presentes caros, comissões ou viagens pagas por cliente ou fornecedor em troca de priorizar ou aprovar uma operação de crédito ou licitação.',
      'Tratar todos os clientes com cortesia, impessoalidade e sigilo cadastral.',
      'Recusar brindes acima do limite simbólico institucional e reportar tentativa de suborno ao canal de compliance.',
      'Documentar formalmente as etapas da análise de crédito no sistema corporativo.',
      'Explicar claramente os riscos de um investimento antes da aplicação.'
    ], 0,
    'Os Códigos de Ética das instituições financeiras públicas proíbem receber vantagens pessoais, presentes acima de valor simbólico, comissões ou favores de clientes/fornecedores que comprometam a imparcialidade e a moralidade administrativa.',
    ['Identifique conduta que viola imparcialidade e moralidade pública.', 'Aceitar vantagens pessoais em troca de favorecimento configura conflito de interesses e falta grave.'],
    ['Correto: receber vantagem de cliente/fornecedor compromete a imparcialidade e viola o Código de Ética.', 'Cortesia e sigilo são deveres éticos.', 'Recusar brindes impróprios e reportar é conduta íntegra.', 'Registrar formalmente traz transparência e auditoria.', 'Alertar sobre riscos cumpre o dever de suitability/informação.'],
    { type: 'EXATO', text: 'Ética bancária: imparcialidade + sigilo + recusa a presentes/favores que gerem conflito de interesses.', flow: ['Vantagem de cliente/fornecedor', 'Quebra imparcialidade', 'Infração ética grave'], why: 'Questão clássica de ética no serviço público bancário.' }, SRC_VD),

  q('bank-vd-012', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'No mercado de investimentos bancários, a análise de "Suitability" (Análise do Perfil do Investidor - API) obrigatória pela CVM tem como finalidade:',
    [
      'Verificar a adequação dos produtos de investimento recomendados aos objetivos financeiros, horizonte de tempo, situação patrimonial e tolerância a risco do cliente.',
      'Garantir rentabilidade fixa mínima de 2% ao mês em fundos de ações.',
      'Substituir a assinatura do cliente no contrato de abertura de conta.',
      'Permitir que o gerente aplique o dinheiro do cliente em derivativos arriscados sem perguntar.',
      'Isentar o investidor do pagamento de Imposto de Renda.'
    ], 0,
    'O Suitability (API - Análise de Perfil do Investidor) impede que a instituição recomende produtos incompatíveis com o perfil (conservador, moderado ou arrojado), objetivos e liquidez necessária do cliente.',
    ['Associe Suitability à palavra "adequação" (suitable) ao perfil do investidor.', 'Considera objetivo, situação financeira e conhecimento/tolerância a risco.'],
    ['Correto: garante que o produto ofertado seja adequado ao perfil do cliente.', 'Renda variável nunca garante rentabilidade fixa.', 'Não substitui formalização contratual.', 'Aplicação sem ciência ou fora do perfil viola gravemente a regulação.', 'Suitability não altera regras tributárias.'],
    { type: 'EXATO', text: 'Suitability (API) = adequar o investimento ao perfil (Conservador/Moderado/Arrojado) e objetivos do cliente.', flow: ['Objetivo + Prazo + Risco', 'Análise API', 'Produto adequado'], why: 'Regra central de vendas de investimentos na agência.' }, SRC_VD),

  q('bank-vd-013', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Na segmentação de clientes no varejo bancário, qual critério combina variáveis comportamentais e ciclo de vida para ofertar soluções sob medida, em vez de oferecer o mesmo pacote padronizado para todos?',
    [
      'Segmentação por perfil/ciclo de vida e comportamento de consumo (ex.: universitário, produtor rural, MEI, aposentado, alta renda), permitindo personalização da proposta de valor.',
      'Atendimento único massificado idêntico sem análise de dados.',
      'Classificação discriminatória proibida por cor ou crença religiosa.',
      'Sorteio aleatório mensal de produtos para envio de spam.',
      'Exclusão completa de microempreendedores do portfólio bancário.'
    ], 0,
    'A segmentação estratégica combina critérios demográficos, econômicos (renda/faturamento), geográficos e comportamentais/ciclo de vida para adequar canais, tarifas e produtos às necessidades reais de cada público.',
    ['Identifique segmentação estratégica de marketing bancário.', 'Foque em personalização por necessidades e ciclo de vida.'],
    ['Correto: combina variáveis de perfil e comportamento para entregar valor direcionado.', 'Marketing de massa sem segmentação gera baixa conversão e insatisfação.', 'Discriminação ilícita viola a Constituição e o CDC.', 'Envio aleatório de spam reduz confiança e gera cancelamentos.', 'MEIs formam segmento estratégico relevante para os bancos.'],
    { type: 'EXATO', text: 'Segmentação bancária eficaz = agrupar por perfil/renda/comportamento para personalizar oferta e canal.', flow: ['Perfil + Ciclo de vida', 'Oferta sob medida', 'Maior conversão'], why: 'Base de marketing de serviços financeiros.' }, SRC_VD),

  q('bank-vd-014', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Quando um consumidor contrata um produto ou serviço bancário FORA do estabelecimento comercial (por telefone, aplicativo ou internet banking), qual direito específico está assegurado pelo art. 49 do Código de Defesa do Consumidor?',
    [
      'Direito de arrependimento em até 7 (sete) dias corridos a contar da assinatura ou do ato de recebimento, com devolução imediata dos valores eventualmente pagos.',
      'Prazo máximo de 2 horas após o clique para desistir, pagando multa de 30%.',
      'Proibição absoluta de cancelamento em contratações digitais.',
      'Obrigação de comparecer pessoalmente em cartório para cancelar.',
      'Direito de arrependimento válido apenas para compras presenciais no balcão da agência.'
    ], 0,
    'O art. 49 do CDC assegura o direito de arrependimento no prazo de 7 dias sempre que a contratação ocorrer fora do estabelecimento comercial (especialmente por telefone ou internet), devendo eventuais valores pagos ser restituídos de imediato e corrigidos.',
    ['Lembre o prazo do art. 49 do CDC: 7 dias.', 'Aplica-se a contratações à distância (fora da agência física).'],
    ['Correto: 7 dias para desistência em contratação fora do estabelecimento comercial.', 'O prazo legal é 7 dias e sem multa.', 'O cancelamento é direito legal irrenunciável.', 'Não exige reconhecimento em cartório.', 'No balcão presencial não se aplica automaticamente o art. 49 (vale para contratação à distância).'],
    { type: 'EXATO', text: 'Art. 49 CDC (contratação digital/telefone) = Direito de Arrependimento em 7 dias (sem multa!).', flow: ['Fora da agência (app/fone)', 'Art. 49 CDC', '7 dias para desistir'], why: 'Muito importante com a digitalização do atendimento bancário.' }, SRC_VD),

  q('bank-vd-015', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'medium',
    'Na estrutura de canais de atendimento de um banco, qual é a função específica da OUVIDORIA em relação ao SAC (Serviço de Atendimento ao Consumidor)?',
    [
      'A Ouvidoria atua em última instância interna, recebendo reclamações que não foram solucionadas satisfatoriamente pelo SAC ou canais primários de atendimento.',
      'A Ouvidoria substitui o caixa eletrônico para saques em espécie.',
      'O SAC é instância superior à Ouvidoria para revisar decisões judiciais.',
      'A Ouvidoria serve apenas para vender títulos de capitalização por telefone.',
      'Não existe distinção nem prazo regulatório de resposta para a Ouvidoria.'
    ], 0,
    'Segundo a Resolução CMN nº 4.860/2020, a Ouvidoria das instituições financeiras funciona como canal de segunda/última instância para solucionar demandas não resolvidas no atendimento habitual (agência, SAC), atuando com independência e prazo regulatório máximo de resposta (em regra até 10 dias úteis).',
    ['Ordene os níveis de atendimento: Agência/App/SAC (1ª instância) -> Ouvidoria (última instância interna).', 'Lembre que a Ouvidoria também propõe melhorias sistêmicas à alta administração.'],
    ['Correto: a Ouvidoria atua como última instância quando os canais primários/SAC não resolveram.', 'Ouvidoria não realiza transações de caixa.', 'Inverteu a hierarquia: a Ouvidoria é instância superior ao SAC.', 'Ouvidoria não é canal comercial de vendas.', 'Há regras e prazos rígidos do CMN/BACEN para Ouvidoria.'],
    { type: 'EXATO', text: 'Fluxo de reclamação: Atendimento/SAC (1º nível) -> Ouvidoria (última instância interna, independente).', flow: ['SAC não resolveu', 'Segunda instância', 'Ouvidoria'], why: 'Estrutura regulatória cobrada em Caixa e BB.' }, SRC_VD),

  q('bank-vd-016', 'bank-vendas-atendimento', 'bank-vendas', BB_CEF, 'Atendimento, Vendas e Ética Bancária', 'Vendas Consultivas, Atendimento Bancário, CDC e Ética', 'bb_cef', 'easy',
    'Na etapa de pós-venda de um atendimento bancário consultivo, acompanhar se o cliente conseguiu ativar o aplicativo, utilizar os benefícios do produto contratado e esclarecer dúvidas iniciais gera principalmente:',
    [
      'Retenção, confiança, redução de cancelamentos (churn) e novas oportunidades futuras de negócio.',
      'Aumento imediato da taxa Selic pelo Copom.',
      'Quebra automática do sigilo bancário na internet.',
      'Cancelamento automático do FGC na conta do cliente.',
      'Substituição das metas comerciais por ausência de contato.'
    ], 0,
    'O pós-venda transforma uma venda pontual em relacionamento sustentável: garante que o cliente perceba o valor entregue, reduz arrependimentos/reclamações, eleva o NPS e fortalece a retenção e indicações.',
    ['Avalie os benefícios do pós-venda ativo.', 'Relacione à retenção, satisfação e redução de cancelamentos.'],
    ['Correto: consolida relacionamento, reduz churn e eleva fidelização.', 'Atendimento pós-venda não altera a taxa Selic.', 'Acompanhamento legítimo respeita sigilo e LGPD.', 'Não afeta cobertura do FGC.', 'Pós-venda potencializa resultados comerciais sustentáveis.'],
    { type: 'EXATO', text: 'Pós-venda eficaz = menos churn + maior NPS + relacionamento duradouro.', flow: ['Acompanhar uso inicial', 'Gerar confiança', 'Retenção + Fidelização'], why: 'Fecha o ciclo de Vendas Consultivas.' }, SRC_VD),

  // --- TECNOLOGIA DA INFORMAÇÃO E COMUNICAÇÃO (16) ---
  q('bank-ti-001', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'easy',
    'Um cliente recebe um SMS ou e-mail com aparência oficial do banco afirmando que sua conta será bloqueada em 2 horas caso não clique no link para confirmar senha e token. Esse golpe de engenharia social denomina-se:',
    ['Phishing (ou Smishing quando via SMS).', 'Firewall de borda.', 'Backup diferencial.', 'Tokenização segura.', 'Balanceamento de carga.'], 0,
    'Phishing (e suas variantes Smishing via SMS e Vishing via voz) utiliza mensagens falsas com senso de urgência simulando bancos ou órgãos legítimos para enganar o usuário e capturar senhas, tokens ou dados bancários.',
    ['Identifique os sinais: urgência artificial + link falso simulando banco + pedido de senha/token.', 'Associe a Phishing / Engenharia Social.'],
    ['Correto: phishing busca pescar credenciais explorando medo ou urgência.', 'Firewall é barreira legítima de filtragem de rede.', 'Backup diferencial é rotina de cópia de segurança.', 'Tokenização protege dados sensíveis de pagamento.', 'Balanceamento de carga distribui requisições entre servidores.'],
    { type: 'EXATO', text: 'Link falso com urgência pedindo senha/token = Phishing (SMS = Smishing | Ligação = Vishing).', flow: ['Falsa urgência bancária', 'Engenharia social', 'Phishing'], why: 'Golpe número 1 cobrado em TI para bancos.' }, SRC_TI),

  q('bank-ti-002', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'easy',
    'Qual categoria de código malicioso (malware) sequestra os arquivos de um servidor ou estação bancária por meio de criptografia forte e exige pagamento de resgate (geralmente em criptoativos) para liberar a chave?',
    ['Ransomware.', 'Adware.', 'Spyware.', 'Cookie de sessão.', 'Antispam.'], 0,
    'O Ransomware criptografa os dados da vítima tornando-os inacessíveis e exibe mensagem exigindo pagamento de resgate. A principal medida preventiva contra perda de dados por ransomware é manter backups regulares desconectados/imutáveis (regra 3-2-1).',
    ['Associe criptografia sequestradora + resgate ao termo "ransom" -> Ransomware.', 'Lembre a principal prevenção: backup isolado/imutável.'],
    ['Correto: Ransomware sequestra dados por criptografia.', 'Adware apenas exibe anúncios indesejados.', 'Spyware monitora e coleta informações em sigilo.', 'Cookies guardam preferências e sessões web.', 'Antispam filtra mensagens não solicitadas.'],
    { type: 'EXATO', text: 'Ransomware = sequestro por criptografia + pedido de resgate. Prevenção = Backup off-line/imutável.', flow: ['Arquivos criptografados', 'Pedido de resgate', 'Ransomware'], why: 'Tema crítico de segurança cibernética bancária.' }, SRC_TI),

  q('bank-ti-003', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Na Segurança da Informação bancária, a sigla CID (ou CIA) reúne os três pilares fundamentais: Confidencialidade, Integridade e Disponibilidade. Quando um ataque DDoS tira o aplicativo do banco do ar impedindo os clientes de acessar suas contas, qual pilar foi diretamente violado?',
    ['Disponibilidade.', 'Confidencialidade.', 'Integridade.', 'Não repúdio.', 'Portabilidade.'], 0,
    'O ataque DDoS (Distributed Denial of Service) sobrecarrega servidores com tráfego coordenado de botnets para esgotar recursos e tornar o sistema inacessível aos usuários legítimos — atingindo diretamente o pilar da Disponibilidade.',
    ['Lembre os 3 pilares: Confidencialidade (sigilo), Integridade (não alterado), Disponibilidade (no ar quando preciso).', 'Sistema fora do ar por sobrecarga = violação da Disponibilidade.'],
    ['Correto: Disponibilidade garante que sistemas e dados estejam acessíveis aos usuários autorizados.', 'Confidencialidade seria vazamento/leitura não autorizada.', 'Integridade seria alteração indevida de saldos ou registros.', 'Não repúdio impede negar autoria de transação.', 'Portabilidade não integra a tríade CID.'],
    { type: 'EXATO', text: 'DDoS = derruba o sistema (viola DISPONIBILIDADE). Vazamento = CONFIDENCIALIDADE. Alteração = INTEGRIDADE.', flow: ['Ataque DDoS', 'Sistema fora do ar', 'Disponibilidade'], why: 'Relacionar ataque ao pilar afetado resolve muitas questões.' }, SRC_TI),

  q('bank-ti-004', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Um banco utiliza um sistema de autenticação em dois fatores (2FA) no qual o cliente digita sua senha alfanumérica e, em seguida, aprova a transação via leitor de impressão digital no smartphone cadastrado. Quais categorias de fatores estão sendo combinadas?',
    [
      'Conhecimento ("algo que você sabe": senha) e Inerência ("algo que você é": biometria), além da posse do dispositivo cadastrado.',
      'Apenas duas senhas do mesmo fator de conhecimento.',
      'Somente endereço IP público e nome completo.',
      'Apenas posse de dois cartões plásticos sem biometria nem senha.',
      'Somente verificação de navegador anônimo.'
    ], 0,
    'Os três fatores clássicos de autenticação forte são: 1) Conhecimento (algo que sabe: senha/PIN); 2) Posse (algo que tem: token/celular cadastrado); 3) Inerência (algo que é: digital, face, íris). A combinação de categorias distintas torna a conta muito mais segura.',
    ['Classifique senha = conhecimento (sabe); biometria = inerência (é); celular = posse (tem).', 'Confirme combinação de fatores distintos.'],
    ['Correto: combina conhecimento (senha) com inerência (biometria) e posse do aparelho.', 'Duas senhas pertencem ao mesmo fator.', 'IP e nome não são fatores fortes de 2FA.', 'Na situação descrita há senha e biometria.', 'Navegador anônimo não realiza autenticação multifator.'],
    { type: 'EXATO', text: '3 fatores: Sabe (senha) + Tem (token/aparelho) + É (biometria).', flow: ['Senha + Biometria', 'Fatores distintos', 'Autenticação forte'], why: 'Padrão de segurança em aplicativos bancários.' }, SRC_TI),

  q('bank-ti-005', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Na Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018), informações relativas à origem racial ou étnica, convicção religiosa, opinião política, dado referente à saúde ou dado genético/biométrico vinculado a uma pessoa natural classificam-se como:',
    ['Dados pessoais sensíveis.', 'Dados públicos irrestritos.', 'Dados anonimizados definitivos.', 'Metadados estatísticos impessoais.', 'Segredos industriais corporativos.'], 0,
    'Nos termos do art. 5º, inciso II, da LGPD, dados pessoais sensíveis recebem proteção jurídica reforçada (exigindo bases legais específicas do art. 11) justamente pelo maior risco de discriminação ou dano ao titular, incluindo biometria amplamente usada pelos bancos.',
    ['Consulte o art. 5º, II, da LGPD.', 'Inclui biometria, saúde, religião, opinião política e origem racial/étnica.'],
    ['Correto: definição exata de dado pessoal sensível na LGPD.', 'Não são dados públicos irrestritos.', 'Dados anonimizados não identificam o titular.', 'Metadados impessoais não trazem biometria ou saúde identificável.', 'Segredo industrial pertence à empresa, não ao titular pessoa natural.'],
    { type: 'EXATO', text: 'LGPD Art. 5º, II: Biometria, saúde, religião, política, origem racial = DADOS PESSOAIS SENSÍVEIS.', flow: ['Biometria / Saúde / Crença', 'LGPD Art. 5º, II', 'Dado pessoal sensível'], why: 'Tema altamente cobrado pela Cesgranrio em TI e Compliance.' }, SRC_TI),

  q('bank-ti-006', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Na arquitetura de computação em nuvem (Cloud Computing), qual modelo de implantação combina recursos de nuvem privada (para dados críticos e compliance bancário) com recursos de nuvem pública (para escalabilidade elástica de picos de demanda)?',
    ['Nuvem Híbrida.', 'Nuvem Exclusivamente Comunitária.', 'Rede Local Offline (Air-gapped).', 'Mainframe isolado sem TCP/IP.', 'Peer-to-peer doméstico.'], 0,
    'A Nuvem Híbrida integra infraestrutura de nuvem privada (com controle rigoroso de dados sensíveis) e nuvem pública (para elasticidade e escala) por meio de tecnologia padronizada de portabilidade e orquestração.',
    ['Diferencie modelos de implantação (Pública, Privada, Comunitária, Híbrida) de modelos de serviço (IaaS, PaaS, SaaS).', 'Privada + Pública integradas = Nuvem Híbrida.'],
    ['Correto: nuvem híbrida combina nuvem privada e pública de forma integrada.', 'Nuvem comunitária é compartilhada por organizações com interesses comuns.', 'Rede air-gapped é fisicamente isolada da internet.', 'Mainframe isolado não é arquitetura de nuvem híbrida.', 'P2P doméstico não é modelo de nuvem corporativa bancária.'],
    { type: 'EXATO', text: 'Implantação Nuvem: Pública | Privada | Comunitária | Híbrida (Privada + Pública).', flow: ['Dados críticos (privada)', '+ Escala elástica (pública)', 'Nuvem Híbrida'], why: 'Modelo predominante no setor bancário atual.' }, SRC_TI),

  q('bank-ti-007', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Em bancos de dados relacionais (SQL) utilizados por instituições financeiras, qual comando da linguagem SQL é usado para CONSULTAR/SELECIONAR registros de uma tabela de clientes, e qual é a função de uma Chave Primária (Primary Key)?',
    [
      'Comando SELECT; a Chave Primária identifica de forma única e não nula cada registro (tupla) da tabela.',
      'Comando DELETE; a Chave Primária permite duplicar CPFs infinitamente na mesma tabela.',
      'Comando DROP TABLE; a Chave Primária apaga todas as colunas automaticamente.',
      'Comando TRUNCATE; a Chave Primária ordena strings em ordem alfabética inversa.',
      'Comando COMMIT; a Chave Primária armazena apenas imagens binárias.'
    ], 0,
    'Em SQL, SELECT realiza consultas (DQL/DML de leitura). A Chave Primária (PK) garante integridade de entidade: seus valores são únicos (sem repetição) e obrigatórios (NOT NULL) para identificar cada linha da tabela.',
    ['Associe consulta em SQL ao comando SELECT.', 'Lembre as 2 regras da Primary Key: ÚNICA (unique) e NÃO NULA (not null).'],
    ['Correto: SELECT consulta dados; PK identifica univocamente sem nulos nem duplicatas.', 'DELETE remove linhas e PK proíbe duplicatas.', 'DROP TABLE exclui a tabela inteira.', 'TRUNCATE esvazia a tabela.', 'COMMIT confirma transação no banco.'],
    { type: 'EXATO', text: 'SQL: SELECT = consulta | INSERT = insere | UPDATE = atualiza | DELETE = apaga. PK = Única + Não nula.', flow: ['Consulta SQL -> SELECT', 'Primary Key', 'Única e NOT NULL'], why: 'Noções de SQL caem fortemente nos editais de TI do BB e da Caixa.' }, SRC_TI),

  q('bank-ti-008', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Sobre a diferença entre Vírus, Worm e Cavalo de Troia (Trojan) segundo a Cartilha do CERT.br, assinale a afirmação CORRETA:',
    [
      'O Worm propaga-se automaticamente pela rede explorando falhas sem precisar de arquivo hospedeiro; o Vírus precisa de hospedeiro/execução; e o Trojan disfarça-se de programa legítimo.',
      'O Vírus anda sozinho pela rede sem nenhum arquivo hospedeiro, enquanto o Worm depende de macro do Excel.',
      'O Trojan replica-se automaticamente em milhares de servidores sem interação humana.',
      'Todos os três são ferramentas legítimas de proteção instaladas pelo firewall.',
      'Apenas o Vírus exige energia elétrica para existir em memória.'
    ], 0,
    'Conforme o CERT.br: Vírus infecta arquivos/programas hospedeiros e depende de execução; Worm é autônomo e se espalha automaticamente em rede explorando vulnerabilidades; Cavalo de Troia (Trojan) chega disfarçado de software útil/inofensivo para executar ações ocultas.',
    ['Separe os 3 comportamentos: Vírus (hospedeiro), Worm (automático em rede), Trojan (disfarce).', 'Descarte inversões.'],
    ['Correto: definição exata dos três malwares segundo o CERT.br.', 'Inverteu exatamente Vírus e Worm.', 'Autorreplicação automática em rede caracteriza o Worm, não o Trojan.', 'São códigos maliciosos, não ferramentas de defesa.', 'Afirmação sem sentido técnico.'],
    { type: 'EXATO', text: 'CERT.br: Vírus = hospedeiro | Worm = rede sozinho | Trojan = disfarce.', flow: ['Vírus -> hospedeiro', 'Worm -> rede automática', 'Trojan -> disfarce'], why: 'Clássico absoluto de segurança da informação.' }, SRC_TI),

  q('bank-ti-009', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Em planilhas do Microsoft Excel ou LibreOffice Calc usadas em análises financeiras, considerando A1=100, A2=200, A3="Isento" e A4=300, qual será o resultado retornado por =MÉDIA(A1:A4)?',
    ['150.', '200.', '300.', '600.', '#DIV/0!'], 1,
    'A função MÉDIA considera apenas as células numéricas do intervalo e ignora textos e células vazias: (100 + 200 + 300) ÷ 3 = 600 ÷ 3 = 200.',
    ['Identifique os 3 números: 100, 200 e 300.', 'Ignore A3 ("Isento") na contagem do denominador -> 600 ÷ 3 = 200.'],
    ['150 seria o erro de dividir por 4 células.', 'Correto: (100 + 200 + 300) ÷ 3 = 200.', '300 é o MÁXIMO.', '600 é a SOMA.', 'Há valores numéricos válidos, logo não dá divisão por zero.'],
    { type: 'ATENÇÃO', text: 'MÉDIA() ignora texto e célula vazia! Só conta zero se o número 0 estiver lá.', flow: ['100 + 200 + 300 = 600', '3 células numéricas', '600 ÷ 3 = 200'], why: 'Pegadinha recorrente de Excel/Calc.' }, SRC_TI),

  q('bank-ti-010', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'hard',
    'Na criptografia assimétrica utilizada na assinatura digital de contratos bancários eletrônicos (ICP-Brasil), qual chave o signatário utiliza para ASSINAR o documento e qual chave o destinatário usa para VALIDAR essa assinatura?',
    [
      'Assina com a própria chave PRIVADA; qualquer destinatário valida com a chave PÚBLICA do signatário.',
      'Assina com a chave pública e valida com a chave privada do destinatário.',
      'Assina e valida com a mesma senha simétrica escrita no rodapé do PDF.',
      'Assina com a chave pública do banco concorrente.',
      'Não utiliza chaves criptográficas, apenas imagem escaneada.'
    ], 0,
    'Na assinatura digital: para garantir autenticidade e não repúdio, o autor assina com SUA chave PRIVADA (que só ele detém), e qualquer verificador confere com a chave PÚBLICA do autor (vinculada ao certificado digital).',
    ['Lembre: ASSINAR = chave PRIVADA de quem assina.', 'VALIDAR = chave PÚBLICA de quem assinou.'],
    ['Correto: chave privada assina; chave pública correspondente valida.', 'Cifrar com a pública do destinatário garante sigilo, não assinatura.', 'Senha única é criptografia simétrica.', 'Chave de terceiro não valida a autoria.', 'Assinatura digital ICP-Brasil usa criptografia assimétrica e função hash, não mera imagem.'],
    { type: 'MÉTODO RÁPIDO', text: 'ASSINATURA = Privada do autor assina, Pública do autor valida. SIGILO = Pública do receptor cifra, Privada dele abre.', flow: ['Assinar contrato', 'Chave PRIVADA do autor', 'Valida com PÚBLICA dele'], why: 'Regra de ouro de criptografia em bancos.' }, SRC_TI),

  q('bank-ti-011', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Qual é a função de um certificado digital HTTPS (TLS/SSL) exibido como cadeado fechado no navegador ao acessar o Internet Banking?',
    [
      'Criptografar os dados trafegados entre o navegador e o servidor do banco (confidencialidade/integridade em trânsito) e autenticar a identidade do domínio.',
      'Garantir que o computador local está totalmente livre de keyloggers e vírus.',
      'Impedir que criminosos criem sites falsos com outros nomes parecidos e obtenham certificado TLS gratuito para eles.',
      'Duplicar a velocidade da conexão Wi-Fi residencial.',
      'Substituir a necessidade de senha bancária.'
    ], 0,
    'O HTTPS protege o canal de comunicação em trânsito (via TLS/SSL) e comprova que o servidor responde pelo domínio exibido na barra de endereços. Porém, sites falsos de phishing também podem ter cadeado HTTPS para domínios parecidos — por isso deve-se sempre conferir o endereço exato.',
    ['Associe HTTPS a TLS/SSL (canal criptografado + certificado do domínio).', 'Atenção: cadeado NÃO significa que o site não seja golpe com domínio parecido!'],
    ['Correto: descreve exatamente o alcance real do protocolo HTTPS.', 'HTTPS não limpa malwares já instalados no PC do usuário.', 'Golpistas podem emitir certificado TLS para domínios falsos parecidos.', 'Não acelera banda de Wi-Fi.', 'Não dispensa autenticação do usuário.'],
    { type: 'ATENÇÃO', text: 'Cadeado HTTPS = tráfego criptografado! Não impede malware no PC nem garante que um domínio parecido não seja phishing.', flow: ['HTTPS / TLS', 'Canal criptografado', 'Conferir URL exata'], why: 'Pegadinha muito cobrada sobre navegação segura.' }, SRC_TI),

  q('bank-ti-012', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Nos protocolos de rede e correio eletrônico, qual protocolo é utilizado para ENVIO de e-mails e qual protocolo mantém pastas e mensagens sincronizadas diretamente no servidor para acesso em múltiplos dispositivos?',
    [
      'SMTP (envio) e IMAP (recebimento sincronizado no servidor).',
      'POP3 (envio) e SMTP (recebimento sincronizado).',
      'DNS (envio) e FTP (leitura de e-mails).',
      'HTTP (envio) e DHCP (recebimento).',
      'SSH (envio) e ICMP (leitura).'
    ], 0,
    'SMTP (Simple Mail Transfer Protocol) envia mensagens de e-mail. Para recebimento, IMAP sincroniza pastas e mensagens no servidor (ideal para celular + PC), enquanto POP3 tradicionalmente baixa as mensagens para o cliente local.',
    ['SMTP = envio ("Sua Mensagem Tá Partindo").', 'IMAP = recebimento sincronizado na nuvem/servidor.'],
    ['Correto: SMTP envia e IMAP recebe mantendo sincronia no servidor.', 'Inverteu funções e atribuiu envio ao POP3.', 'DNS traduz nomes em IPs e FTP transfere arquivos.', 'HTTP é navegação web e DHCP distribui IPs.', 'SSH é acesso remoto seguro e ICMP é diagnóstico (ping).'],
    { type: 'MÉTODO RÁPIDO', text: 'SMTP = Envia | POP3 = Baixa local | IMAP = Sincroniza no servidor.', flow: ['Envio -> SMTP', 'Sincronizado -> IMAP', 'Baixa -> POP3'], why: 'Base de redes e correio corporativo.' }, SRC_TI),

  q('bank-ti-013', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'No contexto de Ciência de Dados e Big Data aplicados à inteligência comercial dos bancos, os "3 Vs" originais que caracterizam Big Data são:',
    [
      'Volume (enorme quantidade de dados), Velocidade (geração e processamento rápido/tempo real) e Variedade (dados estruturados e não estruturados).',
      'Vendas, Vantagem e Vencimento.',
      'Vírus, VPN e Virtualização.',
      'Validade, Verificação e Volatilidade exclusiva.',
      'Voz, Vídeo e Vibração.'
    ], 0,
    'Os três pilares clássicos (3 Vs) do Big Data são Volume (escala massiva de dados), Velocidade (fluxo contínuo/tempo real) e Variedade (dados estruturados de tabelas + semiestruturados JSON/XML + não estruturados como textos, áudio e logs), posteriormente expandidos com Veracidade e Valor.',
    ['Lembre os 3 Vs originais do Big Data: Volume, Velocidade e Variedade.', 'Descarte siglas inventadas.'],
    ['Correto: Volume, Velocidade e Variedade definem Big Data.', 'Não são termos de Big Data.', 'São termos de segurança e redes.', 'Veracidade existe como 4º V, mas não essa tríade.', 'Não corresponde ao conceito de Big Data.'],
    { type: 'EXATO', text: 'Big Data (3 Vs): Volume + Velocidade + Variedade (+ Veracidade e Valor).', flow: ['Dados massivos', 'Tempo real + formatos variados', '3 Vs do Big Data'], why: 'Tema crescente nas provas de TI do BB e da Caixa.' }, SRC_TI),

  q('bank-ti-014', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Na metodologia ágil Scrum muito usada nas equipes de desenvolvimento digital dos bancos, quem é o responsável por maximizar o valor do produto e gerenciar/priorizar o Product Backlog?',
    ['Product Owner (PO).', 'Scrum Master exclusivamente como gerente de RH.', 'Analista de suporte de hardware local.', 'Auditor fiscal externo.', 'Operador de caixa da agência.'], 0,
    'No Scrum, os três papéis oficiais são: Product Owner (PO — define visão e prioriza o Product Backlog para maximizar valor), Scrum Master (facilita o processo ágil e remove impedimentos) e Developers (equipe multidisciplinar que entrega o incremento).',
    ['Diferencie PO (O QUE fazer e prioridade/valor = Backlog) de Scrum Master (COMO aplicar Scrum / remover impedimentos).', 'Confirme Product Owner.'],
    ['Correto: o Product Owner é o dono e priorizador do Product Backlog.', 'Scrum Master facilita o framework e remove bloqueios, sem ser gerente de RH.', 'Não é papel do Scrum.', 'Não integra os papéis do Scrum.', 'Não integra os papéis do Scrum.'],
    { type: 'EXATO', text: 'Scrum: PO (dono do Product Backlog/valor) | Scrum Master (facilitador/remove impedimentos) | Developers (constroem).', flow: ['Priorizar Product Backlog', 'Maximizar valor', 'Product Owner (PO)'], why: 'Metodologias ágeis são cobradas com frequência em TI do BB e Caixa.' }, SRC_TI),

  q('bank-ti-015', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'easy',
    'Qual tipo de backup copia somente os arquivos criados ou alterados desde o ÚLTIMO backup COMPLETO (Full), sem marcar esses arquivos como copiados?',
    ['Backup Diferencial.', 'Backup Incremental.', 'Backup Completo (Full).', 'Espelhamento RAID 0.', 'Formatação lógica.'], 0,
    'O Backup Diferencial copia tudo que mudou desde o último Full sem limpar a marca de arquivo alterado (exigindo apenas o último Full + o último Diferencial para restaurar). Já o Incremental copia apenas o que mudou desde o último backup (Full ou Incremental) e marca como copiado.',
    ['Compare: desde o último FULL = Diferencial; desde o último QUALQUER = Incremental.', 'Confirme Backup Diferencial.'],
    ['Correto: Diferencial parte sempre do último Full.', 'Incremental parte do último backup anterior e marca os arquivos.', 'Full copia todos os dados integralmente.', 'RAID 0 faz striping de desempenho sem tolerância a falhas.', 'Formatação apaga referências do sistema de arquivos.'],
    { type: 'ATENÇÃO', text: 'Diferencial = desde o último FULL. Incremental = desde o último backup (qualquer).', flow: ['Mudou desde o último Full', 'Sem marcar arquivo', 'Backup Diferencial'], why: 'Comparação clássica de cópias de segurança.' }, SRC_TI),

  q('bank-ti-016', 'bank-ti-seguranca-dados', 'tic-seguranca-informacao', BB_CEF, 'Tecnologia da Informação e Comunicação', 'Segurança Bancária, Nuvem, Dados e Sistemas (BB/Caixa)', 'bb_cef', 'medium',
    'Quando um banco utiliza APIs (Application Programming Interfaces) padronizadas e seguras no Open Finance para trocar informações autorizadas com outras instituições, uma API funciona tecnicamente como:',
    [
      'Um conjunto de regras, contratos e interfaces que permite que dois sistemas distintos se comuniquem e troquem dados de forma padronizada e controlada.',
      'Um cabo físico exclusivo de fibra ótica ligado direto ao smartphone do cliente.',
      'Um vírus autorizado para invadir bancos concorrentes.',
      'Uma planilha manual em Excel enviada por correio físico.',
      'Um teclado virtual sem conexão com servidores.'
    ], 0,
    'API (Interface de Programação de Aplicações) é a ponte padronizada de software que permite integração segura entre aplicações distintas (como sistemas de bancos no Open Finance e iniciação de pagamentos via PIX), mediante autenticação e regras claras de acesso.',
    ['Defina API: ponte/contrato padronizado de integração entre sistemas.', 'Associe ao Open Finance e ecossistema digital bancário.'],
    ['Correto: descreve exatamente o papel técnico de uma API.', 'API é interface de software, não cabo físico.', 'É mecanismo legítimo e autenticado, nunca invasão.', 'Funciona digitalmente em tempo real entre sistemas.', 'Não é periférico de entrada.'],
    { type: 'EXATO', text: 'API = ponte/contrato digital padronizado para sistemas trocarem dados com segurança.', flow: ['Integração entre sistemas', 'Open Finance / PIX', 'API'], why: 'Une TI e Atualidades do Mercado Financeiro.' }, SRC_TI),

  // --- ATUALIDADES DO MERCADO FINANCEIRO (6 - foco BB) ---
  q('bank-at-001', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'easy',
    'O Drex (anteriormente chamado de Real Digital), projeto conduzido pelo Banco Central do Brasil, caracteriza-se corretamente como:',
    [
      'Uma moeda digital emitida pelo Banco Central (CBDC) com lastro e paridade 1:1 com o Real tradicional, voltada a viabilizar transações programáveis e liquidação tokenizada segura.',
      'Uma criptomoeda privada descentralizada e sem lastro, idêntica ao Bitcoin.',
      'Um novo imposto federal sobre transferências via PIX.',
      'Uma rede social corporativa exclusiva para funcionários de bancos privados.',
      'Um título de capitalização emitido pelas loterias estaduais.'
    ], 0,
    'O Drex é a versão digital da moeda soberana brasileira (CBDC — Central Bank Digital Currency) emitida e regulada pelo BACEN, mantendo exatamente o mesmo valor do Real (1 Drex = R$ 1,00), utilizando tecnologia de registro distribuído (DLT) para contratos inteligentes e liquidação tokenizada.',
    ['Distinga CBDC regulada pelo BACEN (Drex) de criptoativos descentralizados voláteis (Bitcoin).', 'Confirme lastro 1:1 no Real e emissão pelo Banco Central.'],
    ['Correto: Drex é CBDC oficial do BACEN com paridade 1:1 com o Real.', 'Bitcoin é criptoativo privado descentralizado sem lastro estatal e com alta volatilidade.', 'Drex não é tributo.', 'Não é rede social.', 'Não é título de capitalização.'],
    { type: 'EXATO', text: 'Drex = CBDC do Banco Central (1 Drex = R$ 1,00), com contratos inteligentes (DLT), NÃO é criptomoeda volátil.', flow: ['Agenda BC#', 'Emissão do BACEN (1:1)', 'Drex (CBDC)'], why: 'Tema quente e quase certo nas provas atuais do Banco do Brasil.' }, SRC_AT),

  q('bank-at-002', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'medium',
    'Nos critérios ESG (Environmental, Social and Governance) incorporados às decisões de crédito e sustentabilidade dos bancos brasileiros, a letra "G" (Governança) refere-se principalmente a:',
    [
      'Práticas de transparência, ética corporativa, independência do conselho, prevenção à corrupção/lavagem de dinheiro e respeito aos direitos de acionistas e stakeholders.',
      'Exclusivamente ao reflorestamento de áreas amazônicas.',
      'Apenas à doação filantrópica de cestas básicas no Natal.',
      'Ao aumento livre da emissão de gases de efeito estufa sem controle.',
      'À substituição da auditoria interna por decisões informais.'
    ], 0,
    'Na tríade ESG: E (Ambiental) trata de emissões, clima, desmatamento e eficiência energética; S (Social) trata de diversidade, direitos humanos, saúde/segurança e comunidade; G (Governança) abrange ética, compliance, conselho de administração, auditoria e transparência.',
    ['Separe os 3 pilares: E (Ambiental), S (Social), G (Governança).', 'Associe G à ética, compliance, auditoria e estrutura de gestão transparente.'],
    ['Correto: sintetiza os elementos centrais do pilar Governança (G) no ESG.', 'Reflorestamento pertence ao pilar Ambiental (E).', 'Filantropia/comunidade ligam-se ao pilar Social (S).', 'Contraria o pilar Ambiental.', 'Auditoria e controles internos justamente fortalecem a Governança.'],
    { type: 'EXATO', text: 'ESG: E (Meio Ambiente) | S (Pessoas/Comunidade) | G (Ética, Compliance, Auditoria, Transparência).', flow: ['G = Governance', 'Ética + Compliance + Transparência', 'Governança'], why: 'ESG aparece fortemente em Atualidades do Mercado Financeiro no BB.' }, SRC_AT),

  q('bank-at-003', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'medium',
    'No ecossistema do PIX e do Open Finance, a figura do ITP (Iniciador de Transação de Pagamento) regulada pelo Banco Central permite ao cliente:',
    [
      'Iniciar um pagamento via PIX diretamente de dentro de um aplicativo parceiro ou comércio eletrônico (com sua autorização), sem precisar copiar código ou abrir manualmente o app do seu banco detentor da conta.',
      'Sacar dinheiro sem possuir saldo em nenhuma conta bancária no país.',
      'Transferir recursos de contas de terceiros sem qualquer autenticação.',
      'Emitir moeda digital própria fora do sistema financeiro.',
      'Cancelar retroativamente pagamentos já liquidados sem acordo com o recebedor.'
    ], 0,
    'O ITP (Iniciador de Transação de Pagamento) é instituição autorizada pelo BACEN no Open Finance que ordena a iniciação do pagamento junto à instituição onde o cliente tem conta — sempre mediante autenticação e consentimento do usuário — tornando o checkout digital muito mais fluido.',
    ['Entenda o papel do ITP: inicia o comando de pagamento em nome do usuário autenticado.', 'Não detém a conta do saldo; apenas inicia a jornada com consentimento.'],
    ['Correto: descreve exatamente a função do Iniciador de Transação de Pagamento (ITP).', 'O saldo precisa existir na conta do cliente na instituição detentora.', 'Exige autenticação forte e consentimento expresso do titular.', 'Não cria moeda própria.', 'Liquidação instantânea do PIX não é estornada unilateralmente sem previsão específica (como MED em fraude).'],
    { type: 'EXATO', text: 'ITP = Iniciador de Transação de Pagamento (conecta o checkout ao seu banco via Open Finance com seu consentimento).', flow: ['Open Finance + PIX', 'Consentimento do cliente', 'Iniciador (ITP)'], why: 'Inovação recente da Agenda BC# frequentemente cobrada.' }, SRC_AT),

  q('bank-at-004', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'medium',
    'Sobre os Correspondentes no País (como lotéricas e estabelecimentos comerciais autorizados a prestar serviços básicos em nome de bancos, nos termos da regulamentação do CMN/BACEN), é CORRETO afirmar que:',
    [
      'Atuam por conta e ordem da instituição financeira contratante (que responde integralmente pelos serviços prestados ao público), facilitando a inclusão financeira em todo o território nacional.',
      'São bancos comerciais independentes que não mantêm vínculo com nenhuma instituição financeira.',
      'Podem emitir papel-moeda próprio e fixar a taxa Selic municipal.',
      'Não precisam seguir regras de prevenção à lavagem de dinheiro nem de atendimento ao público.',
      'Estão proibidos de receber boletos ou encaminhar propostas de crédito.'
    ], 0,
    'Os correspondentes bancários (regulados pelo CMN, Resolução nº 4.935/2021) ampliam a capilaridade e inclusão financeira atuando sob total responsabilidade da instituição financeira contratante no recebimento de contas, encaminhamento de propostas, saques/depósitos e atendimento básico.',
    ['Lembre a regra central de responsabilidade: a instituição contratante responde pelos atos do correspondente.', 'Foco em inclusão financeira e capilaridade.'],
    ['Correto: atuam por conta e ordem do banco contratante, com foco em inclusão financeira.', 'Não são bancos independentes; operam vinculados a instituição autorizada.', 'Emissão de moeda e Selic são exclusivas do BACEN/Copom.', 'Devem observar regras de PLD/FT, transparência e CDC.', 'Receber contas e encaminhar propostas são justamente atividades típicas de correspondentes.'],
    { type: 'EXATO', text: 'Correspondente Bancário = capilaridade e inclusão; responsabilidade integral da instituição contratante.', flow: ['Inclusão financeira', 'Atua pelo banco', 'Responsabilidade do banco'], why: 'Presente na realidade de BB, Caixa e BNB.' }, SRC_AT),

  q('bank-at-005', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'medium',
    'O que caracteriza o fenômeno de "Shadow Banking" (sistema bancário sombra) discutido nos relatórios de estabilidade financeira mundial e do Banco Central?',
    [
      'Atividades de intermediação de crédito e transformação de liquidez/prazos realizadas por entidades não bancárias fora da regulação prudencial bancária tradicional completa.',
      'O funcionamento noturno exclusivo de caixas eletrônicos após as 22 horas.',
      'A manutenção de agências físicas em bairros sem iluminação pública.',
      'A impressão de cédulas falsas por quadrilhas criminosas.',
      'O atendimento exclusivo em modo escuro nos aplicativos móveis.'
    ], 0,
    'Shadow Banking refere-se à intermediação de crédito realizada por agentes financeiros não bancários (como certos fundos de crédito, securitizadoras e plataformas não sujeitas às mesmas exigências de capital e compulsório dos bancos comerciais tradicionais), exigindo monitoramento sistêmico.',
    ['Traduza o conceito econômico: intermediação de crédito fora do perímetro regulatório bancário tradicional.', 'Descarte interpretações literais sobre "noite" ou "escuro".'],
    ['Correto: definição clássica de Shadow Banking na literatura financeira.', 'Não tem relação com horário de caixas eletrônicos.', 'Não é termo geográfico ou urbano.', 'Não se confunde com falsificação de moeda.', 'Não é interface visual de aplicativo.'],
    { type: 'EXATO', text: 'Shadow Banking = intermediação de crédito fora da regulação bancária tradicional (sem compulsório/Basileia bancária padrão).', flow: ['Entidades não bancárias', 'Intermediação de crédito', 'Shadow Banking'], why: 'Termo recorrente em Atualidades do Mercado Financeiro no Banco do Brasil.' }, SRC_AT),

  q('bank-at-006', 'bank-atualidades-mercado', 'bank-atualidades', ['bb'], 'Atualidades do Mercado Financeiro', 'Open Finance, Drex, Fintechs, ESG e Transformação Digital', 'bb', 'easy',
    'Com o avanço das fintechs e bancos digitais, qual é o principal ganho competitivo buscado pelas instituições financeiras tradicionais ao investir em transformação digital e Inteligência Artificial?',
    [
      'Reduzir custos operacionais por transação, acelerar análises de crédito em tempo real, personalizar ofertas e melhorar a experiência e retenção do cliente.',
      'Eliminar completamente a segurança cibernética para economizar servidores.',
      'Impedir que jovens abram contas pelo celular.',
      'Aumentar a burocracia presencial exigindo reconhecimento de firma para todo PIX.',
      'Substituir o Real por moedas estrangeiras em todas as contas correntes.'
    ], 0,
    'A transformação digital no setor bancário combina nuvem, APIs, análise de dados e IA para ganhar escala com menor custo unitário, agilizar concessão de crédito (credit scoring dinâmico), prevenir fraudes em tempo real e personalizar produtos.',
    ['Identifique os vetores da transformação digital bancária: eficiência, escala, agilidade, antifraude e personalização.', 'Descarte retrocessos burocráticos.'],
    ['Correto: resume os objetivos estratégicos da digitalização bancária.', 'Digitalização exige investimento ainda maior em cibersegurança.', 'Busca justamente atrair e engajar o público digital.', 'O PIX busca simplicidade e agilidade, sem burocracia cartorária.', 'A moeda nacional permanece o Real.'],
    { type: 'EXATO', text: 'Transformação Digital Bancária = Eficiência de custo + Crédito ágil + Antifraude em tempo real + Personalização.', flow: ['Competição com fintechs', 'IA + Dados + Nuvem', 'Escala e experiência'], why: 'Fecha o módulo de Atualidades do Mercado Financeiro.' }, SRC_AT),

  // --- LÍNGUA INGLESA (6 - BB + CEF) ---
  q('bank-in-001', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'easy',
    'In a banking report: "The Central Bank decided to raise the benchmark interest rate to curb inflation." What does the underlined expression "interest rate" mean in Portuguese?',
    ['Taxa de juros.', 'Taxa de desemprego.', 'Tarifa de manutenção de conta.', 'Imposto sobre importação.', 'Índice de alfabetização.'], 0,
    'No vocabulário financeiro em inglês, "interest rate" significa "taxa de juros" ("benchmark interest rate" = taxa básica de juros, como a Selic), e "to curb inflation" significa conter/frear a inflação.',
    ['Identifique o termo financeiro: "interest" (juros) + "rate" (taxa).', 'Confirme: "taxa de juros".'],
    ['Correto: interest rate = taxa de juros.', 'Desemprego = unemployment rate.', 'Tarifa de manutenção = maintenance fee.', 'Imposto de importação = import tariff/tax.', 'Alfabetização = literacy rate.'],
    { type: 'EXATO', text: 'Vocabulário bancário: Interest rate = taxa de juros | Inflation = inflação | Loan = empréstimo.', flow: ['Interest (juros)', 'Rate (taxa)', 'Taxa de juros'], why: 'Expressão mais básica de textos financeiros em inglês.' }, SRC_IN),

  q('bank-in-002', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'medium',
    'Read the sentence: "Although the fintech pretended to offer free credit, the hidden fees actually increased the final cost." What do the false friends "pretended" and "actually" mean here?',
    [
      '"Fingiu / simulou" e "na verdade / de fato".',
      '"Pretendeu / planejou" e "atualmente / hoje em dia".',
      '"Garantiu" e "antigamente".',
      '"Recusou" e "anualmente".',
      '"Emprestou" e "rapidamente".'
    ], 0,
    '"Pretend" e "Actually" são dois dos falsos cognatos (false friends) mais cobrados pela Cesgranrio: "to pretend" significa FINGIR (pretender = intend), e "actually" significa NA VERDADE / DE FATO (atualmente = currently / nowadays).',
    ['Atenção aos falsos cognatos clássicos!', 'Pretend = fingir; Actually = na verdade.'],
    ['Correto: traduz fielmente ambos os falsos cognatos no contexto.', 'Caiu exatamente na armadilha dos falsos cognatos ("pretender" e "atualmente").', 'Não corresponde aos significados em inglês.', 'Não corresponde aos significados em inglês.', 'Emprestar = lend; rapidamente = quickly.'],
    { type: 'ATENÇÃO', text: 'Falsos cognatos campeões: Actually = NA VERDADE (não atualmente) | Pretend = FINGIR (não pretender).', flow: ['Pretended -> Fingiu', 'Actually -> Na verdade', 'Falsos cognatos'], why: 'A Cesgranrio cobra falsos cognatos em quase toda prova de Inglês.' }, SRC_IN),

  q('bank-in-003', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'medium',
    'In a credit risk document: "Borrowers who fail to pay their installments on time may go into default." In banking terminology, the word "default" means:',
    ['Inadimplência / descumprimento de pagamento.', 'Lucro extraordinário.', 'Isenção tributária permanente.', 'Portabilidade salarial automática.', 'Renovação de senha eletrônica.'], 0,
    'No contexto financeiro e bancário, "default" significa inadimplência ou calote (deixar de honrar uma obrigação financeira no vencimento), e "borrower" é o tomador do empréstimo.',
    ['Identifique os termos-chave: "borrowers" (tomadores), "fail to pay" (deixam de pagar) e "default".', 'Associe "default" em finanças a inadimplência.'],
    ['Correto: default em crédito significa inadimplência/mora.', 'Lucro = profit.', 'Isenção tributária = tax exemption.', 'Portabilidade = portability.', 'Renovação de senha = password reset.'],
    { type: 'EXATO', text: 'Default (em finanças) = INADIMPLÊNCIA (não confundir com "padrão" da informática!).', flow: ['Fail to pay', 'Credit risk', 'Default = Inadimplência'], why: 'Termo polissêmico que em textos bancários significa inadimplência.' }, SRC_IN),

  q('bank-in-004', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'medium',
    'Read the excerpt: "Retail banks must strengthen cybersecurity measures; otherwise, customer trust will decline." What logical relation does "otherwise" express in this sentence?',
    ['Condição negativa / consequência alternativa ("caso contrário / senão").', 'Adição simples ("além disso").', 'Conclusão positiva ("portanto, com certeza").', 'Tempo passado ("antigamente").', 'Finalidade ("a fim de").'], 0,
    '"Otherwise" funciona como conectivo lógico que introduz a consequência negativa caso a condição anterior não seja cumprida ("caso contrário / do contrário / senão").',
    ['Leia as duas orações: obrigação de reforçar cibersegurança -> senão a confiança cairá.', 'Traduza "otherwise" como "caso contrário".'],
    ['Correto: "otherwise" expressa "caso contrário / senão".', 'Adição seria "moreover" ou "furthermore".', 'Conclusão seria "therefore" ou "thus".', 'Não indica tempo passado.', 'Finalidade seria "in order to".'],
    { type: 'EXATO', text: 'Conectivos: Otherwise (caso contrário) | Although (embora) | Therefore (portanto) | However (contudo).', flow: ['Must strengthen...', 'Otherwise (caso contrário)', 'Trust will decline'], why: 'Conectivos em inglês têm peso enorme na interpretação.' }, SRC_IN),

  q('bank-in-005', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'easy',
    'In a balance sheet summary, the paired terms "Assets" and "Liabilities" correspond respectively to:',
    ['Ativos (bens e direitos) e Passivos (obrigações e dívidas).', 'Receitas e Lucros líquidos.', 'Clientes e Funcionários.', 'Agências e Caixas eletrônicos.', 'Ações e Dividendos apenas.'], 0,
    'Na contabilidade e finanças em inglês: "Assets" = Ativo (bens e direitos); "Liabilities" = Passivo (obrigações exigíveis); "Equity" = Patrimônio Líquido.',
    ['Associe Assets -> Ativos; Liabilities -> Passivos.', 'Lembre Equity -> Patrimônio Líquido.'],
    ['Correto: Assets = Ativos; Liabilities = Passivos.', 'Receitas = Revenues; Lucro líquido = Net income/profit.', 'Clientes = Customers; Funcionários = Employees.', 'Agências = Branches; Caixas = ATMs.', 'Ações = Stocks/Shares; Dividendos = Dividends.'],
    { type: 'EXATO', text: 'Balanço em inglês: Assets (Ativos) | Liabilities (Passivos) | Equity (Patrimônio Líquido).', flow: ['Assets -> Ativos', 'Liabilities -> Passivos', 'Termos contábeis'], why: 'Base do vocabulário corporativo em provas de bancos.' }, SRC_IN),

  q('bank-in-006', 'bank-ingles-instrumental', 'bank-ingles', BB_CEF, 'Língua Inglesa', 'Inglês Instrumental Financeiro e Corporativo (BB/Caixa)', 'bb_cef', 'medium',
    'Read the headline: "Digital banking adoption has surged among small business owners over the past three years." The verb "has surged" indicates that digital adoption:',
    ['Cresceu rápida e expressivamente / disparou.', 'Desapareceu por completo do mercado.', 'Permaneceu estagnada sem variação.', 'Foi proibida por decreto legislativo.', 'Caiu pela metade no último trimestre.'], 0,
    'Em inglês econômico, o verbo "to surge" significa crescer rapidamente, disparar ou apresentar forte alta (não confundir com o verbo português "surgir" apenas de aparecer).',
    ['Identifique o sentido econômico de "surge" = forte alta / disparada.', 'Confirme o uso do Present Perfect ("has surged") indicando tendência até o presente.'],
    ['Correto: "surge" indica crescimento rápido e acentuado.', 'Desaparecer seria "vanished" ou "disappeared".', 'Estagnada seria "remained flat/stagnant".', 'Proibida seria "banned".', 'Queda seria "dropped" ou "plunged".'],
    { type: 'ATENÇÃO', text: 'To surge (em economia) = disparar / crescer fortemente (não é apenas "surgir"!).', flow: ['Has surged', 'Tendência recente', 'Cresceu fortemente'], why: 'Outro falso cognato sutil muito comum em manchetes financeiras.' }, SRC_IN)
];
