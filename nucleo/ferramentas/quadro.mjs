// quadro.mjs: monta o quadro de conteúdo a partir dos cards (arquivos .md), sem ninguém reescrever dados à mão.
//
// No kit original, o Claude reescrevia um bloco de dados dentro do quadro.html a cada card movido. Funciona, mas
// gasta limite e erra fácil (aspas, card esquecido, card em duas colunas). Aqui as pastas continuam sendo a
// verdade (mover o arquivo = mover o card) e este script lê as pastas e gera as páginas:
//
//   marcas/<marca>/quadro.html     o quadro de uma marca (abre no navegador, recarrega sozinho a cada 2 min)
//   painel.html                    (na raiz do estúdio) todas as marcas juntas, com filtro por marca
//
// COMO USAR (na raiz do estúdio):
//   node nucleo/ferramentas/quadro.mjs                    refaz o quadro de todas as marcas e o painel
//   node nucleo/ferramentas/quadro.mjs <marca>            refaz só o quadro da idz (e o painel)
//   node nucleo/ferramentas/quadro.mjs <marca> --proximo  mostra o próximo número livre de card da marca
//   node nucleo/ferramentas/quadro.mjs --checar           só confere: número repetido, campo faltando, card sem pasta
//
// O formato do card está em nucleo/modelos/card.md. Pastas de coluna: quadro/1-ideias, 2-texto-para-aprovar,
// 3-aprovado-fazer-arte, 4-pronto-para-postar, 5-postado. quadro/arquivo/ guarda os descartados e não aparece.
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const ESTUDIO = resolve(AQUI, '..', '..');
const MARCAS = join(ESTUDIO, 'marcas');
const COLUNAS = ['1-ideias', '2-texto-para-aprovar', '3-aprovado-fazer-arte', '4-pronto-para-postar', '5-postado'];

const args = process.argv.slice(2);
const flag = (f) => { const i = args.indexOf(f); if (i < 0) return false; args.splice(i, 1); return true; };
const soChecar = flag('--checar');
const proximo = flag('--proximo');
const marcaPedida = args.find((a) => !a.startsWith('--'));

const listarMarcas = () => (existsSync(MARCAS) ? readdirSync(MARCAS) : [])
  .filter((n) => !n.startsWith('_') && !n.startsWith('.') && statSync(join(MARCAS, n)).isDirectory());

