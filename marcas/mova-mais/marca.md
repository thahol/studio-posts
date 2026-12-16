---
nome: "Espaço Mova Mais"
slug: mova-mais
ativa: nao                       # sim = as tarefas agendadas processam esta marca
tipo: cliente                    # idz | cliente
aprovacao: externa              # interna (a Thaís aprova) | cliente (a Thaís e depois o cliente)
trello:                          # endereço do quadro "Posts · <marca>" (a skill nova-marca cria; regras em nucleo/TRELLO.md)
canais: instagram                # instagram | linkedin | instagram, linkedin
ritmo: lote-semanal              # diario | lote-semanal
posts_por_semana: 3              # no lote-semanal
posts_por_dia: 1                 # no diario
dias_de_post: seg, qua, sex
dia_do_lote: seg                 # no lote-semanal: o dia em que as pautas da semana são escritas
radar_modo: misto                # noticias | misto | perene
radar_frequencia: semanal        # diario | semanal
formatos: carrossel, post-unico  # carrossel | post-unico | reels | linkedin
slides_max: 8                    # o curso usa de 6 a 8
---

# Ficha da marca: Espaço Mova Mais

Este é o input da marca: o que ela é, para quem fala e como trabalha. A skill `nova-marca` preenche; a Thaís pode editar à vontade. O que ainda não se sabe fica marcado como "a confirmar".

## Quem é

| | |
| --- | --- |
| Perfis | Instagram: @espacomovamais · Site: studiomovamais.com.br (a confirmar, o KV traz outro domínio só da agência) · LinkedIn: nenhum |
| Nicho | Pilates com fisioterapia e recovery, em São Paulo (assinatura do logo: "Pilates & Recovery"; o perfil ainda se descreve como Pilates Clínico e Funcional) |
| Público (quem decide e quem influencia) | Hipóteses do documento de contexto, a confirmar: adultos que buscam mobilidade, fortalecimento e qualidade de vida; pessoas com dor ou em reabilitação; praticantes de atividade física que precisam de recuperação |
| O que o público quer | Voltar a se mexer sem dor e ter acompanhamento de verdade |
| O que trava o público (dúvidas e objeções) | Medo de piorar a lesão; achar que Pilates é só para quem já é flexível |
| Objetivo do perfil | Gerar avaliações agendadas pelo WhatsApp (perfil novo, 194 seguidores em 15/12/2026) |
| Métrica que importa | Cliques no WhatsApp e salvamentos |
| O que vende | Pilates individual, em dupla e em grupo; fisioterapia; musculação funcional orientada; recovery (bota de compressão, liberação miofascial, banheira de gelo). A confirmar com a cliente antes de usar em material comercial |
| Oferta de entrada (a chamada principal) | "Agende sua avaliação" (da bio). As sócias não querem aula experimental grátis |
| Quem fala | Terceira pessoa na maioria ("Na Mova Mais, o cuidado começa pela escuta"). Nos posts de equipe, "a gente". Tom acolhedor, técnico sem jargão |
| Vocativo (como chama o público no 2º slide) | não usa |

## Pilares de conteúdo

| Pilar | Peso | O que entra | Exemplo de pauta |
| --- | ---: | --- | --- |
| Educativo (dicas, mitos, dúvidas) | 40% | movimento, dor, medo de se mexer, recovery | "Nem sempre o medo de se mexer começa com uma lesão" |
| Serviços e turmas | 30% | Pilates, fisioterapia, recovery, Ice Flow, turmas novas | "Novas turmas aos sábados" |
| Equipe e espaço | 20% | as sócias, o time, o estúdio, detalhes do espaço | "Quem está por trás da Mova Mais" |
| Depoimentos | 10% | só com ok da cliente e do aluno quando houver nome | |

## Funil

Topo 50% (educativo e alcance) · meio 30% (serviços e confiança) · fundo 20% (agende sua avaliação). No lote, cobrir as três etapas; no máximo 1 post de oferta direta a cada 3.

## Chamadas permitidas

