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
 * which home the photo shows. Captions (owner, 11/27/2026): two parts — the feeling,
 * never tied to a place; then one sentence on where the service is available. Rules for entries: month and year only (never the day);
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
  /** Optional CSS object-position for the 16:9 frame (e.g. 'center 70%') when the middle crop cuts the subject. */
  position?: string;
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
  /** The owner's two-part caption (paragraphs split by a blank line): the feeling, with no place in it;
   *  then where the service is available. About 35–50 words. */
  text: string;
  approved: boolean;
  /** ISO date the owner approved it (set together with approved: true). */
  approvedDate?: string;
  /** Photo-door ids, used to mark the photos as used on the web. */
  sourcePhotoIds: string[];
}

export const RECENT_CLEANS_MIN_TO_PUBLISH = 8;

const DIR = '/recent-cleans/2026-11';
const DIR_2026_12 = '/recent-cleans/2026-12';

export const RECENT_CLEANS: RecentClean[] = [
  {
    id: 'rc-2026-11-01',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-01.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Coming home is the best part of the day when the house is already clean. You sit down, and nothing is asking for your attention.\n\nWe offer standard cleaning weekly or every other week in Clairemont and the neighborhoods around it, including Bay Ho, Bay Park and Kearny Mesa.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwffknrn000pl608r7xk6wgj'],
  },
  {
    id: 'rc-2026-11-02',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/kitchen-deep-clean-02.jpg`, width: 1280, height: 960, alt: 'Kitchen after a deep clean by Metla House Cleaning, serving Clairemont' }],
    text: 'A deep clean is the one people notice. Friends walk in and ask what you changed.\n\nDeep cleaning is available in Clairemont and across San Diego, as a one-time visit or as the first clean before a regular schedule.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwil8yij0047lb089g6y9zm4'],
  },
  {
    id: 'rc-2026-11-03',
    month: '2026-11',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bedroom-move-out-clean-03.jpg`, width: 960, height: 1280, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Handing over the keys feels good when the place looks its best. So does picking them up.\n\nWe do move-in and move-out cleaning in Clairemont and all over San Diego, in houses and apartments, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwich0wb002fig08p4vkc58g'],
  },
  {
    id: 'rc-2026-11-04',
    month: '2026-11',
    areaSlug: 'bay-ho',
    areaLabel: 'Bay Ho',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-04.jpg`, width: 1280, height: 960, alt: 'Living room after a standard clean by Metla House Cleaning, serving Bay Ho' }],
    text: 'Some homes feel good the second you open the door. A regular clean is usually the reason.\n\nStandard cleaning is available in Bay Ho, Clairemont, Bay Park and the rest of San Diego, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwgyle1p00dhjp08ksus14ly'],
  },
  {
    id: 'rc-2026-11-05',
    month: '2026-11',
    areaSlug: 'bay-ho',
    areaLabel: 'Bay Ho',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/bedroom-deep-clean-05.jpg`, width: 960, height: 1280, alt: 'Bedroom with twin beds after a deep clean by Metla House Cleaning, serving Bay Ho' }],
    text: 'When family comes to stay, you want them to feel at home from the first night. A fresh guest room does a lot of that work.\n\nWe do deep cleaning in Bay Ho and the neighborhoods around Mission Bay, and across San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'The nicest thing about a clean home is how little you think about it. You get back, drop your keys, and the evening is yours.\n\nStandard cleaning is available in Kearny Mesa, Serra Mesa, Linda Vista and all over San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwffldzd001il608tapiry8x'],
  },
  {
    id: 'rc-2026-11-07',
    month: '2026-11',
    areaSlug: 'kearny-mesa',
    areaLabel: 'Kearny Mesa',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bedroom-move-out-clean-07.jpg`, width: 960, height: 1280, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving Kearny Mesa' }],
    text: 'An empty room and a set of new keys is a good feeling. It is even better when the place is clean enough to unpack straight away.\n\nWe do move-in and move-out cleaning in Kearny Mesa and across San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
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
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/living-room-standard-clean-09.jpg`, width: 1280, height: 960, alt: 'Living room after a standard clean by Metla House Cleaning, serving Linda Vista' }],
    text: 'Friends text that they are five minutes away, and you are glad they are coming. That is a nice way to live.\n\nWe offer standard cleaning in Linda Vista, Kearny Mesa, Mission Valley and the rest of San Diego, weekly or every other week.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwjs7icn0010l307ehycqau6'],
  },
  {
    id: 'rc-2026-11-10',
    month: '2026-11',
    areaSlug: 'bay-park',
    areaLabel: 'Bay Park',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/kitchen-standard-clean-10.jpg`, width: 1280, height: 960, alt: 'Kitchen after a standard clean by Metla House Cleaning, serving Bay Park' }],
    text: 'A clean kitchen changes how the whole house feels. You want to cook, have people over, and stay a while.\n\nWe do standard cleaning every week or every other week in Bay Park and the neighborhoods nearby, from Bay Ho and Clairemont to Pacific Beach.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'Guests remember how a place made them feel when they opened the door. A fresh, welcoming room is where a good stay starts.\n\nWe handle vacation rental turnovers in Bay Park and around Mission Bay, and across San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'Dinner is better in a kitchen you are happy to walk into. So is breakfast, and so is the cup of coffee before anyone else is up.\n\nStandard cleaning is available in Serra Mesa, Kearny Mesa, Mission Valley and all over San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwffl8ln001al608zktu2yo9'],
  },
  {
    id: 'rc-2026-11-13',
    month: '2026-11',
    areaSlug: 'serra-mesa',
    areaLabel: 'Serra Mesa',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/bedroom-deep-clean-13.jpg`, width: 1280, height: 960, alt: 'Bedroom after a deep clean by Metla House Cleaning, serving Serra Mesa' }],
    text: 'The best compliment a home can get is a guest who sleeps in. That is what a fresh, quiet room is for.\n\nWe do deep cleaning in Serra Mesa and across San Diego, as a one-time visit or ahead of the holidays.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwgympfq000hl608cdmlxz6z'],
  },
  {
    id: 'rc-2026-11-14',
    month: '2026-11',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/bathroom-deep-clean-14.jpg`, width: 1280, height: 960, alt: 'Bathroom after a deep clean by Metla House Cleaning, serving University City' }],
    text: 'Guests notice the bathroom first. When it looks like this, they relax, and so do you.\n\nDeep cleaning is available in University City, La Jolla, Clairemont and the rest of San Diego. It is a good first visit before a regular schedule.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwjs6sgk000kl307ovto1c1g'],
  },
  {
    id: 'rc-2026-11-15',
    month: '2026-11',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bedroom-move-out-clean-15.jpg`, width: 1280, height: 960, alt: 'Bedroom after a move-out clean by Metla House Cleaning, serving University City', position: 'center 75%' }],
    text: 'The first night in a new place feels right when everything around you is fresh. You can put the boxes down and be home.\n\nWe do move-in and move-out cleaning in University City and all over San Diego, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'Your guests drop their bags, look around, and smile. The trip has started well, and you get to feel proud of your place.\n\nWe handle vacation rental turnovers between every stay in Pacific Beach, La Jolla and along the San Diego coast.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwgwco4z0010k208tza8vp57'],
  },
  {
    id: 'rc-2026-11-17',
    month: '2026-11',
    areaSlug: 'pacific-beach',
    areaLabel: 'Pacific Beach',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/dining-room-deep-clean-17.jpg`, width: 1280, height: 960, alt: 'Dining room after a deep clean by Metla House Cleaning, serving Pacific Beach' }],
    text: 'After a day at the beach, the best part is coming back to a home that feels fresh. Long dinners happen in homes like that.\n\nWe do deep cleaning in Pacific Beach and across San Diego, as a one-time visit or before a regular schedule.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'People remember a warm welcome long after the trip is over. It starts with the room they walk into.\n\nWe handle vacation rental turnovers between each stay in Mission Valley and all over San Diego, for condos, apartments and houses.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwjs6r0z000gl3071v36mvli'],
  },
  {
    id: 'rc-2026-11-19',
    month: '2026-11',
    areaSlug: 'mission-valley',
    areaLabel: 'Mission Valley',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR}/bathroom-move-out-clean-19.jpg`, width: 1280, height: 960, alt: 'Bathroom after a move-out clean by Metla House Cleaning, serving Mission Valley' }],
    text: 'Moving day goes better when the new place is ready for you. You open the door, and all that is left is to bring your things in.\n\nWe do move-in and move-out cleaning in Mission Valley, Linda Vista, Serra Mesa and the rest of San Diego.',
    approved: true,
    approvedDate: '2026-11-27',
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
    text: 'People who come for the coast want to feel on holiday the moment they walk in. A calm, welcoming living room does that.\n\nWe handle vacation rental turnovers between every stay in La Jolla, Pacific Beach and along the San Diego coast.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwiieoe7000di608e7k9q81n'],
  },
  {
    id: 'rc-2026-11-21',
    month: '2026-11',
    areaSlug: 'la-jolla',
    areaLabel: 'La Jolla',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR}/bedroom-deep-clean-21.jpg`, width: 1280, height: 960, alt: 'Bedroom after a deep clean by Metla House Cleaning, serving La Jolla' }],
    text: 'Waking up in a fresh, quiet bedroom is a good start to any day. It is a small thing, and you feel it every morning.\n\nDeep cleaning is available in La Jolla, University City and across San Diego, as a one-time visit or a few times a year.',
    approved: true,
    approvedDate: '2026-11-27',
    sourcePhotoIds: ['cmwjs6pgq000cl307gxlujan4'],
  },
  {
    id: 'rc-2026-11-22',
    month: '2026-11',
    areaSlug: 'linda-vista',
    areaLabel: 'Linda Vista',
    serviceSlug: 'post-construction-cleaning',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/kitchen-post-construction-clean-22.jpg`, width: 960, height: 540, alt: 'Kitchen after a post-construction clean by Metla House Cleaning, serving Linda Vista' }],
    text: 'The best part of a kitchen remodel is the first meal in it. Everything is new, and it is finally yours to use.\n\nWe do post-construction cleaning in Linda Vista and across San Diego, after a remodel or a renovation.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwed10p3000yl008g1hgi8ps'],
  },
  {
    id: 'rc-2026-11-23',
    month: '2026-11',
    areaSlug: 'kearny-mesa',
    areaLabel: 'Kearny Mesa',
    serviceSlug: 'post-construction-cleaning',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/living-room-post-construction-clean-23.jpg`, width: 960, height: 540, alt: 'Living room after a post-construction clean by Metla House Cleaning, serving Kearny Mesa' }],
    text: 'New floors look their best on the first day you get to use them. You stand in the doorway for a minute before anything goes back in.\n\nPost-construction cleaning is available in Kearny Mesa, Serra Mesa, Clairemont and the rest of San Diego, once the work is finished.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwed50fe0026l607wwyjusp8'],
  },
  {
    id: 'rc-2026-11-24',
    month: '2026-11',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'post-construction-cleaning',
    serviceLabel: 'Post-construction cleaning',
    photos: [{ src: `${DIR}/bathroom-post-construction-clean-24.jpg`, width: 960, height: 540, alt: 'Bathroom after a post-construction clean by Metla House Cleaning, serving University City' }],
    text: 'A remodel feels finished the day you walk through it in socks. The new room finally looks the way you pictured it.\n\nWe offer post-construction cleaning in University City, La Jolla and all over San Diego, before you move back in.',
    approved: true,
    approvedDate: '2026-11-30',
    sourcePhotoIds: ['cmwiemzk60014js08cub1peoe'],
  },
  {
    id: 'rc-2026-12-01',
    month: '2026-12',
    areaSlug: 'clairemont',
    areaLabel: 'Clairemont',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/dining-room-standard-clean-01.jpg`, width: 1280, height: 720, alt: 'Dining room after a standard clean by Metla House Cleaning, serving Clairemont' }],
    text: 'Dinner tastes better when nobody had to tidy up first. You sit down, and the evening is already going well.\n\nWe offer standard cleaning in Clairemont, Bay Ho, Bay Park and the rest of San Diego, weekly, every other week or once a month.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwmjjaey0010ld082q0db1fj'],
  },
  {
    id: 'rc-2026-12-02',
    month: '2026-12',
    areaSlug: 'bay-ho',
    areaLabel: 'Bay Ho',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-standard-clean-02.jpg`, width: 1280, height: 720, alt: 'Living room after a standard clean by Metla House Cleaning, serving Bay Ho' }],
    text: 'Sunday mornings are slower in a clean house. You make coffee, pick a spot, and stay there.\n\nStandard cleaning is available in Bay Ho, Clairemont, Kearny Mesa and across San Diego, every week or every other week.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx5216ag002il808exn3z3nb'],
  },
  {
    id: 'rc-2026-12-03',
    month: '2026-12',
    areaSlug: 'kearny-mesa',
    areaLabel: 'Kearny Mesa',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR_2026_12}/bedroom-deep-clean-03.jpg`, width: 1280, height: 720, alt: 'Bedroom after a deep clean by Metla House Cleaning, serving Kearny Mesa' }],
    text: 'A fresh bedroom is one of the small good things. You notice it when you walk in, and again when you wake up.\n\nWe do deep cleaning in Kearny Mesa, Serra Mesa, Linda Vista and all over San Diego, as a one-time visit or before a regular schedule.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwmkk7mo000ml808vc8ppmpz'],
  },
  {
    id: 'rc-2026-12-04',
    month: '2026-12',
    areaSlug: 'linda-vista',
    areaLabel: 'Linda Vista',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-in/move-out cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-move-out-clean-04.jpg`, width: 1280, height: 720, alt: 'Living room after a move-out clean by Metla House Cleaning, serving Linda Vista' }],
    text: 'A new place feels like yours the moment you set the first box down. All that is left is deciding where the couch goes.\n\nMove-in and move-out cleaning is available in Linda Vista, Mission Valley, Kearny Mesa and the rest of San Diego, for renters, owners and property managers.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwr40vq6002bl708fsq2dbqn'],
  },
  {
    id: 'rc-2026-12-05',
    month: '2026-12',
    areaSlug: 'bay-park',
    areaLabel: 'Bay Park',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR_2026_12}/kitchen-vacation-rental-clean-05.jpg`, width: 1280, height: 720, alt: 'Kitchen after a vacation rental clean by Metla House Cleaning, serving Bay Park' }],
    text: 'Guests who cook on holiday are the ones who feel at home. A kitchen they are happy to use is a good start.\n\nWe handle vacation rental turnovers between every stay in Bay Park, Pacific Beach and around Mission Bay.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmxcgwkn70038l007pmn80m5y'],
  },
  {
    id: 'rc-2026-12-06',
    month: '2026-12',
    areaSlug: 'serra-mesa',
    areaLabel: 'Serra Mesa',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR_2026_12}/bathroom-standard-clean-06.jpg`, width: 1280, height: 720, alt: 'Bathroom after a standard clean by Metla House Cleaning, serving Serra Mesa' }],
    text: 'Mornings go better in a bathroom you like walking into. It is a quiet five minutes before the day starts.\n\nWe offer standard cleaning in Serra Mesa, Kearny Mesa, Mission Valley and all over San Diego, weekly or every other week.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwmjpgfz001xjs07n3ihb1fc'],
  },
  {
    id: 'rc-2026-12-07',
    month: '2026-12',
    areaSlug: 'university-city',
    areaLabel: 'University City',
    serviceSlug: 'deep-cleaning',
    serviceLabel: 'Deep cleaning',
    photos: [{ src: `${DIR_2026_12}/living-room-deep-clean-07.jpg`, width: 1280, height: 720, alt: 'Living room after a deep clean by Metla House Cleaning, serving University City' }],
    text: 'Having people over is easy when the house is ready before you are. You open the door and enjoy your own party.\n\nDeep cleaning is available in University City, La Jolla, Clairemont and across San Diego, as a one-time visit or ahead of the holidays.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmwmkjrq10001l808mekavel3'],
  },
  {
    id: 'rc-2026-12-08',
    month: '2026-12',
    areaSlug: 'pacific-beach',
    areaLabel: 'Pacific Beach',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR_2026_12}/bedroom-vacation-rental-clean-08.jpg`, width: 1280, height: 720, alt: 'Bedroom after a vacation rental clean by Metla House Cleaning, serving Pacific Beach' }],
    text: 'The first thing guests do is look at the bedroom. When it feels fresh, they put their bags down and the holiday starts.\n\nVacation rental turnovers are available in Pacific Beach, Bay Park and along the San Diego coast, between every stay.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmxccuoro000nl108tr7oal4r'],
  },
  {
    id: 'rc-2026-12-09',
    month: '2026-12',
    areaSlug: 'mission-valley',
    areaLabel: 'Mission Valley',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR_2026_12}/living-room-vacation-rental-clean-09.jpg`, width: 1280, height: 720, alt: 'Living room after a vacation rental clean by Metla House Cleaning, serving Mission Valley' }],
    text: 'Guests settle in fast when the living room feels calm. They sit down, look around, and decide they picked well.\n\nWe handle vacation rental turnovers in Mission Valley, Linda Vista and all over San Diego, for condos, apartments and houses.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmxcgqrqv0026jq07dzl99esy'],
  },
  {
    id: 'rc-2026-12-10',
    month: '2026-12',
    areaSlug: 'la-jolla',
    areaLabel: 'La Jolla',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR_2026_12}/dining-room-vacation-rental-clean-10.jpg`, width: 1280, height: 720, alt: 'Dining room after a vacation rental clean by Metla House Cleaning, serving La Jolla' }],
    text: 'Long breakfasts are part of a good trip. A bright, fresh room keeps people at the table.\n\nVacation rental turnovers are available in La Jolla, University City and along the San Diego coast, between every stay.',
    approved: true,
    approvedDate: '2026-12-09',
    sourcePhotoIds: ['cmx2fjgjz000pl3081tydyoil'],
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

/** Approved entries for one service page (empty unless the page is public): newest first,
 *  one per area while there are areas left, then the next newest to fill up to `limit`. */
export function getRecentCleansForService(serviceSlug: string, limit = 4): RecentClean[] {
  if (!isRecentCleansPublic()) return [];
  const all = getApprovedRecentCleans().filter((e) => e.serviceSlug === serviceSlug);
  const picked: RecentClean[] = [];
  const areas = new Set<string>();
  for (const e of all) {
    if (picked.length >= limit) break;
    const area = e.areaSlug ?? e.areaLabel;
    if (!areas.has(area)) {
      areas.add(area);
      picked.push(e);
    }
  }
  for (const e of all) {
    if (picked.length >= limit) break;
    if (!picked.includes(e)) picked.push(e);
  }
  return picked;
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
