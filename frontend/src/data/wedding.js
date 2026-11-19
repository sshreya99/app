// Central, editable wedding content.
const img = (n) => `/assets/${n}.webp?v=2`;

export const IMG = {
  logo: img('soor_logo'), coupleRef: img('couple_ref'), groom: img('groom_casual'), bride: img('bride_casual'),
  coupleWedding: img('couple_wedding'), plane: img('plane_side'), sf: img('sf_scene'), la: img('la_scene'),
  sanjose: img('sanjose_scene'), montage: img('california_montage'), palace: img('vadodara_palace'),
  palaceNight: img('vadodara_reception'), rumi: img('lucknow_rumi'), imambara: img('lucknow_imambara'),
  mandap: img('mandap_scene'), godavari: img('rajahmundry_scene'), haldi: img('haldi_scene'), sangeet: img('sangeet_scene'),
  mehndi: img('mehndi_scene'), carnival: img('carnival_scene'), muhurat: img('muhurat_scene'), mosadu: img('mosadu_scene'),
  tilak: img('tilak_scene'), devi: img('devi_poojan_scene'), ganesh: img('ganesh_scene'), ringSangeet: img('ring_sangeet_scene'), baraat: img('baraat_scene'),
};

export const COUPLE = {
  groom: 'Rohan Shah', bride: 'Surabhi Mishra', short: 'Rohan & Surabhi', date: '26 January 2027', dateShort: '26 · 01 · 2027',
  city: 'Lucknow, India', tagline: ['Two cities.', 'One meeting.', 'A thousand memories.', 'One melody.'],
  secondary: 'From California skies to Indian celebrations.',
};

export const APPROVED = { id: 'approved', title: 'Approved', ring: 'SOOR · JOURNEY · APPROVED', glyph: 'lotus', shape: 'circle', ink: '#8C4F50' };

export const STAMPS = [
  { id: 'sf', title: 'San Francisco', sub: 'Rohan', ring: 'SAN FRANCISCO · CALIFORNIA', glyph: 'bridge', shape: 'circle', ink: '#8C4F50', section: 'california' },
  { id: 'la', title: 'Los Angeles', sub: 'Surabhi', ring: 'LOS ANGELES · CALIFORNIA', glyph: 'palm', shape: 'rect', ink: '#B96763', section: 'california' },
  { id: 'sj', title: 'San Jose', sub: 'The first meeting', ring: 'SAN JOSE · WHERE WE MET', glyph: 'heart', shape: 'oval', ink: '#783F54', section: 'meeting' },
  { id: 'lucknow', title: 'Lucknow', sub: 'Bride celebrations', ring: 'LUCKNOW — UTTAR PRADESH', glyph: 'arch', shape: 'circle', ink: '#8C4F50', section: 'lucknow' },
  { id: 'vadodara', title: 'Vadodara', sub: 'Groom celebrations', ring: 'VADODARA — GUJARAT', glyph: 'palace', shape: 'octagon', ink: '#597D72', section: 'vadodara' },
  { id: 'wedding', title: 'Lucknow', sub: 'The wedding', ring: 'LUCKNOW · THE WEDDING', glyph: 'lotus', shape: 'oval', ink: '#B96763', section: 'baraat' },
  { id: 'reception', title: 'Vadodara', sub: 'Reception', ring: 'VADODARA · RECEPTION', glyph: 'lantern', shape: 'rect', ink: '#A8741F', section: 'vadodara-reception' },
  { id: 'rajahmundry', title: 'Rajahmundry', sub: 'Reception', ring: 'RAJAHMUNDRY — ANDHRA PRADESH', glyph: 'river', shape: 'octagon', ink: '#A0522D', section: 'rajahmundry' },
];