| Chamada | Quando | Texto padrão |
| --- | --- | --- |
| Agende sua avaliação pelo WhatsApp | posts de serviço e de turma fixos | "Agende sua avaliação" (texto exato vem na copy aprovada) |
| Salvar e compartilhar | posts educativos | "Salve para consultar depois e envie para quem precisa" |

## Materiais grátis (só se a marca usa "Comenta PALAVRA")

| Palavra | Material | Como entrega | Já existe? |
| --- | --- | --- | --- |

## Formato de entrega do texto

Não se aplica: a Thaís manda a copy de cada slide e a legenda prontas e aprovadas; o estúdio só faz a arte. Exceções: ela avisa no pedido.

## Assuntos proibidos e regras do setor

- Sem promessa de cura, resultado garantido ou exagero promocional (documento de contexto)
- Sem aula experimental grátis (decisão das sócias)
- Não inventar preço, serviço, credencial ou resultado clínico; serviços só depois da confirmação da cliente
- Regras de publicidade (CREFITO/CREF): sem antes e depois, sem promessa de resultado, sem preço no post, sem aula grátis. O resto a Talyta confere antes de postar.

## Perfis de referência e concorrentes

| Perfil | Por quê | O que o Claude viu |
| --- | --- | --- |

## Design

| Item | Valor |
| --- | --- |
| Foto de gente nas capas | sim, fotos reais da equipe e do espaço (em `design/referencias/eu/`); geração de imagem só com a foto da pessoa de referência |
| Fotos do trabalho | Pasta do Drive da cliente (https://drive.google.com/drive/folders/1ISCfv71qmcLS4BEBOz7V0TIuO9SUA-SX); copiar para `design/imagens/` ao usar. Sem foto boa para o contexto, gerar pelo Magnific (ambiente, fundo, detalhe; a cliente fotografa com iPhone) |
| Elementos do estilo clássico do curso | nenhum |
| Gerador de imagem | A Thaís gera as imagens fora do estúdio: o Claude envia o prompt pronto e espera a imagem voltar (decisão de 2026-12-16). Disponível só se ela pedir: Magnific pelo conector (plano Free em 2026-12-15: 20 imagens grátis por dia, sem vídeo nem criação de projetos); Nano Banana só se houver chave no `.env` |
| No automático, pode gerar imagem paga? | não |
| Entrega vetor (PDF para o Illustrator) | não |
| Recorte de fundo | `recortar` (grátis, no computador), quando instalado |

## Números

(a primeira leitura do Instagram e a revisão da semana preenchem: mediana de curtidas, comentários, salvamentos; formato que mais engaja)

## Ritmo e histórico de decisões

- 2026-12-15: o Drive da cliente (conectado) tem as pastas: FOTOS INSTITUCIONAIS, FOTOS MOVA MAIS, FOTOS ALUNOS e ALUNOS FAZENDO EXERCÍCIOS, ICE FLOW, RECOVERY DAY, BOTA DE COMPRESSÃO, LIBERAÇÃO MIOFASCIAL, INAUGURAÇÃO, DEPOIMENTOS DE ALUNOS, CRIATIVOS E POSTS TALYTA E RAQUEL, LOGOTIPO e DOCUMENTOS DO STUDIO, além de vídeos soltos. Quem estiver nas fotos da pasta do Drive pode aparecer nas artes (decisão da Thaís, 2026-12-15).
- 2026-12-15: as imagens vêm da pasta do Drive da cliente; quando não houver imagem boa para o contexto, a Thaís aprova gerar pelo Magnific.
- 2026-12-15: formatos: carrossel e post único (a Thaís indica o formato em cada pedido); Reels em geral não entram. Ritmo por pedido, sem calendário fixo (os campos ritmo e dias_de_post do topo são só padrão do modelo).
- 2026-12-15: o conteúdo chega com copy e legenda prontas (exceções avisadas pela Thaís).
- 2026-12-15: a Thaís aprova o conteúdo fora do estúdio e envia já aprovado; o estúdio faz a arte a partir dele (sem pautas nem aprovação no quadro por enquanto).
- 2026-12-15: ficha criada a partir do KV de abril/2026 (agência), do documento de contexto e da grade pública do Instagram. Ativa: não, até fechar as perguntas.
