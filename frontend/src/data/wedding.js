// Central, editable wedding content. Replace TBA values when details are confirmed.
export const TBA = 'To be announced';
const img = (n) => `/assets/${n}.webp`;

export const IMG = {
  logo: img('soor_logo'), coupleRef: img('couple_ref'), groom: img('groom_casual'), bride: img('bride_casual'),
  coupleWedding: img('couple_wedding'), plane: img('plane_side'), sf: img('sf_scene'), la: img('la_scene'),
  sanjose: img('sanjose_scene'), montage: img('california_montage'), palace: img('vadodara_palace'),
  palaceNight: img('vadodara_reception'), rumi: img('lucknow_rumi'), imambara: img('lucknow_imambara'),
  mandap: img('mandap_scene'), godavari: img('rajahmundry_scene'), haldi: img('haldi_scene'), sangeet: img('sangeet_scene'),
  mehndi: img('mehndi_scene'), carnival: img('carnival_scene'), muhurat: img('muhurat_scene'), mosadu: img('mosadu_scene'),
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
  { id: 'vadodara', title: 'Vadodara', sub: 'Groom celebrations', ring: 'VADODARA — GUJARAT', glyph: 'palace', shape: 'octagon', ink: '#597D72', section: 'vadodara' },
  { id: 'lucknow', title: 'Lucknow', sub: 'The wedding', ring: 'LUCKNOW — UTTAR PRADESH', glyph: 'arch', shape: 'circle', ink: '#8C4F50', section: 'lucknow' },
  { id: 'reception', title: 'Vadodara', sub: 'Reception', ring: 'VADODARA · RECEPTION', glyph: 'lantern', shape: 'rect', ink: '#A8741F', section: 'vadodara-reception' },
  { id: 'rajahmundry', title: 'Rajahmundry', sub: 'Reception', ring: 'RAJAHMUNDRY — ANDHRA PRADESH', glyph: 'river', shape: 'octagon', ink: '#A0522D', section: 'rajahmundry' },
];

const ev = (id, name, image, note, extra = {}) => ({
  id, name, image, note, date: TBA, time: TBA, venue: TBA, address: TBA, dress: TBA, mapUrl: '', ...extra,
});

export const DESTINATIONS = [
  {
    id: 'vadodara', stampId: 'vadodara', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter III', kicker: 'Groom-side celebrations',
    landmark: 'Laxmi Vilas Palace', reveal: 'palace', image: IMG.palace, logoFocus: '58% 46%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'SJC', to: 'BDQ', fromCity: 'San Jose', toCity: 'Vadodara', lines: ['Across the oceans, toward home.', 'Destination: Vadodara, Gujarat.'] },
    events: [
      ev('mandap-muhurat', 'Mandap Muhurat', IMG.muhurat, 'An auspicious beginning beneath marigold torans and morning light.', { fx: 'diya' }),
      ev('vadodara-haldi', 'Haldi', IMG.haldi, 'Turmeric, marigolds and laughter in butter-yellow light.', { fx: 'marigold' }),
      ev('mosadu', 'Mosadu', IMG.mosadu, 'A cherished Gujarati family tradition of blessings, textiles and gifts.', { fx: 'textile' }),
      ev('vadodara-sangeet', 'Sangeet', IMG.sangeet, 'Music, Garba circles and a night that sways.', { fx: 'garba' }),
    ],
  },
  {
    id: 'lucknow', stampId: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh', chapter: 'Chapter IV', kicker: 'Bride-side celebrations & the wedding',
    landmark: 'Rumi Darwaza & Bara Imambara', reveal: 'arch', image: IMG.rumi, image2: IMG.imambara, logoFocus: '33% 24%', pattern: 'chikankari',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'LKO', fromCity: 'Vadodara', toCity: 'Lucknow', lines: ['Flight SOOR 2027 now boarding.', 'Destination: Lucknow.'], note: 'The baraat takes to the skies.' },
    events: [
      ev('lucknow-mehndi', 'Mehndi', IMG.mehndi, 'Henna stories drawn one petal at a time.', { fx: 'henna' }),
      ev('lucknow-haldi', 'Haldi', IMG.haldi, 'Sunshine, flowers and the brightest shade of joy.', { fx: 'marigold', focus: '30% 50%' }),
      ev('sangeet-carnival', 'Sangeet Carnival', IMG.carnival, 'Illuminated arches, music and a carnival of lights.', { fx: 'lights' }),
    ],
  },
  {
    id: 'vadodara-reception', stampId: 'reception', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter V', kicker: 'Reception',
    landmark: 'Laxmi Vilas Palace by night', reveal: 'palace', image: IMG.palaceNight, logoFocus: '58% 46%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'LKO', to: 'BDQ', fromCity: 'Lucknow', toCity: 'Vadodara', lines: ['Flight SOOR 2027 departing.', 'Destination: Vadodara — the reception.'] },
    events: [ev('vadodara-reception', 'Reception', IMG.palaceNight, 'A royal evening to celebrate the newlyweds.', { fx: 'sparkle' })],
  },
  {
    id: 'rajahmundry', stampId: 'rajahmundry', city: 'Rajahmundry', state: 'Andhra Pradesh', chapter: 'Chapter VI', kicker: 'The final reception',
    landmark: 'The Godavari', reveal: 'river', image: IMG.godavari, logoFocus: '80% 62%', pattern: 'kolam',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'RJA', fromCity: 'Vadodara', toCity: 'Rajahmundry', lines: ['Final boarding call.', 'Destination: Rajahmundry, by the Godavari.'] },
    events: [ev('rajahmundry-reception', 'Reception', IMG.godavari, 'The closing celebration of a remarkable journey, by the river.', { fx: 'lamps' })],
  },
];

export const WEDDING = ev('wedding-ceremony', 'Wedding Ceremony', IMG.mandap, 'The moment every route has been leading to.', { date: '26 January 2027', fx: 'sparkle' });

export const MAP_STOPS = [
  { id: 'california', label: 'San Francisco & Los Angeles', region: 'usa', x: 10, y: 34 },
  { id: 'meeting', label: 'San Jose', region: 'usa', x: 16, y: 52 },
  { id: 'vadodara', label: 'Vadodara', region: 'india', x: 66, y: 50 },
  { id: 'lucknow', label: 'Lucknow', region: 'india', x: 82, y: 30 },
  { id: 'wedding', label: 'The Wedding', region: 'india', x: 90, y: 44 },
  { id: 'vadodara-reception', label: 'Vadodara Reception', region: 'india', x: 62, y: 72 },
  { id: 'rajahmundry', label: 'Rajahmundry', region: 'india', x: 84, y: 76 },
];
