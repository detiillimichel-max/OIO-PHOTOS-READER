import { paginate } from "./pagination.js";
import { normalizePickedMediaItem } from "./metadata.js";

const PICKER_API = "https://photospicker.googleapis.com/v1";

/**
 * Validate and retain a shared album URL as an external reference only.
 * The official Picker API does not turn this URL into a listable album.
 */
export function validateSharedAlbumUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !["photos.app.goo.gl", "photos.google.com"].includes(url.hostname)) {
      return { valid: false, reason: "Informe uma URL HTTPS válida do Google Fotos." };
    }
    return { valid: true, url: url.href };
  } catch {
    return { valid: false, reason: "URL inválida." };
  }
}

/**
 * List items explicitly selected by the account owner in a Picker session.
 * The access token must be obtained through the app's OAuth flow and must
 * never be hard-coded or stored in this repository.
 */
export async function readPickerSession({ sessionId, accessToken, pageSize = 100 }) {
  if (!sessionId) throw new Error("sessionId is required");
  if (!accessToken) throw new Error("OAuth accessToken is required");

  const fetchPage = async ({ pageSize: size, pageToken }) => {
    const params = new URLSearchParams({ sessionId, pageSize: String(size) });
    if (pageToken) params.set("pageToken", pageToken);

    const response = await fetch(`${PICKER_API}/mediaItems?${params}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!response.ok) {
      throw new Error(`Google Photos Picker API error: ${response.status}`);
    }
    return response.json();
  };

  const results = [];
  for await (const pageItems of paginate(fetchPage, { pageSize })) {
    results.push(...pageItems.map(normalizePickedMediaItem));
  }
  return results;
}
