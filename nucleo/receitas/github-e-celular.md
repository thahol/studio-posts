# Trabalhar pelo GitHub (celular, web ou PC, com o PC desligado)

Decisão da Thaís em 05/12/2026: o estúdio sai do PC e passa a morar no GitHub, para ele pedir posts pelo celular sem o computador ligado.

## Onde mora cada coisa

| O quê | Onde |
| --- | --- |
| O estúdio inteiro (skills, regras, quadro, conteúdos, artes, mockups) | repositório **privado** `thahol/studio-posts`. É a versão que vale. |
| As artes finais em JPEG, com link público | repositório **público** `thahol/idz-artes`, uma pasta por post: `idz/<slug>/01.jpg`, `02.jpg`... |
| A pasta do PC (`(pasta antiga do PC, se existir)`) | cópia antiga, de 05/12/2026. Não sincroniza sozinha. Para mexer no PC, a Thaís usa o GitHub Desktop (veja no fim). |

Ficaram fora do GitHub: `ELLE.zip` e `GENUINO.zip` (passam de 100 MB, o limite do GitHub; as imagens soltas desses clientes estão lá) e os `desktop.ini`. Desde 05/12/2026, todas as fotos de portfólio estão no GitHub, a pedido da Thaís ("são a chave da comunicação pra converter cliente"): `MOCKUPS`, `ELLE`, `GENUINO`, as 563 imagens de `TODAS AS IMAGENS DO SITE` e o portfólio nomeado em `design/imagens/portfolio/` (177 fotos, uma pasta por cliente). Foto nova de cliente: coloque no PC e peça "sobe as fotos novas para o git" (precisa do PC ligado), ou anexe no chat.

## Começo de toda sessão (Claude)

1. Anexe o repositório à sessão (ferramenta `add_repo`, `thahol/studio-posts`, acesso `push`) e clone como ela mandar.
2. Instale os programas na raiz do clone. Na nuvem, use exatamente:
   `PUPPETEER_SKIP_DOWNLOAD=1 npm install --no-audit --no-fund --ignore-scripts`
   (sem o `--ignore-scripts`, o `onnxruntime-node` tenta baixar de um site bloqueado e a instalação falha; sem ele, só o `recortar` e a medição de referências ficam sem funcionar).
3. Para exportar, aponte o Chrome do ambiente: `CHROME=/usr/bin/google-chrome node nucleo/ferramentas/rodar.mjs <marca> exportar <slug>`. Testado em 05/12/2026: a arte sai idêntica à do PC, com fotos e fonte.
4. Leia o `CLAUDE.md` e siga como sempre.

## Fim de toda tarefa: salvar no GitHub

Tudo o que mudou vai para o GitHub antes de terminar, senão some com a sessão:
`git add -A && git commit -m "<o que mudou>" && git -c push.negotiate=true push`
Mensagem do commit em português, curta. Nunca `push --force`. Se o push for recusado porque o GitHub tem coisa mais nova, traga antes (`git pull --rebase`) e resolva sem apagar o trabalho de ninguém.

## Arte no Trello sem o Chrome

1. Converta os PNGs finais para JPEG (qualidade 92, 1080 x 1350) e grave em `idz-artes/idz/<slug>/01.jpg`... (numa versão nova: `v2-01.jpg`...). Commit e push no `idz-artes`.
2. O link de cada slide é `https://raw.githubusercontent.com/thahol/idz-artes/main/idz/<slug>/01.jpg`.
3. Anexe no card pela Composio, um por vez e na ordem: `TRELLO_ADD_CARDS_ATTACHMENTS_BY_ID_CARD` com `url` (o link), `name` (`01.jpg`...) e `mimeType: image/jpeg`. O Trello baixa e guarda uma cópia de verdade, com prévia (testado em 05/12/2026).
4. Capa e regra da arte alterada: como em `nucleo/TRELLO.md`.

Atenção: o `idz-artes` é público. Arte em aprovação também fica acessível para quem tiver o link.

**Sem repositório público (testado em 14/12/2026, artes da um cliente):** no workbench da Composio, pegue o PNG do `estudio-posts` pela API do GitHub (`proxy_execute("GET", "repos/thahol/studio-posts/contents/<caminho>", "github")`: `content` em base64 até 1 MB, `download_url` acima disso), converta para JPEG 92, rode `upload_local_file(<jpg>)` e passe o `s3_url` que ele devolve como `url` do `TRELLO_ADD_CARDS_ATTACHMENTS_BY_ID_CARD` (conta `trello_trog-yigh`). O Trello baixa e guarda a cópia, com prévia. Um anexo por vez, na ordem; depois a capa com `TRELLO_UPDATE_CARDS_ID_ATTACHMENT_COVER_BY_ID_CARD`. Não use o campo `file` do anexo: ele sobe um arquivo quebrado de 54 bytes. Bom para cliente, cuja arte em aprovação não deve ficar pública.

