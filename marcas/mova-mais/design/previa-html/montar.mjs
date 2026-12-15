// Monta a prévia em HTML de um conteúdo (uma página só, fontes e logos embutidos) para afinar o estilo no navegador
// antes de exportar o PNG. Uso: node montar.mjs <slug>   (na pasta design/previa-html). Sai <slug>.html ao lado.
import fs from 'fs'; import path from 'path'; import vm from 'vm'; import { fileURLToPath } from 'url';
const aqui = path.dirname(fileURLToPath(import.meta.url));
const modelo = path.join(aqui, '..', 'modelo'); const imagens = path.join(aqui, '..', 'imagens');
const slug = process.argv[2]; if (!slug) { console.error('uso: node montar.mjs <slug>'); process.exit(1); }
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(modelo, 'conteudos', slug + '.js'), 'utf8').replace(/^const /gm, 'var '), ctx);
const C = ctx.window.CARROSSEL;
let css = fs.readFileSync(path.join(modelo, 'estilo.css'), 'utf8').replace(/url\('fontes\/([^']+)'\)/g, (_, f) =>
  `url('data:font/woff2;base64,${fs.readFileSync(path.join(modelo, 'fontes', f)).toString('base64')}')`);
const img = (arq) => `data:image/svg+xml;base64,${fs.readFileSync(path.join(imagens, arq)).toString('base64')}`;
const st = (o) => Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}:${typeof v === 'number' ? v + 'px' : v}`).join(';');
const el = (e) => {
  if (e.tipo === 'bloco') return `<div class="${e.classe || ''}" style="position:absolute;${st({ left: e.x, top: e.y, width: e.w, height: e.h })};${e.css || ''}">${e.html}</div>`;
  if (e.tipo === 'imagem') return `<img src="${img(e.arq)}" style="position:absolute;${st({ left: e.x, top: e.y, width: e.w })}" alt="">`;
  return '';
};
const slides = C.slides.map((s, i) => {
  const atras = (s.elementos || []).filter((e) => e.camada === 'atras').map(el).join('');
  const frente = (s.elementos || []).filter((e) => e.camada !== 'atras').map(el).join('');
  return `<section class="cartao"><div class="slide ed ${s.tom ? 'tom-' + s.tom : ''}"><div class="fundo"></div>${atras}${frente}</div><p class="num">${i + 1} / ${C.slides.length}</p></section>`;
}).join('\n');
const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Prévia ${C.nome}</title>
<meta name="claude:search" content="Prévia em HTML de um carrossel de Instagram 4:5 do Espaço Mova Mais, com quatro slides em verde, gelo e verde escuro, texto em serifa itálica e curva de onda. Serve para conferir o estilo antes de exportar os PNGs.">
<style>
${css}
body{margin:0;background:#1b1f17;color:#dfe6cf;font-family:'MM Sans',sans-serif}
.topo{padding:20px 24px 4px}.topo h1{margin:0;font-size:18px;font-weight:700}.topo p{margin:4px 0 0;font-size:13px;opacity:.75}
.trilho{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px 24px 32px}
.cartao{flex:0 0 auto;scroll-snap-align:start;width:calc(1080px * var(--k));min-width:0}
.cartao .slide{width:1080px;height:1350px;transform:scale(var(--k));transform-origin:0 0;position:relative;overflow:hidden;border-radius:6px;margin-bottom:calc(1350px * (var(--k) - 1))}
.cartao{height:auto}
.slide .fundo{position:absolute;inset:0;background:radial-gradient(circle at var(--ed-luz-x) var(--ed-luz-y),var(--ed-fundo-luz),var(--ed-fundo) 55%,var(--ed-fundo-borda))}
.num{margin:8px 0 0;font-size:12px;opacity:.6;text-align:center}
:root{--k:.42}@media(max-width:700px){:root{--k:.3}}@media(min-width:1500px){:root{--k:.55}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style></head><body>
<div class="topo"><h1>${C.nome}</h1><p>Prévia do estilo. Role para o lado para ver os ${C.slides.length} slides. Ficha provisória do KV de abril/2026.</p></div>
<div class="trilho">
${slides}
</div></body></html>`;
fs.writeFileSync(path.join(aqui, slug + '.html'), html); console.log('ok', slug + '.html', Math.round(html.length / 1024) + ' KB');