const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const place = (venue, address) => ({ venue, address, mapUrl: maps(`${venue}, ${address}`) });
const VENUES = {
  home: { venue: 'B-226, Rajajipuram', address: 'B-226, Rajajipuram, Lucknow, Uttar Pradesh 226017', mapUrl: maps('B-226 Rajajipuram Lucknow 226017') },
  centrum: place('The Centrum', 'Lucknow, Uttar Pradesh'),
  embe: place('Embe Opulence', 'Manjalpur, Vadodara, Gujarat'),
  sahajanand: place('Sahajanand Banquet & Lawn', 'Manjalpur, Vadodara, Gujarat'),
  surya: place('Surya Gardens', 'Rajahmundry, Andhra Pradesh'),
};
const D = {
  jan22: 'Friday, 22 January 2027', jan23: 'Saturday, 23 January 2027', jan25: 'Monday, 25 January 2027',
  jan26: 'Tuesday, 26 January 2027', jan30: 'Saturday, 30 January 2027', feb5: 'Friday, 5 February 2027',
};

// Event card. Add `dress: '...'` to show a dress code, or `schedule: [{ time, label }]` for several moments in one card.
const ev = (id, name, image, note, date, time, place_, extra = {}) => ({ id, name, image, note, date, time, ...place_, ...extra });

