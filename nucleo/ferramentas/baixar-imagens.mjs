// baixar-imagens.mjs: baixa as imagens do portfólio de uma marca para design/imagens/portfolio/<projeto>/.
//
// A lista vem de design/imagens/portfolio.json (na pasta da marca). Na IDZ, ela saiu do CMS do site no Framer:
// cada projeto com nome, serviço, setor e as imagens com a descrição (o texto alternativo do site). A descrição vira
// o nome do arquivo, para a tarefa da arte achar a imagem certa sem abrir uma por uma.
//
// COMO USAR (na raiz do estúdio):
//   node nucleo/ferramentas/rodar.mjs <marca> baixar-imagens              baixa tudo o que ainda não está na pasta
//   node nucleo/ferramentas/rodar.mjs <marca> baixar-imagens lid-travel   só um projeto (o slug do portfolio.json)
//   node nucleo/ferramentas/rodar.mjs <marca> baixar-imagens --lista      só mostra o índice, sem baixar
//   node nucleo/ferramentas/rodar.mjs <marca> baixar-imagens --de "MOKCUPS CLIENTES/TODAS AS IMAGENS DO SITE"
//       copia de uma pasta local (procura o arquivo do site pelo nome em todas as subpastas), sem internet.
//       É o jeito na nuvem, onde o Framer é bloqueado (05/12/2026).
//
// Nunca apaga nem sobrescreve: arquivo que já existe fica como está. No fim, grava design/imagens/portfolio.md,
// o índice legível (projeto, serviço, arquivo e descrição) que a skill da arte lê para escolher a imagem.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = process.env.MARCA_RAIZ ? resolve(process.env.MARCA_RAIZ) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PASTA = join(RAIZ, 'design', 'imagens');
const LISTA = join(PASTA, 'portfolio.json');
const args = process.argv.slice(2);
const soLista = args.includes('--lista');
const iDe = args.indexOf('--de');
const de = iDe >= 0 ? resolve(RAIZ, args[iDe + 1] || '') : null;
const filtro = args.find((a, i) => !a.startsWith('--') && i !== iDe + 1);
const local = new Map();
if (de) {
  if (!existsSync(de)) { console.error(`Não achei a pasta ${de}`); process.exit(1); }
  const andar = (d) => { for (const n of readdirSync(d)) { const q = join(d, n); if (statSync(q).isDirectory()) andar(q); else if (!local.has(n)) local.set(n, q); } };
  andar(de);
}

if (!existsSync(LISTA)) {
  console.error(`Não achei ${LISTA}. Cada marca que tem portfólio precisa desse arquivo (veja nucleo/guias/imagens.md).`);
  process.exit(1);
}
const dados = JSON.parse(readFileSync(LISTA, 'utf8'));
const base = dados.base || '';

const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const nomeDeArquivo = (alt, i, ext) => {
  const curto = semAcento(alt).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 9).join('-');
  return `${String(i + 1).padStart(2, '0')}-${curto || 'imagem'}.${ext}`;
};

const indice = ['# Portfólio (imagens para as artes)', '', `Origem: ${dados.origem || 'portfolio.json'}. Gerado por baixar-imagens.mjs.`, '',
  'Como usar numa arte: `fundo: { foto: \'../imagens/portfolio/<projeto>/<arquivo>\', veu: { cor: \'#240046\', forca: 0.6, de: \'baixo\' } }` ou',
  '`elementos: [{ tipo: \'imagem\', arq: \'../imagens/portfolio/<projeto>/<arquivo>\', x, y, w }]`. Veja nucleo/guias/imagens.md.', ''];
let baixadas = 0, ja = 0, falhas = 0;

for (const p of dados.projetos) {
  const baixar = !soLista && (!filtro || p.slug === filtro);
  const dir = join(PASTA, 'portfolio', p.slug);
  indice.push(`## ${p.nome} (${p.slug})`, '', `${p.servico} · ${p.setor} · ${p.ano}`, '', '| Arquivo | Tamanho | O que mostra |', '| --- | --- | --- |');
  for (const [i, img] of p.imagens.entries()) {
    const [arq, w, h, alt] = Array.isArray(img) ? img : [img.arq, img.w, img.h, img.alt];
    const ext = (arq.split('.').pop() || 'jpg').toLowerCase();
    const nome = nomeDeArquivo(alt, i, ext);
    const formato = w > h * 1.15 ? 'horizontal' : h > w * 1.15 ? 'vertical' : 'quadrada';
    indice.push(`| \`portfolio/${p.slug}/${nome}\` | ${w} x ${h} (${formato}) | ${alt} |`);
    if (!baixar) continue;
    const destino = join(dir, nome);
    if (existsSync(destino)) { ja++; continue; }
    mkdirSync(dir, { recursive: true });
    if (de) {
      const origem = local.get(arq);
      if (origem) { copyFileSync(origem, destino); baixadas++; } else { falhas++; console.error(`  não achei na pasta: ${p.slug}/${arq}`); }
      continue;
    }
    try {
      const resposta = await fetch(base + arq);
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      writeFileSync(destino, Buffer.from(await resposta.arrayBuffer()));
      baixadas++;
    } catch (e) {
      falhas++;
      console.error(`  falhou: ${p.slug}/${nome} (${e.message})`);
    }
  }
  indice.push('');
}

writeFileSync(join(PASTA, 'portfolio.md'), indice.join('\n'));
if (soLista) console.log(`Índice gravado em design/imagens/portfolio.md (${dados.projetos.length} projetos).`);
else console.log(`Imagens: ${baixadas} ${de ? 'copiadas' : 'baixadas'}, ${ja} já estavam na pasta, ${falhas} falharam. Índice: design/imagens/portfolio.md`);
