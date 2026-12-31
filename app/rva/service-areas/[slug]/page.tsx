import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { serviceAreaMatchesPathSlug } from '@/lib/alpenglow-service-areas'
import LocationDetailView from '@/components/rva/LocationDetailView'
import RvaButton from '@/components/rva/Button'
import { RVA_CARBONDALE, RVA_CARBONDALE_NOTE } from '@/lib/gsc-page2-copy'

export const dynamic = 'force-dynamic'

const SITE = 'rva' as const
const BASE = 'https://www.richvalleyadventures.com'

/** When service-area slug differs from `locations.slug` (e.g. snowmass-village vs snowmass). */
const SERVICE_AREA_SLUG_TO_LOCATION_SLUG: Record<string, string> = {
  'snowmass-village': 'snowmass',
}

async function getArea(pathSlug: string) {
  const supabase = await createServerSupabaseClient()
  const { data: rows } = await supabase
    .from('service_areas')
    .select('*')
    .eq('site_key', SITE)
    .eq('is_active', true)

  if (!rows?.length) return null
  return rows.find((area) => serviceAreaMatchesPathSlug(area, pathSlug)) ?? null
}

async function getLocationForServiceAreaSlug(pathSlug: string) {
  const supabase = await createServerSupabaseClient()
  const locationSlug = SERVICE_AREA_SLUG_TO_LOCATION_SLUG[pathSlug] ?? pathSlug
  const { data: loc } = await supabase
    .from('locations')
    .select('*')
    .eq('slug', locationSlug)
    .eq('is_active', true)
    .maybeSingle()
  return loc
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (slug === 'aspen') {
    return {
      title: 'Guided Outdoor Adventures in Aspen, CO | Rich Valley Adventures',
      description:
        'Book guided fly fishing, hiking, and elevated camping in Aspen, CO. Paddleboarding is a rental from $100, not a guided trip.',
      alternates: { canonical: `${BASE}/service-areas/aspen` },
      openGraph: { url: `${BASE}/service-areas/aspen` },
      robots: { index: true, follow: true },
    }
  }
  const area = await getArea(slug)
  if (area) {
    const desc = (area.description || area.long_description || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 160)
    return {
      title: slug === 'carbondale' ? RVA_CARBONDALE.title : `${area.name} | Guided Adventures | Rich Valley Adventures`,
      description:
        slug === 'carbondale'
          ? RVA_CARBONDALE.description
          : desc || `Guided outdoor adventures in ${area.name}, Colorado — Rich Valley Adventures.`,
      alternates: { canonical: `${BASE}/service-areas/${slug}` },
      openGraph: { url: `${BASE}/service-areas/${slug}` },
      robots: { index: true, follow: true },
    }
  }

  const loc = await getLocationForServiceAreaSlug(slug)
  if (loc) {
    return {
      title:
        slug === 'carbondale'
          ? RVA_CARBONDALE.title
          : `${loc.name} Adventures | Rich Valley Adventures — Guided Outdoor Experiences`,
      description: slug === 'carbondale' ? RVA_CARBONDALE.description : (loc.description || '').slice(0, 160),
      alternates: { canonical: `${BASE}/service-areas/${slug}` },
      openGraph: { url: `${BASE}/service-areas/${slug}` },
      robots: { index: true, follow: true },
    }
  }

  return {
    title: 'Service area | Rich Valley Adventures',
    alternates: { canonical: `${BASE}/service-areas/${slug}` },
    robots: { index: false, follow: true },
  }
}

export default async function RvaServiceAreaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const area = await getArea(slug)

  if (area) {
    const keyDestinations: string[] = Array.isArray(area.key_destinations) ? area.key_destinations : []
    const longDesc = (area.long_description || area.description || '').trim()

    return (
      <div className="min-h-screen bg-rva-cream font-inter">
        <div className="bg-rva-forest-dark pt-28 pb-14">
          <div className="max-w-4xl mx-auto px-6">
            <Link href="/service-areas" className="text-rva-copper-light text-sm hover:underline mb-4 inline-block">
              ← Service areas
            </Link>
            <h1 className="font-playfair text-4xl md:text-5xl text-white font-light mb-3">
              {slug === 'carbondale' ? RVA_CARBONDALE.h1 : area.name}
            </h1>
            {area.description && <p className="text-white/70 text-lg max-w-2xl">{area.description}</p>}
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-12">
          {longDesc && (
            <div className="prose prose-lg text-rva-forest/90 mb-10 whitespace-pre-wrap leading-relaxed">
              {longDesc}
            </div>
          )}

          {slug === 'carbondale' && (
            <p className="text-lg text-rva-forest/90 mb-10 leading-relaxed">
              {RVA_CARBONDALE_NOTE}{' '}
              <Link href="/private-ranch-fishing" className="text-rva-copper-700 font-semibold hover:underline">
                Private water fly fishing at Spring Creek Ranch
              </Link>
              .
            </p>
          )}

          {keyDestinations.length > 0 && (
            <div className="bg-white rounded-xl border border-rva-cream-dark p-6 shadow-sm">
              <h2 className="font-playfair text-xl text-rva-forest-dark mb-4">Destinations &amp; access</h2>
              <ul className="space-y-2 text-rva-forest/80">
                {keyDestinations.map((d: string) => (
                  <li key={d} className="flex gap-2">
                    <span className="text-rva-copper-700">•</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            <RvaButton href="/contact">Check availability</RvaButton>
            <RvaButton href="/locations" variant="secondary">Location guides</RvaButton>
          </div>
        </div>
      </div>
    )
  }

  const loc = await getLocationForServiceAreaSlug(slug)
  if (loc) {
    return (
      <LocationDetailView
        loc={loc}
        backLink={{ href: '/service-areas', label: '← Service areas' }}
        heading={slug === 'carbondale' ? RVA_CARBONDALE.h1 : undefined}
        note={
          slug === 'carbondale'
            ? {
                text: RVA_CARBONDALE_NOTE,
                href: '/private-ranch-fishing',
                label: 'Private water fly fishing at Spring Creek Ranch',
              }
            : undefined
        }
      />
    )
  }

  notFound()
}
