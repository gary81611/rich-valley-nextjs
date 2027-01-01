import type { Metadata } from 'next'
import AalGuidePage from '@/components/alpenglow/AalGuidePage'
import { aalAirportServiceJsonLd } from '@/lib/aal-airport-closure-schema'
import { AAL_OG_IMAGE } from '@/lib/aal-vehicles'

const path = '/airport-transfers/grand-junction-gjt-to-aspen'
const title = 'Grand Junction Airport (GJT) to Aspen Private Car | $950'
const h1 = 'Grand Junction Regional Airport (GJT) to Aspen Private Car Service'
const description =
  'Private car service from Grand Junction Airport (GJT) to Aspen. $950 all-inclusive Suburban, 24/7, Starlink WiFi, West Star FBO pickups. Call 970-315-6111.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://aspenalpenglowlimousine.com${path}` },
  openGraph: { title, description, url: `https://aspenalpenglowlimousine.com${path}`, type: 'website', images: [AAL_OG_IMAGE] },
}

const faqs = [
  {
    question: 'How much is a private car from Grand Junction Airport (GJT) to Aspen?',
    answer:
      'A private Chevrolet Suburban (up to 7 passengers) is $950 one way from GJT to Aspen, and $950 from Aspen back to GJT, all-inclusive with no service charge or gratuity added. For our 13-passenger Ford Transit Passenger Van, call 970-315-6111 for a quote. Holiday pricing may change seasonally.',
  },
  {
    question: 'How long is the drive from Grand Junction Regional Airport to Aspen?',
    answer:
      'The drive is about 128 to 130 miles via I-70 East and Colorado Highway 82, taking roughly 2 hours 15 minutes to 2 hours 45 minutes in normal conditions, or 3 hours or more during winter storms.',
  },
  {
    question: 'Does the drive from Grand Junction to Aspen go through Glenwood Canyon?',
    answer:
      'No. Grand Junction is west of Glenwood Springs, so the drive travels east on I-70 to Glenwood Springs and turns south onto Highway 82 without entering Glenwood Canyon.',
  },
  {
    question: 'Do you pick up private jet passengers at West Star Aviation in Grand Junction?',
    answer:
      'Yes. Aspen Alpenglow Limousine provides private FBO transfers at West Star Aviation at GJT, as well as Eagle (Signature Aviation), Rifle (Atlantic Aviation), Centennial, Buena Vista, Montrose, and Gunnison.',
  },
  {
    question: 'What if my Aspen flight is diverted to Grand Junction?',
    answer:
      'Flight diversions to Grand Junction are handled with 2 hours\' notice and no Aspen cancellation penalty. Call 970-315-6111 as soon as your flight diverts.',
  },
  {
    question: 'Do you offer shared shuttles from Grand Junction to Aspen?',
    answer:
      'No. Every Grand Junction transfer with Aspen Alpenglow Limousine is a private, door-to-door Chevrolet Suburban or Ford Transit Passenger Van reserved exclusively for your group.',
  },
]

