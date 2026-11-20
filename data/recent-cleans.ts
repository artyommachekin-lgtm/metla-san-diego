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
 * Rules for entries: month and year only (never the day); the area only when the
 * job record names it (otherwise the city); never the client, the cleaner, the
 * building, the street or the price; no promised outcomes; never how long the job
 * took. Photos: whole rooms, re-saved without EXIF/GPS data, descriptive names.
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
  /** Location slug (san-diego-locations.ts) — only when the job record names the area. */
  areaSlug?: string;
  /** What the entry says about where: the named area, or the city. */
  areaLabel: string;
  serviceSlug: string;
  serviceLabel: string;
  photos: RecentCleanPhoto[];
  /** 40–80 words, the owner's voice: the feeling, not a description of the picture. */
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
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-kitchen-san-diego.jpg`, width: 1200, height: 900, alt: 'Clean kitchen after a vacation rental turnover in San Diego' }],
    text: 'The next guests will drop their bags, open the cabinets and find everything where the listing said it would be. That easy first hour is what a turnover is for. The host gets to take the evening off instead of thinking about check-in. We handle Airbnb and VRBO turnovers like this one across San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwil9el7004jlb08ddtwyew0'],
  },
  {
    id: 'rc-2026-11-02',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-bedroom-san-diego.jpg`, width: 1200, height: 900, alt: 'Made bed with fresh towels after a vacation rental turnover in San Diego' }],
    text: 'A bedroom should feel like nobody slept in it last night. Guests sense that before they notice anything else, and they settle in faster for it. For the host, it is one less thing to think about between one checkout and the next arrival. Vacation rental turnovers across San Diego, from the coast to the canyons.',
    approved: false,
    sourcePhotoIds: ['cmwgwco4z0010k208tza8vp57'],
  },
  {
    id: 'rc-2026-11-03',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-bathroom-san-diego.jpg`, width: 900, height: 1200, alt: 'Clean bathroom vanity and shower after a vacation rental turnover in San Diego' }],
    text: 'Guests notice the bathroom first. When it feels fresh and ready, they relax, and so does the host. That is why the bathroom gets the most care on every turnover we do. This one was reset between stays at a San Diego vacation rental, ready for whoever walks in next.',
    approved: false,
    sourcePhotoIds: ['cmwfhck5t002il508dc8z8715'],
  },
  {
    id: 'rc-2026-11-04',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-living-room-san-diego.jpg`, width: 1200, height: 900, alt: 'Clean living room with sofa and fireplace after a vacation rental turnover in San Diego' }],
    text: 'A living room should feel like an invitation to sit down. After this turnover, the next guests could walk in, kick off their shoes and claim the sofa as if the place had been waiting just for them. That is the feeling a host wants every guest to have. Vacation rental turnovers across San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwgyle1p00dhjp08ksus14ly'],
  },
  {
    id: 'rc-2026-11-05',
    month: '2026-11',
    areaSlug: 'mission-valley',
    areaLabel: 'Mission Valley',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [
      { src: `${DIR}/standard-clean-living-room-mission-valley.jpg`, width: 1200, height: 675, alt: 'Clean living room after a standard clean in Mission Valley' },
      { src: `${DIR}/standard-clean-kitchen-mission-valley.jpg`, width: 1200, height: 675, alt: 'Clean kitchen after a standard clean in Mission Valley' },
    ],
    text: 'Coming home to a clean place on a weeknight changes the whole evening. The kitchen is ready for dinner, the living room is ready for doing nothing at all, and the weekend stays free. This was a standard clean in Mission Valley, the kind of visit that keeps a busy home feeling calm.',
    approved: false,
    sourcePhotoIds: ['cmwffknrn000pl608r7xk6wgj', 'cmwffl8ln001al608zktu2yo9'],
  },
  {
    id: 'rc-2026-11-06',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-bedroom-san-diego-2.jpg`, width: 900, height: 1200, alt: 'Bright bedroom with a made king bed after a vacation rental turnover in San Diego' }],
    text: 'After a long day at the beach, the next guests will want one thing: a calm room and a bed that feels like theirs. That is the welcome a turnover sets up. The host gets to relax too, knowing the place is ready before the first suitcase rolls in. Vacation rental turnovers across San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwich0wb002fig08p4vkc58g'],
  },
  {
    id: 'rc-2026-11-07',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [
      { src: `${DIR}/vacation-rental-living-room-san-diego-2.jpg`, width: 900, height: 1200, alt: 'Clean living room after a vacation rental turnover in San Diego' },
      { src: `${DIR}/vacation-rental-bedroom-san-diego-3.jpg`, width: 900, height: 1200, alt: 'Made bed in a clean bedroom after a vacation rental turnover in San Diego' },
    ],
    text: 'The best compliment a rental gets is when guests feel at home right away. A tidy living room to land in, a bedroom ready for a long sleep, nothing left behind by anyone else. Between stays we reset the whole place so the host can hand over the keys with confidence. San Diego vacation rental turnovers.',
    approved: false,
    sourcePhotoIds: ['cmwiieoe7000di608e7k9q81n', 'cmwiifcus0011i6089yq0837p'],
  },
  {
    id: 'rc-2026-11-08',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-twin-bedroom-san-diego.jpg`, width: 900, height: 1200, alt: 'Bedroom with two made twin beds after a vacation rental turnover in San Diego' }],
    text: 'Some rentals host families, some host two friends on a long-planned trip. Either way, the room should feel ready for them, not for the people who just left. That is the job between stays, and it is the part of hosting we are glad to take off a host’s plate in San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwici3zi004nig08lvk3e9kj'],
  },
  {
    id: 'rc-2026-11-09',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'vacation-rental-cleaning-airbnb',
    serviceLabel: 'Vacation rental turnover',
    photos: [{ src: `${DIR}/vacation-rental-dining-room-san-diego.jpg`, width: 1200, height: 900, alt: 'Clean dining room with table and chairs after a vacation rental turnover in San Diego' }],
    text: 'The first dinner of a trip usually happens around a table like this, with takeout bags and plans for tomorrow. We want that table to feel like it was waiting for them. For the host, a turnover like this means the next stay starts on the right foot. Vacation rental cleaning across San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwjs7k2p0014l307dba4ohci'],
  },
  {
    id: 'rc-2026-11-10',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/standard-clean-bedroom-san-diego.jpg`, width: 900, height: 1200, alt: 'Clean bedroom with hardwood floor after a standard clean in San Diego' }],
    text: 'There is a particular kind of quiet in a bedroom that has just been cleaned: the air fresh, nothing asking for your attention. You walk in at the end of the day and simply rest. That is what a standard clean gives back, in homes all over San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwb7oilx001xla070w6u7isj'],
  },
  {
    id: 'rc-2026-11-11',
    month: '2026-11',
    areaLabel: 'San Diego',
    serviceSlug: 'move-in-out-cleaning',
    serviceLabel: 'Move-out cleaning',
    photos: [{ src: `${DIR}/move-out-living-room-san-diego.jpg`, width: 900, height: 1200, alt: 'Empty, clean living room after a move-out clean in San Diego' }],
    text: 'Handing back the keys feels lighter when the empty rooms are ready for whoever comes next. Our move-out cleans are designed to meet property-manager standards, which lets you focus on the new place instead of the old one. Move-in and move-out cleaning for renters and owners across San Diego.',
    approved: false,
    sourcePhotoIds: ['cmwed70vw0012l008ah2pfkch'],
  },
  {
    id: 'rc-2026-11-12',
    month: '2026-11',
    areaLabel: 'Chula Vista',
    serviceSlug: 'standard-cleaning',
    serviceLabel: 'Standard cleaning',
    photos: [{ src: `${DIR}/standard-clean-sitting-room-chula-vista.jpg`, width: 900, height: 1200, alt: 'Clean sitting area with two armchairs after a standard clean in Chula Vista' }],
    text: 'Every home has a corner meant for slowing down, a spot for a cup of coffee on a Sunday morning. When the house is clean, that corner finally gets used. This was a standard clean in Chula Vista, and that kind of slow morning is exactly what we hope it gave back.',
    approved: false,
    sourcePhotoIds: ['cmwi9ggi2007tjn08ehxnyr6x'],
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
