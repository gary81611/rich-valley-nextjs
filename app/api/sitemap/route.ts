/**
 * Host-aware sitemap (RVA vs AAL). Rewritten from /sitemap.xml in next.config.js.
 * Prefers SUPABASE_SERVICE_ROLE_KEY on the server; sets X-Sitemap-Mode: dynamic | fallback.
 * Every Supabase query must filter by site_key / site_id from resolveSiteKeyFromHost.
 */
import { createClient } from '@supabase/supabase-js'
import { isBlogPostPubliclyVisible } from '@/lib/blog-visibility'
import { isAalHiddenBlogSlug } from '@/lib/aal-public-copy'
import { resolveSiteKeyFromHost } from '@/lib/site-from-host'
import { canonicalizeAalSitemapEntries } from '@/lib/aal-canonical'
import { hrefForServiceArea } from '@/lib/alpenglow-service-areas'

export const dynamic = 'force-dynamic'

const RVA_ORIGIN = 'https://www.richvalleyadventures.com'
const AAL_ORIGIN = 'https://aspenalpenglowlimousine.com'

type SitemapEntry = {
  url: string
  lastModified: Date
  changeFrequency: string
  priority: number
}

function toXml(entries: SitemapEntry[]): string {
  const urls = entries
    .map(
      ({ url, lastModified, changeFrequency, priority }) =>
        `  <url>\n    <loc>${escapeXml(url)}</loc>\n    <lastmod>${lastModified.toISOString()}</lastmod>\n    <changefreq>${changeFrequency}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
}

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function dedupeByUrl(entries: SitemapEntry[]): SitemapEntry[] {
  const seen = new Set<string>()
  const out: SitemapEntry[] = []
  for (const e of entries) {
    if (seen.has(e.url)) continue
    seen.add(e.url)
    out.push(e)
  }
  return out
}

function normalizeAalPageSlug(slug: string): string {
  const s = slug.trim().replace(/^\/+|\/+$/g, '')
  if (!s) return ''
  if (s === 'alpenglow') return ''
  if (s.startsWith('alpenglow/')) return s.slice('alpenglow/'.length)
  return s
}

/** CMS rows that mirror app routes — omit so sitemap lists one URL per page. */
const RVA_SITEMAP_OMIT_CMS_SLUGS = new Set([
  'contact-us',
  'privacy-policy',
  'outdoor-adventures',
  'adventure-booking',
  'booking',
  'fleet-v3',
  'fleet',
  'home',
  'winter-offerings',
  'horseback-riding',
  'rva',
  'mountain-biking',
  'elevated-camping',
  'service-areas',
  'service-areas-locations',
  'transportation',
  'faq',
  'areas/aspen',
  'areas/basalt',
  'areas/snowmass',
  'fly-fishing',
  'guides',
  'locations',
  'conditions',
  'blog',
  'about',
  'contact',
  'gallery',
  'winter',
  'destinations',
  'services',
  'terms',
  'privacy',
])

function normalizeRvaCmsSlug(slug: string): string {
  return slug.trim().replace(/^\/+/, '').replace(/\/+$/, '')
}

function shouldOmitRvaCmsPageSlug(slug: string): boolean {
  const s = normalizeRvaCmsSlug(slug)
  if (!s) return true
  if (s.startsWith('areas/')) return true
  if (s.startsWith('service-areas-locations/')) return true
  if (s.startsWith('service-areas/')) return true
  return RVA_SITEMAP_OMIT_CMS_SLUGS.has(s)
}

/** DB service_area.slug may use legacy `-co` — map to the URL that returns 200 without a redirect. */
function canonicalRvaServiceAreaSlug(raw: string): string | null {
  const slug = String(raw).trim()
  const coMap: Record<string, string> = {
    'aspen-co': 'aspen',
    'basalt-co': 'basalt',
    'snowmass-village-co': 'snowmass-village',
    'carbondale-co': 'carbondale',
  }
  if (slug in coMap) return coMap[slug]
  if (slug === 'rifle-co' || slug === 'denver-co') return null
  return slug
}

/**
 * Git commit dates of the route source, or the round 11 edit date for pages changed in that commit.
 * Not the clock time of the request.
 */
const RVA_ROUTE_LASTMOD: Record<string, string> = {
  '/': '2026-10-20T18:00:00-06:00',
  '/fly-fishing': '2026-10-20T18:00:00-06:00',
  '/private-ranch-fishing': '2026-10-20T18:00:00-06:00',
  '/hiking': '2026-10-20T18:00:00-06:00',
  '/paddle-boarding': '2026-10-20T18:00:00-06:00',
  '/about': '2026-10-20T18:00:00-06:00',
  '/adventures': '2026-10-20T18:00:00-06:00',
  '/blog': '2026-10-20T18:00:00-06:00',
  '/contact': '2026-10-20T18:00:00-06:00',
  '/service-areas': '2026-10-20T18:00:00-06:00',
  '/locations': '2026-10-20T18:00:00-06:00',
  '/guides': '2026-10-20T18:00:00-06:00',
  '/services': '2026-10-20T12:07:58-06:00',
  '/adventures/mountain-biking': '2026-10-20T12:07:58-06:00',
  '/winter': '2026-04-08T10:02:08-06:00',
  '/elevated-camping': '2026-03-31T07:00:03-06:00',
  '/conditions': '2026-10-19T14:47:26-06:00',
  '/gallery': '2026-10-19T14:47:26-06:00',
  '/destinations': '2026-10-19T14:47:26-06:00',
  '/terms': '2026-10-19T14:47:26-06:00',
  '/privacy': '2026-10-19T14:47:26-06:00',
  '/service-areas/aspen': '2026-10-19T14:47:26-06:00',
  '/service-areas/snowmass-village': '2026-10-19T14:47:26-06:00',
  '/service-areas/basalt': '2026-10-19T14:47:26-06:00',
  '/service-areas/carbondale': '2026-10-19T14:47:26-06:00',
  '/service-areas/glenwood-springs': '2026-10-19T14:47:26-06:00',
}

/** Used when a CMS row has no updated_at, and for AAL static URLs. A real past date, not "now". */
const SITEMAP_FALLBACK_LASTMOD = '2026-10-19T14:47:26-06:00'

/** Round 12 source edit date for AAL routes whose copy or template changed in this commit. */
const AAL_ROUTE_LASTMOD: Record<string, string> = {
  '/': '2027-01-02T00:00:00-07:00',
  '/corporate': '2027-01-02T00:00:00-07:00',
  '/weddings': '2027-01-02T00:00:00-07:00',
  '/service-areas/aspen': '2027-01-02T00:00:00-07:00',
  '/service-areas/basalt': '2027-01-02T00:00:00-07:00',
  '/service-areas/snowmass-village': '2027-01-02T00:00:00-07:00',
  '/pricing': '2026-10-20T20:00:00-06:00',
  '/about': '2026-10-20T20:00:00-06:00',
  '/faq': '2026-10-20T20:00:00-06:00',
  '/fleet': '2026-10-20T20:00:00-06:00',
  '/services': '2026-10-20T20:00:00-06:00',
  '/blog': '2026-10-20T20:00:00-06:00',
  '/airport-transfers': '2026-10-20T20:00:00-06:00',
  '/ski-resort-transfers': '2026-10-20T20:00:00-06:00',
  '/airport-transfers/eagle-ege-to-aspen': '2027-01-01T12:00:00-07:00',
  '/airport-transfers/denver-den-to-aspen': '2027-01-01T12:00:00-07:00',
  '/airport-transfers/grand-junction-gjt-to-aspen': '2027-01-01T12:00:00-07:00',
  '/airport-transfers/aspen-to-eagle-ege': '2026-10-29T21:00:00-06:00',
  '/airport-transfers/aspen-to-denver-den': '2026-10-29T21:00:00-06:00',
  '/events/x-games-aspen-transportation': '2026-10-20T20:00:00-06:00',
  '/events/new-years-eve-aspen': '2026-10-20T20:00:00-06:00',
  '/seasonal/holiday-private-car-aspen': '2026-10-20T20:00:00-06:00',
  '/aspen-airport-closure-2027': '2027-01-01T12:00:00-07:00',
}

/** Top-level CMS slugs that 308. They must not appear in the AAL sitemap. */
const AAL_SITEMAP_REDIRECT_SLUGS = new Set([
  'corporate-events',
  'wedding-transportation',
  'corporate-travel',
  'charter-services',
  'airport-transfers',
])

/** Live /services/* pages that return 200. Redirects stay out. */
const AAL_SERVICE_SITEMAP_PATHS = [
  '/services/hourly-charter',
  '/services/vehicle-concierge-services',
]

function dated(iso: string): Date {
  return new Date(iso)
}

const AAL_CORE_SITEMAP: Record<string, { changeFrequency: string; priority: number }> = {
  '/': { changeFrequency: 'weekly', priority: 1.0 },
  '/corporate': { changeFrequency: 'weekly', priority: 0.9 },
  '/weddings': { changeFrequency: 'weekly', priority: 0.9 },
  '/service-areas/aspen': { changeFrequency: 'weekly', priority: 0.9 },
  '/service-areas/basalt': { changeFrequency: 'monthly', priority: 0.8 },
  '/service-areas/snowmass-village': { changeFrequency: 'weekly', priority: 0.8 },
}

function applyAalCoreSitemap(entries: SitemapEntry[]): SitemapEntry[] {
  return entries.map((entry) => {
    let path = entry.url.startsWith(AAL_ORIGIN) ? entry.url.slice(AAL_ORIGIN.length) : '/'
    if (path === '') path = '/'
    const core = AAL_CORE_SITEMAP[path]
    return core ? { ...entry, changeFrequency: core.changeFrequency, priority: core.priority } : entry
  })
}

function applyFixedLastmod(entries: SitemapEntry[], origin: string, table: Record<string, string>): SitemapEntry[] {
  return entries.map((entry) => {
    let path = entry.url.startsWith(origin) ? entry.url.slice(origin.length) : '/'
    if (path === '') path = '/'
    const iso = table[path]
    return iso ? { ...entry, lastModified: dated(iso) } : entry
  })
}

function sitemapResponse(body: string, mode: 'dynamic' | 'fallback'): Response {
  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
      'X-Sitemap-Mode': mode,
    },
  })
}

export async function GET(request: Request) {
  const hostname = request.headers.get('host') || ''
  const siteKey = resolveSiteKeyFromHost(hostname)
  const isAAL = siteKey === 'alpenglow'
  const lastModified = dated(SITEMAP_FALLBACK_LASTMOD)

  /** Paths must match real routes + metadata canonicals (SEO/AEO). */
  const staticEntries: SitemapEntry[] = isAAL
    ? [
        { url: AAL_ORIGIN, lastModified, changeFrequency: 'weekly', priority: 1.0 },
        { url: `${AAL_ORIGIN}/pricing`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
        { url: `${AAL_ORIGIN}/faq`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/services`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/fleet`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
        { url: `${AAL_ORIGIN}/reservations`, lastModified, changeFrequency: 'weekly', priority: 0.92 },
        { url: `${AAL_ORIGIN}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
        { url: `${AAL_ORIGIN}/destinations`, lastModified, changeFrequency: 'monthly', priority: 0.72 },
        { url: `${AAL_ORIGIN}/about`, lastModified, changeFrequency: 'monthly', priority: 0.82 },
        { url: `${AAL_ORIGIN}/airport-transfers`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/airport-transfers/eagle-ege-to-aspen`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/airport-transfers/denver-den-to-aspen`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/airport-transfers/grand-junction-gjt-to-aspen`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/airport-transfers/aspen-to-eagle-ege`, lastModified, changeFrequency: 'monthly', priority: 0.88 },
        { url: `${AAL_ORIGIN}/airport-transfers/aspen-to-denver-den`, lastModified, changeFrequency: 'monthly', priority: 0.88 },
        { url: `${AAL_ORIGIN}/corporate`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/weddings`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${AAL_ORIGIN}/wine-tours`, lastModified, changeFrequency: 'monthly', priority: 0.72 },
        { url: `${AAL_ORIGIN}/night-out`, lastModified, changeFrequency: 'monthly', priority: 0.72 },
        { url: `${AAL_ORIGIN}/service-areas`, lastModified, changeFrequency: 'monthly', priority: 0.65 },
        { url: `${AAL_ORIGIN}/blog`, lastModified, changeFrequency: 'weekly', priority: 0.75 },
        { url: `${AAL_ORIGIN}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.25 },
        { url: `${AAL_ORIGIN}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.25 },
      ]
    : [
        { url: `${RVA_ORIGIN}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
        { url: `${RVA_ORIGIN}/fly-fishing`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
        { url: `${RVA_ORIGIN}/private-ranch-fishing`, lastModified, changeFrequency: 'weekly', priority: 0.95 },
        { url: `${RVA_ORIGIN}/hiking`, lastModified, changeFrequency: 'weekly', priority: 0.88 },
        { url: `${RVA_ORIGIN}/paddle-boarding`, lastModified, changeFrequency: 'weekly', priority: 0.88 },
        { url: `${RVA_ORIGIN}/conditions`, lastModified, changeFrequency: 'daily', priority: 0.9 },
        { url: `${RVA_ORIGIN}/guides`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
        { url: `${RVA_ORIGIN}/locations`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
        { url: `${RVA_ORIGIN}/locations/marble-redstone`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${RVA_ORIGIN}/locations/buena-vista-salida`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${RVA_ORIGIN}/locations/telluride`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${RVA_ORIGIN}/locations/twin-lakes`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${RVA_ORIGIN}/locations/vail`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${RVA_ORIGIN}/rafting`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
        { url: `${RVA_ORIGIN}/service-areas`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
        /** Canonical paths (next.config 301s strip `-co` and legacy patterns). */
        { url: `${RVA_ORIGIN}/service-areas/aspen`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/service-areas/snowmass-village`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/service-areas/basalt`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/service-areas/carbondale`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/service-areas/glenwood-springs`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${RVA_ORIGIN}/gallery`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
        { url: `${RVA_ORIGIN}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/winter`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
        { url: `${RVA_ORIGIN}/elevated-camping`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
        { url: `${RVA_ORIGIN}/adventures/mountain-biking`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/adventures`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/services`, lastModified, changeFrequency: 'weekly', priority: 0.82 },
        { url: `${RVA_ORIGIN}/destinations`, lastModified, changeFrequency: 'monthly', priority: 0.65 },
        { url: `${RVA_ORIGIN}/blog`, lastModified, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${RVA_ORIGIN}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.25 },
        { url: `${RVA_ORIGIN}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.25 },
      ]

  const staticWithDates = isAAL ? staticEntries : applyFixedLastmod(staticEntries, RVA_ORIGIN, RVA_ROUTE_LASTMOD)

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey || !supabaseUrl.startsWith('http')) {
    return sitemapResponse(toXml(fallbackSitemap(staticWithDates, isAAL)), 'fallback')
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey)

    const [{ data: posts }, { data: pages }, { data: serviceAreas }] = await Promise.all([
      supabase
        .from('blog_posts')
        .select('slug, published_at, updated_at')
        .eq('status', 'published')
        .eq('site_key', siteKey)
        .order('published_at', { ascending: false }),
      supabase
        .from('pages')
        .select('slug, updated_at')
        .eq('status', 'published')
        .eq('site_id', siteKey)
        .order('slug'),
      supabase
        .from('service_areas')
        .select('slug, name, updated_at')
        .eq('site_key', siteKey)
        .eq('is_active', true),
    ])

    const base = isAAL ? AAL_ORIGIN : RVA_ORIGIN

    const blogEntries: SitemapEntry[] = (posts || [])
      .filter((post) => isBlogPostPubliclyVisible(post))
      .filter((post) => !(siteKey === 'alpenglow' && isAalHiddenBlogSlug(post.slug)))
      .map((post) => ({
        url: `${base}/blog/${post.slug}`,
        lastModified: post.updated_at ? new Date(post.updated_at) : lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
      }))

    const excludedAalSlugs = new Set([
      'alpenglow/about',
      'alpenglow/pricing',
      'alpenglow/faq',
      'alpenglow/services',
      'alpenglow/fleet',
      'alpenglow/destinations',
      'alpenglow/gallery',
      'alpenglow/contact',
      'alpenglow/service-areas',
    ])

    const pageEntries: SitemapEntry[] = (pages || [])
      .filter((page) => !(siteKey === 'alpenglow' && excludedAalSlugs.has(page.slug)))
      .filter((page) => !(siteKey === 'alpenglow' && AAL_SITEMAP_REDIRECT_SLUGS.has(normalizeAalPageSlug(page.slug))))
      .filter((page) => {
        if (siteKey !== 'alpenglow') return true
        const slug = normalizeAalPageSlug(page.slug)
        return slug !== 'gallery' && slug !== 'areas' && !slug.startsWith('areas/')
      })
      .filter((page) => !(siteKey === 'rva' && shouldOmitRvaCmsPageSlug(page.slug)))
      .map((page) => {
        const normalizedSlug =
          siteKey === 'alpenglow' ? normalizeAalPageSlug(page.slug) : normalizeRvaCmsSlug(page.slug)
        const url = normalizedSlug ? `${base}/${normalizedSlug}` : `${base}/`
        return {
          url,
          lastModified: page.updated_at ? new Date(page.updated_at) : lastModified,
          changeFrequency: 'weekly',
          priority: 0.85,
        }
      })

    /**
     * RVA detail rows use the public /service-areas slug. AAL detail rows are added below
     * via hrefForServiceArea, then normalized to apex slashless canonicals (no aliases, no /gallery).
     */
    const serviceAreaEntries: SitemapEntry[] = siteKey === 'rva'
      ? (serviceAreas || [])
          .filter((row) => typeof row.slug === 'string' && row.slug.trim().length > 0)
          .flatMap((row) => {
            const mapped = canonicalRvaServiceAreaSlug(String(row.slug))
            if (mapped === null) return []
            return [
              {
                url: `${base}/service-areas/${mapped}`,
                lastModified: row.updated_at ? new Date(row.updated_at) : lastModified,
                changeFrequency: 'monthly',
                priority: 0.78,
              },
            ]
          })
      : []

    const aalAreaEntries: SitemapEntry[] = isAAL
      ? (serviceAreas || []).flatMap((row) => {
          const name = typeof row.name === 'string' ? row.name : ''
          const slug = typeof row.slug === 'string' ? row.slug : null
          if (!name && !slug) return []
          const href = hrefForServiceArea({ name, slug })
          if (!href.startsWith('/service-areas/')) return []
          const core =
            href === '/service-areas/aspen'
              ? { changeFrequency: 'weekly', priority: 0.9 }
              : href === '/service-areas/snowmass-village'
                ? { changeFrequency: 'weekly', priority: 0.8 }
                : href === '/service-areas/basalt'
                  ? { changeFrequency: 'monthly', priority: 0.8 }
                  : { changeFrequency: 'monthly', priority: 0.78 }
          return [
            {
              url: `${AAL_ORIGIN}${href}`,
              lastModified: row.updated_at ? new Date(row.updated_at) : lastModified,
              changeFrequency: core.changeFrequency,
              priority: core.priority,
            },
          ]
        })
      : []

    const aalServiceEntries: SitemapEntry[] = isAAL
      ? AAL_SERVICE_SITEMAP_PATHS.map((path) => ({
          url: `${AAL_ORIGIN}${path}`,
          lastModified,
          changeFrequency: 'monthly',
          priority: 0.8,
        }))
      : []

    const merged = isAAL
      ? applyAalCoreSitemap(
          applyFixedLastmod(
            dedupeByUrl(
              canonicalizeAalSitemapEntries([
                ...pageEntries,
                ...blogEntries,
                ...aalAreaEntries,
                ...staticWithDates,
                ...aalServiceEntries,
                ...aalSitemapExtras(),
              ]),
            ),
            AAL_ORIGIN,
            AAL_ROUTE_LASTMOD,
          ),
        )
      : dedupeByUrl([
          ...staticWithDates,
          ...blogEntries,
          ...pageEntries,
          ...serviceAreaEntries,
          ...rvaSitemapExtras(false),
        ])

    return sitemapResponse(toXml(merged), 'dynamic')
  } catch (err) {
    console.error('[sitemap] Dynamic generation failed; serving static fallback.', {
      hostname,
      siteKey,
      error: err instanceof Error ? err.message : String(err),
    })
    return sitemapResponse(toXml(fallbackSitemap(staticWithDates, isAAL)), 'fallback')
  }
}

