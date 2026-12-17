// Central, editable wedding content.
import { EVENT_ART } from '@/data/eventArt';
const img = (n) => `/assets/${n}.webp?v=2`;

export const IMG = {
  logo: img('soor_logo'), coupleRef: img('couple_ref'), groom: img('groom_casual'), bride: img('bride_casual'),
  coupleWedding: img('couple_wedding'), plane: img('plane_side'), sf: img('sf_scene'), la: img('la_scene'),
  sanjose: img('sanjose_scene'), montage: img('california_montage'), palace: img('vadodara_palace'),
  palaceNight: img('vadodara_reception'), rumi: img('lucknow_rumi'), imambara: img('lucknow_imambara'),
  mandap: img('mandap_scene'), godavari: img('rajahmundry_scene'), baraat: img('baraat_scene'),
};

export const STORY_IMG = { road: img('ca_road'), bus: img('ca_bus'), garden: img('closing_garden'), groomWed: img('groom_wedding'), brideWed: img('bride_wedding'), ganpati: img('ganpati') };
export const FOREVER = { id: 'forever', title: 'Forever', ring: 'SOOR · सुर · DESTINATION: FOREVER', glyph: 'lotus', shape: 'circle', ink: '#8C4F50' };

// Opening-scene artwork (loaded by the loader so the welcome screen is ready immediately).
export const INTRO_IMG = {
  sky: img('intro_sky'), cloud: img('intro_cloud'), palace: img('intro_sil_palace'), lucknow: img('intro_sil_lucknow'),
  branch: img('intro_branch'), terrace: img('intro_terrace'),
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
    id: 'lucknow', audience: 'bride', code: 'LKO', stampId: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh', chapter: 'Chapter III', kicker: 'Bride-side celebrations',
    reveal: 'arch', image: IMG.rumi, image2: IMG.imambara, logoFocus: '36% 27%', pattern: 'chikankari',
    flight: { code: 'SOOR 2027', from: 'SJC', to: 'LKO', fromCity: 'San Jose', toCity: 'Lucknow', lines: ['Across the oceans, toward home.', 'Destination: Lucknow, Uttar Pradesh.'], note: 'The celebrations begin at the bride’s home.' },
    events: [
      ev('tilak', 'Tilak Sankalp & Mandap', null, 'The first blessings — a sacred promise and the raising of the mandap.', D.jan22, '4:00 PM', VENUES.home, { fx: 'diya' }),
      ev('devi-poojan', 'Devi Poojan', null, 'A quiet morning at the temple, seeking the Goddess’s blessings.', D.jan23, '7:00 AM', VENUES.home, { fx: 'sparkle' }),
      ev('tel-poojan', 'Tel Poojan (Haldi)', null, 'Sunshine, flowers and the brightest shade of joy.', D.jan23, '11:30 AM', VENUES.home, { fx: 'marigold', focus: '30% 50%' }),
      ev('lucknow-mehndi', 'Mehndi', null, 'Henna stories drawn one petal at a time.', D.jan23, '4:00 PM', VENUES.home, { fx: 'henna' }),
    ],
  },
  {
    id: 'vadodara', audience: 'groom', code: 'BDQ', arrivalNote: 'The celebrations begin with the groom’s family.', stampId: 'vadodara', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter IV', kicker: 'Groom-side celebrations',
    reveal: 'palace', image: IMG.palace, logoFocus: '60% 47%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'LKO', to: 'BDQ', fromCity: 'Lucknow', toCity: 'Vadodara', lines: ['Meanwhile, in Gujarat…', 'Destination: Vadodara.'], note: 'On the very same day, the groom’s family begins their celebrations.' },
    events: [
      ev('ganesh-sthapana', 'Ganesh Sthapana & Mandap Mahurat', null, 'An auspicious beginning beneath marigold torans and morning light.', D.jan23, '9:00 AM', VENUES.embe, { fx: 'diya' }),
      ev('mosadu', 'Mosadu', null, 'A cherished Gujarati family tradition of blessings, textiles and gifts.', D.jan23, '10:30 AM', VENUES.embe, { fx: 'textile' }),
      ev('vadodara-haldi', 'Haldi', null, 'Turmeric, marigolds and laughter, with his parents by his side.', D.jan23, '11:30 AM', VENUES.embe),
      ev('lunch', 'Lunch', null, 'A traditional Gujarati thali, served with love.', D.jan23, '12:30 PM', VENUES.embe),
      ev('garba', 'Garba', null, 'Dandiya, Garba circles and a night that sways.', D.jan23, '7:00 PM', VENUES.embe, { fx: 'garba' }),
    ],
  },
  {
    id: 'baraat', audience: 'shared', code: 'LKO', stampId: 'wedding', city: 'Lucknow', state: 'Uttar Pradesh', chapter: 'Chapter V', kicker: 'The baraat arrives · Together at last',
    reveal: 'palace', image: IMG.baraat, logoFocus: '36% 27%', pattern: 'chikankari',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'LKO', fromCity: 'Vadodara', toCity: 'Lucknow', lines: ['Flight SOOR 2027 now boarding.', 'Destination: Lucknow.'], note: 'The baraat takes to the skies — from here on, both families celebrate together.' },
    flightByMode: { bride: { lines: ['Meanwhile, the baraat takes flight.', 'Arriving in Lucknow.'], note: 'The groom’s family flies in from Vadodara — from here on, both families celebrate together.' } },
    events: [
      ev('carnival', 'Carnival & Cheers', null, 'A welcome carnival of games, laughter and plenty of fun.', D.jan25, '11:00 AM – 3:00 PM', VENUES.centrum, { fx: 'lights' }),
      ev('ring-sangeet', 'Ring Ceremony & Sangeet', null, 'Two rings, then a night of music and dancing.', D.jan25, '7:00 PM onwards', VENUES.centrum, { fx: 'sparkle' }),
    ],
  },
  {
    id: 'vadodara-reception', audience: 'groom', owner: 'Surabhi & Rohan’s', code: 'BDQ', stampId: 'reception', city: 'Vadodara', state: 'Gujarat', chapter: 'Chapter VI', kicker: 'Reception',
    reveal: 'palace', image: IMG.palaceNight, logoFocus: '60% 47%', pattern: 'bandhani',
    flight: { code: 'SOOR 2027', from: 'LKO', to: 'BDQ', fromCity: 'Lucknow', toCity: 'Vadodara', lines: ['Flight SOOR 2027 departing.', 'Destination: Vadodara — the reception.'], note: 'The newlyweds fly home to Vadodara.' },
    events: [ev('vadodara-reception', 'Vadodara Reception', IMG.palaceNight, 'A royal evening to celebrate the newlyweds.', D.jan30, '7:00 PM', VENUES.sahajanand, { fx: 'sparkle' })],
  },
  {
    id: 'rajahmundry', audience: 'bride', owner: 'Surabhi & Rohan’s', code: 'RJA', stampId: 'rajahmundry', city: 'Rajahmundry', state: 'Andhra Pradesh', chapter: 'Chapter VII', kicker: 'The final reception',
    reveal: 'river', image: IMG.godavari, logoFocus: '57% 72%', pattern: 'kolam',
    flight: { code: 'SOOR 2027', from: 'BDQ', to: 'RJA', fromCity: 'Vadodara', toCity: 'Rajahmundry', lines: ['Final boarding call.', 'Destination: Rajahmundry, Andhra Pradesh.'] },
    flightByMode: { bride: { note: 'The newlyweds fly south to Rajahmundry.' } },
    events: [ev('rajahmundry-reception', 'Rajahmundry Reception', IMG.godavari, 'An afternoon celebration with the newlyweds, followed by lunch.', D.feb5, '12:00 PM followed by Lunch', VENUES.surya, { fx: 'lamps' })],
  },
];

