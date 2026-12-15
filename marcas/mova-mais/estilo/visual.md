# O visual do Espaço Mova Mais

**Status: ficha PROVISÓRIA (2026-12-15).** Feita das 5 peças de exemplo do KV de abril/2026 (`estilo/referencias/ref-01` a `ref-05`, recortadas das páginas 6 e 7 do KV) e da identidade oficial. Falta medir o perfil do Instagram (print que a Thaís vai mandar) e confirmar com ela.

## Em uma frase

Fundo verde (ou gelo, ou foto escura) com uma curva de onda suave, títulos em serifa itálica em dois pesos (leve e forte), texto de apoio em Mulish, caixas de destaque (verde escuro quadrada, verde médio arredondada), barra vertical fina ao lado do texto e o logo pequeno e centralizado embaixo.

## A capa-base

A **ref-01** (verde com foto): foto real do estúdio à direita, cortada pela borda; à esquerda, de cima para baixo, uma frase leve em itálico ("Seu corpo fala"), a frase forte em itálico negrito ("o tempo todo."), uma frase em itálico com barra vertical escura, um texto de apoio em Mulish branco com negrito; logo claro centralizado embaixo; curva de onda mais clara cruzando o fundo.

## Cada referência

| Ref | O que é | O que se tira |
| --- | --- | --- |
| 01 verde com foto | Capa de conceito | A estrutura da capa-base, a dupla leve e forte, a barra vertical, a onda |
| 02 foto escura | Espaço do estúdio com véu escuro | Fundo escuro com véu; frase leve + forte em branco; caixa verde arredondada "Cada detalhe com intenção"; logo claro |
| 03 gelo, palavra grande | Conceito com palavra gigante | Fundo gelo #F1F1F1; palavra grande em degradê de verde (claro para escuro); texto de apoio alinhado à direita com barra vertical verde; texto em arco |
| 04 Raquel | Cartão de pessoa | Fundo verde com faixa verde clara à direita; nome em serifa itálica negrito branca; caixa verde escura quadrada com sombra; nome em contorno gigante ao fundo; logo no alto à esquerda |
| 05 Talyta | Cartão de pessoa | O mesmo sistema da 04 |

## O padrão comum

- Margem esquerda do texto: 10% da largura (107 px em 1080).
- Dois pesos de serifa no mesmo bloco: leve itálico (regular) e forte itálico (negrito); a palavra de destaque em negrito.
- Texto corrido em Mulish (regular e negrito), branco sobre verde ou escuro, verde escuro sobre gelo.
- Caixas: verde escuro #33402C com sombra suave e cantos de 6 px (peça de destaque, texto em serifa branca); verde médio #93A16E com cantos arredondados de 18 px (frase de destaque em itálico).
- Barra vertical fina de 7 px ao lado de um texto de apoio (escura sobre verde e gelo, verde sobre fundo escuro).
- Curva de onda larga, mais clara que o fundo, cruzando o slide e cortada pela borda.
- Logo pequeno e centralizado embaixo (claro sobre verde e escuro, escuro sobre gelo). Nos cartões de pessoa, no alto à esquerda.
- Foto real da equipe ou do espaço, recortada pela borda, com gradiente escuro embaixo para o logo.

## Tipografia

- Títulos: Droid Serif (oficial). **Aqui usamos a Noto Serif**, sucessora quase idêntica, porque a Droid Serif não está nos pacotes disponíveis. Pesos 400 itálico (leve) e 700 itálico (forte); 800 para palavra gigante.
- Texto: Mulish 400, 600 e 700.

## Cores medidas (do KV)

#33402C (verde escuro, caixas e texto), #93A16E (verde principal), #A7B67F (verde claro, onda e faixas), #818D61 (verde médio, borda do degradê), #F1F1F1 (gelo), #FFFFFF.

## Profundidade, luz e acabamento

Plano único, chapado, sem desfoque, sem brilho. Sombra só nas caixas escuras (suave, para baixo). Foto com gradiente escuro embaixo. Sem grão, sem meio-tom.

## O que NÃO aparece

Selo com cursor, janela, notificação, trilho, textura de grão, brilho, vidro, mascote, emoji, elementos voando, mais de três níveis de tamanho de texto, preço, antes e depois.

## Continuidade e sequência

Cards separados (não infinito). Fundos alternam entre verde, gelo e escuro com intenção e o último slide volta ao verde da capa.

## A ficha em código

`design/modelo/estilo.css` (fontes locais em `design/modelo/fontes/`, peças `.mm-*`, tons `tom-claro` e `tom-escuro`). Cada post em `design/modelo/conteudos/<slug>.js`. Prévia em HTML: `node design/previa-html/montar.mjs <slug>`.

## Pendente de confirmação

- Medir o print do perfil do Instagram e ajustar a ficha.
- Foto na capa (as referências todas têm foto real); escolher no Drive.
- Trocar a Noto Serif pela Droid Serif oficial, se a Thaís tiver o arquivo.
