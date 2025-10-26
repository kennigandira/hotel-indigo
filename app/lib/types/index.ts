export interface RoomAmenity {
  id: string;
  name: string;
  icon?: string;
}

export interface RoomCapacity {
  baseCapacity: {
    adults: number;
    children: number;
  };
  maxCapacity: {
    adults: number;
    children: number;
  };
  extraBedOptions: {
    maxExtraBeds: number;
    maxBabyCots: number;
    maxTotalExtra: number;
  };
  pricing: {
    babyCotFreeAgeLimit: number;
    extraBedChargeable: boolean;
  };
}

export interface BedConfiguration {
  type: 'kingBed' | 'singleBed';
  quantity: number;
}

export interface AccomodationRoomSize {
  sizeInSqm: number;
  sizeInSqft: number;
}

export enum AccomodationViews {
  SurroundingNeighborhood = 'surroundingNeighborhood',
  Garden = 'garden',
  PartialOcean = 'partialOcean',
  SwimmingPool = 'swimmingPool',
  LushGarden = 'lushGarden',
  CourteyardArea = 'courtyardArea',
  Elevated = 'elevated',
  Ocean = 'ocean',
}

export interface Accommodation {
  id: string;
  slug: string;
  name: string;
  type: 'room' | 'suite' | 'villa';
  bedConfiguration: BedConfiguration[];
  size: AccomodationRoomSize;
  viewType: AccomodationViews[];
  description: string;
  roomCapacity: RoomCapacity;
  features: RoomAmenity[];
  bathAmenities: RoomAmenity[];
  techAmenities: RoomAmenity[];
  images: string[];
  videoUrl?: string;
  heroImage?: HeroImageSlide;
}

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
  type: 'spa' | 'gym' | 'activities';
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
  bookingUrl?: string;
  menuUrl?: string;
  activities?: {
    name: string;
    price?: number;
    isFree: boolean;
    venue?: string;
    image?: string;
  }[];
  heroImage?: HeroImageSlide;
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
  images?: string[];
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
  htmlContent?: string;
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

export interface AwardItem {
  title: string;
  organization?: string;
  link?: string;
}

export interface AwardYear {
  year: number;
  awards: AwardItem[];
  disclaimer?: string;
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
 * ImageAndText Component Types
 */
export interface MetadataItem {
  id: string;
  label: string;
  value: string;
}

export interface AmenityItem {
  id: string;
  name: string;
  icon?: string;
}

export interface AmenityCategory {
  id: string;
  title: string;
  items: AmenityItem[];
}

export interface VideoModalData {
  url: string;
  title: string;
}

/**
 * Wedding and Events Section Component Types
 */
export interface WeddingAndEventsSectionProps {
}

/**
 * Social Media Section Component Types
 */
export interface SocialSectionProps {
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
  data?: MapSectionData;
}

/**
 * Venue Capacity Chart Types
 */
export interface VenueCapacity {
  name: string;
  height: string;
  length: string;
  width: string;
  sizeInSqm: string;
}

export interface VenueSection {
  sectionType: 'indoor' | 'outdoor';
  venues: VenueCapacity[];
}

export interface CapacityChartProps {
  sections: VenueSection[];
}
