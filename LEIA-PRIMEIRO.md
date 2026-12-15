# Estúdio de posts multimarca da IDZ

Núcleo de produção de posts para várias marcas (a IDZ e seus clientes): radar de assuntos, pautas na voz da marca, quadro de aprovação, arte em alto padrão com conferência e correção que vira regra.

Base: o sistema do curso "Posts automáticos com Claude", reaproveitado a partir de uma estrutura multimarca. Esta cópia não traz nenhuma marca pronta: só o núcleo e o esqueleto.

## O que tem aqui

```
CLAUDE.md                 instruções que o Claude segue nesta pasta
package.json              programas das ferramentas (npm install, uma vez)
nucleo/
  skills/                 nova-marca, voz-da-marca, radar, pautas, design-alto-padrao, rotina
  ferramentas/            exportar, conferir, rodar.mjs, quadro.mjs, so-foto etc.
  modelo/                 modelo de arte em camadas (cada marca recebe uma cópia)
  receitas/               instalar, tarefas agendadas, GitHub e celular
  guias/                  guias de correção, imagens e erros
  QUADRO.md, TRELLO.md    regras do quadro e das aprovações
marcas/
  _modelo/                esqueleto de uma marca nova
```

## Como começar

1. Abra esta pasta no Claude (com o repositório anexado) e escreva: `nova marca: <nome do cliente>`.
2. A skill `nova-marca` pede, uma pergunta por vez: a ficha (nicho, público, objetivo, pilares, ritmo), a identidade visual, a voz e as referências visuais.
3. Para instalar os programas das ferramentas, siga `nucleo/receitas/instalar.md`.

Pontos a revisar antes do primeiro cliente:
- as receitas citam Trello, Composio e Instagram: ajuste ao que a IDZ usa;
- o repositório `thahol/idz-artes` (artes com link público) ainda não existe: crie ou troque o nome nos arquivos.
