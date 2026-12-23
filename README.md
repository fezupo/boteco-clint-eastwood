# Boteco RWX apresenta

O molde das apresentações ao vivo do Boteco RWX: um site editorial dividido em partes (abas), com texto pra ler em voz alta e o vídeo ou a imagem já no ponto certo de cada trecho.

Nasceu da estrutura da live de *Classroom of the Elite* ([ClassroomRWX](https://github.com/fezupo/ClassroomRWX)), sem o conteúdo dela.

## Como fazer uma apresentação nova

1. Neste repositório, clique em **Use this template → Create a new repository** e dê o nome do tema (ex.: `boteco-frieren`). Deixe **Public**.
2. No repositório novo, edite **só o `conteudo.js`**: capa (`meta`), partes, blocos e mídias. O próprio arquivo explica cada campo.
3. Em **Settings → Pages**, escolha **Source: GitHub Actions**. A cada mudança na `main`, o site é publicado em `https://fezupo.github.io/NOME-DO-REPO/`.

## Arquivos

| Arquivo | O que é | Muda por live? |
| --- | --- | --- |
| `conteudo.js` | Capa, partes, textos e mídias | **Sim** |
| `index.html` | Casca da página e carregador | Não |
| `app.js` | Abas, navegação (setas ← →) e montagem dos blocos | Não |
| `styles.css` | Visual do Boteco | Só se quiser outro clima |
| `.github/workflows/pages.yml` | Publicação no GitHub Pages | Não |

## Mídias aceitas

| `provider` | Campos | Observação |
| --- | --- | --- |
| `youtube` | `id`, `start`, `end` (segundos) | Abre já no trecho, com legenda em PT quando houver |
| `dailymotion` | `id` | |
| `gdrive` | `id` (do link de compartilhamento) | O arquivo precisa estar compartilhado como "qualquer pessoa com o link" |
| `image` | `src` | Imagem estática no lugar do vídeo |
| vazio | só `title` | Mostra um espaço reservado na ordem certa |

`media` é opcional: um bloco sem ele fica só com texto.

## Regras que vieram da live de Classroom

- Uma parte curta por aba, pra não virar página infinita durante a transmissão.
- A mídia fica embutida no texto, sem pop-up. Se a mesma fonte tem dois momentos, ela aparece duas vezes, cada uma no seu trecho.
- Nada de rolagem horizontal nas abas: elas se ajustam à largura da tela compartilhada.
- Trecho de episódio, filme ou música de terceiros na tela da live gera bloqueio de Content ID. Para a live, prefira imagem estática e a narração da bancada.
