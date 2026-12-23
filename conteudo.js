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
    // ---- Partes (filmes) ----
      {
        "tab": "Dólares",
        "kicker": "Parte 01",
        "title": "A TRILOGIA DOS DÓLARES",
        "intro": "Três filmes italianos, filmados na Espanha, com orçamento de troco. Foi aqui que o Clint deixou de ser o caubói da TV e virou lenda.",
        "heroPoster": "fotos/02-sad-hill.jpg",
        "heroPosition": "50% 45%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "1964",
            "title": "Por um Punhado de Dólares",
            "paragraphs": [
              "O filme é uma versão não autorizada de <strong>Yojimbo</strong>, do Akira Kurosawa. O japonês viu, gostou e processou: o caso terminou em acordo, com o Kurosawa levando uma parte da bilheteria.",
              "O Clint ganhou cerca de <strong>15 mil dólares</strong> e montou o figurino do próprio bolso. E o tal Homem Sem Nome até tem apelido em cada filme: Joe, Manco e Blondie."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Foto de Por um Punhado de Dólares",
              "caption": "O começo da parceria com o Sergio Leone."
            }
          },
          {
            "eyebrow": "1965",
            "title": "Por uns Dólares a Mais",
            "paragraphs": [
              "No segundo filme ele divide a tela com <strong>Lee Van Cleef</strong>, como dois caçadores de recompensa que se juntam pra pegar o mesmo bandido.",
              "O cachê já pulou pra uns <strong>50 mil dólares</strong>. O faroeste espaguete virou febre e a trilha do <strong>Ennio Morricone</strong> virou assinatura do gênero."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Foto de Por uns Dólares a Mais",
              "caption": "Clint e Lee Van Cleef, os caçadores de recompensa."
            }
          },
          {
            "eyebrow": "1966",
            "title": "Três Homens em Conflito",
            "paragraphs": [
              "O Bom, o Mau e o Feio: Clint, Lee Van Cleef e <strong>Eli Wallach</strong>, o Tuco, que rouba o filme. O cachê dele já era de 250 mil dólares mais uma porcentagem.",
              "O cemitério de <strong>Sad Hill</strong> foi construído na Espanha com ajuda de soldados do exército espanhol. Décadas depois, fãs voluntários desenterraram e restauraram o lugar. E a música do duelo final, <strong>The Ecstasy of Gold</strong>, até hoje abre show do Metallica."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/02-sad-hill.jpg",
              "label": "Foto",
              "title": "O cemitério de Sad Hill",
              "caption": "O palco do duelo de três mais famoso do cinema."
            }
          }
        ]
      },
      {
        "tab": "Dirty Harry",
        "kicker": "Parte 02",
        "title": "DIRTY HARRY",
        "intro": "Do faroeste pra cidade grande: o caubói trocou o cavalo pela viatura e virou o policial mais polêmico do cinema.",
        "heroPoster": "fotos/06-dirty-harry.jpg",
        "heroPosition": "50% 45%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "1971",
            "title": "Perseguidor Implacável",
            "paragraphs": [
              "O papel passou antes por <strong>Frank Sinatra, John Wayne e Paul Newman</strong>. Sobrou pro Clint, com direção do parceiro <strong>Don Siegel</strong>.",
              "O vilão, o Escorpião, foi inspirado no <strong>Assassino do Zodíaco</strong>, que aterrorizava San Francisco naquela época. E a pergunta “Do you feel lucky, punk?” entrou pra história."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/06-dirty-harry.jpg",
              "label": "Foto",
              "title": "Harry Callahan e a .44 Magnum",
              "caption": "O tira que fazia justiça do jeito dele."
            }
          },
          {
            "eyebrow": "1973 a 1988",
            "title": "Mais quatro filmes de Harry",
            "paragraphs": [
              "Vieram <strong>Magnum 44</strong> (1973), <strong>Sem Medo da Morte</strong> (1976), <strong>Impacto Fulminante</strong> (1983) e <strong>Dirty Harry na Lista Negra</strong> (1988).",
              "Impacto Fulminante é o único que o próprio Clint dirigiu. E no último aparece um tal de <strong>Jim Carrey</strong>, novinho, fazendo um roqueiro."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Foto de um dos filmes da série",
              "caption": "Cinco filmes, quase duas décadas de Harry."
            }
          },
          {
            "eyebrow": "O bordão",
            "title": "Go ahead, make my day",
            "paragraphs": [
              "A frase de Impacto Fulminante ficou tão famosa que o presidente <strong>Ronald Reagan</strong> usou num discurso em 1985.",
              "E a .44 Magnum do Harry fez a procura por esse revólver explodir nos Estados Unidos. <strong>Poucos personagens mudaram tanto a cultura pop</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Clint em Impacto Fulminante",
              "caption": "O filme do bordão mais famoso da carreira dele."
            }
          }
        ]
      },
      {
        "tab": "Os Imperdoáveis",
        "kicker": "Parte 03",
        "title": "OS IMPERDOÁVEIS",
        "intro": "O homem que ajudou a criar o mito do faroeste foi o mesmo que desmontou esse mito, peça por peça.",
        "heroPoster": "fotos/01-josey-wales.jpg",
        "heroPosition": "50% 45%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "1976",
            "title": "Antes: Josey Wales, o Fora da Lei",
            "paragraphs": [
              "O Clint começou o filme como ator e terminou como diretor, depois de demitir o diretor original.",
              "A briga foi tão feia que o sindicato dos diretores criou uma regra pra impedir que isso se repita, conhecida até hoje como <strong>Eastwood Rule</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/01-josey-wales.jpg",
              "label": "Foto",
              "title": "Josey Wales, o Fora da Lei (1976)",
              "caption": "O faroeste que já mostrava o Clint diretor."
            }
          },
          {
            "eyebrow": "1992",
            "title": "O faroeste que matou o faroeste",
            "paragraphs": [
              "O Clint comprou o roteiro anos antes e <strong>esperou envelhecer</strong> pra ter a idade certa do personagem: um pistoleiro aposentado que volta pra um último trabalho.",
              "Aqui a violência não tem glamour nenhum. Matar pesa, e o herói não é herói. O filme é dedicado a <strong>Sergio e Don</strong>: Leone e Siegel, os dois mestres dele."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Foto de Os Imperdoáveis",
              "caption": "William Munny, o pistoleiro que queria esquecer o passado."
            }
          },
          {
            "eyebrow": "O Oscar",
            "title": "Quatro estatuetas",
            "paragraphs": [
              "Levou <strong>Melhor Filme, Melhor Diretor, Ator Coadjuvante</strong> pro Gene Hackman e <strong>Montagem</strong>.",
              "Foi a consagração definitiva: <strong>o caubói do faroeste espaguete virou um dos maiores diretores de Hollywood</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Clint com o Oscar de 1993",
              "caption": "A noite em que o ator virou autor de vez."
            }
          }
        ]
      },
      {
        "tab": "Menina de Ouro",
        "kicker": "Parte 04",
        "title": "MENINA DE OURO",
        "intro": "Doze anos depois, aos 74, ele voltou ao palco do Oscar. E de novo saiu com as estatuetas principais.",
        "stories": [
          {
            "eyebrow": "2004",
            "title": "O treinador e a lutadora",
            "paragraphs": [
              "Clint é Frankie Dunn, um treinador de boxe velho e fechado que aceita treinar uma garçonete teimosa, vivida pela <strong>Hilary Swank</strong>, com <strong>Morgan Freeman</strong> narrando a história.",
              "O que começa como filme de luta vira um dos dramas mais pesados da carreira dele."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Foto de Menina de Ouro",
              "caption": "Frankie Dunn e Maggie Fitzgerald."
            }
          },
          {
            "eyebrow": "O Oscar",
            "title": "Mais quatro estatuetas",
            "paragraphs": [
              "Levou <strong>Melhor Filme, Melhor Diretor, Melhor Atriz</strong> pra Hilary Swank e <strong>Ator Coadjuvante</strong> pro Morgan Freeman.",
              "Com 74 anos, o Clint virou na época <strong>o diretor mais velho a ganhar o Oscar</strong>. E ainda compôs a trilha do filme."
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Clint, Hilary Swank e Morgan Freeman no Oscar",
              "caption": "A segunda dobradinha de Filme e Diretor."
            }
          }
        ]
      },
      {
        "tab": "Gran Torino",
        "kicker": "Parte 05",
        "title": "GRAN TORINO E A RETA FINAL",
        "intro": "Já passando dos 70, ele entregou alguns dos personagens mais marcantes da carreira. E não parou até depois dos 90.",
        "heroPoster": "fotos/04-gran-torino-rifle.jpg",
        "heroPosition": "50% 45%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "2008",
            "title": "Gran Torino",
            "paragraphs": [
              "Walt Kowalski é um veterano da Guerra da Coreia, rabugento e cheio de preconceito, que acaba protegendo a família de imigrantes vizinha. Boa parte do elenco nunca tinha atuado antes.",
              "Virou uma das maiores bilheterias da carreira dele, e no fim é o próprio Clint quem <strong>canta a música dos créditos</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/04-gran-torino-rifle.jpg",
              "label": "Foto",
              "title": "Walt Kowalski em Gran Torino",
              "caption": "Get off my lawn: o velho que não leva desaforo pra casa."
            }
          },
          {
            "eyebrow": "Atrás da câmera",
            "title": "Dirigindo a si mesmo",
            "paragraphs": [
              "Ator e diretor no mesmo set, filmando rápido e com poucas tomadas, do jeito que ele sempre gostou.",
              "<strong>Era assim desde a Malpaso</strong>: pouco gasto, equipe fiel e nada de enrolação."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/05-gran-torino-claquete.jpg",
              "label": "Foto",
              "title": "Clint com a claquete de Gran Torino",
              "caption": "C. Eastwood escrito na claquete."
            }
          },
          {
            "eyebrow": "2018 a 2024",
            "title": "A Mula, Cry Macho e Jurado Nº 2",
            "paragraphs": [
              "Em <strong>A Mula</strong> (2018), aos 88, ele vive um idoso que vira transportador de droga, numa história baseada em fatos reais. Em <strong>Cry Macho</strong> (2021), aos 91, volta a montar em cavalo.",
              "<strong>Jurado Nº 2</strong> (2024), só como diretor, foi o último filme. <strong>Mais de 70 anos de carreira, até o fim do jeito dele.</strong>"
            ],
            "media": {
              "provider": "image",
              "src": "",
              "label": "Foto",
              "title": "Clint nos últimos filmes",
              "caption": "O mesmo olhar, até o último trabalho."
            }
          }
        ]
      }
  ]
};
