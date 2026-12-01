import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES, COMPANY_NAME } from '@/constants';
import ServicePageContent from './ServicePageContent';
import RecentCleansServiceBlock from '@/components/RecentCleansServiceBlock';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

// SEO-optimized meta descriptions per service
const SERVICE_META_DESCRIPTIONS: Record<string, string> = {
  'standard-cleaning': 'Weekly, biweekly or monthly house cleaning in San Diego: dusting, floors, bathrooms and kitchen on a 50-point checklist. Licensed, bonded and insured.',
  'deep-cleaning': 'Deep cleaning in San Diego, La Jolla and Coronado: baseboards, ceiling fans, blinds, cabinet fronts and appliance exteriors. Licensed, bonded and insured.',
  'post-construction-cleaning': 'Post-renovation cleaning in San Diego: drywall dust, window tracks, cabinet interiors, vent screens, safe for new finishes. Licensed, bonded and insured.',
  'vacation-rental-cleaning-airbnb': 'Airbnb and VRBO turnovers in San Diego for the 11am-to-3pm window: fresh linens, restocked bathrooms, damage photos. Licensed, bonded and insured.',
  'move-in-out-cleaning': 'Move-in/move-out cleaning in San Diego: inside cabinets, fridge and oven, interior windows, to property-manager standards. Licensed, bonded and insured.',
};

// Service-specific title overrides (for SEO — most descriptive than default "${service.title} San Diego")
const SERVICE_TITLE_OVERRIDES: Record<string, string> = {
  'post-construction-cleaning': 'Post-Construction Cleaning San Diego',
  'vacation-rental-cleaning-airbnb': 'Airbnb Turnover Cleaning San Diego',
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = SERVICES.find(s => s.slug === params.slug);
  if (!service) return {};

  const titleOverride = SERVICE_TITLE_OVERRIDES[service.slug];
  const title = titleOverride
    ? `${titleOverride} | ${COMPANY_NAME}`
    : `${service.title} San Diego | ${COMPANY_NAME}`;
  const description = SERVICE_META_DESCRIPTIONS[service.slug] || service.shortDescription;

  return {
    title,
    description,
    alternates: { canonical: `/service/${params.slug}` },
    openGraph: {
      type: 'website',
      images: DEFAULT_OG_IMAGES,
      title,
      description,
      url: `/service/${params.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default function ServiceRoute({ params }: { params: { slug: string } }) {
  const service = SERVICES.find(s => s.slug === params.slug);
  if (!service) notFound();

  return <ServicePageContent slug={params.slug} recentCleans={<RecentCleansServiceBlock serviceSlug={params.slug} />} />;
}
