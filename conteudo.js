// =============================================================
//  CONTEÚDO DA APRESENTAÇÃO
//  Este é o único arquivo que muda de uma live pra outra.
//  index.html, app.js e styles.css são o motor e ficam como estão.
// =============================================================

window.BOTECO_APRESENTACAO = {

  // Capa (topo da página)
  meta: {
    pageTitle: "Clint Eastwood | Boteco RWX",   // nome na aba do navegador
    kicker: "",                              // linha pequena acima do título (vazio = não aparece)
    title: "CLINT",                          // primeira linha do título
    titleAccent: "EASTWOOD",                 // segunda linha, colorida
    lead: "O maior caubói do cinema saiu de cena.\nPuxa a cadeira que hoje o Boteco levanta o copo pro Clint."
  },

  // Partes: cada uma vira uma aba. A primeira costuma ser o "Prefácio".
  // Esta apresentação é só com FOTO, sem vídeo (evita bloqueio na live).
  // Fotos ficam na pasta fotos/ e entram como src: "fotos/nome.jpg".
  parts: [
    {
      tab: "Prefácio",
      kicker: "Prefácio",
      title: "QUEM FOI ESSE CARA?",
      intro: "Antes de falar de filme, a gente precisa entender o tamanho do homem. Clint Eastwood não foi só um ator de faroeste: foi um jeito de ser durão que o cinema copiou por mais de 60 anos. No dia 22 de dezembro de 2026, aos 96 anos, o maior caubói do cinema cavalgou pela última vez.",

      heroPoster: "fotos/01-josey-wales.jpg",
      heroPosition: "50% 45%",
      heroTone: "warm",
      heroLayout: "landscape",

      stories: [
        {
          eyebrow: "De onde ele veio",
          title: "O moleque de San Francisco que virou caubói de TV",
          paragraphs: [
            "Clinton Eastwood Jr. nasceu em <strong>31 de maio de 1930</strong>, em San Francisco. Antes da fama, passou pelo Exército, foi figurante e ralou em papel pequeno nos anos 50.",
            "A virada veio na TV: em <strong>Rawhide</strong>, série de faroeste que ficou no ar de 1959 a 1965, ele era o Rowdy Yates. Foi ali que o público americano conheceu a cara dele."
          ],
          media: {
            provider: "image",
            src: "fotos/01-josey-wales.jpg",
            label: "Foto",
            title: "Josey Wales, o Fora da Lei (1976)",
            caption: "O chapéu, a barba por fazer e o olhar apertado: o rosto que o faroeste nunca esqueceu."
          }
        },
        {
          eyebrow: "O Homem Sem Nome",
          title: "Poncho, charuto e quase nenhuma palavra",
          paragraphs: [
            "Em 1964 ele foi pra Europa fazer um faroeste italiano barato com um diretor quase desconhecido, <strong>Sergio Leone</strong>. Saiu de lá com a Trilogia dos Dólares: Por um Punhado de Dólares, Por uns Dólares a Mais e Três Homens em Conflito.",
            "O personagem não tinha nome, falava pouco e resolvia tudo no olhar. <strong>Ali nasceu o anti-herói moderno</strong>: o mocinho que não é exatamente mocinho."
          ],
          media: {
            provider: "image",
            src: "fotos/02-sad-hill.jpg",
            label: "Foto",
            title: "O cemitério de Sad Hill, em Três Homens em Conflito (1966)",
            caption: "O palco do duelo final da Trilogia dos Dólares, um dos mais famosos da história do cinema."
          }
        },
        {
          eyebrow: "Dirty Harry",
          title: "O policial que não pedia licença",
          paragraphs: [
            "Em 1971 veio <strong>Perseguidor Implacável</strong>, o primeiro Dirty Harry. Um tira de San Francisco que passa por cima das regras pra pegar o bandido, com uma .44 Magnum na mão.",
            "Foram cinco filmes do personagem, e a frase <strong>\"Go ahead, make my day\"</strong> (Impacto Fulminante, 1983) virou bordão no mundo inteiro."
          ],
          media: {
            provider: "image",
            src: "fotos/06-dirty-harry.jpg",
            label: "Foto",
            title: "Harry Callahan e a .44 Magnum, em Perseguidor Implacável (1971)",
            caption: "O tira que fazia justiça do jeito dele."
          }
        },
        {
          eyebrow: "Atrás da câmera",
          title: "O galã que virou um dos maiores diretores de Hollywood",
          paragraphs: [
            "Em 1967 ele criou a própria produtora, a <strong>Malpaso</strong>, e em 1971 estreou como diretor com Perversa Paixão. Ficou conhecido por filmar rápido, gastar pouco e fazer poucas tomadas.",
            "Com <strong>Os Imperdoáveis (1992)</strong> desmontou o mito do faroeste que ele mesmo ajudou a criar e levou o Oscar de Melhor Filme e Melhor Diretor. Repetiu a dose com <strong>Menina de Ouro (2004)</strong>."
          ],
          media: {
            provider: "image",
            src: "fotos/05-gran-torino-claquete.jpg",
            label: "Foto",
            title: "Clint segurando a claquete de Gran Torino (2008)",
            caption: "Diretor e ator na mesma cena: \"C. Eastwood\" escrito na claquete."
          }
        },
        {
          eyebrow: "O que ele representa",
          title: "O último durão de Hollywood",
          paragraphs: [
            "Clint virou o símbolo do homem de poucas palavras que resolve as coisas do jeito dele, dentro e fora da tela. Até prefeito de Carmel, na Califórnia, ele foi, de 1986 a 1988.",
            "E nunca teve medo de dividir opinião: em 2012, na convenção do Partido Republicano, fez um discurso inteiro <strong>conversando com uma cadeira vazia</strong>, e a cena rodou o mundo."
          ],
          media: {
            provider: "image",
            src: "fotos/03-convencao-2012.jpg",
            label: "Foto",
            title: "O discurso da cadeira vazia (2012)",
            caption: "Convenção Nacional Republicana, Tampa: um dos momentos mais comentados da vida pública dele."
          }
        },
        {
          eyebrow: "A despedida",
          title: "Até o fim com o dedo no gatilho",
          paragraphs: [
            "Trabalhou até depois dos 90: Gran Torino, A Mula, Cry Macho e <strong>Jurado Nº 2 (2024)</strong>, o último filme. Em 2026 a família confirmou a aposentadoria e, no dia <strong>22 de dezembro</strong>, ele morreu em casa, em Carmel, aos 96 anos. <strong>Saiu de cena a última lenda da velha Hollywood.</strong>"
          ],
          media: {
            provider: "image",
            src: "fotos/04-gran-torino-rifle.jpg",
            label: "Foto",
            title: "Walt Kowalski em Gran Torino (2008)",
            caption: "Décadas depois, o mesmo olhar de quem não leva desaforo pra casa."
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
