// indexar-imagens.mjs: faz o índice das imagens que uma marca tem para usar nas artes (mockups, fotos, portfólio).
//
// Lê uma pasta da marca (com subpastas: uma por cliente ou por projeto), mede cada imagem e grava
// design/imagens/indice-<nome da pasta>.md com o caminho já pronto para a arte, o tamanho em pixels, o formato e se ela
// está em alta (o lado menor com 1080 px ou mais serve para ocupar o slide inteiro; com menos, só como cartão menor).
// O nome do arquivo vira a descrição: dê nomes que digam o que a imagem mostra ("Placa NAC em lobby moderno.png").
// Nome que engana ("Tela Preta" num mockup com o site na tela) engana a arte também: confira a imagem antes de usar.
//
// COMO USAR (na raiz do estúdio):
//   node nucleo/ferramentas/rodar.mjs <marca> indexar-imagens "MOKCUPS CLIENTES/MOCKUPS"
//
// Rode de novo sempre que entrar imagem nova na pasta. Não muda nem move nenhuma imagem.
import { existsSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = process.env.MARCA_RAIZ ? resolve(process.env.MARCA_RAIZ) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
const alvo = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!alvo) { console.error('Uso: rodar.mjs <marca> indexar-imagens "<pasta dentro da marca>"'); process.exit(1); }
const PASTA = resolve(RAIZ, alvo);
if (!existsSync(PASTA)) { console.error(`Não achei a pasta ${PASTA}`); process.exit(1); }
const MODELO = join(RAIZ, 'design', 'modelo');
const EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

const arquivos = [];
const andar = (dir) => { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) andar(p); else if (EXT.has(extname(n).toLowerCase())) arquivos.push(p); } };
andar(PASTA);
arquivos.sort();

const linhas = [`# Imagens: ${alvo}`, '', `Gerado por indexar-imagens.mjs em ${new Date().toISOString().slice(0, 10)}. ${arquivos.length} imagens.`, '',
  'Na arte, use o caminho da primeira coluna como está: `elementos: [{ tipo: \'imagem\', arq: \'<caminho>\', x, y, w, h, rot, raio }]`',
  'ou `fundo: { foto: \'<caminho>\', veu: { cor: \'#240046\', forca: 0.6, de: \'baixo\' } }`.',
  '**Alta** = o lado menor tem 1080 px ou mais (pode ocupar o slide inteiro). **Cartão** = serve até a largura indicada sem ampliar.', ''];
let grupo = '';
for (const a of arquivos) {
  const rel = relative(PASTA, a).split('\\').join('/');
  const g = rel.includes('/') ? rel.split('/')[0] : '(solto)';
  if (g !== grupo) { grupo = g; linhas.push('', `## ${g}`, '', '| Caminho para a arte | Tamanho | Formato | Uso | O que mostra |', '| --- | --- | --- | --- | --- |'); }
  let w = 0, h = 0;
  try { const m = await sharp(a).metadata(); w = m.width; h = m.height; } catch (e) { /* imagem que não abre */ }
  const formato = !w ? '?' : w > h * 1.15 ? 'horizontal' : h > w * 1.15 ? 'vertical' : 'quadrada';
  const uso = !w ? 'não abriu' : Math.min(w, h) >= 1080 ? 'alta' : `cartão até ${Math.round(w * 0.8)} px`;
  const caminho = relative(MODELO, a).split('\\').join('/');
  const desc = basename(a, extname(a)).replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();
  linhas.push(`| \`${caminho}\` | ${w} x ${h} | ${formato} | ${uso} | ${desc} |`);
}
const saida = join(RAIZ, 'design', 'imagens', `indice-${basename(PASTA).toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`);
mkdirSync(dirname(saida), { recursive: true });
writeFileSync(saida, linhas.join('\n') + '\n');
console.log(`${arquivos.length} imagens no índice: ${relative(RAIZ, saida)}`);
