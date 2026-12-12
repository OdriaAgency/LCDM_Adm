/**
 * Gera public/sitemap.xml e public/robots.txt a partir das rotas do site.
 * Variáveis: SITE_URL (URL pública) e DEMO_MODE ("false" libera indexação).
 * Lê .env / .env.local quando existirem.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
for (const f of ['.env', '.env.local', '.env.production']) {
  const p = resolve(root, f)
  if (!existsSync(p)) continue
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

const SITE_URL = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://example.com').replace(/\/$/, '')
const DEMO = (process.env.DEMO_MODE ?? process.env.VITE_DEMO_MODE ?? 'true') !== 'false'

// Slugs extraídos dos arquivos de dados (fonte única)
const slugs = (file) =>
  [...readFileSync(resolve(root, 'src/data', file), 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
const dates = [...readFileSync(resolve(root, 'src/data/articles.ts'), 'utf8').matchAll(/publishedAt:\s*'([^']+)'/g)].map((m) => m[1])

const today = new Date().toISOString().slice(0, 10)
const routes = [
  { loc: '/', priority: '1.0', changefreq: 'monthly', lastmod: today },
  ...slugs('areas.ts').map((s) => ({ loc: `/areas-de-atuacao/${s}`, priority: '0.9', changefreq: 'monthly', lastmod: today })),
  { loc: '/artigos', priority: '0.7', changefreq: 'weekly', lastmod: today },
  ...slugs('articles.ts').map((s, i) => ({ loc: `/artigos/${s}`, priority: '0.6', changefreq: 'yearly', lastmod: dates[i] ?? today })),
  { loc: '/politica-de-privacidade', priority: '0.2', changefreq: 'yearly', lastmod: today },
  { loc: '/termos-de-uso', priority: '0.2', changefreq: 'yearly', lastmod: today },
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url>\n    <loc>${SITE_URL}${r.loc}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`)
  .join('\n')}
</urlset>
`

const robots = DEMO
  ? `# Versão de demonstração — indexação desativada até a aprovação oficial.\nUser-agent: *\nDisallow: /\n`
  : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`

writeFileSync(resolve(root, 'public/sitemap.xml'), xml)
writeFileSync(resolve(root, 'public/robots.txt'), robots)
console.log(`[seo] sitemap.xml (${routes.length} URLs) e robots.txt gerados — ${DEMO ? 'modo DEMONSTRAÇÃO (noindex)' : 'produção'} — ${SITE_URL}`)
