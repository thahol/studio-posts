// Post 01 do planejamento de dezembro: "Quando o cuidado vira medo". Carrossel de 4 páginas, copy aprovada pela Thaís
// (marcas/mova-mais/conteudos/2026-12-planejamento-editorial.md). A arte não muda uma palavra do texto.
// ESTILO EDITORIAL ELEGANTE (2026-12-16): tipografia + circulos finos, sem caixas. Antes: KV de abril/2026 (ref-01 verde com texto serifado em itálico, ref-03 fundo gelo, ref-04 caixa verde escura
// de destaque, ref-02 fundo escuro) + a curva de onda dos fundos do KV. Sem foto neste primeiro teste: o carrossel é
// só texto na copy; a foto entra quando a Thaís escolher uma no Drive.
const LOGO_CLARO = 'logo-claro-sobre-fundo-escuro.svg';
const LOGO_ESCURO = 'logo-escuro-sobre-fundo-claro.svg';

// A curva de onda (a marca do KV): um traço grosso e suave que cruza o slide, cortado pela borda. d = o caminho.
const onda = (cor, op, d, larg = 64) => ({
  tipo: 'bloco', camada: 'atras', nome: 'onda', x: 0, y: 0, w: 1080, h: 1350,
  html: `<svg class="mm-onda" width="1080" height="1350" viewBox="0 0 1080 1350"><path d="${d}" fill="none" stroke="${cor}" stroke-opacity="${op}" stroke-width="${larg}" stroke-linecap="round"/></svg>`,
});
// Foto de IA em sangria total, atras do texto (geradas pela Thais com os prompts de design/imagens/prompts/).
const foto = (arq) => ({ tipo: 'imagem', arq: '../imagens/ia/' + arq, camada: 'atras', nome: 'foto', x: 0, y: 0, w: 1080, h: 1350 });
const logo = (arq) => ({ tipo: 'imagem', arq, x: 430, y: 1215, w: 220 });
// Logo no canto de baixo a esquerda (alinhado a margem de 80), para nao cair em cima do objeto da foto.
const logoCanto = (arq) => ({ tipo: 'imagem', arq, x: 80, y: 1225, w: 190 });
// Circulos de traco fino, grandes e cortados pela borda (Matriori, Luana Dutra). cs = [[cx, cy, r], ...]
const circulos = (cor, op, cs) => ({
  tipo: 'bloco', camada: 'atras', nome: 'circulos', x: 0, y: 0, w: 1080, h: 1350,
  html: `<svg class="mm-circulos" width="1080" height="1350" viewBox="0 0 1080 1350">${cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${cor}" stroke-opacity="${op}" stroke-width="2"/>`).join('')}</svg>`,
});
const cab = (n, extra = '') => ({ tipo: 'bloco', classe: 'mm-mic' + extra, x: 80, y: 80, w: 920, html: `<span>@espacomovamais</span><span>${n} / 4</span>` });
const cabEsq = (n) => ({ tipo: 'bloco', classe: 'mm-mic mm-mic-esq mm-sobre-foto', x: 80, y: 80, w: 920, html: `<span>@espacomovamais</span><span>${n} / 4</span>` });
// MARCA DISCRETA v3: bolinha verde com o simbolo + @ (topo esquerdo); pagina no canto de baixo a direita.
const marca = () => [
  { tipo: 'bloco', classe: 'mm-dot', nome: 'bolinha', x: 80, y: 80, w: 96, h: 96, html: '' },
  { tipo: 'imagem', arq: 'simbolo-claro.png', x: 96, y: 115, w: 64 },
  { tipo: 'bloco', classe: 'mm-mic', x: 198, y: 111, w: 600, html: '<span>@espacomovamais</span>' },
];
const pag = (n, seta = '') => ({ tipo: 'bloco', classe: 'mm-pg' + (seta ? ' mm-pg-claro' : ''), x: 700, y: 1236, w: 300, html: seta ? `${n} / 4 <svg width="40" height="16" viewBox="0 0 40 16" style="margin-left:14px;vertical-align:middle"><path d="M1 8h36M30 1.5L37 8l-7 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : `${n} / 4` });
const bloco = (classe, html, x, y, w, extra = {}) => ({ tipo: 'bloco', classe, html, x, y, w, ...extra });

