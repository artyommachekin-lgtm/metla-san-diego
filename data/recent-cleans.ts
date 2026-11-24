/**
 * Recent Cleans — one entry per real job, shown on /recent-cleans and on the
 * matching location page.
 *
 * THE OWNER'S GATE (page-checklist.md part G): every entry is approved by the
 * owner — photo, words and area label together — before it is published.
 * Only entries with `approved: true` are ever returned by the helpers below.
 *
 * SAFETY SWITCH: the /recent-cleans page, every link to it and its sitemap entry
 * exist only when at least RECENT_CLEANS_MIN_TO_PUBLISH entries are approved.
 * Below that the route is not found and nothing links to it.
 *
 * OWNER'S RULE (11/23/2026, final): Metla cleans in every focus area, and photos are
 * not tied to where or when they were taken. Each entry uses one of our best
 * after-photos as an example of the work on one focus-area page (a photo sits on one
 * page only), and its words describe our cleans in that area in general — never
 * which home the photo shows. Rules for entries: month and year only (never the day);
 * never the client, the cleaner, the building, the street or the price; no promised
 * outcomes; never how long the job took. Photos: whole rooms, re-saved without
 * EXIF/GPS data; file names carry room, type of clean and a number, no place name.
 * Alt text: "<room> after a <type> clean by Metla House Cleaning, serving <Area>".
 *
 * Local preview: RECENT_CLEANS_PREVIEW=1 (server-side env var) treats every entry
 * as approved so the page can be checked before the owner approves anything.
 * Never set it in production.
 */

export interface RecentCleanPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface RecentClean {
  /** Stable id; the number is what the owner approves by. */
  id: string;
  /** Year and month only, e.g. '2026-11'. */
  month: string;
  /** Focus-area page (san-diego-locations.ts FOCUS_AREA_SLUGS) this entry sits on. */
  areaSlug?: string;
  /** Area name shown on the entry. */
  areaLabel: string;
  serviceSlug: string;
  serviceLabel: string;
  photos: RecentCleanPhoto[];
  /** 40–80 words about our cleans in this area: what the clean covers and what homes here need. */
  text: string;
  approved: boolean;
  /** ISO date the owner approved it (set together with approved: true). */
  approvedDate?: string;
  /** Photo-door ids, used to mark the photos as used on the web. */
  sourcePhotoIds: string[];
}

export const RECENT_CLEANS_MIN_TO_PUBLISH = 8;

const DIR = '/recent-cleans/2026-11';

