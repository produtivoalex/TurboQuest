export const PARNAIBA_BOARD_INTELLIGENCE = {
  boardName: 'Instituto IGEDUC',
  analyzedProfile: 'Provas municipais e de segurança pública (GCM/Agentes) no Nordeste + Edital nº 001/2026 de Parnaíba (PI)',
  researchSummary: 'A análise do histórico do Instituto IGEDUC combinada com a distribuição de pesos do Edital nº 001/2026 mostra forte concentração de nota: apenas 4 disciplinas (Legislação de Trânsito, Língua Portuguesa, Direito Constitucional e Direito Penal) somam 65 dos 100 pontos da prova. Em Conhecimentos Específicos de Trânsito, Constitucional e Penal, cada acerto vale 2,5 pontos — 2,5x mais que uma questão de RLM, TIC, Regionais ou Legislação Municipal.',
  questionStyle: [
    'Enunciados objetivos e contextualizados (casos curtos de abordagem, trânsito e serviço público) com 5 alternativas (A–E).',
    'Forte cobrança da literalidade legal (CTB, CF/88, CP, Lei nº 13.022/2014, DUDH e Pacto de São José) com troca sutil de palavras-chave ("sempre", "nunca", "exceto", "poderá/deverá").',
    'Em Língua Portuguesa, foco alto em compreensão/coesão textual, crase, concordância e pontuação aplicada a frases curtas ou trechos objetivos.',
    'Em RLM, prioriza equivalências e negações lógicas (contrapositiva, De Morgan, MANÉ), porcentagem e regra de três prática.'
  ],
  scoringLeverage: '65% da nota total está em Trânsito (25 pts), Português (15 pts), Constitucional (12,5 pts) e Penal (12,5 pts). Garantir alta taxa de acerto nessas 4 matérias cria vantagem decisiva sobre a concorrência.',
  commonTraps: [
    {
      subject: 'Legislação de Trânsito',
      trap: 'Trocar retenção por remoção ou confundir medida administrativa (agente) com penalidade (autoridade de trânsito).'
    },
    {
      subject: 'Direito Constitucional',
      trap: 'Confundir crimes imprescritíveis (racismo e ação de grupos armados) com crimes insuscetíveis de graça/anistia (tortura, tráfico, terrorismo e hediondos).'
    },
    {
      subject: 'Direito Penal',
      trap: 'Trocar o verbo nuclear de Concussão ("exigir") pelo de Corrupção Passiva ("solicitar/receber"), ou confundir excludente de ilicitude com culpabilidade.'
    },
    {
      subject: 'Língua Portuguesa',
      trap: 'Usar crase antes de verbo, palavra masculina ou pronome indefinido, ou errar concordância com sujeito posposto e verbo impessoal ("haver", "fazer").'
    },
    {
      subject: 'Conhecimentos Regionais de Parnaíba',
      trap: 'Confundir 19/10/1822 (adesão à Independência / Dia do Piauí) com 14/08/1844 (elevação à cidade), ou atribuir Atalaia/Coqueiro (Luís Correia) a Parnaíba (Pedra do Sal).'
    },
    {
      subject: 'Legislação Municipal',
      trap: 'Achar que o edital da GCM Parnaíba ainda possui limite máximo de idade — a LC nº 096/2025 revogou o teto etário, mantendo apenas mínimo de 18 anos.'
    }
  ],
  topicIntelligence: {
    'phb-ctb-infracoes': {
      incidencePct: 92,
      yieldTier: 'core',
      boardPattern: 'Cobra diferença exata entre retenção, remoção e recolhimento, pontuação (3/4/5/7), suspensão da CNH e categorias A–E.',
      classicTrap: 'Colocar penalidade de suspensão ou cassação como medida administrativa de agente em blitz.'
    },
    'phb-ctb-normas-gerais': {
      incidencePct: 90,
      yieldTier: 'core',
      boardPattern: 'Cobra preferências em cruzamentos/rotatórias, competência municipal do art. 24 do CTB e deveres de circulação.',
      classicTrap: 'Inverter a preferência da rotatória ou da direita em cruzamento não sinalizado.'
    },
    'phb-ctb-crimes-sinalizacao': {
      incidencePct: 86,
      yieldTier: 'core',
      boardPattern: 'Cobra hierarquia da sinalização (ordens do agente prevalecem), embriaguez (art. 306), omissão de socorro e fuga do local.',
      classicTrap: 'Achar que a placa ou semáforo prevalece sobre a ordem do agente de trânsito.'
    },
    'phb-pt-interpretacao': {
      incidencePct: 94,
      yieldTier: 'core',
      boardPattern: 'Textos curtos/médios com questões de ideia central, inferência autorizada, coesão pronominal e conectivos lógicos.',
      classicTrap: 'Alternativa verdadeira no mundo real, mas que extrapola o que está escrito no texto.'
    },
    'phb-pt-ortografia-classes': {
      incidencePct: 85,
      yieldTier: 'core',
      boardPattern: 'Emprego obrigatório, facultativo e proibido da crase, além de acentuação (proparoxítonas, hiatos, acento diferencial) e classes de palavras.',
      classicTrap: 'Crase diante de substantivo masculino, verbo no infinitivo ou expressão com palavras repetidas.'
    },
    'phb-pt-sintaxe': {
      incidencePct: 84,
      yieldTier: 'core',
      boardPattern: 'Concordância com sujeito composto, sujeito posposto, verbos impessoais ("haver/fazer") e partícula "se" (apassivadora vs índice).',
      classicTrap: 'Colocar "haver" no plural no sentido de existir ou errar "Vende-se casas" vs "Vendem-se casas".'
    },
    'phb-pt-pontuacao-regencia': {
      incidencePct: 76,
      yieldTier: 'high',
      boardPattern: 'Separação ilícita entre sujeito e verbo por vírgula, regência de "assistir", "visar", "obedecer" e "preferir", e sentido contextual.',
      classicTrap: 'Aceitar vírgula única separando sujeito longo do seu verbo.'
    },
    'phb-const-direitos-seguranca': {
      incidencePct: 92,
      yieldTier: 'core',
      boardPattern: 'Literalidade do art. 5º (inviolabilidade domiciliar, prisão, remédios constitucionais, racismo/tortura) e art. 144, § 8º (GCM).',
      classicTrap: 'Trocar crimes imprescritíveis por insuscetíveis de graça/anistia ou permitir busca domiciliar sem mandado à noite.'
    },
    'phb-penal-essencial': {
      incidencePct: 88,
      yieldTier: 'core',
      boardPattern: 'Excludentes de ilicitude (legítima defesa, estado de necessidade), crimes contra a Administração (peculato, concussão, corrupção) e patrimônio.',
      classicTrap: 'Trocar concussão ("exigir") por corrupção passiva ("solicitar/receber") e furto com fraude por estelionato.'
    },
    'phb-adm-essencial': {
      incidencePct: 82,
      yieldTier: 'high',
      boardPattern: 'Princípios do art. 37 (LIMPE), poderes administrativos (polícia, hierárquico, disciplinar), atos (atributos/anulação/revogação) e responsabilidade objetiva.',
      classicTrap: 'Dizer que a Administração pode revogar ato ilegal (ato ilegal se ANULA; revogação é só por mérito em ato válido).'
    },
    'phb-dh-essencial': {
      incidencePct: 80,
      yieldTier: 'high',
      boardPattern: 'Artigos literais da DUDH, Pacto de São José (audiência de custódia), Lei 13.060/2014 (uso não letal), SV 11 (algemas) e Lei 13.869/2019.',
      classicTrap: 'Permitir uso de arma de fogo contra fugitivo desarmado sem risco imediato ou esquecer a justificativa escrita da SV 11.'
    },
    'phb-rlm-logica': {
      incidencePct: 86,
      yieldTier: 'high',
      boardPattern: 'Equivalência da condicional (~Q → ~P e ~P ∨ Q), negação (MANÉ e De Morgan) e tabela-verdade.',
      classicTrap: 'Responder a recíproca (Q → P) achando que equivale a P → Q, ou negar "Todo A é B" com "Nenhum A é B".'
    },
    'phb-rlm-aritmetica': {
      incidencePct: 84,
      yieldTier: 'high',
      boardPattern: 'Porcentagem (aumentos/descontos sucessivos e porcentagem reversa), regra de três inversa e divisão proporcional.',
      classicTrap: 'Somar +20% e -20% achando que volta a 100%, ou aplicar regra de três direta em grandeza inversa.'
    },
    'phb-rlm-conjuntos': {
      incidencePct: 72,
      yieldTier: 'medium',
      boardPattern: 'Diagrama de Venn com 2 conjuntos (interseção central), silogismos categóricos e probabilidade básica.',
      classicTrap: 'Esquecer de subtrair a interseção na fórmula da união.'
    },
    'phb-tic-internet-seguranca': {
      incidencePct: 82,
      yieldTier: 'high',
      boardPattern: 'Diferença entre vírus, worm, trojan e ransomware, phishing, firewall vs antivírus, backup incremental vs diferencial e e-mail (CCO).',
      classicTrap: 'Dizer que firewall remove vírus instalado ou que aba anônima esconde o tráfego do provedor.'
    },
    'phb-tic-sistemas-office': {
      incidencePct: 74,
      yieldTier: 'medium',
      boardPattern: 'Atalhos do Windows (Shift+Delete, Ctrl+Shift+Esc), extensões LibreOffice (.odt/.ods/.odp) e funções Excel/Calc (MÉDIA, SE, $A$1).',
      classicTrap: 'Dividir MÉDIA() pelo total de células incluindo célula de texto ou errar Ctrl+S no Word PT-BR (Sublinhado).'
    },
    'phb-legmun-gcm': {
      incidencePct: 90,
      yieldTier: 'core',
      boardPattern: 'Lei 1.989/2003, LC 010/2017 (unificação Trânsito + GCM), LC 096/2025 (fim da idade máxima) e Lei Federal 13.022/2014.',
      classicTrap: 'Afirmar que a GCM tem regulamento disciplinar militar ou teto de 30 anos em Parnaíba.'
    },
    'phb-reg-historia': {
      incidencePct: 80,
      yieldTier: 'high',
      boardPattern: 'Tremembés, ciclo do charque / Porto das Barcas, adesão em 19/10/1822 (Simplício Dias), elevação à cidade em 14/08/1844.',
      classicTrap: 'Trocar 19/10/1822 (Dia do Piauí) por 14/08/1844 (aniversário de Parnaíba).'
    },
    'phb-reg-geografia-economia': {
      incidencePct: 80,
      yieldTier: 'high',
      boardPattern: 'Limites de Parnaíba, Delta em mar aberto, Rio Igaraçu, Pedra do Sal, Rota das Emoções, Tabuleiros Litorâneos e setor terciário.',
      classicTrap: 'Colocar Atalaia e Coqueiro (Luís Correia) dentro do município de Parnaíba.'
    }
  }
};

