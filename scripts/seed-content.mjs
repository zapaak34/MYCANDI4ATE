#!/usr/bin/env node
/**
 * Importe le contenu de démonstration (site/src/data/content.ts) dans Directus.
 * Idempotent : ne recrée pas un slug existant. Lancer après init-directus.mjs.
 */
import { readFileSync } from 'node:fs';

const env = Object.fromEntries(
  readFileSync(new URL('../.env', import.meta.url), 'utf8')
    .split('\n')
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => {
      const i = line.indexOf('=');
      return [line.slice(0, i), line.slice(i + 1)];
    }),
);

const BASE = process.env.DIRECTUS_URL || 'http://localhost:8055';
let token = '';

async function api(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  const body = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error(`${options.method || 'GET'} ${path} -> ${res.status}: ${text.slice(0, 300)}`);
  return body;
}

async function login() {
  const res = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: process.env.DIRECTUS_ADMIN_EMAIL || env.DIRECTUS_ADMIN_EMAIL,
      password: process.env.DIRECTUS_ADMIN_PASSWORD || env.DIRECTUS_ADMIN_PASSWORD,
    }),
  });
  token = res.data.access_token;
}

async function exists(collection, slug) {
  const res = await api(`/items/${collection}?filter[slug][_eq]=${encodeURIComponent(slug)}&limit=1`);
  return res.data.length > 0;
}

async function main() {
  const content = await import(`../site/src/data/content.ts?cache=${Date.now()}`);
  await login();

  const programmes = content.programme.fr.themes;
  for (let index = 0; index < programmes.length; index += 1) {
    const theme = programmes[index];
    if (await exists('programmes', theme.id)) continue;
    const en = content.programme.en.themes.find((item) => item.id === theme.id) || theme;
    await api('/items/programmes', {
      method: 'POST',
      body: JSON.stringify({
        slug: theme.id,
        icon: theme.icon,
        sort: index,
        status: 'published',
        published_at: new Date().toISOString(),
        translations: [
          { languages_code: 'fr', title: theme.title, intro: content.programme.fr.intro, points: theme.points },
          { languages_code: 'en', title: en.title, intro: content.programme.en.intro, points: en.points },
        ],
      }),
    });
    console.log(`+ programme ${theme.id}`);
  }

  for (const event of content.events) {
    if (await exists('events', event.slug)) continue;
    await api('/items/events', {
      method: 'POST',
      body: JSON.stringify({
        slug: event.slug,
        start: event.start,
        end: event.end,
        place: event.place,
        live_url: event.liveUrl || null,
        status: 'published',
        published_at: new Date().toISOString(),
        translations: [
          { languages_code: 'fr', title: event.title, description: event.description },
          { languages_code: 'en', title: event.title, description: event.description },
        ],
      }),
    });
    console.log(`+ event ${event.slug}`);
  }

  for (const article of content.articles) {
    if (await exists('articles', article.slug)) continue;
    await api('/items/articles', {
      method: 'POST',
      body: JSON.stringify({
        slug: article.slug,
        date: article.date,
        status: 'published',
        published_at: new Date().toISOString(),
        translations: [
          { languages_code: 'fr', title: article.title, excerpt: article.excerpt, body: article.body },
          { languages_code: 'en', title: article.title, excerpt: article.excerpt, body: article.body },
        ],
      }),
    });
    console.log(`+ article ${article.slug}`);
  }

  console.log('Seed terminé.');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
