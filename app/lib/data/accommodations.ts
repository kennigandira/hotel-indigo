import { Accommodation, AccomodationViews } from '@/app/lib/types';

export const accommodations: Accommodation[] = [
  // Standard Rooms
  {
    id: 'room-1',
    slug: 'standard-room',
    name: 'Standard Room',
    type: 'room',
    bedConfiguration: [
      { type: 'singleBed', quantity: 2 },
      { type: 'kingBed', quantity: 1 },
    ],
    size: {
      sizeInSqm: 50,
      sizeInSqft: 538,
    },
    viewType: [AccomodationViews.SurroundingNeighborhood],
    description:
      'The unique Seminyak comfort, complete with a balcony and daybed, is tucked at the side of the resort building. This room is the perfect choice for a quiet hideaway in the heart of Seminyak, providing ample daylight from the private balcony with a daybed. It is eclectically designed, featuring a spa-inspired ensuite bathroom.',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Private balcony with daybed', icon: 'balcony' },
      { id: 'f2', name: 'Separate boudoir for makeup / walk in closet', icon: 'closet' },
      { id: 'f3', name: 'Daily children amenities', icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Espresso machine', icon: 'coffee' },
      { id: 't2', name: 'Manual Juicer', icon: 'manualJuicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/a29/6726eba292c5a872639343.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/99a/6726eb99a7082887572278.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad6017231822683.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad755d525694304.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9b6/6726eb9b68663487641615.webp',
    ],
    heroImage: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/a29/6726eba292c5a872639343.webp',
      alt: 'Hotel Indigo - Bali Seminyak Beach',
      subtitle: 'AN INVITING HIDEAWAY IN<br><span>THE HEART OF SEMINYAK<span></span></span>',
    },
  },
  {
    id: 'room-2',
    slug: 'standard-room-garden-view',
    name: 'Standard Room Garden View',
    type: 'room',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 50,
      sizeInSqft: 538,
    },
    viewType: [AccomodationViews.Garden],
    description:
      '<p>A room of pure comfort with views of the garden from the balcony.</p><p>Situated on the upper floors, this room offers vistas of the garden amid the stylish realm of Seminyak, making it a standout among the 5-star hotels in Seminyak. Providing ample daylight from the private balcony with a daybed, this room is eclectically designed, featuring a spa-inspired ensuite bathroom.</p>',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Private balcony with garden view and daybed', icon: 'balcony' },
      { id: 'f2', name: 'Separate boudoir for makeup / walk in closet', icon: 'closet' },
      { id: 'f3', name: 'Daily children amenities', icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Espresso machine', icon: 'coffee' },
      { id: 't2', name: 'Manual Juicer', icon: 'manualJuicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ed/7be/6726ed7be76c4395134918.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ed/818/6726ed8185844064908832.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ed/818/6726ed8185844480483873.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ed/821/6726ed82154ec449111285.webp',
    ],
  },
  {
    id: 'room-3',
    slug: 'standard-room-courtyard-access',
    name: 'Standard Room Courtyard Access',
    type: 'room',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 50,
      sizeInSqft: 538,
    },
    viewType: [AccomodationViews.CourteyardArea],
    description:
      '<p>The Standard Rooms Courtyard Access at Hotel Indigo Bali Seminyak Beach, is an ideal choice amongst the best hotels in Seminyak, located on the ground floor of the resort. The courtyard access rooms offer great convenience for guests who wish to enjoy the hotel’s entertainment facilities. The rooms are in a great location, just a short walk from the pool while ensuring that entertainment facilities will not be far away.</p><p>Views of lush tropical gardens from lounge chairs on the private terrace.</p>',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Private terrace with courtyard access', icon: 'balcony' },
      { id: 'f2', name: 'Separate boudoir for makeup / walk in closet', icon: 'closet' },
      { id: 'f3', name: 'Daily children amenities', icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Espresso machine', icon: 'coffee' },
      { id: 't2', name: 'Manual Juicer', icon: 'manualJuicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ef/ae5/6726efae540bb023853156.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ef/bfa/6726efbfa9cfa564838684.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ef/c68/6726efc68ba00731108504.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6ef/c03/6726efc033d33918043720.webp',
    ],
  },
  {
    id: 'room-4',
    slug: 'standard-room-partial-ocean-view',
    name: 'Standard Room Partial Ocean View',
    type: 'room',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 50,
      sizeInSqft: 538,
    },
    viewType: [AccomodationViews.PartialOcean],
    description:
      'Hotel Indigo Bali Seminyak Beach is a standout amongst the Seminyak hotels on the beach, the Standard Room Partial Ocean View presents a partial view of the sparkling ocean beyond, swimming pools and lush garden through its private balcony with daybed, this room provides an eclectically-designed escape with ample daylight and features a spa-inspired ensuite bathroom.',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Private balcony with partial ocean view and daybed', icon: 'balcony' },
      { id: 'f2', name: 'Separate boudoir for makeup / walk in closet', icon: 'closet' },
      { id: 'f3', name: 'Daily children amenities', icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Espresso machine', icon: 'coffee' },
      { id: 't2', name: 'Manual Juicer', icon: 'manualJuicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/72f/007/67272f007f09d706830358.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/72e/fa7/67272efa7fb71189620824.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/72e/fb1/67272efb15c8a873190563.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/72e/fb1/67272efb11583452027812.webp',
    ],
  },
  {
    id: 'room-5',
    slug: 'two-bedrooms-standard-room',
    name: 'Two Bedrooms Standard Room',
    type: 'room',
    bedConfiguration: [{ type: 'kingBed', quantity: 2 }],
    size: {
      sizeInSqm: 100,
      sizeInSqft: 1076,
    },
    viewType: [AccomodationViews.SurroundingNeighborhood],
    description:
      'This room type connects our One King Bed Standard Room and Two Single Beds Standard Room. The interconnecting rooms offer a private balconies with day beds, two bathrooms, and a walk-in wardrobe with vanity.',
    roomCapacity: {
      baseCapacity: {
        adults: 4,
        children: 0,
      },
      maxCapacity: {
        adults: 4,
        children: 2,
      },
      extraBedOptions: {
        maxExtraBeds: 2,
        maxBabyCots: 2,
        maxTotalExtra: 2,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Two private balconies with daybeds', icon: 'balcony' },
      { id: 'f2', name: 'Two separate boudoirs for makeup / walk in closets', icon: 'closet' },
      { id: 'f3', name: 'Daily children amenities', icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Two spa-inspired bathrooms', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower areas', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Espresso machines, manual juicers', icon: 'coffee' },
      {
        id: 't2',
        name: 'Two Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't3', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/730/7be/6727307bed4e4226012785.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/730/81b/67273081b3d84059429699.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/730/7cb/6727307cb1160606696700.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/730/7ca/6727307caf673860393930.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/730/7d4/6727307d4f6ec501406001.webp',
    ],
  },
  // Suites
  {
    id: 'suite-1',
    slug: 'one-king-bed-suite-garden-view',
    name: 'One King Bed Suite Garden View',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 69,
      sizeInSqft: 742,
    },
    viewType: [AccomodationViews.Garden],
    description: 'Luxurious suite with separate living area',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Separate living area', icon: 'sofa' },
      { id: 'f2', name: 'Extra large private balcony with daybed', icon: 'balcony' },
      { id: 'f3', name: 'Garden view', icon: 'garden' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom with bathtub', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/150/68230a15064a3890282590.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/12b/68230a12b7cbf374356514.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/12d/68230a12dddcb609885984.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/135/68230a135bc6d087315615.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/145/68230a145dffb721756109.webp',
    ],
  },
  {
    id: 'suite-2',
    slug: 'one-king-bed-suite-courtyard-access',
    name: 'One King Bed Suite Courtyard Access',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 69,
      sizeInSqft: 742,
    },
    viewType: [AccomodationViews.CourteyardArea],
    description: 'Suite with direct courtyard access',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Separate living area', icon: 'sofa' },
      { id: 'f2', name: 'Private terrace with courtyard access', icon: 'balcony' },
      { id: 'f3', name: 'Extra space for relaxation', icon: 'space' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom with bathtub', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7df/909/6727df9095dd0542610206.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7df/96b/6727df96b1101386713232.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7df/915/6727df915e4bb245301717.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7df/916/6727df9163dea143579178.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7df/920/6727df920458c703374355.webp',
    ],
  },
  {
    id: 'suite-3',
    slug: 'one-king-bed-suite-partial-ocean-view',
    name: 'One King Bed Suite Partial Ocean View',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 69,
      sizeInSqft: 742,
    },
    viewType: [AccomodationViews.PartialOcean],
    description: 'Suite with ocean glimpses and separate living space',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Separate living area', icon: 'sofa' },
      { id: 'f2', name: 'Extra large balcony with partial ocean view', icon: 'balcony' },
      { id: 'f3', name: 'Daybed for relaxation', icon: 'daybed' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Spa-inspired bathroom with bathtub', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e0/ff9/6727e0ff9f92d262364321.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e0/ffa/6727e0ffa1f38944044540.webp',
    ],
  },
  {
    id: 'suite-4',
    slug: 'two-bedrooms-suite-garden-view',
    name: 'Two Bedrooms Suite Garden View',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 2 }],
    size: {
      sizeInSqm: 138,
      sizeInSqft: 1485,
    },
    viewType: [AccomodationViews.Garden],
    description: 'Spacious two-bedroom suite for families',
    roomCapacity: {
      baseCapacity: {
        adults: 4,
        children: 0,
      },
      maxCapacity: {
        adults: 4,
        children: 2,
      },
      extraBedOptions: {
        maxExtraBeds: 2,
        maxBabyCots: 2,
        maxTotalExtra: 2,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Two separate bedrooms', icon: 'bedroom' },
      { id: 'f2', name: 'Large living area', icon: 'sofa' },
      { id: 'f3', name: 'Two private balconies with garden view', icon: 'balcony' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Two spa-inspired bathrooms with bathtubs', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower areas', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machines with milk warmers', icon: 'coffee' },
      { id: 't2', name: 'Manual juicers', icon: 'juicer' },
      {
        id: 't3',
        name: 'Two Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/709/68230a70990bf780787354.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/709/68230a709bfde456138166.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/711/68230a7119718750022041.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/726/68230a726b9a8138334750.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/72d/68230a72d9b5d774326532.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/682/30a/72e/68230a72e54e8077361968.webp',
    ],
  },
  {
    id: 'suite-5',
    slug: 'one-king-bed-premium-suite',
    name: 'One King Bed Premium Suite',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 69,
      sizeInSqft: 742,
    },
    viewType: [AccomodationViews.Garden],
    description: 'Premium suite with enhanced amenities',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Premium separate living area', icon: 'sofa' },
      { id: 'f2', name: 'Extra large private balcony', icon: 'balcony' },
      { id: 'f3', name: 'Enhanced amenities', icon: 'premium' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Premium spa-inspired bathroom with bathtub', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/a36/6727e4a36c481067495452.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/a88/6727e4a887296636742758.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/a41/6727e4a4148b9031699112.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/c04/6727e4c04e974048731211.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/c05/6727e4c050717251780031.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/c0e/6727e4c0ec770581873245.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e4/e29/6727e4e298ac0580572891.webp',
    ],
  },
  {
    id: 'suite-6',
    slug: 'one-king-premium-sagar-suite',
    name: 'One King Premium Sagar Suite',
    type: 'suite',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 69,
      sizeInSqft: 742,
    },
    viewType: [AccomodationViews.Ocean],
    description: 'Our finest suite with premium ocean vistas',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Premium ocean view', icon: 'ocean' },
      { id: 'f2', name: 'Extra large balcony with daybed', icon: 'balcony' },
      { id: 'f3', name: 'Luxurious living area', icon: 'sofa' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Deluxe spa-inspired bathroom with bathtub', icon: 'bathtub' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e6/35d/6727e635d600f119830867.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e6/35d/6727e635d78c8686777059.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e6/369/6727e63697fb6719048630.webp',
    ],
  },
  // Villas
  {
    id: 'villa-1',
    slug: 'one-bedroom-villa',
    name: 'One Bedroom Villa',
    type: 'villa',
    bedConfiguration: [{ type: 'kingBed', quantity: 1 }],
    size: {
      sizeInSqm: 300,
      sizeInSqft: 3230,
    },
    viewType: [AccomodationViews.Garden, AccomodationViews.SwimmingPool],
    description:
      '<p>Delight in the genuine comfort of our luxury Seminyak villas with a private pool, personalized service, verdant gardens, and artful modern design infused with a Balinese touch. Built within a lush enclave under palm trees inspired by the Balinese traditional village or Banjar, our one-bedroom villas are designed as a hideaway home for couples or friends who desire bespoke services and seek more privacy on holiday.</p><p>Upon arriving at these villas, guests will be greeted by the authentic character of Balinese design, with intricately-carved doors painted in majestic colors. These luxury villas in Seminyak are truly a gorgeous spectacle to behold. Enjoy ample space in your villa’s spacious bedroom with an oversized spa-inspired bathroom, a generous living room, and a dedicated dining pavilion.</p>',
    roomCapacity: {
      baseCapacity: {
        adults: 2,
        children: 0,
      },
      maxCapacity: {
        adults: 3,
        children: 1,
      },
      extraBedOptions: {
        maxExtraBeds: 1,
        maxBabyCots: 1,
        maxTotalExtra: 1,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Private swimming pool', icon: 'pool' },
      { id: 'f2', name: 'Private kitchenette', icon: 'kitchen' },
      { id: 'f3', name: '24-hour personalized butler service', icon: 'concierge' },
      { id: 'f4', name: 'Outdoor dining pavilion', icon: 'dining' },
      { id: 'f5', name: 'Verdant garden setting', icon: 'garden' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Outdoor rain shower', icon: 'shower' },
      { id: 'b2', name: 'Indoor spa-inspired bathroom with bathtub', icon: 'bathtub' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machine with milk warmer', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/edb/6727e8edb2f6d638336925.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/f4e/6727e8f4e5aae964675282.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/ee6/6727e8ee6be10832960019.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/fc4/6727e8fc43c67478249076.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/fc6/6727e8fc6c06b203620863.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/fce/6727e8fce478a227206617.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7e8/fd1/6727e8fd16b4c447765136.webp',
    ],
  },
  {
    id: 'villa-2',
    slug: 'two-bedroom-villa',
    name: 'Two Bedroom Villa',
    type: 'villa',
    bedConfiguration: [{ type: 'kingBed', quantity: 2 }],
    size: {
      sizeInSqm: 600,
      sizeInSqft: 6460,
    },
    viewType: [AccomodationViews.Garden, AccomodationViews.SwimmingPool],
    description:
      '<p>Thoughful amenities, personalized services, and a secluded setting combine to form a blissful Balinese retreat in tropical surrounds. Nestle into our Two-bedroom Pool Villas, where all-encompassing features, lavish amenities, and a designated intimate setting promise personal rejuvenation in the vibrant neighborhood of Seminyak. Set amidst our resort’s rendition of a Balinese traditional village or Banjar, our two-bedroom villas are designed as the perfect getaway for families or friends who desire bespoke services and seek more privacy on holiday.</p><p>Upon arriving at these villas, guests will be greeted by the authentic character of Balinese design, with intricately-carved doors painted in majestic colors, making them stand out among the best villas in Seminyak.</p>',
    roomCapacity: {
      baseCapacity: {
        adults: 4,
        children: 0,
      },
      maxCapacity: {
        adults: 4,
        children: 2,
      },
      extraBedOptions: {
        maxExtraBeds: 2,
        maxBabyCots: 2,
        maxTotalExtra: 2,
      },
      pricing: {
        babyCotFreeAgeLimit: 2,
        extraBedChargeable: true,
      },
    },
    features: [
      { id: 'f1', name: 'Large private swimming pool', icon: 'pool' },
      { id: 'f2', name: 'Full private kitchen', icon: 'kitchen' },
      { id: 'f3', name: '24-hour personalized butler service', icon: 'concierge' },
      { id: 'f4', name: 'Outdoor dining pavilion and lounge areas', icon: 'dining' },
      { id: 'f5', name: 'Two separate bedrooms', icon: 'bedroom' },
      { id: 'f6', name: 'Extensive garden grounds', icon: 'garden' },
    ],
    bathAmenities: [
      { id: 'b1', name: 'Outdoor rain showers', icon: 'shower' },
      { id: 'b2', name: 'Two spa-inspired bathrooms with bathtubs', icon: 'bathtub' },
    ],
    techAmenities: [
      { id: 't1', name: 'Nespresso machines with milk warmers', icon: 'coffee' },
      { id: 't2', name: 'Manual juicers', icon: 'juicer' },
      {
        id: 't3',
        name: 'Two Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      { id: 't4', name: 'Free WiFi access throughout the resort', icon: 'wifi' },
    ],
    images: [
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7eb/dad/6727ebdad9ef0727216598.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7eb/d4c/6727ebd4c84ab353028148.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7eb/d59/6727ebd5985ab868978390.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7eb/d59/6727ebd5953a2688886978.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/7eb/d63/6727ebd63e556741415818.webp',
    ],
  },
];
