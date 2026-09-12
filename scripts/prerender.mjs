// Static site generation step, run by `npm run build` after `vite build`.
//
// The deployed index.html previously contained only `<div id="root"></div>`,
// so anything that does not execute JavaScript — including the crawlers behind
// most AI answer engines — saw an empty page for a local business whose whole
// job is being found. This renders the app to HTML and writes it into the
// shipped file, along with the structured data and a sitemap.
import { build } from 'vite';
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';
const SSR_OUT = '.ssr-build';

async function main() {
  // 1. Bundle the server entry so Node can import the app's TSX.
  await build({
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: SSR_OUT,
      emptyOutDir: true,
      // Vite writes a manifest-free single file for an SSR entry.
      rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
    },
  });

  // 2. Render.
  const entry = path.resolve(SSR_OUT, 'entry-server.js');
  const { render } = await import(`file://${entry.replace(/\\/g, '/')}`);
  const { html, schema, business } = render();

  if (!html || html.length < 500) {
    throw new Error(`prerender produced suspiciously little markup (${html?.length ?? 0} bytes)`);
  }

  // 3. Inject into the built HTML.
  const indexPath = path.join(DIST, 'index.html');
  let index = await readFile(indexPath, 'utf8');

  const marker = '<div id="root"><!--app-html--></div>';
  if (!index.includes(marker)) {
    throw new Error(`could not find the render marker in ${indexPath}`);
  }
  index = index.replace(marker, `<div id="root">${html}</div>`);

  const ld = `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
  index = index.replace('</head>', `  ${ld}\n  </head>`);

  await writeFile(indexPath, index, 'utf8');

  // 4. Sitemap and robots, pointing at the canonical host.
  const origin = business.url.replace(/\/$/, '');
  const today = new Date().toISOString().slice(0, 10);

  await writeFile(
    path.join(DIST, 'sitemap.xml'),
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      '  <url>',
      `    <loc>${origin}/</loc>`,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      '    <priority>1.0</priority>',
      '  </url>',
      '</urlset>',
      '',
    ].join('\n'),
    'utf8'
  );

  await writeFile(
    path.join(DIST, 'robots.txt'),
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${origin}/sitemap.xml`, ''].join('\n'),
    'utf8'
  );

  await rm(SSR_OUT, { recursive: true, force: true });

  console.log(`prerendered ${(html.length / 1024).toFixed(1)}KB of markup into ${indexPath}`);
  console.log(`wrote ${DIST}/sitemap.xml and ${DIST}/robots.txt`);
}

await mkdir(DIST, { recursive: true });
main().catch((err) => {
  console.error('\nprerender failed:', err);
  process.exit(1);
});
