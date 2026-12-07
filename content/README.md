# Produtos e bancos editoriais do TurboQuest

Cada prova/edição vendida é um produto editorial versionado e especializado, com percurso por cargo. A área de membros é uma vitrine dos produtos comprados, não um banco genérico misturando provas. Usuários não enviam editais nem questões para publicação.

## Política de busca e curadoria por banca

Sempre que um novo curso for montado no TurboQuest, o fluxo editorial deve seguir duas etapas complementares:
1. **Busca completa de provas anteriores da mesma banca:** consultar o portal oficial da banca organizadora e repositórios públicos para levantar questões oficiais anteriores (priorizando gabaritos definitivos pós-recursos), reaproveitando ou adaptando questões com origem rastreável (órgão, cargo, ano e referência) e direitos confirmados.
2. **Complementação autoral no padrão da banca:** quando houver poucas questões anteriores disponíveis para determinado tópico ou quando o edital trouxer conteúdo inédito/local (ex.: legislação municipal e conhecimentos regionais), produzir novas questões autorais baseadas nas fontes oficiais e seguindo fielmente o estilo de enunciado, tamanho e distratores da banca do certame.

## Fluxo de publicação

1. Fixar o produto e a unidade comercial em `product-blueprint.md`.
2. Arquivar o edital consolidado, todas as retificações e referências oficiais; registrar URL, versão e estado no manifesto.
3. Normalizar cada item de conteúdo programático por cargo; registrar assunto e fonte antes de produzir questões.
4. Escrever/importar questões por cargo, disciplina e tópico, sempre com origem e direitos rastreáveis.
5. Fazer revisão estrutural, de gabarito/fatos, escopo, cargo, distratores, dificuldade, duplicidade e fonte.
6. Rodar `node scripts/validate-question-bank.mjs content/<produto>/questions.json` e os testes do estudo.
7. Liberar somente conteúdo aprovado e somente após passar todos os critérios de `releaseReadiness` do manifesto.

## Estrutura de uma questão

Cada questão deve informar cargo(s) compatíveis, disciplina e tópico normalizado, dificuldade, enunciado, cinco alternativas, gabarito, explicação, justificativa dos distratores, fonte/localizador e proveniência/direitos. Questões sem fonte, com ambiguidade, fora do edital ou sem revisão ficam fora da publicação.

Não há meta universal de quantidade. A suficiência é medida por cobertura de edital, variação de prática e revisão, além da possibilidade de montar o simulado completo e correto de cada cargo. Não gerar questões ao vivo para o estudante.

O formato reutilizável dos produtos está descrito em `product.schema.json`; o IBGE 2026 é o primeiro exemplo em `ibge-2026/`.