// ---------------------------------------------------------------- ler um card
function tirarAspas(v) {
  v = v.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
  return v;
}
function semComentario(v) {
  // Tira o "# comentário" do fim da linha, mas não um # dentro de aspas.
  let dentro = null;
  for (let i = 0; i < v.length; i++) {
    const c = v[i];
    if ((c === '"' || c === "'") && (dentro === null || dentro === c)) dentro = dentro ? null : c;
    if (c === '#' && dentro === null && (i === 0 || /\s/.test(v[i - 1]))) return v.slice(0, i);
  }
  return v;
}
function lerCard(arq) {
  const txt = readFileSync(arq, 'utf8').replace(/\r\n/g, '\n');
  const m = txt.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const topo = {};
  const corpo = m ? m[2] : txt;
  if (m) {
    for (const linha of m[1].split('\n')) {
      const k = linha.match(/^([a-zA-Z_]+):\s*(.*)$/);
      if (k) topo[k[1]] = tirarAspas(semComentario(k[2]));
    }
  }
  const gancho = (corpo.match(/\*\*Gancho:\*\*\s*(.+)/) || [])[1];
  const slides = [];
  const blocoSlides = corpo.split(/\*\*(?:Slides|Cenas):\*\*/)[1];
  if (blocoSlides) {
    for (const linha of blocoSlides.split('\n')) {
      if (/^##\s/.test(linha)) break;
      const s = linha.match(/^\s*\d+\.\s+(.+)/);
      if (s) slides.push(s[1].trim());
    }
  }
  const pedidos = (corpo.split(/^## Pedidos de ajuste\s*$/m)[1] || '').split(/^## /m)[0];
  const ajuste = pedidos.split('\n').some((l) => /^\s*-\s+\S/.test(l) && !/\[feito\]|\(feito\)|^\s*-\s*\(nenhum\)/i.test(l));
  const precisa = /Precisa de você:/i.test(pedidos);
  return { topo, gancho: gancho ? tirarAspas(gancho) : '', slides, ajuste, precisa };
}

// ---------------------------------------------------------------- ler uma marca
function nomeDaMarca(marca) {
  const ficha = existsSync(join(MARCAS, marca, 'marca.md')) ? readFileSync(join(MARCAS, marca, 'marca.md'), 'utf8') : '';
  const n = ficha.match(/^nome:\s*(.+)$/m) || ficha.match(/^#\s+(.+)$/m);
  return n ? tirarAspas(n[1]).replace(/^Ficha da marca:\s*/i, '') : marca;
}
function lerMarca(marca) {
  const base = join(MARCAS, marca, 'quadro');
  const cards = [], problemas = [];
  const vistos = new Map();
  let maior = 0;
  const pastas = [...COLUNAS, 'arquivo'];
  for (const [i, pasta] of pastas.entries()) {
    const dir = join(base, pasta);
    if (!existsSync(dir)) { if (pasta !== 'arquivo') problemas.push(`falta a pasta quadro/${pasta}/`); continue; }
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.md') && x.toUpperCase() !== 'LEIA.MD')) {
      const { topo, gancho, slides, ajuste, precisa } = lerCard(join(dir, f));
      // Aviso de card movido: quando o Claude grava pela ponte com o computador (que não apaga arquivo), o card
      // antigo vira um aviso com "movido_para:". Aqui ele sai da coluna e vai para quadro/arquivo/.movidos/.
      if (topo.movido_para) {
        if (!soChecar) {
          const guarda = join(base, 'arquivo', '.movidos');
          mkdirSync(guarda, { recursive: true });
          renameSync(join(dir, f), join(guarda, `${pasta}--${f}`));
        }
        continue;
      }
      const numero = Number(topo.numero);
      if (!Number.isFinite(numero) || numero <= 0) { problemas.push(`${pasta}/${f}: sem "numero"`); continue; }
      maior = Math.max(maior, numero);
      if (vistos.has(numero)) problemas.push(`card #${numero} aparece duas vezes: ${vistos.get(numero)} e ${pasta}/${f}`);
      vistos.set(numero, `${pasta}/${f}`);
      if (pasta === 'arquivo') continue;
      if (!topo.titulo) problemas.push(`${pasta}/${f}: sem "titulo"`);
      if (i >= 1 && topo.pasta && !existsSync(join(MARCAS, marca, topo.pasta))) problemas.push(`card #${numero}: a pasta ${topo.pasta} não existe`);
      if (i >= 3 && !topo.capa) problemas.push(`card #${numero} está em ${pasta} sem "capa"`);
      cards.push({
        numero, coluna: i + 1, arquivo: `quadro/${pasta}/${f}`,
        titulo: topo.titulo || f, formato: topo.formato || '', canal: topo.canal || '', pilar: topo.pilar || '',
        funil: topo.funil || '', calor: topo.calor ? Number(topo.calor) || topo.calor : '', palavra: topo.palavra || '',
        prioridade: /^(sim|true)$/i.test(topo.prioridade || ''), ajuste, precisa,
        criado: topo.criado || '', postar_em: topo.postar_em || '', postado_em: topo.postado_em || '',
        pasta: topo.pasta || '', capa: topo.capa || '', gancho, slides,
      });
    }
  }
  return { marca, nome: nomeDaMarca(marca), cards, problemas, proximo: maior + 1 };
}

// ---------------------------------------------------------------- a página
function pagina({ titulo, dados, comFiltro }) {
  const json = JSON.stringify(dados).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="120">
<title>${titulo}</title>
<style>
  :root { --fundo:#F2F2F7; --coluna:#E9E9EF; --card:#FFF; --texto:#1C1C1E; --mudo:#6E6E73;
    --c1:#8E8E93; --c2:#FF9500; --c3:#007AFF; --c4:#AF52DE; --c5:#34C759; }
  * { box-sizing:border-box; } html,body { margin:0; }
  body { background:var(--fundo); color:var(--texto); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,Arial,sans-serif; -webkit-font-smoothing:antialiased; }
  header { padding:28px 24px 4px; }
  .rotulo { font-size:13px; font-weight:600; color:var(--mudo); text-transform:uppercase; letter-spacing:.04em; }
  h1 { font-size:34px; line-height:1.1; font-weight:700; letter-spacing:-.02em; margin:4px 0 0; }
  .sub { color:var(--mudo); font-size:15px; margin-top:6px; }
  .linha { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; }
  .pilula { display:inline-flex; align-items:center; gap:6px; background:var(--card); border-radius:999px; padding:6px 12px; font-size:13px; font-weight:500; box-shadow:0 1px 2px rgba(0,0,0,.06); border:0; cursor:default; color:inherit; font-family:inherit; }
  button.pilula { cursor:pointer; } button.pilula.ativa { background:var(--texto); color:#fff; }
  .ponto { width:8px; height:8px; border-radius:50%; flex:none; }
  main { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(270px,1fr); gap:14px; padding:16px 24px 32px; overflow-x:auto; align-items:start; }
  .coluna { background:var(--coluna); border-radius:20px; padding:10px; }
  .coluna h2 { display:flex; align-items:center; gap:8px; font-size:15px; font-weight:600; margin:6px 6px 12px; }
  .conta { margin-left:auto; font-size:12px; font-weight:600; color:var(--mudo); background:var(--card); border-radius:999px; padding:2px 9px; }
  .card { background:var(--card); border-radius:16px; padding:14px; margin-bottom:10px; box-shadow:0 1px 2px rgba(0,0,0,.05),0 6px 16px rgba(0,0,0,.04); }
  .card.prioridade { box-shadow:0 0 0 2px var(--c2),0 6px 16px rgba(0,0,0,.04); }
  .card.precisa { box-shadow:0 0 0 2px #C4281C,0 6px 16px rgba(0,0,0,.04); }
  .capa { display:block; width:100%; aspect-ratio:4/5; object-fit:cover; border-radius:10px; margin-bottom:10px; background:var(--fundo); }
  .topo { display:flex; align-items:center; gap:6px; font-size:12px; color:var(--mudo); }
  .num { font-weight:700; color:var(--texto); }
  .marca { font-weight:700; text-transform:uppercase; letter-spacing:.04em; font-size:11px; color:#3C0A6D; }
  .titulo { font-size:15px; font-weight:600; line-height:1.3; margin:6px 0 4px; }
  .gancho { font-size:13px; line-height:1.4; color:var(--mudo); margin:0; }
  .etiquetas { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
  .etq { font-size:11px; font-weight:600; border-radius:999px; padding:3px 8px; background:var(--fundo); color:#3A3A3C; }
  .etq.calor { background:#FFF0E0; color:#B25000; } .etq.palavra { background:#E8F1FF; color:#0040DD; }
  .etq.ajuste, .etq.precisa { background:#FFE9E7; color:#C4281C; } .etq.pilar { background:#EFE7FA; color:#3C0A6D; }
  details { margin-top:10px; font-size:13px; } summary { cursor:pointer; color:var(--c3); font-weight:500; }
  details ol { margin:8px 0 0; padding-left:20px; } details li { margin:3px 0; }
  .pasta { margin-top:8px; font:11px/1.4 ui-monospace,Consolas,monospace; color:var(--mudo); word-break:break-all; }
  .vazio { text-align:center; color:var(--mudo); font-size:13px; padding:20px 8px; }
  .alerta { margin:12px 24px 0; padding:10px 14px; border-radius:12px; background:#FFF4E5; color:#8A4B00; font-size:13px; line-height:1.5; }
  footer { color:var(--mudo); font-size:12px; line-height:1.5; padding:0 24px 32px; max-width:820px; }
  @media (max-width:720px) { main { grid-auto-flow:row; grid-auto-columns:auto; } h1 { font-size:28px; } }
</style>
</head>
<body>
<header>
  <div class="rotulo">Estúdio de posts</div>
  <h1>${titulo}</h1>
  <div class="sub" id="sub"></div>
  ${comFiltro ? '<div class="linha" id="filtro"></div>' : ''}
  <div class="linha" id="resumo"></div>
</header>
<div id="alertas"></div>
<main id="quadro"></main>
<footer>
  As colunas são as pastas de <b>quadro/</b> de cada marca. Para aprovar: mova o arquivo do card para <b>3-aprovado-fazer-arte</b>
  ou escreva no Claude <b>"aprovo o card 12 da idz"</b>. Esta página se recarrega a cada 2 minutos; quem a refaz é
  <b>node nucleo/ferramentas/quadro.mjs</b> (o Claude roda depois de mexer em qualquer card).
</footer>
<script>
const DADOS = ${json};
const COLUNAS = [
  { n:1, nome:'1. Ideias', cor:'var(--c1)' }, { n:2, nome:'2. Texto para aprovar', cor:'var(--c2)' },
  { n:3, nome:'3. Aprovado, fazer arte', cor:'var(--c3)' }, { n:4, nome:'4. Pronto para postar', cor:'var(--c4)' },
  { n:5, nome:'5. Postado', cor:'var(--c5)' },
];
const FORMATOS = { 'carrossel':'Carrossel', 'post-unico':'Post único', 'reels':'Reels', 'linkedin':'LinkedIn', 'documento':'Documento', 'so-foto':'Só foto' };
const MAX_POSTADOS = 12;
let filtro = 'todas';
const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const dataCurta = (iso) => { const p = String(iso || '').split(/[-\\s]/); return p.length >= 3 ? p[2] + '/' + p[1] : ''; };
function cardHTML(c) {
  const e = [];
  if (c.formato) e.push('<span class="etq">' + esc(FORMATOS[c.formato] || c.formato) + (c.canal ? ' · ' + esc(c.canal) : '') + '</span>');
  if (c.pilar) e.push('<span class="etq pilar">' + esc(c.pilar) + (c.funil ? ' · ' + esc(c.funil) : '') + '</span>');
  if (c.calor) e.push('<span class="etq calor">calor ' + esc(c.calor) + '</span>');
  if (c.palavra) e.push('<span class="etq palavra">Comenta ' + esc(c.palavra) + '</span>');
  if (c.precisa) e.push('<span class="etq precisa">precisa de você</span>');
  else if (c.ajuste) e.push('<span class="etq ajuste">ajuste pedido</span>');
  let quando = '';
  if (c.postado_em) quando = 'postado ' + dataCurta(c.postado_em);
  else if (c.postar_em) quando = 'postar ' + dataCurta(c.postar_em);
  else if (c.criado) quando = 'criado ' + dataCurta(c.criado);
  const slides = (c.slides || []).length ? '<details><summary>Ver slides</summary><ol>' + c.slides.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol></details>' : '';
  return '<article class="card' + (c.precisa ? ' precisa' : c.prioridade ? ' prioridade' : '') + '">' +
    (c.capa ? '<img class="capa" src="' + esc(c.raiz + c.capa) + '" alt="" loading="lazy">' : '') +
    '<div class="topo">' + (DADOS.multimarca ? '<span class="marca">' + esc(c.nomeMarca) + '</span>' : '') +
    '<span class="num">#' + esc(c.numero) + '</span>' + (quando ? '<span>· ' + esc(quando) + '</span>' : '') + '</div>' +
    '<div class="titulo">' + esc(c.titulo) + '</div>' + (c.gancho ? '<p class="gancho">' + esc(c.gancho) + '</p>' : '') +
    (e.length ? '<div class="etiquetas">' + e.join('') + '</div>' : '') + slides +
    (c.pasta ? '<div class="pasta">' + esc((DADOS.multimarca ? 'marcas/' + c.marca + '/' : '') + c.pasta) + '</div>' : '') + '</article>';
}
function ordenar(lista, n) {
  const l = lista.slice();
  if (n === 1) return l.sort((a, b) => (b.prioridade ? 1 : 0) - (a.prioridade ? 1 : 0) || (Number(b.calor) || 0) - (Number(a.calor) || 0));
  if (n === 5) return l.sort((a, b) => String(b.postado_em || b.criado).localeCompare(String(a.postado_em || a.criado))).slice(0, MAX_POSTADOS);
  return l.sort((a, b) => String(a.postar_em || a.criado).localeCompare(String(b.postar_em || b.criado)));
}
function desenhar() {
  const todas = DADOS.marcas.flatMap((m) => m.cards.map((c) => ({ ...c, marca: m.marca, nomeMarca: m.nome, raiz: DADOS.multimarca ? 'marcas/' + m.marca + '/' : '' })));
  const cards = filtro === 'todas' ? todas : todas.filter((c) => c.marca === filtro);
  document.getElementById('sub').textContent = 'Atualizado em ' + DADOS.atualizado;
  const f = document.getElementById('filtro');
  if (f) {
    f.innerHTML = [['todas', 'Todas as marcas']].concat(DADOS.marcas.map((m) => [m.marca, m.nome])).map(([id, nome]) =>
      '<button class="pilula' + (filtro === id ? ' ativa' : '') + '" data-id="' + esc(id) + '">' + esc(nome) + '</button>').join('');
    f.querySelectorAll('button').forEach((b) => b.onclick = () => { filtro = b.dataset.id; try { localStorage.setItem('filtro', filtro); } catch (e) {} desenhar(); });
  }
  document.getElementById('resumo').innerHTML = COLUNAS.map((col) => '<span class="pilula"><span class="ponto" style="background:' + col.cor + '"></span>' +
    esc(col.nome) + ': ' + cards.filter((c) => c.coluna === col.n).length + '</span>').join('');
  const probs = DADOS.marcas.filter((m) => filtro === 'todas' || m.marca === filtro).flatMap((m) => m.problemas.map((p) => m.nome + ': ' + p));
  document.getElementById('alertas').innerHTML = probs.length ? '<div class="alerta"><b>Conferir no quadro:</b><br>' + probs.map(esc).join('<br>') + '</div>' : '';
  document.getElementById('quadro').innerHTML = COLUNAS.map((col) => {
    const daColuna = cards.filter((c) => c.coluna === col.n), vis = ordenar(daColuna, col.n);
    const corpo = vis.length ? vis.map(cardHTML).join('') : '<div class="vazio">Nada aqui por enquanto</div>';
    const resto = daColuna.length - vis.length;
    return '<section class="coluna"><h2><span class="ponto" style="background:' + col.cor + '"></span>' + esc(col.nome) +
      '<span class="conta">' + daColuna.length + '</span></h2>' + corpo + (resto > 0 ? '<div class="vazio">e mais ' + resto + ' na pasta</div>' : '') + '</section>';
  }).join('');
}
try { const salvo = localStorage.getItem('filtro'); if (salvo && DADOS.marcas.some((m) => m.marca === salvo)) filtro = salvo; } catch (e) {}
desenhar();
</script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- rodar
const agora = new Date();
const carimbo = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
const todas = listarMarcas();
if (marcaPedida && !todas.includes(marcaPedida)) {
  console.error(`Não achei a marca "${marcaPedida}". Marcas: ${todas.join(', ') || '(nenhuma)'}`);
  process.exit(1);
}

if (proximo) {
  if (!marcaPedida) { console.error('Uso: node nucleo/ferramentas/quadro.mjs <marca> --proximo'); process.exit(1); }
  console.log(lerMarca(marcaPedida).proximo);
  process.exit(0);
}

const lidas = todas.map(lerMarca);
let totalProblemas = 0;
for (const m of lidas) {
  if (marcaPedida && m.marca !== marcaPedida) continue;
  totalProblemas += m.problemas.length;
  const porColuna = [1, 2, 3, 4, 5].map((n) => m.cards.filter((c) => c.coluna === n).length).join(' · ');
  console.log(`${m.marca}: ${m.cards.length} cards (colunas 1 a 5: ${porColuna}); próximo número: ${m.proximo}`);
  for (const p of m.problemas) console.log(`  CONFERIR: ${p}`);
  if (!soChecar) {
    writeFileSync(join(MARCAS, m.marca, 'quadro.html'),
      pagina({ titulo: `Quadro: ${m.nome}`, comFiltro: false, dados: { multimarca: false, atualizado: carimbo, marcas: [m] } }));
  }
}
if (!soChecar) {
  writeFileSync(join(ESTUDIO, 'painel.html'),
    pagina({ titulo: 'Painel de conteúdo', comFiltro: true, dados: { multimarca: true, atualizado: carimbo, marcas: lidas } }));
  console.log(`painel.html e quadro.html refeitos (${carimbo}).`);
}
process.exit(totalProblemas && soChecar ? 2 : 0);
