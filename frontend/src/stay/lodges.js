// Content for each pitch website. One entry per lodge; the template reads everything from here.
// "sample" is the fictional lodge used to review the template itself.
import { REAL } from './lodges.real'
import { REAL2 } from './lodges.real2'
import { REAL3 } from './lodges.real3'
import { REAL4 } from './lodges.real4'
const P = '/site/'

const ALL = {
  sample: {
    slug: 'sample',
    name: 'The Papyrus House',
    short: 'Papyrus',
    monogram: 'P',
    kicker: 'Boutique guest house · Entebbe',
    headline: ['Wake up to', 'Lake Victoria', 'light.'], // middle line is set in italics
    intro: 'A small, calm guest house ten minutes from Entebbe International Airport, with garden rooms, a lakeside terrace and breakfast cooked to order.',
    place: 'Plot 12 Lugard Avenue, Entebbe, Uganda',
    mapQuery: 'Lugard Avenue, Entebbe, Uganda',
    phone: '+256 700 123 456',
    whatsapp: '256700123456',
    email: 'stay@papyrushouse.example',
    rating: 4.7,
    reviews: 128,
    checkIn: '2:00 pm',
    checkOut: '11:00 am',
    palette: { ink: '16 33 38', paper: '247 242 233', sand: '233 223 204', lake: '18 78 89', accent: '217 119 79', glow: '242 196 120' },
    hero: [P + 'deck.jpg', P + 'lodge.jpg', P + 'honeymoon.jpg'],
    // Layered hero + sunrise scroll scene, generated with kie.ai for the template (placeholders).
    layers: { plate: '/stay/papyrus/hero.webp', plateMobile: '/stay/papyrus/hero-m.webp', fore: '/stay/papyrus/papyrus.webp' },
    wake: {
      frames: 61, framesDesktop: '/stay/papyrus/wake-d/', framesMobile: '/stay/papyrus/wake-m/', poster: '/stay/papyrus/wake-poster.webp',
      from: '5:52', to: '6:31',
      lines: [[-1, .28, 'Before Entebbe wakes,'], [.28, .52, 'the lake turns gold.'], [.52, .74, 'Breakfast is on the terrace.']],
    },
    story: {
      title: ['Small on purpose,', 'generous by nature.'],
      text: 'We keep only ten rooms so we can remember your name, your coffee and your flight time. Most guests arrive tired from a long journey; they leave rested, well fed and already planning to come back.',
      img: P + 'lodge.jpg',
      img2: P + 'food-rice.jpg',
    },
    stats: [[4.7, 'Guest rating', 1], [10, 'Minutes to the airport', 0], [24, 'Hour front desk', 0]],
    amenities: ['Free breakfast', 'Free Wi-Fi', 'Airport pick-up', 'Lakeside terrace', 'Secure parking', 'Restaurant & bar', 'Hot showers', 'Daily housekeeping', 'Garden', 'Laundry'],
    rooms: [
      { type: 'Standard Double', count: 4, ugx: 150000, capacity: 2, beds: '1 double bed', size: '22 m²', photos: [P + 'standard-double.jpg', P + 'cabin.jpg'], blurb: 'A bright, quiet room with a comfortable double bed, a work desk and a hot shower. Perfect before or after a flight.', perks: ['Breakfast included', 'Free Wi-Fi', 'Work desk'] },
      { type: 'Twin Room', count: 2, ugx: 170000, capacity: 2, beds: '2 single beds', size: '24 m²', photos: [P + 'standard-twin.jpg', P + 'deluxe-twin.jpg'], blurb: 'Two single beds for friends, colleagues or a parent and child travelling together.', perks: ['Breakfast included', 'Free Wi-Fi', 'Garden view'] },
      { type: 'Deluxe King', count: 3, ugx: 220000, capacity: 2, beds: '1 king bed', size: '30 m²', photos: [P + 'deluxe-double.jpg', P + 'executive.jpg'], blurb: 'Our most asked-for room: a king bed, a sitting corner and doors that open onto the garden.', perks: ['Breakfast included', 'Garden terrace', 'Smart TV'] },
      { type: 'Family Suite', count: 1, ugx: 320000, capacity: 4, beds: '1 king + 2 singles', size: '45 m²', photos: [P + 'family.jpg', P + 'canopy.jpg'], blurb: 'Space for the whole family, with a separate sleeping area for the children and a lounge.', perks: ['Sleeps 4', 'Lounge area', 'Breakfast included'] },
    ],
    nearby: [
      ['Entebbe International Airport', '10 min drive'],
      ['Entebbe Botanical Gardens', '5 min drive'],
      ['Uganda Wildlife Education Centre', '7 min drive'],
      ['Lido Beach, Lake Victoria', '8 min drive'],
      ['Mabamba Swamp (shoebill)', 'About 1 hour'],
      ['Kampala city centre', 'About 50 min'],
    ],
    experiences: [
      { title: 'Shoebill boat trip at Mabamba', img: P + 'safari.jpg', text: 'A canoe through the papyrus to find the shoebill, one of Africa’s rarest birds.', time: 'Half day' },
      { title: 'Botanical Gardens walk', img: P + 'hero.jpg', text: 'Century-old trees, colobus monkeys and quiet paths right down to the lake shore.', time: '2 hours' },
      { title: 'Sunset on Lake Victoria', img: P + 'deck.jpg', text: 'Cold drinks, a warm breeze and the sun dropping into the largest lake in Africa.', time: 'Evenings' },
      { title: 'Ngamba Island chimpanzees', img: P + 'gorilla.jpg', text: 'A boat across the lake to the chimpanzee sanctuary, with a feeding you watch from the platform.', time: 'Full day' },
      { title: 'Wildlife Education Centre', img: P + 'giraffe.jpg', text: 'Rescued lions, rhinos and giraffes on the lake shore, five minutes from the house.', time: '3 hours' },
      { title: 'Airport pick-up, day or night', img: P + 'lodge.jpg', text: 'We track your flight and meet you at arrivals with your name on a board.', time: 'On request' },
    ],
    gallery: [
      [P + 'deck.jpg', 'Lakeside terrace'], [P + 'deluxe-double.jpg', 'Deluxe King'], [P + 'food-grill.jpg', 'From our kitchen'],
      [P + 'lodge.jpg', 'Garden and pool'], [P + 'standard-double.jpg', 'Standard Double'], [P + 'food-rice.jpg', 'Pilau and plantain'],
      [P + 'family.jpg', 'Family Suite'], [P + 'executive.jpg', 'Sitting corner'], [P + 'honeymoon.jpg', 'Morning view'],
    ],
    quotes: [
      ['Clean, quiet and so close to the airport. They picked us up at 2 am and breakfast was ready when we woke up.', 'Sarah M.', 'Stayed 2 nights'],
      ['Booked on the website, paid the deposit with MTN MoMo and got my confirmation in a minute. Easy.', 'Brian K.', 'Business trip'],
      ['The staff made our family feel at home. The garden is lovely and the food is excellent.', 'The Ochieng family', 'Family Suite'],
    ],
    faqs: [
      ['How do I pay the deposit?', 'Choose MTN Mobile Money, Airtel Money or a Visa/Mastercard card when you book. You can pay a 30% deposit now and the rest when you arrive, or pay in full.'],
      ['Is breakfast included?', 'Yes. Every room includes a cooked breakfast for the guests on the booking.'],
      ['Do you offer airport pick-up?', 'Yes, day or night. Add it as a special request when you book, or message us on WhatsApp with your flight number.'],
      ['What is your cancellation policy?', 'Free cancellation up to 48 hours before arrival. After that the deposit covers the first night.'],
    ],
    placeholderPhotos: true,
  },
}

// A single-lodge build (one Vercel project per lodge) sets VITE_ONLY_LODGE to that slug.
const ONLY = import.meta.env.VITE_ONLY_LODGE
const merged = { ...ALL, ...REAL, ...REAL2, ...REAL3, ...REAL4 }
export const LODGES = ONLY && merged[ONLY] ? { [ONLY]: merged[ONLY] } : merged
export const ONLY_SLUG = ONLY && merged[ONLY] ? ONLY : null
