// exportar-vetor.mjs: o carrossel em PDF VETORIAL (texto editável), além dos PNGs do exportar.mjs.
//
// Sai em posts/<conteudo>/arte/:
//   <conteudo>-illustrator.pdf   UMA página só, com todos os slides lado a lado (1080 x 1350 cada), para abrir no
//                                Illustrator como um arquivo único e ajustar à mão. O texto continua texto (com a fonte
//                                instalada no computador, fica editável). Para SVG: no Illustrator, Salvar como > SVG.
//   <conteudo>-linkedin.pdf      um slide por página, na ordem: é o "documento" (carrossel) do LinkedIn.
//
// COMO USAR (sempre pelo rodar.mjs, que entra na pasta da marca):
//   node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <conteudo>
//   node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <conteudo> --so illustrator      (ou --so linkedin)
//   node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <conteudo> --espaco 80            (espaço entre os slides)
//   node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <conteudo> --etapa 5              (com textura também no Illustrator)
//
// O Illustrator recebe a etapa 3 (sem grão nem meio-tom, que são imagem por cima de tudo e tapariam o texto
// editável); o LinkedIn recebe a peça final. Texto com degradê vira máscara no PDF (continua nítido, mas não é texto
// vivo): para editar no Illustrator, prefira cor chapada no título, se a ficha permitir.
//
// PRECISA: puppeteer (o mesmo do exportar.mjs) e pdf-lib (npm install, uma vez, na raiz do estúdio).
// O que o PDF não guarda como vetor: grão, meio-tom, desfoque e mistura de camadas viram imagem dentro do PDF. Fotos
// e recortes continuam imagem, como sempre. Rode o exportar.mjs e o conferir.mjs antes: este script não confere nada.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const RAIZ = process.env.MARCA_RAIZ ? resolve(process.env.MARCA_RAIZ) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LARGURA = 1080, ALTURA = 1350;
const args = process.argv.slice(2);
const opcao = (k) => { const i = args.indexOf(k); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v ?? ''; };
const sair = (msg) => { console.error(msg); process.exit(1); };

const so = opcao('--so');
const espaco = Number(opcao('--espaco') ?? 80);
// Illustrator sai sem a textura (etapa 3): o grão é uma imagem por cima de tudo e cobriria o texto editável.
// LinkedIn sai como a peça final (etapa 5). --etapa N força a mesma etapa nos dois.
const etapaPedida = opcao('--etapa');
const ETAPA = { illustrator: Number(etapaPedida ?? 3), linkedin: Number(etapaPedida ?? 5) };
const nome = (args.find((a) => !a.startsWith('--')) || '').replace(/\.js$/, '');
if (!nome) sair('Uso: node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <conteudo> [--so illustrator|linkedin] [--espaco 80]');

const pastaModelo = [join(RAIZ, 'design', 'modelo'), join(RAIZ, 'modelo')].find((p) => existsSync(join(p, 'modelo.html')));
if (!pastaModelo) sair(`Não achei o modelo em ${join(RAIZ, 'design', 'modelo', 'modelo.html')}.`);
if (!existsSync(join(pastaModelo, 'conteudos', `${nome}.js`))) sair(`Não achei o conteúdo ${join(pastaModelo, 'conteudos', `${nome}.js`)}.`);
const modelo = pathToFileURL(join(pastaModelo, 'modelo.html')).href;

let PDFDocument;
try { ({ PDFDocument } = await import('pdf-lib')); } catch { sair('Falta o pdf-lib. Na raiz do estúdio, rode uma vez: npm install pdf-lib'); }

async function abrirNavegador() {
  const ARGS = ['--allow-file-access-from-files', '--font-render-hinting=none'];
  const chrome = process.env.CHROME || [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    `${process.env.LOCALAPPDATA || ''}/Google/Chrome/Application/chrome.exe`,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
  ].find((c) => c && existsSync(c));
  try {
    const { default: puppeteer } = await import('puppeteer');
    try { return await puppeteer.launch({ headless: true, args: ARGS }); } catch (e) {
      if (!chrome) throw e;
      return await puppeteer.launch({ headless: true, args: ARGS, executablePath: chrome });
    }
  } catch (e) {
    if (e.code !== 'ERR_MODULE_NOT_FOUND' && !String(e.message).includes('Cannot find')) throw e;
  }
  const { default: puppeteer } = await import('puppeteer-core').catch(() => sair('Falta o puppeteer. Na raiz do estúdio: npm install'));
  if (!chrome) sair('Não achei o Chrome. Rode "npm install" na raiz do estúdio.');
  return puppeteer.launch({ headless: true, args: ARGS, executablePath: chrome });
}

const navegador = await abrirNavegador();
const pagina = await navegador.newPage();
const avisados = new Set();
pagina.on('console', (m) => {
  if (m.type() !== 'warning' && m.type() !== 'warn') return;
  if (!avisados.has(m.text())) { avisados.add(m.text()); console.log(`  AVISO: ${m.text()}`); }
});
await pagina.emulateMediaType('screen');

