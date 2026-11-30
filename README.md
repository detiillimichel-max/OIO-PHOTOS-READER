# OIO-PHOTOS-READER

Motor independente para registrar links de álbuns, normalizar metadados autorizados e manter um catálogo portátil para integração futura com OIO MEDIA. Não baixa mídia e não tenta contornar autenticação.

## O que esta versão faz

- Registra o link público do álbum Google Fotos fornecido como referência externa.
- Mostra o álbum no aplicativo e oferece abertura do link original.
- Exibe cards de catálogo com título, tipo, duração e miniatura HTTPS opcional.
- Permite cadastrar itens individualmente com título, tipo e URL HTTPS.
- Importa lotes de metadados por manifesto JSON.
- Normaliza títulos, tipos, descrições e links.
- Evita duplicatas por identificador ou URL.
- Mantém estado local no navegador e exporta o catálogo completo ou apenas os itens.
- Preserva o leitor oficial Google Photos Picker para itens selecionados explicitamente.
- Executa testes automatizados com Node.js em GitHub Actions.

## Limitação importante do Google Fotos

O link `https://photos.app.goo.gl/jdNmRw5qLCMfMEfk7` é armazenado como referência; ele não se transforma automaticamente numa lista de itens pela Picker API. Desde 31 de março de 2025, a API Library deixou de oferecer a antiga leitura geral e os métodos de álbuns compartilhados passaram a retornar `403 PERMISSION_DENIED`. A Picker API lista os itens selecionados pelo usuário numa sessão Picker, não todos os itens de um link público.

Este motor não faz scraping da interface do Google Fotos, não usa endpoints internos não documentados, não contorna autenticação e não afirma ter importado conteúdo que não foi efetivamente fornecido.

## Como usar

1. Abra o aplicativo servido por HTTPS ou por um servidor HTTP local.
2. A fonte do álbum fornecido já aparece no catálogo de fontes.
3. Use **Abrir álbum** para visualizar o conteúdo no Google Fotos.
4. Para catalogar um item, informe título, tipo e um link HTTPS direto que você tenha autorização para usar.
5. Para importar vários itens, cole um JSON no formato:

```json
{
  "items": [
    {
      "id": "item-001",
      "title": "Vídeo 01",
      "type": "video",
      "url": "https://media.example/video.mp4",
      "thumbnailUrl": "https://media.example/capa.jpg",
      "duration": "1:23:45",
      "description": "Descrição opcional"
    }
  ]
}
```

6. Exporte o catálogo JSON para transferi-lo a outro sistema ou integrar com uma API própria do OIO MEDIA.

## Persistência

A aplicação atual é estática: fontes e itens são guardados no `localStorage` do navegador e podem ser exportados em JSON. O catálogo inicial inclui quatro cards de prévia identificados na captura fornecida; eles abrem o álbum original, não um arquivo de vídeo direto. Miniaturas adicionais podem ser informadas por `thumbnailUrl` HTTPS. Ela não grava automaticamente no GitHub nem num banco remoto. Uma integração de gravação remota exige endpoint/backend autenticado; nunca coloque chaves secretas no JavaScript público.

## Estrutura

| Caminho | Linguagem | Responsabilidade |
|---|---|---|
| `index.html` | HTML, CSS e JavaScript | Interface móvel, cadastro, importação e exportação |
| `js/photos-reader.js` | JavaScript ES Modules | Validação de links Google Fotos e leitor Picker autorizado |
| `js/pagination.js` | JavaScript ES Modules | Paginação oficial por `nextPageToken` |
| `js/metadata.js` | JavaScript ES Modules | Normalização dos itens retornados pela Picker |
| `js/catalog-engine.js` | JavaScript ES Modules | Registro de fontes, validação HTTPS, normalização, deduplicação e exportação |
| `data/catalog.json` | JSON | Fonte inicial do álbum e catálogo inicial |
| `tests/catalog-engine.test.mjs` | JavaScript (Node.js) | Testes automatizados do motor |
| `.github/workflows/test.yml` | YAML | Executa os testes em push e pull request |

## Testes

Requer Node.js 22:

```bash
node --test tests/catalog-engine.test.mjs
```

O GitHub Actions executa o mesmo comando automaticamente.

## Documentação

- [Google Photos Picker API](https://developers.google.com/photos/picker)
- [Atualizações das APIs Google Fotos](https://developers.google.com/photos/support/updates)
- [Política das APIs Google Fotos](https://developers.google.com/photos/support/api-policy)

## Segurança

- Apenas URLs HTTPS são aceitas para itens catalogados.
- Tokens OAuth não são armazenados no repositório nem no catálogo.
- URLs temporárias da Picker não são tratadas como links permanentes.
- O aplicativo não baixa os arquivos de mídia.