// Every ceremony has two separate assets: a text-free illustration for the page and the original invitation poster.
const OWNER = { groom: 'Rohan’s', bride: 'Surabhi’s', shared: 'Surabhi & Rohan’s' };
const art = (e, d) => ({ audience: d.audience, owner: d.owner || OWNER[d.audience], ...e, image: `/assets/events/${e.id}.webp?v=4`, size: EVENT_ART[e.id], poster: `/assets/posters/${e.id}.webp` });
DESTINATIONS.forEach((d) => { d.events = d.events.map((e) => art(e, d)); });

export const WEDDING = art(ev('wedding-ceremony', 'The Wedding Day', IMG.mandap, 'The moment every route has been leading to.', D.jan26, '12:30 PM onwards', VENUES.centrum, {
  audience: 'shared', fx: 'sparkle', schedule: [{ time: '12:30 PM', label: 'Baarat' }, { time: '4:30 PM', label: 'Varmala' }, { time: '6:00 PM', label: 'Wedding' }],
}), { audience: 'shared' });

// One marker per city; `stops` are the chapters (in itinerary order) and which city they happen in.
export const MAP_CITIES = {
  california: { label: 'San Francisco & Los Angeles', x: 10, y: 34 },
  sanjose: { label: 'San Jose', x: 16, y: 54 },
  lucknow: { label: 'Lucknow', x: 84, y: 30 },
  vadodara: { label: 'Vadodara', x: 64, y: 52 },
  rajahmundry: { label: 'Rajahmundry', x: 82, y: 78 },
};
export const MAP_STOPS = [
  { id: 'california', label: 'California', city: 'california' },
  { id: 'meeting', label: 'San Jose · First meeting', city: 'sanjose' },
  { id: 'lucknow', label: 'Lucknow · Bride-side', city: 'lucknow' },
  { id: 'vadodara', label: 'Vadodara · Groom-side', city: 'vadodara' },
  { id: 'baraat', label: 'Lucknow · Sangeet & Wedding', city: 'lucknow' },
  { id: 'vadodara-reception', label: 'Vadodara · Reception', city: 'vadodara' },
  { id: 'rajahmundry', label: 'Rajahmundry · Reception', city: 'rajahmundry' },
];

