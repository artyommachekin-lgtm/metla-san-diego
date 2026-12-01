export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  /** Opening line under the H1 on the service's own page; falls back to shortDescription. */
  heroIntro?: string;
  fullDescription: string;
  iconName: string;  // Changed from icon: LucideIcon to string
  benefits: string[];
  slug: string;
  checklist?: Record<string, string[]>;
  focusPoints?: {
    title: string;
    description: string;
    iconName?: string;  // Changed from icon to iconName
  }[];
  suitability?: {
    title?: string;
    text: string;
    points: string[];
    footer: string;
  };
}

import { LocationType } from './src/config/site-config';

export interface Location {
  name: string;
  slug: string;
  description: string;
  metaDescription?: string;
  detailedContent: string;
  keywords: string[];
  type: LocationType;
  popularServiceIds?: string[];
  // Enhanced content fields
  tagline?: string;
  housingTypes?: string[];
  landmarks?: string[];
  neighborhoods?: string[];
  cleaningChallenges?: {
    title: string;
    description: string;
  }[];
  propertyManagerContent?: string;
  zipCodes?: string[];
  /** Neighbouring areas listed first under "We Also Serve Nearby Areas" (the rest fill by type). */
  nearbySlugs?: string[];
  contentSections?: {
    title: string;
    content: string;
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  gbpUrl?: string;
  mapEmbedUrl?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  phone?: string;
  phoneIntl?: string;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}