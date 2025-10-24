/**
 * Accommodation Data Types
 */
export interface RoomAmenity {
  id: string;
  name: string;
  icon?: string;
}

export interface AccommodationBase {
  id: string;
  slug: string;
  name: string;
  type: 'room' | 'suite' | 'villa';
  bedConfiguration: string;
  sizeInSqm: number;
  sizeInSqft: number;
  viewType: string;
  description: string;
  longDescription: string;
  maxOccupancy: number;
  features: RoomAmenity[];
  bathAmenities: RoomAmenity[];
  techAmenities: RoomAmenity[];
  images: string[];
  galleryImages: string[];
  videoUrl?: string;
  pricing?: {
    basePrice: number;
    currency: string;
    lastUpdated: string;
  };
}

export interface Room extends AccommodationBase {
  type: 'room';
}

export interface Suite extends AccommodationBase {
  type: 'suite';
  hasLivingArea: boolean;
}

export interface Villa extends AccommodationBase {
  type: 'villa';
  hasPrivatePool: boolean;
  hasPrivateKitchen: boolean;
  butlerService: boolean;
}

export type Accommodation = Room | Suite | Villa;

/**
 * Dining Venue Data Types
 */
export interface MenuFile {
  name: string;
  url: string;
}

export interface DiningVenue {
  id: string;
  slug: string;
  name: string;
  type: 'restaurant' | 'bar' | 'cafe';
  cuisine: string;
  tagline: string;
  description: string;
  longDescription: string;
  operatingHours: {
    open: string;
    close: string;
  };
  phone: string;
  images: string[];
  menus: MenuFile[];
  bookingUrl?: string;
  videoUrl?: string;
  features: string[];
}

/**
 * Facility Data Types
 */
export interface Facility {
  id: string;
  slug: string;
  name: string;
  type: 'spa' | 'gym' | 'pool';
  description: string;
  longDescription: string;
  operating24_7: boolean;
  operatingHours?: {
    open: string;
    close: string;
  };
  services: string[];
  equipment?: string[];
  images: string[];
  features: RoomAmenity[];
}

/**
 * Event Venue Data Types
 */
export interface EventVenue {
  id: string;
  slug: string;
  name: string;
  type: 'meeting' | 'wedding';
  capacity: number;
  squareFeet?: number;
  description: string;
  longDescription: string;
  features: string[];
  images: string[];
  subVenues?: {
    name: string;
    capacity: number;
    description: string;
  }[];
  packages?: EventPackage[];
}

export interface EventPackage {
  id: string;
  name: string;
  description: string;
  capacity: number;
  price?: number;
  features: string[];
}

/**
 * Offer/Promotion Data Types
 */
export interface Offer {
  id: string;
  slug: string;
  title: string;
  category: 'accommodation' | 'dining' | 'spa' | 'health-club' | 'event';
  description: string;
  longDescription: string;
  image: string;
  validFrom: string;
  validUntil?: string;
  discount?: {
    percentage?: number;
    amount?: number;
  };
  terms?: string;
}

/**
 * Press Release/Article Data Types
 */
export interface PressRelease {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  publishedDate: string;
  image: string;
  author?: string;
  tags: string[];
}

/**
 * Gallery Data Types
 */
export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  category: 'overview' | 'room' | 'villa' | 'wedding' | 'spa' | 'pool' | 'dining';
  title?: string;
  description?: string;
}

export interface GalleryCategory {
  id: string;
  name: string;
  slug: string;
  images: GalleryImage[];
}

/**
 * Award Data Types
 */
export interface Award {
  id: string;
  name: string;
  organization: string;
  year: number;
  image: string;
  category?: string;
  link?: string;
}

/**
 * Footer Data Types
 */
export interface SocialLink {
  id: string;
  platform:
    | 'facebook'
    | 'instagram'
    | 'twitter'
    | 'youtube'
    | 'tiktok'
    | 'linkedin'
    | 'tripadvisor';
  url: string;
  ariaLabel: string;
}

export interface FooterLink {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
  target?: '_blank' | '_self';
}

export interface BrandLogo {
  id: string;
  name: string;
  url: string;
  link: string;
  alt: string;
}

export interface NewsletterFormData {
  firstName: string;
  lastName: string;
  email: string;
  agreeToPrivacy: boolean;
  agreeToEmails: boolean;
}

/**
 * Attraction/Neighborhood Data Types
 */
export interface LocalAttraction {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  distance?: string;
  walkingTime?: string;
}

/**
 * FAQ Data Types
 */
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

/**
 * Static Content Data Types
 */
export interface StaticPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  lastUpdated: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  mapEmbedUrl?: string;
  departments: {
    name: string;
    contact: string;
    email: string;
  }[];
}

/**
 * Pagination Types
 */
export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationInfo;
}

/**
 * Locale Types
 */
export type Locale = 'en' | 'id' | 'ru' | 'ko' | 'zh' | 'ar';

/**
 * Component Props Types
 */
export interface HeroImageSlide {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

export interface HeroImageProps {
  images?: HeroImageSlide[];
  title?: string;
  subtitle?: string;
  video?: string;
  isAnimated?: boolean;
  enable360?: boolean;
  enableBookWidget?: boolean;
}

/**
 * Common Props Types
 */
export interface PageParams {
  params: Promise<{
    locale: Locale;
  }>;
}

export interface DynamicPageParams {
  params: Promise<{
    locale: Locale;
    slug?: string;
    venue?: string;
    facility?: string;
  }>;
}

/**
 * Homepage Section Component Props Types
 */
export interface AccommodationCardItem {
  id: string;
  title: string;
  image: string;
  href: string;
  alt?: string;
}

export interface DiningCardSection {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  href: string;
}

export interface AccomodationSectionProps {
  locale: Locale;
  accommodations?: AccommodationCardItem[];
  dining?: DiningCardSection;
}

/**
 * Wellness Section Component Types
 */
export interface WellnessItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  alt?: string;
}

export interface WellnessSectionProps {
  locale: Locale;
  items?: WellnessItem[];
}

/**
 * Wedding and Events Section Component Types
 */
export interface WeddingAndEventsSectionProps {
  locale: Locale;
}

/**
 * Social Media Section Component Types
 */
export interface SocialSectionProps {
  locale: Locale;
}

/**
 * Map Section Component Types
 */
export interface ImageSources {
  src1280: string;
  src640: string;
  src400: string;
}

export interface MapImageData {
  avif: ImageSources;
  webp: ImageSources;
  png: ImageSources;
  alt: string;
}

export interface PDFLink {
  label: string;
  url: string;
}

export interface ShuttleService {
  schedule: string;
  destination: string;
  times: string[];
}

export interface MapSectionData {
  mapImage: MapImageData;
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  checkInTime: string;
  checkOutTime: string;
  minimumAge: number;
  shuttleService: ShuttleService;
  pdfLinks: PDFLink[];
  resortMapUrl: string;
}

export interface MapSectionProps {
  locale: Locale;
  data?: MapSectionData;
}
