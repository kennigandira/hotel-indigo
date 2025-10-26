import { DynamicPageParams, Accommodation } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import HeroImage from '@/app/components/HeroImage';
import { AccommodationIntro } from './components/Intro';
import { Gallery } from './components/Gallery';
import Amenities from './components/Amenities';
import { RelatedAccommodations } from './components/Related';
import { parseBedConfigToString, parseRoomSize, parseViewTypeToString } from '../utils';

// Helper function to convert numbers to word + (number) format
const formatNumber = (num: number): string => {
  const numberWords: { [key: number]: string } = {
    0: 'zero',
    1: 'one',
    2: 'two',
    3: 'three',
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine',
    10: 'ten',
  };

  const word = numberWords[num] || num.toString();
  return `${word} (${num})`;
};

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return accommodations.map((acc) => ({
    locale: params.locale,
    slug: acc.slug,
  }));
}

export default async function AccommodationDetailPage({ params }: DynamicPageParams) {
  const { slug } = await params;
  const accommodation = accommodations.find((acc) => acc.slug === slug);

  if (!accommodation) {
    return <div>Accommodation not found</div>;
  }

  const bedConfigString = parseBedConfigToString(accommodation.bedConfiguration);

  // Transform images for gallery
  const galleryImages = accommodation.images.map((url, index) => ({
    src: url,
    alt: `${accommodation.name} - Image ${index + 1}`,
  }));

  // Transform amenities into categories
  const amenityCategories = [
    {
      id: 'features',
      title: 'FEATURES',
      items: accommodation.features,
    },
    {
      id: 'bath',
      title: 'BATH',
      items: accommodation.bathAmenities,
    },
    {
      id: 'tech',
      title: 'TECH',
      items: accommodation.techAmenities,
    },
  ];

  // Format the room name with proper capitalization
  const formattedRoomName = accommodation.name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');

  // Build capacity policy text with formatted numbers
  const capacityPolicyText = `The maximum capacity for ${formattedRoomName} is ${formatNumber(accommodation.roomCapacity.baseCapacity.adults)} adults with ${formatNumber(accommodation.roomCapacity.maxCapacity.children)} kid${accommodation.roomCapacity.maxCapacity.children > 1 ? 's' : ''} below 12 years old using an existing bed or with an extra bed. ${accommodation.type.charAt(0).toUpperCase() + accommodation.type.slice(1)} may accommodate up to ${accommodation.roomCapacity.extraBedOptions.maxExtraBeds} extra bed${accommodation.roomCapacity.extraBedOptions.maxExtraBeds > 1 ? 's' : ''} or ${accommodation.roomCapacity.extraBedOptions.maxBabyCots} baby cot${accommodation.roomCapacity.extraBedOptions.maxBabyCots > 1 ? 's' : ''}. Baby cots are complimentary for kids below ${accommodation.roomCapacity.pricing.babyCotFreeAgeLimit} years old. ${accommodation.roomCapacity.pricing.extraBedChargeable ? 'The extra bed is chargeable.' : ''}`;
  return (
    <div>
      <HeroImage {...accommodation.heroImage} />
      <AccommodationIntro
        name={accommodation.name}
        size={parseRoomSize({
          sizeInSqm: accommodation.size.sizeInSqm,
          sizeInSqft: accommodation.size.sizeInSqft,
        })}
        bedConfiguration={bedConfigString}
        viewType={parseViewTypeToString(accommodation.viewType)}
        description={accommodation.description}
      />
      <Gallery images={galleryImages} />
      <Amenities maxOccupancyPolicy={capacityPolicyText} amenities={amenityCategories} />
      <RelatedAccommodations locale="en" currentAccommodationId={accommodation.id} />
    </div>
  );
}
