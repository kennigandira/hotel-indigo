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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e3a/3cd/684e3a3cd9681493859880.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e3c/8b6/684e3c8b63697298858166.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e3c/df5/684e3cdf5c10c768134903.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e3d/33e/684e3d33ee5c9494738073.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e3d/7a0/684e3d7a03efd750698870.webp',
    ],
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e40/93f/684e4093f3c55359064368.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e40/daa/684e40daa6f98882254969.webp',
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
    description: 'Direct access to the resort courtyard',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e41/ac2/684e41ac297ad967758367.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e41/f63/684e41f63e49c089044934.webp',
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
    description: 'Catch glimpses of the ocean from your balcony',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e42/99a/684e4299a76c6068353903.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e42/d74/684e42d744e49072026639.webp',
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
    description: 'Perfect for families or groups traveling together',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e43/87a/684e4387afc59050175076.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e43/cef/684e43cef14b4479513059.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e44/c65/684e44c652d75476172518.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e45/132/684e45132bab2751098876.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e45/5bd/684e455bd31ec659729667.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e46/9bb/684e469bb67f5341933088.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e46/e1a/684e46e1a19d9311798042.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e47/c14/684e47c1480fd623733127.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e48/095/684e4809526d8549892821.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e48/f3f/684e48f3fb9ca751091773.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e49/3e0/684e493e06f9f851829334.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4a/326/684e4a32623e5854893667.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4a/7db/684e4a7db7d1e451913732.webp',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4b/6ee/684e4b6ee60f5051733834.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4b/bd6/684e4bbd6e4b7780754607.webp',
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
    description: 'Luxury villa with private pool and butler service',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4c/c79/684e4cc799bb9276349060.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4d/101/684e4d1011e05784976659.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4d/576/684e4d57661c5426062869.webp',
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
    description: 'Expansive two-bedroom villa for ultimate privacy',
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
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4e/464/684e4e464c5a6629892969.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4e/8dd/684e4e8ddde34990638368.webp',
      'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/684/e4e/d31/684e4ed31f8f5659091063.webp',
    ],
  },
];
