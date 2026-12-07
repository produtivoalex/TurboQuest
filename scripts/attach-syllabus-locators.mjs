import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'content', 'ibge-2026', 'taxonomia.json');
const taxonomy = JSON.parse(fs.readFileSync(file, 'utf8'));
const technicalLocators = [
  'Apostila, seção “O Instituto Brasileiro de Geografia e Estatística”, pp. 4–5',
  'Apostila, seções sobre o Censo Agropecuário e o 12º Censo, pp. 6–10',
  'Apostila, “Estrutura Organizacional Censitária”, pp. 11–19',
  'Apostila, “Instrumentos de trabalho”, pp. 20–22',
  'Apostila, instrumentos de trabalho e orientações de navegação em campo, pp. 20–31',
  'Apostila, “Orientações de navegação para o trabalho em campo”, pp. 23–31',
  'Apostila, “Divisão político-administrativa do Brasil” e “Estruturas Territoriais”, pp. 32–38',
  'Apostila, “Estruturas territoriais de Povos e Comunidades Tradicionais”, pp. 39–42',
  'Apostila, “Endereço” e “Coordenadas Geográficas”, pp. 43–50',
  'Apostila, “Estabelecimento Agropecuário”, pp. 51–56',
  'Apostila, “Estabelecimento Agropecuário” e “Produtores sem área”, pp. 51–58',
  'Apostila, “Estabelecimento Agropecuário” e “Situações especiais”, pp. 51–66; confirmar suporte específico da regra no texto integral',
  'Apostila, “Produtores sem área” e “Situações especiais”, pp. 57–66',
  'Apostila, “Estabelecimento Agropecuário” e “Situações especiais”, pp. 51–66',
  'Apostila, “Situações especiais”, pp. 59–66',
  'Apostila: verificar seção e página específica por questão; escopo geral no edital, Anexo IV, p. 204',
];

for (const [subject, topics] of Object.entries(taxonomy.subjects)) {
  topics.forEach((topic, index) => {
    let locator;
    if (subject === 'Conhecimentos Técnicos') locator = technicalLocators[index];
    else if (subject === 'Língua Portuguesa') locator = `Edital consolidado, Anexo IV, Língua Portuguesa, item ${index + 1}, pp. 203–206 (repetido por cargo)`;
    else if (subject === 'Raciocínio Lógico Quantitativo') locator = index === 0
      ? 'Edital consolidado, Anexo IV, Raciocínio Lógico Quantitativo, item 1, pp. 203–206 (repetido por cargo)'
      : `Edital consolidado, Anexo IV, Raciocínio Lógico Quantitativo, item 2 (área: ${topic}), pp. 203–206 (repetido por cargo)`;
    else if (subject === 'Noções de Administração') locator = `Edital consolidado, Anexo IV, ACA — Noções de Administração, item ${index + 1}, p. 203`;
    else if (subject === 'Noções de Administração/Situações Gerenciais') locator = `Edital consolidado, Anexo IV, AOR/ACR/ACS — Situações Gerenciais, item ${index + 1}, pp. 203–204`;
    else if (subject === 'Noções Básicas de Informática') locator = `Edital consolidado, Anexo IV, AOR — Noções Básicas de Informática, item ${index + 1}, p. 204`;
    else if (subject === 'Noções de Informática') locator = `Edital consolidado, Anexo IV, ACI — Noções de Informática, item ${index + 1}, p. 205`;
    else throw new Error(`No source locator mapping for ${subject}`);
    if (!locator) throw new Error(`No locator for ${subject} / ${topic}`);
    taxonomy.subjectLocators ||= {};
    taxonomy.subjectLocators[subject] ||= {};
    taxonomy.subjectLocators[subject][topic] = locator;
  });
}

taxonomy.manualCoverage = {
  ...taxonomy.manualCoverage,
  status: 'official_sections_and_printed_pages_mapped_question_crosswalk_pending',
  tableOfContents: [
    { section: 'O Instituto Brasileiro de Geografia e Estatística', pages: '4–5' },
    { section: 'O Censo Agropecuário, Florestal e Aquícola; 12º Censo', pages: '6–10' },
    { section: 'Estrutura Organizacional Censitária', pages: '11–19' },
    { section: 'Instrumentos de trabalho', pages: '20–22' },
    { section: 'Orientações de navegação para o trabalho em campo', pages: '23–31' },
    { section: 'Divisão político-administrativa; Estruturas Territoriais', pages: '32–38' },
    { section: 'Estruturas territoriais de Povos e Comunidades Tradicionais', pages: '39–42' },
    { section: 'Endereço; Coordenadas Geográficas', pages: '43–50' },
    { section: 'Estabelecimento Agropecuário', pages: '51–56' },
    { section: 'Produtores sem área', pages: '57–58' },
    { section: 'Situações especiais', pages: '59–66' }
  ],
  note: 'Printed page ranges were taken from the manual table of contents. The section-to-question crosswalk and factual support for each question still need editorial verification.'
};
taxonomy.noticeLocators = {
  sourceId: 'consolidated-notice',
  locator: 'Anexo IV — Conteúdos Programáticos, pp. 203–206; the exact page depends on cargo and subject.',
  status: 'official_scope_locator_confirmed_question_level_crosswalk_pending'
};
fs.writeFileSync(file, `${JSON.stringify(taxonomy, null, 2)}\n`);
console.log('Added official syllabus/manual locators for taxonomy entries; did not infer question-level approval.');
