import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCATIONS, COMPANY_NAME } from '@/constants';
import LocationPageContent from './LocationPageContent';
import RecentCleansBlock from '@/components/RecentCleansBlock';
import { DEFAULT_OG_IMAGES, fitTitle } from '@/utils/seo';

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({
    slug: location.slug,
  }));
}

// Per-location title overrides (CTR-tuned for high-impression underperformers)
const LOCATION_TITLE_OVERRIDES: Record<string, string> = {
  'coronado': 'Coronado House Cleaning — Salt-Air Specialists | Metla',
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const location = LOCATIONS.find(l => l.slug === params.slug);
  if (!location) return {};

  const title = LOCATION_TITLE_OVERRIDES[params.slug]
    || fitTitle(
      `Top-Rated House Cleaning in ${location.name}, San Diego | Metla`,
      `Top-Rated House Cleaning in ${location.name} | Metla`,
    );
  const description = location.metaDescription || `House cleaning in ${location.name}, San Diego: ${location.description} Licensed, bonded and insured.`;

  return {
    title,
    description,
    alternates: { canonical: `/location/${params.slug}` },
    openGraph: {
      type: 'website',
      images: DEFAULT_OG_IMAGES,
      title,
      description,
      url: `/location/${params.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default function LocationRoute({ params }: { params: { slug: string } }) {
  const location = LOCATIONS.find(l => l.slug === params.slug);
  if (!location) notFound();

  return (
    <LocationPageContent
      slug={params.slug}
      recentCleans={<RecentCleansBlock areaSlug={params.slug} areaName={location!.name} />}
    />
  );
}
