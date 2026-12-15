// tratar-foto.mjs: o tratamento da marca numa foto de banco ou gerada, gravado no próprio arquivo.
//
//   node nucleo/ferramentas/rodar.mjs <marca> tratar-foto design/imagens/banco/<arquivo>.jpg
//   node nucleo/ferramentas/rodar.mjs <marca> tratar-foto design/imagens/banco            (a pasta inteira)
//
// Saída: design/imagens/banco/tratadas/<nome>.jpg (a original fica como está). A foto continua COLORIDA;
// o tratamento só dá unidade às fotos da marca:
//   1. sombra: as partes mais escuras puxam para a cor de sombra da marca (mistura "clarear": o preto vira a cor,
//      o resto da foto não muda).
//   2. grão: ruído monocromático, mais forte nos meios-tons, um pouco maior que o pixel (parece filme, não ruído
//      digital).
// Os valores ficam em design/imagens/tratamento.json da marca; sem o arquivo, valem os padrões abaixo.
// O grão é gravado no arquivo (e não posto por CSS) para sair igual no PNG, no PDF do Illustrator e no LinkedIn.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = process.env.MARCA_RAIZ ? resolve(process.env.MARCA_RAIZ) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
const alvo = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!alvo) { console.error('Uso: rodar.mjs <marca> tratar-foto <arquivo ou pasta>'); process.exit(1); }

const PADRAO = {
  sombra: '#11002C', // a cor que o preto vira
  grao: 0.05, // força do grão (desvio, em fração de 255)
  graoTamanho: 1.6, // tamanho do grão em pixels da foto final
  largura: 2400, // o lado maior da foto tratada (nunca amplia)
  qualidade: 90,
};
const arqConfig = join(RAIZ, 'design', 'imagens', 'tratamento.json');
const cfg = { ...PADRAO, ...(existsSync(arqConfig) ? JSON.parse(readFileSync(arqConfig, 'utf8')) : {}) };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const [sr, sg, sb] = hex(cfg.sombra);

// Ruído gaussiano (Box-Muller), com semente fixa para o mesmo arquivo sair sempre igual.
function ruido(w, h, semente) {
  let s = semente >>> 0 || 1;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) + 0.5) / 4294967296;
  const buf = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i += 2) {
    const r = Math.sqrt(-2 * Math.log(rnd())), t = 2 * Math.PI * rnd();
    buf[i] = Math.max(0, Math.min(255, 128 + 42 * r * Math.cos(t)));
    if (i + 1 < w * h) buf[i + 1] = Math.max(0, Math.min(255, 128 + 42 * r * Math.sin(t)));
  }
  return buf;
}

async function tratar(entrada) {
  const nome = basename(entrada, extname(entrada));
  const saidaDir = join(dirname(entrada), 'tratadas');
  mkdirSync(saidaDir, { recursive: true });
  const saida = join(saidaDir, `${nome}.jpg`);

  const { data, info } = await sharp(entrada).rotate()
    .resize({ width: cfg.largura, height: cfg.largura, fit: 'inside', withoutEnlargement: true })
    .removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;

  // O grão nasce menor e é ampliado: o grão fica com corpo, como o de filme.
  const gw = Math.max(1, Math.round(W / cfg.graoTamanho)), gh = Math.max(1, Math.round(H / cfg.graoTamanho));
  let semente = 0; for (const c of nome) semente = (semente * 31 + c.charCodeAt(0)) >>> 0;
  const grao = await sharp(ruido(gw, gh, semente), { raw: { width: gw, height: gh, channels: 1 } })
    .resize(W, H, { kernel: 'cubic' }).raw().toBuffer();

  const out = Buffer.alloc(W * H * 3);
  const forca = cfg.grao * 255 / 42; // 42 = desvio do ruído gerado
  for (let p = 0, i = 0; p < W * H; p++, i += 3) {
    let r = Math.max(data[i], sr), g = Math.max(data[i + 1], sg), b = Math.max(data[i + 2], sb);
    const L = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    const peso = 0.35 + 2.6 * L * (1 - L); // mais grão nos meios-tons, menos no preto e no branco
    const n = (grao[p] - 128) * forca * peso;
    out[i] = Math.max(0, Math.min(255, r + n));
    out[i + 1] = Math.max(0, Math.min(255, g + n));
    out[i + 2] = Math.max(0, Math.min(255, b + n));
  }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } })
    .jpeg({ quality: cfg.qualidade, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(saida);
  console.log(`${saida.replace(RAIZ + '/', '')}  ${W} x ${H}`);
}

const caminho = resolve(RAIZ, alvo);
if (!existsSync(caminho)) { console.error(`Não achei ${alvo}`); process.exit(1); }
const arquivos = statSync(caminho).isDirectory()
  ? readdirSync(caminho).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => join(caminho, f))
  : [caminho];
for (const a of arquivos) await tratar(a);
