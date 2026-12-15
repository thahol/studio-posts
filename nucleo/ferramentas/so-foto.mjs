// so-foto.mjs: post só de fotos, sem texto na arte. Põe cada foto no formato certo do Instagram e pronto.
//
// Feito para o pedido da Thaís de 05/12/2026: "posts somente com fotos, sem texto na arte, só formatar o formato
// certo pra postar. Carrossel de algum determinado cliente, por exemplo." O texto vai todo na legenda.
//
// COMO USAR (na raiz do estúdio):
//
//   1. Ver as fotos de um cliente (procura em design/imagens/portfolio/ e em MOKCUPS CLIENTES/, tira as repetidas):
//      node nucleo/ferramentas/rodar.mjs <marca> so-foto --cliente lid
//      Mostra a lista numerada, da mais nítida para a que mais precisa ampliar, e grava a grade de miniaturas em
//      design/imagens/grades/<cliente>.jpg (para escolher no celular).
//
//   2. Montar o post (a ordem dos arquivos é a ordem dos slides):
//      node nucleo/ferramentas/rodar.mjs <marca> so-foto <slug> <foto1> <foto2> ... [opções]
//      Cada foto pode ser o caminho (relativo à marca ou a design/imagens/) ou o número da lista do passo 1
//      junto com --cliente (ex.: --cliente lid 3 7 1 12).
//
//      Opções:
//        --formato 4x5      1080 x 1350, o padrão do feed (também 1x1 e 9x16)
//        --encaixe          a foto inteira dentro do slide, sem cortar, sobre a cor de fundo (o padrão é preencher)
//        --fundo #11002C    a cor de fundo do encaixe e de PNG transparente (padrão: o roxo escuro da IDZ)
//        --margem 0         margem do encaixe, em px
//        --aparar 3         px tirados de cada lado do original (tira o fio de borda clara que muita foto traz)
//      Por foto, depois de @: o foco do corte (@topo, @baixo, @esquerda, @direita, @centro, @auto) ou @encaixe.
//      Ex.: portfolio/lid-travel/03-....jpg@topo  ou  5@encaixe
//
// Grava posts/<slug>/arte/01.png, 02.png... (arte antiga vai para posts/<slug>/arquivo/, nunca é apagada),
// posts/<slug>/fotos.md (de onde veio cada slide) e posts/<slug>/previa.jpg (todos os slides lado a lado).
// Avisa quando uma foto precisa ser ampliada: até 1,15x passa; acima disso perde nitidez e o ideal é trocar a foto,
// usar @encaixe ou procurar o original em alta.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = process.env.MARCA_RAIZ ? resolve(process.env.MARCA_RAIZ) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const COM_VALOR = new Set(['--formato', '--fundo', '--margem', '--cliente', '--aparar']);
const opt = (nome, padrao) => { const i = args.indexOf(`--${nome}`); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : padrao; };
const tem = (nome) => args.includes(`--${nome}`);
const soltos = args.filter((a, i) => !a.startsWith('--') && !COM_VALOR.has(args[i - 1]));
const sair = (msg) => { console.error(msg); process.exit(1); };

const FORMATOS = { '4x5': [1080, 1350], '1x1': [1080, 1080], '9x16': [1080, 1920] };
const formato = opt('formato', '4x5');
if (!FORMATOS[formato]) sair(`Formato desconhecido: ${formato}. Use 4x5, 1x1 ou 9x16.`);
const [W, H] = FORMATOS[formato];
const FUNDO = opt('fundo', '#11002C');
const MARGEM = Math.max(0, parseInt(opt('margem', '0'), 10) || 0);
// Muita foto exportada vem com 1 ou 2 px de borda clara (fio branco que aparece no feed escuro). Por padrão tira 3 px
// de cada lado do original antes de montar; --aparar 0 desliga.
const APARAR = Math.max(0, parseInt(opt('aparar', '3'), 10) || 0);
const LIMITE_AMPLIAR = 1.15;
const EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const FOCOS = { topo: 'top', baixo: 'bottom', esquerda: 'left', direita: 'right', centro: 'centre', auto: sharp.strategy.attention };

