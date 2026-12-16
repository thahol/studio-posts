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
// ASSINATURA v4 (parecer de refinamento): caixa-alta espacada, simbolo sem bolinha, posicao muda por tela.
const caps = (txt, x, y, w = 600, dir = false) => ({ tipo: 'bloco', classe: 'mm-caps' + (dir ? ' mm-dir' : ''), x, y, w, html: txt });
const simbolo = (arq, x, y, w = 60) => ({ tipo: 'imagem', arq, x, y, w });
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
    // 1. CAPA: a headline e uma unidade so (um recurso de enfase: o italico). Foto de detalhe embaixo.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        foto('post02-capa-base.png'),
        bloco('mm-ap', 'Há alguns anos, você teve uma crise de dor lombar, foi ao médico e recebeu a orientação de evitar carregar peso enquanto estivesse com dor.', 80, 80, 760, { css: 'font-size:26px;line-height:1.35;color:#1b2316;font-weight:600' }),
        bloco('mm-sans', 'A crise passou,<br>mas até hoje<br>você evita', 410, 300, 600, { css: 'font-size:54px;line-height:1.08;color:#f1f1f1' }),
        bloco('mm-serif-i', 'carregar', 410, 468, 600, { css: 'font-size:92px;line-height:1;color:#f1f1f1' }),
        bloco('mm-serif-i', 'peso.', 410, 515, 620, { css: 'font-size:250px;line-height:1;color:#dbe3cc' }),
        { tipo: 'imagem', arq: '../imagens/ia/post02-capa-sujeito.png', x: 0, y: 0, w: 1080, h: 1350 },
        bloco('mm-pilula', '@espacomovamais', 340, 1206, 400, {}),
      ],
    },
    // 2. LEITURA: contexto + lista com numeros grandes; a frase final e o destaque. Sem divisorias de tabela.
    {
      tipo: 'capa-editorial', tom: 'creme',
      elementos: [
        caps('@espacomovamais', 80, 84, 600),
        bloco('mm-ap', 'Há alguns anos, você teve uma crise de dor lombar, foi ao médico e recebeu a orientação de evitar carregar peso enquanto estivesse com dor.', 80, 190, 860, { css: 'font-size:28px' }),
        bloco('mm-h', 'Talvez você também tenha recebido <i>outras orientações</i> ao longo da vida:', 80, 345, 920, { css: 'font-size:46px' }),
        bloco('mm-grande', '01', 80, 525, 140, { css: 'font-size:66px' }),
        bloco('mm-ap', 'Mantenha a coluna reta ao se abaixar.', 230, 545, 770, { css: 'font-size:34px' }),
        bloco('mm-grande', '02', 80, 625, 140, { css: 'font-size:66px' }),
        bloco('mm-ap', 'Evite exercícios de impacto.', 230, 645, 770, { css: 'font-size:34px' }),
        bloco('mm-grande', '03', 80, 725, 140, { css: 'font-size:66px' }),
        bloco('mm-ap', 'Procure o Pilates por ser uma atividade sem impacto.', 230, 745, 770, { css: 'font-size:34px' }),
        bloco('mm-h', 'Adaptações necessárias enquanto você sente dor não precisam e nem devem ser mantidas <i>pelo resto da vida.</i>', 80, 905, 920, { css: 'font-size:58px' }),
        caps('02 / 04', 80, 1236, 300),
      ],
    },
    // 3. IMPACTO: verde profundo; a frase inteira ampliada como um bloco; um unico arco estrutural cortado pela borda.
    {
      tipo: 'capa-editorial', tom: 'profundo',
      elementos: [
        circulos('#b9c5a6', 0.38, [[1120, 330, 560]]),
        caps('03 / 04', 80, 84, 300),
        caps('@espacomovamais', 400, 84, 600, true),
        bloco('mm-h mm-claro', 'Inclusive, os movimentos que você precisou evitar durante uma crise podem fazer parte do <i>tratamento.</i>', 80, 250, 900, { css: 'font-size:86px' }),
        bloco('mm-ap', 'Conforme os sintomas melhoram e a sua capacidade física aumenta, essas orientações também precisam ser <b>reavaliadas.</b>', 80, 950, 700, { css: 'font-size:32px' }),
      ],
    },
    // 4. FECHO: foto do magic circle no alto; a frase e um bloco so; assinatura completa embaixo.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        { ...foto('post01-fecho-magic-circle.png'), w: 1188, h: 1485 },
        bloco('mm-h mm-sobre-foto', 'Se hoje você tem dificuldade para carregar peso, se abaixar ou realizar alguma atividade física, podemos trabalhar <i>justamente essas dificuldades</i> durante a fisioterapia.', 80, 805, 900, { css: 'font-size:52px;line-height:1.1' }),
        simbolo('simbolo-escuro.png', 80, 1240, 62),
        caps('Espaço Mova Mais', 160, 1238, 560),
        caps('04 / 04', 780, 1238, 220, true),
      ],
    },
  ],
};
