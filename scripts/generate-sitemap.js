/**
 * scripts/generate-sitemap.js — Génération du Sitemap XML global
 *
 * Fusionne les routes statiques React + les slugs dynamiques WordPress.
 * Génère public/sitemap.xml (copié dans dist/ par vite build).
 *
 * Usage :
 *   node scripts/generate-sitemap.js
 *   (appelé automatiquement par npm run build:full, AVANT vite build)
 *
 * Déclaration dans la Google Search Console :
 *   → https://karimsaari.com/sitemap.xml (source unique de vérité)
 *
 * Le sitemap WordPress (cms.karimsaari.com) NE doit PAS être soumis à GSC
 * pour éviter les doublons de contenu et protéger le crawl budget.
 */

import fs   from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir   = path.resolve(__dirname, '..');
const outPath   = path.resolve(rootDir, 'public', 'sitemap.xml');

const BASE_URL = 'https://karimsaari.com';
const WP_BASE  = 'https://cms.karimsaari.com/wp-json/wp/v2';
const TODAY    = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

// ── Routes statiques ─────────────────────────────────────────────────────────
// priority : importance relative pour Googlebot (1.0 = max)
// changefreq : conseil de fréquence de crawl

// lastmod: null = date du build (TODAY), sinon date fixe ISO YYYY-MM-DD
// Pages changeant souvent (weekly/daily) → null (date du build = fiable)
// Pages stables (monthly/yearly) → date de dernière vraie modification
const STATIC_PAGES = [
  { path: '/',                                              priority: '1.0', changefreq: 'weekly',  lastmod: null          },
  { path: '/depollution-marine',                           priority: '0.9', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/blog',                                         priority: '0.9', changefreq: 'weekly',  lastmod: null          },
  { path: '/communaute',                                   priority: '0.8', changefreq: 'monthly', lastmod: '2026-04-15'  },
  { path: '/communaute-calanques',                         priority: '0.8', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/acces-massifs-calanques',                      priority: '0.7', changefreq: 'daily',   lastmod: null          },
  { path: '/photographie-paysage-mer',                     priority: '0.9', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/photographie-sous-marine',                     priority: '0.9', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/photographe-environnemental-marseille',        priority: '0.9', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/videos',                                       priority: '0.8', changefreq: 'monthly', lastmod: '2026-03-01'  },
  { path: '/carte-calanques',                              priority: '0.8', changefreq: 'weekly',  lastmod: null          },
  { path: '/actualites',                                   priority: '0.6', changefreq: 'weekly',  lastmod: null          },
  { path: '/presse',                                       priority: '0.7', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/dossier-presse',                               priority: '0.8', changefreq: 'monthly', lastmod: '2026-04-22'  },
  { path: '/donnees-scientifiques',                        priority: '0.7', changefreq: 'monthly', lastmod: '2026-02-01'  },
  { path: '/local-guide-marseille',                        priority: '0.7', changefreq: 'monthly', lastmod: '2026-03-15'  },
  { path: '/les-francais-yann-arthus-bertrand',            priority: '0.7', changefreq: 'yearly',  lastmod: '2024-11-01'  },
  { path: '/sauver-marseille-documentaire-arte',           priority: '0.6', changefreq: 'yearly',  lastmod: '2023-06-01'  },
  { path: '/calanques-paradis-contamine-documentaire-arte', priority: '0.7', changefreq: 'yearly', lastmod: '2026-12-20' },
  { path: '/meduses-souveraines-oceans-documentaire-arte', priority: '0.6', changefreq: 'yearly',  lastmod: '2024-03-01'  },
  { path: '/court-metrage-green-got-mediterranee',         priority: '0.7', changefreq: 'yearly',  lastmod: '2026-06-11'  },
  { path: '/oxygene-documentaire-depollution-mediterranee', priority: '0.7', changefreq: 'yearly', lastmod: '2026-07-01'  },
  { path: '/contact',                                      priority: '0.5', changefreq: 'yearly',  lastmod: '2026-01-01'  },
  // mentions-legales et confidentialite : volontairement absents (noindex implicite)
];

// ── Fallback : extraire les slugs blog de l'ancien sitemap ───────────────────
function loadFallbackSlugs() {
  try {
    const xml = fs.readFileSync(outPath, 'utf-8');
    const matches = [...xml.matchAll(/<loc>https:\/\/karimsaari\.com\/blog\/(?!categorie\/)([^<]+)<\/loc>/g)];
    if (matches.length === 0) return [];
    const slugs = matches.map(m => ({ slug: m[1], modified: TODAY }));
    console.log(`  ♻️  Fallback : ${slugs.length} slug(s) récupérés depuis l'ancien sitemap.`);
    return slugs;
  } catch {
    return [];
  }
}

// ── Récupération des articles WP avec leur date de modification ───────────────
async function fetchWPMeta() {
  const metas = [];
  let page = 1;
  let totalPages = 1;

  try {
    do {
      const res = await fetch(
        `${WP_BASE}/posts?per_page=100&page=${page}&_fields=slug,modified&status=publish`
      );
      if (!res.ok) {
        console.warn(`  ⚠️  WP API ${res.status} — fallback sur l'ancien sitemap.`);
        return loadFallbackSlugs();
      }
      const posts = await res.json();
      posts.forEach(p => metas.push({
        slug:     p.slug,
        modified: p.modified ? p.modified.slice(0, 10) : TODAY,
      }));
      totalPages = parseInt(res.headers.get('X-WP-TotalPages') ?? '1', 10);
      page++;
    } while (page <= totalPages);
  } catch (err) {
    console.warn(`  ⚠️  Impossible de contacter le CMS WP : ${err.message} — fallback sur l'ancien sitemap.`);
    return loadFallbackSlugs();
  }

  return metas;
}

// ── Construction d'une entrée <url> ──────────────────────────────────────────
function urlEntry({ loc, lastmod, changefreq, priority }) {
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

// ── Génération du sitemap ─────────────────────────────────────────────────────
async function generateSitemap() {
  console.log('\n📍 Génération du Sitemap XML — Dark Massilia\n');

  // Routes statiques — lastmod: null → date du build (TODAY), sinon date fixe
  const staticEntries = STATIC_PAGES.map(p =>
    urlEntry({
      loc:        `${BASE_URL}${p.path}`,
      lastmod:    p.lastmod ?? TODAY,
      changefreq: p.changefreq,
      priority:   p.priority,
    })
  );

  // Routes dynamiques WordPress
  console.log('  🌐 Récupération des métadonnées WordPress…');
  const wpMeta = await fetchWPMeta();

  const blogEntries = wpMeta.map(({ slug, modified }) =>
    urlEntry({
      loc:        `${BASE_URL}/blog/${slug}`,
      lastmod:    modified,
      changefreq: 'monthly',
      priority:   '0.7',
    })
  );

  if (wpMeta.length > 0) {
    console.log(`  ✅ ${wpMeta.length} article(s) WP intégré(s) dans le sitemap`);
  } else {
    console.log('  ℹ️  Aucun article WP — sitemap statique uniquement');
  }

  // Catégories blog statiques
  const BLOG_CATEGORIES = ['biodiversite', 'calanques', 'depollution', 'pollution'];
  const categoryEntries = BLOG_CATEGORIES.map(slug =>
    urlEntry({
      loc:        `${BASE_URL}/blog/categorie/${slug}`,
      lastmod:    TODAY,
      changefreq: 'weekly',
      priority:   '0.6',
    })
  );

  // Assemblage XML
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...staticEntries,
    ...categoryEntries,
    ...blogEntries,
    '</urlset>',
  ].join('\n');

  // Écriture
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, xml, 'utf-8');

  const totalUrls = STATIC_PAGES.length + BLOG_CATEGORIES.length + blogEntries.length;
  console.log(`\n  📄 ${totalUrls} URL(s) écrites dans public/sitemap.xml`);
  console.log('✅ Sitemap généré\n');
}

generateSitemap().catch(err => {
  console.error('\n❌ Erreur génération sitemap :', err);
  process.exit(1);
});
