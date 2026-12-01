import type { Metadata } from 'next';
import FAQContent from './FAQContent';
import { COMPANY_NAME } from '@/constants';
import { DEFAULT_OG_IMAGES } from '@/utils/seo';

const pageTitle = `Frequently Asked Questions | ${COMPANY_NAME} San Diego`;
const pageDescription = 'Answers about house cleaning in San Diego: pricing, scheduling, what each service includes, payment, and our 24-hour satisfaction commitment.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/faq' },
  openGraph: {
    type: 'website',
    images: DEFAULT_OG_IMAGES,
    title: pageTitle,
    description: pageDescription,
    url: '/faq',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
};

export default function FAQPage() {
  return <FAQContent />;
}