export const RECENT_CLEANS: RecentClean[] = [
  {
    id: 'rc-2026-11-01',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-01.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Standard cleans in Clairemont are mostly recurring visits to single-story family homes. Each one covers dusting, the kitchen counters and appliance fronts, the microwave inside and out, the bathrooms, made beds, and floors vacuumed and mopped room by room. Houses on the canyon edges collect fine dust on sills and blinds, so a deep clean between regular visits is worth adding.',
    approved: false,
    sourcePhotoIds: ['cmwffknrn000pl608r7xk6wgj'],
  },
  {
    id: 'rc-2026-11-02',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/kitchen-vacation-rental-clean-02.jpg`, width: 1280, height: 960, alt: 'Kitchen after a vacation rental clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Clairemont is not a beach town, but furnished rentals here still need a full reset between stays: fresh linens, bathrooms cleaned and restocked, kitchen counters and the microwave wiped, guest food cleared from the fridge, the dishwasher emptied, and floors done last. A turnover is a reset rather than a deep clean, so we suggest a deep clean every few stays.',
    approved: false,
    sourcePhotoIds: ['cmwil8yij0047lb089g6y9zm4'],
  },
  {
    id: 'rc-2026-11-03',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-03.jpg`, width: 960, height: 1280, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Bedrooms are where a Clairemont turnover shows: beds made with fresh linens, towels folded and set out, surfaces dusted, and the floor vacuumed under and around the bed. Whether a host rents out one room or a whole house near the bay, we follow the same checklist on every visit and report anything a guest left behind or broke.',
    approved: false,
    sourcePhotoIds: ['cmwich0wb002fig08p4vkc58g'],
  },
  {
    id: 'rc-2026-11-04',
    month: '2026-11',
    areaSlug: 'bay-ho',
    areaLabel: 'Bay Ho',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/living-room-vacation-rental-clean-04.jpg`, width: 1280, height: 960, alt: 'Living room after a vacation rental clean by Metla House Cleaning, serving Bay Ho' }],
    text: 'Where a Bay Ho home looks west toward Mission Bay, afternoon light shows every streak and speck. Our turnovers here reset the living room for the next guest: cushions straightened, surfaces dusted, high-touch spots like remotes and switches sanitized, and floors vacuumed and mopped last. Homes this close to the bay also pick up salt film, which a periodic deep clean takes care of.',
    approved: false,
    sourcePhotoIds: ['cmwgyle1p00dhjp08ksus14ly'],
  },
  {
    id: 'rc-2026-11-05',
    month: '2026-11',
    areaSlug: 'bay-ho',
    areaLabel: 'Bay Ho',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-05.jpg`, width: 960, height: 1280, alt: 'Bedroom with twin beds after a vacation rental clean by Metla House Cleaning, serving Bay Ho' }],
    text: 'Bay Ho rentals that sleep a family have more beds to strip and more floors to cover. A turnover remakes every bed with fresh linens, sets out clean towels, dusts nightstands and dressers, and vacuums the floors on every level, stairs included. We also check each room for anything left behind and let the host know before the next arrival.',
    approved: false,
    sourcePhotoIds: ['cmwici3zi004nig08lvk3e9kj'],
  },
  {
    id: 'rc-2026-11-06',
    month: '2026-11',
    areaSlug: 'kearny-mesa',
    areaLabel: 'Kearny Mesa',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-06.jpg`, width: 720, height: 1280, alt: 'Living room after a standard clean by Metla House Cleaning, serving Kearny Mesa' }],
    text: 'Most Kearny Mesa homes are apartments and townhomes, and a standard clean there keeps compact rooms fresh week to week. We dust reachable surfaces, wipe down the kitchen and the outside of the appliances, clean the bathroom, make the beds, and vacuum and mop the hard floors that show every footprint. Building access notes stay on file, so each visit starts the same way.',
    approved: false,
    sourcePhotoIds: ['cmwffldzd001il608tapiry8x'],
  },
  {
    id: 'rc-2026-11-07',
    month: '2026-11',
    areaSlug: 'kearny-mesa',
    areaLabel: 'Kearny Mesa',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-07.jpg`, width: 960, height: 1280, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Kearny Mesa' }],
    text: 'Furnished apartments in Kearny Mesa get the same turnover checklist we use near the beach: fresh linens and towels, the bathroom cleaned and restocked, the kitchen wiped down, guest food cleared from the fridge, trash taken out, and floors finished last. Between stays we also check for anything left behind and note it for the host.',
    approved: false,
    sourcePhotoIds: ['cmwiifcus0011i6089yq0837p'],
  },
  {
    id: 'rc-2026-11-08',
    month: '2026-11',
    areaSlug: 'linda-vista',
    areaLabel: 'Linda Vista',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/bedroom-standard-clean-08.jpg`, width: 960, height: 1280, alt: 'Bedroom after a standard clean by Metla House Cleaning, serving Linda Vista' }],
    text: 'Bedrooms in Linda Vista\'s older, compact homes collect dust on sills, nightstands and under the bed. A standard clean dusts every reachable surface, makes the bed, and vacuums and mops the floor, along with the kitchen, the bathroom and the trash in the rest of the home. Student rentals near USD can add a deep clean at the start or end of a term.',
    approved: false,
    sourcePhotoIds: ['cmwb7oilx001xla070w6u7isj'],
  },
  {
    id: 'rc-2026-11-09',
    month: '2026-11',
    areaSlug: 'linda-vista',
    areaLabel: 'Linda Vista',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/living-room-vacation-rental-clean-09.jpg`, width: 1280, height: 960, alt: 'Living room after a vacation rental clean by Metla House Cleaning, serving Linda Vista' }],
    text: 'When a Linda Vista home is rented furnished, a turnover gets the living room ready for the next arrival: cushions and throws straightened, surfaces dusted, remotes and light switches sanitized, and floors vacuumed and mopped last. Bathrooms are restocked and beds are remade with fresh linens, so the whole place matches the listing again.',
    approved: false,
    sourcePhotoIds: ['cmwjs7icn0010l307ehycqau6'],
  },
  {
    id: 'rc-2026-11-10',
    month: '2026-11',
    areaSlug: 'bay-park',
    areaLabel: 'Bay Park',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/kitchen-vacation-rental-clean-10.jpg`, width: 1280, height: 960, alt: 'Kitchen after a vacation rental clean by Metla House Cleaning, serving Bay Park' }],
    text: 'Kitchens in Bay Park rentals get plenty of use between stays. A turnover wipes the counters and appliance fronts, cleans the microwave inside and out, clears guest food from the fridge, empties the dishwasher, and restocks coffee, paper towels and a fresh sponge. Tile backsplashes and original counters get a safe all-purpose clean; deeper grout work is a separate add-on.',
    approved: false,
    sourcePhotoIds: ['cmwil9cfd004flb08m6p1ti18'],
  },
  {
    id: 'rc-2026-11-11',
    month: '2026-11',
    areaSlug: 'bay-park',
    areaLabel: 'Bay Park',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-11.jpg`, width: 1280, height: 960, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Bay Park' }],
    text: 'Bedrooms in Bay Park\'s mid-century homes can feel damp on foggy mornings when the marine layer rolls up from Mission Bay. A turnover here means fresh linens and towels, dusted surfaces and wiped mirrors, and floors vacuumed and mopped before the next guest arrives. Hosts who want baseboards, blinds and fans handled can pair turnovers with a periodic deep clean.',
    approved: false,
    sourcePhotoIds: ['cmwil5pvu001blb08hndp1pgp'],
  },
  {
    id: 'rc-2026-11-12',
    month: '2026-11',
    areaSlug: 'serra-mesa',
    areaLabel: 'Serra Mesa',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/kitchen-standard-clean-12.jpg`, width: 1280, height: 720, alt: 'Kitchen after a standard clean by Metla House Cleaning, serving Serra Mesa' }],
    text: 'In Serra Mesa\'s family homes, the kitchen is where a standard clean starts: counters wiped, the outside of the fridge, oven and dishwasher cleaned, the microwave done inside and out, and the floor vacuumed and mopped. The rest of the house follows the same checklist, from bathrooms to bedrooms, and the inside of the oven or fridge can be added when you book.',
    approved: false,
    sourcePhotoIds: ['cmwffl8ln001al608zktu2yo9'],
  },
  {
    id: 'rc-2026-11-13',
    month: '2026-11',
    areaSlug: 'serra-mesa',
    areaLabel: 'Serra Mesa',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-13.jpg`, width: 1280, height: 960, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Serra Mesa' }],
    text: 'Furnished rentals on the Serra Mesa mesa get the same turnover we run near the coast: beds stripped and remade with fresh linens, towels folded and set out, nightstands and dressers dusted, and floors vacuumed and mopped last. Dust from the canyon rims settles on blinds and sills, so a deep clean every few stays keeps them in shape.',
    approved: false,
    sourcePhotoIds: ['cmwgympfq000hl608cdmlxz6z'],
  },
  {
    id: 'rc-2026-11-14',
    month: '2026-11',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bathroom-vacation-rental-clean-14.jpg`, width: 1280, height: 960, alt: 'Bathroom after a vacation rental clean by Metla House Cleaning, serving University City' }],
    text: 'A bathroom turnover in University City covers the full room: the toilet inside, outside and at the base, the tub and shower, the sink and faucet, polished mirrors, hair cleared from the drains, and soap, shampoo and toilet paper restocked. Homes near UTC and the canyons also gather fine dust, so baseboards and light fixtures are handled in a periodic deep clean.',
    approved: false,
    sourcePhotoIds: ['cmwjs6sgk000kl307ovto1c1g'],
  },
  {
    id: 'rc-2026-11-15',
    month: '2026-11',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-15.jpg`, width: 1280, height: 960, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving University City' }],
    text: 'Whether a University City rental is a condo near UTC or a house in South UC, a turnover leaves the bedrooms ready for the next stay: beds remade with fresh linens and hospital corners, towels set out, surfaces dusted, and floors vacuumed and mopped last. We note anything a guest left behind and pass it on to the host.',
    approved: false,
    sourcePhotoIds: ['cmwil5nik0017lb08ej6g1s26'],
  },
  {
    id: 'rc-2026-11-16',
    month: '2026-11',
    areaSlug: 'pacific-beach',
    areaLabel: 'Pacific Beach',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-16.jpg`, width: 1280, height: 960, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Pacific Beach' }],
    text: 'Between Pacific Beach stays, sand turns up everywhere, bedrooms included. A turnover strips and remakes the beds with fresh linens, sets out folded towels, dusts every surface, and vacuums the floor and under the bed before mopping so sand does not scratch it. Salt film near the water builds up over time, so a deep clean every few stays is worth booking.',
    approved: false,
    sourcePhotoIds: ['cmwgwco4z0010k208tza8vp57'],
  },
  {
    id: 'rc-2026-11-17',
    month: '2026-11',
    areaSlug: 'pacific-beach',
    areaLabel: 'Pacific Beach',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/dining-room-vacation-rental-clean-17.jpg`, width: 1280, height: 960, alt: 'Dining room after a vacation rental clean by Metla House Cleaning, serving Pacific Beach' }],
    text: 'In a Pacific Beach rental, the dining area is where guests drop beach bags and gather for meals. A turnover wipes and sanitizes the table, chairs and high-touch spots, clears the kitchen of anything the last guests left, restocks the basics, and vacuums and mops the floors last, so the next group walks into a home that looks like the listing photos.',
    approved: false,
    sourcePhotoIds: ['cmwjs7k2p0014l307dba4ohci'],
  },
  {
    id: 'rc-2026-11-18',
    month: '2026-11',
    areaSlug: 'mission-valley',
    areaLabel: 'Mission Valley',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-18.jpg`, width: 1280, height: 960, alt: 'Bedroom with twin beds after a vacation rental clean by Metla House Cleaning, serving Mission Valley' }],
    text: 'Furnished condos in Mission Valley get a turnover that fits the building: we follow the parking, elevator and access rules, then strip and remake each bed, set out fresh towels, dust surfaces, and vacuum and mop the floors. Dust from nearby building sites settles on sills and dark floors, so we look for it in every room.',
    approved: false,
    sourcePhotoIds: ['cmwjs6r0z000gl3071v36mvli'],
  },
  {
    id: 'rc-2026-11-19',
    month: '2026-11',
    areaSlug: 'mission-valley',
    areaLabel: 'Mission Valley',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bathroom-vacation-rental-clean-19.jpg`, width: 1280, height: 960, alt: 'Bathroom after a vacation rental clean by Metla House Cleaning, serving Mission Valley' }],
    text: 'In newer Mission Valley units, glass shower doors and stone-look vanities show water spots quickly. A bathroom turnover scrubs the shower, tub, toilet and sink, polishes the faucets and mirror, clears hair from the drains, and restocks soap, shampoo and toilet paper. Heavier mineral buildup on glass can be booked as an add-on.',
    approved: false,
    sourcePhotoIds: ['cmwgvpabf0007jm08zmxot33k'],
  },
  {
    id: 'rc-2026-11-20',
    month: '2026-11',
    areaSlug: 'la-jolla',
    areaLabel: 'La Jolla',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/living-room-vacation-rental-clean-20.jpg`, width: 960, height: 1280, alt: 'Living room after a vacation rental clean by Metla House Cleaning, serving La Jolla' }],
    text: 'In La Jolla, a turnover readies the living room for guests who booked for the coast: cushions and throws straightened, decor set back the way the listing shows it, surfaces dusted, high-touch spots sanitized, and floors vacuumed and mopped last. Salt air leaves a film on glass and metal, which a regular deep clean between stays keeps in check.',
    approved: false,
    sourcePhotoIds: ['cmwiieoe7000di608e7k9q81n'],
  },
  {
    id: 'rc-2026-11-21',
    month: '2026-11',
    areaSlug: 'la-jolla',
    areaLabel: 'La Jolla',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/bedroom-vacation-rental-clean-21.jpg`, width: 1280, height: 960, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving La Jolla' }],
    text: 'For La Jolla hosts, the bedroom is where a stay begins. A turnover strips the beds and remakes them with fresh linens and hospital corners, sets out clean folded towels, dusts nightstands and dressers, and vacuums and mops the floor. Marine-layer moisture finds its way into closets near the coast, so we leave each room fresh and report anything that needs the host\'s attention.',
    approved: false,
    sourcePhotoIds: ['cmwjs6pgq000cl307gxlujan4'],
  },
];

