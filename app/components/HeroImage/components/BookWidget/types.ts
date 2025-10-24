/**
 * BookWidget Component Types
 * Defines interfaces and types for the booking widget component
 */

export interface BookingParams {
  checkInDate: Date;
  checkOutDate: Date;
  guests: number;
  rooms: number;
}

export interface BookWidgetProps {
  /**
   * Minimum date allowed for check-in
   * @default today's date
   */
  minDate?: Date;

  /**
   * Callback fired when Book Now button is clicked
   * Redirects to IHG booking URL with selected params
   */
  onBook?: (params: BookingParams) => void;

  /**
   * Default check-in date
   * @default tomorrow
   */
  defaultCheckInDate?: Date;

  /**
   * Default check-out date
   * @default day after check-in
   */
  defaultCheckOutDate?: Date;

  /**
   * Default guest count
   * @default 1
   */
  defaultGuests?: number;

  /**
   * Default room count
   * @default 1
   */
  defaultRooms?: number;

  /**
   * Maximum guests allowed
   * @default 10
   */
  maxGuests?: number;

  /**
   * Maximum rooms allowed
   * @default 5
   */
  maxRooms?: number;

  /**
   * Hotel destination for IHG redirect
   * @default Jl. Camplung Tanduk No. 10, Bali, ID
   */
  destination?: string;

  /**
   * IHG hotel code
   * @default DPSIN (Bali)
   */
  hotelCode?: string;

  /**
   * Custom className for the widget container
   */
  className?: string;
}

export interface IHGBookingURL {
  checkInDay: number;
  checkInMonth: number;
  checkInYear: number;
  checkOutDay: number;
  checkOutMonth: number;
  checkOutYear: number;
  adults: number;
  rooms: number;
}
