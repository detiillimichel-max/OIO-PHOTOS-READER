/**
 * Normalize a Google Photos Picker PickedMediaItem.
 * Keep temporary base URLs as references; never treat them as permanent links.
 */
export function normalizePickedMediaItem(item) {
  if (!item || typeof item !== "object" || !item.id) {
    throw new TypeError("A valid Picker media item with an id is required");
  }

  const file = item.mediaFile || {};
  const metadata = file.mediaFileMetadata || {};
  const mimeType = file.mimeType || "";
  const isVideo = mimeType.startsWith("video/") || item.type === "VIDEO";

  return {
    id: item.id,
    title: file.filename || "Conteúdo sem título",
    filename: file.filename || null,
    type: isVideo ? "video" : "photo",
    mimeType: mimeType || null,
    width: metadata.width ?? null,
    height: metadata.height ?? null,
    baseUrl: file.baseUrl || null,
    source: "google-photos-picker",
    retrievedAt: new Date().toISOString(),
    note: "baseUrl é temporária (aprox. 60 minutos) e exige autorização; não é URL permanente de reprodução."
  };
}