const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const normal = (s) => semAcento(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const andar = (dir, lista = []) => {
  if (!existsSync(dir)) return lista;
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) andar(p, lista); else if (EXT.has(extname(n).toLowerCase())) lista.push(p);
  }
  return lista;
};

// Tamanho já virado pela orientação da câmera (EXIF 5 a 8 trocam largura e altura).
async function medir(arq) {
  const m = await sharp(arq).metadata();
  const vira = (m.orientation || 1) >= 5;
  return { w: vira ? m.height : m.width, h: vira ? m.width : m.height };
}
const escalaCheia = (w, h) => Math.max(W / w, H / h);
const x = (n) => n.toFixed(2).replace('.', ',');

// Onde procurar, na ordem de preferência (o nome que diz o que a foto mostra vem primeiro).
const ORIGENS = ['design/imagens/portfolio', 'MOKCUPS CLIENTES/MOCKUPS', 'MOKCUPS CLIENTES'];

// As páginas do site trazem fotos de outros projetos (os "veja também"). Por isso, uma foto que o portfolio.json
// conhece (o nome é o código do Framer) conta só para o projeto dela, não para a pasta onde foi salva.
const donoDaFoto = new Map();
const LISTA_PORTFOLIO = join(RAIZ, 'design', 'imagens', 'portfolio.json');
if (existsSync(LISTA_PORTFOLIO)) {
  for (const p of JSON.parse(readFileSync(LISTA_PORTFOLIO, 'utf8')).projetos || []) {
    for (const img of p.imagens || []) donoDaFoto.set(Array.isArray(img) ? img[0] : img.arq, normal(`${p.slug} ${p.nome}`));
  }
}

// Imagem que aparece em 5 ou mais páginas do site (logo, rodapé, imagem de compartilhamento) é do site, não do cliente.
const PAGINAS_DO_SITE = join(RAIZ, 'MOKCUPS CLIENTES', 'TODAS AS IMAGENS DO SITE');
const vezesNoSite = new Map();
for (const arq of andar(PAGINAS_DO_SITE)) vezesNoSite.set(basename(arq), (vezesNoSite.get(basename(arq)) || 0) + 1);

async function fotosDoCliente(cliente) {
  const chave = normal(cliente);
  if (!chave) sair('Diga o cliente: --cliente lid');
  const vistos = new Set();
  const achadas = [];
  for (const origem of ORIGENS) {
    for (const arq of andar(join(RAIZ, origem))) {
      const rel = relative(RAIZ, arq).split('\\').join('/');
      const dono = donoDaFoto.get(basename(arq));
      if (!dono && arq.startsWith(PAGINAS_DO_SITE) && (vezesNoSite.get(basename(arq)) || 0) >= 5) continue;
      if (!(dono ? dono.includes(chave) : normal(rel).includes(chave))) continue;
      const hash = createHash('md5').update(readFileSync(arq)).digest('hex');
      if (vistos.has(hash)) continue;
      vistos.add(hash);
      const { w, h } = await medir(arq);
      if (Math.max(w, h) < 400) continue; // ícone, avatar, logo pequeno de rodapé
      achadas.push({ arq, rel, w, h, escala: escalaCheia(w, h), ordem: achadas.length, marca: await impressao(arq) });
    }
  }
  // A mesma foto costuma estar em 2 ou 3 lugares, salva de novo (outro tamanho, outro formato). Fica a melhor:
  // a de menos ampliação; no empate, a que veio primeiro (o portfólio, que tem o nome que diz o que a foto mostra).
  achadas.sort((a, b) => a.escala - b.escala || a.ordem - b.ordem);
  const unicas = [];
  for (const f of achadas) if (!unicas.some((u) => parecida(u.marca, f.marca))) unicas.push(f);
  return unicas;
}

// Impressão digital da foto (diferença entre vizinhos numa miniatura 9 x 8 em cinza): igual para a mesma foto em
// outro tamanho ou formato, diferente para fotos diferentes.
async function impressao(arq) {
  const px = await sharp(arq).rotate().flatten({ background: '#ffffff' }).greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer();
  const bits = [];
  for (let y = 0; y < 8; y++) for (let x0 = 0; x0 < 8; x0++) bits.push(px[y * 9 + x0] > px[y * 9 + x0 + 1] ? 1 : 0);
  return bits;
}
const parecida = (a, b) => a.reduce((n, bit, i) => n + (bit !== b[i] ? 1 : 0), 0) <= 5;

