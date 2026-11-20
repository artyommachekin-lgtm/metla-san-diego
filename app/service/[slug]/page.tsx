import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICES, COMPANY_NAME } from '@/constants';
import ServicePageContent from './ServicePageContent';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

// SEO-optimized meta descriptions per service
const SERVICE_META_DESCRIPTIONS: Record<string, string> = {
  'standard-cleaning': 'Weekly, biweekly or monthly house cleaning in San Diego: dusting, floors, bathrooms and kitchen on a 50-point checklist, by 1-2 insured cleaners.',
  'deep-cleaning': 'Whole-home deep cleaning in San Diego, La Jolla and Coronado: baseboards, ceiling fans, blinds, cabinet fronts and appliance exteriors, room by room.',
  'post-construction-cleaning': 'Drywall dust and post-renovation cleaning in San Diego: fine dust extraction, window tracks, cabinet interiors and vent screens, safe for new finishes.',
  'vacation-rental-cleaning-airbnb': 'Airbnb and VRBO turnovers in San Diego built around the 11am-to-3pm window: fresh linens, restocked bathrooms, damage photos, guest-ready staging.',
  'move-in-out-cleaning': 'Move-in and move-out cleaning in San Diego: inside cabinets, fridge and oven, interior windows and sanitizing, designed to meet property-manager standards.',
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

  return <ServicePageContent slug={params.slug} />;
}
