// =============================================================
//  CONTEÚDO DA APRESENTAÇÃO
//  Este é o único arquivo que muda de uma live pra outra.
//  index.html, app.js e styles.css são o motor e ficam como estão.
// =============================================================

window.BOTECO_APRESENTACAO = {

  // Capa (topo da página)
  meta: {
    pageTitle: "Clint Eastwood | Boteco RWX",   // nome na aba do navegador
    kicker: "Tema da live",                  // linha pequena acima do título
    title: "CLINT",                          // primeira linha do título
    titleAccent: "EASTWOOD",                 // segunda linha, colorida
    lead: "Uma frase de abertura que puxa a cadeira do freguês."
  },

  // Partes: cada uma vira uma aba. A primeira costuma ser o "Prefácio".
  parts: [
    {
      tab: "Prefácio",                       // texto curto da aba
      kicker: "Prefácio",                    // opcional; sem ele vira "Parte 01", "Parte 02"...
      title: "ANTES DE TUDO, O CONTEXTO",
      intro: "Um parágrafo curto que abre a parte. É o que o Felipe lê primeiro.",

      // Imagem de fundo da capa enquanto essa parte está aberta (opcional)
      heroPoster: "",
      heroPosition: "50% 40%",               // enquadramento da imagem
      heroTone: "default",                   // default | warm | cool | school
      heroLayout: "poster",                  // poster | landscape

      stories: [
        {
          eyebrow: "Bloco 1",                // etiqueta pequena acima do título
          title: "Primeiro ponto da conversa",
          paragraphs: [
            "Cada item desta lista vira um parágrafo, escrito pra ser lido em voz alta.",
            "Dá pra usar <strong>negrito</strong> pra marcar a frase de impacto."
          ],
          // Esta apresentação é só com FOTO, sem vídeo (evita bloqueio na live).
          // Coloque a foto na pasta fotos/ e use src: "fotos/nome.jpg".
          // Sem o campo "media", o bloco fica só com texto.
          media: {
            provider: "image",
            src: "",                          // ex.: "fotos/clint-01.jpg"
            label: "Foto",
            title: "O que a foto mostra",
            caption: "Legenda curta embaixo da foto."
          }
        },
        {
          eyebrow: "Bloco 2",
          title: "Um ponto com imagem em vez de vídeo",
          paragraphs: [
            "Imagem estática segura a atenção da live sem carregar trecho de terceiros na tela."
          ],
          media: {
            provider: "image",
            src: "",                          // ex.: "fotos/clint-02.jpg"
            label: "Imagem",
            title: "Descrição da imagem",
            caption: "Fonte ou comentário da imagem."
          }
        }
      ]
    },
    {
      tab: "Parte 1",
      title: "O NOME DA PRIMEIRA PARTE",
      intro: "Texto de abertura da parte.",
      stories: [
        {
          eyebrow: "Bloco 1",
          title: "Um bloco só de texto",
          paragraphs: [
            "Sem mídia nenhuma: só a leitura e a resenha da bancada."
          ]
        },
        {
          eyebrow: "Bloco 2",
          title: "Um bloco com espaço reservado",
          paragraphs: [
            "Quando a mídia ainda não está pronta, deixe provider vazio: o espaço aparece reservado na ordem certa."
          ],
          media: {
            provider: "",
            title: "Mídia em preparação"
          }
        }
      ]
    }
  ]
};
