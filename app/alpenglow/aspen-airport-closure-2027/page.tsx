import type { Metadata } from 'next'
import AalGuidePage from '@/components/alpenglow/AalGuidePage'
import { aalAirportServiceJsonLd } from '@/lib/aal-airport-closure-schema'
import { AAL_OG_IMAGE } from '@/lib/aal-vehicles'

const path = '/aspen-airport-closure-2027'
const title = 'Aspen Airport Closure 2027: Private Car & Transfer Guide'
const h1 = 'Aspen Airport Closure 2027: Getting to Aspen by Private Car'
const description =
  'Aspen Airport (ASE) closes April 4 to Nov 19, 2027. Book private door-to-door car service from EGE, DEN, GJT, and RIL with Aspen Alpenglow. 970-315-6111.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://aspenalpenglowlimousine.com${path}` },
  openGraph: { title, description, url: `https://aspenalpenglowlimousine.com${path}`, type: 'website', images: [AAL_OG_IMAGE] },
}

const faqs = [
  {
    question: 'What are the exact dates of the 2027 Aspen airport closure?',
    answer:
      'Aspen/Pitkin County Airport (ASE) is scheduled to close Sunday, April 4, 2027 at 11:00 p.m. and reopen Friday, November 19, 2027 at 7:00 p.m. for full runway reconstruction.',
  },
  {
    question: 'Can private jets or helicopters land at Aspen Airport during the 2027 closure?',
    answer:
      'No. ASE is closed to all commercial airline, private jet, general aviation, and helicopter traffic during the closure. Private aircraft can use Rifle (RIL), Eagle (EGE), or Grand Junction (GJT), and helicopter operators are directed to Glenwood Springs (GWS) or Rifle (RIL).',
  },
  {
    question: 'Which open airport is closest to Aspen during the 2027 closure?',
    answer:
      'For commercial airline flights, Eagle County Regional Airport (EGE) in Gypsum is the closest open airport at about 70 miles and 1 hour 30 minutes to 1 hour 40 minutes away via I-70 and Highway 82. For private aviation, Rifle Garfield County Airport (RIL) is about 61 miles from Aspen.',
  },
  {
    question: 'How much is a private car from alternate airports to Aspen in 2027?',
    answer:
      'Published all-inclusive one-way Chevrolet Suburban rates (up to 7 passengers) are $720 from Eagle (EGE), $950 from Grand Junction (GJT), and $1,375 from Denver (DEN). The 13-passenger Ford Transit Passenger Van is $1,200 from Eagle and $1,600 from Denver; call 970-315-6111 for a Grand Junction Transit quote. Holiday pricing may change seasonally.',
  },
  {
    question: 'How does Aspen Alpenglow compare with the $69 Eagle airport shuttle?',
    answer:
      'The $69 Wildpath shuttle is a shared, seat-by-seat van running on a fixed daily schedule to the Brush Creek Intercept Lot, where passengers transfer to a second shuttle for final delivery and pay $50 to $100 for extra bags. Aspen Alpenglow provides a private, direct door-to-door SUV or 13-passenger van on your flight\'s schedule with Starlink WiFi, ski racks, and no transfer stops.',
  },
  {
    question: 'Do you offer shared rides during the 2027 airport closure?',
    answer: 'No. Aspen Alpenglow Limousine offers private vehicle charters and transfers only. No shared rides are offered.',
  },
  {
    question: 'How far in advance should I book my 2027 airport transfer?',
    answer:
      'We recommend booking 48 to 72 hours in advance for standard transfers and 2 to 4 weeks ahead for peak summer dates, weddings, and corporate events. Call 970-315-6111 anytime for availability.',
  },
]