async function grade(itens, saida, rotulo) {
  const COL = 5, CEL = 300, TXT = 34, GAP = 8;
  const linhas = Math.ceil(itens.length / COL);
  const largura = COL * CEL + (COL + 1) * GAP;
  const altura = linhas * (CEL + TXT) + (linhas + 1) * GAP;
  const camadas = [];
  for (const [i, it] of itens.entries()) {
    const cx = GAP + (i % COL) * (CEL + GAP);
    const cy = GAP + Math.floor(i / COL) * (CEL + TXT + GAP);
    const mini = await sharp(it.arq).rotate().resize(CEL, CEL, { fit: 'contain', background: '#1b1b1b' }).flatten({ background: '#1b1b1b' }).jpeg().toBuffer();
    camadas.push({ input: mini, left: cx, top: cy });
    const texto = rotulo(it, i).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const svg = `<svg width="${CEL}" height="${TXT}" xmlns="http://www.w3.org/2000/svg"><text x="4" y="24" font-family="sans-serif" font-size="20" fill="#ffffff">${texto}</text></svg>`;
    camadas.push({ input: Buffer.from(svg), left: cx, top: cy + CEL });
  }
  mkdirSync(dirname(saida), { recursive: true });
  await sharp({ create: { width: largura, height: altura, channels: 3, background: '#000000' } }).composite(camadas).jpeg({ quality: 82 }).toFile(saida);
}

// --- Passo 1: listar as fotos de um cliente --------------------------------------------------------------------
const cliente = opt('cliente', null);
if (cliente && soltos.length === 0) {
  const fotos = await fotosDoCliente(cliente);
  if (!fotos.length) sair(`Nenhuma foto com "${cliente}" no caminho. Tente outro nome (ex.: lid, elle, burger, farmanita).`);
  console.log(`${fotos.length} fotos de "${cliente}" (sem repetidas), da mais nítida para a que mais amplia no ${formato}:\n`);
  for (const [i, f] of fotos.entries()) {
    const nota = f.escala <= 1 ? 'cheia sem ampliar' : f.escala <= LIMITE_AMPLIAR ? `amplia ${x(f.escala)}x (passa)` : `amplia ${x(f.escala)}x (perde nitidez: @encaixe ou outra)`;
    console.log(`${String(i + 1).padStart(3)}. ${f.w} x ${f.h}  ${nota}\n     ${f.rel}`);
  }
  const saida = join(RAIZ, 'design', 'imagens', 'grades', `${normal(cliente)}.jpg`);
  await grade(fotos, saida, (f, i) => `${i + 1}  ${f.w}x${f.h}${f.escala > LIMITE_AMPLIAR ? '  amplia' : ''}`);
  console.log(`\nGrade de miniaturas: ${relative(RAIZ, saida).split('\\').join('/')}`);
  process.exit(0);
}

// --- Passo 2: montar o post ------------------------------------------------------------------------------------
const [slug, ...pedidas] = soltos;
if (!slug || !pedidas.length) sair('Uso: so-foto <slug> <foto1> <foto2> ...   ou   so-foto --cliente <nome>   (veja o topo do arquivo)');
if (pedidas.length > 20) sair(`São ${pedidas.length} fotos; o carrossel do Instagram aceita até 20.`);

const lista = cliente ? await fotosDoCliente(cliente) : [];
const resolver = (item) => {
  const [alvo, modo = ''] = item.split('@');
  let arq = null;
  if (/^\d+$/.test(alvo)) {
    if (!lista.length) sair(`"${alvo}" é um número da lista: use junto com --cliente <nome>.`);
    const f = lista[parseInt(alvo, 10) - 1];
    if (!f) sair(`A lista de "${cliente}" vai de 1 a ${lista.length}; não tem o ${alvo}.`);
    arq = f.arq;
  } else {
    arq = [resolve(RAIZ, alvo), resolve(RAIZ, 'design', 'imagens', alvo), resolve(alvo)].find((p) => existsSync(p));
    if (!arq) sair(`Não achei a foto: ${alvo}`);
  }
  if (modo && modo !== 'encaixe' && !(modo in FOCOS)) sair(`Depois de @ use topo, baixo, esquerda, direita, centro, auto ou encaixe (veio "${modo}").`);
  return { arq, modo };
};
const fotos = pedidas.map(resolver);

