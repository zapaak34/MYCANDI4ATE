const DIRECTUS_URL = (import.meta.env.DIRECTUS_URL || process.env.DIRECTUS_URL || '').replace(/\/$/, '');
const TOKEN = import.meta.env.DIRECTUS_STATIC_TOKEN || process.env.DIRECTUS_STATIC_TOKEN || '';

export const directusEnabled = Boolean(DIRECTUS_URL);

/** Lit une collection Directus au build. Renvoie null si le CMS est indisponible (repli local). */
export async function fetchCollection<T>(collection: string, query = 'limit=100&sort=-date_created'): Promise<T[] | null> {
  if (!DIRECTUS_URL) return null;
  try {
    const res = await fetch(`${DIRECTUS_URL}/items/${collection}?${query}`, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {},
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T[] };
    return Array.isArray(json.data) ? json.data : null;
  } catch {
    return null;
  }
}

export function assetUrl(fileId?: string | null, width = 1200): string {
  if (!fileId || !DIRECTUS_URL) return '';
  return `${DIRECTUS_URL}/assets/${fileId}?width=${width}&format=webp&quality=80`;
}
