import type { Metadata } from 'next'
import AalGuidePage from '@/components/alpenglow/AalGuidePage'
import { aalAirportServiceJsonLd } from '@/lib/aal-airport-closure-schema'
import { AAL_OG_IMAGE } from '@/lib/aal-vehicles'

const path = '/airport-transfers/eagle-ege-to-aspen'
const title = 'Eagle Airport (EGE) to Aspen Private Car Service | $720'
const h1 = 'Eagle County Regional Airport (EGE) to Aspen Private Car Service'
const description =
  'Private door-to-door car service from Eagle Airport (EGE) to Aspen & Snowmass. $720 Suburban, $1,200 Transit van. Skip the shared shuttle. 970-315-6111.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `https://aspenalpenglowlimousine.com${path}` },
  openGraph: { title, description, url: `https://aspenalpenglowlimousine.com${path}`, type: 'website', images: [AAL_OG_IMAGE] },
}

const faqs = [
  {
    question: 'How much is a private car from Eagle Airport (EGE) to Aspen or Snowmass?',
    answer:
      'A private Chevrolet Suburban (up to 7 passengers) is $720 one way between Eagle (EGE) and Aspen or Snowmass. The 13-passenger Ford Transit Passenger Van is $1,200 each way. Rates are all-inclusive with no service charge or gratuity added; holiday pricing may change seasonally.',
  },
  {
    question: 'How long is the drive from Eagle County Regional Airport to Aspen?',
    answer:
      'Eagle County Regional Airport in Gypsum is about 70 miles from Aspen via I-70 West and Highway 82, taking roughly 1 hour 30 minutes to 1 hour 40 minutes in normal conditions, or up to 2 hours in winter weather or heavy traffic.',
  },
  {
    question: 'Is Aspen Alpenglow a shared Eagle to Aspen shuttle?',
    answer:
      'No. Aspen Alpenglow Limousine provides private, door-to-door SUV and 13-passenger van transfers only. Unlike shared shuttles that run on fixed schedules and transfer passengers at the Brush Creek Intercept Lot, we take your group directly to your Aspen or Snowmass door.',
  },
  {
    question: 'Why is EGE the main commercial alternate during the 2027 Aspen airport closure?',
    answer:
      'ASE is closed from April 4, 2027 at 11:00 p.m. through November 19, 2027 at 7:00 p.m. for runway reconstruction. EGE is the closest open commercial airport, and both United Airlines and American Airlines have increased flights at EGE for the closure.',
  },
  {
    question: 'Do you pick up at the Signature Aviation FBO at Eagle Airport?',
    answer:
      'Yes. We provide private FBO pickups at Eagle (Signature Aviation), as well as Rifle (Atlantic Aviation), Grand Junction (West Star Aviation), Centennial, Buena Vista, Montrose, and Gunnison. Share your FBO and tail number when booking.',
  },
  {
    question: 'Are child seats and ski bags included on EGE transfers?',
    answer:
      'Yes. Child car seats and boosters are free, and every vehicle has ski racks and roof cargo space for ski bags, snowboards, golf clubs, and luggage at no extra charge.',
  },
  {
    question: 'What is your cancellation policy for Eagle Airport transfers?',
    answer:
      'General cancellations require 24 hours\' notice. Flight diversions to Denver or Grand Junction are handled with 2 hours\' notice and no Aspen cancellation penalty.',
  },
]

