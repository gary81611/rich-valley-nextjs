import type { Metadata } from 'next'
import AalGuidePage from '@/components/alpenglow/AalGuidePage'
import { aalAirportServiceJsonLd } from '@/lib/aal-airport-closure-schema'
import { AAL_OG_IMAGE } from '@/lib/aal-vehicles'

const path = '/airport-transfers/denver-den-to-aspen'
const title = 'Denver Airport (DEN) to Aspen Private Car Service | $1,375'
const h1 = 'Denver International Airport (DEN) to Aspen Private Car Service'
const description =
  'Private car & limo service from Denver Airport (DEN) to Aspen. $1,375 all-inclusive Suburban, $1,600 Transit van. Starlink WiFi, 24/7. Call 970-315-6111.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://aspenalpenglowlimousine.com${path}` },
  openGraph: { title, description, url: `https://aspenalpenglowlimousine.com${path}`, type: 'website', images: [AAL_OG_IMAGE] },
}

const faqs = [
  {
    question: 'How much is a private car service from Denver Airport (DEN) to Aspen?',
    answer:
      'A private Chevrolet Suburban (up to 7 passengers) from DEN to Aspen is $1,375 one way, and Aspen to DEN is also $1,375. The 13-passenger Ford Transit Passenger Van is $1,600 each way. All published rates are all-inclusive with no service charge or gratuity added; holiday pricing may change seasonally.',
  },
  {
    question: 'How long is the drive from Denver International Airport to Aspen?',
    answer:
      'Via the year-round I-70 West and Highway 82 route through Glenwood Springs, the drive is about 220 miles and takes roughly 3.5 to 4 hours in clear conditions, or up to 5+ hours during heavy mountain traffic or winter weather.',
  },
  {
    question: 'Is Independence Pass open for Denver to Aspen transfers during the 2027 ASE closure?',
    answer:
      'CDOT typically opens Independence Pass around Memorial Day weekend and closes it in late October or early November depending on snow. During April, early May, and November 2027, the pass is closed and all traffic uses I-70 through Glenwood Springs.',
  },
  {
    question: 'Do you provide return car service from Aspen to Denver Airport (DEN)?',
    answer:
      'Yes. We provide 24/7 private transfers from Aspen back to DEN at the same published rates ($1,375 Suburban, $1,600 Ford Transit), including early-morning departures.',
  },
  {
    question: 'Do your Denver to Aspen vehicles have WiFi and room for ski bags?',
    answer:
      'Yes. Both our Chevrolet Suburbans and our 13-passenger Ford Transit Passenger Van are equipped with Starlink WiFi, ski racks, and roof cargo space. Child car seats and boosters are also provided free of charge.',
  },
  {
    question: 'What happens if my Aspen flight is diverted to Denver?',
    answer:
      'Flight diversions to Denver are handled with 2 hours\' notice and no Aspen cancellation penalty. Call 970-315-6111 as soon as your airline notifies you of a diversion.',
  },
  {
    question: 'Do you offer shared shuttle rides from Denver Airport to Aspen?',
    answer: 'No. Aspen Alpenglow Limousine provides private, door-to-door transfers only. No shared rides are offered.',
  },
]

