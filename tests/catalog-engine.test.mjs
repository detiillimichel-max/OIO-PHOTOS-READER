import test from "node:test";
import assert from "node:assert/strict";
import { createAlbumSource, normalizeCatalogItem, importManifest, exportCatalog } from "../js/catalog-engine.js";

test("registra somente links HTTPS de Google Fotos", () => {
  const source = createAlbumSource("https://photos.app.goo.gl/jdNmRw5qLCMfMEfk7");
  assert.equal(source.provider, "google-photos");
  assert.equal(source.enumerated, false);
  assert.throws(() => createAlbumSource("http://photos.app.goo.gl/example"), /HTTPS/);
  assert.throws(() => createAlbumSource("https://example.com/album"), /Google Fotos/);
});

test("normaliza item e rejeita URL insegura", () => {
  const item = normalizeCatalogItem({ title: "Vídeo 01", type: "video", url: "https://media.example/video.mp4", duration: "1:23:45" });
  assert.equal(item.title, "Vídeo 01");
  assert.equal(item.type, "video");
  assert.equal(item.duration, "1:23:45");
  assert.throws(() => normalizeCatalogItem({ title: "Inválido", url: "javascript:alert(1)" }));
});

test("importa lote e ignora duplicatas por ID ou URL", () => {
  const first = { id: "a1", title: "Foto", url: "https://media.example/a.jpg", type: "photo" };
  const result = importManifest({ items: [first, first] });
  assert.equal(result.added, 1);
  assert.equal(result.duplicates, 1);
  assert.equal(result.items.length, 1);
});

test("exige manifesto com array items", () => {
  assert.throws(() => importManifest({ media: [] }), /items/);
});

test("exporta catálogo com schema versionado", () => {
  const exported = exportCatalog({ sources: [], items: [] });
  assert.equal(exported.schemaVersion, 2);
  assert.deepEqual(exported.items, []);
});
