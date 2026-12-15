---
name: rotina
description: Check-up do automático e revisão da semana do estúdio de posts, marca por marca. Confere se as tarefas agendadas rodaram (radar, pautas, arte), o que está parado no quadro de cada marca, e faz a revisão da semana com os números dos posts publicados (curtidas, comentários, salvamentos, compartilhamentos, alcance), o que funcionou, as lições que se repetem, as fontes do radar e o ritmo. Use quando a Thaís perguntar "as tarefas rodaram?", "como está o quadro?", "revisão da semana", "o que funcionou essa semana na idz", "o que está parado", ou na tarefa semanal da revisão.
---

# Rotina: check-up e revisão da semana

## Check-up do automático (sempre que pedirem)

1. Liste as tarefas agendadas do estúdio (radar, pautas, arte, revisão): ativa ou pausada, última e próxima execução. Para as últimas execuções: rodou, foi pulada (e por quê) ou ficou esperando licença.
2. Para cada marca com `ativa: sim` em `marca.md`:
   - radar recente existe (`radar/` de hoje no diário, da semana no semanal)?
   - pautas: cards criados no período certo em `quadro/2-texto-para-aprovar/`?
   - cards em `quadro/4-pronto-para-postar/` novos? Algum com "Precisa de você"?
3. Rode `node nucleo/ferramentas/quadro.mjs --checar` e anote os problemas.
4. Acessos rápidos: o Chrome responde? O Instagram está logado (aba nova, olhe, feche)? Os conectores que as marcas usam (Composio, Trello, Magnific) respondem?
5. Mostre a tabela:

| Tarefa ou marca | Situação | Última vez | O que fazer |
| --- | --- | --- | --- |
| Radar | rodou / pulada / pausada / esperando licença | | |
| IDZ | 2 para aprovar, 1 precisa de você | | |

6. Cada problema: uma frase com o que fazer e o item de `nucleo/guias/ERROS-E-SOLUCOES.md` que ajuda.

## Revisão da semana (uma marca por vez)

Uma vez por semana. O que faz o sistema ficar mais com a cara de cada marca. Comece pela marca que a Thaís pedir; sem pedido, todas as ativas, uma de cada vez (ou uma por subagente).

1. **O que foi postado.** Cards de `quadro/5-postado/` dos últimos 7 dias. Números de cada post, nesta ordem de preferência:
   - um conector que lê o Instagram com insights (Composio ou o conector da Meta): curtidas, comentários, salvamentos, compartilhamentos, alcance;
   - o Claude in Chrome no perfil, com calma (curtidas e comentários);
   - perguntar à Thaís (os salvamentos e compartilhamentos aparecem no app).
   Engajamento: `curtidas + 3 x comentários + 2 x salvamentos + 3 x compartilhamentos` (sem salvamentos e compartilhamentos, `curtidas + 3 x comentários`). Com alcance, mostre também a taxa (engajamento ÷ alcance). Compare com a mediana da marca (seção "Números" de `marca.md`; se não existe, crie com os dados de agora).
   LinkedIn: impressões, reações, comentários e compartilhamentos, se a Thaís passar ou um conector trouxer.
2. **O que deu certo.** O melhor e o pior da semana e o motivo provável (gancho, pilar, formato, funil, horário). Pergunte se ele concorda. Com o ok, atualize em `estilo/voz.md` a tabela de fórmulas de gancho e, se for o caso, o peso dos pilares em `marca.md`.
3. **As lições.** Leia `estilo/licoes-texto.md` e `estilo/licoes-design.md` da marca. Lições repetidas ou que se contradizem: mostre e pergunte qual vale. Com o ok, junte ou risque (com a data). Lição que apareceu igual em duas marcas: pergunte se vira lição geral.
4. **As referências.** Perfis de referência parados ou que mudaram de assunto: sugira trocar. Até 2 perfis novos que apareceram nos radares. Só muda com o ok.
5. **O radar.** Quais assuntos viraram post. Fonte que não trouxe nada em 2 semanas: sugira tirar. Termo novo que apareceu muito: sugira pôr. Atualize `radar/fontes.md` com o ok.
6. **O quadro.** Card há mais de 3 dias em "Texto para aprovar": aprova, ajusta ou descarta? Há mais de 3 dias em "Pronto para postar": lembrete. Ideia com mais de 30 dias: vai para `arquivo/`? Rode o `quadro.mjs`.
7. **O ritmo.** "Quer mudar algo na rotina desta marca (dias, quantidade, formatos, canais)?" Se sim, ajuste `marca.md`.
8. **Grave** `marcas/<marca>/estilo/revisoes/AAAA-MM-DD.md`:

```markdown
# Revisão da semana de <marca>: DD/MM a DD/MM

- Posts publicados: N. Engajamento médio: N (mediana da marca: N). Fórmula usada: ...
- Melhor: #N "[título]" (N). Por quê: ...
- Pior: #N "[título]" (N). Por quê: ...
- Pilares e funil da semana: ...
- Lições novas ou mudadas: ...
- Referências e radar: ...
- Ritmo: ...
- Para a semana que vem: [1 a 3 decisões]
```

9. Termine com as 3 decisões da semana em 3 linhas, por marca.

Na tarefa agendada da revisão, faça os passos 1, 2, 5 e 6 **só como sugestão** (não mude voz, pilares, lições, fontes nem quadro) e grave em `estilo/revisoes/AAAA-MM-DD-rascunho.md`, com as perguntas que a Thaís precisa responder no fim.

## Travas

Só leitura nas redes e nos sites. Não poste, não curta, não comente, não digite senha. Números só com fonte (conector, tela ou a Thaís). Nada é apagado.