## Publicar e agendar no Instagram (só com o OK da Thaís para aquele post)

0. **Confira os números de novo, na hora.** Releia a fonte de cada número da arte e da legenda (o site, o relatório) e compare. Se mudou, refaça a arte antes. Vale também para o agendamento: confira na hora de agendar e de novo antes de a tarefa publicar.
1. As artes do post já estão no `idz-artes` (passo acima).
2. Crie o carrossel: `INSTAGRAM_CREATE_CAROUSEL_CONTAINER` com `ig_user_id` da @idzagency, `child_image_urls` (os links, na ordem) e `caption` (a legenda do card, sem emoji e sem travessão).
3. **Publicar agora:** `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH` com o id do contêiner. Depois, pegue o link com `INSTAGRAM_GET_IG_USER_MEDIA` e registre no card.
4. **Agendar:** a API não agenda, e o contêiner vence em menos de 24 h. Crie uma tarefa agendada única (`create_trigger` com `run_once_at` no horário de Brasília) que, na hora, faz os passos 2 e 3 e registra no Trello. Diga à Thaís o dia e a hora, e como cancelar.
5. Post fixado: fixar no perfil é manual, no app do Instagram.

Se a Composio responder 401 (sessão do Instagram encerrada), gere o link de reconexão (`COMPOSIO_MANAGE_CONNECTIONS`, `instagram`) e peça para a Thaís abrir. Sem conexão, nada é publicado.

## O que ainda depende do PC

- **Foto do Magnific (testado em 05/12/2026):** buscar e escolher funciona de qualquer lugar (`stock_search`). Baixar para cá, não: o ambiente do Claude não alcança o servidor de arquivos do Magnific (`img.magnific.com`) nem o link de arquivo da Composio. A nuvem da Composio (o "workbench") alcança e baixa a foto. Falta só a ponte até o GitHub: com o **GitHub conectado dentro da Composio** (a Thaís conecta no painel da Composio; o Claude não consegue abrir essa conexão), o workbench baixa a foto e grava em `marcas/<marca>/design/imagens/banco/` pelo `GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS`, e a sessão faz `git pull`. Até lá: foto do Magnific só com o PC ligado (Chrome), ou a Thaís manda a foto direto no chat, pelo celular. **14/12/2026:** a ponte funcionou na primeira vez (10 fotos da um cliente). O caminho: `stock_download` devolve o link do arquivo; no workbench da Composio, `requests.get` no link, redimensionar para 2600 px no lado maior (Pillow; uma foto por vez, para caber nos 180 s da célula) e gravar em `/mnt/files/`; depois `proxy_execute("PUT", "repos/thahol/studio-posts/contents/<caminho>", "github", body={message, content em base64, branch: "main"})`, uma foto por vez; aqui, `git fetch --depth=20 origin main && git merge --ff-only origin/main`. A conta do Magnific ligada ao conector está no plano Free (0 créditos): foto de licença gratuita baixa sem gastar crédito; foto premium pede crédito (150 por foto). Diga o custo antes de baixar foto premium.
- **Recortar fundo** (`recortar`): o programa não instala na nuvem.
- **Meta Business Suite pelo Chrome:** só com o PC ligado. Pela API (acima), não precisa.
- **Prévia quadrada no Business Suite é engano do painel.** O painel "Detalhes do post" (e a "Prévia do feed" dos publicados) mostra todo carrossel cortado em 1:1, até os que saíram em 4:5. Para conferir o formato de um agendado, abra "Editar post": a "Prévia do Feed do Instagram" do editor mostra o 4:5 de verdade (conferido em 05/12/2026 com o post Sites).

## No PC, com o GitHub Desktop

1. Instale o GitHub Desktop (desktop.github.com) e entre com a conta do GitHub.
2. File > Clone repository > `thahol/studio-posts`, numa pasta fora do OneDrive (por exemplo `C:\Users\<seu-usuario>\studio-posts`).
3. Antes de mexer: **Fetch/Pull origin** (traz o que o Claude fez). Depois de mexer: escreva o resumo, **Commit to main** e **Push origin**.
4. A pasta antiga do OneDrive fica como backup de 05/12/2026; não mexa nela para não ter duas versões.