export default function EagleAirportTransferPage() {
  return (
    <AalGuidePage
      path={path}
      eyebrow="Eagle County Regional Airport, Gypsum"
      title={title}
      h1={h1}
      lede="Aspen Alpenglow Limousine provides private, door-to-door car service from Eagle County Regional Airport (EGE) in Gypsum to Aspen or Snowmass for $720 one way in a 7-passenger Chevrolet Suburban or $1,200 in a 13-passenger Ford Transit Passenger Van. Rates are all-inclusive with no gratuity added, offering a direct private alternative to shared shuttles during the 2027 ASE closure."
      facts={['SUV $720', 'Transit $1,200', 'About 70 miles', 'About 1.5 hours', 'EGE is in Gypsum']}
      callCta="Call 970-315-6111 to Book EGE to Aspen"
      bookCta={{ href: '/reservations', label: 'Book Online' }}
      closingCallCta="Call 970-315-6111 to Book Your EGE Transfer"
      extraJsonLd={[
        aalAirportServiceJsonLd({
          name: 'Eagle County Regional Airport (EGE) to Aspen Private Car Service',
          serviceType: 'Private Airport Transfer Service',
          path,
          areaServed: ['Gypsum', 'Aspen', 'Snowmass Village'],
          offers: [
            { name: 'Chevrolet Suburban (Up to 7 Passengers) One-Way EGE to Aspen or Snowmass', price: '720' },
            { name: 'Ford Transit Passenger Van (Up to 13 Passengers) One-Way EGE to Aspen or Snowmass', price: '1200' },
          ],
        }),
      ]}
      sections={[
        {
          heading: 'Published All-Inclusive Rates: Eagle (EGE) to Aspen and Snowmass',
          paragraphs: [
            'Rates are per vehicle, one way, and apply in either direction between EGE (Gypsum) and Aspen or Snowmass Village. No hidden service charges and no gratuity are added. Holiday pricing may change seasonally.',
          ],
          table: {
            headers: [
              'Vehicle',
              'Passenger Capacity',
              'EGE to Aspen or Snowmass',
              'Aspen or Snowmass to EGE',
              'Key Amenities',
            ],
            rows: [
              [
                'Chevrolet Suburban',
                'Up to 7 passengers',
                '$720',
                '$720',
                'Starlink WiFi, ski racks, roof cargo space, leather seating, free child seats',
              ],
              [
                'Ford Transit Passenger Van',
                'Up to 13 passengers',
                '$1,200',
                '$1,200',
                'Starlink WiFi, ski racks, roof cargo space, room for group luggage, free child seats',
              ],
            ],
          },
        },
        {
          heading: 'Private Car Service vs. the $69 Eagle to Aspen Shared Shuttle',
          paragraphs: [
            'During the Aspen/Pitkin County Airport (ASE) runway reconstruction closure from April 4, 2027 at 11:00 p.m. through November 19, 2027 at 7:00 p.m., United Airlines and American Airlines have expanded commercial flight service into Eagle County Regional Airport (source: Aspen/Pitkin County Airport, https://www.aspenairport.com/runway-reconstruction-faqs/).',
            'Travelers searching for an Eagle to Aspen shuttle have two distinct choices:',
          ],
          bullets: [
            'Shared Shuttle (Wildpath EGE Line): Priced at $69 per person each way on a fixed schedule of six daily trips to EGE and eight from EGE, stopping in Glenwood Springs and Basalt and ending at the Brush Creek Intercept Lot, where passengers transfer to an on-demand Valley Loop shuttle for final delivery. Includes one carry-on and one regular bag up to 50 pounds, with extra bags charged at $50 to $100 each (source: The Aspen Times, November 5, 2026, https://www.aspentimes.com/news/69-shuttle-to-run-from-eagle-during-aspens-2027-airport-closure/).',
            'Private Door-to-Door Car Service (Aspen Alpenglow Limousine): One flat all-inclusive rate per vehicle ($720 Suburban for up to 7 guests, $1,200 Ford Transit for up to 13 guests). Your chauffeur meets you at EGE arrivals or Signature Aviation FBO and drives directly to your hotel, residence, or chalet in Aspen or Snowmass with zero stops, zero vehicle transfers at Brush Creek, zero waiting for other flights, and no extra bag fees.',
          ],
        },
        {
          heading: 'Drive Time, Distance, and Route from EGE to Aspen',
          paragraphs: [
            'Distance and Drive Time: Eagle County Regional Airport is located in Gypsum, approximately 70 miles from Aspen. Typical drive time is 1 hour 30 minutes to 1 hour 40 minutes in clear conditions (source: Aspen Chamber of Commerce, https://aspenchamber.org/plan-trip/how-to/get-here/by-car).',
            'Highway Route: West on Interstate 70 through Glenwood Canyon to Exit 116 at Glenwood Springs, then south and east on Colorado Highway 82 through Carbondale and Basalt into Aspen or Snowmass Village. This corridor stays open year-round.',
            'Seasonal Notes: During winter snowstorms or peak afternoon Highway 82 commuter traffic, allow 1.5 to 2 hours (source: local route guides; AAL live FAQ). For summer and fall 2027 travel, the Colorado Transportation Commission delayed the I-70 Glenwood Canyon Phase 8 construction project from 2027 to 2028 to avoid overlapping the ASE closure (source: ColoradoBiz, November 4, 2026).',
          ],
        },
        {
          heading: 'Commercial Terminal and Private FBO Pickups at EGE',
          paragraphs: [
            'We serve both commercial airline arrivals at the EGE main terminal and private aviation passengers arriving at Signature Aviation FBO at Eagle County Regional Airport. For private jet pickups, provide your FBO name and tail number when booking. We also serve nearby Rifle Garfield County Airport (RIL) at Atlantic Aviation FBO. Call 970-315-6111 for a Rifle quote.',
          ],
        },
        {
          heading: 'What Is Included in Your EGE to Aspen Transfer',
          paragraphs: [],
          bullets: [
            'All-inclusive published rates: No hidden service charges and no gratuity added.',
            'Real-time flight tracking: Your chauffeur tracks your flight and adjusts automatically for delays or early arrivals.',
            'Meet-and-greet at arrivals: Personal greeting with a name sign and full luggage handling.',
            '30 minutes of complimentary airport wait time: Included on all airport arrivals (15 minutes on return pickups from Aspen or Snowmass).',
            'Mountain-ready private vehicles: Chevrolet Suburban (up to 7 passengers) and Ford Transit Passenger Van (up to 13 passengers) with Starlink WiFi, ski racks, roof cargo space, leather seating, climate control, complimentary bottled water, and phone chargers.',
            'Free child car seats and boosters: Tell us the ages when booking.',
            'Pets welcome: Pets may travel with a cleaning fee.',
            '24/7 dispatch since 2012: Local Roaring Fork Valley chauffeurs operating under Colorado PUC permit LL-04725. Corporate charge accounts billed monthly. General cancellations require 24 hours\' notice.',
          ],
        },
      ]}
      faqs={faqs}
      links={[
        { href: '/aspen-airport-closure-2027', label: 'Aspen Airport Closure 2027' },
        { href: '/airport-transfers/aspen-to-eagle-ege', label: 'Aspen to Eagle Airport (EGE)' },
        { href: '/airport-transfers/denver-den-to-aspen', label: 'Denver Airport (DEN) to Aspen' },
        { href: '/airport-transfers/grand-junction-gjt-to-aspen', label: 'Grand Junction Airport (GJT) to Aspen' },
        { href: '/airport-transfers', label: 'All airport transfers' },
        { href: '/pricing', label: 'Published rates' },
        { href: '/fleet', label: 'Fleet' },
        { href: '/reservations', label: 'Reservations' },
        { href: '/service-areas/eagle-vail', label: 'Eagle and Vail service area' },
        { href: '/blog/booking-the-eagle-county-airport-transfer', label: 'Booking the Eagle County airport transfer' },
        { href: '/blog/eagle-vail-rifle-airport-transfers-during-aspen-closure', label: 'Eagle, Vail, and Rifle transfers during the Aspen closure' },
      ]}
    />
  )
}
