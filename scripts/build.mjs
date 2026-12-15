import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, loadEnv } from 'vite';

const modeFlag = process.argv.indexOf('--mode');
const mode = modeFlag === -1 ? 'production' : process.argv[modeFlag + 1];
const env = loadEnv(mode, process.cwd());
const dist = resolve('dist');
const year = new Date().getFullYear();
const temp = await mkdtemp(resolve('.prerender-'));

function siteOrigin(value) {
  if (!value || value.toLowerCase().includes('seu-dominio')) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('VITE_SITE_URL precisa ser a origem do site, como https://www.exemplo.com.br');
  }
  return url.origin;
}

try {
  const site = siteOrigin(env.VITE_SITE_URL);
  await build({ mode });
  await build({
    mode,
    build: {
      ssr: 'src/render.jsx',
      outDir: temp,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'renderer.mjs' } },
    },
  });

  const { routes, render } = await import(pathToFileURL(join(temp, 'renderer.mjs')).href);
  const template = await readFile(join(dist, 'index.html'), 'utf8');

  for (const route of routes) {
    const { meta, body } = render(route, site, year);
    const html = template
      .replace(/<!--page-meta-start-->[\s\S]*?<!--page-meta-end-->/, () => meta)
      .replace('<div id="root"></div>', () => `<div id="root" data-year="${year}">${body}</div>`);
    const folder = join(dist, route.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, 'index.html'), html);
  }

  const robots = 'User-agent: *\nAllow: /\n';
  await writeFile(join(dist, 'robots.txt'), site ? `${robots}\nSitemap: ${site}/sitemap.xml\n` : robots);
  if (site) {
    const locations = routes.map((route) => `  <url><loc>${site}${route}</loc></url>`).join('\n');
    await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations}\n</urlset>\n`);
  }
  console.log(`HTML gerado para ${routes.length} páginas.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