async function slidePdf(s, etapa) {
  await pagina.setViewport({ width: LARGURA, height: ALTURA, deviceScaleFactor: 1 });
  await pagina.goto(`${modelo}?c=${encodeURIComponent(nome)}&s=${s}&etapa=${etapa}`, { waitUntil: 'networkidle0', timeout: 60000 });
  await pagina.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = r; i.onerror = r; }))));
  });
  await pagina.waitForFunction(() => window.PRONTO === true, { timeout: 10000 }).catch(() => console.log(`  (slide ${s}: o alinhamento não confirmou)`));
  // O PDF tem de ter o tamanho do slide, sem margem e sem a barra de rolagem.
  await pagina.addStyleTag({ content: `@page { size: ${LARGURA}px ${ALTURA}px; margin: 0 } html, body { margin: 0 !important; overflow: hidden !important; }` });
  await new Promise((r) => setTimeout(r, 250));
  return pagina.pdf({ width: `${LARGURA}px`, height: `${ALTURA}px`, printBackground: true, pageRanges: '1', preferCSSPageSize: true });
}

await pagina.goto(`${modelo}?c=${encodeURIComponent(nome)}&s=1`, { waitUntil: 'networkidle0', timeout: 60000 });
const total = await pagina.evaluate(() => window.SLIDES || 0);
if (!total) { await navegador.close(); sair('O conteúdo não tem slides (ou tem um erro: abra o modelo.html no navegador para ver).'); }

console.log(`${nome}: ${total} slides -> PDF vetorial`);
const alvos = so ? [so] : ['illustrator', 'linkedin'];
if (alvos.some((a) => !(a in ETAPA))) { await navegador.close(); sair('--so aceita illustrator ou linkedin'); }
const porEtapa = {};
for (const e of new Set(alvos.map((a) => ETAPA[a]))) {
  porEtapa[e] = [];
  for (let s = 1; s <= total; s++) porEtapa[e].push(await slidePdf(s, e));
  console.log(`  ${total} slides na etapa ${e}`);
}
await navegador.close();

const pasta = join(RAIZ, 'posts', nome, 'arte');
mkdirSync(pasta, { recursive: true });
// O PDF do navegador mede em pontos (72 por polegada) e o px vale 0,75 pt: o slide de 1080 px vira 810 pt.
const PT = 0.75;

if (alvos.includes('linkedin')) {
  const doc = await PDFDocument.create();
  for (const bytes of porEtapa[ETAPA.linkedin]) {
    const origem = await PDFDocument.load(bytes);
    const [pg] = await doc.copyPages(origem, [0]);
    doc.addPage(pg);
  }
  doc.setTitle(nome);
  const arq = join(pasta, `${nome}-linkedin.pdf`);
  writeFileSync(arq, await doc.save());
  console.log(`  ${arq}  (um slide por página: documento do LinkedIn)`);
}

// Fonte variável ou OTF (contorno CFF) vira "Type 3" no PDF do Chrome: no Illustrator ela abre como desenho, não
// como texto. Fonte TTF estática vira TrueType e abre como texto editável (com a fonte instalada no computador).
const tipo3 = new Set();
for (const lista of Object.values(porEtapa)) for (const bytes of lista) {
  const txt = Buffer.from(bytes).toString('latin1');
  if (!txt.includes('/Type3')) continue;
  for (const m of txt.matchAll(/\/(?:FontName|Name)\s*\/[A-Z]{6}\+([A-Za-z0-9_-]+)/g)) tipo3.add(m[1]);
  if (!tipo3.size) tipo3.add('(sem nome)');
}

if (alvos.includes('illustrator')) {
  const pdfs = porEtapa[ETAPA.illustrator];
  const doc = await PDFDocument.create();
  const w = LARGURA * PT, h = ALTURA * PT, e = espaco * PT;
  const folha = doc.addPage([total * w + (total - 1) * e, h]);
  for (const [i, bytes] of pdfs.entries()) {
    const [emb] = await doc.embedPdf(bytes, [0]);
    folha.drawPage(emb, { x: i * (w + e), y: 0, width: w, height: h });
  }
  doc.setTitle(`${nome} (todos os slides)`);
  const arq = join(pasta, `${nome}-illustrator.pdf`);
  writeFileSync(arq, await doc.save());
  console.log(`  ${arq}  (uma prancheta com os ${total} slides lado a lado, ${espaco} px entre eles)`);
}

if (tipo3.size) {
  console.log(`  AVISO: no PDF, a letra veio como desenho (Type 3), não como texto editável. Isso acontece com fonte variável`);
  console.log(`  ou OTF (é o caso da Inter do Google Fonts). Para o texto abrir editável no Illustrator: ponha os arquivos TTF`);
  console.log(`  ESTÁTICOS da fonte (um por peso) em design/modelo/fontes/ e declare com @font-face no estilo.css da marca.`);
  console.log(`  O resto do PDF (formas, cores, posições) continua vetor.`);
}
