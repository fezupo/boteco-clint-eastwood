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
        "intro": "Três filmes italianos, filmados na Espanha, com orçamento de troco. Foi aqui que o caubói da TV americana virou lenda do cinema.",
        "heroPoster": "fotos/02-sad-hill.jpg",
        "heroPosition": "50% 45%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "Antes de tudo",
            "title": "O papel que ninguém quis",
            "paragraphs": [
              "Henry Fonda, Charles Bronson e James Coburn recusaram o papel. Quem indicou o Clint foi o ator <strong>Richard Harrison</strong>, que depois disse que talvez a maior contribuição dele pro cinema tenha sido recusar e passar a vez.",
              "O Clint estava de saco cheio de fazer o Rowdy Yates em Rawhide e topou ir pra Europa por um cachê de <strong>15 mil dólares</strong>."
            ],
            "gallery": [
              {
                "src": "fotos/01-dolares-rawhide.jpg",
                "title": "Clint em Rawhide",
                "caption": "O caubói da TV antes da Itália."
              },
              {
                "src": "fotos/02-dolares-clint-leone-set.jpg",
                "title": "Clint e Sergio Leone no set",
                "caption": "O começo da parceria que mudou o faroeste."
              }
            ]
          },
          {
            "eyebrow": "1964",
            "title": "Por um Punhado de Dólares",
            "paragraphs": [
              "O filme ia se chamar <strong>O Magnífico Estrangeiro</strong>. O título novo só veio dias antes da estreia.",
              "É uma refilmagem não autorizada de <strong>Yojimbo</strong>, do Akira Kurosawa. A produtora japonesa processou e ganhou, e o Kurosawa acabou faturando mais com o acordo do que com o próprio Yojimbo."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/03-dolares-punhado-chegada.jpg",
              "label": "Foto",
              "title": "A chegada do Homem Sem Nome",
              "caption": "O Homem Sem Nome chegando na cidade."
            }
          },
          {
            "eyebrow": "O figurino",
            "title": "Poncho, charuto e olhar apertado",
            "paragraphs": [
              "O Clint levou de Hollywood a calça jeans, o colete de pele de carneiro e os charutos. O <strong>poncho</strong> foi achado na Espanha e escolhido pelo Leone e pelo figurinista Carlo Simi.",
              "Aquele olhar apertado famoso vinha do sol forte somado aos refletores do set. E o Leone brincava que o Clint tinha só <strong>duas expressões: com chapéu e sem chapéu</strong>."
            ],
            "gallery": [
              {
                "src": "fotos/04-dolares-poncho.jpg",
                "title": "O poncho",
                "caption": "A peça que virou símbolo do faroeste espaguete."
              },
              {
                "src": "fotos/05-dolares-olhar-apertado.jpg",
                "title": "O olhar apertado",
                "caption": "Sol e refletor: o close mais copiado do gênero."
              },
              {
                "src": "fotos/06-dolares-charuto.jpg",
                "title": "O charuto",
                "caption": "Mais um item que ele trouxe de casa."
              }
            ]
          },
          {
            "eyebrow": "1965",
            "title": "Por uns Dólares a Mais",
            "paragraphs": [
              "Agora ao lado de <strong>Lee Van Cleef</strong>, como dois caçadores de recompensa atrás do mesmo bandido. O cachê pulou pra <strong>50 mil dólares</strong>.",
              "Curiosidade: num processo da produtora do primeiro filme, um tribunal italiano decidiu que o Manco desse filme <strong>não é o mesmo personagem</strong> do Joe do primeiro. Os três filmes só chegaram aos Estados Unidos em 1967, todos no mesmo ano, e o Clint virou astro por lá."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/07-dolares-clint-lee-van-cleef.jpg",
              "label": "Foto",
              "title": "Clint e Lee Van Cleef",
              "caption": "Os caçadores de recompensa de Por uns Dólares a Mais."
            }
          },
          {
            "eyebrow": "1966",
            "title": "Três Homens em Conflito",
            "paragraphs": [
              "O cachê virou <strong>250 mil dólares mais 10% dos lucros</strong>, mais do que o orçamento inteiro do primeiro filme. Mesmo assim o Clint hesitou, com medo de ser ofuscado pelo Tuco do <strong>Eli Wallach</strong>.",
              "E teve até o Orson Welles avisando o Leone que filme de Guerra Civil era veneno de bilheteria. Deu no que deu: virou um dos faroestes mais famosos de todos os tempos."
            ],
            "gallery": [
              {
                "src": "fotos/08-dolares-blondie.jpg",
                "title": "O Bom: Clint como Blondie",
                "caption": "O Homem Sem Nome no fim da trilogia."
              },
              {
                "src": "fotos/09-dolares-sentenza-angel-eyes.jpg",
                "title": "O Mau: Lee Van Cleef como Sentenza",
                "caption": "O vilão de olhar gelado."
              },
              {
                "src": "fotos/10-dolares-tuco.jpg",
                "title": "O Feio: Eli Wallach como Tuco",
                "caption": "O personagem que rouba o filme."
              }
            ]
          },
          {
            "eyebrow": "Sad Hill",
            "title": "O cemitério que nunca enterrou ninguém",
            "paragraphs": [
              "O cemitério do duelo final foi desenhado pelo Carlo Simi e construído pelo <strong>exército espanhol</strong>, perto de Burgos: cerca de <strong>5 mil túmulos falsos</strong>. Depois das filmagens, ficou abandonado por décadas.",
              "Em 2015, fãs voluntários desenterraram e restauraram tudo. A história virou o documentário <strong>Desenterrando Sad Hill</strong> (2017), com participação do Clint, do Ennio Morricone e do James Hetfield, do Metallica, banda que abre os shows com The Ecstasy of Gold, a música desse duelo."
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
            "eyebrow": "O elenco",
            "title": "Ninguém queria o Harry",
            "paragraphs": [
              "O <strong>Paul Newman</strong> recusou por discordar da política do personagem, e foi ele quem indicou o Clint. O <strong>Frank Sinatra</strong> chegou a negociar, mas desistiu: a .44 Magnum pesava demais pra mão que ele tinha machucado anos antes em Sob o Domínio do Mal.",
              "John Wayne, Steve McQueen e Robert Mitchum também aparecem na lista de nomes que passaram pelo papel."
            ],
            "gallery": [
              {
                "src": "fotos/11-dirty-harry-papel.jpg",
                "title": "Harry Callahan",
                "caption": "O papel que sobrou pro Clint."
              },
              {
                "src": "fotos/12-dirty-harry-clint-don-siegel-set.jpg",
                "title": "Clint e Don Siegel no set",
                "caption": "A dupla que fez o filme acontecer."
              }
            ]
          },
          {
            "eyebrow": "1971",
            "title": "Perseguidor Implacável",
            "paragraphs": [
              "Direção do parceiro <strong>Don Siegel</strong> e produção da Malpaso, a empresa do Clint. O vilão, o Escorpião, foi inspirado no <strong>Assassino do Zodíaco</strong>, que aterrorizava San Francisco naquela época.",
              "Custou 4 milhões de dólares e faturou 36 milhões. E a pergunta “Do you feel lucky, punk?” entrou pra história."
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
            "eyebrow": "A arma",
            "title": "A .44 Magnum",
            "paragraphs": [
              "O revólver do Harry é um <strong>Smith & Wesson Model 29</strong>, e as vendas dele dispararam depois do filme.",
              "Curiosidade de bastidor: em 1971 não existia bala de festim nesse calibre, então a produção teve que improvisar pras cenas de tiro."
            ],
            "gallery": [
              {
                "src": "fotos/13-dirty-harry-44-magnum-close.jpg",
                "title": "A .44 Magnum em close",
                "caption": "O revólver mais famoso do cinema."
              },
              {
                "src": "fotos/14-dirty-harry-apontando-arma.jpg",
                "title": "Harry apontando a arma",
                "caption": "A pose que virou pôster no mundo inteiro."
              }
            ]
          },
          {
            "eyebrow": "1973 a 1988",
            "title": "Mais quatro filmes de Harry",
            "paragraphs": [
              "Vieram <strong>Magnum 44</strong> (1973), <strong>Sem Medo da Morte</strong> (1976), <strong>Impacto Fulminante</strong> (1983) e <strong>Dirty Harry na Lista Negra</strong> (1988). Impacto Fulminante é o único que o próprio Clint dirigiu.",
              "O último tem o <strong>Liam Neeson</strong> no primeiro filme de ação dele e o <strong>Jim Carrey</strong> no primeiro papel dramático, fazendo o roqueiro Johnny Squares."
            ],
            "gallery": [
              {
                "src": "fotos/15-magnum-force.jpg",
                "title": "Magnum 44 (1973)",
                "caption": "Harry contra policiais justiceiros."
              },
              {
                "src": "fotos/16-the-enforcer.jpg",
                "title": "Sem Medo da Morte (1976)",
                "caption": "Harry ganha uma parceira."
              },
              {
                "src": "fotos/17-the-dead-pool.jpg",
                "title": "Dirty Harry na Lista Negra (1988)",
                "caption": "Com Liam Neeson e Jim Carrey."
              }
            ]
          },
          {
            "eyebrow": "1983",
            "title": "Go ahead, make my day",
            "paragraphs": [
              "A frase de Impacto Fulminante ficou em <strong>sexto lugar</strong> na lista das maiores frases do cinema do American Film Institute.",
              "Em março de 1985, o presidente <strong>Ronald Reagan</strong> usou a frase pra ameaçar vetar um aumento de impostos no Congresso. <strong>Poucos personagens mudaram tanto a cultura pop.</strong>"
            ],
            "media": {
              "provider": "image",
              "src": "fotos/18-sudden-impact.jpg",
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
            "title": "Josey Wales, o Fora da Lei",
            "paragraphs": [
              "O filme começou com o diretor <strong>Philip Kaufman</strong>, mas o Clint se irritou com o jeito lento e detalhista dele e, poucas semanas depois, mandou demitir. Terminou o filme ele mesmo.",
              "O sindicato dos diretores multou a produção em <strong>60 mil dólares</strong> e criou uma regra proibindo ator ou produtor de demitir o diretor e assumir o lugar dele. Até hoje ela é chamada de <strong>Eastwood Rule</strong>."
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
            "eyebrow": "O roteiro",
            "title": "Uma história que esperou 16 anos",
            "paragraphs": [
              "O roteirista <strong>David Webb Peoples</strong> escreveu o texto em 1976, com o título The William Munny Killings. Passou até pelas mãos do Francis Ford Coppola.",
              "O Clint comprou os direitos em 1983 e <strong>esperou envelhecer</strong> pra ter a idade certa do personagem. Na hora de filmar, mexeu em quase nada: trocou praticamente só o título."
            ],
            "gallery": [
              {
                "src": "fotos/19-imperdoaveis-munny.jpg",
                "title": "Clint como William Munny",
                "caption": "O pistoleiro aposentado que volta pra um último trabalho."
              },
              {
                "src": "fotos/20-imperdoaveis-little-bill.jpg",
                "title": "Gene Hackman como Little Bill",
                "caption": "O xerife que levou o Oscar de Ator Coadjuvante."
              }
            ]
          },
          {
            "eyebrow": "1992",
            "title": "O faroeste que matou o faroeste",
            "paragraphs": [
              "Aqui a violência não tem glamour: matar pesa, e o herói não é herói. Os quatro atores principais tinham entre 55 e 62 anos, contra a ideia de que elenco mais velho não leva público ao cinema.",
              "Levou: faturou cerca de <strong>159 milhões de dólares</strong> no mundo. E fecha com a dedicatória <strong>“Para Sergio e Don”</strong>: Leone e Siegel, os dois mestres dele."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/21-imperdoaveis-munny-chuva-climax-saloon.jpg",
              "label": "Foto",
              "title": "Munny na chuva, no clímax do filme",
              "caption": "A cena do saloon que fecha o acerto de contas."
            }
          },
          {
            "eyebrow": "O Oscar",
            "title": "Quatro estatuetas",
            "paragraphs": [
              "Foram <strong>nove indicações</strong>, as primeiras da carreira do Clint, inclusive como ator. Levou quatro: <strong>Melhor Filme, Melhor Diretor, Ator Coadjuvante</strong> pro Gene Hackman e <strong>Montagem</strong> pro Joel Cox.",
              "Foi a consagração: <strong>o caubói do faroeste espaguete virou um dos maiores diretores de Hollywood</strong>."
            ],
            "gallery": [
              {
                "src": "fotos/22-imperdoaveis-clint-oscar-1993.jpg",
                "title": "Clint com o Oscar de 1993",
                "caption": "A noite em que o ator virou autor de vez."
              },
              {
                "src": "fotos/23-imperdoaveis-hackman-oscar.jpg",
                "title": "Gene Hackman com o Oscar",
                "caption": "Little Bill premiado."
              }
            ]
          }
        ]
      },
      {
        "tab": "Menina de Ouro",
        "kicker": "Parte 04",
        "title": "MENINA DE OURO",
        "intro": "Doze anos depois, aos 74, ele voltou ao palco do Oscar. E de novo saiu com as estatuetas principais.",
        "heroPoster": "fotos/24-menina-ouro-frankie-maggie.jpg",
        "heroPosition": "50% 40%",
        "heroTone": "warm",
        "heroLayout": "landscape",
        "stories": [
          {
            "eyebrow": "O projeto",
            "title": "O filme que o estúdio não queria",
            "paragraphs": [
              "A Warner leu o roteiro e torceu o nariz. O Clint avisou que ia fazer o filme <strong>de qualquer jeito</strong>.",
              "A história vem dos contos do livro <strong>Rope Burns</strong>, de F.X. Toole, adaptados pelo Paul Haggis. Clint é Frankie Dunn, um treinador de boxe fechado que aceita treinar uma garçonete teimosa, vivida pela <strong>Hilary Swank</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/24-menina-ouro-frankie-maggie.jpg",
              "label": "Foto",
              "title": "Frankie e Maggie no ringue",
              "caption": "Frankie Dunn e Maggie Fitzgerald."
            }
          },
          {
            "eyebrow": "Bastidores",
            "title": "37 dias de filmagem",
            "paragraphs": [
              "O filme foi rodado em <strong>37 dias</strong>, dois a menos do que o previsto. A Hilary Swank treinou tão pesado que pegou uma infecção numa bolha no pé.",
              "A rival dela no ringue, a Billie “Urso Azul”, é a <strong>Lucia Rijker</strong>, boxeadora de verdade, considerada uma das melhores do mundo. E o <strong>Morgan Freeman</strong> narra a história como o Scrap."
            ],
            "gallery": [
              {
                "src": "fotos/25-menina-ouro-hilary-swank-treinando.jpg",
                "title": "Hilary Swank treinando",
                "caption": "A preparação pesada da Maggie."
              },
              {
                "src": "fotos/26-menina-ouro-morgan-freeman-scrap.jpg",
                "title": "Morgan Freeman como Scrap",
                "caption": "O narrador e amigo do Frankie."
              },
              {
                "src": "fotos/27-menina-ouro-lucia-rijker-billie-blue-bear.jpg",
                "title": "Lucia Rijker como Billie",
                "caption": "A boxeadora de verdade no papel da rival."
              }
            ]
          },
          {
            "eyebrow": "O diretor",
            "title": "Clint, o maestro",
            "paragraphs": [
              "Além de dirigir e atuar, o Clint <strong>compôs a trilha</strong> do filme.",
              "E no set ele tinha um costume famoso: em vez de gritar “ação” e “corta”, ele só dizia <strong>“okay”</strong>."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/28-menina-ouro-clint-dirigindo-set.jpg",
              "label": "Foto",
              "title": "Clint dirigindo Menina de Ouro",
              "caption": "Diretor, ator e compositor no mesmo filme."
            }
          },
          {
            "eyebrow": "O Oscar",
            "title": "Mais quatro estatuetas",
            "paragraphs": [
              "Levou <strong>Melhor Filme, Melhor Diretor, Melhor Atriz</strong> pra Hilary Swank e <strong>Ator Coadjuvante</strong> pro Morgan Freeman. Faturou mais de 200 milhões de dólares no mundo.",
              "Aos 74 anos, o Clint virou <strong>o diretor mais velho a ganhar o Oscar</strong>, passando o Roman Polanski, que tinha 68. Esse recorde segue com ele."
            ],
            "gallery": [
              {
                "src": "fotos/29-menina-ouro-clint-oscar-diretor-2005.jpg",
                "title": "Clint com o Oscar de Melhor Diretor",
                "caption": "O diretor mais velho a vencer."
              },
              {
                "src": "fotos/30-menina-ouro-hilary-freeman-estatuetas-oscar.jpg",
                "title": "Os premiados de 2005",
                "caption": "Hilary Swank e Morgan Freeman com as estatuetas, junto com outros premiados da noite."
              }
            ]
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
            "title": "Walt Kowalski",
            "paragraphs": [
              "Um veterano da Guerra da Coreia, rabugento e cheio de preconceito, que vive em Detroit e acaba protegendo a família de imigrantes da casa ao lado. Foi o primeiro papel do Clint desde Menina de Ouro.",
              "Custou entre 25 e 33 milhões de dólares e faturou <strong>270 milhões</strong> no mundo."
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
            "eyebrow": "O elenco",
            "title": "Gente que nunca tinha atuado",
            "paragraphs": [
              "Foi o <strong>primeiro grande filme americano com elenco Hmong</strong>. Dos dez atores Hmong escolhidos, <strong>só um já tinha atuado antes</strong>. Parte deles foi achada num torneio de futebol da comunidade em Michigan.",
              "O protagonista jovem, o Thao, é o Bee Vang, que tinha 16 anos na época."
            ],
            "gallery": [
              {
                "src": "fotos/31-gran-torino-thao.jpg",
                "title": "Bee Vang como Thao",
                "caption": "O vizinho que o Walt resolve proteger."
              },
              {
                "src": "fotos/32-gran-torino-sue.jpg",
                "title": "Ahney Her como Sue",
                "caption": "A irmã do Thao, que quebra o gelo com o Walt."
              }
            ]
          },
          {
            "eyebrow": "Coisa de família",
            "title": "Gran Torino em casa",
            "paragraphs": [
              "A cachorra do Walt, a <strong>Daisy</strong>, é a cachorra de verdade da família Eastwood. O filho <strong>Scott Eastwood</strong> está no elenco e a trilha é do outro filho, o <strong>Kyle Eastwood</strong>, com Michael Stevens.",
              "E no fim é o próprio Clint quem <strong>canta a música-tema</strong>, junto com o Jamie Cullum."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/05-gran-torino-claquete.jpg",
              "label": "Foto",
              "title": "Clint com a claquete de Gran Torino",
              "caption": "Diretor e ator na mesma cena."
            }
          },
          {
            "eyebrow": "2018",
            "title": "A Mula",
            "paragraphs": [
              "Aos 88 anos, ele lançou <strong>dois filmes no mesmo ano</strong>: 15h17: Trem para Paris e A Mula.",
              "Em A Mula ele vive um idoso que vira transportador do Cartel de Sinaloa, numa história baseada na reportagem do New York Times sobre o <strong>Leo Sharp</strong>, um veterano de guerra que virou a mula mais velha do cartel. Com Bradley Cooper, faturou mais de 170 milhões de dólares."
            ],
            "media": {
              "provider": "image",
              "src": "fotos/33-a-mula-clint-eastwood.jpg",
              "label": "Foto",
              "title": "Clint em A Mula",
              "caption": "Earl Stone, o idoso que virou mula do cartel."
            }
          },
          {
            "eyebrow": "2021 e 2024",
            "title": "Cry Macho e Jurado Nº 2",
            "paragraphs": [
              "Em <strong>Cry Macho</strong>, aos 91, ele virou o ator mais velho a estrelar um filme com o nome acima do título.",
              "<strong>Jurado Nº 2</strong> (2024), com Nicholas Hoult, ele só dirigiu. A Warner lançou em menos de 50 salas antes de mandar pro streaming. Foi o último filme. <strong>Mais de 70 anos de carreira, até o fim do jeito dele.</strong>"
            ],
            "gallery": [
              {
                "src": "fotos/34-cry-macho-clint-eastwood.jpg",
                "title": "Clint em Cry Macho",
                "caption": "De volta ao chapéu de caubói, aos 91."
              },
              {
                "src": "fotos/35-juror-no-2-bastidores.jpg",
                "title": "Bastidores de Jurado Nº 2",
                "caption": "O último filme, só atrás da câmera."
              }
            ]
          }
        ]
      }
  ]
};
