# Boteco RWX apresenta: Clint Eastwood

Apresentação ao vivo do Boteco RWX sobre Clint Eastwood, criada a partir do molde [boteco-apresentacao](https://github.com/fezupo/boteco-apresentacao).

Site: https://fezupo.github.io/boteco-clint-eastwood/

Pra montar o roteiro, edite **só o `conteudo.js`**: partes (abas), blocos e mídias. O próprio arquivo explica cada campo.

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
