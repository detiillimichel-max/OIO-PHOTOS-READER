# OIO-PHOTOS-READER

Leitor móvel e independente para exibir um catálogo de títulos associados a um álbum do Google Fotos.

## Interface

A página principal mantém somente:
- Identidade OIO MEDIA e botão para abrir o álbum original.
- Catálogo de títulos com duração e miniatura HTTPS opcional.
- Ação para abrir o álbum no Google Fotos.

O cadastro manual, a importação de manifesto e os painéis técnicos não fazem parte da interface principal. O motor e os módulos de validação continuam no repositório para uma integração autorizada futura.

## Limitação do Google Fotos

O link compartilhado é uma referência externa. Ele não fornece automaticamente uma lista de arquivos, miniaturas ou URLs diretas de reprodução. Os cards atuais usam os títulos identificados nas capturas enviadas e abrem o álbum original; não representam links diretos para os vídeos.

A API Google Photos Picker permite listar itens que o titular seleciona explicitamente numa sessão autorizada. Ela não transforma um link público compartilhado numa listagem completa do álbum. O aplicativo não faz scraping, não contorna autenticação e não baixa mídia.

## Catálogo

O arquivo `data/catalog.json` contém a fonte e os metadados iniciais. Para exibir uma capa, um item pode receber `thumbnailUrl` com uma URL HTTPS autorizada. Os dados iniciais têm quatro títulos identificados nas imagens fornecidas.

## Estrutura

| Caminho | Linguagem | Responsabilidade |
|---|---|---|
| `index.html` | HTML, CSS e JavaScript | Interface móvel simplificada e renderização do catálogo |
| `data/catalog.json` | JSON | Álbum de referência e metadados dos títulos |
| `js/catalog-engine.js` | JavaScript ES Modules | Validação, normalização, deduplicação e exportação de metadados |
| `js/photos-reader.js` | JavaScript ES Modules | Validação do link e leitura Picker autorizada |
| `js/metadata.js` | JavaScript ES Modules | Normalização dos itens retornados pela Picker |
| `js/pagination.js` | JavaScript ES Modules | Paginação documentada da Picker API |
| `tests/catalog-engine.test.mjs` | JavaScript (Node.js) | Testes automatizados do motor |
| `.github/workflows/test.yml` | YAML | Execução dos testes no GitHub Actions |

## Testes

Requer Node.js 22:

```bash
node --test tests/catalog-engine.test.mjs
```

## Documentação oficial

- [Google Photos Picker API](https://developers.google.com/photos/picker)
- [Atualizações das APIs Google Fotos](https://developers.google.com/photos/support/updates)
- [Política das APIs Google Fotos](https://developers.google.com/photos/support/api-policy)
