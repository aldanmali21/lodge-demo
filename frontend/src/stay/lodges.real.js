// Ten Entebbe lodges without a website of their own. Details come from their public Google Maps listings (27 Nov 2026).
// PRIVATE PITCH PREVIEWS: photos are placeholders, rates are indicative (Maps / booking-site rates, tax-inclusive), reviews are short real Google reviews.
import { PH } from './photos'

const ph = (key, i, w = 1600) => `https://lh3.googleusercontent.com/${PH[key][i]}=w${w}`
const P = (key) => (...idx) => idx.map(i => ph(key, i))
const KIT = 'A reserved room is confirmed with a 30% deposit, and the rest is paid on arrival. Rates shown are indicative and change with the season.'

const AIR = ['Entebbe International Airport', 'About 10 min drive']
const BOT = ['Entebbe Botanical Gardens', 'About 10 min drive']
const UWEC = ['Uganda Wildlife Education Centre', 'About 10 min drive']
const MAB = ['Mabamba Swamp (shoebill)', 'About 1 hour']
const KLA = ['Kampala city centre', 'About 50 min']

const faqs = (breakfast = true) => [
  ['How do I pay the deposit?', 'Choose MTN Mobile Money, Airtel Money or a Visa/Mastercard card when you book. You can pay a 30% deposit now and the rest when you arrive, or pay in full.'],
  breakfast ? ['Is breakfast included?', 'Breakfast is listed with the rooms on the booking sites. Confirm any extras with the front desk.'] : ['Can I get meals?', 'Yes. Ask the front desk about meals and drinks during your stay.'],
  ['Do you offer airport pick-up?', 'Add it as a special request when you book, or message us on WhatsApp with your flight number.'],
  ['What is your cancellation policy?', 'Free cancellation up to 48 hours before arrival. After that the deposit covers the first night.'],
]

const exp = (items, imgs) => items.map(([title, text, time], k) => ({ title, text, time, img: imgs[k % imgs.length] }))
const EXPS = {
  shoebill: ['Shoebill trip at Mabamba', 'A canoe through the papyrus to look for the shoebill, one of Africa’s rarest birds.', 'Half day'],
  botanic: ['Botanical Gardens walk', 'Old trees, colobus monkeys and quiet paths down to the lake shore.', '2 hours'],
  uwec: ['Wildlife Education Centre', 'Rescued lions, rhinos and giraffes on the lake shore, a short drive away.', '3 hours'],
  ngamba: ['Ngamba Island chimpanzees', 'A boat across the lake to the chimpanzee sanctuary.', 'Full day'],
  sunset: ['Sunset over Lake Victoria', 'A cold drink and the sun going down over the largest lake in Africa.', 'Evenings'],
  lido: ['An afternoon at the beach', 'Sand, music and grilled fish on the lake shore at Entebbe.', 'Afternoon'],
  golf: ['Entebbe Golf Course', 'A round beside the lake, with monitor lizards watching from the rough.', 'Half day'],
  pickup: ['Airport pick-up', 'Tell us your flight and we meet you at arrivals.', 'On request'],
}

const base = { checkIn: '2:00 pm', checkOut: '11:00 am', placeholderPhotos: true, quotesReal: true }