export const PRE_EDITAL_BOARD_INTELLIGENCE = {
  boardName: 'Multibancas GCM (IGEDUC · IBFC · FGV · Cebraspe)',
  analyzedProfile: 'Núcleo estatístico de concursos de Guarda Civil Municipal no Brasil (últimos 5 anos)',
  researchSummary: 'O estudo pré-edital de alto rendimento prioriza os 20% dos tópicos que concentram cerca de 75% das questões das principais bancas de GCM: Português (interpretação/coesão/crase/concordância), Trânsito (CTB competências/infrações/medidas/crimes), Constitucional (arts. 5º, 37 e 144) e Penal/Administrativo (excludentes, crimes contra a Administração e Lei nº 13.022/2014).',
  questionStyle: [
    'IBFC e IGEDUC: literalidade legal + casos curtos objetivos de fiscalização e conduta funcional.',
    'FGV: enunciados contextualizados com reescrita, semântica e casos práticos mais exigentes.',
    'Cebraspe: precisão conceitual extrema, exceções constitucionais/penais e jurisprudência consolidada do STF/STJ.'
  ],
  scoringLeverage: 'Dominar primeiro a Camada 1 (Português + RLM + TIC) e os tópicos Core da Camada 2 (CTB, Art. 5º/144 CF e Lei 13.022/2014) garante base pronta para aproveitar em mais de 80% de qualquer edital de GCM que abrir.',
  commonTraps: [
    {
      subject: 'Legislação de Trânsito',
      trap: 'Confundir medida administrativa aplicada pelo agente na via com penalidade aplicada pela autoridade de trânsito.'
    },
    {
      subject: 'Direito Constitucional',
      trap: 'Trocar inviolabilidade domiciliar durante o dia (flagrante, desastre, socorro ou ordem judicial) por entrada noturna por ordem judicial.'
    },
    {
      subject: 'Direito Administrativo',
      trap: 'Confundir anulação (vício de legalidade, efeito ex tunc) com revogação (conveniência e oportunidade sobre ato válido, efeito ex nunc).'
    },
    {
      subject: 'Direito Penal',
      trap: 'Trocar peculato culposo (admite extinção da punibilidade se reparar o dano antes da sentença) por peculato doloso.'
    }
  ],
  topicIntelligence: {
    'pre-pt-interpretacao': { incidencePct: 95, yieldTier: 'core', boardPattern: 'Ideia principal, inferência textual e valor lógico dos conectivos.', classicTrap: 'Extrapolar além do texto.' },
    'pre-pt-crase': { incidencePct: 86, yieldTier: 'core', boardPattern: 'Casos proibidos, obrigatórios e facultativos (antes de pronomes possessivos femininos e nomes próprios).', classicTrap: 'Crase diante de verbo ou expressão no plural com "a" no singular.' },
    'pre-pt-concordancia': { incidencePct: 84, yieldTier: 'core', boardPattern: 'Verbos impessoais, sujeito posposto e "se" apassivador.', classicTrap: 'Flexionar verbo "haver" no sentido de existir.' },
    'pre-pt-pontuacao-regencia': { incidencePct: 76, yieldTier: 'high', boardPattern: 'Vírgula em orações intercaladas/adverbiais e regência de verbos clássicos.', classicTrap: 'Separar sujeito e predicado com vírgula.' },
    'pre-rlm-logica': { incidencePct: 88, yieldTier: 'core', boardPattern: 'Equivalência e negação de conectivos e quantificadores.', classicTrap: 'Negar "Todo A é B" com "Nenhum A é B".' },
    'pre-rlm-porcentagem': { incidencePct: 84, yieldTier: 'high', boardPattern: 'Variação percentual sucessiva, regra de três simples/composta e razão.', classicTrap: 'Porcentagem reversa subtraindo direto do valor já majorado.' },
    'pre-rlm-conjuntos': { incidencePct: 72, yieldTier: 'medium', boardPattern: 'Diagramas de Venn e probabilidade clássica.', classicTrap: 'Contar a interseção duas vezes.' },
    'pre-tic-seguranca': { incidencePct: 85, yieldTier: 'high', boardPattern: 'Malwares (worm, trojan, ransomware), phishing, firewall e backup.', classicTrap: 'Confundir função de firewall com antivírus.' },
    'pre-tic-office': { incidencePct: 76, yieldTier: 'medium', boardPattern: 'Fórmulas de planilha (MÉDIA, SE, $A$1) e formatos ODF vs OOXML.', classicTrap: 'Esquecer que MÉDIA ignora texto.' },
    'pre-tic-redes': { incidencePct: 72, yieldTier: 'medium', boardPattern: 'Intranet/extranet, protocolos de e-mail (SMTP/POP3/IMAP), HTTPS e DNS.', classicTrap: 'Inverter SMTP (envio) com POP3/IMAP (recebimento).' },
    'pre-const-direitos': { incidencePct: 92, yieldTier: 'core', boardPattern: 'Art. 5º CF/88 (casa, prisão, remédios, crimes inafiançáveis).', classicTrap: 'Permitir cumprimento de mandado judicial em domicílio à noite.' },
    'pre-const-adm': { incidencePct: 82, yieldTier: 'high', boardPattern: 'Art. 37 a 41 CF/88 (LIMPE, cargos, acumulação e estabilidade em 3 anos).', classicTrap: 'Achar que estabilidade se adquire em 2 anos.' },
    'pre-const-seguranca': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Art. 144 da CF/88, papel das GCMs e inserção no SUSP (ADPF 995).', classicTrap: 'Atribuir função de polícia judiciária às GCMs.' },
    'pre-penal-teoria': { incidencePct: 86, yieldTier: 'core', boardPattern: 'Excludentes de ilicitude (art. 23 CP), dolo/culpa e tentativa/consumação.', classicTrap: 'Confundir erro de tipo com erro de proibição ou excesso punível.' },
    'pre-penal-adm': { incidencePct: 88, yieldTier: 'core', boardPattern: 'Peculato, concussão, corrupção passiva/ativa, prevaricação e desacato.', classicTrap: 'Trocar "exigir" (concussão) por "solicitar/receber" (corrupção passiva).' },
    'pre-penal-pessoa-patrimonio': { incidencePct: 78, yieldTier: 'high', boardPattern: 'Lesão corporal, furto vs roubo vs extorsão vs estelionato.', classicTrap: 'Confundir roubo (violência/grave ameaça) com furto qualificado.' },
    'pre-adm-principios-poderes': { incidencePct: 84, yieldTier: 'high', boardPattern: 'LIMPE, poder de polícia (autoexecutoriedade) e abuso de poder.', classicTrap: 'Confundir poder disciplinar (vínculo funcional) com poder de polícia (particulares).' },
    'pre-adm-atos': { incidencePct: 80, yieldTier: 'high', boardPattern: 'Requisitos (COFIFOMOB), atributos (PATI), anulação e revogação.', classicTrap: 'Dizer que o Judiciário revoga ato administrativo por mérito.' },
    'pre-adm-estatuto-resp': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Art. 37, § 6º CF/88 e Estatuto Geral das Guardas Municipais (Lei 13.022/2014).', classicTrap: 'Achar que o guarda responde objetivamente na ação regressiva.' },
    'pre-dh-teoria-dudh': { incidencePct: 82, yieldTier: 'high', boardPattern: 'Gerações/dimensões, status supralegal (STF) e literalidade da DUDH.', classicTrap: 'Dizer que tratado de DH sem rito de 3/5 tem status de emenda.' },
    'pre-dh-pacto': { incidencePct: 80, yieldTier: 'high', boardPattern: 'Audiência de custódia (art. 7º.5), prisão civil (alimentos) e Corte vs Comissão.', classicTrap: 'Dizer que indivíduo aciona diretamente a Corte Interamericana.' },
    'pre-dh-uso-forca': { incidencePct: 86, yieldTier: 'core', boardPattern: 'Lei 13.060/2014, SV 11 (algemas) e Lei de Abuso de Autoridade (13.869/2019).', classicTrap: 'Admitir abuso de autoridade na modalidade culposa.' },
    'pre-ctb-competencias': { incidencePct: 88, yieldTier: 'core', boardPattern: 'SNT e competências municipais do art. 24 do CTB.', classicTrap: 'Atribuir registro/licenciamento de veículos ao município.' },
    'pre-ctb-infracoes': { incidencePct: 92, yieldTier: 'core', boardPattern: 'Natureza e pontuação das infrações, suspensão e fatores multiplicadores.', classicTrap: 'Errar pontuação (3/4/5/7) ou prazo de notificação/recurso.' },
    'pre-ctb-medidas-sinalizacao': { incidencePct: 90, yieldTier: 'core', boardPattern: 'Medidas administrativas (retenção/remoção) e prevalência da ordem do agente.', classicTrap: 'Confundir medida administrativa com penalidade.' },
    'pre-ctb-crimes': { incidencePct: 85, yieldTier: 'high', boardPattern: 'Art. 302 a 312 do CTB (embriaguez, omissão de socorro, fuga, velocidade incompatível).', classicTrap: 'Achar que reparar dano extingue crime de trânsito doloso.' }
  }
};