export default function AspenAirportClosurePage() {
  return (
    <AalGuidePage
      path={path}
      eyebrow="Aspen/Pitkin County Airport"
      title={title}
      h1={h1}
      lede="Aspen/Pitkin County Airport (ASE) is closed to all commercial, private, and helicopter flights from Sunday, April 4, 2027 at 11:00 p.m. through Friday, November 19, 2027 at 7:00 p.m. for runway reconstruction. During the closure, Aspen Alpenglow Limousine provides private, door-to-door SUV and 13-passenger van transfers from Eagle (EGE), Denver (DEN), Grand Junction (GJT), and Rifle (RIL)."
      callCta="Call 970-315-6111 to Book Your 2027 Transfer"
      bookCta={{ href: '/reservations', label: 'Reserve Online' }}
      closingCallCta="Call 970-315-6111 (24/7 Reservations)"
      extraJsonLd={[
        aalAirportServiceJsonLd({
          name: '2027 Aspen Airport Closure Private Ground Transportation',
          serviceType: 'Private Airport Transfer Service',
          path,
          areaServed: ['Aspen', 'Snowmass Village', 'Gypsum', 'Rifle', 'Grand Junction', 'Denver'],
        }),
      ]}
      sections={[
        {
          heading: 'What Is Happening at Aspen Airport in 2027?',
          paragraphs: [
            'Aspen/Pitkin County Airport (ASE) will close completely from Sunday, April 4, 2027 at 11:00 p.m. through Friday, November 19, 2027 at 7:00 p.m. so crews can rebuild the runway to meet current Federal Aviation Administration (FAA) Airplane Design Group III safety standards (source: Aspen/Pitkin County Airport Runway Reconstruction FAQs, https://www.aspenairport.com/runway-reconstruction-faqs/). The reconstruction widens the runway from 100 feet to 150 feet and shifts it approximately 80 feet west.',
            'During the seven-and-a-half-month closure, no commercial airline flights, private jets, general aviation aircraft, or helicopters can land at or depart from ASE. Construction on the new passenger terminal and Fixed Based Operator (FBO) facility also begins in April 2027. When the runway reopens on November 19, 2027, commercial flights will operate out of the existing terminal until the new terminal opens, projected for 2029 (source: Aspen/Pitkin County Airport). Aspen and Snowmass Village remain open throughout the closure.',
          ],
        },
        {
          heading: 'Best Alternate Airports for Aspen During the 2027 Closure',
          paragraphs: [
            'The Aspen/Pitkin County Airport FAQs list Vail/Eagle County Regional Airport (EGE), Denver International Airport (DEN), Grand Junction Regional Airport (GJT), and Montrose Regional Airport (MTJ) for commercial flights, plus Rifle Garfield County Airport (RIL) for general aviation. Both United Airlines and American Airlines have increased flight schedules at EGE to serve Aspen travelers during the closure (source: Aspen/Pitkin County Airport).',
            'All published rates below are one-way, per vehicle, and all-inclusive with no service charge or gratuity added. Holiday pricing may change seasonally. For Rifle (RIL), Montrose (MTJ), Centennial (KAPA), Buena Vista, or Gunnison FBO pickups, call 970-315-6111 for a quote.',
          ],
          table: {
            headers: [
              'Alternate Airport',
              'Best For',
              'Distance and Typical Drive Time to Aspen',
              'Primary Highway Route',
              'AAL Private Suburban (Up to 7)',
              'AAL Ford Transit Van (Up to 13)',
            ],
            rows: [
              [
                'Eagle County Regional (EGE), Gypsum',
                'Closest commercial airport; expanded United and American schedules',
                'About 70 miles, 1 hr 30 min to 1 hr 40 min (Aspen Chamber)',
                'I-70 West to Glenwood Springs, then CO 82 South/East (open year-round)',
                '$720 each way',
                '$1,200 each way',
              ],
              [
                'Grand Junction Regional (GJT)',
                'Western Slope commercial flights; avoids Glenwood Canyon',
                'About 128 to 130 miles, 2 hr 15 min to 2 hr 45 min (Aspen Chamber; Google Maps)',
                'I-70 East to Glenwood Springs, then CO 82 South/East (open year-round)',
                '$950 each way',
                'Call for a quote',
              ],
              [
                'Denver International (DEN)',
                'Broadest domestic and international nonstop flight network',
                'About 220 miles, 3.5 to 4+ hours via I-70 (Aspen Chamber; Aspen Snowmass)',
                'I-70 West to Glenwood Springs, then CO 82 (open year-round)',
                '$1,375 each way',
                '$1,600 each way',
              ],
              [
                'Rifle Garfield County (RIL)',
                'Private jets, charter aircraft, and general aviation (Atlantic Aviation FBO)',
                'About 61 miles, about 1 hr 15 min to 1 hr 30 min (route estimate via I-70 East and CO 82)',
                'I-70 East to Glenwood Springs, then CO 82 South/East (open year-round)',
                'Call for a quote',
                'Call for a quote',
              ],
              [
                'Centennial (KAPA), Denver',
                'Private aviation on the Denver Front Range',
                'About 210 miles, about 3.75 hours',
                'I-70 West to Glenwood Springs, then CO 82',
                'Call for a quote',
                'Call for a quote',
              ],
            ],
          },
        },
        {
          heading: 'Seasonal Road Notes During the April to November 2027 Closure',
          paragraphs: [
            'April, Early May, and November (Winter/Shoulder Conditions): Colorado Highway 82 over Independence Pass closes every winter due to snow and avalanche hazards, typically reopening around Memorial Day weekend (May 21 in 2026) and closing in late October or early November (November 3 in 2026), weather permitting (source: Colorado Department of Transportation, https://www.codot.gov/news/2026/october-2026-news/co82-independencepass-close-for-winter). During April, most of May, and November 2027, all Denver-to-Aspen traffic must route via I-70 West through Glenwood Springs and south on CO 82.',
            'Late May through Early November (Summer Season): Once CDOT opens Independence Pass, passenger vehicles under 35 feet long can travel CO 82 over the Continental Divide (12,095 feet). Vehicles and trailers 35 feet or longer are prohibited year-round (source: CDOT).',
            'I-70 Glenwood Canyon: The Colorado Transportation Commission approved moving the I-70 Glenwood Canyon Phase 8 construction project from 2027 to 2028 so it does not overlap the ASE closure (source: ColoradoBiz, November 4, 2026).',
          ],
        },
        {
          heading: 'Private Door-to-Door Car Service vs. Shared Closure Shuttles',
          paragraphs: [
            'During the 2027 closure, Wildpath Transportation plans to operate a shared reservation shuttle ("EGE Line") between Eagle County Regional Airport and the Brush Creek Intercept Lot outside Aspen for $69 per seat each way, with six daily trips to EGE and eight from EGE, plus a transfer to an on-demand Valley Loop shuttle for final drop-off and $50 to $100 fees for extra bags beyond one carry-on and one regular bag up to 50 pounds (source: The Aspen Times, November 5, 2026, https://www.aspentimes.com/news/69-shuttle-to-run-from-eagle-during-aspens-2027-airport-closure/).',
            'Aspen Alpenglow Limousine is a strictly private alternative for travelers who want direct, uninterrupted travel:',
          ],
          bullets: [
            'Door-to-door with zero transfers: Go straight from your airport terminal or FBO to your Aspen or Snowmass hotel, residence, or chalet without changing vehicles at the Brush Creek Intercept Lot.',
            'Your flight schedule, not a shuttle timetable: Your chauffeur tracks your flight in real time and departs as soon as your party is ready, 24/7.',
            'No per-bag fees: Ski racks, roof cargo space, and generous luggage room are included at no extra cost.',
            'Private cabin for your family or team: No shared rides. Travel in a Chevrolet Suburban (up to 7 passengers) or a 13-passenger Ford Transit Passenger Van with Starlink WiFi and complimentary child seats.',
          ],
        },
        {
          heading: 'What Is Included With Aspen Alpenglow Limousine',
          paragraphs: [
            'Serving Aspen and the Roaring Fork Valley since 2012 under Colorado PUC permit LL-04725, every airport transfer includes:',
          ],
          bullets: [
            'Published all-inclusive rates: No hidden service charges and no gratuity added.',
            '24/7 dispatch and local chauffeurs: Available around the clock for early-morning departures and late-night arrivals.',
            'Real-time flight tracking and meet-and-greet: We monitor your flight and meet you at arrivals with a name sign and luggage assistance.',
            '30 minutes of complimentary airport wait time: Included on every airport arrival (15 minutes on non-airport pickups).',
            'Mountain-ready private fleet: Two Chevrolet Suburbans (up to 7 passengers each) and one Ford Transit Passenger Van (up to 13 passengers), all equipped with Starlink WiFi, ski racks, roof cargo space, leather seating, climate control, complimentary bottled water, and phone chargers.',
            'Free child car seats and boosters: Provided upon request at no charge.',
            'Pets welcome: Pets may travel with a cleaning fee.',
            'Private FBO service: Signature Aviation at EGE, Atlantic Aviation at Rifle (RIL), West Star Aviation at Grand Junction (GJT), Centennial (KAPA), plus Buena Vista, Montrose, and Gunnison.',
            'Diversion and cancellation flexibility: Flight diversions to Denver or Grand Junction are handled with 2 hours\' notice and no Aspen cancellation penalty. General cancellations require 24 hours\' notice. Corporate charge accounts are billed monthly.',
          ],
        },
        {
          heading: 'Explore Each 2027 Alternate Airport Route',
          paragraphs: ['Choose the airport guide that matches your 2027 arrival or departure.'],
          links: [
            { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Flying into Eagle (EGE)? Eagle County Regional Airport (EGE) to Aspen private car guide' },
            { href: '/airport-transfers/denver-den-to-aspen', label: 'Flying into Denver (DEN)? Denver International Airport (DEN) to Aspen private car guide' },
            { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Flying into Grand Junction (GJT)? Grand Junction Regional Airport (GJT) to Aspen private car guide' },
          ],
        },
      ]}
      faqs={faqs}
      links={[
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle County Regional Airport (EGE) to Aspen' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver International Airport (DEN) to Aspen' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction Regional Airport (GJT) to Aspen' },
        { href: '/airport-transfers', label: 'All airport transfers' },
        { href: '/pricing', label: 'Published rates' },
        { href: '/fleet', label: 'Fleet' },
        { href: '/reservations', label: 'Reservations' },
        { href: '/faq', label: 'FAQ' },
        { href: '/service-areas/rifle', label: 'Rifle airport transfers' },
        { href: '/blog/how-to-choose-an-alternate-airport-for-aspen', label: 'How to choose an alternate airport for Aspen' },
        { href: '/blog/when-your-aspen-flight-is-diverted', label: 'When your Aspen flight is diverted' },
      ]}
    />
  )
}
