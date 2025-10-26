import { AccomodationViews, BedConfiguration } from '@/app/lib/types';

export const parseBedConfigToString = (bedConfiguration: BedConfiguration[]) => {
  return bedConfiguration
    .map((bed) => {
      const type = bed.type === 'kingBed' ? 'KING BED' : 'SINGLE BED';
      return bed.quantity > 1 ? `${bed.quantity} ${type}S` : `${bed.quantity} ${type}`;
    })
    .join(' OR ');
};

export const parseViewTypeToString = (viewType: AccomodationViews[]) => {
  return viewType
    .map((view) => {
      switch (view) {
        case AccomodationViews.SurroundingNeighborhood:
          return 'SURROUNDING NEIGHBORHOOD VIEW';
        case AccomodationViews.Garden:
          return 'GARDEN VIEW';
        case AccomodationViews.PartialOcean:
          return 'PARTIAL OCEAN VIEW';
        case AccomodationViews.CourteyardArea:
          return 'COURTYARD ACCESS';
        case AccomodationViews.SwimmingPool:
          return 'PRIVATE POOL VIEW';
        case AccomodationViews.Ocean:
          return 'OCEAN VIEW';
        case AccomodationViews.Elevated:
          return 'ELEVATED VIEW';
        case AccomodationViews.LushGarden:
          return 'LUSH GARDEN VIEW';
        default:
          return '';
      }
    })
    .join(', ');
};

export const parseRoomSize = ({
  sizeInSqm,
  sizeInSqft,
}: {
  sizeInSqm: number;
  sizeInSqft: number;
}) => {
  return `${sizeInSqm} SQM / ${sizeInSqft} SQFT`;
};
