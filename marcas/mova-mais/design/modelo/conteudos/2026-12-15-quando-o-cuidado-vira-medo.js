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
    // 1. A CAPA EDITORIAL (foto de detalhe na metade de baixo quando chegar; metade de cima reservada ao texto).
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        foto('post01-capa-bola-pilates-tratada.png'),
        cab(1, ' mm-sobre-foto'),
        bloco('mm-ap mm-sobre-foto', 'Há alguns anos, você teve uma crise de dor lombar, foi ao médico e recebeu a orientação de evitar carregar peso enquanto estivesse com dor.', 80, 170, 780, { css: 'font-size:31px' }),
        bloco('mm-h mm-sobre-foto', 'A crise passou, mas<br>até hoje você evita<br><i>carregar peso.</i>', 80, 345, 920, { css: 'font-size:96px' }),
        logoCanto(LOGO_ESCURO),
      ],
    },
    // 2. B PAGINA TEXTUAL (claro, so tipografia): contexto e lista com fios finos.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        cab(2),
        circulos('#33402c', 0.2, [[1000, 1000, 520]]),
        bloco('mm-h', 'Talvez você também tenha recebido <i>outras orientações</i> ao longo da vida:', 80, 165, 920, { css: 'font-size:64px' }),
        bloco('mm-fio', '<p>Mantenha a coluna reta ao se abaixar.</p><p>Evite exercícios de impacto.</p><p>Procure o Pilates por ser uma atividade sem impacto.</p>', 80, 470, 920, { css: 'font-size:36px' }),
        bloco('mm-h', 'Adaptações necessárias enquanto você sente dor não precisam e nem devem ser mantidas <i>pelo resto da vida.</i>', 80, 880, 920, { css: 'font-size:44px' }),
      ],
    },
    // 3. D MANIFESTO TIPOGRAFICO (sálvia, sem foto): a pausa que vira a narrativa. Frase grande no topo, apoio embaixo.
    {
      tipo: 'capa-editorial', tom: 'salvia',
      elementos: [
        cab(3),
        circulos('#2e3a28', 0.3, [[120, 1100, 520], [1000, 300, 440]]),
        bloco('mm-h', 'Inclusive, os movimentos<br>que você precisou evitar<br>durante uma crise podem<br>fazer parte do <i>tratamento.</i>', 80, 190, 920, { css: 'font-size:72px' }),
        bloco('mm-ap', 'Conforme os sintomas melhoram e a sua capacidade física aumenta, essas orientações também precisam ser <b>reavaliadas.</b>', 80, 930, 780, { css: 'font-size:32px' }),
      ],
    },
    // 4. F ENCERRAMENTO (fundo da capa; still life no alto quando chegar; texto na metade de baixo, composição invertida).
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        foto('post01-fecho-magic-circle.png'),
        cabEsq(4),
        bloco('mm-ap mm-sobre-foto', 'Se hoje você tem dificuldade para carregar peso, se abaixar ou realizar alguma atividade física,', 80, 690, 800, { css: 'font-size:31px' }),
        bloco('mm-h mm-sobre-foto', 'podemos trabalhar<br><i>justamente essas</i><br><i>dificuldades</i> durante<br>a fisioterapia.', 90, 790, 920, { css: 'font-size:70px' }),
        logoCanto(LOGO_ESCURO),
      ],
    },
  ],
};
