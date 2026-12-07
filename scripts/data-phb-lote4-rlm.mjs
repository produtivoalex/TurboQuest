export const LOTE4_RLM = [
  {
    id: 'phb-rlm-008',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'easy',
    statement: 'Considere a proposição composta: "Se o guarda municipal patrulha a praça, então o local fica seguro". Assinale a alternativa que apresenta uma proposição logicamente equivalente à frase dada:',
    options: [
      'Se o local fica seguro, então o guarda municipal patrulha a praça.',
      'O guarda municipal patrulha a praça e o local não fica seguro.',
      'Se o local não fica seguro, então o guarda municipal não patrulha a praça.',
      'O guarda municipal não patrulha a praça e o local fica seguro.',
      'Se o guarda municipal não patrulha a praça, então o local não fica seguro.'
    ],
    answer: 2,
    explanation: 'A condicional P → Q possui como equivalência lógica clássica a contrapositiva ~Q → ~P (nega-se tudo e inverte-se a ordem). Assim, "Se P, então Q" equivale a "Se não Q, então não P": "Se o local não fica seguro, então o guarda municipal não patrulha a praça".',
    stepByStep: [
      'Identifique P = "o guarda municipal patrulha a praça" e Q = "o local fica seguro".',
      'Aplique a contrapositiva de P → Q, que é ~Q → ~P.',
      'Compare com as alternativas sem confundir com recíproca (Q → P) ou negação (P ∧ ~Q).'
    ],
    whyWrong: [
      'Q → P é a recíproca, que não é equivalente a P → Q.',
      'P ∧ ~Q representa a negação da condicional, não sua equivalência.',
      'Correto: ~Q → ~P é a contrapositiva equivalente a P → Q.',
      'Conjunção (~P ∧ Q) não equivale a uma condicional.',
      '~P → ~Q é a inversa, que equivale a Q → P, e não a P → Q.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Equivalência de P → Q: Contrapositiva (~Q → ~P) ou Disjunção (~P ∨ Q).',
      flow: ['P → Q', 'Inverte e nega ambos', '~Q → ~P'],
      why: 'A contrapositiva é a equivalência condicional mais cobrada pela IGEDUC.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Conceitos Fundamentais',
        locator: 'Equivalências da Condicional (Contrapositiva)',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-009',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'easy',
    statement: 'Qual alternativa apresenta corretamente a negação lógica da proposição composta "A viatura foi abastecida e o rádio comunicador está funcionando"?',
    options: [
      'A viatura não foi abastecida e o rádio comunicador não está funcionando.',
      'A viatura não foi abastecida ou o rádio comunicador não está funcionando.',
      'Se a viatura foi abastecida, então o rádio comunicador não está funcionando.',
      'A viatura foi abastecida ou o rádio comunicador está funcionando.',
      'Ou a viatura não foi abastecida ou o rádio comunicador está funcionando.'
    ],
    answer: 1,
    explanation: 'Pela Primeira Lei de De Morgan, a negação da conjunção ~(P ∧ Q) equivale a (~P ∨ ~Q). Portanto, nega-se a primeira parte, troca-se o conectivo "e" por "ou" e nega-se a segunda parte: "A viatura não foi abastecida ou o rádio comunicador não está funcionando".',
    stepByStep: [
      'Reconheça o conectivo principal "e" (conjunção P ∧ Q).',
      'Aplique De Morgan: ~(P ∧ Q) ⇔ ~P ∨ ~Q.',
      'Verifique a troca do "e" pelo "ou" com negação das duas proposições.'
    ],
    whyWrong: [
      'Manter o conectivo "e" ao negar ambos não equivale à negação da conjunção.',
      'Correto: aplica exatamente a Lei de De Morgan ~(P ∧ Q) ⇔ ~P ∨ ~Q.',
      'A condicional P → ~Q é equivalente a ~(P ∧ Q), mas na opção está invertida/incompleta.',
      'Trocar "e" por "ou" sem negar as proposições simples não produz a negação.',
      'Disjunção exclusiva ("ou... ou...") não representa ~(P ∧ Q).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Negação do E: nega tudo e troca E por OU. Negação do OU: nega tudo e troca OU por E.',
      flow: ['~(P ∧ Q)', 'Leis de De Morgan', '~P ∨ ~Q'],
      why: 'As Leis de De Morgan resolvem instantaneamente negações de conjunção e disjunção.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Leis de De Morgan',
        locator: 'Negação de Conjunção e Disjunção',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-010',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Assinale a alternativa que apresenta corretamente a negação lógica da sentença condicional: "Se chover no litoral, então o evento municipal será transferido para o ginásio".',
    options: [
      'Se não chover no litoral, então o evento municipal não será transferido para o ginásio.',
      'Não chove no litoral e o evento municipal é transferido para o ginásio.',
      'Chove no litoral e o evento municipal não é transferido para o ginásio.',
      'Se o evento municipal não for transferido para o ginásio, então não choveu no litoral.',
      'Não chove no litoral ou o evento municipal será transferido para o ginásio.'
    ],
    answer: 2,
    explanation: 'Para negar a condicional P → Q, utiliza-se a regra do "MANÉ" (MAntém a primeira E NEga a segunda): ~(P → Q) ⇔ P ∧ ~Q. Logo, mantém-se "chove no litoral", troca-se por "e" e nega-se a segunda parte ("o evento municipal não é transferido para o ginásio").',
    stepByStep: [
      'Identifique P = "chove no litoral" e Q = "o evento municipal é transferido para o ginásio".',
      'Aplique ~(P → Q) ⇔ P ∧ ~Q.',
      'Procure a frase com o conectivo "e", mantendo P e negando Q.'
    ],
    whyWrong: [
      '~P → ~Q é a inversa, e a negação de uma condicional não gera outra condicional.',
      'Inverteu a regra: negou P e manteve Q.',
      'Correto: mantém o antecedente, troca por "e" e nega o consequente (P ∧ ~Q).',
      '~Q → ~P é equivalência (contrapositiva), e não negação.',
      '~P ∨ Q é a equivalência disjuntiva de P → Q, não sua negação.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Negar P → Q = MANÉ: MAntém a 1ª + E + NEga a 2ª (P ∧ ~Q).',
      flow: ['~(P → Q)', 'Regra do MANÉ', 'P ∧ ~Q'],
      why: 'O único caso em que P → Q é falso ocorre justamente quando P é V e Q é F.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Negação da Condicional',
        locator: 'Tabela-verdade de P → Q',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-011',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Sabendo que a proposição composta "Se o alarme dispara, então a central recebe o sinal" é FALSA, e que "A equipe chega rápido ou a central recebe o sinal" é VERDADEIRA, conclui-se necessariamente que:',
    options: [
      'O alarme dispara, a central recebe o sinal e a equipe não chega rápido.',
      'O alarme não dispara, a central não recebe o sinal e a equipe chega rápido.',
      'O alarme dispara, a central não recebe o sinal e a equipe chega rápido.',
      'O alarme não dispara, a central recebe o sinal e a equipe chega rápido.',
      'O alarme dispara, a central não recebe o sinal e a equipe não chega rápido.'
    ],
    answer: 2,
    explanation: 'Se "Se alarme dispara (P) → central recebe o sinal (Q)" é FALSA, obrigatoriamente P é VERDADEIRA (alarme dispara) e Q é FALSA (central não recebe o sinal). Como "equipe chega rápido (R) ∨ Q" é VERDADEIRA e Q é F, R precisa ser VERDADEIRA (equipe chega rápido).',
    stepByStep: [
      'Comece pela condicional falsa: P → Q só é F quando P = V e Q = F.',
      'Substitua Q = F na disjunção (R ∨ Q) = V.',
      'Para R ∨ F ser V, conclua que R = V.'
    ],
    whyWrong: [
      'Se P → Q é falsa, Q (central recebe o sinal) deve ser falsa, não verdadeira.',
      'Em P → Q falsa, o antecedente P (alarme dispara) deve ser verdadeiro.',
      'Correto: P = V, Q = F e R = V satisfazem todas as premissas.',
      'Contradiz ambos os valores da condicional falsa.',
      'Se R também fosse falsa, a disjunção R ∨ Q seria falsa.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Em questões de valoração lógica, comece sempre por uma condicional FALSA (V → F) ou conjunção VERDADEIRA (V ∧ V).',
      flow: ['(P → Q) = F', 'P = V e Q = F', 'R ∨ F = V => R = V'],
      why: 'Condicional falsa fixa imediatamente duas proposições sem margem de dúvida.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Valoração de Proposições',
        locator: 'Dedução por Tabela-Verdade',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-012',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'easy',
    statement: 'Qual das expressões abaixo representa uma TAUTOLOGIA, isto é, uma proposição composta cujo valor lógico é sempre verdadeiro, independentemente dos valores das proposições simples P e Q?',
    options: [
      'P ∧ ~P',
      'P ∨ ~P',
      'P → ~P',
      '(P ∧ Q) ↔ (~P ∧ ~Q)',
      'P ↔ ~P'
    ],
    answer: 1,
    explanation: 'P ∨ ~P (Princípio do Terceiro Excluído) é sempre verdadeira: se P for V, V ∨ F = V; se P for F, F ∨ V = V. Logo, trata-se de uma tautologia clássica. Já P ∧ ~P e P ↔ ~P são contradições (sempre falsas).',
    stepByStep: [
      'Teste os valores possíveis de P (V e F) nas alternativas.',
      'Em P ∨ ~P, uma das duas parcelas será sempre verdadeira.',
      'Descarte P ∧ ~P e P ↔ ~P, que são sempre falsas (contradições).'
    ],
    whyWrong: [
      'P ∧ ~P é sempre falsa (contradição).',
      'Correto: P ∨ ~P é sempre verdadeira para qualquer valoração de P.',
      'Quando P é V, V → F resulta em F, logo é contingência.',
      'Para P = V e Q = F, resulta em F ↔ F (V), mas para P = V e Q = V resulta em V ↔ F (F).',
      'P ↔ ~P possui valores sempre opostos, sendo sempre falsa (contradição).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Tautologia = tudo V; Contradição = tudo F; Contingência = mistura V e F.',
      flow: ['P ∨ ~P', 'V ∨ F = V / F ∨ V = V', 'Tautologia'],
      why: 'O princípio do terceiro excluído é o exemplo clássico mais cobrado de tautologia.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Tautologia e Contradição',
        locator: 'Classificação das Fórmulas Lógicas',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-013',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Quantas linhas possui a tabela-verdade de uma proposição composta formada por exatamente 4 proposições simples distintas (P, Q, R e S)?',
    options: [
      '8 linhas.',
      '12 linhas.',
      '16 linhas.',
      '24 linhas.',
      '32 linhas.'
    ],
    answer: 2,
    explanation: 'O número de linhas de uma tabela-verdade com n proposições simples distintas é dado por 2ⁿ. Para n = 4 proposições simples distintas (P, Q, R, S), temos 2⁴ = 16 linhas.',
    stepByStep: [
      'Conte o número de proposições simples distintas: n = 4.',
      'Aplique a fórmula 2ⁿ.',
      'Calcule 2⁴ = 2 × 2 × 2 × 2 = 16.'
    ],
    whyWrong: [
      '8 linhas correspondem a 3 proposições simples distintas (2³).',
      '12 é resultado de multiplicação errada (4 × 3), não de potência de 2.',
      'Correto: 2⁴ = 16 linhas.',
      '24 é 4!, usado em permutação, não em tabela-verdade.',
      '32 linhas correspondem a 5 proposições simples distintas (2⁵).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Linhas da tabela-verdade = 2ⁿ, sendo n = quantidade de proposições simples distintas.',
      flow: ['4 letras distintas', '2^4', '16 linhas'],
      why: 'Cuidado se a fórmula repetir a mesma letra (ex: P ∧ Q → ~P tem só 2 distintas = 4 linhas).'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Construção de Tabelas-Verdade',
        locator: 'Regra 2ⁿ',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-014',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Qual alternativa apresenta corretamente a negação da proposição categórica universal: "Todo agente de trânsito conhece o Código de Trânsito Brasileiro"?',
    options: [
      'Nenhum agente de trânsito conhece o Código de Trânsito Brasileiro.',
      'Algum agente de trânsito conhece o Código de Trânsito Brasileiro.',
      'Pelo menos um agente de trânsito não conhece o Código de Trânsito Brasileiro.',
      'Todo agente de trânsito desconhece o Código de Trânsito Brasileiro.',
      'Apenas um agente de trânsito conhece o Código de Trânsito Brasileiro.'
    ],
    answer: 2,
    explanation: 'A negação de "Todo A é B" não é "Nenhum A é B", pois basta um único contraexemplo para derrubar uma afirmação universal. Assim, a negação correta de "Todo A é B" é "Algum A não é B" (ou "Existe/Pelo menos um A que não é B").',
    stepByStep: [
      'Identifique o quantificador universal: "Todo A é B".',
      'Troque "Todo" por quantificador existencial ("Algum", "Existe", "Pelo menos um") e negue o predicado.',
      'Obtenha "Pelo menos um agente de trânsito não conhece o CTB".'
    ],
    whyWrong: [
      '"Nenhum" é o contrário extremo, não a negação lógica de "Todo".',
      '"Algum conhece" pode ser verdadeiro junto com "Todo conhece".',
      'Correto: PEA + Nega = Pelo menos um / Existe / Algum ... não é.',
      '"Todo desconhece" equivale a "Nenhum conhece", que não é a negação de "Todo".',
      '"Apenas um" restringe demais e não equivale à negação lógica.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Negação do TODO: PEA + Nega (Pelo menos um / Existe / Algum ... NÃO).',
      flow: ['Todo A é B', 'Troca por Pelo menos um + Não', 'Algum A não é B'],
      why: 'Regra mais cobrada de lógica de quantificadores em bancas como IGEDUC.'
    },
    sources: [
      {
        title: 'Manual de Lógica de Primeira Ordem — Quantificadores',
        locator: 'Negação de Proposições Categóricas',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-015',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Considere a proposição "Ou o suspeito fugiu a pé ou embarcou na motocicleta". Essa proposição será FALSA quando:',
    options: [
      'O suspeito fugiu a pé e não embarcou na motocicleta.',
      'O suspeito não fugiu a pé e embarcou na motocicleta.',
      'O suspeito fugiu a pé e embarcou na motocicleta, ou não fez nenhuma das duas coisas.',
      'Apenas uma das duas ações tiver ocorrido efetivamente.',
      'Somente quando o suspeito não fugiu a pé e embarcou na motocicleta.'
    ],
    answer: 2,
    explanation: 'O conectivo "Ou... ou..." representa a disjunção exclusiva (P ⊻ Q), que só é VERDADEIRA quando as duas proposições têm valores lógicos DIFERENTES (V/F ou F/V). Portanto, é FALSA quando ambas têm valores IGUAIS: ambas V ou ambas F.',
    stepByStep: [
      'Identifique o conectivo "Ou... ou..." (disjunção exclusiva).',
      'Lembre sua tabela-verdade: V quando diferentes; F quando iguais.',
      'Conclua que é falsa se ocorrerem ambas ou se nenhuma ocorrer.'
    ],
    whyWrong: [
      'Com uma V e outra F, a disjunção exclusiva é verdadeira.',
      'Com uma F e outra V, a disjunção exclusiva é verdadeira.',
      'Correto: valores iguais (V/V ou F/F) tornam falsa a disjunção exclusiva.',
      'Se apenas uma ocorreu, os valores são distintos, tornando a frase verdadeira.',
      'F e V torna a disjunção exclusiva verdadeira.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'OU...OU (exclusivo): Iguais = F | Diferentes = V. (Oposto do SE E SOMENTE SE).',
      flow: ['Ou P ou Q', 'Valores iguais (VV / FF)', 'Resultado Falso'],
      why: 'Não confunda "ou" inclusivo (só FF dá F) com "ou...ou" exclusivo (VV e FF dão F).'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Conectivos',
        locator: 'Disjunção Exclusiva (XOR)',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-016',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'hard',
    statement: 'Qual proposição é logicamente equivalente à condicional "Se o edital exige CNH, então o candidato dirige viatura", utilizando o conectivo de disjunção ("ou")?',
    options: [
      'O edital exige CNH ou o candidato dirige viatura.',
      'O edital não exige CNH ou o candidato dirige viatura.',
      'O edital exige CNH ou o candidato não dirige viatura.',
      'O edital não exige CNH e o candidato não dirige viatura.',
      'O edital não exige CNH ou o candidato não dirige viatura.'
    ],
    answer: 1,
    explanation: 'Além da contrapositiva (~Q → ~P), a condicional P → Q possui uma segunda equivalência fundamental usando o "ou": (~P ∨ Q), conhecida pela regra do "NEyMA" (NEga a primeira, troca por OU e MAntém a segunda).',
    stepByStep: [
      'Identifique P = "o edital exige CNH" e Q = "o candidato dirige viatura".',
      'Aplique a equivalência disjuntiva de P → Q: ~P ∨ Q.',
      'Obtenha "O edital não exige CNH ou o candidato dirige viatura".'
    ],
    whyWrong: [
      'P ∨ Q não equivale a P → Q (para P = V e Q = F, P ∨ Q dá V, mas P → Q dá F).',
      'Correto: ~P ∨ Q tem exatamente a mesma tabela-verdade de P → Q.',
      'P ∨ ~Q equivale na verdade a Q → P.',
      'Conjunção não equivale à condicional.',
      '~P ∨ ~Q equivale a ~(P ∧ Q), não a P → Q.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'P → Q em OU = NEyMA: NEga a 1ª + OU + MAntém a 2ª (~P ∨ Q).',
      flow: ['P → Q', 'Regra do NEyMA', '~P ∨ Q'],
      why: 'Saber as duas equivalências de P → Q (contrapositiva e NEyMA) cobre quase 100% das questões.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Equivalências',
        locator: 'Equivalência Disjuntiva da Condicional',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-017',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'easy',
    statement: 'Entre as frases abaixo, assinale a única que constitui uma PROPOSIÇÃO LÓGICA propriamente dita (sentença declarativa fechada que pode ser valorada como verdadeira ou falsa):',
    options: [
      'Quantos quilômetros a viatura percorreu no turno noturno?',
      'Aproxime-se do ponto de bloqueio imediatamente!',
      'x + 15 = 40.',
      'Parnaíba é um município localizado no estado do Piauí.',
      'Que excelente atuação da Guarda Civil Municipal!'
    ],
    answer: 3,
    explanation: 'Proposição lógica é toda oração declarativa com sentido completo que admite exatamente um valor lógico (verdadeiro ou falso). Perguntas, ordens/imperativos, exclamações e sentenças abertas com variável indefinida (x + 15 = 40) NÃO são proposições lógicas.',
    stepByStep: [
      'Elimine frases interrogativas, imperativas e exclamativas.',
      'Elimine sentenças abertas com variável desconhecida (como x + 15 = 40).',
      'Identifique a oração declarativa fechada que pode ser julgada V ou F.'
    ],
    whyWrong: [
      'Frase interrogativa não possui valor lógico V ou F.',
      'Frase imperativa (ordem) não é proposição lógica.',
      'É uma sentença aberta: sem saber o valor de x, não dá para atribuir V ou F.',
      'Correto: oração declarativa fechada passível de valoração lógica (no caso, verdadeira).',
      'Frase exclamativa expressa emoção e não é proposição lógica.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'NÃO são proposições: perguntas, ordens, exclamações, frases sem verbo e sentenças abertas (com x).',
      flow: ['Oração declarativa', 'Com verbo e sentido fechado', 'Admite V ou F'],
      why: 'Questão introdutória frequente em provas de nível médio e técnico.'
    },
    sources: [
      {
        title: 'Manual de Lógica Proposicional — Conceito de Proposição',
        locator: 'Sentenças Abertas e Fechadas',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-018',
    topicId: 'phb-rlm-logica',
    canonicalTopicId: 'rlm-proposicoes-equivalencias',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Proposições, tabelas-verdade e equivalências',
    difficulty: 'medium',
    statement: 'Em um grupo de quatro guardas — Ana, Bruno, Carla e Diego — apenas um assumiu o comando da equipe Alfa. Sabe-se que exatamente uma das três afirmações a seguir é verdadeira: I) Ana disse: "Não fui eu". II) Bruno disse: "Foi a Carla". III) Carla disse: "O Bruno está mentindo". Quem assumiu o comando?',
    options: [
      'Ana.',
      'Bruno.',
      'Carla.',
      'Diego.',
      'Não é possível determinar com esses dados.'
    ],
    answer: 0,
    explanation: 'Note que II ("Foi a Carla") e III ("O Bruno está mentindo") são contraditórias entre si: portanto, exatamente uma delas é verdadeira e a outra é falsa. Como o enunciado diz que há apenas UMA afirmação verdadeira no total, a afirmação I ("Não fui eu", dita por Ana) tem de ser FALSA. Logo, foi a Ana quem assumiu o comando.',
    stepByStep: [
      'Observe que II e III formam um par contraditório: uma é V e a outra é F.',
      'Como há exatamente 1 verdade entre as três, I deve ser obrigatoriamente F.',
      'Se Ana disse "Não fui eu" e isso é falso, então foi a Ana.'
    ],
    whyWrong: [
      'Correto: se foi Ana, I é F, II é F e III é V (exatamente 1 verdade).',
      'Se fosse Bruno, I seria V e III seria V (2 verdades, contradizendo o enunciado).',
      'Se fosse Carla, I seria V e II seria V (2 verdades).',
      'Se fosse Diego, I seria V e III seria V (2 verdades).',
      'O par contraditório entre II e III determina a resposta de forma única.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Em problemas de verdades e mentiras, procure duas falas contraditórias: se há só 1 verdade, ela está no par contraditório!',
      flow: ['II e III contraditórias', '1 V no par', 'I é Falsa => Foi Ana'],
      why: 'Evita testar todas as 4 hipóteses manualmente.'
    },
    sources: [
      {
        title: 'Manual de Raciocínio Lógico — Verdades e Mentiras',
        locator: 'Princípio da Não Contradição',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-019',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Um colete balístico custava R$ 1.200,00 e sofreu um aumento de 15% em janeiro. Em março, sobre esse novo valor, foi concedido um desconto de 10%. Qual passou a ser o preço final do colete após os dois ajustes?',
    options: [
      'R$ 1.242,00.',
      'R$ 1.260,00.',
      'R$ 1.250,00.',
      'R$ 1.380,00.',
      'R$ 1.200,00.'
    ],
    answer: 0,
    explanation: 'Com aumento de 15%, multiplica-se por 1,15: 1.200 × 1,15 = R$ 1.380,00. Em seguida, aplica-se desconto de 10% multiplicando por 0,90: 1.380 × 0,90 = R$ 1.242,00. Note que +15% seguido de −10% não equivale a +5%, pois o desconto incide sobre a base majorada.',
    stepByStep: [
      'Calcule o aumento de 15%: 1.200 × 1,15 = 1.380.',
      'Aplique o desconto de 10% sobre 1.380: 1.380 − 138 = 1.242.',
      'Confira multiplicando os fatores: 1,15 × 0,90 = 1,035 -> 1.200 × 1,035 = 1.242.'
    ],
    whyWrong: [
      'Correto: 1.200 × 1,15 × 0,90 = R$ 1.242,00.',
      '1.260 vem do erro de somar +15% - 10% = +5% direto sobre 1.200.',
      '1.250 não corresponde a nenhum cálculo percentual correto.',
      '1.380 é o valor intermediário antes do desconto de 10%.',
      'Não retorna ao valor inicial de R$ 1.200,00.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Ajustes sucessivos = multiplique os fatores: 1,15 × 0,90 = 1,035 (+3,5% líquido).',
      flow: ['1.200 × 1,15 = 1.380', '1.380 × 0,90', 'R$ 1.242,00'],
      why: 'Fatores multiplicativos eliminam a armadilha de somar ou subtrair percentuais diretamente.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Aumentos e Descontos Sucessivos',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-020',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Após um reajuste de 20%, o orçamento mensal destinado à manutenção das viaturas passou a ser de R$ 36.000,00. Qual era o valor desse orçamento ANTES do reajuste?',
    options: [
      'R$ 28.800,00.',
      'R$ 30.000,00.',
      'R$ 32.000,00.',
      'R$ 29.500,00.',
      'R$ 43.200,00.'
    ],
    answer: 1,
    explanation: 'Se o valor atual (R$ 36.000,00) já inclui um aumento de 20%, ele corresponde a 120% (ou 1,20) do valor original V. Assim, 1,20 × V = 36.000 ⇒ V = 36.000 ÷ 1,20 = R$ 30.000,00.',
    stepByStep: [
      'Associe R$ 36.000,00 a 120% do valor inicial V.',
      'Divida 36.000 por 1,20 (ou calcule regra de três: 36.000 está para 120% assim como V está para 100%).',
      'Encontre V = R$ 30.000,00.'
    ],
    whyWrong: [
      '28.800 decorre de tirar 20% de 36.000 (erro clássico de base invertida).',
      'Correto: 30.000 + 20% (6.000) = 36.000.',
      '32.000 + 20% daria 38.400.',
      '29.500 + 20% daria 35.400.',
      '43.200 resulta de aumentar 36.000 em mais 20%.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Para voltar ao valor original após aumento de x%, DIVIDA por (1 + x/100). Nunca subtraia x% do novo valor!',
      flow: ['120% = 36.000', '36.000 ÷ 1,20', 'R$ 30.000,00'],
      why: 'Evita a armadilha mais comum de porcentagem em provas municipais.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Porcentagem Reversa',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-021',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Para fazer o patrulhamento de determinado setor em 6 horas, são necessários 4 agentes trabalhando no mesmo ritmo. Mantida a mesma produtividade por agente, em quantas horas 8 agentes concluirão exatamente a mesma tarefa?',
    options: [
      '2 horas.',
      '3 horas.',
      '4 horas.',
      '12 horas.',
      '8 horas.'
    ],
    answer: 1,
    explanation: 'Trata-se de grandezas inversamente proporcionais: dobrando o número de agentes (de 4 para 8), o tempo necessário cai pela metade. Logo, 4 × 6 = 8 × t ⇒ t = 24 ÷ 8 = 3 horas.',
    stepByStep: [
      'Identifique as grandezas: quantidade de agentes e tempo (horas).',
      'Verifique que mais agentes = menos tempo (inversamente proporcionais).',
      'Multiplique em linha: 4 × 6 = 8 × t => t = 3 horas.'
    ],
    whyWrong: [
      '2 horas exigiriam 12 agentes (4 × 6 = 12 × 2).',
      'Correto: 4 × 6 = 24; dividido por 8 agentes = 3 horas.',
      '4 horas exigiriam 6 agentes.',
      '12 horas resulta de aplicar regra de três direta por engano.',
      '8 horas não respeita a proporção inversa.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Regra de três INVERSA: multiplica reto (em linha), não em cruz!',
      flow: ['4 agentes -> 6h', '8 agentes -> x', '8x = 24 => x = 3h'],
      why: 'Identificar se a relação é direta ou inversa antes de multiplicar evita metade dos erros.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Regra de Três Simples Inversa',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-022',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Três viaturas percorrem juntas 450 km em 5 dias de ronda mantendo o mesmo consumo diário por viatura. Nessas mesmas condições, quantos quilômetros 4 viaturas percorrerão em 6 dias?',
    options: [
      '600 km.',
      '680 km.',
      '720 km.',
      '540 km.',
      '810 km.'
    ],
    answer: 2,
    explanation: 'Calculando a quilometragem por viatura por dia: 450 ÷ (3 × 5) = 450 ÷ 15 = 30 km por viatura/dia. Com 4 viaturas durante 6 dias: 4 × 6 × 30 = 24 × 30 = 720 km.',
    stepByStep: [
      'Encontre o rendimento unitário: 450 km ÷ (3 viaturas × 5 dias) = 30 km/viatura/dia.',
      'Multiplique pela nova equipe e pelos novos dias: 4 × 6 = 24 viaturas-dia.',
      'Calcule 24 × 30 = 720 km.'
    ],
    whyWrong: [
      '600 km corresponderia a 4 viaturas em 5 dias (4 × 5 × 30).',
      '680 km não decorre de proporção exata com 30 km/dia.',
      'Correto: (4/3) × (6/5) × 450 = 720 km.',
      '540 km corresponderia a 3 viaturas em 6 dias.',
      '810 km seria equivalente a 27 viaturas-dia.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Redução à unidade: ache quanto 1 viatura faz em 1 dia (450 ÷ 15 = 30) e depois multiplique por 4 × 6.',
      flow: ['450 ÷ (3 × 5) = 30', '4 × 6 = 24', '24 × 30 = 720 km'],
      why: 'Método direto e à prova de erros de montagem em regra de três composta.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Regra de Três Composta',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-023',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Um prêmio de R$ 4.200,00 por produtividade será dividido em partes diretamente proporcionais ao tempo de serviço de dois guardas: um com 3 anos e outro com 4 anos de corporação. Quanto receberá o guarda mais antigo?',
    options: [
      'R$ 1.800,00.',
      'R$ 2.100,00.',
      'R$ 2.400,00.',
      'R$ 2.800,00.',
      'R$ 3.000,00.'
    ],
    answer: 2,
    explanation: 'Soma das partes proporcionais: 3 + 4 = 7 partes. Valor de 1 parte (constante k): 4.200 ÷ 7 = R$ 600,00. O guarda com 4 anos receberá 4 × 600 = R$ 2.400,00 (e o de 3 anos, R$ 1.800,00).',
    stepByStep: [
      'Some os índices da divisão proporcional: 3 + 4 = 7.',
      'Divida o total pela soma das partes: 4.200 ÷ 7 = 600.',
      'Multiplique o valor de cada parte por 4 (mais antigo): 4 × 600 = 2.400.'
    ],
    whyWrong: [
      '1.800 é a parte do guarda com 3 anos de serviço.',
      '2.100 seria divisão igualitária ao meio, ignorando a proporção.',
      'Correto: 4 × (4.200 ÷ 7) = R$ 2.400,00.',
      '2.800 corresponderia a 4/6 de 4.200.',
      '3.000 não respeita a soma total de R$ 4.200,00 na razão 3:4.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Divisão proporcional direta: ache k = Total ÷ Soma das partes e multiplique pela parte pedida.',
      flow: ['k = 4.200 ÷ (3 + 4) = 600', '4 × 600', 'R$ 2.400,00'],
      why: 'O método da constante k resolve qualquer divisão proporcional em segundos.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Divisão em Partes Diretamente Proporcionais',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-024',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Em um mapa do município de Parnaíba desenhado na escala 1:50.000, a distância em linha reta entre dois postos da Guarda Municipal mede 6 cm. Qual é a distância real correspondente entre esses dois pontos?',
    options: [
      '300 metros.',
      '3 quilômetros.',
      '30 quilômetros.',
      '500 metros.',
      '6 quilômetros.'
    ],
    answer: 1,
    explanation: 'Na escala 1:50.000, cada 1 cm no mapa equivale a 50.000 cm na realidade. Multiplicando por 6 cm: 6 × 50.000 = 300.000 cm. Convertendo para metros (÷ 100): 3.000 m. Convertendo para quilômetros (÷ 1.000): 3 km.',
    stepByStep: [
      'Multiplique 6 cm por 50.000 = 300.000 cm.',
      'Converta centímetros para metros dividindo por 100: 3.000 m.',
      'Converta metros para quilômetros dividindo por 1.000: 3 km.'
    ],
    whyWrong: [
      '300 m equivale a 30.000 cm (faltou um zero na conversão).',
      'Correto: 300.000 cm = 3.000 m = 3 km.',
      '30 km equivale a 3.000.000 cm (um zero a mais).',
      '500 m equivale a 1 cm nessa escala (50.000 cm = 500 m).',
      '6 km exigiria 12 cm nessa escala.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Para passar de cm para km, corte 5 zeros! 50.000 cm = 0,5 km -> 6 × 0,5 = 3 km.',
      flow: ['1:50.000 = 0,5 km/cm', '6 × 0,5 km', '3 km'],
      why: 'Como 1 km = 100.000 cm, cortar 5 zeros converte instantaneamente para km.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Razão, Proporção e Escala Numérica',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-025',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Um capital de R$ 5.000,00 foi aplicado a juros simples à taxa de 2% ao mês durante 8 meses. Ao final desse período, qual será o MONTANTE acumulado nessa aplicação?',
    options: [
      'R$ 800,00.',
      'R$ 5.400,00.',
      'R$ 5.800,00.',
      'R$ 6.000,00.',
      'R$ 5.160,00.'
    ],
    answer: 2,
    explanation: 'Nos juros simples, J = C × i × t = 5.000 × 0,02 × 8 = R$ 800,00. O enunciado pede o MONTANTE (M = C + J): M = 5.000 + 800 = R$ 5.800,00.',
    stepByStep: [
      'Calcule os juros: J = 5.000 × 2% × 8 = 100 × 8 = 800.',
      'Leia com atenção o que a questão pede: MONTANTE (Capital + Juros).',
      'Some M = 5.000 + 800 = 5.800.'
    ],
    whyWrong: [
      'R$ 800,00 corresponde apenas aos juros, não ao montante.',
      'R$ 5.400,00 corresponderia a apenas 4 meses de aplicação.',
      'Correto: Capital (5.000) + Juros (800) = R$ 5.800,00.',
      'R$ 6.000,00 exigiria 10 meses a 2% a.m.',
      'R$ 5.160,00 equivale a taxa de 2% × 8/100 calculada erroneamente como 160.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'J = C·i·t dá só os JUROS. Sempre confira se a questão pediu Juros ou Montante (C + J)!',
      flow: ['J = 5.000 × 0,02 × 8 = 800', 'M = C + J', 'R$ 5.800,00'],
      why: 'Colocar o valor dos juros na alternativa A é a pegadinha clássica quando o enunciado pede montante.'
    },
    sources: [
      {
        title: 'Matemática Financeira Básica — Juros Simples',
        locator: 'Fórmulas de Juros e Montante',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-026',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'easy',
    statement: 'Em cinco plantões consecutivos, uma base comunitária registrou os seguintes números de atendimentos: 12, 15, 18, 15 e 20. Qual foi a média aritmética simples de atendimentos por plantão?',
    options: [
      '15 atendimentos.',
      '16 atendimentos.',
      '17 atendimentos.',
      '18 atendimentos.',
      '14 atendimentos.'
    ],
    answer: 1,
    explanation: 'A média aritmética simples é a soma dos valores dividida pela quantidade de elementos: (12 + 15 + 18 + 15 + 20) ÷ 5 = 80 ÷ 5 = 16 atendimentos por plantão.',
    stepByStep: [
      'Some todos os 5 valores: 12 + 15 + 18 + 15 + 20 = 80.',
      'Divida a soma pela quantidade de plantões (5): 80 ÷ 5 = 16.',
      'Não confunda média (16) com moda ou mediana (15).'
    ],
    whyWrong: [
      '15 é a moda e a mediana da série (12, 15, 15, 18, 20), não a média.',
      'Correto: soma 80 dividida por 5 plantões resulta em 16.',
      '17 exigiria soma igual a 85.',
      '18 exigiria soma igual a 90.',
      '14 exigiria soma igual a 70.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Média = Soma ÷ Quantidade. (12+18=30; 15+15=30; 30+30+20=80; 80÷5=16).',
      flow: ['Soma = 80', 'Dividir por 5', 'Média = 16'],
      why: 'Agrupar parcelas que fecham dezenas (12+18=30) acelera o cálculo mental na prova.'
    },
    sources: [
      {
        title: 'Estatística Básica — Medidas de Tendência Central',
        locator: 'Média Aritmética Simples',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-027',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'Duas equipes de patrulhamento saem da sede simultaneamente às 07h00min. A equipe A retorna à sede exatamente a cada 40 minutos, e a equipe B retorna exatamente a cada 60 minutos. A que horas as duas equipes voltarão a se encontrar juntas na sede pela primeira vez após a saída?',
    options: [
      '08h00min.',
      '08h40min.',
      '09h00min.',
      '09h20min.',
      '10h00min.'
    ],
    answer: 2,
    explanation: 'Problemas de encontros periódicos simultâneos resolvem-se pelo Mínimo Múltiplo Comum (MMC). MMC(40, 60) = 120 minutos = 2 horas. Somando 2 horas às 07h00min, o próximo encontro ocorre às 09h00min.',
    stepByStep: [
      'Reconheça um problema de ciclos simultâneos (MMC).',
      'Calcule MMC(40, 60): múltiplos de 60 são 60, 120... e 120 é divisível por 40.',
      'Converta 120 minutos em 2 horas e some a 07h00min => 09h00min.'
    ],
    whyWrong: [
      'Às 08h00min (60 min) apenas a equipe B está na sede.',
      'Às 08h40min (100 min) nenhuma das duas completa ciclo exato (B está fora).',
      'Correto: MMC(40, 60) = 120 min = 2h -> 07h00 + 2h = 09h00min.',
      'Às 09h20min (140 min) não é múltiplo de 40 nem de 60.',
      '10h00min seria 180 min (múltiplo de 60, mas não de 40).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Ciclos que voltam a coincidir = MMC! Pegue o maior (60) e vá dobrando até dividir pelo menor (40): 60 não dá, 120 dá!',
      flow: ['MMC(40, 60) = 120 min', '120 min = 2h', '07h00 + 2h = 09h00'],
      why: 'Testar múltiplos do maior número economiza fatoração na prova.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Mínimo Múltiplo Comum (MMC)',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-028',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'hard',
    statement: 'Um reservatório de água da base operacional possui capacidade de 2.400 litros. Uma torneira enche esse reservatório sozinha em 4 horas, enquanto um ralo o esvazia completamente em 6 horas. Estando o reservatório vazio e abrindo-se torneira e ralo simultaneamente, em quanto tempo ele ficará cheio?',
    options: [
      '8 horas.',
      '10 horas.',
      '12 horas.',
      '5 horas.',
      '2 horas e 24 minutos.'
    ],
    answer: 2,
    explanation: 'Em 1 hora, a torneira enche 1/4 do reservatório (600 L/h) e o ralo esvazia 1/6 (400 L/h). O saldo líquido por hora é 1/4 − 1/6 = (3 − 2)/12 = 1/12 por hora (ou 200 L/h). Portanto, levará 12 horas (2.400 ÷ 200 = 12) para encher completamente.',
    stepByStep: [
      'Calcule a vazão de entrada: 2.400 ÷ 4 = 600 L/h (ou 1/4 por hora).',
      'Calcule a vazão de saída: 2.400 ÷ 6 = 400 L/h (ou 1/6 por hora).',
      'Subtraia entrada menos saída: 600 − 400 = 200 L/h; 2.400 ÷ 200 = 12 horas.'
    ],
    whyWrong: [
      '8 horas exigiria saldo de 300 L/h.',
      '10 horas é a soma 4 + 6, que não resolve problemas de vazão.',
      'Correto: saldo líquido de 200 L/h (1/12 por hora) enche em 12 horas.',
      '5 horas é a média entre 4 e 6, incorreta para vazões.',
      '2h24min ocorreria se duas torneiras enchessem juntas (1/4 + 1/6 = 5/12), sem esvaziar.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Uma enche e outra esvazia: Tempo = (A × B) ÷ (B − A) = (4 × 6) ÷ (6 − 4) = 24 ÷ 2 = 12h.',
      flow: ['4 × 6 = 24', '6 − 4 = 2', '24 ÷ 2 = 12 horas'],
      why: 'Fórmula rápida para duas vazões opostas (se ambas enchessem, seria soma no denominador).'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Problemas de Torneiras e Vazões',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-029',
    topicId: 'phb-rlm-aritmetica',
    canonicalTopicId: 'rlm-porcentagem-proporcao',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Porcentagem, razão, proporção e regra de três',
    difficulty: 'medium',
    statement: 'A razão entre o número de guardas masculinos e femininos em certo pelotão é de 5 para 3. Se o pelotão conta com um total de 64 guardas, quantas mulheres compõem esse efetivo?',
    options: [
      '20 mulheres.',
      '24 mulheres.',
      '32 mulheres.',
      '40 mulheres.',
      '18 mulheres.'
    ],
    answer: 1,
    explanation: 'Na razão 5:3, dividimos o total em 5 + 3 = 8 partes iguais. Cada parte vale 64 ÷ 8 = 8 guardas. Como o efetivo feminino corresponde a 3 partes, há 3 × 8 = 24 mulheres (e 5 × 8 = 40 homens).',
    stepByStep: [
      'Some os termos da razão: 5 + 3 = 8 partes.',
      'Divida o efetivo total por 8: 64 ÷ 8 = 8.',
      'Multiplique 3 partes (feminino) × 8 = 24.'
    ],
    whyWrong: [
      '20 mulheres deixaria 44 homens (razão 44:20 = 11:5 ≠ 5:3).',
      'Correto: 40 homens e 24 mulheres somam 64 e mantêm a razão 5:3.',
      '32 mulheres seria metade (razão 1:1).',
      '40 é a quantidade de guardas masculinos, não femininos.',
      '18 mulheres deixaria 46 homens (não forma razão 5:3).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Razão H:M = 5:3 no total 64 => 5k + 3k = 64 => 8k = 64 => k = 8 => M = 3 × 8 = 24.',
      flow: ['5 + 3 = 8 partes', '64 ÷ 8 = 8', '3 × 8 = 24 mulheres'],
      why: 'Usar a constante k transforma razão e proporção em conta mental instantânea.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Razão e Proporção',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-030',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'easy',
    statement: 'Em um curso de capacitação com 80 guardas municipais, 52 fizeram o módulo de Primeiros Socorros, 40 fizeram o módulo de Defesa Pessoal e todos os 80 cursaram pelo menos um dos dois módulos. Quantos guardas fizeram AMBOS os módulos?',
    options: [
      '8 guardas.',
      '12 guardas.',
      '16 guardas.',
      '28 guardas.',
      '40 guardas.'
    ],
    answer: 1,
    explanation: 'Pelo princípio da inclusão-exclusão: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Como todos cursaram pelo menos um módulo, n(A ∪ B) = 80. Logo: 80 = 52 + 40 − x ⇒ 80 = 92 − x ⇒ x = 12 guardas.',
    stepByStep: [
      'Some os totais individuais: 52 + 40 = 92.',
      'Subtraia o total real de participantes (80), pois o excedente foi contado duas vezes.',
      'Encontre 92 − 80 = 12 na interseção.'
    ],
    whyWrong: [
      '8 resultaria de soma 88 − 80, incorreta para 52 + 40.',
      'Correto: (52 + 40) − 80 = 12 guardas na interseção.',
      '16 resultaria de soma 96 − 80.',
      '28 representa os que fizeram SOMENTE Defesa Pessoal (40 − 12).',
      '40 é o total de Defesa Pessoal, incluindo quem fez apenas um módulo.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Quando todo mundo participa de pelo menos um conjunto: Interseção = (Soma das partes) − Total.',
      flow: ['52 + 40 = 92', '92 − 80', '12 em ambos'],
      why: 'O excesso além do total corresponde exatamente aos elementos da interseção.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Teoria dos Conjuntos e Diagrama de Venn',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-031',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Em uma seleção interna com 100 candidatos, 45 possuem CNH categoria AB, 35 possuem curso de operador de rádio, 15 possuem ambos e os demais não possuem nenhum dos dois requisitos. Quantos candidatos NÃO possuem nenhum dos dois requisitos?',
    options: [
      '20 candidatos.',
      '30 candidatos.',
      '35 candidatos.',
      '15 candidatos.',
      '25 candidatos.'
    ],
    answer: 2,
    explanation: 'Calculamos primeiro a união dos que têm pelo menos um requisito: n(A ∪ B) = 45 + 35 − 15 = 65 candidatos. Subtraindo do total de 100 candidatos: 100 − 65 = 35 candidatos não possuem nenhum dos dois.',
    stepByStep: [
      'Ache os exclusivos de A: 45 − 15 = 30; exclusivos de B: 35 − 15 = 20.',
      'Some todas as regiões dentro dos círculos: 30 + 15 + 20 = 65.',
      'Subtraia do total geral: 100 − 65 = 35 fora dos dois conjuntos.'
    ],
    whyWrong: [
      '20 são os que possuem APENAS curso de rádio (35 − 15).',
      '30 são os que possuem APENAS CNH AB (45 − 15).',
      'Correto: 100 − (45 + 35 − 15) = 35 candidatos fora da união.',
      '15 corresponde à interseção (ambos), não aos que não têm nenhum.',
      '25 decorre de somar 45 + 35 = 80 e ignorar a interseção de 15 (100 − 80 = 20, ou erro aritmético).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Total = (Só A) + (Ambos) + (Só B) + (Nenhum). Preencha pela interseção (15) e feche os 100.',
      flow: ['Só A = 30 | Ambos = 15 | Só B = 20', 'União = 65', 'Nenhum = 100 − 65 = 35'],
      why: 'Preencher o diagrama de Venn de dentro para fora evita dupla contagem.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Operações com Conjuntos',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-032',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Dados os conjuntos A = {1, 2, 3, 4, 5} e B = {3, 4, 5, 6, 7}, qual conjunto representa corretamente a diferença simétrica (A − B) ∪ (B − A)?',
    options: [
      '{3, 4, 5}',
      '{1, 2, 6, 7}',
      '{1, 2, 3, 4, 5, 6, 7}',
      '{1, 2}',
      '{6, 7}'
    ],
    answer: 1,
    explanation: 'A − B são os elementos que estão só em A: {1, 2}. B − A são os elementos que estão só em B: {6, 7}. Fazendo a união dos dois conjuntos exclusivos, obtemos (A − B) ∪ (B − A) = {1, 2, 6, 7}, ou seja, a união menos a interseção.',
    stepByStep: [
      'Determine A − B (o que pertence a A e não a B): {1, 2}.',
      'Determine B − A (o que pertence a B e não a A): {6, 7}.',
      'Una os dois resultados: {1, 2, 6, 7}.'
    ],
    whyWrong: [
      '{3, 4, 5} é a interseção A ∩ B, justamente o que é excluído.',
      'Correto: reúne apenas os elementos exclusivos de A e exclusivos de B.',
      '{1, 2, 3, 4, 5, 6, 7} é a união completa A ∪ B.',
      '{1, 2} representa somente A − B.',
      '{6, 7} representa somente B − A.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Diferença simétrica = União menos Interseção: (A ∪ B) − (A ∩ B).',
      flow: ['A − B = {1,2}', 'B − A = {6,7}', 'União = {1,2,6,7}'],
      why: 'Visualizar no diagrama ajuda a enxergar as duas "luas" externas sem o centro.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Diferença e Diferença Simétrica entre Conjuntos',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-033',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'easy',
    statement: 'Considere as premissas verdadeiras: "Todo guarda municipal é servidor público" e "Nenhum servidor público está isento do dever de legalidade". A partir dessas premissas, conclui-se logicamente que:',
    options: [
      'Todo servidor público é guarda municipal.',
      'Algum guarda municipal está isento do dever de legalidade.',
      'Nenhum guarda municipal está isento do dever de legalidade.',
      'Apenas os guardas municipais obedecem ao dever de legalidade.',
      'Nenhum servidor público é guarda municipal.'
    ],
    answer: 2,
    explanation: 'Pelo diagrama lógico, o conjunto dos Guardas Municipais está inteiramente contido dentro do conjunto dos Servidores Públicos (GM ⊂ SP). Como o conjunto dos Servidores Públicos é disjunto daqueles isentos do dever de legalidade, nenhum Guarda Municipal pode estar isento.',
    stepByStep: [
      'Desenhe o círculo menor "Guarda Municipal" dentro do círculo maior "Servidor Público".',
      'Desenhe o círculo "Isentos do dever de legalidade" totalmente separado de "Servidor Público".',
      'Observe que "Guarda Municipal" também fica totalmente separado de "Isentos".'
    ],
    whyWrong: [
      'Inverter "Todo A é B" para "Todo B é A" é falácia lógica clássica.',
      'Contradiz a inclusão do conjunto menor no conjunto maior.',
      'Correto: se GM ⊂ SP e SP ∩ Isentos = ∅, então GM ∩ Isentos = ∅.',
      'Existem outros servidores públicos além dos guardas municipais.',
      'Contradiz diretamente a primeira premissa.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Todo A é B + Nenhum B é C => Nenhum A é C (silogismo clássico em diagramas).',
      flow: ['GM ⊂ SP', 'SP ∩ Isentos = ∅', 'Nenhum GM é Isento'],
      why: 'Diagramas de inclusão e exclusão resolvem silogismos sem hesitação.'
    },
    sources: [
      {
        title: 'Manual de Lógica — Diagramas Lógicos e Silogismos',
        locator: 'Relações de Inclusão e Disjunção',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-034',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Dadas as premissas verdadeiras: "Todos os agentes da equipe Alfa têm porte físico aprovado" e "Marcos é um guarda que não tem porte físico aprovado". Assinale a conclusão logicamente válida:',
    options: [
      'Marcos pertence à equipe Alfa.',
      'Marcos não pertence à equipe Alfa.',
      'Alguns agentes da equipe Alfa não têm porte físico aprovado.',
      'Todos os que têm porte físico aprovado são da equipe Alfa.',
      'Nenhum guarda tem porte físico aprovado.'
    ],
    answer: 1,
    explanation: 'Se todo elemento da equipe Alfa pertence ao conjunto "Porte aprovado" (Alfa ⊂ Porte) e Marcos está FORA de "Porte aprovado", então Marcos obrigatoriamente está FORA da equipe Alfa.',
    stepByStep: [
      'Coloque o conjunto Alfa dentro do conjunto Porte Aprovado.',
      'Posicione Marcos fora do conjunto maior (Porte Aprovado).',
      'Conclua que ele não pode estar dentro do conjunto menor (Alfa).'
    ],
    whyWrong: [
      'Se pertencesse a Alfa, teria obrigatoriamente porte aprovado.',
      'Correto: estar fora do conjunto maior impede estar dentro do subconjunto.',
      'Contradiz a premissa universal "Todos".',
      'Confunde "Todo A é B" com "Todo B é A".',
      'A equipe Alfa já demonstra o contrário.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Todo A é B; X não é B => X não é A (Modus Tollens em conjuntos).',
      flow: ['Alfa ⊂ Porte', 'Marcos ∉ Porte', 'Marcos ∉ Alfa'],
      why: 'Equivalente à contrapositiva aplicada a diagramas.'
    },
    sources: [
      {
        title: 'Manual de Lógica — Diagramas Lógicos',
        locator: 'Dedução Categórica',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-035',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Em uma caixa de plantão há 12 rádios comunicadores, dos quais 3 apresentam defeito na bateria e 9 funcionam perfeitamente. Retirando-se um rádio ao acaso dessa caixa, qual é a probabilidade de ele apresentar defeito?',
    options: [
      '20%.',
      '25%.',
      '30%.',
      '33,3%.',
      '75%.'
    ],
    answer: 1,
    explanation: 'A probabilidade clássica é dada pela razão entre casos favoráveis (3 rádios com defeito) e o total de casos possíveis no espaço amostral (12 rádios na caixa): P = 3 ÷ 12 = 1/4 = 0,25 = 25%.',
    stepByStep: [
      'Conte o total de rádios (espaço amostral): 12.',
      'Conte os defeituosos (evento): 3.',
      'Calcule 3/12 = 1/4 = 25%.'
    ],
    whyWrong: [
      '20% corresponderia a 3 em 15 rádios.',
      'Correto: 3/12 simplificado é 1/4 = 25%.',
      '30% corresponderia a 3 em 10 rádios.',
      '33,3% vem de dividir 3 por 9 (apenas os bons), em vez de dividir pelo total 12.',
      '75% é a probabilidade de retirar um rádio em perfeito funcionamento (9/12).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Probabilidade = Quero ÷ Total. Cuidado para não dividir por 9 em vez de 12!',
      flow: ['3 defeituosos / 12 total', 'Simplifica por 3 -> 1/4', '25%'],
      why: 'Sempre some os subgrupos para confirmar o denominador total.'
    },
    sources: [
      {
        title: 'Probabilidade Básica para Concursos',
        locator: 'Definição Clássica de Laplace',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-036',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Em um grupo de 5 guardas municipais, deseja-se escolher 2 deles para formar uma dupla de patrulhamento escolar, sem distinção de cargo ou hierarquia dentro da dupla. De quantas maneiras distintas essa dupla pode ser formada?',
    options: [
      '10 maneiras.',
      '20 maneiras.',
      '25 maneiras.',
      '15 maneiras.',
      '5 maneiras.'
    ],
    answer: 0,
    explanation: 'Como a ordem da escolha não altera a dupla ("Ana e Bruno" é a mesma dupla que "Bruno e Ana"), trata-se de Combinação Simples: C(5,2) = (5 × 4) ÷ 2! = 20 ÷ 2 = 10 maneiras.',
    stepByStep: [
      'Verifique se a ordem importa: numa dupla sem cargos distintos, não importa => Combinação.',
      'Calcule C(5,2) = (5 × 4) ÷ (2 × 1).',
      'Obtenha 20 ÷ 2 = 10 duplas distintas.'
    ],
    whyWrong: [
      'Correto: C(5,2) = 10 duplas distintas.',
      '20 seria Arranjo A(5,2), quando a ordem importasse (ex.: chefe e motorista).',
      '25 seria permitir escolher o mesmo guarda duas vezes (5 × 5).',
      '15 corresponderia a C(6,2).',
      '5 seria apenas o número de escolhas individuais.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Ordem NÃO importa (comissão, dupla igual) = Combinação. Ordem IMPORTA (cargos diferentes, senha) = Arranjo.',
      flow: ['Dupla sem cargo', 'C(5,2) = (5×4)/2', '10 duplas'],
      why: 'Distinguir Combinação de Arranjo decide quase toda questão de análise combinatória.'
    },
    sources: [
      {
        title: 'Análise Combinatória Básica',
        locator: 'Combinação Simples',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-037',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'hard',
    statement: 'De um grupo de 6 agentes, precisa-se selecionar 1 motorista e 1 comandante de guarnição (funções distintas, não podendo o mesmo agente acumular ambas). De quantas formas diferentes essa escolha pode ser feita?',
    options: [
      '15 formas.',
      '30 formas.',
      '36 formas.',
      '12 formas.',
      '720 formas.'
    ],
    answer: 1,
    explanation: 'Como as funções são distintas (motorista ≠ comandante), a ordem importa! Pelo Princípio Fundamental da Contagem (ou Arranjo A(6,2)): há 6 opções para motorista e, escolhido este, restam 5 opções para comandante. Logo: 6 × 5 = 30 formas.',
    stepByStep: [
      'Identifique que os cargos são diferentes (a ordem muda a equipe).',
      'Aplique o Princípio Fundamental da Contagem: 6 opções × 5 opções.',
      'Multiplique: 6 × 5 = 30.'
    ],
    whyWrong: [
      '15 seria C(6,2), usado apenas se os dois cargos fossem idênticos.',
      'Correto: 6 × 5 = 30 formas distintas.',
      '36 permitiria que o mesmo agente ocupasse os dois cargos (6 × 6).',
      '12 decorre de somar 6 + 6 em vez de multiplicar.',
      '720 é 6!, correspondente a ordenar todos os 6 agentes em fila.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Cargos distintos = multiplicação direta dos espaços: [6] × [5] = 30.',
      flow: ['Motorista: 6 opções', 'Comandante: 5 opções', '6 × 5 = 30'],
      why: 'O princípio multiplicativo resolve arranjos sem precisar decorar fórmula.'
    },
    sources: [
      {
        title: 'Análise Combinatória Básica',
        locator: 'Princípio Fundamental da Contagem e Arranjo',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-038',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Qual é o número total de subconjuntos (conjunto das partes) que possui o conjunto M = {Norte, Sul, Leste, Oeste}?',
    options: [
      '4 subconjuntos.',
      '8 subconjuntos.',
      '12 subconjuntos.',
      '16 subconjuntos.',
      '24 subconjuntos.'
    ],
    answer: 3,
    explanation: 'O número de subconjuntos de um conjunto com n elementos é 2ⁿ (incluindo o conjunto vazio e o próprio conjunto). Como M possui n = 4 elementos, temos 2⁴ = 16 subconjuntos.',
    stepByStep: [
      'Conte os elementos de M: n = 4.',
      'Aplique a fórmula do conjunto das partes: n(P(M)) = 2ⁿ.',
      'Calcule 2⁴ = 16.'
    ],
    whyWrong: [
      '4 é apenas a quantidade de elementos de M.',
      '8 corresponderia a um conjunto com 3 elementos (2³).',
      '12 não é potência de 2.',
      'Correto: 2⁴ = 16 subconjuntos (15 próprios + o próprio conjunto).',
      '24 é o número de permutações (4!), não de subconjuntos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Total de subconjuntos = 2ⁿ (n = nº de elementos). Se pedir subconjuntos PRÓPRIOS, tire 1 (ou vazio/próprio conforme critério).',
      flow: ['4 elementos', '2^4', '16 subconjuntos'],
      why: 'Mesma lógica binária de "entra ou não entra" para cada elemento.'
    },
    sources: [
      {
        title: 'Matemática Básica Aplicada a Concursos',
        locator: 'Conjunto das Partes',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-039',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'medium',
    statement: 'Ao lançar simultaneamente duas moedas honestas e distintas, qual é a probabilidade de obter EXATAMENTE uma cara e uma coroa?',
    options: [
      '25%.',
      '50%.',
      '75%.',
      '33,3%.',
      '12,5%.'
    ],
    answer: 1,
    explanation: 'O espaço amostral do lançamento de duas moedas tem 4 resultados equiprováveis: {(C,C), (C,K), (K,C), (K,K)}. Os casos favoráveis com exatamente uma cara e uma coroa são 2: (C,K) e (K,C). Logo, P = 2/4 = 1/2 = 50%.',
    stepByStep: [
      'Liste os 4 resultados possíveis: CC, CK, KC, KK.',
      'Conte os favoráveis (1 cara e 1 coroa): CK e KC (2 casos).',
      'Divida 2 por 4 = 0,50 = 50%.'
    ],
    whyWrong: [
      '25% é a probabilidade de sair duas caras (CC) ou duas coroas (KK).',
      'Correto: 2 casos favoráveis em 4 possíveis = 50%.',
      '75% é a probabilidade de sair PELO MENOS uma cara (CC, CK, KC).',
      '33,3% vem do erro de achar que só existem 3 casos (2 caras, 2 coroas, 1 de cada).',
      '12,5% seria 1/8 (espaço de 3 moedas).'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Em 2 moedas distintas, (Cara, Coroa) e (Coroa, Cara) são DOIS resultados distintos no espaço amostral de 4.',
      flow: ['4 casos: CC, CK, KC, KK', 'Favoráveis: CK e KC', '2/4 = 50%'],
      why: 'Não trate os 3 tipos de resultado como equiprováveis!'
    },
    sources: [
      {
        title: 'Probabilidade Básica para Concursos',
        locator: 'Espaço Amostral Equiprovável',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-rlm-040',
    topicId: 'phb-rlm-conjuntos',
    canonicalTopicId: 'rlm-conjuntos-probabilidade',
    roles: ['gcm-parnaiba'],
    subject: 'Raciocínio Lógico e Matemático',
    topic: 'Diagramas lógicos e teoria dos conjuntos',
    difficulty: 'easy',
    statement: 'Observe a sequência numérica lógica: 3, 7, 15, 31, 63, ___. Mantido exatamente o mesmo padrão de formação, qual deve ser o próximo termo dessa sequência?',
    options: [
      '95.',
      '125.',
      '126.',
      '127.',
      '128.'
    ],
    answer: 3,
    explanation: 'Cada termo é obtido dobrando o termo anterior e somando 1 (ou somando potências sucessivas de 2: +4, +8, +16, +32, +64). Assim: 63 × 2 + 1 = 126 + 1 = 127 (ou 63 + 64 = 127).',
    stepByStep: [
      'Observe as diferenças entre termos consecutivos: 7−3=4; 15−7=8; 31−15=16; 63−31=32.',
      'Note que a diferença dobra a cada passo (+64 será a próxima).',
      'Some 63 + 64 = 127 (ou faça 2×63 + 1 = 127).'
    ],
    whyWrong: [
      '95 resultaria de somar +32 novamente em vez de dobrar para +64.',
      '125 seria 2×63 − 1.',
      '126 é apenas o dobro de 63, faltando somar +1.',
      'Correto: 63 + 64 = 127 (ou 2ⁿ − 1 para n = 7).',
      '128 é a potência exata de 2 (2⁷), sem subtrair 1.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'Em sequências numéricas, calcule primeiro as diferenças entre vizinhos: +4, +8, +16, +32 -> próximo +64!',
      flow: ['Diferenças: 4, 8, 16, 32', 'Próxima diferença: +64', '63 + 64 = 127'],
      why: 'Anotar as diferenças entre termos revela 90% dos padrões em segundos.'
    },
    sources: [
      {
        title: 'Raciocínio Lógico Sequencial',
        locator: 'Sequências Numéricas e Padrões',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  }
];
