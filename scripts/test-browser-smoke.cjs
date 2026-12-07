const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

let chromium;
try {
  ({ chromium } = require(process.env.TQ_PLAYWRIGHT || 'playwright'));
} catch {
  console.log('Playwright não instalado; pulando smoke test de navegador (use TQ_PLAYWRIGHT para informar o caminho).');
  process.exit(0);
}

const server = http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/config') {
    res.setHeader('Content-Type', 'application/json');
    res.end('{"supabaseUrl":"","supabaseAnonKey":""}');
    return;
  }
  const file = pathname === '/' ? 'dist/index.html' :
    ['/app.js', '/engine.js', '/sw.js', '/manifest.webmanifest'].includes(pathname) ? `dist${pathname}` : pathname.slice(1);
  const target = path.resolve(root, file);
  if (!target.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  try {
    const data = await fs.readFile(target);
    res.setHeader('Content-Type', target.endsWith('.js') ? 'text/javascript; charset=utf-8' : target.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/html; charset=utf-8');
    res.end(data);
  } catch { res.writeHead(404).end(); }
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({ headless: true, executablePath: process.env.TQ_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const base = `http://127.0.0.1:${server.address().port}`;
    await page.goto(base);

    // Home shows both products
    await page.locator('.product-card').first().waitFor();
    assert.equal(await page.locator('.product-card').count(), 2, 'vitrine exibe Pré-Edital e GCM Parnaíba');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'sem rolagem horizontal no mobile');

    // Open Pré-Edital
    await page.locator('.product-card.is-pre').click();
    await page.locator('#preEditalPanel').waitFor({ state: 'visible' });
    await page.locator('#layerProgressList .layer-card').first().waitFor();
    assert.equal(await page.locator('#layerProgressList .layer-card').count(), 3, 'exibe 3 camadas do Pré-Edital');

    // Start guided practice in Pré-Edital
    await page.locator('#begin').click();
    await page.locator('#statement').waitFor();
    await page.locator('#toggleTopicTheory').click();
    assert.equal(await page.locator('#inlineTheoryCard').isVisible(), true, 'micro-teoria inline abre na questão');
    await page.locator('#answers .answer').first().click();
    await page.locator('.learning-card').waitFor();
    assert(await page.locator('.whywrong-item').count() === 5, 'análise dos 5 distratores exibida');
    await page.locator('#quit').click();

    // Switch to GCM Parnaíba and launch Official Mock (60 questions)
    await page.locator('#back').click();
    await page.locator('.product-card.is-pos').click();
    await page.locator('#startMock').click();
    await page.locator('#mockGrid .mock-cell').first().waitFor();
    assert.equal(await page.locator('#mockGrid .mock-cell').count(), 60, 'simulado oficial possui 60 questões');
    await page.locator('#mockAnswers .answer').first().click();
    await page.locator('#mockFlagBtn').click();
    assert.equal(await page.locator('#mockGrid .mock-cell.flagged').count(), 1, 'questão marcada para revisão no cartão');
    page.on('dialog', dialog => dialog.accept());
    await page.locator('#mockFinishBtn').click();
    await page.locator('#mockResultSubjects .subject-row').first().waitFor();
    assert.equal(await page.locator('#mockResultSubjects .subject-row').count(), 10, 'boletim detalha as 10 disciplinas');

    assert.equal(errors.length, 0, `sem erros JS: ${errors.join('; ')}`);
    console.log('Smoke test no navegador (mobile + Pré-Edital + GCM Parnaíba + Simulado 60q): OK');
  } finally {
    await browser.close();
    server.close();
  }
})();
