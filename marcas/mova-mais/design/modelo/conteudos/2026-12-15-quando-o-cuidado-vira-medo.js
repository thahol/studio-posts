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
        foto('capa3-base.png'),
        // palavra-grafismo: "peso" tom sobre tom, sangrando pela borda, POR TRAS do corpo
        { tipo: 'bloco', camada: 'atras', nome: 'grafismo-peso', x: 0, y: 0, w: 1080, h: 1350, html: '<svg width="1080" height="1350" viewBox="0 0 1080 1350" style="overflow:hidden"><text x="290" y="1010" font-family="MM Serif" font-style="italic" font-weight="700" font-size="580" letter-spacing="-26" fill="#6f8052" fill-opacity=".5">peso</text></svg>' },
        bloco('mm-micro d', '01 / 04', 780, 80, 220, {}),
        // quadro de vidro verde que abraca pre-titulo + titulo (o corpo passa por cima da borda de baixo)
        { tipo: 'bloco', camada: 'atras', nome: 'painel-vidro', x: 80, y: 130, w: 920, h: 596, classe: 'mm-painel-vidro', html: '' },
        bloco('mm-apoio-c', 'Há anos, uma <b>crise de dor lombar</b> te orientou a<br><b>evitar carregar peso</b> enquanto houvesse dor.', 128, 176, 800, { css: 'font-size:32px;line-height:1.34;color:#eef2e4' }),
        bloco('mm-disp-c', 'A crise passou,<br>mas até hoje<br>você evita<br><i style="text-transform:none;font-size:104px;line-height:1;letter-spacing:-.02em;display:inline-block;margin-top:4px">carregar peso.</i>', 128, 288, 860, { css: 'font-size:84px;font-weight:700;text-transform:uppercase;letter-spacing:-.03em;line-height:.98;white-space:nowrap' }),
        { tipo: 'imagem', arq: '../imagens/ia/capa3-sujeito.png', x: 0, y: 0, w: 1080, h: 1350 },
        bloco('mm-assina v', '<span class="ic"><img src="../imagens/simbolo-claro.png"></span><span>@espacomovamais</span>', 620, 1218, 380, {}),
      ],
    },
    // 2. LEITURA (arquetipo B): intro curta, lista com numerais italicos sem divisorias, a frase final e o destaque.
    {
      tipo: 'capa-editorial', tom: 'creme',
      elementos: [
        bloco('mm-micro', 'Orientações', 80, 80, 400, {}),
        bloco('mm-micro d', '02 / 04', 780, 80, 220, {}),
        bloco('mm-disp', 'Talvez você também tenha<br>recebido <i>outras orientações</i><br>ao longo da vida:', 80, 190, 860, { css: 'font-size:54px;line-height:1.12' }),
        bloco('mm-num', '01', 80, 470, 110, {}),
        bloco('mm-lista', 'Mantenha a coluna reta<br>ao se abaixar.', 200, 478, 760, {}),
        bloco('mm-num', '02', 80, 590, 110, {}),
        bloco('mm-lista', 'Evite exercícios de impacto.', 200, 598, 760, {}),
        bloco('mm-num', '03', 80, 680, 110, {}),
        bloco('mm-lista', 'Procure o Pilates por ser uma<br>atividade sem impacto.', 200, 688, 760, {}),
        bloco('mm-disp', 'Adaptações necessárias enquanto você sente dor não precisam e nem devem ser mantidas <i>pelo resto da vida.</i>', 80, 830, 920, { css: 'font-size:62px;color:#33402c;line-height:1.1' }),
        bloco('mm-assina e', '<span class="ic"><img src="../imagens/simbolo-claro.png"></span><span>@espacomovamais</span>', 620, 1218, 380, {}),
      ],
    },
    // 3. REINTERPRETACAO (arquetipo D, manifesto): a frase inteira e o grafismo; um arco fino estrutural.
    {
      tipo: 'capa-editorial', tom: 'profundo',
      elementos: [
        { tipo: 'bloco', camada: 'atras', nome: 'grafismo-reavaliar', x: 0, y: 0, w: 1080, h: 1350, html: '<svg width="1080" height="1350" viewBox="0 0 1080 1350" style="overflow:hidden"><text x="50" y="880" font-family="MM Serif" font-style="italic" font-weight="700" font-size="190" letter-spacing="-6" fill="#cfd8bd" fill-opacity=".10">reavaliar</text></svg>' },
        bloco('mm-micro-c d', '03 / 04', 780, 80, 220, {}),
        bloco('mm-disp-c', 'Inclusive, os movimentos que você precisou evitar durante uma crise <i>podem fazer parte do tratamento.</i>', 80, 190, 920, { css: 'font-size:84px;line-height:1.05' }),
        bloco('mm-apoio-c', 'Conforme os sintomas melhoram e a sua capacidade física aumenta, essas orientações também precisam ser <b>reavaliadas.</b>', 540, 960, 460, {}),
        bloco('mm-assina c', '<span class="ic"><img src="../imagens/simbolo-escuro.png"></span><span>@espacomovamais</span>', 620, 1218, 380, {}),
      ],
    },
    // 4. ENCERRAMENTO (arquetipo F): still life assimetrico, frase em escala secundaria, assinatura.
    {
      tipo: 'capa-editorial', tom: 'claro',
      elementos: [
        { ...foto('post01-fecho-magic-circle.png'), w: 1188, h: 1485 },
        bloco('mm-micro', '04 / 04', 80, 1232, 220, { css: 'color:#26311f' }),
        bloco('mm-disp', 'Se hoje você tem dificuldade para carregar peso, se abaixar ou realizar alguma atividade física, podemos trabalhar <i>justamente essas dificuldades</i> durante a fisioterapia.', 80, 770, 880, { css: 'font-size:52px;color:#1f291a;line-height:1.1' }),
        bloco('mm-assina v', '<span class="ic"><img src="../imagens/simbolo-claro.png"></span><span>@espacomovamais</span>', 620, 1218, 380, {}),
      ],
    },
  ],
};
