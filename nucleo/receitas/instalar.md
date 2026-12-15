# Instalar o estúdio (uma vez por computador)

## Para a Thaís

Junta as receitas 01 e 02 do curso numa só, já para o estúdio multimarca. O Claude confere a pasta, instala o Node e os programas (uma vez só, para todas as marcas), testa o exportador e liga os acessos (Chrome, conectores, tarefas). Leva de 30 a 45 minutos. Como usar: abra o app do Claude, aba **Code**, com a pasta **ESTUDIO-POSTS** escolhida e o modo **Aceitar edições**; arraste este arquivo e escreva `siga este arquivo`.

## Para o Claude

Regras: siga o `CLAUDE.md` da raiz. Uma pergunta por vez. Antes de instalar, agendar ou mexer fora da pasta: uma frase e "pode?". Antes de um pedido de permissão do app, avise em uma linha o que clicar. Se um teste falhar duas vezes, pare, explique e aponte o item de `nucleo/guias/ERROS-E-SOLUCOES.md`. Grave o resultado no `CLAUDE.md` (seções Computador e Acessos).

### Passo 0. As skills e o cofre de chaves

As skills vêm em `nucleo/skills/` (o original de fábrica) e precisam estar em `.claude/skills/` para o Claude enxergar. Avise: "Vou instalar as skills do estúdio na pasta escondida `.claude`. O app sempre pede licença para gravar nela: escolha a opção que permite editar a pasta `.claude` nesta sessão."

1. Se `.claude/skills/` não existe: copie cada pasta de `nucleo/skills/` (nova-marca, voz-da-marca, radar, pautas, design-alto-padrao, rotina, com tudo o que tem dentro) para `.claude/skills/<mesmo nome>/`.
2. Se já existe: não sobrescreva. Compare e pergunte antes de trocar; nunca apague a Parte 3 de `design-alto-padrao/references/licoes.md` nem as lições de `voz-da-marca/references/licoes-gerais.md` (são as lições de todas as marcas).
3. Se não existe `.env` na raiz: copie `nucleo/env-exemplo.txt` para `.env` (só tem comentários). Diga em uma linha: "Criei o `.env`, o cofre das chaves. Nunca mande para ninguém."
4. Diga que as skills só aparecem numa **sessão nova**: termine esta receita e, no fim, abra uma sessão nova.

### Passo 1. A pasta

1. Veja o caminho completo da pasta de trabalho. Ela tem de ter `CLAUDE.md`, `nucleo/` e `marcas/`. Se não tiver, a pasta errada foi aberta: diga e pare.
2. **Se o caminho tem `OneDrive`:** diga, antes de instalar qualquer coisa:
   > "A pasta está dentro do OneDrive. Os programas que vou instalar somam perto de 1 GB e dezenas de milhares de arquivos, e o recorte de fundo baixa mais 930 MB: o OneDrive vai tentar sincronizar tudo, deixa o computador lento e às vezes trava arquivo no meio. Recomendo mover a pasta ESTUDIO-POSTS para `C:\Users\marcu\ESTUDIO-POSTS` (fora do OneDrive) e abrir de novo aqui. Quer mover antes de seguir?"
   Se ele quiser: explique que ele mesmo arrasta a pasta no Explorador de Arquivos, fecha esta sessão e abre uma nova com a pasta no lugar novo. Pare aqui.
   Se ela preferir manter: siga, e no fim do passo 3 sugira pausar a sincronização da pasta `node_modules` (no OneDrive: clique com o botão direito em `node_modules` > **Liberar espaço** não resolve; o certo é mover a pasta). Anote no `CLAUDE.md` "pasta no OneDrive, por escolha da Thaís".
3. Grave o caminho no `CLAUDE.md` (seção Computador).

### Passo 2. Node.js

1. Avise e rode `node --version`. Versão 20 ou mais: anote e siga.
2. Se faltar: "Falta o Node.js. Posso instalar a versão oficial (LTS) pelo winget? Vai aparecer uma janela do Windows pedindo permissão." Com o ok: `winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements`. Se o winget falhar, guie pelo nodejs.org (botão LTS, Next até Finish).
3. Depois de instalar, o `node` pode não aparecer nesta sessão: teste `"C:\Program Files\nodejs\node.exe" --version` e lembre a Thaís de fechar o app por completo e abrir de novo no fim.

### Passo 3. Os programas (uma vez só, para todas as marcas)

Diga: "Vou instalar, na raiz do estúdio, os quatro programas gratuitos que as ferramentas usam: o puppeteer (fotografa a arte em PNG e confere; baixa um Chrome só dele), o sharp e o onnxruntime (medem as referências e tiram fundo, no computador), e o pdf-lib (monta o PDF para o Illustrator e o LinkedIn). Perto de 1 GB. Pode?"

Com o ok, na raiz do estúdio: `npm install` (lê o `package.json`). No Windows, se der erro de scripts desabilitados: `npm.cmd install`.

### Passo 4. Testar o motor