const pastaPost = join(RAIZ, 'posts', slug);
const pastaArte = join(pastaPost, 'arte');
if (existsSync(pastaArte) && readdirSync(pastaArte).length) {
  const carimbo = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
  const guarda = join(pastaPost, 'arquivo', `arte-${carimbo}`);
  mkdirSync(dirname(guarda), { recursive: true });
  renameSync(pastaArte, guarda);
  console.log(`Arte anterior guardada em ${relative(RAIZ, guarda).split('\\').join('/')}`);
}
mkdirSync(pastaArte, { recursive: true });

const relatorio = [];
const slides = [];
let avisos = 0;
for (const [i, f] of fotos.entries()) {
  const nome = `${String(i + 1).padStart(2, '0')}.png`;
  const girada = await sharp(f.arq).rotate().toBuffer();
  const m0 = await sharp(girada).metadata();
  const corte = m0.width > 4 * APARAR && m0.height > 4 * APARAR ? APARAR : 0;
  const base = corte ? await sharp(girada).extract({ left: corte, top: corte, width: m0.width - 2 * corte, height: m0.height - 2 * corte }).toBuffer() : girada;
  const { width: w, height: h } = await sharp(base).metadata();
  const encaixe = f.modo === 'encaixe' || (tem('encaixe') && !(f.modo in FOCOS));
  let escala, img;
  if (encaixe) {
    const bw = W - 2 * MARGEM, bh = H - 2 * MARGEM;
    escala = Math.min(bw / w, bh / h);
    const nw = Math.round(w * escala), nh = Math.round(h * escala);
    const foto = await sharp(base).resize(nw, nh).flatten({ background: FUNDO }).toBuffer();
    img = sharp({ create: { width: W, height: H, channels: 3, background: FUNDO } })
      .composite([{ input: foto, left: Math.round((W - nw) / 2), top: Math.round((H - nh) / 2) }]);
  } else {
    escala = escalaCheia(w, h);
    img = sharp(base).resize(W, H, { fit: 'cover', position: FOCOS[f.modo || 'centro'] }).flatten({ background: FUNDO });
  }
  const destino = join(pastaArte, nome);
  await sharp(await img.png().toBuffer()).removeAlpha().png().toFile(destino);
  slides.push(destino);
  const aviso = escala > LIMITE_AMPLIAR ? `AMPLIADA ${x(escala)}x: perde nitidez` : '';
  if (aviso) avisos++;
  const rel = relative(RAIZ, f.arq).split('\\').join('/');
  relatorio.push({ nome, rel, w, h, modo: encaixe ? 'encaixe' : `preenche (${f.modo || 'centro'})`, escala, aviso });
  console.log(`${nome}  ${w} x ${h}  ${encaixe ? 'encaixe' : 'preenche'}  escala ${x(escala)}x  ${aviso}\n      ${rel}`);
}

const md = [`# Fotos do post ${slug}`, '', `Montado por so-foto.mjs em ${new Date().toISOString().slice(0, 10)}, formato ${formato} (${W} x ${H}), sem texto na arte.`, '',
  '| Slide | Foto de origem | Tamanho original | Modo | Escala | Aviso |', '| --- | --- | --- | --- | --- | --- |',
  ...relatorio.map((r) => `| ${r.nome} | \`${r.rel}\` | ${r.w} x ${r.h} | ${r.modo} | ${x(r.escala)}x | ${r.aviso} |`), ''];
writeFileSync(join(pastaPost, 'fotos.md'), md.join('\n'));

await grade(slides.map((arq) => ({ arq })), join(pastaPost, 'previa.jpg'), (_, i) => String(i + 1).padStart(2, '0'));
console.log(`\n${slides.length} slides em posts/${slug}/arte/. Origem de cada um: posts/${slug}/fotos.md. Prévia: posts/${slug}/previa.jpg`);
if (avisos) console.log(`Atenção: ${avisos} foto(s) ampliada(s) acima de ${x(LIMITE_AMPLIAR)}x. Olhe no zoom antes de mostrar.`);
