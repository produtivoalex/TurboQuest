export const LOTE4_TIC = [
  {
    id: 'phb-tic-008',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'easy',
    statement: 'No Microsoft Windows 10/11 em português, qual combinação de teclas permite excluir permanentemente um arquivo selecionado no Explorador de Arquivos, sem enviá-lo para a Lixeira?',
    options: [
      'Ctrl + Delete.',
      'Shift + Delete.',
      'Alt + Delete.',
      'Ctrl + X.',
      'Windows + L.'
    ],
    answer: 1,
    explanation: 'No Explorador de Arquivos do Windows, pressionar apenas Delete move o arquivo para a Lixeira; já a combinação Shift + Delete realiza a exclusão permanente direta (com caixa de confirmação), ignorando a Lixeira.',
    stepByStep: [
      'Diferencie exclusão simples (Delete -> Lixeira) da exclusão permanente.',
      'Associe a tecla modificadora Shift + Delete à exclusão definitiva.',
      'Descarte Ctrl + X (recortar) e Windows + L (bloquear tela).'
    ],
    whyWrong: [
      'Ctrl + Delete não é o atalho padrão para exclusão definitiva no Explorador do Windows.',
      'Correto: Shift + Delete exclui o item sem passar pela Lixeira.',
      'Alt + Delete não executa exclusão permanente de arquivos.',
      'Ctrl + X apenas recorta o item para a área de transferência.',
      'Windows + L bloqueia a sessão do computador.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Windows: Delete = Lixeira | Shift + Delete = Exclusão permanente.',
      flow: ['Arquivo selecionado', 'Shift + Delete', 'Sem passar pela Lixeira'],
      why: 'Um dos atalhos mais cobrados em provas de informática básica.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Windows — Atalhos de Teclado',
        locator: 'Atalhos do Explorador de Arquivos',
        url: 'https://support.microsoft.com/pt-br/windows'
      }
    ]
  },
  {
    id: 'phb-tic-009',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'easy',
    statement: 'Em uma planilha do Microsoft Excel ou LibreOffice Calc, considere as células A1=10, A2=20, A3="GCM" e A4=30. Ao aplicar a fórmula =MÉDIA(A1:A4), qual será o resultado exibido?',
    options: [
      '15.',
      '20.',
      '30.',
      '60.',
      '#VALOR!.'
    ],
    answer: 1,
    explanation: 'A função MÉDIA em planilhas soma os valores numéricos do intervalo e divide pela quantidade de células que contêm números. Como A3 contém texto ("GCM"), ela é ignorada no cálculo: (10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20.',
    stepByStep: [
      'Identifique quais células no intervalo A1:A4 são numéricas: A1(10), A2(20) e A4(30).',
      'Lembre que textos e células vazias são ignorados pela função MÉDIA.',
      'Divida a soma (60) por 3 números (não por 4!) => 20.'
    ],
    whyWrong: [
      '15 ocorreria se a soma 60 fosse dividida por 4, o que só acontece se A3 fosse 0 (número).',
      'Correto: (10 + 20 + 30) ÷ 3 = 20.',
      '30 é apenas o valor da célula A4 (ou o MÁXIMO).',
      '60 é a SOMA, não a MÉDIA.',
      'Texto dentro de um intervalo passado para MÉDIA não gera erro #VALOR!.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'MÉDIA(intervalo): ignora texto e célula vazia! Só conta zero (0) se o 0 estiver digitado.',
      flow: ['A1:A4 = 10, 20, texto, 30', 'Ignora texto', '60 ÷ 3 = 20'],
      why: 'Pegadinha clássica de Excel/Calc: colocar uma célula de texto ou vazia no meio do intervalo.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Excel — Função MÉDIA',
        locator: 'Observações sobre argumentos de intervalo',
        url: 'https://support.microsoft.com/pt-br/excel'
      }
    ]
  },
  {
    id: 'phb-tic-010',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Excel ou LibreOffice Calc, suponha que na célula C1 esteja digitada a fórmula =$A$1+B1. Se o usuário copiar a célula C1 e colá-la na célula D3, qual será a fórmula resultante em D3?',
    options: [
      '=$A$1+C3',
      '=$B$3+C3',
      '=$A$1+B1',
      '=A1+C3',
      '=$A$3+C1'
    ],
    answer: 0,
    explanation: 'O cifrão ($) trava a referência (referência absoluta). Em $A$1, tanto a coluna A quanto a linha 1 estão travadas, permanecendo $A$1 após a cópia. Já B1 é relativa: ao mover 1 coluna para a direita (C→D) e 2 linhas para baixo (1→3), B1 vira C3. Resultado: =$A$1+C3.',
    stepByStep: [
      'Verifique o deslocamento da cópia de C1 para D3: +1 coluna (C->D) e +2 linhas (1->3).',
      'Mantenha $A$1 inalterada porque os dois cifrões travam coluna e linha.',
      'Desloque B1 em +1 coluna (B->C) e +2 linhas (1->3) => C3.'
    ],
    whyWrong: [
      'Correto: $A$1 permanece absoluto e B1 desloca para C3.',
      'Deslocou $A$1 como se não houvesse cifrões.',
      'Não atualizou a referência relativa B1 para C3.',
      'Removeu os cifrões da referência absoluta $A$1.',
      'Misturou deslocamento de linha em $A$1 (que estava travada) com coluna em B1.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Cifrão ($) = cadeado! O que tem $ na frente NÃO muda ao copiar e colar.',
      flow: ['C1 -> D3 (+1 col, +2 lin)', '$A$1 travado', 'B1 -> C3'],
      why: 'Saber diferenciar referência absoluta ($A$1), mista ($A1 ou A$1) e relativa (A1) resolve todas as questões de cópia de fórmula.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Excel — Referências Absolutas e Relativas',
        locator: 'Uso do caractere $ em fórmulas',
        url: 'https://support.microsoft.com/pt-br/excel'
      }
    ]
  },
  {
    id: 'phb-tic-011',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'easy',
    statement: 'Qual conjunto lista corretamente as extensões de arquivo padrão nativas do LibreOffice Writer, LibreOffice Calc e LibreOffice Impress, respectivamente?',
    options: [
      '.docx, .xlsx e .pptx',
      '.odt, .ods e .odp',
      '.rtf, .csv e .pdf',
      '.txt, .xls e .ppt',
      '.doc, .ods e .ppsx'
    ],
    answer: 1,
    explanation: 'O LibreOffice adota o padrão aberto OpenDocument Format (ODF): .odt (OpenDocument Text) para o Writer, .ods (OpenDocument Spreadsheet) para o Calc e .odp (OpenDocument Presentation) para o Impress.',
    stepByStep: [
      'Associe LibreOffice ao prefixo .od (OpenDocument).',
      'Relacione Text -> .odt, Spreadsheet -> .ods, Presentation -> .odp.',
      'Separe das extensões do Microsoft Office (.docx, .xlsx, .pptx).'
    ],
    whyWrong: [
      '.docx, .xlsx e .pptx são as extensões padrão do Microsoft Office (Word, Excel, PowerPoint).',
      'Correto: .odt (Writer), .ods (Calc) e .odp (Impress).',
      '.rtf, .csv e .pdf são formatos genéricos de intercâmbio/leitura, não os nativos do LibreOffice.',
      '.xls e .ppt são extensões antigas do Microsoft Office.',
      'Mistura formato antigo do Word (.doc) e apresentação do PowerPoint (.ppsx).'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'LibreOffice = OD + inicial em inglês: Text (.odt), Spreadsheet (.ods), Presentation (.odp).',
      flow: ['Writer -> .odt', 'Calc -> .ods', 'Impress -> .odp'],
      why: 'Diferenciar formatos ODF do LibreOffice e OOXML do MS Office cai com frequência.'
    },
    sources: [
      {
        title: 'Documentação Oficial LibreOffice',
        locator: 'Formatos de Arquivo OpenDocument',
        url: 'https://documentation.libreoffice.org/pt-br/portugues/'
      }
    ]
  },
  {
    id: 'phb-tic-012',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Excel ou Calc, qual é o resultado da fórmula =SE(A1>=7;"Aprovado";"Reprovado") quando a célula A1 contém o valor 6,5, e como funciona o operador de ponto e vírgula nessa função?',
    options: [
      'Exibe "Aprovado", pois 6,5 é arredondado automaticamente para 7 pela função SE.',
      'Exibe "Reprovado", sendo o primeiro ponto e vírgula o separador entre o teste lógico e o valor se verdadeiro.',
      'Exibe erro #NOME?, porque o separador obrigatório no Brasil é a vírgula simples.',
      'Exibe "Aprovado;Reprovado", concatenando as duas cadeias de texto.',
      'Exibe 0, pois a função SE retorna apenas valores numéricos booleanos.'
    ],
    answer: 1,
    explanation: 'A função SE possui três argumentos separados por ponto e vírgula (na configuração pt-BR): SE(teste_lógico; valor_se_verdadeiro; valor_se_falso). Como 6,5 >= 7 é FALSO, a função retorna o terceiro argumento: "Reprovado".',
    stepByStep: [
      'Avalie o teste lógico: 6,5 >= 7 é Falso.',
      'Identifique o valor_se_verdadeiro ("Aprovado") e o valor_se_falso ("Reprovado").',
      'Retorne o terceiro argumento ("Reprovado").'
    ],
    whyWrong: [
      'A função SE não arredonda valores numéricos automaticamente.',
      'Correto: o teste é falso e retorna "Reprovado", com separação correta por ponto e vírgula.',
      'Em planilhas configuradas em português (onde vírgula é decimal), o separador de argumentos é ";".',
      'A função SE escolhe apenas um dos ramos, sem concatenar os dois.',
      'A função SE pode retornar textos, números ou até outras fórmulas.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'SE(condição ; se_V ; se_F). Sempre avalie a condição primeiro e pule para o 2º ou 3º bloco.',
      flow: ['6,5 >= 7? Falso', 'Pula "Aprovado"', 'Retorna "Reprovado"'],
      why: 'A função SE é a função condicional mais cobrada em concursos.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Excel — Função SE',
        locator: 'Sintaxe SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)',
        url: 'https://support.microsoft.com/pt-br/excel'
      }
    ]
  },
  {
    id: 'phb-tic-013',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Microsoft Word e no LibreOffice Writer (em português), qual conjunto de atalhos aplica, respectivamente, as formatações de Negrito, Itálico e Sublinhado ao texto selecionado?',
    options: [
      'Ctrl + N, Ctrl + I e Ctrl + S no MS Word; Ctrl + B, Ctrl + I e Ctrl + U no LibreOffice Writer (ou conforme idioma/padrão).',
      'Ctrl + B, Ctrl + U e Ctrl + I no MS Word em português.',
      'Shift + N, Shift + I e Shift + S em ambos os programas.',
      'Alt + N, Alt + I e Alt + S exclusivamente para títulos.',
      'Ctrl + P, Ctrl + C e Ctrl + V em ambos os editores.'
    ],
    answer: 0,
    explanation: 'No Microsoft Word em português, Negrito é Ctrl+N, Itálico é Ctrl+I e Sublinhado é Ctrl+S. Já no LibreOffice Writer (que tradicionalmente herda os atalhos em inglês mesmo na interface em português, embora configuráveis), Bold é Ctrl+B, Italic é Ctrl+I e Underline é Ctrl+U.',
    stepByStep: [
      'Lembre os atalhos do Word em português: N (Negrito), I (Itálico), S (Sublinhado).',
      'Observe que no Word Ctrl+S é Sublinhado (Salvar é Ctrl+B!).',
      'No LibreOffice Writer padrão, B (Bold), I (Italic), U (Underline) e Salvar é Ctrl+S.'
    ],
    whyWrong: [
      'Correto: distingue perfeitamente o padrão do Word em português (N/I/S) do padrão clássico do Writer (B/I/U).',
      'No Word em português, Ctrl+B salva o documento (de "Botar no disco"/Backup) e Ctrl+U abre Localizar/Substituir.',
      'Shift + letras não aplica negrito, itálico nem sublinhado.',
      'Alt + letras aciona guias/menus, não formatação direta.',
      'Ctrl+P imprime, Ctrl+C copia e Ctrl+V cola.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Word PT-BR: Ctrl+N (Negrito), Ctrl+S (Sublinhado), Ctrl+B (Salvar). LibreOffice Writer: Ctrl+B (Negrito), Ctrl+U (Sublinhado), Ctrl+S (Salvar).',
      flow: ['Word PT-BR: N / I / S', 'Writer padrão: B / I / U', 'Ctrl+S no Word = Sublinhado'],
      why: 'A inversão entre Ctrl+S e Ctrl+B entre Word e Writer é uma pegadinha clássica.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Word e Documentação LibreOffice Writer',
        locator: 'Atalhos de Teclado de Formatação',
        url: 'https://support.microsoft.com/pt-br/word'
      }
    ]
  },
  {
    id: 'phb-tic-014',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No sistema operacional Linux (distribuições como Ubuntu e Debian), qual comando de terminal é utilizado para listar os arquivos e diretórios de uma pasta, e qual comando exibe o caminho completo do diretório atual?',
    options: [
      'dir e cd..',
      'ls e pwd',
      'mkdir e rmdir',
      'chmod e chown',
      'grep e cat'
    ],
    answer: 1,
    explanation: 'No Linux, o comando ls (list) lista arquivos e subdiretórios do diretório corrente, enquanto pwd (print working directory) mostra o caminho absoluto completo do diretório em que o usuário se encontra.',
    stepByStep: [
      'Relacione ls (list) à listagem de arquivos no Linux.',
      'Relacione pwd (print working directory) à exibição do diretório atual.',
      'Descarte comandos de criação/remoção (mkdir/rmdir), permissões (chmod/chown) e busca/leitura (grep/cat).'
    ],
    whyWrong: [
      'dir é típico do Prompt do Windows; cd.. volta um diretório.',
      'Correto: ls lista o conteúdo e pwd imprime o caminho atual.',
      'mkdir cria diretório e rmdir remove diretório vazio.',
      'chmod altera permissões e chown altera proprietário/grupo.',
      'grep filtra padrões em texto e cat exibe/concatena conteúdo de arquivos.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Linux básico: ls (listar), pwd (onde estou), cd (entrar na pasta), mkdir (criar pasta), rm (apagar).',
      flow: ['ls = list', 'pwd = print working directory', 'Comandos essenciais Linux'],
      why: 'Conhecer 6 a 8 comandos básicos de terminal resolve quase todas as questões de Linux.'
    },
    sources: [
      {
        title: 'Manual GNU Coreutils / Linux',
        locator: 'Comandos ls e pwd',
        url: 'https://www.gnu.org/software/coreutils/manual/coreutils.html'
      }
    ]
  },
  {
    id: 'phb-tic-015',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Microsoft Excel (ou Calc), qual fórmula conta quantas células no intervalo B2:B10 contêm o texto exato "Plantão"?',
    options: [
      '=SOMA(B2:B10;"Plantão")',
      '=CONT.SE(B2:B10;"Plantão")',
      '=CONT.NÚM(B2:B10;"Plantão")',
      '=MÉDIA(B2:B10;"Plantão")',
      '=MÁXIMO(B2:B10;"Plantão")'
    ],
    answer: 1,
    explanation: 'A função CONT.SE(intervalo; critério) conta exatamente quantas células dentro do intervalo especificado atendem ao critério informado (no caso, o texto "Plantão").',
    stepByStep: [
      'Identifique a operação desejada: contar com base em um critério textual.',
      'Selecione a função condicional de contagem: CONT.SE.',
      'Confira os argumentos: intervalo B2:B10 e critério "Plantão" entre aspas.'
    ],
    whyWrong: [
      'SOMA soma números; não conta ocorrências de texto (para soma condicional seria SOMASE).',
      'Correto: CONT.SE(B2:B10;"Plantão") conta as células iguais ao critério.',
      'CONT.NÚM conta apenas células com números e não aceita critério textual desse modo.',
      'MÉDIA calcula média aritmética numérica.',
      'MÁXIMO retorna o maior valor numérico.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Contar com critério = CONT.SE(intervalo ; critério). Somar com critério = SOMASE.',
      flow: ['Critério "Plantão"', 'Função de contagem', 'CONT.SE(B2:B10;"Plantão")'],
      why: 'Não confunda CONT.NÚM (só números), CONT.VALORES (células não vazias) e CONT.SE (com critério).'
    },
    sources: [
      {
        title: 'Suporte Microsoft Excel — Função CONT.SE',
        locator: 'Sintaxe CONT.SE(intervalo; critérios)',
        url: 'https://support.microsoft.com/pt-br/excel'
      }
    ]
  },
  {
    id: 'phb-tic-016',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'easy',
    statement: 'Qual tecla de função inicia a apresentação de slides em tela cheia a partir do PRIMEIRO slide no Microsoft PowerPoint e no LibreOffice Impress?',
    options: [
      'F1.',
      'F2.',
      'F5.',
      'F7.',
      'F12.'
    ],
    answer: 2,
    explanation: 'Tanto no Microsoft PowerPoint quanto no LibreOffice Impress, a tecla F5 inicia a apresentação de slides desde o primeiro slide (já Shift+F5 inicia a partir do slide atual).',
    stepByStep: [
      'Lembre o atalho universal de apresentadores de slides: F5.',
      'Distinga F5 (do início) de Shift + F5 (do slide atual).',
      'Descarte F1 (Ajuda), F2 (Renomear/Editar), F7 (Ortografia) e F12 (Salvar como).'
    ],
    whyWrong: [
      'F1 abre a Ajuda do aplicativo.',
      'F2 edita texto de objeto/célula ou renomeia arquivo.',
      'Correto: F5 inicia a apresentação a partir do 1º slide.',
      'F7 aciona a verificação ortográfica e gramatical.',
      'F12 abre a janela "Salvar como" no Microsoft Office.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'PowerPoint / Impress: F5 = desde o 1º slide | Shift+F5 = do slide atual | Esc = sai da apresentação.',
      flow: ['F5 -> 1º slide', 'Shift+F5 -> slide atual', 'Esc -> encerrar'],
      why: 'Atalho clássico de suítes de apresentação.'
    },
    sources: [
      {
        title: 'Suporte Microsoft PowerPoint — Atalhos de Apresentação',
        locator: 'Iniciar e controlar apresentação de slides',
        url: 'https://support.microsoft.com/pt-br/powerpoint'
      }
    ]
  },
  {
    id: 'phb-tic-017',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'Sobre os tipos de memória de um computador, qual afirmação distingue corretamente a Memória RAM da Memória ROM?',
    options: [
      'A RAM é não volátil e guarda o BIOS permanentemente; a ROM é volátil e apaga ao desligar.',
      'A RAM é memória principal de leitura e escrita, volátil (perde dados sem energia); a ROM é somente leitura na operação normal e não volátil.',
      'Ambas são memórias secundárias magnéticas equivalentes ao disco rígido (HD).',
      'A RAM tem capacidade fixa imutável de fábrica e não pode armazenar programas em execução.',
      'A ROM substitui o processador (CPU) na execução de cálculos lógicos e aritméticos.'
    ],
    answer: 1,
    explanation: 'A RAM (Random Access Memory) é a memória principal volátil de leitura e escrita onde ficam os programas e dados em execução enquanto o computador está ligado. A ROM (Read-Only Memory) é não volátil, mantendo rotinas essenciais de inicialização (como firmware/BIOS/UEFI) mesmo sem energia.',
    stepByStep: [
      'Associe RAM = volátil, leitura e escrita, armazena o que está em execução.',
      'Associe ROM = não volátil, gravação permanente de firmware/inicialização.',
      'Descarte opções que invertam volatilidade ou confundam memória principal com CPU/HD.'
    ],
    whyWrong: [
      'Inverteu completamente os conceitos de RAM e ROM.',
      'Correto: define com precisão volatilidade e função de RAM e ROM.',
      'HD e SSD são memórias secundárias/auxiliares de armazenamento em massa, não RAM/ROM.',
      'A RAM justamente carrega o sistema operacional e programas em execução.',
      'Cálculos lógicos e aritméticos são executados pela ULA dentro da CPU.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'RAM = RApida e Volátil (apaga ao desligar). ROM = Permanecem dados sem energia (BIOS/UEFI).',
      flow: ['RAM: volátil / execução', 'ROM: não volátil / boot', 'HD/SSD: armazenamento secundário'],
      why: 'Base da arquitetura de computadores em provas de noções de informática.'
    },
    sources: [
      {
        title: 'Fundamentos de Hardware e Sistemas Operacionais',
        locator: 'Memórias Principal, Secundária e Firmware',
        url: 'https://www.gov.br/capes/pt-br'
      }
    ]
  },
  {
    id: 'phb-tic-018',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Microsoft Word e no LibreOffice Writer, o recurso "Pincel de Formatação" (ou Clonar Formatação) serve especificamente para:',
    options: [
      'Corrigir automaticamente erros de concordância verbal e ortografia no texto.',
      'Copiar apenas a formatação visual (fonte, cor, tamanho, alinhamento) de um trecho selecionado e aplicá-la a outro trecho.',
      'Desenhar formas vetoriais livres sobre imagens inseridas no documento.',
      'Apagar todo o conteúdo textual mantendo apenas o cabeçalho e o rodapé.',
      'Converter o documento editável diretamente em imagem PNG sem bordas.'
    ],
    answer: 1,
    explanation: 'O Pincel de Formatação (Word) ou Clonar Formatação (Writer) copia exclusivamente os atributos de formatação (tipo/tamanho de fonte, cor, negrito, estilo de parágrafo) de um local e os aplica a outro trecho selecionado, sem copiar o texto em si.',
    stepByStep: [
      'Lembre a função do ícone de pincel na barra Página Inicial/Padrão.',
      'Note que ele copia estilo/formatação, jamais o conteúdo das palavras.',
      'Dica extra: clique duplo no pincel permite aplicar em vários trechos seguidos.'
    ],
    whyWrong: [
      'Correção ortográfica é feita pelo Revisor/Ortografia (F7).',
      'Correto: replica apenas o estilo/formatação de um trecho para outro.',
      'Desenho de formas fica no menu Inserir -> Formas.',
      'Não existe função de limpeza total com esse nome.',
      'Exportação de formato é feita em Salvar como / Exportar.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Pincel de Formatação = copia FORMATAÇÃO (não texto). Clique simples = 1 vez; duplo clique = várias vezes.',
      flow: ['Seleciona origem', 'Pincel de Formatação', 'Aplica no destino'],
      why: 'Recurso clássico de produtividade cobrado em Word e Writer.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Word — Pincel de Formatação',
        locator: 'Copiar formatação de texto ou gráfico',
        url: 'https://support.microsoft.com/pt-br/word'
      }
    ]
  },
  {
    id: 'phb-tic-019',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'medium',
    statement: 'No Windows 10/11, qual utilitário nativo é acionado pelo atalho Ctrl + Shift + Esc para monitorar o consumo de CPU, memória e disco e encerrar aplicativos que não estão respondendo?',
    options: [
      'Painel de Controle.',
      'Gerenciador de Tarefas.',
      'Prompt de Comando.',
      'Desfragmentador de Disco.',
      'Visualizador de Eventos.'
    ],
    answer: 1,
    explanation: 'O atalho Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas do Windows, onde o usuário visualiza processos em execução, uso de CPU/Memória/Disco/Rede, programas de inicialização e pode finalizar tarefas travadas.',
    stepByStep: [
      'Identifique a função descrita: monitorar CPU/memória e encerrar processos travados.',
      'Relacione ao Gerenciador de Tarefas (Task Manager).',
      'Lembre o atalho direto Ctrl + Shift + Esc (diferente de Ctrl + Alt + Del, que abre tela de opções).'
    ],
    whyWrong: [
      'Painel de Controle serve para configurações gerais do sistema, não monitoramento em tempo real de processos.',
      'Correto: Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas.',
      'Prompt de Comando (cmd) é interface de linha de comando.',
      'Desfragmentador otimiza unidades de armazenamento.',
      'Visualizador de Eventos consulta logs históricos do sistema.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Ctrl + Shift + Esc = abre direto o Gerenciador de Tarefas. Ctrl + Alt + Del = tela de segurança.',
      flow: ['Ctrl + Shift + Esc', 'Gerenciador de Tarefas', 'Processos e Desempenho'],
      why: 'Atalho muito cobrado por diferenciar a abertura direta da tela de segurança.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Windows — Gerenciador de Tarefas',
        locator: 'Atalhos de Sistema',
        url: 'https://support.microsoft.com/pt-br/windows'
      }
    ]
  },
  {
    id: 'phb-tic-020',
    topicId: 'phb-tic-sistemas-office',
    canonicalTopicId: 'tic-planilhas-editores',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Sistemas operacionais, Office e LibreOffice',
    difficulty: 'hard',
    statement: 'Em uma planilha do Excel ou Calc, considerando A1=5, A2=10, A3=15 e A4=20, qual será o resultado exato retornado pela expressão =MAIOR(A1:A4;2)+MENOR(A1:A4;2)?',
    options: [
      '15.',
      '20.',
      '25.',
      '30.',
      '35.'
    ],
    answer: 2,
    explanation: 'No intervalo ordenado {5, 10, 15, 20}: MAIOR(A1:A4;2) retorna o 2º maior valor = 15. MENOR(A1:A4;2) retorna o 2º menor valor = 10. Somando ambos: 15 + 10 = 25.',
    stepByStep: [
      'Ordene os valores: 5, 10, 15, 20.',
      'Calcule MAIOR(A1:A4;2) = 2º maior número = 15.',
      'Calcule MENOR(A1:A4;2) = 2º menor número = 10.',
      'Some: 15 + 10 = 25.'
    ],
    whyWrong: [
      '15 é apenas o valor de MAIOR(A1:A4;2).',
      '20 seria o valor máximo (MÁXIMO), não a soma pedida.',
      'Correto: 15 (2º maior) + 10 (2º menor) = 25.',
      '30 corresponderia ao maior (20) + 2º menor (10).',
      '35 corresponderia ao maior (20) + 2º maior (15).'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'MÁXIMO/MÍNIMO = só o 1º extremo (1 argumento). MAIOR(intervalo; k) / MENOR(intervalo; k) = k-ésimo valor.',
      flow: ['2º maior = 15', '2º menor = 10', '15 + 10 = 25'],
      why: 'Questões gostam de combinar MAIOR e MENOR com k=2 ou k=3.'
    },
    sources: [
      {
        title: 'Suporte Microsoft Excel — Funções MAIOR e MENOR',
        locator: 'Sintaxe com argumento k',
        url: 'https://support.microsoft.com/pt-br/excel'
      }
    ]
  },
  {
    id: 'phb-tic-021',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Qual praga virtual (malware) se caracteriza por tornar inacessíveis os dados armazenados em um equipamento — geralmente mediante criptografia — e exigir pagamento de resgate para restabelecer o acesso às informações?',
    options: [
      'Adware.',
      'Ransomware.',
      'Keylogger.',
      'Rootkit.',
      'Cookie malicioso.'
    ],
    answer: 1,
    explanation: 'O Ransomware é um tipo de código malicioso que sequestra dados ou o próprio sistema, normalmente criptografando os arquivos da vítima e exigindo pagamento de resgate (ransom) pela chave de descriptografia.',
    stepByStep: [
      'Identifique as palavras-chave: criptografia de dados + exigência de resgate.',
      'Associe "ransom" (resgate em inglês) a Ransomware.',
      'Lembre que a melhor defesa preventiva contra ransomware é backup off-line/imutável atualizado.'
    ],
    whyWrong: [
      'Adware exibe propagandas indesejadas.',
      'Correto: Ransomware sequestra dados por criptografia e cobra resgate.',
      'Keylogger (tipo de spyware) captura as teclas digitadas pelo usuário.',
      'Rootkit oculta a presença de processos e arquivos maliciosos no sistema.',
      'Cookies armazenam preferências/sessões de navegação, não criptografam o disco para resgate.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Ransomware = Sequestro/Criptografia + Resgate. Defesa essencial = Backup desconectado (regra 3-2-1).',
      flow: ['Criptografa arquivos', 'Exige resgate', 'Ransomware'],
      why: 'O CERT.br destaca Ransomware como uma das principais ameaças corporativas.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Códigos Maliciosos (Malware) — Ransomware',
        url: 'https://cartilha.cert.br/malware/'
      }
    ]
  },
  {
    id: 'phb-tic-022',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'De acordo com a Cartilha de Segurança do CERT.br, qual é a principal diferença técnica entre um Vírus e um Worm?',
    options: [
      'O Vírus se propaga automaticamente pela rede sem depender de arquivo hospedeiro; o Worm exige clicar em documento do Word.',
      'O Vírus necessita de um programa ou arquivo hospedeiro e da ação do usuário para ser executado; o Worm propaga-se automaticamente pelas redes explorando vulnerabilidades, sem precisar de hospedeiro.',
      'O Vírus ataca apenas sistemas Linux; o Worm ataca exclusivamente smartphones.',
      'O Worm só funciona sem conexão de rede; o Vírus depende exclusivamente de Bluetooth.',
      'Não existe diferença técnica: ambos são sinônimos exatos de firewall.'
    ],
    answer: 1,
    explanation: 'Segundo o CERT.br, o Vírus insere cópia de si mesmo em um arquivo/programa hospedeiro e depende da execução desse hospedeiro para se propagar. O Worm é um programa completo independente que se propaga automaticamente pela rede explorando vulnerabilidades.',
    stepByStep: [
      'Lembre: Vírus = precisa de hospedeiro + execução humana.',
      'Lembre: Worm (verme) = autônomo, propaga-se sozinho pela rede.',
      'Descarte a opção que inverte os dois conceitos.'
    ],
    whyWrong: [
      'Inverteu exatamente as definições de Vírus e Worm.',
      'Correto: sintetiza a distinção clássica adotada pelo CERT.br.',
      'Ambos podem atingir diferentes arquiteturas de sistema operacional.',
      'O Worm justamente depende de conexão em rede para se espalhar.',
      'Firewall é mecanismo de defesa de rede, não malware.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Vírus = precisa de hospedeiro. Worm = anda sozinho pela rede. Trojan = disfarce de programa útil.',
      flow: ['Vírus: hospedeiro', 'Worm: rede automática', 'Trojan: disfarce'],
      why: 'Essa tríade do CERT.br aparece em praticamente todas as provas de TIC.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Vírus, Worms e Cavalos de Troia',
        url: 'https://cartilha.cert.br/malware/'
      }
    ]
  },
  {
    id: 'phb-tic-023',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Ao enviar um e-mail institucional para 20 destinatários, o servidor público deseja que NENHUM destinatário consiga visualizar o endereço de e-mail dos demais colegas. Em qual campo ele deve inserir esses endereços?',
    options: [
      'Para (To).',
      'CC (Com Cópia).',
      'CCO / BCC (Com Cópia Oculta).',
      'Assunto (Subject).',
      'Anexo (Attachment).'
    ],
    answer: 2,
    explanation: 'Os endereços inseridos nos campos "Para" e "CC" ficam visíveis para todos os receptores da mensagem. Para ocultar a lista de destinatários uns dos outros, deve-se utilizar o campo CCO (Com Cópia Oculta, ou BCC - Blind Carbon Copy).',
    stepByStep: [
      'Lembre que "Para" e "CC" expõem todos os e-mails listados.',
      'Selecione "CCO" (Com Cópia Oculta / BCC) para preservar a privacidade dos destinatários.',
      'Observe que quem está em Para/CC não vê quem está em CCO.'
    ],
    whyWrong: [
      'O campo Para exibe todos os endereços ali inseridos.',
      'O campo CC (Com Cópia) também deixa todos os destinatários visíveis entre si.',
      'Correto: CCO/BCC oculta os endereços ali colocados dos demais destinatários.',
      'Assunto define o título da mensagem.',
      'Anexo serve para enviar arquivos junto ao e-mail.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Para / CC = todos veem. CCO (BCC) = Cópia Oculta (ninguém vê os endereços ocultos).',
      flow: ['Privacidade na lista', 'Campo CCO / BCC', 'Endereços ocultados'],
      why: 'Boas práticas de e-mail e proteção de dados (LGPD) sempre cobram o uso de CCO.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Uso seguro de e-mail e privacidade',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-024',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Qual é o papel dos protocolos SMTP, POP3 e IMAP em um cliente tradicional de correio eletrônico (como Mozilla Thunderbird ou Microsoft Outlook)?',
    options: [
      'SMTP recebe mensagens; POP3 e IMAP apenas enviam mensagens criptografadas.',
      'SMTP é usado para enviar mensagens; POP3 e IMAP são usados para receber/acessar mensagens, sendo que o IMAP mantém as mensagens sincronizadas no servidor por padrão.',
      'Todos os três servem exclusivamente para navegação em páginas web HTTPS.',
      'POP3 serve para enviar anexos pesados e SMTP apenas para validar DNS.',
      'IMAP impede que o usuário acesse o e-mail em mais de um dispositivo.'
    ],
    answer: 1,
    explanation: 'O protocolo SMTP (Simple Mail Transfer Protocol) é responsável pelo envio de e-mails. Para recebimento/leitura, utilizam-se POP3 (que tradicionalmente baixa as mensagens para o dispositivo local) ou IMAP (que mantém e sincroniza pastas e mensagens diretamente no servidor, ideal para múltiplos dispositivos).',
    stepByStep: [
      'Associe SMTP = Sua Mensagem Tá Partindo (Envio).',
      'Associe POP3 e IMAP = Recebimento.',
      'Diferencie: POP3 baixa para o PC; IMAP sincroniza no servidor entre vários aparelhos.'
    ],
    whyWrong: [
      'Inverteu exatamente envio (SMTP) e recebimento (POP3/IMAP).',
      'Correto: SMTP envia; POP3 e IMAP recebem, com sincronização no servidor pelo IMAP.',
      'Navegação web utiliza HTTP/HTTPS, não SMTP/POP3/IMAP.',
      'DNS traduz nomes de domínio em endereços IP; não é função do SMTP.',
      'Justamente o IMAP facilita o acesso sincronizado em vários dispositivos.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'SMTP = Envia ("Sua Mensagem Tá Partindo"). POP3/IMAP = Recebe (IMAP sincroniza na nuvem/servidor).',
      flow: ['SMTP -> Envio', 'POP3 -> Baixa local', 'IMAP -> Sincroniza servidor'],
      why: 'Mnemônico infalível para protocolos de e-mail.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Protocolos de Correio Eletrônico',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-025',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Qual prática fraudulenta consiste em enviar mensagens falsas (por e-mail, SMS ou WhatsApp) fingindo ser uma instituição legítima, como banco ou órgão público, para enganar a vítima e levá-la a informar senhas ou clicar em links maliciosos?',
    options: [
      'Backup incremental.',
      'Phishing.',
      'Overclocking.',
      'Desfragmentação.',
      'Virtualização.'
    ],
    answer: 1,
    explanation: 'Phishing (do inglês fishing, "pescaria") é um golpe de engenharia social que usa páginas ou mensagens falsas idênticas às de instituições confiáveis para capturar credenciais, dados bancários ou induzir a vítima a baixar malware.',
    stepByStep: [
      'Identifique os elementos: mensagem falsa se passando por órgão legítimo + isca para roubar dados.',
      'Associe à técnica de engenharia social chamada Phishing.',
      'Descarte termos de manutenção/hardware como backup, overclocking ou desfragmentação.'
    ],
    whyWrong: [
      'Backup incremental é uma técnica legítima de cópia de segurança.',
      'Correto: Phishing é a "pesca" de dados por mensagens/páginas falsas.',
      'Overclocking é aumento da frequência de operação de hardware.',
      'Desfragmentação reorganiza arquivos no disco rígido.',
      'Virtualização executa máquinas virtuais em um hospedeiro.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Phishing = isca falsa (e-mail/SMS/site clone) para roubar senhas e dados. Variante por SMS = Smishing.',
      flow: ['Mensagem falsa', 'Engenharia social', 'Phishing'],
      why: 'Tema recorrente na Cartilha do CERT.br sobre golpes na Internet.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Golpes na Internet — Phishing',
        url: 'https://cartilha.cert.br/golpes/'
      }
    ]
  },
  {
    id: 'phb-tic-026',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Sobre os pilares básicos da Segurança da Informação (CID/CIA e atributos complementares), qual princípio garante que a informação NÃO foi alterada de forma não autorizada durante o armazenamento ou transmissão?',
    options: [
      'Disponibilidade.',
      'Integridade.',
      'Confidencialidade.',
      'Irretratabilidade (ou Não Repúdio).',
      'Elasticidade.'
    ],
    answer: 1,
    explanation: 'Os três pilares clássicos da Segurança da Informação são Confidencialidade (sigilo/acesso só por autorizados), Integridade (dados intactos, sem alteração indevida) e Disponibilidade (acesso sempre que necessário). O não repúdio impede negar a autoria.',
    stepByStep: [
      'Associe: Confidencialidade = sigilo; Integridade = sem alteração indevida; Disponibilidade = sistema no ar.',
      'Como o enunciado trata de impedir alteração não autorizada, escolha Integridade.',
      'Confirme o papel secundário do Não Repúdio (não negar autoria).'
    ],
    whyWrong: [
      'Disponibilidade garante que os sistemas e dados estejam acessíveis quando autorizados precisarem.',
      'Correto: Integridade assegura exatidão e ausência de modificação não autorizada.',
      'Confidencialidade protege contra acesso/divulgação não autorizada (sigilo).',
      'Não repúdio impede que o emissor negue ter produzido/enviado a mensagem.',
      'Elasticidade é característica de computação em nuvem, não pilar clássico da segurança.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Tríade CID: Confidencialidade (só autorizado vê), Integridade (não alterado), Disponibilidade (sempre acessível).',
      flow: ['Sem alteração indevida', 'Pilar CID', 'Integridade'],
      why: 'Base conceitual cobrada em 100% dos editais com segurança da informação.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Conceitos de Segurança da Informação',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-027',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Qual é a diferença conceitual entre Internet, Intranet e Extranet no ambiente corporativo de um órgão público?',
    options: [
      'A Intranet não usa protocolo TCP/IP, enquanto a Internet usa exclusivamente IPX/SPX.',
      'A Intranet é uma rede privada interna restrita aos colaboradores da instituição (usando tecnologia web/TCP-IP); a Extranet estende acesso controlado da intranet a parceiros ou usuários externos autorizados.',
      'A Extranet é sinônimo de Deep Web inacessível por navegadores comuns.',
      'A Internet pertence a uma única prefeitura, enquanto a Intranet é pública e mundial.',
      'Intranet e Extranet dispensam qualquer mecanismo de autenticação ou firewall.'
    ],
    answer: 1,
    explanation: 'Tanto a Internet quanto a Intranet e a Extranet utilizam a suíte TCP/IP e protocolos web (HTTP/HTTPS). A diferença está no escopo de acesso: Internet é pública mundial; Intranet é rede interna privada da organização; Extranet permite acesso externo controlado a parceiros/usuários autenticados (frequentemente via VPN).',
    stepByStep: [
      'Verifique que todas utilizam os mesmos protocolos da web (TCP/IP, HTTP/HTTPS).',
      'Distinga o público-alvo: Internet (todos), Intranet (interno), Extranet (externos autorizados).',
      'Descarte afirmações que atribuem protocolos exclusivos ou ausência de segurança.'
    ],
    whyWrong: [
      'A Intranet utiliza exatamente a mesma arquitetura TCP/IP da Internet.',
      'Correto: define com precisão Intranet (interna) e Extranet (acesso externo controlado).',
      'Extranet é rede corporativa controlada para parceiros/servidores externos, não Deep Web.',
      'Inverteu completamente Internet (mundial pública) e Intranet (privada interna).',
      'Intranet e Extranet exigem controle de acesso, autenticação e proteção por firewall/VPN.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Internet = pública. Intranet = interna da organização. Extranet = acesso externo controlado (parceiros/servidores remotos).',
      flow: ['Mesmos protocolos TCP/IP', 'Intranet = interna', 'Extranet = externa autorizada'],
      why: 'Diferenciação clássica em provas municipais.'
    },
    sources: [
      {
        title: 'Redes de Computadores — Internet, Intranet e Extranet',
        locator: 'Arquitetura TCP/IP Corporativa',
        url: 'https://www.gov.br/governodigital/pt-br'
      }
    ]
  },
  {
    id: 'phb-tic-028',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Ao acessar um portal governamental cujo endereço começa com https:// e exibe o ícone de cadeado fechado no navegador, o protocolo HTTPS assegura diretamente ao usuário:',
    options: [
      'Que o computador do usuário está totalmente imune a vírus baixados de pen drives.',
      'Comunicação criptografada (via TLS/SSL) entre o navegador e o servidor, protegendo confidencialidade e integridade em trânsito e autenticando o site pelo certificado digital.',
      'Que nenhuma informação digitada pelo usuário poderá ser armazenada no servidor de destino.',
      'Que a velocidade de download será obrigatoriamente dobrada pelo provedor.',
      'Que não é necessário utilizar senha forte nem autenticação em dois fatores.'
    ],
    answer: 1,
    explanation: 'O HTTPS (HTTP sobre TLS/SSL) criptografa o tráfego em trânsito entre navegador e servidor (confidencialidade e integridade contra interceptação) e verifica a identidade do domínio por meio de certificado digital. Contudo, não protege contra malwares locais nem dispensa boas senhas.',
    stepByStep: [
      'Identifique o "S" de HTTPS = camada criptográfica TLS/SSL.',
      'Associe às garantias reais: sigilo em trânsito, integridade na comunicação e autenticidade do servidor.',
      'Descarte exageros como imunidade contra vírus ou dispensa de senha.'
    ],
    whyWrong: [
      'HTTPS protege a comunicação em rede, não o computador contra mídia infectada local.',
      'Correto: resume as garantias do HTTPS (TLS/SSL + Certificado Digital).',
      'O servidor recebe e pode processar normalmente os dados enviados pelo usuário.',
      'Criptografia não dobra a largura de banda contratada.',
      'HTTPS não substitui senhas fortes nem 2FA.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'HTTPS = HTTP + TLS/SSL (criptografia em trânsito + certificado). Não garante que o dono do site seja honesto nem bloqueia vírus local!',
      flow: ['HTTPS', 'TLS/SSL + Certificado', 'Tráfego criptografado'],
      why: 'As bancas adoram testar os limites reais do cadeado HTTPS.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Navegação Segura e HTTPS/TLS',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-029',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Qual recurso de navegação nos browsers modernos (Google Chrome, Mozilla Firefox, Microsoft Edge), acionado geralmente por Ctrl + Shift + N (Chrome/Edge) ou Ctrl + Shift + P (Firefox), permite navegar sem gravar histórico, cookies nem dados de formulários no dispositivo local após fechar a janela?',
    options: [
      'Modo de Segurança do Windows.',
      'Navegação Anônima / Privativa.',
      'Lista de Favoritos Sincronizados.',
      'Bloqueador de DNS Reverso.',
      'Gerenciador de Extensões.'
    ],
    answer: 1,
    explanation: 'A Navegação Anônima (Chrome/Edge) ou Privativa (Firefox) evita que o navegador armazene localmente histórico de navegação, cookies, cache de sessão e dados preenchidos após o fechamento das abas privativas — embora NÃO torne o usuário invisível ao provedor, à rede da empresa ou aos sites visitados.',
    stepByStep: [
      'Identifique o comportamento: não salva histórico nem cookies no computador local.',
      'Associe à Navegação Anônima / Privativa.',
      'Lembre da limitação: não oculta o IP do provedor nem da rede corporativa.'
    ],
    whyWrong: [
      'Modo de Segurança é opção de inicialização mínima do sistema operacional.',
      'Correto: descreve exatamente o funcionamento da janela anônima/privativa.',
      'Favoritos sincronizados justamente salvam páginas na nuvem.',
      'Não corresponde a recurso padrão de navegação local sem histórico.',
      'Gerenciador de Extensões administra complementos instalados.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Aba Anônima NÃO esconde do provedor, da rede do trabalho nem dos sites visitados; só não grava histórico local!',
      flow: ['Ctrl+Shift+N (Chrome/Edge)', 'Ctrl+Shift+P (Firefox)', 'Sem histórico local'],
      why: 'Essa limitação da aba anônima é pegadinha frequente.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Privacidade em Navegadores',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-030',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'No contexto de Segurança da Informação, qual é a função primordial de um FIREWALL em uma rede corporativa ou estação de trabalho?',
    options: [
      'Substituir o antivírus removendo trojans já executados dentro de arquivos PDF.',
      'Monitorar e filtrar o tráfego de entrada e saída da rede com base em regras de segurança predefinidas (portas, IPs e protocolos).',
      'Realizar automaticamente cópias de backup diárias na nuvem pública.',
      'Comprimir arquivos pesados antes do envio por correio eletrônico.',
      'Acelerar a renderização gráfica de planilhas eletrônicas.'
    ],
    answer: 1,
    explanation: 'O Firewall atua como barreira de controle entre redes (ou entre o computador e a rede), analisando pacotes e permitindo ou bloqueando conexões de entrada e saída conforme regras de segurança (endereços IP, portas e protocolos). Ele não substitui o antivírus na remoção de malwares já residentes no disco.',
    stepByStep: [
      'Associe Firewall à ideia de filtro/barreira de tráfego de rede.',
      'Separe claramente Firewall (filtra conexões) de Antivírus (detecta/remove malware).',
      'Descarte funções de backup ou compressão.'
    ],
    whyWrong: [
      'Quem detecta e remove arquivos maliciosos já presentes no sistema é o antivírus/antimalware.',
      'Correto: descreve exatamente o papel de filtragem de tráfego do firewall.',
      'Backup é tarefa de rotinas de cópia de segurança, não de firewall.',
      'Compressão é função de utilitários como ZIP/7z.',
      'Não tem relação com renderização gráfica.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Firewall = porteiro da rede (filtra tráfego). Antivírus = detetive interno (remove malware).',
      flow: ['Tráfego de entrada/saída', 'Regras de IP/porta', 'Firewall'],
      why: 'Distinção clássica entre firewall e antivírus.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Mecanismos de Segurança — Firewall',
        url: 'https://cartilha.cert.br/mecanismos/'
      }
    ]
  },
  {
    id: 'phb-tic-031',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Sobre os tipos de backup (cópia de segurança), qual modalidade copia APENAS os arquivos criados ou modificados desde o último backup (seja ele completo ou incremental anterior) e marca esses arquivos como copiados?',
    options: [
      'Backup Completo (Full).',
      'Backup Incremental.',
      'Backup Diferencial.',
      'Backup Espelho sem histórico.',
      'Formatação rápida.'
    ],
    answer: 1,
    explanation: 'O Backup Completo copia tudo e limpa o atributo de arquivamento. O Backup Incremental copia apenas o que mudou desde o último backup (completo ou incremental) e marca como copiado — tornando o backup mais rápido, mas exigindo o último Full + todos os incrementais na restauração. O Diferencial copia tudo que mudou desde o último Full, sem marcar.',
    stepByStep: [
      'Compare Incremental vs Diferencial: ambos partem das alterações.',
      'Incremental = desde o ÚLTIMO backup (qualquer tipo) + marca arquivo.',
      'Diferencial = desde o último COMPLETO (Full) + não marca arquivo.'
    ],
    whyWrong: [
      'O Backup Completo copia todos os arquivos selecionados, alterados ou não.',
      'Correto: definição exata do Backup Incremental.',
      'O Backup Diferencial copia tudo desde o último backup COMPLETO, sem marcar os arquivos.',
      'Espelho mantém réplica direta, não o conceito de incremental com marcação.',
      'Formatação apaga referências do sistema de arquivos, não faz backup.'
    ],
    shortcut: {
      type: 'ATENÇÃO',
      text: 'Incremental = desde o ÚLTIMO backup (rápido para gravar, demorado para restaurar). Diferencial = desde o último FULL.',
      flow: ['Mudou desde o último backup', 'Marca como copiado', 'Backup Incremental'],
      why: 'Comparação entre Full, Incremental e Diferencial é questão certa em TIC.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Cópias de Segurança (Backup)',
        url: 'https://cartilha.cert.br/'
      }
    ]
  },
  {
    id: 'phb-tic-032',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'hard',
    statement: 'Na criptografia assimétrica (de chaves públicas) aplicada à assinatura digital de documentos eletrônicos, para ASSINAR um documento e garantir autenticidade e não repúdio, o remetente utiliza:',
    options: [
      'A sua própria chave pública, enquanto o destinatário confere com a chave privada do remetente.',
      'A sua própria chave privada, enquanto qualquer destinatário verifica a assinatura usando a chave pública do remetente.',
      'A chave pública do destinatário para assinar e a chave privada do remetente para ler.',
      'Uma única senha simétrica compartilhada em texto claro no assunto do e-mail.',
      'O endereço MAC da placa de rede do servidor de e-mail.'
    ],
    answer: 1,
    explanation: 'Na assinatura digital: o remetente assina com a SUA chave PRIVADA (que só ele possui, garantindo autenticidade e não repúdio) e o destinatário valida usando a chave PÚBLICA do remetente. Já para sigilo (cifrar mensagem), cifra-se com a chave pública do destinatário e decifra-se com a privada dele.',
    stepByStep: [
      'Distinga as duas funções da criptografia assimétrica: Sigilo vs Assinatura.',
      'Para ASSINAR: só o autor pode gerar -> usa a chave PRIVADA do remetente.',
      'Para CONFERIR a assinatura: todos podem validar -> usa a chave PÚBLICA do remetente.'
    ],
    whyWrong: [
      'A chave privada nunca é compartilhada com terceiros para verificação.',
      'Correto: assina-se com a chave privada do remetente; valida-se com a chave pública do remetente.',
      'Cifrar com a chave pública do destinatário serve para garantir sigilo (confidencialidade), não assinatura.',
      'Senha única é criptografia simétrica, não assinatura digital em ICP-Brasil.',
      'Endereço MAC é identificador físico de rede, sem relação com assinatura digital.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'ASSINAR = chave PRIVADA de quem assina (valida com pública dele). SIGILO = chave PÚBLICA de quem recebe (abre com privada dele).',
      flow: ['Assinatura Digital', 'Assina: Privada do autor', 'Valida: Pública do autor'],
      why: 'Regra de ouro que evita 100% da confusão entre chaves na assinatura e no sigilo.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Criptografia Assimétrica e Assinatura Digital',
        url: 'https://cartilha.cert.br/criptografia/'
      }
    ]
  },
  {
    id: 'phb-tic-033',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'Qual serviço da Internet tem como função traduzir nomes de domínio legíveis por humanos (como www.parnaiba.pi.gov.br) para os endereços IP numéricos utilizados pelos roteadores e servidores?',
    options: [
      'DHCP.',
      'DNS.',
      'FTP.',
      'SSH.',
      'ARP.'
    ],
    answer: 1,
    explanation: 'O DNS (Domain Name System) funciona como uma agenda telefônica da Internet, traduzindo nomes de domínio (URLs/hosts) para endereços IP numéricos (IPv4 ou IPv6) e vice-versa.',
    stepByStep: [
      'Identifique o problema: converter nome de domínio em endereço IP.',
      'Associe ao sistema de nomes DNS (Domain Name System).',
      'Descarte DHCP (atribuição dinâmica de IP), FTP (arquivos) e SSH (acesso remoto seguro).'
    ],
    whyWrong: [
      'DHCP distribui automaticamente endereços IP e configurações de rede na rede local.',
      'Correto: DNS traduz nomes de domínio para endereços IP.',
      'FTP é protocolo para transferência de arquivos.',
      'SSH provê acesso remoto seguro via linha de comando.',
      'ARP resolve endereço IP em endereço físico MAC na rede local.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'DNS = agenda da Internet (Nome <-> IP). DHCP = entrega IP automático na rede.',
      flow: ['www.site.gov.br', 'DNS', 'Endereço IP'],
      why: 'Protocolos de infraestrutura básica são presença constante em TIC.'
    },
    sources: [
      {
        title: 'NIC.br / Registro.br — Funcionamento do DNS',
        locator: 'Sistema de Nomes de Domínio',
        url: 'https://registro.br/tecnologia/dnssec/'
      }
    ]
  },
  {
    id: 'phb-tic-034',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'O que caracteriza um ataque de Negação de Serviço Distribuído (DDoS - Distributed Denial of Service)?',
    options: [
      'A captura silenciosa de teclas digitadas em um único computador por um keylogger.',
      'O uso coordenado de múltiplos dispositivos comprometidos (botnet) para sobrecarregar um servidor ou rede, tornando o serviço indisponível aos usuários legítimos.',
      'A alteração visual da página inicial de um navegador por extensão maliciosa.',
      'O envio de um único e-mail solicitando atualização cadastral bancária.',
      'A desativação do teclado físico por falha de driver no sistema.'
    ],
    answer: 1,
    explanation: 'No ataque DDoS (Distributed Denial of Service), o atacante utiliza uma rede de máquinas zumbis (botnet) distribuídas geograficamente para enviar volume massivo de requisições simultâneas a um alvo, esgotando seus recursos e violando o pilar da DISPONIBILIDADE.',
    stepByStep: [
      'Decomponha a sigla DDoS: Distributed (muitas máquinas/botnet) + Denial of Service (tirar do ar).',
      'Relacione ao pilar da Segurança da Informação afetado: Disponibilidade.',
      'Descarte spyware/keylogger ou phishing simples.'
    ],
    whyWrong: [
      'Captura silenciosa de teclas é função de spyware/keylogger.',
      'Correto: define ataque coordenado por botnet visando indisponibilizar o serviço.',
      'Alteração de página inicial do navegador costuma ocorrer por adware/browser hijacker.',
      'E-mail falso solicitando dados caracteriza phishing.',
      'Falha de driver é problema local de hardware/software, não ataque DDoS.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'DoS / DDoS = sobrecarga para derrubar o serviço (afeta DISPONIBILIDADE). DDoS usa botnet (zumbis).',
      flow: ['Botnet / várias origens', 'Sobrecarga de tráfego', 'Indisponibilidade (DDoS)'],
      why: 'Saber qual pilar (Disponibilidade) cada ataque atinge ajuda em muitas questões.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Ataques na Internet — DoS e DDoS',
        url: 'https://cartilha.cert.br/ataques/'
      }
    ]
  },
  {
    id: 'phb-tic-035',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'easy',
    statement: 'A autenticação em dois fatores (2FA) aumenta significativamente a segurança das contas corporativas porque exige a combinação de pelo menos dois fatores distintos entre:',
    options: [
      'Duas senhas diferentes digitadas na mesma linha de comando.',
      'Algo que você sabe (senha), algo que você tem (token, celular, cartão) ou algo que você é (biometria).',
      'O nome completo do usuário e o endereço residencial cadastrado.',
      'O navegador Chrome aberto simultaneamente com o Mozilla Firefox.',
      'A desativação prévia do antivírus e do firewall da máquina.'
    ],
    answer: 1,
    explanation: 'A autenticação multifator/dois fatores (2FA) combina elementos de categorias distintas: conhecimento (algo que você sabe: senha/PIN), posse (algo que você tem: celular/token TOTP/chave física) e inerência (algo que você é: digital/reconhecimento facial).',
    stepByStep: [
      'Lembre os três fatores clássicos de autenticação: saber, ter e ser.',
      'Entenda que 2FA exige dois fatores de CATEGORIAS DIFERENTES (não duas senhas).',
      'Confirme a combinação senha + token/biometria.'
    ],
    whyWrong: [
      'Duas senhas pertencem ao mesmo fator ("algo que você sabe"), não formando 2FA real.',
      'Correto: combina categorias distintas (conhecimento, posse e/ou biometria).',
      'Nome e endereço são dados públicos/cadastrais, não fatores criptográficos de autenticação.',
      'Usar dois navegadores não cria autenticação em dois fatores.',
      'Desativar proteções reduz a segurança.'
    ],
    shortcut: {
      type: 'EXATO',
      text: '3 fatores: Sabe (senha) + Tem (token/celular) + É (biometria). 2FA usa 2 categorias diferentes.',
      flow: ['Conhecimento (senha)', '+ Posse (token) ou Biometria', '2FA válido'],
      why: 'Conceito básico exigido em políticas de segurança de órgãos públicos.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Contas e Senhas — Autenticação em Dois Fatores',
        url: 'https://cartilha.cert.br/senhas/'
      }
    ]
  },
  {
    id: 'phb-tic-036',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Qual tecnologia cria um túnel criptografado sobre uma rede pública (como a Internet) para permitir que um agente ou servidor externo acesse com segurança os sistemas internos da instituição?',
    options: [
      'VPN (Virtual Private Network).',
      'HTML5.',
      'JPEG.',
      'BIOS.',
      'USB-C.'
    ],
    answer: 0,
    explanation: 'A VPN (Rede Privada Virtual) estabelece um túnel criptografado seguro através de uma rede pública (como a Internet ou Wi-Fi aberto), garantindo confidencialidade e integridade para acesso remoto corporativo à intranet.',
    stepByStep: [
      'Identifique o cenário: acesso remoto seguro à rede interna pela Internet pública.',
      'Relacione "túnel criptografado privado sobre rede pública" à sigla VPN.',
      'Descarte formatos de página/imagem (HTML5, JPEG) e itens de hardware (BIOS, USB-C).'
    ],
    whyWrong: [
      'Correto: VPN cria túnel seguro sobre rede pública para acesso privado.',
      'HTML5 é linguagem de marcação para páginas web.',
      'JPEG é formato de compressão de imagens.',
      'BIOS é firmware de inicialização da placa-mãe.',
      'USB-C é padrão físico de conector.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'VPN = Túnel criptografado na Internet para conectar à rede privada/intranet com segurança.',
      flow: ['Rede pública / Wi-Fi', 'Túnel criptografado', 'VPN'],
      why: 'Essencial para trabalho remoto e integração entre bases da Guarda Municipal.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Uso Seguro de Redes e VPN',
        url: 'https://cartilha.cert.br/redes/'
      }
    ]
  },
  {
    id: 'phb-tic-037',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Na computação em nuvem (Cloud Computing), qual modelo de serviço oferece ao usuário final apenas a aplicação pronta para uso via navegador ou aplicativo (como Google Docs, webmail corporativo ou Microsoft 365 online), sem que ele gerencie servidores nem sistema operacional?',
    options: [
      'IaaS (Infrastructure as a Service).',
      'PaaS (Platform as a Service).',
      'SaaS (Software as a Service).',
      'BIOS (Basic Input/Output System).',
      'LAN (Local Area Network).'
    ],
    answer: 2,
    explanation: 'Nos três modelos clássicos da nuvem: IaaS entrega infraestrutura virtualizada (VMs, redes, armazenamento); PaaS entrega plataforma de desenvolvimento/implantação; SaaS (Software como Serviço) entrega o software pronto ao usuário final pela Internet.',
    stepByStep: [
      'Analise quem usa e o que recebe: usuário final usando aplicação pronta (webmail, editor online).',
      'Associe "Software pronto como serviço" a SaaS.',
      'Diferencie de IaaS (infraestrutura/VMs) e PaaS (ambiente para programadores).'
    ],
    whyWrong: [
      'IaaS fornece máquinas virtuais, armazenamento e rede para administradores de TI.',
      'PaaS fornece plataforma para desenvolvedores criarem e hospedarem aplicações.',
      'Correto: SaaS entrega o software pronto para consumo direto do usuário.',
      'BIOS é firmware local do computador, não modelo de nuvem.',
      'LAN é rede local física, não modelo de serviço em nuvem.'
    ],
    shortcut: {
      type: 'MÉTODO RÁPIDO',
      text: 'IaaS = Infra (servidor virtual). PaaS = Plataforma (dev). SaaS = Software pronto (Gmail, Drive, Office 365).',
      flow: ['Aplicação pronta na web', 'Usuário final', 'SaaS'],
      why: 'A tríade IaaS / PaaS / SaaS resolve qualquer questão básica de nuvem.'
    },
    sources: [
      {
        title: 'Governo Digital — Conceitos de Computação em Nuvem',
        locator: 'Modelos de Serviço (IaaS, PaaS, SaaS)',
        url: 'https://www.gov.br/governodigital/pt-br'
      }
    ]
  },
  {
    id: 'phb-tic-038',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Qual tipo de malware caracteriza-se por chegar disfarçado como um programa legítimo, cartão virtual, boleto ou jogo inofensivo, e ao ser executado pelo usuário instala códigos ocultos ou abre portas para invasão (backdoors)?',
    options: [
      'Cavalo de Troia (Trojan).',
      'Antispam heurístico.',
      'Protocolo ICMP.',
      'Certificado raiz.',
      'Patch de atualização oficial.'
    ],
    answer: 0,
    explanation: 'O Cavalo de Troia (Trojan) é um programa que aparenta ser algo útil ou inofensivo para induzir o usuário a executá-lo, realizando ações maliciosas ocultas como abertura de backdoor, instalação de spyware ou furto de credenciais.',
    stepByStep: [
      'Identifique a característica central: disfarce de arquivo/programa legítimo.',
      'Relacione à metáfora histórica do Cavalo de Troia (Trojan).',
      'Observe que ele não se replica sozinho em rede como o Worm.'
    ],
    whyWrong: [
      'Correto: Cavalo de Troia engana o usuário com aparência legítima.',
      'Antispam é ferramenta de filtragem de lixo eletrônico.',
      'ICMP é protocolo de diagnóstico de rede (usado pelo ping).',
      'Certificado raiz integra a cadeia de confiança criptográfica.',
      'Patch oficial corrige vulnerabilidades de segurança.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Trojan (Cavalo de Troia) = presente falso (disfarce de arquivo útil que esconde ação maliciosa).',
      flow: ['Aparência legítima', 'Execução pelo usuário', 'Trojan'],
      why: 'Um dos conceitos mais testados pelo CERT.br e bancas nordestinas.'
    },
    sources: [
      {
        title: 'Cartilha de Segurança para Internet — CERT.br',
        locator: 'Códigos Maliciosos — Cavalo de Troia',
        url: 'https://cartilha.cert.br/malware/'
      }
    ]
  },
  {
    id: 'phb-tic-039',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'Nos mecanismos de busca da Web (como o Google), qual operador permite pesquisar exatamente uma expressão com as palavras naquela ordem precisa, por exemplo ao buscar normas do município de Parnaíba?',
    options: [
      'Colocar a expressão entre aspas duplas: "Guarda Civil Municipal de Parnaíba".',
      'Colocar asteriscos duplos antes e depois sem espaço.',
      'Escrever toda a frase em letras maiúsculas com ponto de exclamação.',
      'Utilizar o operador NOT antes de cada palavra da frase.',
      'Substituir todos os espaços por barras invertidas.'
    ],
    answer: 0,
    explanation: 'Nos motores de busca, o uso de aspas duplas ("...") força a pesquisa pela correspondência exata da frase na mesma ordem das palavras, filtrando resultados dispersos. Outros operadores úteis são site: (restringe domínio) e -termo (exclui palavra).',
    stepByStep: [
      'Identifique a necessidade: correspondência exata de frase em buscador web.',
      'Aplique aspas duplas ao redor da expressão.',
      'Lembre também de site:gov.br para filtrar portais oficiais.'
    ],
    whyWrong: [
      'Correto: aspas duplas ("...") realizam busca por frase exata.',
      'Asterisco (*) funciona como curinga para palavra desconhecida, não para frase exata.',
      'Maiúsculas e exclamação não restringem busca exata.',
      'NOT (ou sinal -) exclui termos dos resultados.',
      'Barras invertidas não são operador de correspondência exata.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'Buscadores: "frase exata" | -palavra (exclui) | site:dominio.gov.br (restringe site) | filetype:pdf (tipo de arquivo).',
      flow: ['Expressão exata', 'Entre aspas duplas', '"Guarda Civil Municipal..."'],
      why: 'Operadores de pesquisa aparecem com frequência no tópico de Internet.'
    },
    sources: [
      {
        title: 'Boas Práticas de Pesquisa na Web',
        locator: 'Operadores de Busca Avançada',
        url: 'https://www.gov.br/governodigital/pt-br'
      }
    ]
  },
  {
    id: 'phb-tic-040',
    topicId: 'phb-tic-internet-seguranca',
    canonicalTopicId: 'tic-seguranca-informacao',
    roles: ['gcm-parnaiba'],
    subject: 'Conhecimentos de Tecnologia da Informação e Comunicação',
    topic: 'Internet, intranet, e-mail e segurança da informação',
    difficulty: 'medium',
    statement: 'No contexto da Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e da segurança da informação no setor público, qual técnica consiste na utilização de meios técnicos razoáveis que impossibilitam a associação direta ou indireta de um dado a um indivíduo específico?',
    options: [
      'Anonimização.',
      'Indexação pública irrestrita.',
      'Engenharia social reversa.',
      'Spoofing de endereço IP.',
      'Compartilhamento em texto claro.'
    ],
    answer: 0,
    explanation: 'Nos termos do art. 5º, XI, da LGPD (Lei nº 13.709/2018), anonimização é a utilização de meios técnicos razoáveis e disponíveis no momento do tratamento, por meio dos quais um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo.',
    stepByStep: [
      'Identifique a definição legal: dado que perde a possibilidade de associação ao titular.',
      'Associe ao conceito de Anonimização previsto na LGPD.',
      'Descarte termos de ataques (spoofing, engenharia social) ou exposição (texto claro).'
    ],
    whyWrong: [
      'Correto: reproduz o conceito de anonimização do art. 5º, XI, da LGPD.',
      'Indexação pública expõe os dados pessoais.',
      'Engenharia social é técnica de manipulação para fraudes.',
      'Spoofing é falsificação de identidade/origem em rede.',
      'Texto claro mantém os dados legíveis sem proteção.'
    ],
    shortcut: {
      type: 'EXATO',
      text: 'LGPD Art. 5º, XI: Anonimização = perde associação ao indivíduo (não é mais dado pessoal se irreversível).',
      flow: ['Meios técnicos', 'Sem associação ao titular', 'Anonimização'],
      why: 'Proteção de dados e LGPD vêm sendo cada vez mais integradas às questões de TIC.'
    },
    sources: [
      {
        title: 'Lei nº 13.709/2018 (LGPD)',
        locator: 'Art. 5º, inciso XI',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm'
      }
    ]
  }
];
