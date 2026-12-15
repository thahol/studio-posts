// rodar.mjs: roda qualquer ferramenta do núcleo DENTRO da pasta de uma marca.
//
// No kit original, cada projeto tinha a sua cópia das ferramentas e a raiz era a pasta de cima delas. Aqui as
// ferramentas (e os programas pesados: puppeteer, sharp, onnxruntime, o "cérebro" do recorte de 930 MB) existem uma
// vez só, em nucleo/, e servem todas as marcas. Este script entra na pasta da marca e chama a ferramenta com
// MARCA_RAIZ apontando para ela. Por isso os caminhos dos argumentos continuam curtos e relativos à marca:
//
//   node nucleo/ferramentas/rodar.mjs <marca> exportar 2026-12-04-marca-e-fundacao --etapa 1
//   node nucleo/ferramentas/rodar.mjs <marca> conferir 2026-12-04-marca-e-fundacao
//   node nucleo/ferramentas/rodar.mjs <marca> ler-referencia estilo/referencias --saida estilo/medidas
//   node nucleo/ferramentas/rodar.mjs <marca> teste-de-estilo posts/<slug>/arte/01.png estilo/referencias
//   node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor <slug>        PDF para o Illustrator e para o LinkedIn
//
// Outros usos:
//   node nucleo/ferramentas/rodar.mjs marcas                 lista as marcas e o que falta em cada uma
//   node nucleo/ferramentas/rodar.mjs <marca> checar         confere a marca (ficha, voz, estilo, modelo, quadro)
//   node nucleo/ferramentas/rodar.mjs <marca> ferramentas    lista as ferramentas disponíveis
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const AQUI = dirname(fileURLToPath(import.meta.url));
const ESTUDIO = resolve(AQUI, '..', '..');
const MARCAS = join(ESTUDIO, 'marcas');
const sair = (msg, codigo = 1) => { console.error(msg); process.exit(codigo); };

const listarMarcas = () => (existsSync(MARCAS) ? readdirSync(MARCAS) : [])
  .filter((n) => !n.startsWith('_') && !n.startsWith('.') && statSync(join(MARCAS, n)).isDirectory());

const ferramentas = () => readdirSync(AQUI)
  .filter((f) => f.endsWith('.mjs') && f !== 'rodar.mjs')
  .map((f) => f.replace(/\.mjs$/, ''));

function ler(arq) { try { return readFileSync(arq, 'utf8'); } catch { return ''; } }

// O que falta numa marca, do mais básico ao mais fino. Cada item: [estado, o que é, o que fazer].
// estado: 'ok' | 'parcial' (tem "a confirmar", "a testar" ou PROVISÓRIO) | 'falta'.
function checar(marca) {
  const p = join(MARCAS, marca);
  const ficha = ler(join(p, 'marca.md'));
  const voz = ler(join(p, 'estilo', 'voz.md'));
  const visual = ler(join(p, 'estilo', 'visual.md'));
  const identidade = ler(join(p, 'identidade', 'identidade.md'));
  const css = ler(join(p, 'design', 'modelo', 'estilo.css'));
  const fontes = ler(join(p, 'radar', 'fontes.md'));
  const refs = existsSync(join(p, 'estilo', 'referencias'))
    ? readdirSync(join(p, 'estilo', 'referencias')).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).length : 0;
  const estado = (txt, extra = true) => {
    if (!txt || /\{\{|A PREENCHER/.test(txt) || !extra) return 'falta';
    return /a confirmar|a testar|PROVIS[ÓO]RI[OA]/i.test(txt) ? 'parcial' : 'ok';
  };
  return [
    [estado(ficha), 'marca.md (a ficha: nicho, público, objetivo, pilares, ritmo)', 'skill nova-marca, parte 1'],
    [estado(identidade), 'identidade/identidade.md (cores, fontes, logo, regras)', 'skill nova-marca, parte 2'],
    [estado(voz), 'estilo/voz.md (a voz, com exemplos reais)', 'skill nova-marca, parte 3'],
    [refs >= 5 ? 'ok' : refs > 0 ? 'parcial' : 'falta', `estilo/referencias/ (${refs} imagens; o ideal é de 5 a 8 capas de um estilo só)`, 'mande os prints das capas (skill nova-marca, parte 4)'],
    [estado(visual, /## A ficha em código/.test(visual)), 'estilo/visual.md (a ficha de estilo medida nas referências)', 'skill nova-marca, parte 4'],
    [!css ? 'falta' : /neutros, de partida/i.test(css) ? 'falta' : /PROVIS[ÓO]RIO/i.test(css) ? 'parcial' : 'ok', 'design/modelo/estilo.css (a ficha em código)', 'skill nova-marca, parte 4'],
    [estado(fontes), 'radar/fontes.md (onde procurar assunto)', 'skill nova-marca, parte 5'],
    [existsSync(join(p, 'quadro', '1-ideias')) ? 'ok' : 'falta', 'quadro/ (as cinco colunas)', 'copie de marcas/_modelo/quadro'],
  ];
}

const [marca, ferramenta, ...resto] = process.argv.slice(2);

if (!marca || marca === '--ajuda' || marca === '-h') {
  sair(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'), 0);
}

if (marca === 'marcas') {
  const lista = listarMarcas();
  if (!lista.length) sair('Nenhuma marca ainda. Use a skill nova-marca (ou copie marcas/_modelo para marcas/<nome>).', 0);
  for (const m of lista) {
    const itens = checar(m);
    const ok = itens.filter((i) => i[0] === 'ok').length;
    const resto = itens.filter((i) => i[0] !== 'ok').map((i) => `${i[1].split(' ')[0]} (${i[0]})`);
    console.log(`${m}: ${ok}/${itens.length} prontos${resto.length ? `; ${resto.join(', ')}` : ''}`);
  }
  process.exit(0);
}

const pastaMarca = join(MARCAS, marca);
if (!existsSync(pastaMarca)) {
  sair(`Não achei a marca "${marca}" em ${MARCAS}.\nMarcas: ${listarMarcas().join(', ') || '(nenhuma)'}`);
}

if (!ferramenta || ferramenta === 'checar') {
  console.log(`Marca: ${marca}  (${pastaMarca})`);
  const ROTULO = { ok: 'OK     ', parcial: 'PARCIAL', falta: 'FALTA  ' };
  for (const [est, oque, fazer] of checar(marca)) console.log(`  ${ROTULO[est]} ${oque}${est === 'ok' ? '' : `  -> ${fazer}`}`);
  process.exit(0);
}

if (ferramenta === 'ferramentas') { console.log(ferramentas().join('\n')); process.exit(0); }

const nome = ferramenta.replace(/\.mjs$/, '');
const arq = join(AQUI, `${nome}.mjs`);
if (nome === 'rodar' || !existsSync(arq)) sair(`Não achei a ferramenta "${ferramenta}". Ferramentas: ${ferramentas().join(', ')}`);

const filho = spawn(process.execPath, [arq, ...resto], {
  cwd: pastaMarca,
  stdio: 'inherit',
  env: { ...process.env, MARCA_RAIZ: pastaMarca, MARCA: marca, ESTUDIO_RAIZ: ESTUDIO },
});
filho.on('exit', (codigo) => process.exit(codigo ?? 1));
filho.on('error', (e) => sair(`Não consegui rodar ${nome}: ${e.message}`));