// ---- Journey modes: a viewing preference only (never an invitation list or RSVP eligibility). ----
export const JOURNEY_MODES = [
  { id: 'groom', title: 'Rohan’s Side', short: 'Rohan’s Side', sub: 'The Groom’s Journey', route: 'Vadodara · Lucknow', image: IMG.palace, pattern: 'bandhani', tint: '#B96763',
    stamp: { id: 'mode-groom', title: 'Rohan', ring: 'ROHAN’S JOURNEY · SOOR', glyph: 'palace', shape: 'octagon', ink: '#A0522D' } },
  { id: 'bride', title: 'Surabhi’s Side', short: 'Surabhi’s Side', sub: 'The Bride’s Journey', route: 'Lucknow · Rajahmundry', image: IMG.rumi, pattern: 'chikankari', tint: '#C98B8B',
    stamp: { id: 'mode-bride', title: 'Surabhi', ring: 'SURABHI’S JOURNEY · SOOR', glyph: 'arch', shape: 'circle', ink: '#8C4F50' } },
  { id: 'complete', title: 'The Complete Journey', short: 'Complete Journey', sub: 'Every Chapter of SOOR', route: 'Every city · every chapter', image: IMG.logo, pattern: 'soor', tint: '#D9A34B',
    stamp: { id: 'mode-complete', title: 'Complete', ring: 'COMPLETE SOOR JOURNEY', glyph: 'lotus', shape: 'oval', ink: '#783F54' } },
];
export const isJourneyMode = (m) => JOURNEY_MODES.some((x) => x.id === m);
export const isEventVisible = (audience, mode) => mode === 'complete' || audience === 'shared' || audience === mode;

const ROMAN = ['III', 'IV', 'V', 'VI', 'VII', 'VIII'];
// Single source of truth for chapters, itinerary, map, flight stops and stamps in the chosen mode.
export const getJourney = (mode) => {
  const destinations = DESTINATIONS
    .map((d) => ({ ...d, events: d.events.filter((e) => isEventVisible(e.audience, mode)) }))
    .filter((d) => d.events.length)
    .map((d, i) => ({
      ...d,
      chapter: `Chapter ${ROMAN[i]}`,
      flight: i === 0
        ? { ...d.flight, from: 'SJC', fromCity: 'San Jose', lines: ['Across the oceans, toward home.', `Destination: ${d.city}, ${d.state}.`], note: d.arrivalNote || d.flight.note }
        : { ...d.flight, ...(d.flightByMode?.[mode] || {}) },
    }))
    // Every flight departs from wherever the previous visible chapter was, so no leg touches a hidden city.
    // (Same-city chapters keep their own flight: in the bride's journey the baraat still flies in to Lucknow.)
    .map((d, i, all) => (i === 0 || all[i - 1].code === d.code ? d : { ...d, flight: { ...d.flight, from: all[i - 1].code, fromCity: all[i - 1].city, to: d.code, toCity: d.city } }));
  const sections = new Set(['california', 'meeting', ...destinations.map((d) => d.id)]);
  return {
    mode, destinations,
    stamps: STAMPS.filter((s) => sections.has(s.section)),
    stops: MAP_STOPS.filter((s) => sections.has(s.id)),
    itineraryId: `${destinations[0].id}-events`,
    has: (id) => !!id && (sections.has(id) || sections.has(id.replace(/^flight-|-events$/g, ''))),
    events: destinations.flatMap((d) => (d.id === 'baraat' ? [...d.events, WEDDING] : d.events)),
    isChapter: (id) => !!id && DESTINATIONS.some((d) => d.id === id.replace(/^flight-|-events$/g, '')),
  };
};
