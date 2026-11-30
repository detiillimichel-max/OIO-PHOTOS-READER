# OIO-PHOTOS-READER

Laboratório independente para avaliar a importação autorizada de referências de mídia do Google Fotos para o OIO MEDIA, sem baixar os vídeos.

## Estado atual

- A URL compartilhada do álbum é guardada apenas como referência externa.
- A página valida o formato da URL; não tenta enumerar o álbum.
- A leitura de itens foi preparada para a **Google Photos Picker API**, usando uma sessão criada após seleção explícita do usuário.
- A paginação segue o campo oficial `nextPageToken` (até 100 itens por chamada).
- Nenhum token OAuth é embutido, persistido ou enviado ao GitHub.
- O catálogo começa vazio; nenhum conteúdo do álbum foi importado ou verificado.

## Limitação essencial

A URL `https://photos.app.goo.gl/...` não é, por si só, um identificador de sessão da Picker API. A Picker API lista apenas os itens que o usuário selecionou numa sessão Picker. Portanto, este projeto **não promete ler automaticamente os 1.207 itens do álbum compartilhado**.

Os endereços `baseUrl` devolvidos pela Picker são temporários (aproximadamente 60 minutos) e exigem autorização. Para vídeos, o parâmetro documentado `dv` recupera bytes do vídeo; não é garantia de streaming permanente. A reprodução incorporada ainda precisa de uma solução permitida e tecnicamente validada.

## Estrutura

| Caminho | Linguagem | Responsabilidade |
|---|---|---|
| `index.html` | HTML/CSS/JavaScript | Página móvel para validar a URL e explicar o fluxo |
| `js/photos-reader.js` | JavaScript ES Modules | Validação da URL e leitura de sessão Picker autorizada |
| `js/pagination.js` | JavaScript ES Modules | Paginação por `nextPageToken` com limite de segurança |
| `js/metadata.js` | JavaScript ES Modules | Normalização dos metadados recebidos da Picker |
| `data/catalog.json` | JSON | Catálogo inicial vazio e aviso de estado |

## Teste local

Sirva a pasta por um servidor HTTP estático (não abra o HTML como `file://`), por exemplo:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Próximas etapas

1. Criar e configurar um projeto Google Cloud e habilitar a Photos Picker API.
2. Configurar OAuth conforme os requisitos oficiais; manter segredos fora do repositório.
3. Implementar a criação/consulta de sessão Picker e a seleção explícita de itens.
4. Testar um pequeno lote autorizado e verificar metadados/capas.
5. Avaliar separadamente uma experiência de reprodução compatível com os termos e limitações do Google.

## Documentação oficial

- [Google Photos Picker API](https://developers.google.com/photos/picker)
- [Listar e recuperar itens selecionados](https://developers.google.com/photos/picker/guides/media-items)
- [Método mediaItems.list e paginação](https://developers.google.com/photos/picker/reference/rest/v1/mediaItems/list)
- [Política das APIs Google Fotos](https://developers.google.com/photos/support/api-policy)

## Segurança e conformidade

Este laboratório não faz scraping de páginas do Google Fotos, não tenta contornar autenticação, não baixa filmes e não considera links temporários como URLs permanentes. A autorização do usuário e as políticas do Google devem ser respeitadas em qualquer integração futura.
