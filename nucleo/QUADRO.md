# O quadro de conteúdo (regras para todas as marcas)

Cada marca tem o seu quadro em `marcas/<marca>/quadro/`. As colunas são pastas e cada post é um card (um arquivo `.md`). Mover o arquivo de pasta é mover o card de coluna. As páginas bonitas (`marcas/<marca>/quadro.html` e o `painel.html` com todas as marcas) são geradas pelo `nucleo/ferramentas/quadro.mjs` lendo as pastas: ninguém reescreve dado à mão.

| Pasta | Coluna | Quem põe o card aqui |
| --- | --- | --- |
| `1-ideias/` | Ideias | O radar (assuntos com calor 70+), a skill `pautas` (ideias do lote que sobraram) e a Thaís ("anota essa ideia para a idz: ...") |
| `2-texto-para-aprovar/` | Texto para aprovar | A skill `pautas` |
| `3-aprovado-fazer-arte/` | Aprovado, fazer arte | **A Thaís** ao aprovar (e, nas marcas com aprovação do cliente, depois do "cliente aprovou") |
| `4-pronto-para-postar/` | Pronto para postar | A skill `design-alto-padrao` (tarefa da arte) |
| `5-postado/` | Postado | Quem postou ("postei o card N") |
| `arquivo/` | (não aparece) | Cards descartados. Nada é apagado. |

## Aprovação

**A Thaís aprova no Trello** (ou no chat): veja `nucleo/TRELLO.md`, que diz qual lista do Trello corresponde a cada pasta e como sincronizar. A pasta acompanha o Trello; o `quadro.html` e o `painel.html` continuam existindo só como visão local, não são onde se aprova.

A ficha da marca diz quem aprova (`aprovacao:` em `marca.md`):

- `interna`: o "aprovo o card N" da Thaís move o card para a coluna 3.
- `cliente`: o "aprovo" da Thaís **não** move o card. Ele ganha `aprovado_interno: AAAA-MM-DD` e uma linha no histórico ("aprovado pela Thaís, aguardando o cliente"). Só "o cliente aprovou o card N" (ou a Thaís movendo o arquivo) leva para a coluna 3. Para mandar ao cliente: `posts/<slug>/legenda.md` e, se já existir arte de prévia, `posts/<slug>/conferir/previa.png`.

## O card

Nome do arquivo: `AAAA-MM-DD-assunto.md` (data de criação, assunto curto sem acento, com hífens). Ele fica na pasta da coluna, dentro da marca.

```markdown
---
numero: 12
marca: idz
titulo: "Marca não é logo: o que o seu cliente vê antes de comprar"
pilar: autoridade            # um dos pilares da marca.md
funil: topo                  # topo | meio | fundo
formato: carrossel           # carrossel | post-unico | so-foto | reels | linkedin
canal: instagram             # instagram | linkedin | ambos
objetivo: salvamento         # alcance | salvamento | comentario | lead | venda
calor: 87                    # nota do radar; vazio se a ideia não veio do radar
chamada: "Diagnóstico gratuito de 30 min (link na bio)"
palavra:                     # palavra do "Comenta PALAVRA"; vazio se a marca não usa ou o post não tem
material:                    # o que a palavra entrega; vazio se não tem
prioridade: nao              # sim | nao
criado: 2026-12-03
postar_em: 2026-12-05        # sugestão; quem decide é a Thaís
aprovado_interno:            # só nas marcas com aprovação do cliente
arte_aprovada:               # data em que a Thaís moveu para "5 · Pronto para postar" no Trello
trello:                      # endereço do card no Trello
trello_lido:                 # hora do último comentário do Trello já lido
postado_em:
link:
origem: "radar/2026-12-03.md#1"   # ou "lote 2026-W49", "ideia da Thaís"
pasta: posts/2026-12-03-marca-nao-e-logo/
capa:                        # posts/<slug>/arte/01.png, quando a arte existir
---

# Marca não é logo: o que o seu cliente vê antes de comprar

**Gancho:** "Seu cliente decide antes de falar com você"

**Resumo:** [2 linhas do que o post diz]

**Slides:**
1. Capa: ...
2. ...

## Pedidos de ajuste

(nenhum)

## Histórico

- 2026-12-03 08:06 · criado pela skill pautas (coluna 2)
```

Card de ideia (coluna 1) pode ter só o topo (`numero`, `marca`, `titulo`, `pilar`, `formato`, `calor`, `prioridade`, `criado`, `origem`), o gancho e o histórico.

## Regras

1. **Número:** por marca. `node nucleo/ferramentas/quadro.mjs <marca> --proximo` diz o próximo livre (ele olha todas as pastas, inclusive `arquivo/`).
2. **Mover é mover**, nunca copiar. O card fica numa pasta só.
3. **Todo movimento** ganha uma linha no histórico: `AAAA-MM-DD HH:MM · [o que aconteceu] (coluna N)`.
4. **Aprovar** só com a Thaís (e o cliente, quando a ficha manda). Nunca aprove sozinho.
5. **Postado** só quando alguém disser que postou.
6. **Nunca apague** card. Descartado vai para `arquivo/`, com o motivo no histórico.
7. **Pedido de ajuste pendente:** uma linha `- AAAA-MM-DD: o pedido` em `## Pedidos de ajuste`. Quando fizer, acrescente `[feito]` no fim da linha. Se a tarefa automática travar, a linha começa com `Precisa de você:` (o painel destaca em vermelho).
8. **Card movido sem poder apagar o antigo** (quando o Claude grava pela ponte com o computador, que não apaga arquivo): o arquivo antigo é reescrito como um aviso, só com `movido_para: quadro/<coluna>/<arquivo>.md` no topo. O `quadro.mjs` guarda esse aviso em `quadro/arquivo/.movidos/` na próxima vez que rodar. Nada se perde.
9. **Depois de criar, mover ou mudar qualquer card:** `node nucleo/ferramentas/quadro.mjs <marca>`. Ele refaz `marcas/<marca>/quadro.html` e o `painel.html` e avisa se achou problema (número repetido, card sem pasta, card pronto sem capa). Conserte o que ele apontar.
10. **Trello:** ligado para toda marca com `trello:` na ficha. As regras estão em `nucleo/TRELLO.md`. O que a Thaís fez no Trello vale mais que a pasta.