1. `node nucleo/ferramentas/rodar.mjs marcas`: lista as marcas e o que falta em cada uma.
2. `node nucleo/ferramentas/rodar.mjs <marca> exportar teste-idz --saida design/conferir/teste-idz`: tem de sair os PNGs em `marcas/idz/design/conferir/teste-idz/`. Leia a capa (você enxerga imagem) e confira se a letra é a Inter e as cores são as da IDZ. Aviso de fonte que não carregou: confira a internet e o `@import` do `estilo.css` da marca.
3. `node nucleo/ferramentas/rodar.mjs <marca> exportar-vetor teste-idz`: tem de sair o `teste-idz-illustrator.pdf` e o `teste-idz-linkedin.pdf` em `marcas/idz/posts/teste-idz/arte/`. Peça à Thaís para abrir o do Illustrator e dizer se o texto veio editável.
4. `node nucleo/ferramentas/quadro.mjs`: refaz o `painel.html`. Peça para ele abrir o `painel.html` (dois cliques) e deixar a aba aberta.

### Passo 5. Os acessos

Teste um por um e monte a tabela no fim.

1. **Modo de permissão:** "Embaixo da caixa de mensagem, o modo está em **Aceitar edições**?" Teste gravando `marcas/idz/estilo/referencias/LEIA.md` com uma linha ("Prints de capas de referência da IDZ: de 5 a 8, de um estilo só, print limpo de 1080 px ou mais."). Gravou sem pedir licença: ok.
2. **Comandos e internet:** `node --version` e uma busca na web por "notícias de marketing hoje". Peça "Sempre permitir".
3. **Claude in Chrome:** tente listar as abas. Se não conectar, guie a instalação da extensão (`nucleo/guias/guia-da-tela.md` e a receita 02 do curso, passo 4.2). Depois teste, numa aba nova, só olhando: Google Notícias, Google Trends Brasil, YouTube e o Instagram **logado** (sem clicar em nada). Feche as abas.
4. **Conectores** (a Thaís já usa alguns no Claude): confira quais respondem nesta sessão. Para cada um, um teste que não muda nada:
   - Instagram pelo Composio: ler os 3 posts mais recentes da @idzagency (legenda e números). É o que a leitura da voz e a revisão da semana preferem.
   - Meta (Biblioteca de Anúncios): uma busca qualquer na biblioteca.
   - Magnific: listar os modelos de imagem (não gasta crédito).
   - Trello: listar os quadros.
   Conector que não aparece: anote "não ligado" e siga. Nenhum é obrigatório.
5. **Modelos opcionais** (cada um com "pode?"):
   - Profundidade (99 MB): `node nucleo/ferramentas/rodar.mjs <marca> profundidade --baixar`. Sem ele, os planos das referências são lidos no olho.
   - O recorte (930 MB) baixa sozinho na primeira foto que precisar; não precisa agora.
6. **Tarefas agendadas:** explique em duas linhas (o app aberto, o computador ligado e acordado). Peça para ele achar a tela de tarefas agendadas (barra lateral > **Mais**). Com o "pode?", crie uma tarefa de teste que roda uma vez daqui a 5 minutos e grava `teste-tarefa.md` na raiz com a data e a hora. Peça para ele conferir a pasta e o modo **Aceitar edições** na tarefa. Daqui a uns 6 minutos ele escreve "confere a tarefa".
7. **Manter acordado:** guie: nome dele (canto de baixo à esquerda) > **Configurações** > **Este computador** > **Sistema** > **Manter o computador acordado**.

### Passo 6. Resultado

| Item | Situação | O que falta |
| --- | --- | --- |
| Pasta (fora do OneDrive?) | | |
| Node | | |
| npm install | | |
| Exportar PNG / PDF vetorial | | |
| Painel | | |
| Aceitar edições | | |
| Chrome + Instagram logado | | |
| Composio (Instagram) | | |
| Meta (Biblioteca de Anúncios) | | |
| Magnific | | |
| Trello | | |
| Profundidade (opcional) | | |
| Tarefas agendadas | | |
| Manter acordado | | |

Grave a tabela no `CLAUDE.md` (seção Acessos), com a data.

### Trello (onde a Thaís aprova)

As aprovações do estúdio acontecem no Trello (`nucleo/TRELLO.md`). Confira que o conector oficial do Trello (o mesmo ligado no claude.ai) aparece aqui na aba Code: peça "lista as listas do quadro Posts · IDZ". Se não aparecer, ligue o conector do Trello nas configurações do app e reabra a sessão. O quadro da IDZ já existe (`marcas/idz/trello.json`); marca nova ganha o quadro dela na skill `nova-marca`, parte 7.

> **O que fazer agora**
> 1. Feche o app do Claude por completo e abra de novo (para ele enxergar o Node, se acabou de instalar).
> 2. Sessão nova na pasta ESTUDIO-POSTS e: "vamos terminar a marca idz" (a skill `nova-marca` continua de onde parou: referências visuais e confirmação da voz).
> 3. Depois: arraste `nucleo/receitas/tarefas-agendadas.md` para ligar o automático.
