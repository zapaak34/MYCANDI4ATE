import { fetchCollection } from './directus';
import { articles as localArticles, events as localEvents, type ArticleItem, type EventItem } from '../data/content';
import type { Lang } from '../i18n/ui';

interface Translation { languages_code?: string; title?: string; excerpt?: string; body?: string; description?: string }
interface ArticleRow { slug?: string; date?: string; translations?: Translation[] }
interface EventRow { slug?: string; start?: string; end?: string; place?: string; live_url?: string; translations?: Translation[] }

function pick(translations: Translation[] | undefined, lang: Lang): Translation | undefined {
  return (translations || []).find((tr) => tr.languages_code === lang) || translations?.[0];
}

export async function loadArticles(lang: Lang): Promise<ArticleItem[]> {
  const rows = await fetchCollection<ArticleRow>('articles', 'limit=100&sort=-date&fields=*,translations.*');
  if (!rows?.length) return localArticles;
  return rows
    .map((row) => {
      const tr = pick(row.translations, lang);
      return {
        slug: row.slug || '',
        date: row.date || '',
        title: tr?.title || '',
        excerpt: tr?.excerpt || '',
        body: tr?.body || '',
      };
    })
    .filter((a) => a.slug && a.title && a.date);
}

export async function loadEvents(lang: Lang): Promise<EventItem[]> {
  const rows = await fetchCollection<EventRow>('events', 'limit=100&sort=start&fields=*,translations.*');
  if (!rows?.length) return localEvents;
  return rows
    .map((row) => {
      const tr = pick(row.translations, lang);
      return {
        slug: row.slug || '',
        start: row.start || '',
        end: row.end || row.start || '',
        place: row.place || '',
        liveUrl: row.live_url || undefined,
        title: tr?.title || '',
        description: tr?.description || '',
      };
    })
    .filter((e) => e.slug && e.title && e.start);
}

interface ProgrammeRow {
  slug?: string;
  icon?: string;
  sort?: number;
  translations?: { languages_code?: string; title?: string; intro?: string; points?: string[] | string }[];
}

export interface ProgrammeData {
  intro: string;
  themes: { id: string; icon: string; title: string; points: string[] }[];
}

export async function loadProgrammes(lang: Lang): Promise<ProgrammeData | null> {
  const rows = await fetchCollection<ProgrammeRow>('programmes', 'limit=100&sort=sort&fields=*,translations.*');
  if (!rows?.length) return null;
  const themes = rows
    .map((row) => {
      const tr = pick(row.translations, lang);
      const points = Array.isArray(tr?.points) ? tr!.points : typeof tr?.points === 'string' ? (() => { try { return JSON.parse(tr!.points) as string[]; } catch { return []; } })() : [];
      return { id: row.slug || '', icon: row.icon || '•', title: tr?.title || '', points };
    })
    .filter((theme) => theme.id && theme.title);
  if (!themes.length) return null;
  return { intro: pick(rows[0].translations, lang)?.intro || '', themes };
}