function previewOn(): boolean {
  return process.env.RECENT_CLEANS_PREVIEW === '1';
}

const byNewest = (a: RecentClean, b: RecentClean) =>
  b.month.localeCompare(a.month) || b.id.localeCompare(a.id);

/** Approved entries only, newest first. (Local preview: every entry.) */
export function getApprovedRecentCleans(): RecentClean[] {
  const preview = previewOn();
  return RECENT_CLEANS.filter((e) => e.approved || preview).sort(byNewest);
}

/** True when the public page, its links and its sitemap entry may exist. */
export function isRecentCleansPublic(): boolean {
  return getApprovedRecentCleans().length >= RECENT_CLEANS_MIN_TO_PUBLISH;
}

/** Approved entries for one location page (empty unless the page is public). */
export function getRecentCleansForArea(areaSlug: string, limit = 5): RecentClean[] {
  if (!isRecentCleansPublic()) return [];
  return getApprovedRecentCleans().filter((e) => e.areaSlug === areaSlug).slice(0, limit);
}

/** Approved entries for one service (empty unless the page is public). */
export function getRecentCleansForService(serviceSlug: string, limit = 3): RecentClean[] {
  if (!isRecentCleansPublic()) return [];
  return getApprovedRecentCleans().filter((e) => e.serviceSlug === serviceSlug).slice(0, limit);
}

/** Newest approval date, for the sitemap. */
export function getRecentCleansLastModified(): Date | undefined {
  const dates = getApprovedRecentCleans()
    .map((e) => e.approvedDate)
    .filter((d): d is string => Boolean(d))
    .sort();
  return dates.length ? new Date(dates[dates.length - 1]) : undefined;
}

/** "November 2026" from "2026-11". */
export function formatMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