export default function GrandJunctionAirportTransferPage() {
  return (
    <AalGuidePage
      path={path}
      eyebrow="Grand Junction Regional Airport"
      title={title}
      h1={h1}
      lede="Aspen Alpenglow Limousine provides private, door-to-door car service between Grand Junction Regional Airport (GJT) and Aspen for $950 one way in a 7-passenger Chevrolet Suburban, with no gratuity or service charge added. For groups of up to 13 in our Ford Transit Passenger Van, call 970-315-6111 for a quote. Service runs 24/7 throughout the 2027 ASE closure."
      facts={['SUV $950', 'Transit: call for a quote', 'About 128 to 130 miles', 'About 2.25 to 2.75 hours']}
      callCta="Call 970-315-6111 to Book GJT to Aspen"
      bookCta={{ href: '/reservations', label: 'Book Online' }}
      closingCallCta="Call 970-315-6111 to Book Your GJT Transfer"
      extraJsonLd={[
        aalAirportServiceJsonLd({
          name: 'Grand Junction Regional Airport (GJT) to Aspen Private Car Service',
          serviceType: 'Private Airport Transfer Service',
          path,
          areaServed: ['Grand Junction', 'Aspen', 'Snowmass Village'],
          offers: [{ name: 'Chevrolet Suburban (Up to 7 Passengers) One-Way GJT to Aspen', price: '950' }],
        }),
      ]}
      sections={[
        {
          heading: 'Published All-Inclusive Rates: Grand Junction (GJT) to Aspen and Return',
          paragraphs: [
            'Rates are per vehicle, one way, and apply in either direction (GJT to Aspen or Aspen to GJT). No hidden service charges and no gratuity are added. Holiday pricing may change seasonally.',
          ],
          table: {
            headers: ['Vehicle', 'Passenger Capacity', 'GJT to Aspen (One Way)', 'Aspen to GJT (One Way)', 'Key Amenities'],
            rows: [
              [
                'Chevrolet Suburban',
                'Up to 7 passengers',
                '$950',
                '$950',
                'Starlink WiFi, ski racks, roof cargo space, leather seating, free child seats',
              ],
              [
                'Ford Transit Passenger Van',
                'Up to 13 passengers',
                'Call for a quote',
                'Call for a quote',
                'Starlink WiFi, ski racks, roof cargo space, room for group luggage, free child seats',
              ],
            ],
          },
        },
        {
          heading: 'Drive Time, Distance, and Route from GJT to Aspen',
          paragraphs: [
            'Distance and Drive Time: Grand Junction Regional Airport (GJT) is approximately 128 to 130 miles from Aspen. Normal driving time is 2 hours 15 minutes to 2 hours 45 minutes (sources: Aspen Chamber of Commerce cites an easy 2.5-hour drive east on I-70 connecting with Highway 82, https://aspenchamber.org/plan-trip/how-to/get-here/by-car; Google Maps cites 130 miles / about 2 hr 44 min).',
            'Highway Route (Avoids Glenwood Canyon): Head east on Interstate 70 along the Colorado River corridor to Glenwood Springs, then south and east on Colorado Highway 82 through Carbondale and Basalt into Aspen. Because Grand Junction lies west of Glenwood Springs, this route does not pass through Glenwood Canyon and stays open year-round.',
            'Seasonal Notes: Both I-70 East and four-lane Highway 82 are maintained year-round by CDOT. During winter storms or heavy seasonal valley traffic, allow 3 hours or more (source: local route guides).',
          ],
        },
        {
          heading: 'Why Fly into Grand Junction (GJT) During the 2027 Aspen Airport Closure?',
          paragraphs: [
            'Aspen/Pitkin County Airport (ASE) is closed to all commercial, private, and helicopter flights from Sunday, April 4, 2027 at 11:00 p.m. through Friday, November 19, 2027 at 7:00 p.m. for runway reconstruction (source: Aspen/Pitkin County Airport, https://www.aspenairport.com/runway-reconstruction-faqs/). The airport\'s official closure FAQs name Grand Junction Regional Airport (GJT) as one of the primary regional commercial alternates.',
            'For travelers coming from Western U.S. hubs or preferring an easier, lower-congestion highway approach from the west, GJT offers a shorter drive than Denver (about 2.5 hours vs. 3.5 to 4+ hours) while avoiding I-70 Front Range and Glenwood Canyon traffic. We also provide private FBO pickups at West Star Aviation at GJT for charter and general aviation passengers.',
          ],
        },
        {
          heading: 'What Is Included in Your GJT to Aspen Transfer',
          paragraphs: [],
          bullets: [
            'All-inclusive published Suburban rate: $950 each way with no hidden service charges and no gratuity added (call 970-315-6111 for a 13-passenger Ford Transit quote).',
            'Private service only: No shared rides are offered. Your vehicle is reserved exclusively for your party.',
            'Real-time flight tracking and meet-and-greet: We monitor your flight from takeoff to landing and meet you at arrivals or West Star Aviation FBO with luggage assistance.',
            '30 minutes of complimentary airport wait time: Included on airport arrivals (15 minutes on non-airport pickups).',
            'Diversion readiness: Flight diversions to Grand Junction are handled with 2 hours\' notice and no Aspen cancellation penalty. General cancellations require 24 hours\' notice.',
            'Starlink WiFi and mountain-ready gear capacity: Starlink WiFi, ski racks, roof cargo space, leather seating, climate control, complimentary bottled water, and phone chargers on every vehicle.',
            'Free child car seats and boosters: Provided upon request at no extra charge.',
            'Pets welcome: Pets may travel with a cleaning fee.',
            '24/7 local service since 2012: Operated under Colorado PUC permit LL-04725. Corporate charge accounts are billed monthly.',
          ],
        },
      ]}
      faqs={faqs}
      links={[
        { href: '/aspen-airport-closure-2027', label: 'Aspen Airport Closure 2027' },
        { href: '/service-areas/grand-junction', label: 'Grand Junction service area' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle Airport (EGE) to Aspen' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver Airport (DEN) to Aspen' },
        { href: '/airport-transfers', label: 'All airport transfers' },
        { href: '/pricing', label: 'Published rates' },
        { href: '/fleet', label: 'Fleet' },
        { href: '/reservations', label: 'Reservations' },
        { href: '/blog/rifle-and-grand-junction-airport-pickups', label: 'Rifle and Grand Junction airport pickups' },
        { href: '/blog/when-your-aspen-flight-is-diverted', label: 'When your Aspen flight is diverted' },
      ]}
    />
  )
}
