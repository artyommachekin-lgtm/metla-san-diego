import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RecentCleanCard from '@/components/RecentCleanCard';
import { getApprovedRecentCleans, isRecentCleansPublic, type RecentClean } from '@/data/recent-cleans';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

const pageTitle = 'Recent Cleans in San Diego | Metla House Cleaning';
const pageDescription =
  "Real jobs from Metla's San Diego cleaners, month by month: vacation rental turnovers, standard cleans and move-outs, each approved before it goes up.";

export function generateMetadata(): Metadata {
  if (!isRecentCleansPublic()) return { robots: { index: false } };
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: '/recent-cleans' },
    openGraph: { images: DEFAULT_OG_IMAGES, title: pageTitle, description: pageDescription, url: '/recent-cleans' },
    twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
  };
}

// Groups by area label, in the order of each area's newest job.
function groupByArea(entries: RecentClean[]) {
  const groups: { label: string; slug?: string; entries: RecentClean[] }[] = [];
  for (const e of entries) {
    let g = groups.find((x) => x.label === e.areaLabel);
    if (!g) {
      g = { label: e.areaLabel, slug: e.areaSlug, entries: [] };
      groups.push(g);
    }
    g.entries.push(e);
  }
  return groups;
}

export default function RecentCleansPage() {
  // Safety switch: below 8 approved entries the page does not exist.
  if (!isRecentCleansPublic()) notFound();
  const groups = groupByArea(getApprovedRecentCleans());

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Recent Cleans in San Diego</h1>
          <p className="text-lg text-slate-300">Real homes and rentals, photographed right after the work was done.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl text-slate-700 leading-relaxed space-y-4">
          <p>
            These are real jobs from the last few weeks, photographed by our cleaners right after they finished, and posted
            here only after the owner of Metla House Cleaning has looked at every photo and every word. Nothing is staged and
            nothing comes from a stock library. You will see whole rooms rather than close-ups, because that is how a home
            actually feels when you walk back in.
          </p>
          <p>
            Each entry names the month, the service and, when our job record says so, the neighborhood; otherwise it simply
            says the city. We never name the client, the cleaner, the street or the building. Most of what you will see is{' '}
            <Link href="/service/vacation-rental-cleaning-airbnb" className="text-teal-700 underline">vacation rental turnovers</Link>,{' '}
            <Link href="/service/standard-cleaning" className="text-teal-700 underline">standard cleans</Link> and{' '}
            <Link href="/service/move-in-out-cleaning" className="text-teal-700 underline">move-outs</Link>, the jobs we do most
            often across San Diego County. Browse every neighborhood we serve on our{' '}
            <Link href="/locations" className="text-teal-700 underline">San Diego service areas</Link> page.
          </p>
          <p>
            New jobs are added as the owner approves them. When a job comes from a neighborhood we have a page for, it also
            appears on that neighborhood&apos;s page, so you can see the work done close to home.
          </p>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.label} className="pb-12">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
              {g.slug ? (
                <Link href={`/location/${g.slug}`} className="hover:text-teal-700">House cleaning in {g.label}</Link>
              ) : (
                <>{g.label}</>
              )}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {g.entries.map((e) => (
                <RecentCleanCard key={e.id} entry={e} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-teal-700 text-white text-center">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-serif font-bold mb-4">Want your home to feel like this?</h2>
          <p className="text-teal-100 mb-8">Request a quote online in about a minute.</p>
          <Link href="/booking" className="inline-block bg-white text-teal-900 px-8 py-4 rounded-sm font-bold hover:bg-slate-100">
            Book a cleaning
          </Link>
        </div>
      </section>
    </div>
  );
}
