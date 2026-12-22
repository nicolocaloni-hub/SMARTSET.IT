import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { appsData } from './src/data/apps.ts';
import { notFoundMeta, pages, SITE_URL } from './src/data/pages.ts';
import { withMeta } from './staticPages.ts';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');

test('ogni pagina ha titolo, descrizione e indirizzo propri', () => {
  for (const page of pages) {
    const out = withMeta(html, page);
    assert.ok(out.includes(`<link rel="canonical" href="${SITE_URL}${page.path}"`), page.path);
    assert.equal(out.match(/<title>/g)?.length, 1);
    assert.ok(page.description.length <= 160, `${page.path}: descrizione troppo lunga`);
  }
  assert.equal(new Set(pages.map((p) => p.title)).size, pages.length);
  assert.ok(withMeta(html, notFoundMeta).includes('noindex'));
});

test('le app online hanno un indirizzo https, quelle in arrivo no', () => {
  for (const app of appsData) assert.equal(app.url?.startsWith('https://') ?? false, app.status === 'online', app.id);
});