window.CARROSSEL = {
  nome: '2026-12-15-quando-o-cuidado-vira-medo',
  palavra: 'CUIDADO',
  legenda: [
    'Recebo muitos pacientes que ainda seguem orientações que receberam há cinco, dez ou até vinte anos, sem nunca terem sido reavaliados em relação a essas restrições.',
    'Nesse intervalo, muita coisa pode ter mudado: os sintomas, a rotina, a capacidade física e até mesmo a compreensão que temos atualmente sobre determinadas condições.',
    'Existem situações em que adaptar uma atividade é necessário, mas isso não significa que essa adaptação precise ser definitiva.',
    'Parte do meu trabalho como fisioterapeuta é entender quais atividades o paciente deixou de realizar, por que deixou de realizá-las e o que podemos fazer para recuperá-las.',
  ].join('\n\n'),
  slides: [
    // 1. CAPA EXPRESSIVA: "passou," monumental, faixa de contraste em "carregar peso.", foto de detalhe embaixo.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        foto('post01-capa-bola-pilates-tratada.png'),
        ...marca(),
        bloco('mm-ap mm-sobre-foto', 'Há alguns anos, você teve uma crise de dor lombar e recebeu a orientação de evitar carregar peso enquanto estivesse com dor.', 80, 205, 900, { css: 'font-size:28px' }),
        bloco('mm-h', 'A crise', 80, 305, 600, { css: 'font-size:66px' }),
        bloco('mm-h', 'passou,', 80, 352, 980, { css: 'font-size:160px;line-height:1' }),
        bloco('mm-ap mm-sobre-foto', 'mas até hoje você evita', 80, 527, 700, { css: 'font-size:34px' }),
        bloco('mm-h', '<span class="mm-faixa">carregar peso.</span>', 80, 598, 980, { css: 'font-size:84px' }),
        pag(1, true),
      ],
    },
    // 2. LEITURA: off-white quente, lista numerada, a conclusao e o destaque da pagina.
    {
      tipo: 'capa-editorial', tom: 'creme',
      elementos: [
        ...marca(),
        circulos('#33402c', 0.16, [[1010, 1180, 480]]),
        bloco('mm-h', 'Talvez você também tenha recebido <i>outras orientações</i> ao longo da vida:', 80, 235, 920, { css: 'font-size:46px' }),
        bloco('mm-num', '<p><b>01</b><span>Mantenha a coluna reta ao se abaixar.</span></p><p><b>02</b><span>Evite exercícios de impacto.</span></p><p><b>03</b><span>Procure o Pilates por ser uma atividade sem impacto.</span></p>', 80, 440, 920, { css: 'font-size:34px' }),
        bloco('mm-h', 'Adaptações necessárias enquanto você sente dor não precisam e nem devem ser mantidas <i>pelo resto da vida.</i>', 80, 850, 920, { css: 'font-size:62px' }),
        pag(2),
      ],
    },
    // 3. CLIMAX: manifesto centralizado, "tratamento." monumental.
    {
      tipo: 'capa-editorial', tom: 'salvia',
      elementos: [
        ...marca(),
        circulos('#2e3a28', 0.3, [[540, 770, 400], [540, 770, 540]]),
        bloco('mm-h mm-centro', 'Inclusive, os movimentos que você precisou evitar durante uma crise podem fazer parte do', 130, 410, 820, { css: 'font-size:44px' }),
        bloco('mm-h mm-centro', '<i>tratamento.</i>', 40, 610, 1000, { css: 'font-size:168px;line-height:1' }),
        bloco('mm-ap mm-centro', 'Conforme os sintomas melhoram e a sua capacidade física aumenta, essas orientações também precisam ser <b>reavaliadas.</b>', 160, 930, 760, { css: 'font-size:32px' }),
        pag(3),
      ],
    },
    // 4. FECHO: foto do magic circle no alto, frase com variacao de escala.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        { ...foto('post01-fecho-magic-circle.png'), w: 1188, h: 1485 },
        ...marca(),
        bloco('mm-ap mm-sobre-foto', 'Se hoje você tem dificuldade para carregar peso, se abaixar ou realizar alguma atividade física,', 80, 745, 760, { css: 'font-size:30px' }),
        bloco('mm-h mm-sobre-foto', 'podemos trabalhar', 80, 835, 920, { css: 'font-size:58px' }),
        bloco('mm-h mm-sobre-foto', '<i>justamente essas dificuldades</i>', 90, 900, 960, { css: 'font-size:88px;line-height:1.02' }),
        bloco('mm-h mm-sobre-foto', 'durante a fisioterapia.', 80, 1100, 920, { css: 'font-size:58px' }),
        pag(4),
      ],
    },
  ],
};