export const REAL = {
  'precious-accommodation-restaurant': (() => { const p = P('precious'); const g = p(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13); return {
    ...base, slug: 'precious-accommodation-restaurant', name: 'Precious Accommodation & Restaurant', short: 'Precious', monogram: 'P',
    kicker: 'Guest house & restaurant · Entebbe',
    headline: ['Cottages in a', 'quiet garden,', 'by the Botanic Gardens.'],
    intro: 'Thatched cottages, a pool, a restaurant and an airport shuttle, across the road from the Entebbe Botanical Gardens.',
    place: 'Berkeley Rd, Manyago, Entebbe, Uganda', mapQuery: 'Precious Accomodation & Restaurant, Berkeley Rd, Entebbe',
    phone: '+256 778 303681', whatsapp: '256778303681', rating: 4.5, reviews: 121,
    palette: { ink: '28 40 30', paper: '247 244 234', sand: '232 226 205', lake: '46 90 62', accent: '196 98 58', glow: '240 200 120' },
    hero: p(0, 3, 4, 1),
    story: { title: ['A garden stay', 'with a kitchen of its own.'], text: 'Precious is a guest house of cottages and gardens with its own restaurant. Guests say it is quiet, clean and that the staff go out of their way, and the shuttle meets you after the long flight.', img: ph('precious', 1), img2: ph('precious', 9) },
    stats: [[4.5, 'Google rating', 1], [121, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Free Wi-Fi', 'Airport shuttle', 'Swimming pool', 'Restaurant', 'Free parking', 'Kid-friendly', 'Fitness centre', 'Gardens'],
    rooms: [
      { type: 'Garden Cottage', count: 6, ugx: 330000, capacity: 2, beds: '1 double bed', photos: p(5, 6, 0), blurb: 'A private cottage in the gardens with a comfortable bed, a hot shower and a quiet porch.', perks: ['Breakfast included', 'Free Wi-Fi', 'Garden setting'] },
      { type: 'Twin Room', count: 4, ugx: 330000, capacity: 2, beds: '2 single beds', photos: p(7, 8), blurb: 'Two beds for friends, colleagues or a parent travelling with a child.', perks: ['Breakfast included', 'Free Wi-Fi', 'Free parking'] },
      { type: 'Family Cottage', count: 2, ugx: 480000, capacity: 4, beds: '1 double + 2 singles', photos: p(4, 3, 8), blurb: 'More space for the family, in a two-storey cottage close to the pool.', perks: ['Sleeps 4', 'Breakfast included', 'Kid-friendly'] },
    ],
    nearby: [['Entebbe Botanical Gardens', 'Across the road'], AIR, UWEC, ['Lake Victoria shore', 'About 5 min drive'], MAB, KLA],
    experiences: exp([EXPS.botanic, EXPS.shoebill, EXPS.uwec, EXPS.ngamba, EXPS.sunset], p(1, 2, 9, 10, 13)),
    gallery: [[g[0], 'The cottages'], [g[1], 'Garden'], [g[11], 'Lounge'], [g[3], 'Thatched cottage'], [g[5], 'Bedroom'], [g[9], 'From the kitchen'], [g[13], 'Dining'], [g[4], 'Two-storey cottage'], [g[10], 'Fresh plates']],
    quotes: [['Great place to spend your stay in Entebbe. It is quiet, clean and the staff are extremely helpful and friendly.', 'Andrea Q.', 'Google review'], ['The staff here are super friendly and helpful. The included shuttle service was much appreciated after our long haul flight.', 'A guest', 'Tripadvisor review']],
    faqs: faqs(),
  } })(),

  'cottage-gardens-entebbe': (() => { const p = P('cottage'); return {
    ...base, slug: 'cottage-gardens-entebbe', name: 'Cottage Gardens Entebbe', short: 'Cottage Gardens', monogram: 'C',
    kicker: 'Garden guest house · Entebbe',
    headline: ['A cottage in', 'the garden,', 'a short walk from the lake.'],
    intro: 'A calm garden guest house on Cemetery Lane with a courtyard, lawns, a balcony view and breakfast to start the day.',
    place: 'Plot 5 Cemetery Lane, Entebbe, Uganda', mapQuery: 'Cottage gardens Entebbe, Plot 5 Cemetery Lane, Entebbe',
    phone: '+256 702 231216', whatsapp: '256702231216', rating: 4.0, reviews: 26,
    palette: { ink: '40 30 28', paper: '250 243 236', sand: '238 226 212', lake: '108 62 52', accent: '201 138 62', glow: '236 196 130' },
    hero: p(0, 1, 5, 3),
    story: { title: ['Quiet by design,', 'green all around.'], text: 'Cottage Gardens is a small property of cottages around a courtyard and garden lawns. It is a calm base for a first night after the flight or a longer stay in Entebbe.', img: ph('cottage', 2), img2: ph('cottage', 10) },
    stats: [[4.0, 'Google rating', 1], [26, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Garden lawns', 'Courtyard', 'Balcony views', 'Daily housekeeping', 'Secure grounds', 'Hot showers'],
    rooms: [
      { type: 'Garden Cottage', count: 4, ugx: 220000, capacity: 2, beds: '1 double bed', photos: p(0, 7, 8), blurb: 'Your own cottage in the garden with a comfortable bed and a hot shower.', perks: ['Breakfast included', 'Garden setting'] },
      { type: 'Balcony Room', count: 3, ugx: 240000, capacity: 2, beds: '1 double bed', photos: p(5, 9), blurb: 'A room with a balcony looking over the garden and rooftops towards the lake.', perks: ['Breakfast included', 'Balcony'] },
      { type: 'Twin Room', count: 2, ugx: 230000, capacity: 2, beds: '2 single beds', photos: p(8, 7), blurb: 'Two beds for friends or colleagues, with the same garden quiet.', perks: ['Breakfast included', 'Courtyard'] },
    ],
    nearby: [AIR, BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, MAB, KLA],
    experiences: exp([EXPS.botanic, EXPS.sunset, EXPS.uwec, EXPS.shoebill], p(3, 4, 2, 5)),
    gallery: [[ph('cottage', 0), 'The cottage'], [ph('cottage', 3), 'Garden'], [ph('cottage', 7), 'Room'], [ph('cottage', 2), 'Courtyard'], [ph('cottage', 10), 'Breakfast'], [ph('cottage', 5), 'Balcony view'], [ph('cottage', 4), 'Lawn'], [ph('cottage', 9), 'Bedroom'], [ph('cottage', 6), 'Entrance']],
    quotes: [], faqs: faqs(),
  } })(),

  'victoria-breeze-suites': (() => { const p = P('breeze'); return {
    ...base, slug: 'victoria-breeze-suites', name: 'Victoria Breeze Suites', short: 'Victoria Breeze', monogram: 'V', checkOut: '10:00 am',
    kicker: 'Serviced suites · Entebbe',
    headline: ['Suites with a', 'lake breeze,', 'and a sunset to match.'],
    intro: 'Serviced suites on Serunkuma Road with lake views, a lawn, a kitchen and space to spread out, for a night or a month.',
    place: 'Serunkuma Road, Kiwafu, Entebbe, Uganda', mapQuery: 'Victoria Breeze Suites, Serunkuma Road, Entebbe',
    phone: '+256 784 016385', whatsapp: '256784016385', rating: 4.1, reviews: 14,
    palette: { ink: '14 36 52', paper: '244 248 249', sand: '222 232 235', lake: '20 96 130', accent: '236 120 90', glow: '250 206 150' },
    hero: p(2, 3, 0, 6),
    story: { title: ['Room to live,', 'a view to remember.'], text: 'Guests mention the size of the rooms, the friendly staff and how clean it is. These are suites with a kitchen and living area, so a short trip feels like home and a long one is easy.', img: ph('breeze', 2), img2: ph('breeze', 8) },
    stats: [[4.1, 'Google rating', 1], [14, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Lake views', 'Kitchen', 'Living area', 'Balcony', 'Lawn', 'Parking', 'Daily housekeeping'],
    rooms: [
      { type: 'Lake View Suite', count: 4, ugx: 260000, capacity: 2, beds: '1 king bed', photos: p(4, 5, 2), blurb: 'A spacious suite with a balcony and a view over the lake side of Entebbe.', perks: ['Breakfast included', 'Balcony', 'Living area'] },
      { type: 'Two-Bedroom Suite', count: 3, ugx: 420000, capacity: 4, beds: '2 bedrooms', photos: p(8, 9, 4), blurb: 'Two bedrooms, a living room and a kitchen for families or colleagues.', perks: ['Sleeps 4', 'Kitchen', 'Breakfast included'] },
    ],
    nearby: [AIR, BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, MAB, KLA],
    experiences: exp([EXPS.sunset, EXPS.botanic, EXPS.uwec, EXPS.shoebill], p(3, 2, 6, 5)),
    gallery: [[ph('breeze', 0), 'The building'], [ph('breeze', 2), 'Lake view'], [ph('breeze', 3), 'Sunset'], [ph('breeze', 4), 'Bedroom'], [ph('breeze', 5), 'Balcony'], [ph('breeze', 6), 'Lawn'], [ph('breeze', 8), 'Living area'], [ph('breeze', 7), 'Kitchen'], [ph('breeze', 9), 'Lounge']],
    quotes: [], faqs: faqs(),
  } })(),

  'paramount-boutique-hotel': (() => { const p = P('paramount'); return {
    ...base, slug: 'paramount-boutique-hotel', name: 'Paramount Boutique Hotel', short: 'Paramount', monogram: 'P', checkOut: '10:00 am',
    kicker: 'Boutique hotel · Entebbe',
    headline: ['Four minutes from', 'the runway,', 'a world away.'],
    intro: 'A boutique hotel in Kitoro with cosy, spacious rooms, good meals and an airport that is only minutes away.',
    place: '3F36+XR8, Kitoro, Entebbe, Uganda', mapQuery: 'Paramount Boutique Hotel, Entebbe',
    phone: '+256 785 449587', whatsapp: '256785449587', rating: 5.0, reviews: 7,
    palette: { ink: '24 22 34', paper: '246 243 240', sand: '230 224 218', lake: '62 52 102', accent: '200 150 70', glow: '242 210 140' },
    hero: p(0, 1, 2, 3),
    story: { title: ['Close to the airport,', 'made for resting.'], text: 'Recent guests describe cosy, beautiful rooms, kind staff and meals worth coming back for. It is a quick, comfortable stop before or after a flight, at a fair price.', img: ph('paramount', 0), img2: ph('paramount', 3) },
    stats: [[5.0, 'Google rating', 1], [7, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Close to the airport', 'Restaurant', 'Cosy rooms', 'En-suite bathrooms', 'Daily housekeeping'],
    rooms: [
      { type: 'Double Room', count: 6, ugx: 340000, capacity: 2, beds: '1 double bed', photos: p(2, 3), blurb: 'A spacious, quiet room with a comfortable double bed and a private bathroom.', perks: ['Breakfast included', 'En-suite'] },
      { type: 'Twin Room', count: 4, ugx: 340000, capacity: 2, beds: '2 single beds', photos: p(1, 6), blurb: 'Two beds for friends or colleagues, with the same calm and the same service.', perks: ['Breakfast included', 'En-suite'] },
    ],
    nearby: [['Entebbe International Airport', 'About 4 min drive'], BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, MAB, KLA],
    experiences: exp([EXPS.botanic, EXPS.sunset, EXPS.uwec, EXPS.shoebill], p(0, 4, 1, 5)),
    gallery: [[ph('paramount', 0), 'The hotel'], [ph('paramount', 1), 'Twin room'], [ph('paramount', 2), 'Double room'], [ph('paramount', 3), 'Double room'], [ph('paramount', 4), 'Corridor'], [ph('paramount', 6), 'Bathroom']],
    quotes: [['Spacious rooms, close to airport for a quick stay, pretty affordable and great ambience. Highly recommend!!', 'Rena K.', 'Google review'], ['Clean and affordable rooms. The meals too were to die for.', 'Collin A.', 'Google review'], ['The rooms are cozy and beautiful and everyone was so kind and helpful.', 'Golda A.', 'Google review']],
    faqs: faqs(),
  } })(),

  'aerovisita-boutique-hotel': (() => { const p = P('aerovisita'); return {
    ...base, slug: 'aerovisita-boutique-hotel', name: 'Aerovisita Boutique Hotel', short: 'Aerovisita', monogram: 'A', checkOut: '12:00 pm',
    kicker: 'Boutique hotel · Entebbe',
    headline: ['Wake to', 'Lake Victoria', 'from your room.'],
    intro: 'A boutique hotel on Uringi Crescent with lake views, a terrace and a garden, close to the airport.',
    place: '62 Uringi Cres Rd, Kiwafu, Entebbe, Uganda', mapQuery: 'Aerovisita Boutique Hotel, Uringi Cres Rd, Entebbe',
    phone: '+256 749 284764', whatsapp: '256749284764', rating: 4.9, reviews: 7,
    palette: { ink: '14 30 44', paper: '246 247 244', sand: '226 230 222', lake: '14 88 108', accent: '232 160 60', glow: '248 214 140' },
    hero: p(2, 3, 0, 1),
    story: { title: ['The view is', 'the headline.'], text: 'Guests talk about fast check-in, warm staff, spotless rooms and the view of Lake Victoria. The hotel sits up on the hill, quiet, and close enough to the airport to be easy.', img: ph('aerovisita', 2), img2: ph('aerovisita', 5) },
    stats: [[4.9, 'Google rating', 1], [7, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Free Wi-Fi', 'Lake views', 'Terrace', 'Garden', 'Close to the airport', 'Daily housekeeping'],
    rooms: [
      { type: 'Lake View Room', count: 6, ugx: 175000, capacity: 2, beds: '1 double bed', photos: p(5, 6, 2), blurb: 'A spotless, spacious room with a bed that guests rave about and a view of the lake.', perks: ['Breakfast included', 'Free Wi-Fi', 'Lake view'] },
      { type: 'Twin Room', count: 4, ugx: 190000, capacity: 2, beds: '2 single beds', photos: p(7, 8), blurb: 'Two beds for friends or colleagues, with the same quiet and the same view from the terrace.', perks: ['Breakfast included', 'Free Wi-Fi'] },
    ],
    nearby: [AIR, BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, MAB, KLA],
    experiences: exp([EXPS.sunset, EXPS.botanic, EXPS.uwec, EXPS.shoebill], p(2, 4, 3, 1)),
    gallery: [[ph('aerovisita', 0), 'The hotel'], [ph('aerovisita', 2), 'Lake view'], [ph('aerovisita', 1), 'Terrace'], [ph('aerovisita', 5), 'Bedroom'], [ph('aerovisita', 4), 'Garden'], [ph('aerovisita', 3), 'Lake view'], [ph('aerovisita', 6), 'Room'], [ph('aerovisita', 7), 'Room'], [ph('aerovisita', 8), 'Room']],
    quotes: [['My room was spotless clean, spacious and had a beautiful view of Lake Victoria.', 'Alex D.', 'Google review'], ['The place is so cool and quiet. It has a great view.', 'Deborah K.', 'Google review']],
    faqs: faqs(),
  } })(),

  'engo-house': (() => { const p = P('engo'); return {
    ...base, slug: 'engo-house', name: 'Engo House', short: 'Engo House', monogram: 'E',
    kicker: 'Guest house · Entebbe',
    headline: ['A house with', 'a fire pit,', 'and room for you.'],
    intro: 'A warm guest house on Church Road with a courtyard, a mural lounge and a fire pit for evenings under the stars.',
    place: 'Plot 39 Church Rd, Entebbe, Uganda', mapQuery: 'Engo House, Plot 39 Church Rd, Entebbe',
    phone: '+256 755 290112', whatsapp: '256755290112', rating: 5.0, reviews: 6,
    palette: { ink: '36 24 20', paper: '248 241 232', sand: '234 220 202', lake: '128 54 38', accent: '214 126 50', glow: '244 200 120' },
    hero: p(0, 3, 1, 4),
    story: { title: ['Home, with', 'someone to cook.'], text: 'Engo House feels like a home: a courtyard, a lounge with a painted mural and a fire pit for the evenings. It is rated 5.0 on Google and sits in a quiet part of Entebbe.', img: ph('engo', 1), img2: ph('engo', 7) },
    stats: [[5.0, 'Google rating', 1], [6, 'Google reviews', 0]],
    amenities: ['Fire pit', 'Courtyard', 'Mural lounge', 'Quiet street', 'Secure grounds', 'Daily housekeeping'],
    rooms: [
      { type: 'Double Room', count: 5, ugx: 205000, capacity: 2, beds: '1 double bed', photos: p(5, 1), blurb: 'A comfortable room in the main house, with a hot shower and a quiet courtyard outside.', perks: ['Courtyard', 'Hot shower'] },
      { type: 'Twin Room', count: 3, ugx: 205000, capacity: 2, beds: '2 single beds', photos: p(2, 5), blurb: 'Two beds for friends or colleagues, with the lounge and fire pit just outside.', perks: ['Lounge access', 'Hot shower'] },
    ],
    nearby: [AIR, BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, MAB, KLA],
    experiences: exp([EXPS.sunset, EXPS.botanic, EXPS.uwec, EXPS.shoebill], p(7, 8, 3, 4)),
    gallery: [[ph('engo', 0), 'The front at dusk'], [ph('engo', 1), 'The house'], [ph('engo', 3), 'The lodge at night'], [ph('engo', 4), 'Courtyard'], [ph('engo', 5), 'Room'], [ph('engo', 6), 'Mural lounge'], [ph('engo', 7), 'Fire pit'], [ph('engo', 8), 'Evenings'], [ph('engo', 2), 'The house']],
    quotes: [], faqs: faqs(false),
  } })(),

  'hotel-fire-and-ice': (() => { const p = P('fireice'); return {
    ...base, slug: 'hotel-fire-and-ice', name: 'Hotel Fire and Ice', short: 'Fire & Ice', monogram: 'F', checkIn: '2:00 pm',
    kicker: 'Hotel · Katabi, Entebbe',
    headline: ['Fire and ice,', 'pool, spa', 'and a round of golf.'],
    intro: 'A hotel in Katabi with a pool, a restaurant, a bar and a spa, close to the Entebbe golf course and the airport.',
    place: 'Kayunga Rd, Katabi, Entebbe, Uganda', mapQuery: 'Hotel Fire and Ice, Kayunga Rd, Katabi, Entebbe',
    phone: '+256 752 284099', whatsapp: '256752284099', rating: 3.7, reviews: 394,
    palette: { ink: '20 22 34', paper: '245 245 247', sand: '226 228 236', lake: '30 74 120', accent: '230 88 60', glow: '250 190 120' },
    hero: p(0, 1, 2, 7),
    story: { title: ['More than a bed', 'near the airport.'], text: 'Fire and Ice is a full hotel: pool, restaurant, bar, spa, laundry and room service, with free Wi-Fi and parking. Nearly 400 guests have reviewed it on Google.', img: ph('fireice', 0), img2: ph('fireice', 7) },
    stats: [[3.7, 'Google rating', 1], [394, 'Google reviews', 0]],
    amenities: ['Swimming pool', 'Restaurant', 'Bar', 'Spa', 'Free Wi-Fi', 'Free parking', 'Air-conditioned', 'Room service', 'Laundry', 'Golf nearby'],
    rooms: [
      { type: 'Standard Room', count: 10, ugx: 200000, capacity: 2, beds: '1 double bed', photos: p(3, 4, 6), blurb: 'An air-conditioned room with a comfortable bed, Wi-Fi and room service.', perks: ['Air-conditioned', 'Free Wi-Fi', 'Room service'] },
      { type: 'Twin Room', count: 6, ugx: 220000, capacity: 2, beds: '2 single beds', photos: p(5, 9), blurb: 'Two beds for friends or colleagues, with the pool a short walk away.', perks: ['Air-conditioned', 'Free parking', 'Pool access'] },
      { type: 'Suite', count: 2, ugx: 350000, capacity: 3, beds: '1 king bed + sofa bed', photos: p(10, 8), blurb: 'More space, a sitting area and the best room in the house.', perks: ['Sitting area', 'Air-conditioned', 'Room service'] },
    ],
    nearby: [AIR, ['Entebbe Golf Course', 'About 10 min drive'], BOT, UWEC, MAB, KLA],
    experiences: exp([EXPS.golf, EXPS.sunset, EXPS.botanic, EXPS.shoebill], p(7, 8, 9, 2)),
    gallery: [[ph('fireice', 0), 'The hotel'], [ph('fireice', 1), 'Exterior'], [ph('fireice', 3), 'Room'], [ph('fireice', 4), 'Room'], [ph('fireice', 7), 'Garden'], [ph('fireice', 9), 'Sitting area'], [ph('fireice', 10), 'Suite'], [ph('fireice', 5), 'Room'], [ph('fireice', 8), 'Poolside']],
    quotes: [], faqs: faqs(false),
  } })(),

  'grand-lake-resort-hotel': (() => { const p = P('grandlake'); return {
    ...base, slug: 'grand-lake-resort-hotel', name: 'Grand Lake Resort Hotel', short: 'Grand Lake', monogram: 'G',
    kicker: 'Lakeside hotel · Entebbe',
    headline: ['Right beside', 'Lake Victoria,', 'with a view to prove it.'],
    intro: 'A lakeside hotel on Kintu Road with a terrace, palms, a lake beach and meals including authentic Chinese food.',
    place: '8 Kintu Rd, Manyago, Entebbe, Uganda', mapQuery: 'Grand Lake Resort Hotel, 8 Kintu Rd, Entebbe',
    phone: '+256 771 188888', whatsapp: '256771188888', rating: 5.0, reviews: 10,
    palette: { ink: '12 32 46', paper: '244 247 246', sand: '222 232 228', lake: '18 100 112', accent: '214 170 70', glow: '244 214 140' },
    hero: p(0, 1, 2, 9),
    story: { title: ['The lake', 'is the neighbour.'], text: 'Grand Lake sits right beside Lake Victoria. Guests call the lake view stunning, the service exceptional and the food, including authentic Chinese dishes, delicious.', img: ph('grandlake', 9), img2: ph('grandlake', 7) },
    stats: [[5.0, 'Google rating', 1], [10, 'Google reviews', 0]],
    amenities: ['Free breakfast', 'Free Wi-Fi', 'Lakefront', 'Terrace', 'Chinese & local cuisine', 'Flower garden', 'Beach', 'Reception 24h'],
    rooms: [
      { type: 'Lake View Room', count: 8, ugx: 330000, capacity: 2, beds: '1 double bed', photos: p(5, 8, 0), blurb: 'A room with a balcony and a view straight across the water.', perks: ['Breakfast included', 'Free Wi-Fi', 'Lake view'] },
      { type: 'Twin Room', count: 4, ugx: 330000, capacity: 2, beds: '2 single beds', photos: p(6, 5), blurb: 'Two beds, a TV and the sound of the lake outside.', perks: ['Breakfast included', 'Free Wi-Fi', 'TV'] },
    ],
    nearby: [AIR, ['Lido Beach', 'About 10 min drive'], BOT, UWEC, MAB, KLA],
    experiences: exp([EXPS.sunset, EXPS.lido, EXPS.botanic, EXPS.shoebill], p(1, 10, 4, 3)),
    gallery: [[ph('grandlake', 0), 'Lakeside rooms'], [ph('grandlake', 1), 'Sunset palms'], [ph('grandlake', 3), 'Terrace'], [ph('grandlake', 4), 'Flower garden'], [ph('grandlake', 5), 'Bedroom'], [ph('grandlake', 7), 'Dining room'], [ph('grandlake', 9), 'Lake terrace'], [ph('grandlake', 10), 'Beach'], [ph('grandlake', 11), 'Reception']],
    quotes: [['The lake view is absolutely stunning. The service was exceptional, and the staff were incredibly warm and welcoming.', 'Maggie C.', 'Google review'], ['It’s a very nice place, with a good lake view.', 'Fortunate N.', 'Google review']],
    locHead: ['Minutes from the ', 'airport', ', steps from the lake'],
    faqs: faqs(),
  } })(),

  'lido-azzurro-garuga': (() => { const p = P('lido'); return {
    ...base, slug: 'lido-azzurro-garuga', name: 'Lido Azzurro Garuga', short: 'Lido Azzurro', monogram: 'L',
    kicker: 'Bed & breakfast · Garuga, Entebbe',
    headline: ['Where life', 'meets leisure,', 'on the lake shore.'],
    intro: 'A bed and breakfast on Garuga Road with a small beach, lawns, bonfires and long table setups by the lake.',
    place: 'Nr. 1 Garuga Road, Entebbe, Uganda', mapQuery: 'Lido Azzurro Garuga, Garuga Road, Entebbe',
    phone: '+256 766 015992', whatsapp: '256766015992', rating: 4.7, reviews: 48,
    palette: { ink: '14 40 60', paper: '250 247 240', sand: '238 228 204', lake: '24 108 150', accent: '240 128 80', glow: '252 212 140' },
    hero: p(1, 4, 3, 9),
    story: { title: ['A small beach,', 'a big afternoon.'], text: 'Guests mention the small beach, the caring staff, the ambiance and the price. Lido Azzurro is made for long lunches on the lawn, bonfires and weekends by the water.', img: ph('lido', 4), img2: ph('lido', 8) },
    stats: [[4.7, 'Google rating', 1], [48, 'Google reviews', 0]],
    amenities: ['Small beach', 'Lake lawn', 'Bonfires', 'Events by the lake', 'Breakfast', 'Caring staff', 'Affordable rates'],
    rooms: [
      { type: 'Lakeside Room', count: 6, ugx: 150000, capacity: 2, beds: '1 double bed', photos: p(0, 1), blurb: 'A simple, comfortable room a few steps from the lawn and the lake. Room photos are coming.', perks: ['Breakfast included', 'Near the beach'] },
      { type: 'Family Room', count: 2, ugx: 220000, capacity: 4, beds: '1 double + 2 singles', photos: p(2, 3), blurb: 'Space for the family, with the lawn and the water on your doorstep.', perks: ['Sleeps 4', 'Breakfast included'] },
    ],
    nearby: [['Garuga lake shore', 'On the doorstep'], AIR, ['Lido Beach', 'About 10 min drive'], BOT, UWEC, KLA],
    experiences: exp([EXPS.lido, EXPS.sunset, EXPS.botanic, EXPS.ngamba], p(4, 5, 9, 3)),
    gallery: [[ph('lido', 0), 'The house'], [ph('lido', 1), 'Lake and lawn'], [ph('lido', 2), 'Lawn'], [ph('lido', 4), 'The beach'], [ph('lido', 5), 'Bonfire'], [ph('lido', 6), 'Table setup'], [ph('lido', 7), 'Table setup'], [ph('lido', 8), 'Food'], [ph('lido', 9), 'Lake and trees']],
    quotes: [], locHead: ['A few minutes from the ', 'airport', ', steps from the lake'],
    faqs: faqs(),
  } })(),

  'dera-hotels-apartments': (() => { const p = P('dera'); return {
    ...base, slug: 'dera-hotels-apartments', name: 'Dera Hotels & Apartments', short: 'Dera', monogram: 'D',
    kicker: 'Hotel & apartments · Entebbe',
    headline: ['Clean, safe,', 'and fed three times', 'a day.'],
    intro: 'Hotel rooms and apartments on Nsamizi Road, near the shopping mall, with meals, transport and a view of the lake.',
    place: '3F7C+2GF, Nsamizi Rd, Entebbe, Uganda', mapQuery: 'Dera Hotels & Apartments, Nsamizi Rd, Entebbe',
    phone: '+256 745 594956', whatsapp: '256745594956', rating: 5.0, reviews: 7,
    palette: { ink: '30 34 28', paper: '247 246 238', sand: '230 230 214', lake: '70 96 60', accent: '200 120 60', glow: '240 204 128' },
    hero: p(0, 2, 3, 1),
    story: { title: ['Everything', 'looked after.'], text: 'Guests describe a clean and safe place with cooperative staff, three meals a day, transport and flexible check-in and check-out. It is close to the shopping mall and has a view of the lake.', img: ph('dera', 0), img2: ph('dera', 3) },
    stats: [[5.0, 'Google rating', 1], [7, 'Google reviews', 0]],
    amenities: ['Three meals a day', 'Transport on request', 'Flexible check-in', 'Near the mall', 'Lake view', 'Safe compound', 'Apartments'],
    rooms: [
      { type: 'Standard Room', count: 8, ugx: 150000, capacity: 2, beds: '1 double bed', photos: p(1, 5), blurb: 'A clean, simple room with a private bathroom in a safe compound.', perks: ['Meals available', 'En-suite'] },
      { type: 'Apartment', count: 4, ugx: 260000, capacity: 4, beds: '2 bedrooms', photos: p(2, 4), blurb: 'An apartment with a kitchen for longer stays, with meals available if you prefer.', perks: ['Sleeps 4', 'Kitchen', 'Meals available'] },
    ],
    nearby: [AIR, ['Shopping mall', 'Nearby'], BOT, ['Lake Victoria shore', 'About 5 min drive'], UWEC, KLA],
    experiences: exp([EXPS.sunset, EXPS.botanic, EXPS.uwec, EXPS.shoebill], p(0, 3, 2, 1)),
    gallery: [[ph('dera', 0), 'The building'], [ph('dera', 1), 'Room'], [ph('dera', 2), 'The block'], [ph('dera', 3), 'Dining'], [ph('dera', 4), 'Kitchen'], [ph('dera', 5), 'Bathroom']],
    quotes: [['Nice place near to the shopping mall, providing three meals, flexible check-in and checkout time.', 'Ibrahim A.', 'Google review'], ['Clean and safe environment. Cooperative staff. Meals and transportation facility available.', 'M. Abdullah', 'Google review'], ['This place is very good, it has a nice view of the lake.', 'Makki A.', 'Google review']],
    faqs: faqs(false),
  } })(),
}