export default function DenverAirportTransferPage() {
  return (
    <AalGuidePage
      path={path}
      eyebrow="Denver International Airport"
      title={title}
      h1={h1}
      lede="Aspen Alpenglow Limousine provides private, door-to-door car and limo service between Denver International Airport (DEN) and Aspen for $1,375 one way in a 7-passenger Chevrolet Suburban or $1,600 in a 13-passenger Ford Transit Passenger Van. Rates are all-inclusive with no gratuity added, available 24/7, including throughout the April 4 to November 19, 2027 ASE airport closure."
      facts={['SUV $1,375', 'Transit $1,600', 'About 3.5 to 4 hours', 'I-70', 'SUV up to 7, Transit up to 13']}
      callCta="Call 970-315-6111 to Book DEN to Aspen"
      bookCta={{ href: '/reservations', label: 'Book Online' }}
      closingCallCta="Call 970-315-6111 to Reserve Your DEN Transfer"
      extraJsonLd={[
        aalAirportServiceJsonLd({
          name: 'Denver International Airport (DEN) to Aspen Private Car Service',
          serviceType: 'Private Airport Limousine and Car Service',
          path,
          areaServed: ['Denver', 'Aspen', 'Snowmass Village'],
          offers: [
            { name: 'Chevrolet Suburban (Up to 7 Passengers) One-Way DEN to Aspen', price: '1375' },
            { name: 'Ford Transit Passenger Van (Up to 13 Passengers) One-Way DEN to Aspen', price: '1600' },
          ],
        }),
      ]}
      sections={[
        {
          heading: 'Published All-Inclusive Rates: Denver (DEN) to Aspen and Return',
          paragraphs: [
            'Rates are per vehicle, one way, and apply in either direction (DEN to Aspen or Aspen to DEN). No hidden service charges and no gratuity are added. Holiday pricing may change seasonally.',
            'Flying private into Centennial Airport (KAPA) in Denver? Call 970-315-6111 for a quote.',
          ],
          table: {
            headers: ['Vehicle', 'Passenger Capacity', 'DEN to Aspen (One Way)', 'Aspen to DEN (One Way)', 'Key Amenities'],
            rows: [
              [
                'Chevrolet Suburban',
                'Up to 7 passengers',
                '$1,375',
                '$1,375',
                'Starlink WiFi, ski racks, roof cargo space, leather seating, free child seats',
              ],
              [
                'Ford Transit Passenger Van',
                'Up to 13 passengers',
                '$1,600',
                '$1,600',
                'Starlink WiFi, ski racks, roof cargo space, generous group luggage room, free child seats',
              ],
            ],
          },
        },
        {
          heading: 'Drive Time, Distance, and Routes from DEN to Aspen',
          paragraphs: [
            'Year-Round Route (I-70 West and CO 82 via Glenwood Springs): Traveling west on Interstate 70 through the Eisenhower Tunnel, Vail Pass, and Glenwood Canyon to Glenwood Springs, then south on Colorado Highway 82 to Aspen, is approximately 220 miles and 3.5 to 4 hours in clear conditions (source: Aspen Chamber of Commerce, https://aspenchamber.org/plan-trip/how-to/get-here/by-car). Realistic travel times range from 3.25 to 5+ hours depending on mountain weather, weekend I-70 traffic, and road conditions (source: Aspen Snowmass, https://www.aspensnowmass.com/discover/experiences/guides/summer-road-trip-to-aspen).',
            'Summer Scenic Route (Independence Pass, CO 82): During warm-weather months, a shorter public route runs from I-70 West to CO 91 South through Leadville to US 24 South and west over Independence Pass on CO 82 (159 miles from Denver, plus about 25 miles from DEN airport; source: Aspen Snowmass). CDOT closes Independence Pass every winter due to snow and avalanche hazards, typically reopening around Memorial Day weekend (May 21 in 2026) and closing in late October or early November (November 3 in 2026), weather permitting. Vehicles and trailers 35 feet or longer are prohibited on Independence Pass year-round (source: CDOT, https://www.codot.gov/news/2026/october-2026-news/co82-independencepass-close-for-winter).',
            'Winter and Shoulder-Season Driving Notes: Because Independence Pass is closed from late fall through late May, I-70 through Glenwood Springs and Highway 82 is the only road route during winter ski season as well as April, early May, and November of the 2027 ASE airport closure. Our local chauffeurs monitor CDOT conditions continuously and adjust departure timing when mountain weather changes.',
          ],
        },
        {
          heading: 'Why Choose a Private Car from Denver Airport to Aspen in 2027',
          paragraphs: [
            'With Aspen/Pitkin County Airport (ASE) closed from April 4, 2027 at 11:00 p.m. through November 19, 2027 at 7:00 p.m. (source: Aspen/Pitkin County Airport, https://www.aspenairport.com/runway-reconstruction-faqs/), Denver International Airport offers the widest choice of nonstop domestic and international flights. Unlike shared vans or multi-step bus and train connections through Glenwood Springs, a private car with Aspen Alpenglow Limousine takes your group directly from DEN to your Aspen door with Starlink WiFi so you can work, stream, or relax through the mountains.',
          ],
        },
        {
          heading: 'What Is Included in Your DEN to Aspen Transfer',
          paragraphs: [],
          bullets: [
            'All-inclusive published pricing: No service charge or gratuity added.',
            'Real-time flight tracking: We monitor your DEN arrival from departure to touchdown and adjust for delays or early arrivals.',
            'Meet-and-greet with luggage assistance: Your chauffeur greets your party at arrivals and loads all luggage, ski bags, golf clubs, and gear.',
            '30 minutes of complimentary airport wait time: Included on every airport arrival (15 minutes on Aspen-to-DEN pickups).',
            'Starlink WiFi and mountain-ready amenities: Every Suburban and Ford Transit carries Starlink, ski racks, roof cargo space, leather seating, climate control, complimentary bottled water, and phone chargers.',
            'Free child car seats and boosters: Available on request at no extra cost.',
            'Pets welcome: Pets may ride with a cleaning fee.',
            'Diversion and cancellation policy: Flight diversions to Denver are handled with 2 hours\' notice and no Aspen cancellation penalty. General cancellations require 24 hours\' notice.',
            '24/7 service since 2012: Operated by local Roaring Fork Valley chauffeurs under Colorado PUC permit LL-04725. Corporate charge accounts are billed monthly.',
          ],
        },
      ]}
      faqs={faqs}
      links={[
        { href: '/aspen-airport-closure-2027', label: 'Aspen Airport Closure 2027' },
        { href: '/airport-transfers/aspen-to-denver-den', label: 'Aspen to Denver Airport (DEN)' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle Airport (EGE) to Aspen' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction Airport (GJT) to Aspen' },
        { href: '/airport-transfers', label: 'All airport transfers' },
        { href: '/pricing', label: 'Published rates' },
        { href: '/fleet', label: 'Fleet' },
        { href: '/reservations', label: 'Reservations' },
        { href: '/service-areas/denver', label: 'Denver service area' },
        { href: '/blog/denver-to-aspen-winter-route-guide', label: 'Denver to Aspen winter route guide' },
        { href: '/blog/aspen-to-denver-luxury-car-service', label: 'Aspen to Denver luxury car service' },
      ]}
    />
  )
}
