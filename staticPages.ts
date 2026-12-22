import type { Plugin } from 'vite';
import { notFoundMeta, pages, SITE_URL, type PageMeta } from './src/data/pages.ts';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Mette titolo, descrizione e indirizzo della pagina nell'HTML di base. */
export function withMeta(html: string, page: PageMeta): string {
  const url = SITE_URL + page.path;
  const set = (source: string, pattern: RegExp, value: string) => {
    if (!pattern.test(source)) throw new Error(`index.html: manca ${pattern}`);
    return source.replace(pattern, (_match, before: string, after: string) => before + escape(value) + after);
  };
  let out = set(html, /(<title>)[^<]*(<\/title>)/, page.title);
  for (const name of ['name="description"', 'property="og:description"']) {
    out = set(out, new RegExp(`(<meta ${name} content=")[^"]*(")`), page.description);
  }
  out = set(out, /(<meta property="og:title" content=")[^"]*(")/, page.title);
  out = set(out, /(<meta property="og:url" content=")[^"]*(")/, url);
  if (page === notFoundMeta) return out.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />');
  return set(out, /(<link rel="canonical" href=")[^"]*(")/, url);
}

/**
 * Un file HTML per ogni pagina. WhatsApp, i social e parte dei motori non eseguono JavaScript:
 * senza, ogni link condiviso mostrerebbe la home. Serve anche ad avere un vero 404.
 */
export function staticPages(): Plugin {
  return {
    name: 'static-pages',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') throw new Error('index.html non trovato');
        const html = String(index.source);
        const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source });
        for (const page of pages) {
          if (page.path === '/') index.source = withMeta(html, page);
          else emit(`${page.path.slice(1)}.html`, withMeta(html, page));
        }
        emit('404.html', withMeta(html, notFoundMeta));
        emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
        emit(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
            .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`)
            .join('\n')}\n</urlset>\n`,
        );
      },
    },
  };
}
