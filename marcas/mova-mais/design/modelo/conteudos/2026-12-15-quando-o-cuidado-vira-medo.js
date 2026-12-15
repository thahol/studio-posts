// Post 01 do planejamento de dezembro: "Quando o cuidado vira medo". Carrossel de 4 páginas, copy aprovada pela Thaís
// (marcas/mova-mais/conteudos/2026-12-planejamento-editorial.md). A arte não muda uma palavra do texto.
// Estilo: KV de abril/2026 (ref-01 verde com texto serifado em itálico, ref-03 fundo gelo, ref-04 caixa verde escura
// de destaque, ref-02 fundo escuro) + a curva de onda dos fundos do KV. Sem foto neste primeiro teste: o carrossel é
// só texto na copy; a foto entra quando a Thaís escolher uma no Drive.
const LOGO_CLARO = 'logo-claro-sobre-fundo-escuro.svg';
const LOGO_ESCURO = 'logo-escuro-sobre-fundo-claro.svg';

// A curva de onda (a marca do KV): um traço grosso e suave que cruza o slide, cortado pela borda. d = o caminho.
const onda = (cor, op, d, larg = 64) => ({
  tipo: 'bloco', camada: 'atras', nome: 'onda', x: 0, y: 0, w: 1080, h: 1350,
  html: `<svg class="mm-onda" width="1080" height="1350" viewBox="0 0 1080 1350"><path d="${d}" fill="none" stroke="${cor}" stroke-opacity="${op}" stroke-width="${larg}" stroke-linecap="round"/></svg>`,
});
const logo = (arq) => ({ tipo: 'imagem', arq, x: 390, y: 1170, w: 300 });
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
    // 1. CAPA, fundo verde (ref-01: verde + texto serifado em itálico, uma frase leve e outra forte). Eixo: tudo na
    // margem esquerda de 107 px (a medida das referências). A onda cruza por trás, como nos fundos do KV.
    {
      tipo: 'capa-editorial',
      elementos: [
        onda('#a7b67f', 0.55, 'M-80 1180 C 150 900, 420 1180, 640 860 S 1000 380, 1180 560', 70),
        bloco('mm-serif-leve', 'Há alguns anos, você teve uma crise de dor lombar, foi ao médico e recebeu a orientação de evitar carregar peso enquanto estivesse com dor.', 107, 250, 866, { css: 'font-size:50px' }),
        bloco('mm-serif-forte mm-barra', 'A crise passou, mas<br>até hoje você evita<br>carregar peso.', 107, 710, 866, { css: 'font-size:68px' }),
        logo(LOGO_CLARO),
      ],
    },
    // 2. Fundo gelo (ref-03). A lista na caixa verde escura com sombra (ref-04); a conclusão com a barra vertical (ref-01).
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        onda('#a7b67f', 0.28, 'M1180 1120 C 900 1260, 700 980, 420 1100 S -60 1000, -100 760', 70),
        bloco('mm-serif-forte', 'Talvez você também tenha recebido outras orientações ao longo da vida:', 107, 150, 866, { css: 'font-size:52px' }),
        bloco('mm-caixa-escura', '<ul class="mm-lista"><li>Mantenha a coluna reta ao se abaixar.</li><li>Evite exercícios de impacto.</li><li>Procure o Pilates por ser<br>uma atividade sem impacto.</li></ul>', 107, 410, 866, { css: 'font-size:38px' }),
        bloco('mm-texto mm-barra', 'Adaptações necessárias enquanto você sente dor não precisam e nem devem ser mantidas <b>pelo resto da vida.</b>', 107, 880, 866, { css: 'font-size:40px;color:#33402c' }),
        logo(LOGO_ESCURO),
      ],
    },
    // 3. Fundo escuro (ref-02). Texto branco: Mulish na ideia de apoio, serifa forte na ideia central.
    {
      tipo: 'capa-editorial', tom: 'escuro',
      elementos: [
        onda('#a7b67f', 0.2, 'M1180 220 C 900 120, 760 520, 520 480 S 120 300, -120 520', 70),
        bloco('mm-texto', 'Conforme os sintomas melhoram e a sua capacidade física aumenta, essas orientações também precisam ser <b>reavaliadas.</b>', 107, 270, 866, { css: 'font-size:44px;color:#fff' }),
        bloco('mm-serif-forte mm-barra-clara', 'Inclusive, os movimentos que você precisou evitar durante uma crise podem fazer parte<br>do seu tratamento.', 107, 650, 866, { css: 'font-size:56px;color:#fff' }),
        logo(LOGO_CLARO),
      ],
    },
    // 4. FECHO no fundo verde da capa (fecha onde abriu): a frase leve e a caixa escura de destaque (ref-04).
    {
      tipo: 'capa-editorial',
      elementos: [
        onda('#a7b67f', 0.5, 'M-80 1100 C 200 1280, 480 900, 720 1060 S 1040 760, 1180 900', 70),
        bloco('mm-serif-leve', 'Se hoje você tem dificuldade para carregar peso, se abaixar ou realizar alguma atividade física,', 107, 300, 866, { css: 'font-size:52px' }),
        bloco('mm-caixa-escura', '<b>podemos trabalhar<br>justamente essas dificuldades<br>durante a fisioterapia.</b>', 107, 640, 866, { css: 'font-size:50px;font-style:italic' }),
        logo(LOGO_CLARO),
      ],
    },
  ],
};
