'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { alpenglowData } from '@/lib/site-data'
import { aalPhoneLabel, aalPhoneTel } from '@/lib/aal-public-copy'
import { createClient } from '@/lib/supabase'
import { hrefForServiceArea } from '@/lib/alpenglow-service-areas'
import { normalizeAalServiceNavHref } from '@/lib/alpenglow-nav'

interface NavItem { label: string; href: string }

const PRIMARY_NAV: NavItem[] = [
  { label: 'Airport Transfers', href: '/airport-transfers' },
  { label: 'Hourly Charter', href: '/services/hourly-charter' },
  { label: 'Car Service', href: '/service-areas/aspen' },
  { label: 'Corporate', href: '/corporate' },
  { label: 'Weddings', href: '/weddings' },
  { label: 'Fleet', href: '/fleet' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Service Areas', href: '/service-areas' },
]

const FALLBACK_AREA_PAGES: NavItem[] = [
  { label: 'Aspen', href: '/service-areas/aspen' },
  { label: 'Snowmass Village', href: '/service-areas/snowmass-village' },
  { label: 'Basalt', href: '/service-areas/basalt' },
  { label: 'Carbondale', href: '/service-areas/carbondale' },
  { label: 'Glenwood Springs', href: '/service-areas/glenwood-springs' },
  { label: 'Eagle / Vail', href: '/service-areas/eagle-vail' },
  { label: 'Denver', href: '/service-areas/denver' },
  { label: 'Rifle', href: '/service-areas/rifle' },
  { label: 'Grand Junction', href: '/service-areas/grand-junction' },
]

export default function ALPNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileAreasOpen, setMobileAreasOpen] = useState(false)
  const [areaNavItems, setAreaNavItems] = useState<NavItem[]>(FALLBACK_AREA_PAGES)
  const [phone, setPhone] = useState(alpenglowData.phone)
  const [phoneHref, setPhoneHref] = useState(alpenglowData.phoneHref)

  useEffect(() => {
    async function fetchNavData() {
      try {
        const supabase = createClient()
        const [settingsRes, areasRes] = await Promise.all([
          supabase.from('site_settings').select('phone').eq('site_key', 'alpenglow').single(),
          supabase.from('service_areas').select('name, slug').eq('site_key', 'alpenglow').eq('is_active', true).order('name'),
        ])
        if (areasRes.data && areasRes.data.length > 0) {
          setAreaNavItems(
            areasRes.data.map((area: { name: string; slug: string | null }) => ({
              label: area.name,
              href: hrefForServiceArea(area),
            })),
          )
        }
        if (settingsRes.data?.phone) {
          setPhone(aalPhoneLabel(settingsRes.data.phone))
          setPhoneHref(aalPhoneTel(settingsRes.data.phone))
        }
      } catch {
        // Use static fallback
      }
    }
    fetchNavData()
  }, [])

  const linkClass = 'whitespace-nowrap text-white/90 hover:text-alp-gold-light transition-colors text-sm font-medium tracking-wide'

  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 shadow-lg" style={{ backgroundColor: '#1b2338' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center gap-4">
        <a href="/" className="flex items-center gap-3 flex-shrink-0" aria-label="Aspen Alpenglow Limousine — home">
          <Image src={alpenglowData.logo} alt="Aspen Alpenglow Limousine logo" width={160} height={50} className="h-10 w-auto object-contain" unoptimized loading="eager" />
        </a>
        <a href={phoneHref} aria-label={`Call Aspen Alpenglow Limousine at ${phone}`} className="hidden md:inline-flex flex-shrink-0 bg-alp-gold hover:bg-alp-gold-light text-alp-navy px-4 py-2 rounded-full text-sm font-semibold transition-all hover:shadow-lg">
          {phone}
        </a>
        <div className="hidden xl:flex items-center gap-5 ml-6 min-w-0">
          {PRIMARY_NAV.map((item) => (
            <a key={item.href} href={normalizeAalServiceNavHref(item.href)} className={linkClass}>
              {item.label}
            </a>
          ))}
          <a href="/about" className={linkClass}>About</a>
          <a href="/reservations" className="whitespace-nowrap bg-alp-gold hover:bg-alp-gold-light text-alp-navy px-4 py-2 rounded-full text-sm font-semibold">
            Book
          </a>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation menu" aria-expanded={mobileMenuOpen} className="xl:hidden ml-auto text-white p-2 min-h-[44px] min-w-[44px]">
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="xl:hidden max-h-[calc(100dvh-72px-3.5rem)] overflow-y-auto overscroll-contain bg-alp-navy border-t border-white/10 px-6 py-4 pb-8 space-y-1 md:max-h-[calc(100dvh-72px)]">
          {PRIMARY_NAV.map((item) => (
            <a key={item.href} href={normalizeAalServiceNavHref(item.href)} onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center text-white/90 hover:text-alp-gold text-sm font-medium">
              {item.label}
            </a>
          ))}
          <div>
            <button type="button" onClick={() => setMobileAreasOpen(!mobileAreasOpen)} className="flex min-h-11 items-center justify-between w-full text-white/90 hover:text-alp-gold-light text-sm font-medium" aria-expanded={mobileAreasOpen}>
              All service areas
              <svg className={`w-3.5 h-3.5 transition-transform ${mobileAreasOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {mobileAreasOpen && (
              <div className="pl-4 space-y-1 border-l border-white/20 ml-2 mt-1">
                {areaNavItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 items-center text-white/75 hover:text-alp-gold-light text-sm">
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="/about" onClick={() => setMobileMenuOpen(false)} className="block text-white/90 hover:text-alp-gold text-sm font-medium py-3">
            About
          </a>
          <a href="/faq" onClick={() => setMobileMenuOpen(false)} className="block text-white/90 hover:text-alp-gold text-sm font-medium py-3">
            FAQ
          </a>
          <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="block text-white/90 hover:text-alp-gold text-sm font-medium py-3">
            Blog
          </a>
          <a href="/contact" onClick={() => setMobileMenuOpen(false)} className="block text-white/90 hover:text-alp-gold text-sm font-medium py-3">
            Contact
          </a>
          <a href="/reservations" onClick={() => setMobileMenuOpen(false)} className="block bg-alp-gold text-alp-navy text-center py-3 rounded-full font-semibold mt-2">
            Book online
          </a>
        </div>
      )}
    </nav>
  )
}
