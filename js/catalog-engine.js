/**
 * OIO Photos Reader - independent catalog engine.
 * This module stores references and metadata only; it does not fetch private
 * Google Photos content, scrape album pages, or download media bytes.
 */

const ALLOWED_TYPES = new Set(["photo", "video", "album", "unknown"]);

function cleanText(value, maxLength = 500) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function requireHttpsUrl(value) {
  let parsed;
  try { parsed = new URL(String(value)); }
  catch { throw new TypeError("Informe uma URL válida."); }
  if (parsed.protocol !== "https:") throw new TypeError("Somente links HTTPS são aceitos.");
  if (parsed.username || parsed.password) throw new TypeError("URLs com usuário ou senha não são aceitas.");
  return parsed.href;
}

export function createAlbumSource(url, title = "Álbum Google Fotos") {
  const safeUrl = requireHttpsUrl(url);
  const host = new URL(safeUrl).hostname.toLowerCase();
  if (!["photos.app.goo.gl", "photos.google.com"].includes(host)) {
    throw new TypeError("A origem precisa ser um link do Google Fotos.");
  }
  return {
    id: "album-" + safeUrl.split("/").filter(Boolean).at(-1),
    title: cleanText(title, 160) || "Álbum Google Fotos",
    provider: "google-photos",
    url: safeUrl,
    status: "reference-only",
    enumerated: false,
    registeredAt: new Date().toISOString(),
    note: "Link externo registrado; itens não enumerados automaticamente."
  };
}

export function normalizeCatalogItem(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new TypeError("Cada item precisa ser um objeto JSON.");
  }
  const title = cleanText(raw.title || raw.filename, 240);
  if (!title) throw new TypeError("Todo item precisa de um título.");
  const url = requireHttpsUrl(raw.url || raw.productUrl);
  const type = ALLOWED_TYPES.has(raw.type) ? raw.type : "unknown";
  const id = cleanText(raw.id, 180) || url;
  return {
    id,
    title,
    type,
    url,
    description: cleanText(raw.description, 500) || null,
    mimeType: cleanText(raw.mimeType, 120) || null,
    thumbnailUrl: raw.thumbnailUrl ? requireHttpsUrl(raw.thumbnailUrl) : null,
    duration: cleanText(raw.duration, 20) || null,
    source: cleanText(raw.source, 80) || "imported",
    addedAt: new Date().toISOString()
  };
}

export function importManifest(manifest, existingItems = []) {
  if (!manifest || typeof manifest !== "object" || !Array.isArray(manifest.items)) {
    throw new TypeError('O JSON precisa conter uma lista "items".');
  }
  const items = [...existingItems];
  const known = new Set(items.flatMap((item) => [String(item.id), String(item.url)]));
  let added = 0;
  let duplicates = 0;

  for (const raw of manifest.items) {
    const item = normalizeCatalogItem(raw);
    if (known.has(String(item.id)) || known.has(String(item.url))) {
      duplicates++;
      continue;
    }
    items.push(item);
    known.add(String(item.id));
    known.add(String(item.url));
    added++;
  }
  return { items, added, duplicates };
}

export function exportCatalog(state) {
  return {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    sources: Array.isArray(state?.sources) ? state.sources : [],
    items: Array.isArray(state?.items) ? state.items : []
  };
}
