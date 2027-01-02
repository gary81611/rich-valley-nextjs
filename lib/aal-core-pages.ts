import type { AalGuideFaq, AalGuideLink, AalGuideSection } from '@/components/alpenglow/AalGuidePage'

export const AAL_CORE_URL = 'https://aspenalpenglowlimousine.com'
export const AAL_CORE_ORG_ID = `${AAL_CORE_URL}/#organization`

export type AalCorePage = {
  path: string
  title: string
  description: string
  h1: string
  eyebrow: string
  lede: string
  facts: string[]
  sections: AalGuideSection[]
  faqs: AalGuideFaq[]
  links: AalGuideLink[]
  faqHeading: string
  closingCallCta: string
  closingBody: string
  serviceJsonLd: Record<string, unknown>
  crumbs?: { href: string; label: string }[]
}

const AIRPORT_LINKS: AalGuideLink[] = [
  { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
  { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) to Aspen transfers' },
  { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) to Aspen transfers' },
  { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) to Aspen transfers' },
]

function serviceJsonLd(input: {
  path: string
  name: string
  serviceType: string
  description: string
  areaServed: Record<string, unknown>[]
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${AAL_CORE_URL}${input.path}#service`,
    name: input.name,
    serviceType: input.serviceType,
    provider: { '@id': AAL_CORE_ORG_ID },
    areaServed: input.areaServed,
    url: `${AAL_CORE_URL}${input.path}`,
    description: input.description,
  }
}

export const AAL_HOME = {
  title: 'Aspen Limo Service & Luxury Limousine | 24/7 Since 2012',
  description:
    'Private Aspen limousine service since 2012. All-inclusive Suburban & 13-seat Transit van rates for ASE, EGE, DEN & local rides. 24/7. Call 970-315-6111.',
  h1: 'Aspen Limo Service and Private Luxury Limousine, Since 2012',
  lede:
    'Aspen Alpenglow Limousine provides 24/7 private Aspen limo service and luxury limousine transfers across Aspen, Snowmass Village, and the Roaring Fork Valley since 2012. Operating under CO PUC permit LL-04725, our fleet of two Chevrolet Suburbans and one 13-passenger Ford Transit van offers published all-inclusive rates with no shared rides. Call 970-315-6111.',
  faqs: [
    {
      q: 'How much does an Aspen limo service cost from Denver, Eagle, or Aspen Airport?',
      a: 'Published all-inclusive one-way Chevrolet Suburban rates are $210 from ASE to Aspen or Snowmass, $720 from Eagle (EGE) or Rifle (KRIL), $950 from Grand Junction (GJT), and $1,375 from Denver (DEN). The 13-passenger Ford Transit van is $1,200 from EGE or KRIL and $1,600 from DEN. No service charge or gratuity is added. Holiday pricing may change seasonally.',
    },
    {
      q: 'Does Aspen Alpenglow Limousine offer shared rides or only private limousine service?',
      a: 'Aspen Alpenglow Limousine provides private service only. No shared rides are offered. Your group reserves the entire Chevrolet Suburban or Ford Transit Passenger Van with a dedicated local chauffeur.',
    },
    {
      q: 'What vehicles are in the Aspen Alpenglow Limousine fleet?',
      a: 'The fleet consists of two Chevrolet Suburbans seating up to 7 passengers each and one Ford Transit Passenger Van seating up to 13 passengers. Every vehicle includes Starlink WiFi, ski racks, roof cargo space, and complimentary child car seats and boosters.',
    },
    {
      q: 'How does the 2027 Aspen Airport (ASE) closure affect ground transportation?',
      a: 'Aspen/Pitkin County Airport (ASE) is scheduled to close from April 4, 2027 at 11:00 p.m. through November 19, 2027 at 7:00 p.m. MT for runway reconstruction. Aspen Alpenglow Limousine provides private transfers to Aspen from Eagle (EGE), Rifle (KRIL), Grand Junction (GJT), Denver (DEN), and Centennial (KAPA) throughout the closure.',
    },
    {
      q: 'What happens if my flight to Aspen is delayed or diverted?',
      a: "We track commercial and private flights in real time and include 30 minutes of complimentary wait time on airport arrivals. If your flight diverts to Denver or Grand Junction, give us 2 hours' notice and we handle the diversion with no Aspen cancellation penalty.",
    },
    {
      q: 'Are you licensed to operate commercial limousine service in Colorado?',
      a: 'Yes. Aspen Alpenglow Limousine has served Aspen since 2012 and operates under Colorado Public Utilities Commission permit CO PUC LL-04725.',
    },
    {
      q: 'Can I book hourly limousine charter in Aspen?',
      a: 'Yes. Hourly charter is available 24/7 with a 4-hour minimum at published rates of $150 per hour for a Chevrolet Suburban and $240 per hour for the 13-passenger Ford Transit Passenger Van.',
    },
  ],
  rateRows: [
    ['ASE Airport to Aspen or Snowmass', 'About 5 to 10 mi, 10 to 20 min', '$210', 'Call for a quote'],
    ['Aspen to ASE Airport', 'About 5 mi, 10 min', '$150', 'Call for a quote'],
    ['Eagle County Airport (EGE) to/from Aspen', 'About 70 mi, 1.5 hr', '$720', '$1,200'],
    ['Rifle Garfield County (KRIL) to/from Aspen', 'About 65 mi, 1.25 hr', '$720', '$1,200'],
    ['Grand Junction (GJT) to/from Aspen', 'About 125 mi, 2.25 hr', '$950', 'Call for a quote'],
    ['Denver International (DEN) to/from Aspen', 'About 220 mi, 4 hr', '$1,375', '$1,600'],
    ['Centennial Airport (KAPA) to/from Aspen', 'About 210 mi, 3.75 hr', '$1,475', 'Call for a quote'],
    ['In-Town Aspen', 'Local', '$100', 'Call for a quote'],
    ['Aspen to Snowmass Village or Woody Creek', 'About 5 to 8 mi, 10 to 15 min', '$150', 'Call for a quote'],
    ['Aspen to Basalt', 'About 18 mi, 25 min', '$235', 'Call for a quote'],
    ['Hourly Charter (4-Hour Minimum)', 'Valley-wide', '$150 / hr', '$240 / hr'],
  ],
}

export const AAL_ASPEN_CAR_SERVICE: AalCorePage = {
  path: '/service-areas/aspen',
  title: 'Aspen Car Service | 24/7 Private SUV & Chauffeur Since 2012',
  description:
    'Private Aspen car service with published all-inclusive rates: $100 in-town, $150 dinners & ski shuttles, $210 ASE pickups, $150/hr SUV. Call 970-315-6111.',
  h1: 'Aspen Car Service: Private 24/7 Chauffeur and SUV Transportation',
  eyebrow: 'Aspen car service',
  lede:
    'Aspen Alpenglow Limousine delivers 24/7 private Aspen car service with published all-inclusive rates, local mountain chauffeurs, and zero shared rides since 2012. Book a 7-passenger Chevrolet Suburban or 13-passenger Ford Transit van for in-town rides ($100), dinners and ski shuttles ($150), ASE arrivals ($210), or hourly charters ($150/hr SUV). Call 970-315-6111.',
  facts: ['In-town $100', 'Dinner and ski shuttle $150', 'ASE arrivals $210', 'Hourly SUV $150/hr'],
  faqHeading: 'Frequently Asked Questions About Aspen Car Service',
  closingCallCta: 'Call 970-315-6111 to book Aspen car service',
  closingBody: 'Call 970-315-6111 to book your Aspen private car service 24/7, or reserve online.',
  crumbs: [
    { href: '/service-areas', label: 'Service Areas' },
    { href: '/service-areas/aspen', label: 'Aspen' },
  ],
  sections: [
    {
      heading: 'Published Aspen Car Service Rates (All-Inclusive)',
      paragraphs: [
        'Every rate below is all-inclusive per vehicle with no hidden service charge and no gratuity added. Holiday pricing may change seasonally.',
      ],
      table: {
        headers: ['Aspen Car Service Trip', 'Distance / Drive Time', 'Chevrolet Suburban (Up to 7)', 'Ford Transit Van (Up to 13)'],
        rows: [
          ['In-Town Aspen Ride', 'Local core', '$100', 'Call for a quote'],
          ['Dinner or Event Service', 'Aspen core', '$150', 'Call for a quote'],
          ['Ski Mountain Shuttle (Ajax, Highlands, Buttermilk, Snowmass)', 'Local ski bases', '$150', 'Call for a quote'],
          ['ASE Airport to Aspen', 'About 5 mi, 10 min', '$210', 'Call for a quote'],
          ['Aspen to ASE Airport', 'About 5 mi, 10 min', '$150', 'Call for a quote'],
          ['Aspen to Snowmass Village', 'About 8 mi, 15 min', '$150', 'Call for a quote'],
          ['Aspen to Woody Creek', 'About 5 mi, 10 min', '$150', 'Call for a quote'],
          ['Aspen to Basalt', 'About 18 mi, 25 min', '$235', 'Call for a quote'],
          ['Aspen to Carbondale', 'About 30 mi, 35 min', '$250', 'Call for a quote'],
          ['Aspen to Glenwood Springs', 'About 42 mi, 50 min', '$270', 'Call for a quote'],
          ['Aspen to Vail', 'About 100 mi, 2 hr', '$850', 'Call for a quote'],
          ['Aspen to Telluride', 'About 200 mi, 4.5 hr', '$1,475', 'Call for a quote'],
          ['Hourly Charter (4-Hour Minimum)', 'Flexible itinerary', '$150 / hr', '$240 / hr'],
        ],
      },
      links: [
        { href: '/pricing', label: 'View the full published rate sheet' },
        { href: '/services/hourly-charter', label: 'Hourly charter details' },
      ],
    },
    {
      heading: 'Where Our Aspen Chauffeurs Pick Up and Drop Off',
      paragraphs: [
        'Our drivers live in the Roaring Fork Valley and know local winter parking, tight hotel porte-cocheres, and event traffic across downtown Aspen and nearby neighborhoods.',
      ],
      bullets: [
        'Downtown Aspen Hotels and Core: The Little Nell, Hotel Jerome, St. Regis Aspen, Limelight Aspen, Cooper Avenue, and Mill Street.',
        'Residential Neighborhoods: Red Mountain, Starwood, West End, Smuggler, and Castle Creek Road.',
        'Ski Bases and Cultural Venues: Aspen Mountain Gondola (Ajax), Aspen Highlands, Buttermilk, Benedict Music Tent, Wheeler Opera House, and Aspen Art Museum.',
      ],
    },
    {
      heading: 'Regional Airport Connections and the 2027 ASE Closure',
      paragraphs: [
        'Aspen/Pitkin County Airport (ASE) closes April 4, 2027 at 11:00 p.m. through November 19, 2027 at 7:00 p.m. MT for runway reconstruction. Whether you are arriving at ASE before or after the closure or flying into an alternate gateway, we provide seamless door-to-door transfers.',
        'Rifle (KRIL): $720 Suburban / $1,200 Transit. Centennial (KAPA): $1,475 Suburban.',
      ],
      links: [
        { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) to Aspen: $720 Suburban / $1,200 Transit (about 70 mi, 1.5 hr)' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) to Aspen: $1,375 Suburban / $1,600 Transit (about 220 mi, 4 hr)' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) to Aspen: $950 Suburban (Transit: call for a quote)' },
      ],
    },
    {
      heading: 'Why Travelers Choose Private Car Service Over Rideshare in Aspen',
      paragraphs: [
        'Rideshare supply in Aspen drops sharply during snowstorms, pre-dawn airport runs, and late-night dinners. With Aspen Alpenglow Limousine (CO PUC LL-04725), your driver is reserved in advance, tracks your flight in real time, waits 30 minutes at the airport or 15 minutes on local pickups, and arrives in a winter-ready Chevrolet Suburban or 13-passenger Ford Transit van equipped with Starlink WiFi, ski racks, roof cargo space, and free child seats.',
      ],
      links: [
        { href: '/', label: 'Aspen limo service homepage' },
        { href: '/fleet', label: 'See the Suburban and Transit fleet' },
        { href: '/corporate', label: 'Corporate and executive transportation' },
        { href: '/weddings', label: 'Aspen wedding transportation' },
        { href: '/service-areas/snowmass-village', label: 'Snowmass Village van and car service' },
        { href: '/service-areas/basalt', label: 'Private rides in Basalt, Colorado' },
      ],
    },
  ],
  faqs: [
    {
      question: 'How much is a private car service in town in Aspen?',
      answer:
        'Published all-inclusive Chevrolet Suburban rates are $100 for in-town Aspen rides, $150 for dinner or event service, $150 for ski mountain shuttles, $150 to Snowmass Village or Woody Creek, and $150 per hour for hourly charter with a 4-hour minimum. Holiday pricing may change seasonally.',
    },
    {
      question: 'How much is a car service between ASE Airport and downtown Aspen?',
      answer:
        'A private Chevrolet Suburban is $210 from Aspen/Pitkin County Airport (ASE) to Aspen or Snowmass, and $150 from Aspen back to ASE. Rates are all-inclusive with no service charge or gratuity added. Call 970-315-6111 for a Ford Transit van quote.',
    },
    {
      question: 'Is Aspen car service available 24/7 for early flights and late dinners?',
      answer:
        'Yes. Aspen Alpenglow Limousine operates 24 hours a day, 7 days a week for early-morning airport departures, late-night arrivals, restaurant drop-offs, and multi-stop evenings.',
    },
    {
      question: 'What is the minimum booking for hourly car service in Aspen?',
      answer:
        'Hourly chartered services have a 4-hour minimum. Published hourly rates are $150 per hour for a Chevrolet Suburban (up to 7 passengers) and $240 per hour for the Ford Transit Passenger Van (up to 13 passengers).',
    },
    {
      question: 'Do your vehicles carry skis, snowboards, and child car seats?',
      answer:
        'Yes. Every Chevrolet Suburban and our Ford Transit Passenger Van are equipped with ski racks, roof cargo space, and Starlink WiFi. Child car seats and boosters are provided free of charge upon request.',
    },
    {
      question: 'How much wait time is included and what is your cancellation policy?',
      answer:
        "We include 30 minutes of wait time on airport arrivals and 15 minutes on non-airport pickups. General cancellations require 24 hours' notice, and flight diversions to Denver or Grand Junction are handled with 2 hours' notice and no Aspen cancellation penalty.",
    },
    {
      question: 'Are pets allowed in your Aspen car service vehicles?',
      answer:
        'Yes. Pets are welcome with a cleaning fee. Call 970-315-6111 when booking so we can note your pet and confirm the fee.',
    },
  ],
  links: [
    { href: '/', label: 'Aspen limo service' },
    { href: '/pricing', label: 'Published rates' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/services/hourly-charter', label: 'Hourly charter' },
    { href: '/corporate', label: 'Corporate transportation' },
    { href: '/weddings', label: 'Wedding transportation' },
    { href: '/service-areas/snowmass-village', label: 'Snowmass Village' },
    { href: '/service-areas/basalt', label: 'Basalt' },
    ...AIRPORT_LINKS,
    { href: '/reservations', label: 'Reservations' },
  ],
  serviceJsonLd: serviceJsonLd({
    path: '/service-areas/aspen',
    name: 'Aspen Private Car Service',
    serviceType: 'Private Car Service',
    description:
      '24/7 private car service in Aspen, Colorado with published all-inclusive rates for in-town rides, ASE pickups, ski mountain transfers, dinners, and hourly SUV or Transit van charters.',
    areaServed: [
      { '@type': 'City', name: 'Aspen' },
      { '@type': 'City', name: 'Snowmass Village' },
      { '@type': 'City', name: 'Woody Creek' },
    ],
  }),
}

export const AAL_WEDDINGS: AalCorePage = {
  path: '/weddings',
  title: 'Aspen Wedding Transportation | Private SUVs & 13-Seat Van',
  description:
    'Private Aspen wedding transportation since 2012. Bridal SUVs ($150/hr) and 13-passenger Transit van ($240/hr) for venues, hotels & airports. 970-315-6111.',
  h1: 'Aspen Wedding Transportation for Bridal Parties, Family, and Guests',
  eyebrow: 'Wedding transportation',
  lede:
    'Aspen Alpenglow Limousine provides private Aspen wedding transportation for bridal parties, VIP family, and wedding guests across Aspen and Snowmass Village since 2012. Our two 7-passenger Chevrolet Suburbans ($150/hr, 4-hour minimum) and one 13-passenger Ford Transit van ($240/hr, 4-hour minimum) include all-inclusive pricing, planner run-of-show coordination, and no shared rides. Call 970-315-6111.',
  facts: ['Suburban $150/hr', 'Transit van $240/hr', '4-hour minimum', 'Private service only'],
  faqHeading: 'Frequently Asked Questions About Aspen Wedding Transportation',
  closingCallCta: 'Call 970-315-6111 to review your wedding run-of-show',
  closingBody: 'Lock in your Aspen wedding vehicles early. Call 970-315-6111 to review your run-of-show or request a quote.',
  sections: [
    {
      heading: 'Wedding Fleet and Published All-Inclusive Pricing',
      paragraphs: [
        'Wedding timelines in mountain towns leave zero margin for late vehicles or shared shuttles. Every AAL reservation gives your wedding party dedicated private vehicles with local chauffeurs and transparent pricing (no hidden service charges and no gratuity added; holiday pricing may change seasonally).',
        'Planning a multi-day wedding weekend or need more than 27 total seats? Call 970-315-6111 for a custom quote.',
      ],
      table: {
        headers: ['Wedding Vehicle', 'Capacity', 'Published Hourly Rate (4-Hr Min)', 'Best Wedding Use Cases'],
        rows: [
          [
            'Chevrolet Suburban (2 Available)',
            'Up to 7 passengers each',
            '$150 / hr',
            'Bride and groom getaway car, parents and VIP family, hair and makeup runs, photo location transfers',
          ],
          [
            'Ford Transit Passenger Van (1 Available)',
            'Up to 13 passengers',
            '$240 / hr',
            'Bridal party transport, rehearsal dinner loops, hotel-to-venue guest shuttles, late-night returns',
          ],
        ],
      },
      links: [
        { href: '/pricing', label: 'Published hourly and airport rates' },
        { href: '/fleet', label: 'Wedding fleet details' },
      ],
    },
    {
      heading: 'Aspen and Snowmass Wedding Venues We Serve',
      paragraphs: ['Our chauffeurs know narrow mountain driveways, hotel loading zones, and seasonal road timing across Aspen, Snowmass Village, and the Roaring Fork Valley.'],
      bullets: [
        'Aspen Hotels and Venues: The Little Nell, Hotel Jerome, Aspen Meadows, Limelight Aspen, and downtown private estates.',
        'Snowmass Village Properties: Snowmass Base Village, Viceroy Snowmass, Snowmass Club, and mountain-view residences.',
        'Roaring Fork Valley Ranches and Estates: Woody Creek, Basalt, and Carbondale ceremony and reception properties.',
      ],
      links: [
        { href: '/service-areas/aspen', label: 'Aspen car service' },
        { href: '/service-areas/snowmass-village', label: 'Snowmass Village transportation' },
        { href: '/service-areas/basalt', label: 'Private rides in Basalt, Colorado' },
      ],
    },
    {
      heading: 'Planner-Friendly Run-of-Show and Guest Airport Transfers',
      paragraphs: [
        'We work directly with your wedding planner or point person before wedding week to lock in pickup windows, staging points, confirmation checkpoints, and late-night return schedules. Out-of-town guests can also book one transportation team from airport arrival through post-wedding departure.',
        '2027 Wedding Season Alert (ASE Runway Closure): Aspen/Pitkin County Airport (ASE) is scheduled to close April 4 through November 19, 2027. Most 2027 summer and fall wedding guests will fly into Eagle (EGE), Rifle (KRIL), Grand Junction (GJT), or Denver (DEN). Share these published one-way private transfer options with your guests and planner.',
        'Rifle (KRIL): $720 Suburban / $1,200 Transit.',
      ],
      links: [
        { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) to Aspen: $720 Suburban / $1,200 Transit' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) to Aspen: $1,375 Suburban / $1,600 Transit' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) to Aspen: $950 Suburban (Transit: call for a quote)' },
      ],
    },
    {
      heading: 'Built for Mountain Wedding Logistics',
      paragraphs: [],
      bullets: [
        'Space for Gowns, Florals, and Luggage: Both Suburbans and the Ford Transit offer clean, spacious cabins plus roof cargo space.',
        'Complimentary Child Seats: Free car seats and boosters for traveling families upon request.',
        'Starlink WiFi and 24/7 Dispatch: Stay connected with your planner and guests between photo stops and reception venues.',
        'Licensed and Local: Colorado PUC permit LL-04725, serving Aspen since 2012.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What vehicles do you provide for Aspen wedding transportation?',
      answer:
        'We operate two private Chevrolet Suburbans (up to 7 passengers each) and one Ford Transit Passenger Van (up to 13 passengers). All vehicles are private, with no shared rides, and include Starlink WiFi and generous space for wedding attire and luggage.',
    },
    {
      question: 'How much does wedding transportation in Aspen cost?',
      answer:
        'Published hourly charter rates are $150 per hour for a Chevrolet Suburban and $240 per hour for the 13-passenger Ford Transit Passenger Van, both with a 4-hour minimum and all-inclusive pricing with no added service charge or gratuity. For multi-day wedding weekends or custom venue shuttles, call 970-315-6111 for a quote.',
    },
    {
      question: 'Can you coordinate airport transfers for wedding guests arriving during the 2027 ASE closure?',
      answer:
        'Yes. With Aspen/Pitkin County Airport (ASE) closed from April 4 through November 19, 2027, we provide private airport transfers for wedding parties and family from Eagle (EGE, $720 Suburban / $1,200 Transit), Rifle (KRIL, $720 / $1,200), Grand Junction (GJT, $950 Suburban), and Denver (DEN, $1,375 / $1,600).',
    },
    {
      question: 'Which Aspen and Snowmass wedding venues do you serve?',
      answer:
        'We serve downtown Aspen hotels, Snowmass Village resorts, and Roaring Fork Valley estates and ranches, including The Little Nell, Hotel Jerome, Aspen Meadows, Limelight Aspen, and Snowmass base-area properties.',
    },
    {
      question: 'Can you work directly with our wedding planner on a run-of-show?',
      answer:
        'Yes. We coordinate directly with your wedding planner or point person to set pickup windows, staging locations, confirmation checkpoints, and late-night return schedules.',
    },
    {
      question: 'How far in advance should we book Aspen wedding transportation?',
      answer:
        'Because Aspen Alpenglow Limousine operates a dedicated private fleet of two Suburbans and one 13-passenger Ford Transit van, we recommend reserving as early as possible once your venue and date are confirmed, especially for peak summer, fall foliage, and holiday wedding weekends.',
    },
    {
      question: 'Are child car seats available for wedding guests traveling with young children?',
      answer: 'Yes. Child car seats and booster seats are available free of charge when requested in advance.',
    },
  ],
  links: [
    { href: '/', label: 'Aspen limo service' },
    { href: '/pricing', label: 'Published rates' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/service-areas/aspen', label: 'Aspen car service' },
    { href: '/service-areas/snowmass-village', label: 'Snowmass Village' },
    { href: '/service-areas/basalt', label: 'Basalt' },
    ...AIRPORT_LINKS,
    { href: '/reservations', label: 'Reservations' },
  ],
  serviceJsonLd: serviceJsonLd({
    path: '/weddings',
    name: 'Aspen Wedding Transportation',
    serviceType: 'Wedding Transportation',
    description:
      'Private wedding transportation in Aspen and Snowmass with Chevrolet Suburbans and a 13-passenger Ford Transit van for bridal parties, VIP family, guest shuttles, and airport arrivals.',
    areaServed: [
      { '@type': 'City', name: 'Aspen' },
      { '@type': 'City', name: 'Snowmass Village' },
      { '@type': 'City', name: 'Woody Creek' },
      { '@type': 'City', name: 'Basalt' },
      { '@type': 'City', name: 'Carbondale' },
    ],
  }),
}

export const AAL_CORPORATE_PAGE: AalCorePage = {
  path: '/corporate',
  title: 'Aspen Corporate & Executive Transportation | Monthly Billing',
  description:
    'Private Aspen executive and corporate transportation since 2012. Starlink Suburbans, 13-seat Transit van, FBO pickups & monthly billing. Call 970-315-6111.',
  h1: 'Aspen Corporate and Executive Transportation',
  eyebrow: 'Corporate transportation',
  lede:
    'Aspen Alpenglow Limousine delivers discreet, 24/7 Aspen corporate and executive transportation for leadership teams, board retreats, and private aviation arrivals since 2012. Our Starlink-equipped Chevrolet Suburbans and 13-passenger Ford Transit group van offer published all-inclusive rates, planeside FBO coordination, monthly corporate charge accounts, and CO PUC LL-04725 compliance with no shared rides. Call 970-315-6111.',
  facts: ['Monthly corporate billing', 'Starlink WiFi', 'FBO pickups', '24/7 dispatch'],
  faqHeading: 'Frequently Asked Questions About Aspen Corporate Transportation',
  closingCallCta: 'Call 970-315-6111 for executive ground transport',
  closingBody: 'Set up a corporate charge account or book executive ground transport 24/7. Call 970-315-6111 or request a manifest quote.',
  sections: [
    {
      heading: 'Built for Executive Assistants, Travel Managers, and Leadership Teams',
      paragraphs: [
        'Mountain business travel breaks down when flights divert, winter weather slows I-70, or a vendor adds surprise surcharges after the trip. Aspen Alpenglow Limousine gives corporate planners one local dispatch line (970-315-6111, answered 24/7), published all-inclusive pricing, and monthly corporate billing.',
      ],
      bullets: [
        'Corporate Charge Accounts: Billed monthly for streamlined expense reconciliation.',
        'Starlink WiFi in Every Vehicle: Stay on video calls and email across Highway 82, Glenwood Canyon, and I-70 mountain passes.',
        'Strict Discretion: Private service only (no shared rides). Local chauffeurs respect client privacy and honor NDAs where required.',
      ],
    },
    {
      heading: 'Published Corporate Airport, FBO, and Hourly Rates',
      paragraphs: [
        'All published rates are all-inclusive per vehicle with no hidden service charges and no gratuity added. Holiday pricing may change seasonally.',
      ],
      table: {
        headers: ['Corporate Transfer or Charter', 'Chevrolet Suburban (Up to 7)', 'Ford Transit Group Van (Up to 13)'],
        rows: [
          ['ASE Airport to Aspen or Snowmass', '$210', 'Call for a quote'],
          ['Aspen to ASE Airport', '$150', 'Call for a quote'],
          ['Eagle (EGE / Signature Aviation) to/from Aspen', '$720', '$1,200'],
          ['Rifle (KRIL / Atlantic Aviation) to/from Aspen', '$720', '$1,200'],
          ['Grand Junction (GJT / West Star Aviation) to/from Aspen', '$950', 'Call for a quote'],
          ['Denver International (DEN) to/from Aspen', '$1,375', '$1,600'],
          ['Centennial Airport (KAPA) to/from Aspen', '$1,475', 'Call for a quote'],
          ['Hourly Executive Charter (4-Hour Minimum)', '$150 / hr', '$240 / hr'],
        ],
      },
      links: [{ href: '/pricing', label: 'Full published rate sheet' }],
    },
    {
      heading: 'Private Aviation FBO Service and 2027 ASE Closure Continuity',
      paragraphs: [
        'Aspen/Pitkin County Airport (ASE) is scheduled to close April 4 through November 19, 2027 for runway reconstruction. Corporate aviation traffic will shift to regional FBOs throughout the closure. Aspen Alpenglow Limousine coordinates tail-number tracking and FBO pickups at Eagle, Rifle, Grand Junction, Centennial, and Denver.',
        'Additional Private FBOs Served: Buena Vista, Montrose, and Gunnison (call 970-315-6111 for a quote).',
      ],
      links: [
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) Signature Aviation transfers' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) West Star Aviation transfers' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) and Centennial transfers' },
        { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
      ],
    },
    {
      heading: 'Executive Fleet for Solo Leaders and 13-Person Teams',
      paragraphs: [],
      bullets: [
        'Two Chevrolet Suburbans (Up to 7 Passengers Each): Private SUV transport for C-suite arrivals, roadshows, and off-site dinners.',
        'One Ford Transit Passenger Van (Up to 13 Passengers): Dedicated group van for corporate retreats, conference shuttles (including Aspen Ideas Festival, summits, and executive off-sites), and team dinners across Aspen and Snowmass.',
        "Diversion Protection: Real-time flight tracking, 30 minutes of included airport wait time, and flight diversions to Denver or Grand Junction handled with 2 hours' notice and no Aspen cancellation penalty.",
      ],
      links: [
        { href: '/fleet', label: '13-passenger group van for corporate transportation' },
        { href: '/service-areas/aspen', label: 'Aspen car service' },
        { href: '/service-areas/snowmass-village', label: 'Snowmass Village transportation' },
        { href: '/', label: 'Aspen limo service homepage' },
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you offer corporate charge accounts and monthly billing?',
      answer:
        'Yes. Aspen Alpenglow Limousine offers corporate charge accounts billed monthly for executive assistants, family offices, and corporate travel teams. Call 970-315-6111 to set up an account.',
    },
    {
      question: 'Which private aviation FBOs do you serve near Aspen?',
      answer:
        'We provide private FBO service at Eagle (Signature Aviation), Rifle (Atlantic Aviation), Grand Junction (West Star Aviation), Centennial Denver (KAPA), Buena Vista, Montrose, and Gunnison, as well as Aspen (ASE) when open.',
    },
    {
      question: 'What are your published rates for executive airport transfers and hourly charters?',
      answer:
        'Published all-inclusive one-way Suburban rates are $210 from ASE, $720 from Eagle (EGE) or Rifle (KRIL), $950 from Grand Junction (GJT), $1,375 from Denver (DEN), and $1,475 from Centennial (KAPA). The 13-passenger Ford Transit van is $1,200 from EGE or KRIL and $1,600 from DEN. Hourly charters (4-hour minimum) are $150/hr for a Suburban and $240/hr for the Transit van.',
    },
    {
      question: 'Do your corporate vehicles have WiFi so executives can work during the drive?',
      answer:
        'Yes. Both Chevrolet Suburbans and our 13-passenger Ford Transit Passenger Van are equipped with Starlink WiFi for reliable connectivity along Highway 82 and I-70 mountain corridors.',
    },
    {
      question: 'How do you handle diverted flights or sudden executive schedule changes?',
      answer:
        "We monitor commercial and private flights in real time, include 30 minutes of wait time on airport arrivals, and operate 24/7. Flight diversions to Denver or Grand Junction are handled with 2 hours' notice and no Aspen cancellation penalty.",
    },
    {
      question: 'Can you transport a full leadership team together for an Aspen corporate retreat?',
      answer:
        'Yes. Our Ford Transit Passenger Van seats up to 13 passengers and is dedicated to group corporate transportation, and can be paired with our two 7-passenger Chevrolet Suburbans for executive breakouts and staggered airport arrivals.',
    },
    {
      question: 'How do you handle privacy and discretion for VIP corporate travelers?',
      answer:
        'All rides are strictly private with no shared passengers. Our local chauffeurs respect client privacy and honor NDAs when required.',
    },
  ],
  links: [
    { href: '/', label: 'Aspen limo service' },
    { href: '/pricing', label: 'Published rates' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/service-areas/aspen', label: 'Aspen car service' },
    { href: '/service-areas/snowmass-village', label: 'Snowmass Village' },
    ...AIRPORT_LINKS,
    { href: '/reservations', label: 'Reservations' },
  ],
  serviceJsonLd: serviceJsonLd({
    path: '/corporate',
    name: 'Aspen Corporate and Executive Transportation',
    serviceType: 'Corporate and Executive Transportation',
    description:
      'Private executive and corporate transportation in Aspen, Colorado with Starlink-equipped Suburbans, a 13-passenger Ford Transit group van, FBO pickups, 24/7 dispatch, and monthly corporate billing.',
    areaServed: [
      { '@type': 'City', name: 'Aspen' },
      { '@type': 'City', name: 'Snowmass Village' },
      { '@type': 'City', name: 'Basalt' },
      { '@type': 'City', name: 'Eagle' },
      { '@type': 'City', name: 'Rifle' },
      { '@type': 'City', name: 'Denver' },
    ],
  }),
}

export const AAL_BASALT: AalCorePage = {
  path: '/service-areas/basalt',
  title: 'Private Rides in Basalt, CO | Midvalley SUV & Van Service',
  description:
    '24/7 private rides in Basalt, Willits & El Jebel, CO. Aspen to Basalt $235 all-inclusive Suburban, 13-seat Transit van & airport transfers. 970-315-6111.',
  h1: 'Private Rides and Car Service in Basalt, Colorado',
  eyebrow: 'Basalt and midvalley',
  lede:
    'Aspen Alpenglow Limousine provides 24/7 private rides in Basalt, Willits, and El Jebel, Colorado, connecting the midvalley to Aspen, Snowmass Village, and regional airports since 2012. Travel in a private 7-passenger Chevrolet Suburban ($235 all-inclusive between Aspen and Basalt) or 13-passenger Ford Transit van with Starlink WiFi. Call 970-315-6111.',
  facts: ['Aspen to Basalt $235', 'Transit van available', '24/7 private rides', 'Willits and El Jebel'],
  faqHeading: 'Frequently Asked Questions About Private Rides in Basalt, CO',
  closingCallCta: 'Call 970-315-6111 to book a Basalt ride',
  closingBody: 'Book your private ride in Basalt, Willits, or El Jebel 24/7. Call 970-315-6111 or reserve online.',
  crumbs: [
    { href: '/service-areas', label: 'Service Areas' },
    { href: '/service-areas/basalt', label: 'Basalt' },
  ],
  sections: [
    {
      heading: 'Reliable Midvalley Private Rides Without Rideshare Uncertainty',
      paragraphs: [
        'Waiting for an app-based driver in Basalt, Willits Town Center, or El Jebel at 5:00 a.m. or after an Aspen dinner is a gamble, especially during winter storms on Highway 82. Aspen Alpenglow Limousine (CO PUC permit LL-04725) provides pre-scheduled, 100 percent private rides with local Roaring Fork Valley chauffeurs 24 hours a day.',
      ],
    },
    {
      heading: 'Basalt Routes, Drive Times, and Published Pricing',
      paragraphs: [
        'All published rates are all-inclusive per vehicle with no service charge and no gratuity added. Holiday pricing may change seasonally. Call 970-315-6111 for a Basalt-specific airport quote.',
      ],
      table: {
        headers: ['Midvalley Route', 'Approx. Distance and Drive Time', 'Chevrolet Suburban (Up to 7)', 'Ford Transit Van (Up to 13)'],
        rows: [
          ['Aspen to/from Basalt', 'About 18 mi, 25 min', '$235', 'Call for a quote'],
          ['Hourly Midvalley Charter (4-Hr Min)', 'Basalt, Willits, Aspen, Snowmass', '$150 / hr', '$240 / hr'],
          ['Basalt to ASE, EGE, KRIL, GJT, or DEN', 'Regional airport corridors', 'Call for a quote', 'Call for a quote'],
        ],
      },
      links: [{ href: '/pricing', label: 'Published Aspen and airport rates' }],
    },
    {
      heading: 'Basalt Neighborhoods and Destinations We Serve',
      paragraphs: [],
      bullets: [
        'Downtown Basalt and Midland Avenue',
        'Willits Town Center (hotels, dining, and events)',
        'El Jebel and Blue Lake',
        'Crown Mountain Park events',
        'Frying Pan Valley access points and private residences',
      ],
      links: [
        { href: '/service-areas/aspen', label: 'Aspen car service' },
        { href: '/service-areas/snowmass-village', label: 'Snowmass Village transportation' },
        { href: '/service-areas/carbondale', label: 'Carbondale car service' },
        { href: '/fleet', label: 'Suburban and Transit fleet' },
        { href: '/', label: 'Aspen limo service homepage' },
      ],
    },
    {
      heading: 'Airport Transfers from Basalt and the 2027 ASE Closure',
      paragraphs: [
        'During the April 4 to November 19, 2027 Aspen Airport (ASE) runway closure, Basalt sits directly on the Highway 82 corridor to Eagle (EGE), Rifle (KRIL), Grand Junction (GJT), and Denver (DEN). Reserve private airport transfers in advance with real-time flight tracking, 30 minutes of included airport wait time, and Starlink WiFi on board.',
      ],
      links: [
        { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) to Aspen corridor' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) to Aspen corridor' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) to Aspen corridor' },
      ],
    },
  ],
  faqs: [
    {
      question: 'How much is a private ride between Basalt and Aspen?',
      answer:
        'Our published all-inclusive Chevrolet Suburban rate between Aspen and Basalt (about 18 miles, 25 minutes) is $235 one way, with no service charge or gratuity added. For Ford Transit van pricing or multi-stop midvalley trips, call 970-315-6111 for a quote.',
    },
    {
      question: 'Do you pick up in Willits, El Jebel, and the Frying Pan Valley?',
      answer:
        'Yes. We provide door-to-door private pickups and drop-offs across downtown Basalt, Midland Avenue, Willits Town Center, El Jebel, Blue Lake, and Frying Pan Valley access points.',
    },
    {
      question: 'Can I book a private ride from Basalt to Eagle (EGE), Rifle (KRIL), Grand Junction (GJT), or Denver (DEN)?',
      answer:
        'Yes. We run private 24/7 airport transfers from Basalt and the midvalley to ASE, EGE, KRIL, GJT, DEN, and Centennial (KAPA). Call 970-315-6111 for a Basalt-specific airport quote.',
    },
    {
      question: 'Are private rides in Basalt available early in the morning or late at night?',
      answer:
        'Yes. Aspen Alpenglow Limousine operates 24/7, including pre-dawn airport departures and late-night returns from Aspen dinners and concerts when rideshare availability in Basalt is limited.',
    },
    {
      question: 'Do you offer group van rides from Basalt to Aspen or Snowmass?',
      answer:
        'Yes. In addition to two 7-passenger Chevrolet Suburbans, we operate a private 13-passenger Ford Transit Passenger Van with Starlink WiFi and ski racks. Hourly charter is $240 per hour with a 4-hour minimum, or call 970-315-6111 for a point-to-point quote.',
    },
    {
      question: 'Are your Basalt private rides shared with other passengers?',
      answer: 'No. Every ride is 100 percent private for your party only. We never combine groups or run shared shuttles.',
    },
  ],
  links: [
    { href: '/', label: 'Aspen limo service' },
    { href: '/service-areas/aspen', label: 'Aspen car service' },
    { href: '/service-areas/snowmass-village', label: 'Snowmass Village' },
    { href: '/service-areas/carbondale', label: 'Carbondale' },
    { href: '/pricing', label: 'Published rates' },
    { href: '/fleet', label: 'Fleet' },
    ...AIRPORT_LINKS,
    { href: '/reservations', label: 'Reservations' },
  ],
  serviceJsonLd: serviceJsonLd({
    path: '/service-areas/basalt',
    name: 'Private Rides and Car Service in Basalt, Colorado',
    serviceType: 'Private Car Service',
    description:
      '24/7 private rides and luxury SUV or Transit van service in Basalt, Willits, and El Jebel, Colorado, connecting the midvalley to Aspen, Snowmass, ASE, EGE, RIL, GJT, and DEN.',
    areaServed: [
      { '@type': 'City', name: 'Basalt' },
      { '@type': 'Place', name: 'Willits Town Center' },
      { '@type': 'Place', name: 'El Jebel' },
      { '@type': 'City', name: 'Aspen' },
      { '@type': 'City', name: 'Carbondale' },
    ],
  }),
}

export const AAL_SNOWMASS: AalCorePage = {
  path: '/service-areas/snowmass-village',
  title: 'Snowmass Village Van & Private Car Service | Aspen Transfers',
  description:
    'Private 13-passenger Ford Transit van and Suburban service between Aspen & Snowmass Village. $150 Aspen-Snowmass SUV, $240/hr Transit van. 970-315-6111.',
  h1: 'Aspen and Snowmass Village Van Transportation and Private Car Service',
  eyebrow: 'Snowmass Village',
  lede:
    'Aspen Alpenglow Limousine provides private 13-passenger Ford Transit van transportation and 7-passenger Chevrolet Suburban service between Aspen and Snowmass Village 24/7 since 2012. Published all-inclusive rates include $150 between Aspen and Snowmass (Suburban), $210 from ASE to Snowmass (Suburban), $1,200 from Eagle Airport (Transit van), and $240/hr Transit charters. Call 970-315-6111.',
  facts: ['Aspen to Snowmass $150', 'ASE to Snowmass $210', 'EGE Transit $1,200', 'Transit charter $240/hr'],
  faqHeading: 'Frequently Asked Questions About Aspen and Snowmass Van Transportation',
  closingCallCta: 'Call 970-315-6111 to reserve a Snowmass van or Suburban',
  closingBody: 'Reserve your private Snowmass van or Suburban 24/7. Call 970-315-6111 or book online.',
  crumbs: [
    { href: '/service-areas', label: 'Service Areas' },
    { href: '/service-areas/snowmass-village', label: 'Snowmass Village' },
  ],
  sections: [
    {
      heading: 'Private 13-Passenger Van and SUV Service Between Aspen and Snowmass',
      paragraphs: [
        'Traveling with a ski family, wedding party, or corporate group between Aspen and Snowmass Village is simpler when everyone rides together in one private vehicle. Our 13-passenger Ford Transit Passenger Van and two 7-passenger Chevrolet Suburbans feature Starlink WiFi, Myers 6X ski racks, roof cargo space, and complimentary child car seats. No shared rides are ever offered.',
      ],
    },
    {
      heading: 'Published Snowmass Village Rates (All-Inclusive)',
      paragraphs: [
        'All published rates are per vehicle, one way, with no hidden service charge and no gratuity added. Holiday pricing may change seasonally.',
        'Published KAPA and DEN rates on the pricing page are listed for Aspen. Call 970-315-6111 for a Snowmass Village quote on Denver, Centennial, or Grand Junction pickups.',
      ],
      table: {
        headers: ['Snowmass Village Route', 'Approx. Distance and Time', 'Chevrolet Suburban (Up to 7)', 'Ford Transit Van (Up to 13)'],
        rows: [
          ['Aspen to/from Snowmass Village', 'About 8 mi, 15 to 20 min', '$150', 'Call for a quote'],
          ['ASE Airport to Snowmass Village', 'About 10 mi, 20 min', '$210', 'Call for a quote'],
          ['Eagle Airport (EGE) to/from Snowmass', 'About 70 mi, 1.5 hr', '$720', '$1,200'],
          ['Hourly Charter (4-Hour Minimum)', 'Aspen and Snowmass', '$150 / hr', '$240 / hr'],
          ['Denver (DEN), Centennial (KAPA), or Grand Junction (GJT) to Snowmass', 'Long-distance airport', 'Call for a quote', 'Call for a quote'],
        ],
      },
      links: [
        { href: '/pricing', label: 'Published rates' },
        { href: '/fleet', label: 'Fleet' },
        { href: '/ski-resort-transfers', label: 'Ski resort transfers' },
      ],
    },
    {
      heading: 'Snowmass Village Resorts, Condos, and Base Areas We Serve',
      paragraphs: [
        'Our local chauffeurs navigate Brush Creek Road, Snowmass Creek Divide, and snowy resort drop-off zones daily across Snowmass Village.',
      ],
      bullets: [
        'Snowmass Base Village and Limelight Snowmass',
        'Snowmass Mall and Treehouse Kids Adventure Center',
        'Viceroy Snowmass and Wildwood Snowmass',
        'Snowmass Club and surrounding golf communities',
        'Two Creeks and ski-in/ski-out private residences',
      ],
      links: [
        { href: '/service-areas/aspen', label: 'Aspen car service' },
        { href: '/service-areas/basalt', label: 'Private rides in Basalt, Colorado' },
        { href: '/weddings', label: 'Aspen wedding transportation' },
        { href: '/corporate', label: 'Corporate transportation' },
        { href: '/', label: 'Aspen limo service homepage' },
      ],
    },
    {
      heading: '2027 Aspen Airport (ASE) Closure Transfers to Snowmass Village',
      paragraphs: [
        'With ASE closed April 4 through November 19, 2027 for runway reconstruction, Snowmass visitors arriving via Eagle (EGE), Rifle (KRIL), Grand Junction (GJT), or Denver (DEN) can reserve direct private SUV or 13-passenger van service straight to their Snowmass hotel or condo.',
      ],
      links: [
        { href: '/aspen-airport-closure-2027', label: '2027 Aspen Airport Closure Guide' },
        { href: '/airport-transfers/eagle-ege-to-aspen', label: 'Eagle (EGE) to Aspen and Snowmass ($720 Suburban / $1,200 Transit)' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver (DEN) to Aspen corridor' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction (GJT) to Aspen corridor' },
      ],
    },
  ],
  faqs: [
    {
      question: 'How many passengers fit in your Aspen to Snowmass van?',
      answer:
        'Our private Ford Transit Passenger Van seats up to 13 passengers and includes Starlink WiFi, ski racks, roof cargo space, and complimentary child car seats. For smaller groups, our two Chevrolet Suburbans seat up to 7 passengers each.',
    },
    {
      question: 'How much is private transportation between Aspen and Snowmass Village?',
      answer:
        'Published all-inclusive Chevrolet Suburban rates are $150 one way between Aspen and Snowmass Village (about 8 miles, 15 minutes) and $210 from ASE Airport to Snowmass Village. Hourly charter (4-hour minimum) is $150/hr for a Suburban and $240/hr for the 13-passenger Ford Transit van. Call 970-315-6111 for a one-way Transit quote.',
    },
    {
      question: 'What are your rates from Eagle (EGE) or Denver (DEN) to Snowmass Village?',
      answer:
        'Published one-way Eagle (EGE) to Aspen or Snowmass rates are $720 in a Chevrolet Suburban and $1,200 in the 13-passenger Ford Transit van. For Denver (DEN), Grand Junction (GJT), or Centennial (KAPA) pickups to Snowmass Village, call 970-315-6111 for a Snowmass-specific quote.',
    },
    {
      question: 'Can your Snowmass van and SUVs carry skis, snowboards, and family luggage?',
      answer:
        'Yes. Both Chevrolet Suburbans and the 13-passenger Ford Transit Passenger Van are equipped with ski racks and roof cargo space, and child car seats and boosters are provided free of charge.',
    },
    {
      question: 'Which Snowmass Village hotels and neighborhoods do you serve?',
      answer:
        'We serve all Snowmass Village properties, including Snowmass Base Village, Snowmass Mall, Viceroy Snowmass, Wildwood Snowmass, Limelight Snowmass, Snowmass Club, Two Creeks, and private ski-in/ski-out residences.',
    },
    {
      question: 'How long is the drive between Aspen and Snowmass Village?',
      answer:
        'Under clear conditions, the drive between downtown Aspen and Snowmass Village is about 8 miles and takes 15 to 20 minutes via Highway 82 and Brush Creek Road. Winter snow and peak ski traffic can add time.',
    },
    {
      question: 'Are your Aspen and Snowmass van transfers private or shared?',
      answer: 'Every transfer is strictly private for your group only. No shared rides are offered.',
    },
  ],
  links: [
    { href: '/', label: 'Aspen limo service' },
    { href: '/service-areas/aspen', label: 'Aspen car service' },
    { href: '/service-areas/basalt', label: 'Basalt' },
    { href: '/ski-resort-transfers', label: 'Ski resort transfers' },
    { href: '/fleet', label: 'Fleet' },
    { href: '/pricing', label: 'Published rates' },
    { href: '/weddings', label: 'Wedding transportation' },
    { href: '/corporate', label: 'Corporate transportation' },
    ...AIRPORT_LINKS,
    { href: '/reservations', label: 'Reservations' },
  ],
  serviceJsonLd: serviceJsonLd({
    path: '/service-areas/snowmass-village',
    name: 'Snowmass Village Van Transportation and Private Car Service',
    serviceType: 'Private Van and Car Service',
    description:
      'Private 13-passenger Ford Transit van and Chevrolet Suburban transportation between Aspen and Snowmass Village, Base Village, ski condos, and regional airports (ASE, EGE, RIL, GJT, DEN).',
    areaServed: [
      { '@type': 'City', name: 'Snowmass Village' },
      { '@type': 'City', name: 'Aspen' },
      { '@type': 'Place', name: 'Snowmass Base Village' },
      { '@type': 'Place', name: 'Snowmass Mall' },
    ],
  }),
}

export const AAL_CORE_PAGES = [
  AAL_ASPEN_CAR_SERVICE,
  AAL_WEDDINGS,
  AAL_CORPORATE_PAGE,
  AAL_BASALT,
  AAL_SNOWMASS,
] as const

export function aalCorePageMetadata(page: AalCorePage) {
  const url = `${AAL_CORE_URL}${page.path}`
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: 'website' as const,
    },
  }
}