export const DESTINATIONS = [
  {
    id: 'lucknow', stampId: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh', chapter: 'Chapter III', kicker: 'Bride-side celebrations',
    reveal: 'arch', image: IMG.rumi, image2: IMG.imambara, logoFocus: '36% 27%', pattern: 'chikankari',
    flight: { code: 'SOOR 2027', from: 'SJC', to: 'LKO', fromCity: 'San Jose', toCity: 'Lucknow', lines: ['Across the oceans, toward home.', 'Destination: Lucknow, Uttar Pradesh.'], note: 'The celebrations begin at the bride’s home.' },
    events: [
      ev('tilak', 'Tilak Sankalp & Mandap', IMG.tilak, 'The first blessings — a sacred promise and the raising of the mandap.', D.jan22, '4:00 PM', VENUES.home, { fx: 'diya' }),
      ev('devi-poojan', 'Devi Poojan', IMG.devi, 'A quiet morning at the temple, seeking the Goddess’s blessings.', D.jan23, '7:00 AM', VENUES.home, { fx: 'sparkle' }),
      ev('tel-poojan', 'Tel Poojan (Haldi)', IMG.haldi, 'Sunshine, flowers and the brightest shade of joy.', D.jan23, '11:30 AM', VENUES.home, { fx: 'marigold', focus: '30% 50%' }),
      ev('lucknow-mehndi', 'Mehndi', IMG.mehndi, 'Henna stories drawn one petal at a time.', D.jan23, '4:00 PM', VENUES.home, { fx: 'henna' }),
    ],
  },
  {
    id: 'vadodara', stampId: 'vadodara', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter IV', kicker: 'Groom-side celebrations',
    reveal: 'palace', image: IMG.palace, logoFocus: '60% 47%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'LKO', to: 'BDQ', fromCity: 'Lucknow', toCity: 'Vadodara', lines: ['Meanwhile, in Gujarat…', 'Destination: Vadodara.'], note: 'On the very same day, the groom’s family begins their celebrations.' },
    events: [
      ev('ganesh-sthapana', 'Ganesh Sthapana & Mandap Mahurat', IMG.ganesh, 'An auspicious beginning beneath marigold torans and morning light.', D.jan23, '9:00 AM', VENUES.embe, { fx: 'diya' }),
      ev('mosadu', 'Mosadu', IMG.mosadu, 'A cherished Gujarati family tradition of blessings, textiles and gifts.', D.jan23, '10:30 AM', VENUES.embe, { fx: 'textile' }),
      ev('vadodara-haldi', 'Haldi', IMG.haldi, 'Turmeric, marigolds and laughter in butter-yellow light — followed by lunch together.', D.jan23, '11:30 AM', VENUES.embe, {
        fx: 'marigold', schedule: [{ time: '11:30 AM', label: 'Haldi' }, { time: '12:30 PM', label: 'Lunch' }],
      }),
      ev('garba', 'Garba', IMG.sangeet, 'Music, Garba circles and a night that sways.', D.jan23, '7:00 PM', VENUES.embe, { fx: 'garba' }),
    ],
  },
  {
    id: 'baraat', stampId: 'wedding', city: 'Lucknow', state: 'Uttar Pradesh', chapter: 'Chapter V', kicker: 'The baraat arrives · Together at last',
    reveal: 'palace', image: IMG.baraat, logoFocus: '36% 27%', pattern: 'chikankari',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'LKO', fromCity: 'Vadodara', toCity: 'Lucknow', lines: ['Flight SOOR 2027 now boarding.', 'Destination: Lucknow.'], note: 'The baraat takes to the skies — from here on, both families celebrate together.' },
    events: [
      ev('carnival', 'Carnival & Cheers', IMG.carnival, 'A welcome carnival of games, laughter and plenty of fun.', D.jan25, '11:00 AM – 3:00 PM', VENUES.centrum, { fx: 'lights' }),
      ev('ring-sangeet', 'Ring Ceremony & Sangeet', IMG.ringSangeet, 'Two rings, then a night of music and dancing.', D.jan25, '7:00 PM onwards', VENUES.centrum, { fx: 'sparkle' }),
    ],
  },
  {
    id: 'vadodara-reception', stampId: 'reception', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter VI', kicker: 'Reception',
    reveal: 'palace', image: IMG.palaceNight, logoFocus: '60% 47%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'LKO', to: 'BDQ', fromCity: 'Lucknow', toCity: 'Vadodara', lines: ['Flight SOOR 2027 departing.', 'Destination: Vadodara — the reception.'], note: 'The newlyweds fly home to Vadodara.' },
    events: [ev('vadodara-reception', 'Reception', IMG.palaceNight, 'A royal evening to celebrate the newlyweds.', D.jan30, '7:00 PM', VENUES.sahajanand, { fx: 'sparkle' })],
  },
  {
    id: 'rajahmundry', stampId: 'rajahmundry', city: 'Rajahmundry', state: 'Andhra Pradesh', chapter: 'Chapter VII', kicker: 'The final reception',
    reveal: 'river', image: IMG.godavari, logoFocus: '57% 72%', pattern: 'kolam',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'RJA', fromCity: 'Vadodara', toCity: 'Rajahmundry', lines: ['Final boarding call.', 'Destination: Rajahmundry, Andhra Pradesh.'] },
    events: [ev('rajahmundry-reception', 'Reception', IMG.godavari, 'The closing celebration of a remarkable journey.', D.feb5, '7:00 PM', VENUES.surya, { fx: 'lamps' })],
  },
];

export const WEDDING = ev('wedding-ceremony', 'The Wedding Day', IMG.mandap, 'The moment every route has been leading to.', D.jan26, '12:30 PM onwards', VENUES.centrum, {
  fx: 'sparkle', schedule: [{ time: '12:30 PM', label: 'Baarat' }, { time: '4:30 PM', label: 'Varmala' }, { time: '6:00 PM', label: 'Wedding' }],
});

export const MAP_STOPS = [
  { id: 'california', label: 'San Francisco & Los Angeles', region: 'usa', x: 10, y: 34 },
  { id: 'meeting', label: 'San Jose', region: 'usa', x: 16, y: 52 },
  { id: 'lucknow', label: 'Lucknow', region: 'india', x: 82, y: 30 },
  { id: 'vadodara', label: 'Vadodara', region: 'india', x: 66, y: 50 },
  { id: 'baraat', label: 'Lucknow · Sangeet & Wedding', region: 'india', x: 90, y: 44 },
  { id: 'vadodara-reception', label: 'Vadodara Reception', region: 'india', x: 62, y: 72 },
  { id: 'rajahmundry', label: 'Rajahmundry', region: 'india', x: 84, y: 76 },
];
