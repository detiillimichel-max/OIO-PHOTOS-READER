/**
 * Pagination helper for Google Photos Picker API responses.
 * Follows only the documented nextPageToken returned by the API.
 */
export async function* paginate(fetchPage, { pageSize = 100, maxPages = 1000 } = {}) {
  if (typeof fetchPage !== "function") throw new TypeError("fetchPage must be a function");
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new RangeError("pageSize must be between 1 and 100");
  }

  let pageToken;
  let pageCount = 0;

  do {
    if (++pageCount > maxPages) throw new Error("Pagination safety limit reached");
    const page = await fetchPage({ pageSize, pageToken });
    if (!page || typeof page !== "object") throw new Error("Invalid API page response");

    yield Array.isArray(page.mediaItems) ? page.mediaItems : [];
    pageToken = page.nextPageToken || undefined;
  } while (pageToken);
}