/** Pages that are real routes and were missing from the static list. Appended so a CMS updated_at already in the list wins. */
function rvaSitemapExtras(isAAL: boolean): SitemapEntry[] {
  if (isAAL) return []
  const rows: [string, string, string, number][] = [
    ['/snowshoeing', '2026-04-12T16:09:28-06:00', 'monthly', 0.8],
    ['/adventures/horseback-riding', '2026-10-20T18:00:00-06:00', 'monthly', 0.8],
    ['/adventures/scenic-wildlife-tours', '2026-10-29T12:00:00-06:00', 'monthly', 0.8],
    ['/rafting', '2026-10-29T12:00:00-06:00', 'monthly', 0.8],
  ]
  return rows.map(([path, iso, changeFrequency, priority]) => ({
    url: `${RVA_ORIGIN}${path}`,
    lastModified: dated(iso),
    changeFrequency,
    priority,
  }))
}

const AAL_CLOSURE_SITEMAP_PRIORITY: Record<string, number> = {
  '/aspen-airport-closure-2027': 0.9,
  '/airport-transfers/eagle-ege-to-aspen': 0.9,
  '/airport-transfers/denver-den-to-aspen': 0.9,
  '/airport-transfers/grand-junction-gjt-to-aspen': 0.9,
}

function aalSitemapExtras(): SitemapEntry[] {
  return Object.entries(AAL_ROUTE_LASTMOD)
    .filter(([path]) => path.split('/').length > 2 || path === '/ski-resort-transfers' || path === '/aspen-airport-closure-2027')
    .map(([path, iso]) => ({
      url: `${AAL_ORIGIN}${path}`,
      lastModified: dated(iso),
      changeFrequency: 'weekly',
      priority: AAL_CLOSURE_SITEMAP_PRIORITY[path] ?? 0.86,
    }))
}

function fallbackSitemap(entries: SitemapEntry[], isAAL: boolean): SitemapEntry[] {
  if (!isAAL) return withRvaSitemapExtras(entries, false)
  return applyAalCoreSitemap(
    applyFixedLastmod(
      dedupeByUrl(canonicalizeAalSitemapEntries([...entries, ...aalSitemapExtras()])),
      AAL_ORIGIN,
      AAL_ROUTE_LASTMOD,
    ),
  )
}

function withRvaSitemapExtras(entries: SitemapEntry[], isAAL: boolean): SitemapEntry[] {
  return dedupeByUrl([...entries, ...rvaSitemapExtras(isAAL)])
}
