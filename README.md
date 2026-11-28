# Linha do Tempo — Culto de Kosta

Linha do tempo interativa da religião de Kosta (da pré-história a 1890, em linha pontilhada) e do culto M.E.R.C. / M.E.O.U.H.C. (de 1890 até hoje), feita para ser incorporada (embed) no Notion.

## Publicar no GitHub Pages (uma vez só)
1. No repositório, abra **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Selecione a branch **main** e a pasta **/ (root)** e clique em **Save**.
4. Em 1–2 minutos o site estará em: `https://fernandaacqueiroz-sys.github.io/timeline-culto/`

## Incorporar no Notion
1. Na página do Notion, digite `/embed` e cole o link acima.
2. Arraste a borda inferior do bloco para deixá-lo com cerca de **650–750 px** de altura.

### Opções no link
| Parâmetro | Efeito |
|---|---|
| `?tema=escuro` | trava o modo escuro |
| `?tema=claro` | trava o modo claro |
| *(sem parâmetro)* | segue o tema do sistema (escuro por padrão) |
| `?fundo=transparente` | remove o fundo |
| `?ano=1937` | abre a linha já posicionada num ano |

Os parâmetros podem ser combinados: `...timeline-culto/?tema=escuro&ano=1890`

## Editar o conteúdo
Todo o conteúdo fica em **`js/data.js`** (eventos, resumos, cores das eras, influência familiar por década e links da wiki). Cada campo está explicado no topo do arquivo. Para adicionar o link de uma página do Notion a um evento, preencha o campo `wiki: ""` daquele evento.

## Estrutura
- `index.html` — página
- `css/style.css` — visual, temas e animações
- `js/data.js` — conteúdo
- `js/icons.js` — ícones e algarismos Kosthenic
- `js/timeline.js` — montagem e interatividade
- `assets/` — silhueta do lobisomem e símbolo do culto
