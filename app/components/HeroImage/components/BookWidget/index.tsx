'use client';

import { useState, useCallback, forwardRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { BookWidgetProps, BookingParams } from './types';

const DEFAULT_DESTINATION = 'Jl. Camplung Tanduk No. 10, Bali, ID';
const DEFAULT_HOTEL_CODE = 'DPSIN';
const IHG_BOOKING_URL = 'https://www.ihg.com/hotelindigo/hotels/us/en/find-hotels/select-roomrate';

/**
 * Custom input component for DatePicker
 * Displays the date in our custom format and triggers calendar on click
 */
interface CustomDateInputProps {
  value?: string;
  onClick?: () => void;
  dateValue: Date;
}

const CustomDateInput = forwardRef<HTMLDivElement, CustomDateInputProps>(
  ({ onClick, dateValue }, ref) => (
    <div
      ref={ref}
      className="uppercase flex items-center gap-2 lg:text-[14px] xl:text-[16px] cursor-pointer"
      onClick={onClick}
    >
      <span>{dateValue.toLocaleDateString('en-US', { month: 'short' })}</span>
      <svg
        className="fill-body transition-all duration-300"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="none"
        viewBox="0 0 256 256"
      >
        <path d="M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"></path>
      </svg>
    </div>
  )
);

CustomDateInput.displayName = 'CustomDateInput';

function buildIHGBookingURL(
  params: BookingParams,
  destination: string = DEFAULT_DESTINATION,
  hotelCode: string = DEFAULT_HOTEL_CODE
): string {
  const { checkInDate, checkOutDate, guests, rooms } = params;
  const checkInMonth = String(checkInDate.getMonth() + 1).padStart(2, '0');
  const checkInYear = checkInDate.getFullYear();
  const checkInDay = checkInDate.getDate();
  const checkInMy = checkInMonth + checkInYear;
  const checkOutMonth = String(checkOutDate.getMonth() + 1).padStart(2, '0');
  const checkOutYear = checkOutDate.getFullYear();
  const checkOutDay = checkOutDate.getDate();
  const checkOutMy = checkOutMonth + checkOutYear;
  const queryParams = new URLSearchParams({
    fromRedirect: 'true',
    qSrt: 'sBR',
    qIta: '99502222',
    icdv: '99502222',
    qSlH: hotelCode,
    setPMCookies: 'true',
    qSHBrC: 'IN',
    qDest: destination,
    srb_u: '1',
    qChAge: '',
    qRmFltr: '',
    qCiD: String(checkInDay),
    qCiMy: checkInMy,
    qCoD: String(checkOutDay),
    qCoMy: checkOutMy,
    qAdlt: String(guests),
    qRms: String(rooms),
  });
  return IHG_BOOKING_URL + '?' + queryParams.toString();
}

export function BookWidget({
  minDate = new Date(),
  onBook,
  defaultCheckInDate,
  defaultCheckOutDate,
  defaultGuests = 1,
  defaultRooms = 1,
  maxGuests = 10,
  maxRooms = 5,
  destination = DEFAULT_DESTINATION,
  hotelCode = DEFAULT_HOTEL_CODE,
  className = '',
}: BookWidgetProps) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfterTomorrow = new Date(tomorrow);
  dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
  const [checkInDate, setCheckInDate] = useState<Date>(defaultCheckInDate || tomorrow);
  const [checkOutDate, setCheckOutDate] = useState<Date>(defaultCheckOutDate || dayAfterTomorrow);
  const [guests, setGuests] = useState(defaultGuests);
  const [rooms, setRooms] = useState(defaultRooms);
  const [guestOpen, setGuestOpen] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);

  const handleBook = useCallback(() => {
    const bookingParams: BookingParams = {
      checkInDate,
      checkOutDate,
      guests,
      rooms,
    };
    if (onBook) {
      onBook(bookingParams);
    } else {
      const bookingURL = buildIHGBookingURL(bookingParams, destination, hotelCode);
      window.location.href = bookingURL;
    }
  }, [checkInDate, checkOutDate, guests, rooms, onBook, destination, hotelCode]);

  const guestOptions = Array.from({ length: maxGuests }, (_, i) => i + 1);
  const roomOptions = Array.from({ length: maxRooms }, (_, i) => i + 1);

  return (
    <div
      className={`absolute bottom-0 z-10 left-[30vw] right-[30vw] hidden lg:flex justify-center ${className}`}
    >
      <div className="bg-white text-body flex items-stretch pl-5 rounded-l-lg rounded-r-xl border-0">
        <div className="flex font-primary gap-0">
          <div className="relative z-[10]">
            <div className="p-[10px] cursor-pointer relative z-[2]">
              <label className="uppercase lg:text-[10px] xl:text-[12px] font-semibold">
                Arrival
              </label>
              <div className="flex gap-[25px] items-center">
                <p className="lg:text-[1.5em] xl:text-[2em] font-light w-[45px]">
                  {checkInDate.getDate()}
                </p>
                <DatePicker
                  selected={checkInDate}
                  onChange={(date) => {
                    if (date) {
                      setCheckInDate(date);
                      if (date >= checkOutDate) {
                        const newCheckOut = new Date(date);
                        newCheckOut.setDate(newCheckOut.getDate() + 1);
                        setCheckOutDate(newCheckOut);
                      }
                    }
                  }}
                  minDate={minDate}
                  customInput={<CustomDateInput dateValue={checkInDate} />}
                  popperPlacement="bottom-start"
                />
              </div>
            </div>
          </div>
          <div className="relative z-[10]">
            <div className="p-[10px] cursor-pointer relative z-[2]">
              <label className="uppercase lg:text-[10px] xl:text-[12px] font-semibold">
                Departure
              </label>
              <div className="flex gap-[25px] items-center">
                <p className="lg:text-[1.5em] xl:text-[2em] font-light w-[45px]">
                  {checkOutDate.getDate()}
                </p>
                <DatePicker
                  selected={checkOutDate}
                  onChange={(date) => {
                    if (date) {
                      setCheckOutDate(date);
                    }
                  }}
                  minDate={new Date(checkInDate.getTime() + 86400000)}
                  customInput={<CustomDateInput dateValue={checkOutDate} />}
                  popperPlacement="bottom-start"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-[115px] h-full justify-end p-[10px]">
            <label className="font-primary uppercase lg:text-[10px] xl:text-[12px] font-semibold">
              Guest
            </label>
            <div className="relative inline-block text-center">
              <div
                className="bg-transparent font-primary lg:text-[1.5em] xl:text-[2em] font-light cursor-pointer flex justify-between items-center"
                onClick={() => setGuestOpen(!guestOpen)}
              >
                <span>{guests}</span>
                <svg
                  className={`fill-body transition-all duration-300 ${guestOpen ? 'rotate-180' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                  viewBox="0 0 256 256"
                >
                  <path d="M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"></path>
                </svg>
              </div>
              {guestOpen && (
                <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded shadow-lg z-20">
                  {guestOptions.map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setGuests(num);
                        setGuestOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${guests === num ? 'bg-primary text-white' : ''}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col w-[115px] h-full justify-end p-[10px]">
            <label className="font-primary uppercase lg:text-[10px] xl:text-[12px] font-semibold">
              Rooms
            </label>
            <div className="relative inline-block text-center">
              <div
                className="bg-transparent font-primary lg:text-[1.5em] xl:text-[2em] font-light cursor-pointer flex justify-between items-center"
                onClick={() => setRoomsOpen(!roomsOpen)}
              >
                <span>{rooms}</span>
                <svg
                  className={`fill-body transition-all duration-300 ${roomsOpen ? 'rotate-180' : ''}`}
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                  viewBox="0 0 256 256"
                >
                  <path d="M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"></path>
                </svg>
              </div>
              {roomsOpen && (
                <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded shadow-lg z-20">
                  {roomOptions.map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setRooms(num);
                        setRoomsOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left hover:bg-gray-100 ${rooms === num ? 'bg-primary text-white' : ''}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleBook}
            className="uppercase h-full bg-primary text-white font-primary whitespace-nowrap px-5 rounded-r-lg transition-all !duration-500 hover:bg-secondary"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export type { BookWidgetProps, BookingParams } from './types';
