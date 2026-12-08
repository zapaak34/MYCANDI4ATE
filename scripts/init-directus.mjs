#!/usr/bin/env node
/**
 * Initialise Directus : collections i18n, permissions, rôles et Flow de rebuild.
 * Idempotent. À lancer une fois la stack démarrée :
 *   node scripts/init-directus.mjs
 */
import { readFileSync } from 'node:fs';
import { createHmac } from 'node:crypto';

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
const ADMIN_EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || env.DIRECTUS_ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || env.DIRECTUS_ADMIN_PASSWORD;
const BUILD_SECRET = env.BUILD_WEBHOOK_SECRET || '';
const AUTO_REBUILD_URL = process.env.BUILDER_URL || 'http://builder:8787/rebuild';

let token = '';
let log = (...args) => console.log(...args);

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
  let body = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = text; }
  if (!res.ok) {
    const err = new Error(`${options.method || 'GET'} ${path} -> ${res.status}: ${text.slice(0, 300)}`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

async function login() {
  const res = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  token = res.data.access_token;
}

async function collectionExists(name) {
  try {
    await api(`/collections/${name}`);
    return true;
  } catch (error) {
    if (error.status === 403 || error.status === 404) return false;
    throw error;
  }
}

async function ensureCollection(name, meta, schema = {}) {
  if (await collectionExists(name)) {
    log(`= collection ${name}`);
    return;
  }
  await api('/collections', {
    method: 'POST',
    body: JSON.stringify({ collection: name, meta, schema }),
  });
  log(`+ collection ${name}`);
}

async function fieldExists(collection, field) {
  try {
    await api(`/fields/${collection}/${field}`);
    return true;
  } catch (error) {
    if (error.status === 403 || error.status === 404) return false;
    throw error;
  }
}

async function ensureField(collection, field, type, meta = {}, schema = {}) {
  if (await fieldExists(collection, field)) return;
  await api(`/fields/${collection}`, {
    method: 'POST',
    body: JSON.stringify({ field, type, meta, schema }),
  });
  log(`  + field ${collection}.${field}`);
}

async function ensurePk(collection) {
  await ensureField(collection, 'id', 'integer', { hidden: true, readonly: true, interface: 'input' }, {
    is_primary_key: true,
    has_auto_increment: true,
  });
}

async function relationExists(collection, field) {
  try {
    const res = await api(`/relations/${collection}/${field}`);
    return Boolean(res.data);
  } catch (error) {
    if (error.status === 403 || error.status === 404) return false;
    throw error;
  }
}

async function ensureM2O(collection, field, related, type = 'integer', oneField = null) {
  await ensureField(collection, field, type, { interface: 'select-dropdown-m2o' }, {});
  if (await relationExists(collection, field)) return;
  const meta = { many_collection: collection, many_field: field, one_collection: related };
  if (oneField) meta.one_field = oneField;
  await api('/relations', {
    method: 'POST',
    body: JSON.stringify({
      collection,
      field,
      related_collection: related,
      meta,
      schema: { on_delete: 'SET NULL' },
    }),
  });
  log(`  + relation ${collection}.${field} -> ${related}`);
}

async function ensureTranslations(parent, fields) {
  const name = `${parent}_translations`;
  await ensureCollection(name, { icon: 'translate', note: `Traductions de ${parent}`, hidden: false });
  await ensurePk(name);
  await ensureM2O(name, `${parent}_id`, parent, 'integer', 'translations');
  await ensureField(
    name,
    'languages_code',
    'string',
    {
      interface: 'select-dropdown',
      options: { choices: [{ text: 'Français', value: 'fr' }, { text: 'English', value: 'en' }] },
      required: true,
    },
    {},
  );
  for (const [field, type] of fields) {
    await ensureField(
      name,
      field,
      type,
      { interface: type === 'text' ? 'input-multiline' : type === 'json' ? 'input-code' : 'input' },
      {},
    );
  }
  await ensureField(
    parent,
    'translations',
    'alias',
    { interface: 'list-o2m', special: ['o2m'], options: { template: '{{title}}', enableCreate: true, enableSelect: true } },
    {},
  );
}

async function ensurePermissions(policy, collection, action, fields, permissions = {}) {
  const existing = await api(
    `/permissions?filter[policy][_eq]=${policy}&filter[collection][_eq]=${collection}&filter[action][_eq]=${action}&limit=1`,
  );
  const body = { policy, collection, action, fields, permissions, validation: {}, presets: {} };
  if (existing?.data?.length) {
    await api(`/permissions/${existing.data[0].id}`, { method: 'PATCH', body: JSON.stringify(body) });
  } else {
    await api('/permissions', { method: 'POST', body: JSON.stringify(body) });
  }
}

async function ensurePolicy(name, options = {}) {
  const found = await api(`/policies?filter[name][_eq]=${encodeURIComponent(name)}&limit=1`);
  if (found?.data?.length) return found.data[0].id;
  const res = await api('/policies', {
    method: 'POST',
    body: JSON.stringify({ name, icon: 'verified_user', app_access: true, admin_access: false, ...options }),
  });
  log(`+ policy ${name}`);
  return res.data.id;
}

async function ensureRole(name, policyId) {
  const found = await api(`/roles?filter[name][_eq]=${encodeURIComponent(name)}&limit=1`);
  let roleId = found?.data?.[0]?.id;
  if (!roleId) {
    const res = await api('/roles', { method: 'POST', body: JSON.stringify({ name, icon: 'badge' }) });
    roleId = res.data.id;
    log(`+ role ${name}`);
  }
  const access = await api(`/access?filter[role][_eq]=${roleId}&filter[policy][_eq]=${policyId}&limit=1`);
  if (!access?.data?.length) {
    await api('/access', { method: 'POST', body: JSON.stringify({ role: roleId, policy: policyId }) });
    log(`  + access ${name} -> policy`);
  }
  return roleId;
}

async function ensureFlow() {
  const existing = await api('/flows?filter[name][_eq]=Rebuild%20site&limit=1');
  const signature = 'sha256=' + createHmac('sha256', BUILD_SECRET).update('{}').digest('hex');
  const flowBody = {
    name: 'Rebuild site',
    icon: 'refresh',
    color: '#22C55E',
    description: 'Reconstruit le site Astro quand un contenu publié change',
    status: 'active',
    trigger: 'event',
    accountability: 'all',
    options: {
      type: 'filter',
      scope: ['items.create', 'items.update'],
      collections: ['articles', 'events', 'programmes', 'medias'],
    },
  };
  let flowId = existing?.data?.[0]?.id;
  if (flowId) {
    log('= flow Rebuild site');
  } else {
    const res = await api('/flows', { method: 'POST', body: JSON.stringify(flowBody) });
    flowId = res.data.id;
    log('+ flow Rebuild site');
  }
  const ops = await api(`/operations?filter[flow][_eq]=${flowId}&limit=1`);
  if (!ops?.data?.length) {
    await api('/operations', {
      method: 'POST',
      body: JSON.stringify({
        name: 'POST builder',
        key: 'rebuild',
        type: 'request',
        position_x: 19,
        position_y: 1,
        flow: flowId,
        options: {
          method: 'POST',
          url: AUTO_REBUILD_URL,
          headers: [{ header: 'x-signature', value: signature }],
          body: '{}',
        },
      }),
    });
    log('+ operation rebuild');
  }
}

async function main() {
  await login();
  log('Connecté à Directus');

  await ensureCollection('languages', { icon: 'language', note: 'Langues du site' }, {});
  await ensureField('languages', 'code', 'string', { interface: 'input', required: true }, { is_unique: true });
  await ensureField('languages', 'name', 'string', { interface: 'input' }, {});
  for (const language of [{ code: 'fr', name: 'Français' }, { code: 'en', name: 'English' }]) {
    const found = await api(`/items/languages?filter[code][_eq]=${language.code}&limit=1`);
    if (!found?.data?.length) {
      await api('/items/languages', { method: 'POST', body: JSON.stringify(language) });
      log(`+ langue ${language.code}`);
    }
  }

  const contentCollections = {
    programmes: { icon: 'account_tree', note: 'Programme par thème' },
    events: { icon: 'event', note: 'Agenda' },
    articles: { icon: 'article', note: 'Actualités' },
    medias: { icon: 'perm_media', note: 'Médias' },
  };
  for (const [name, meta] of Object.entries(contentCollections)) {
    await ensureCollection(name, { ...meta, hidden: false }, {});
    await ensurePk(name);
    await ensureField(name, 'slug', 'string', { interface: 'input', required: true }, { is_unique: true });
    await ensureField(
      name,
      'status',
      'string',
      {
        interface: 'select-dropdown',
        options: { choices: [{ text: 'Brouillon', value: 'draft' }, { text: 'En relecture', value: 'review' }, { text: 'Publié', value: 'published' }] },
        defaultValue: 'draft',
        width: 'half',
      },
      {},
    );
    await ensureField(name, 'published_at', 'timestamp', { interface: 'datetime', width: 'half' }, {});
  }

  await ensureField('programmes', 'icon', 'string', { interface: 'input', width: 'half' }, {});
  await ensureField('programmes', 'sort', 'integer', { interface: 'input', width: 'half' }, {});
  await ensureM2O('programmes', 'document', 'directus_files', 'uuid');
  await ensureTranslations('programmes', [['title', 'string'], ['intro', 'text'], ['points', 'json']]);

  await ensureField('events', 'start', 'timestamp', { interface: 'datetime', required: true }, {});
  await ensureField('events', 'end', 'timestamp', { interface: 'datetime' }, {});
  await ensureField('events', 'place', 'string', { interface: 'input' }, {});
  await ensureField('events', 'live_url', 'string', { interface: 'input' }, {});
  await ensureTranslations('events', [['title', 'string'], ['description', 'text']]);

  await ensureField('articles', 'date', 'timestamp', { interface: 'datetime', required: true }, {});
  await ensureM2O('articles', 'image', 'directus_files', 'uuid');
  await ensureTranslations('articles', [['title', 'string'], ['excerpt', 'text'], ['body', 'text']]);

  await ensureField('medias', 'url', 'string', { interface: 'input' }, {});
  await ensureField('medias', 'kind', 'string', { interface: 'input' }, {});
  await ensureField('medias', 'title', 'string', { interface: 'input' }, {});

  await ensureCollection('subscribers', { icon: 'group', note: 'Contacts et preuves de consentement' }, {});
  await ensurePk('subscribers');
  for (const [field, type, meta] of [
    ['email', 'string', { interface: 'input', required: true }],
    ['first_name', 'string', { interface: 'input' }],
    ['constituency', 'string', { interface: 'input' }],
    ['status', 'string', { interface: 'select-dropdown', options: { choices: [{ text: 'En attente', value: 'pending' }, { text: 'Confirmé', value: 'confirmed' }, { text: 'Désinscrit', value: 'unsubscribed' }] }, defaultValue: 'pending' }],
    ['consent_at', 'timestamp', { interface: 'datetime' }],
    ['consent_text', 'text', { interface: 'input-multiline' }],
    ['consent_ip', 'string', { interface: 'input', hidden: true }],
    ['confirm_token', 'string', { interface: 'input', hidden: true }],
    ['confirmed_at', 'timestamp', { interface: 'datetime', hidden: true }],
    ['submission_id', 'string', { interface: 'input', hidden: true }],
    ['lang', 'string', { interface: 'input', hidden: true }],
  ]) {
    await ensureField('subscribers', field, type, meta, { is_unique: field === 'email' || field === 'submission_id' });
  }

  await ensureCollection('submissions', { icon: 'inbox', note: 'Messages et signalements' }, {});
  await ensurePk('submissions');
  for (const [field, type, meta] of [
    ['type', 'string', { interface: 'select-dropdown' }],
    ['payload', 'json', { interface: 'input-code' }],
    ['consent_at', 'timestamp', { interface: 'datetime' }],
    ['consent_text', 'text', { interface: 'input-multiline' }],
    ['consent_ip', 'string', { interface: 'input', hidden: true }],
    ['submission_id', 'string', { interface: 'input', hidden: true }],
  ]) {
    await ensureField('submissions', field, type, meta, { is_unique: field === 'submission_id' });
  }

  const policies = await api('/policies?limit=100&fields=id,name,app_access,admin_access');
  const publicPolicy =
    policies.data.find((p) => p.name === 'Public')?.id ||
    policies.data.find((p) => p.name.includes('public'))?.id ||
    'abf8a154-5b1c-4a46-ac9c-7300570f4f17';
  const adminPolicy = policies.data.find((p) => p.name === 'Administrator')?.id;

  const content = Object.keys(contentCollections);
  for (const name of [...content, 'languages']) {
    await ensurePermissions(publicPolicy, name, 'read', ['*'], name === 'languages' ? {} : { status: { _eq: 'published' } });
  }
  for (const name of content) {
    await ensurePermissions(publicPolicy, `${name}_translations`, 'read', ['*'], {});
  }
  await ensurePermissions(publicPolicy, 'directus_files', 'read', ['*'], {});

  const editorPolicy = await ensurePolicy('Éditeur', { app_access: true, admin_access: false, enforce_tfa: true });
  const reviewerPolicy = await ensurePolicy('Relecteur', { app_access: true, admin_access: false, enforce_tfa: true });
  await ensureRole('Éditeur', editorPolicy);
  await ensureRole('Relecteur', reviewerPolicy);

  const editableFields = ['slug', 'date', 'start', 'end', 'place', 'live_url', 'image', 'document', 'icon', 'sort', 'url', 'kind', 'title', 'translations'];
  for (const name of content) {
    await ensurePermissions(editorPolicy, name, 'read', ['*'], {});
    await ensurePermissions(editorPolicy, name, 'create', editableFields, {});
    await ensurePermissions(editorPolicy, name, 'update', editableFields, {});
    await ensurePermissions(editorPolicy, `${name}_translations`, 'read', ['*'], {});
    await ensurePermissions(editorPolicy, `${name}_translations`, 'create', ['*'], {});
    await ensurePermissions(editorPolicy, `${name}_translations`, 'update', ['*'], {});
    await ensurePermissions(editorPolicy, `${name}_translations`, 'delete', ['*'], {});

    await ensurePermissions(reviewerPolicy, name, 'read', ['*'], {});
    await ensurePermissions(reviewerPolicy, name, 'update', ['status', 'published_at'], {});
  }
  await ensurePermissions(editorPolicy, 'directus_files', 'create', ['*'], {});
  await ensurePermissions(editorPolicy, 'directus_files', 'read', ['*'], {});
  await ensurePermissions(editorPolicy, 'directus_files', 'update', ['*'], {});

  if (adminPolicy) {
    await api(`/policies/${adminPolicy}`, { method: 'PATCH', body: JSON.stringify({ enforce_tfa: true }) }).catch((error) => log(`! enforce_tfa admin: ${error.message}`));
  }

  await ensureFlow();

  log('Initialisation Directus terminée.');
}

main().catch((error) => {
  console.error(error.message);
  if (error.body) console.error(JSON.stringify(error.body));
  process.exit(1);
});
