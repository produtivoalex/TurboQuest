# TurboQuest — definição do produto

## Posicionamento

O TurboQuest vende uma rota especializada para uma prova/edição e seus cargos — não uma assinatura de um banco genérico misturando concursos. Cada produto só é anunciado após cumprir os critérios editoriais e de cobertura definidos no manifesto.

**Promessa:** ajudar o estudante a percorrer o edital com eficiência, praticar questões alinhadas à prova e revisar os pontos fracos. Não prometer aprovação, prazo recorde garantido ou um número mágico de questões.

## Unidade comercial

- Padrão: um produto por prova e edição, com escolha de cargo e trilha própria dentro do produto.
- Separar em produtos diferentes apenas se os cargos tiverem escopos, jornadas ou público suficientemente distintos.
- A área de membros funciona como vitrine de produtos comprados; não mistura bancos entre produtos durante o estudo.
- Questões compartilhadas entre cargos só aparecem onde o edital realmente compartilha a disciplina e o tópico.

## Jornada que o produto deve suportar

1. Diagnóstico curto por disciplina/tópico.
2. Plano ordenado por distribuição de pontos, domínio observado e tempo disponível.
3. Conteúdo de apoio quando faltar base, seguido de prática.
4. Questões com resposta imediata, explicação didática, análise dos distratores e atalho quando houver um método seguro.
5. Revisão espaçada de erros/dúvidas, além de acesso opcional à revisão imediata.
6. Sessões mistas, simulados compatíveis com a matriz oficial e resumo de progresso.

O algoritmo pode priorizar tópicos de maior peso e lacunas pessoais, mas precisa preservar cobertura mínima explícita de todo o edital e respeitar critérios eliminatórios.

## Política editorial

- O edital consolidado e suas retificações definem escopo, cargos, pesos e regras; manuais oficiais sustentam o conteúdo específico.
- **Busca obrigatória de provas anteriores da banca:** ao montar qualquer novo curso, realizar busca completa por questões oficiais de provas anteriores da mesma banca (com gabarito definitivo pós-recursos), reaproveitando o máximo possível com origem rastreável e direitos confirmados.
- **Raio-X Estratégico da Banca (obrigatório em `boardIntelligence` e `taxonomia.json`):** mapear o panorama de provas anteriores da banca e do concurso para registrar no manifesto e na taxonomia: (1) distribuição real de pesos/pontos por disciplina (`points`, `pointsPerQuestion`), (2) incidência estimada por tópico (`incidencePct`, `yieldTier`: `core`/`high`/`medium`), (3) estilo de cobrança da banca (`questionStyle`, tamanho e formato de enunciado/distratores) e (4) pegadinhas recorrentes (`commonTraps`, `classicTrap`, tag `isTrap`/`highYield` nas questões), alimentando o **Radar Estratégico** e a priorização por ROI do motor.
- **Complementação no padrão da banca:** onde houver poucas questões anteriores ou tópicos locais/inéditos, produzir questões autorais baseadas no conteúdo oficial e modeladas exatamente no estilo da banca do concurso.
- Cada questão publicada deve estar ligada a cargo, disciplina, tópico, fonte/localizador e revisão. Distratores precisam ser plausíveis e explicados.
- “Aprovada” no arquivo não substitui revisão factual independente. Erro, ambiguidade, fonte fraca ou tópico fora do edital bloqueiam publicação até correção.

## Critério de produto pronto

- Versão do edital/retificações e matriz de cada cargo confirmadas em fonte oficial.
- Todo tópico programático representado na taxonomia; lacunas de questões visíveis por tópico, sem inferir cobertura só por disciplina.
- Cada cargo consegue fazer ao menos um simulado completo, com a quantidade e a distribuição de questões do edital e sem duplicatas naquela sessão.
- **Dimensionamento para concurseiros exigentes (sem inflar conteúdo raso):** o padrão de excelência por edital é **8× a matriz da prova objetiva** (em uma prova de 60 questões = **480 questões inéditas/oficiais comentadas**, permitindo **8 simulados completos distintos** sem repetição e bateria pesada nas disciplinas de maior peso), mantendo no mínimo 100% de cobertura nos tópicos do edital, passo a passo, análise das 5 alternativas e atalho de prova.
- Questões aprovadas passam por validação estrutural, checagem de fonte/gabarito, duplicidade, adequação ao cargo, plausibilidade e revisão editorial.
- Fluxo de estudo, retomada, progresso e revisão verificados em celular e desktop; acessos e conteúdo de cada produto isolados corretamente.
- Página de venda declara prova/edição/cargos, cobertura, formato, data de revisão e limites da promessa.

## Primeiro produto: IBGE PSS 2026

Produto-piloto da arquitetura, não um curso evergreen. A prova objetiva está marcada para 27/09/2026; depois dessa data, o banco deve ser identificado como edição realizada/arquivo de estudo, salvo decisão explícita de mantê-lo como preparação para outra etapa. Não vender como preparação pré-prova após o exame.

Os materiais e as metas de cobertura devem ser tratados por cargo. O selo “Processo seletivo simplificado” é o tipo correto; evitar chamar este produto de concurso público no card e nos textos de venda.

## Etapa 7 — vitrine e venda por produto

- Cada produto tem uma página própria: prova/edição/banca/cargos, itens incluídos, cobertura e data/escopo da revisão, prévia diagnóstica e regras de acesso/atualização.
- Áudio só poderá ser exibido como incluído depois de produzido e revisado; até lá, a vitrine deve dizer que não está incluído.
- Não habilitar venda enquanto gates editoriais, de direitos e de cobertura estiverem pendentes. Não promover edição concluída como preparação pré-prova.

## Etapa 8 — piloto e liberação

- Fazer piloto observado com 5–8 estudantes, em celular e desktop, seguindo `content/ibge-2026/pilot-test-plan.md`.
- Registrar anonimamente conclusão das tarefas, confusões, retomada, sincronização e problemas de conteúdo. Não coletar senhas ou dados de inscrição.
- Corrigir bloqueios e repetir verificações técnicas; “pronto para produção” exige evidências, não apenas testes do desenvolvedor.
- `scripts/release-readiness.mjs --strict` bloqueia a liberação comercial quando faltam revisão individual, piloto real ou validação em dispositivos.
