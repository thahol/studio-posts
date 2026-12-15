# Imagens nas artes (todas as marcas)

## De onde vem a imagem, nesta ordem

1. **O trabalho da marca, em alta.** Mockups e fotos originais na pasta que a ficha aponta em `imagens:` (na IDZ, `MOKCUPS CLIENTES/MOCKUPS/`). Índice com tamanho e uso: `rodar.mjs <marca> indexar-imagens "<pasta>"` grava `design/imagens/indice-<pasta>.md`.
2. **O portfólio do site**, quando não houver original: `design/imagens/portfolio.json` (lista tirada do CMS) e `rodar.mjs <marca> baixar-imagens` (baixa para `design/imagens/portfolio/`). Na nuvem o Framer é bloqueado: `baixar-imagens --de "MOKCUPS CLIENTES/TODAS AS IMAGENS DO SITE"` copia da pasta que já está no GitHub. É a versão web: algumas fotos estão em alta, muitas em 575 x 719; serve para cartão menor e só às vezes para o slide inteiro (o `so-foto --cliente` mostra quanto cada uma amplia).
3. **Foto de gente da marca** (a Thaís, o time, o cliente), quando a ficha permite: `design/referencias/eu/`. Pode servir de base para gerar uma cena com a mesma pessoa, só dela e só com o ok de quem aparece.
4. **Foto de banco** (Magnific, banco da Freepik): para ilustrar o assunto do post (mercado, planejamento, mídia, gente trabalhando). A pessoa da foto ilustra o tema; nunca é apresentada como equipe, cliente ou trabalho da marca.
5. **Imagem gerada** (Magnific), só para cena conceitual que não existe no banco, dentro do que a ficha permite. Nunca para fingir equipe, cliente ou um trabalho que não foi feito.

## Foto de banco e imagem gerada: licença, custo e caminho

- **Licença.** No plano gratuito do Magnific/Freepik, a foto de banco só pode ser usada com o crédito "Designed by Freepik" e o link na legenda, e a imagem gerada é só para uso pessoal (não serve para post de marca). Nos planos pagos a partir do Premium, uso comercial sem crédito. O plano da conta fica na seção Design do marca.md; confira com `account_balance` antes da rodada. O `fontes.md` do post registra cada foto: id, título, licença e se pede crédito.
- **Custo.** A busca (`stock_search`) mostra o custo de cada foto (`creditCost`); na geração, `simulate_cost` antes. No resumo da rodada, diga à Thaís quantos créditos foram gastos e o saldo.
- **Caminho do arquivo.** O espaço do Claude na nuvem não acessa os servidores do Magnific: a foto baixa pelo computador da marca, na pasta `design/imagens/banco/` (com o app conectado), ou a Thaís anexa no chat. Nunca use a prévia em baixa (`previewUrl`) na arte.
- **Escolha.** Foto colorida, com luz natural e assunto claro em 1 segundo; evite a pose de banco (aperto de mão, gente sorrindo para a câmera, dedo apontando a tela). Prefira foto real (`ai_generated: excluded`) e orientação retrato para a capa.

## Alta resolução

- A imagem nunca aparece maior que o arquivo. A ficha da marca pode apertar a regra no `estilo.css` (`--conf-imagem-ampliada: 0.8, 1`: aviso acima de 80% do arquivo, erro acima de 100%).
- Slide inteiro (1080 x 1350) pede o lado menor com 1080 px ou mais. Cartão de 600 px pede 600 px ou mais.
- Nada de print de tela, imagem do Instagram, imagem do site em webp ou imagem esticada.
- O PDF para o Illustrator leva a imagem no tamanho do arquivo: quanto maior o original, melhor.

## Como a imagem entra

- **Cartão** (o jeito do site da IDZ mostrar os projetos): `elementos: [{ tipo: 'imagem', arq: '<caminho do índice>', x, y, w, h, rot, raio: 22 }]` (na IDZ, `MOCKUP(arq, x, y, w, h, rot)` das peças). Dois ou três cartões empilhados e inclinados (de -8 a 7 graus), na metade de baixo, com o texto na metade de cima. **Plano, sem sombra.** Se a conferência avisar `imagem-some-no-fundo`: `sombra: true` em fundo médio ou claro; `contorno: true` em fundo escuro (onde a sombra não aparece); ou troque o tom do slide (mockup escuro vai melhor no roxo médio ou no cinza).
- **Fundo inteiro**: `fundo: { foto: '<caminho>', veu: { cor: '<fundo da marca>', forca: 0.6, de: 'baixo' } }`, com o texto sobre o véu.
- **Foto de banco ou gerada**: sempre com o tratamento da marca (no `estilo/visual.md` dela; na IDZ, colorida com grão) e o texto legível por cima ou ao lado.
- **Só imagem** (post de trabalho): a capa com o cartão grande e uma linha de texto; nos slides de dentro, uma imagem por slide com uma legenda curta (o que é, de quem é).

## Post só de fotos (sem texto na arte)

Pedido da Thaís de 05/12/2026: carrossel ou post único só com fotos (de um cliente, por exemplo), sem texto na arte; o texto vai todo na legenda. Não passa pelo modelo de arte: a ferramenta `so-foto` só põe cada foto no formato certo.

1. **Achar as fotos do cliente:** `rodar.mjs <marca> so-foto --cliente <nome>` procura em `design/imagens/portfolio/`, `MOKCUPS CLIENTES/MOCKUPS/` e `MOKCUPS CLIENTES/` (com as imagens do site), tira as repetidas (a mesma foto salva em outro tamanho conta uma vez, fica a maior) e as imagens do próprio site (logo, rodapé), e lista da mais nítida para a que mais amplia. Grava a grade numerada em `design/imagens/grades/<cliente>.jpg`: olhe a grade antes de escolher (a lista acha pelo nome e pode trazer algo de fora).
2. **Escolher:** de 3 a 10 fotos, a de abertura a mais forte e em alta; variar plano (aberto, detalhe, aplicação); nada que amplie mais de 1,15x, a não ser com `@encaixe`.
3. **Montar:** `rodar.mjs <marca> so-foto <slug> --cliente <nome> 1 4 7@topo 9@encaixe` (os números da lista) ou com os caminhos. Padrão 4:5 (1080 x 1350), preenchendo e cortando no centro; `@topo`, `@baixo`, `@esquerda`, `@direita` ou `@auto` mudam o corte; `@encaixe` (ou `--encaixe` para todas) põe a foto inteira sobre o fundo da marca. Grava `posts/<slug>/arte/01.png...`, `posts/<slug>/fotos.md` (origem de cada slide) e `posts/<slug>/previa.jpg`.
4. **Conferir:** abra a prévia e cada slide cortado no zoom (o corte não pode decapitar o produto nem a marca do cliente). Aviso de ampliada: troque a foto ou use `@encaixe`.
5. **Aprovação de uma vez só:** a arte já existe quando o texto fica pronto. O card vai para "2 · Texto para aprovar" com os slides anexados e o 01 de capa, e a descrição avisa: "Um 'aprovo' vale para legenda e fotos". Com o "aprovo" da Thaís (no chat ou movendo no Trello), o card vai direto para a pasta 4 com `arte_aprovada:` e para "5 · Pronto para postar".
6. **Seguir o fluxo de sempre:** card com a legenda (o texto que explica o projeto, o cliente e o que a IDZ fez), Trello, aprovação, publicação. Marca de cliente mostrada como portfólio: só o que já é público (site, case) ou com o ok da Thaís.
- Cliente que aparece no case sem nome (como no site) não ganha imagem que o identifique no mesmo slide.
