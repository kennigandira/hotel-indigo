'use client';

import Link from 'next/link';
import { MapSectionProps } from '@/app/lib/types/index';
import { mapSectionData as defaultData } from '@/app/lib/data/misc';

export function MapSection({ data = defaultData }: MapSectionProps) {
  const {
    mapImage,
    address,
    phone,
    phoneHref,
    email,
    emailHref,
    checkInTime,
    checkOutTime,
    minimumAge,
    shuttleService,
    pdfLinks,
    resortMapUrl,
  } = data;

  return (
    <section className="bg-primary py-[50px] sm:py-[100px]">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row gap-[40px] sm:gap-[80px] max-w-[1024px] mx-auto">
          {/* Left: Map Image */}
          <div className="sm:w-[50%]">
            <picture>
              {/* AVIF Source */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/avif"
                srcSet={`${mapImage.avif.src1280} 1280w, ${mapImage.avif.src640} 640w, ${mapImage.avif.src400} 400w`}
              />
              {/* WebP Source */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/webp"
                srcSet={`${mapImage.webp.src1280} 1280w, ${mapImage.webp.src640} 640w, ${mapImage.webp.src400} 400w`}
              />
              {/* PNG Source (Fallback) */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/png"
                srcSet={`${mapImage.png.src1280} 1280w, ${mapImage.png.src640} 640w, ${mapImage.png.src400} 400w`}
              />
              {/* Fallback Image */}
              <img
                loading="lazy"
                alt={mapImage.alt}
                className="aspect-square w-full object-cover object-center sm:rounded-bl-[150px]"
                width="1280"
                height="1220"
                src={mapImage.png.src1280}
              />
            </picture>
          </div>

          {/* Right: Contact Information */}
          <div className="sm:w-[50%]">
            <div className="font-primary font-light text-center sm:text-left">
              {/* Address */}
              <h3 className="uppercase text-white lg:text-[1.6rem] xl:text-[1.8rem] leading-[1.4]">
                {address}
              </h3>

              {/* Contact Links */}
              <ul className="my-[20px]">
                <li>
                  <a
                    href={phoneHref}
                    className="text-white text-[.9rem] lg:text-[.8rem] xl:text-[.9rem] underline transition-all duration-300 hover:text-secondary hover:no-underline"
                  >
                    Tel: {phone}
                  </a>
                </li>
                <li>
                  <a
                    href={emailHref}
                    className="text-white text-[.9rem] lg:text-[.8rem] xl:text-[.9rem] underline transition-all duration-300 hover:text-secondary hover:no-underline"
                  >
                    Email: {email}
                  </a>
                </li>
              </ul>

              {/* Check-in/Check-out Info */}
              <p className="text-white text-[.9rem] sm:text-[.9rem] lg:text-[.8rem] xl:text-[.9rem]">
                Check-in Time: {checkInTime} | Check-out Time: {checkOutTime} <br />
                *Minimum check-in age is {minimumAge} years old
              </p>

              {/* Shuttle Service */}
              <p className="mt-[20px] text-white text-[.9rem] sm:text-[.9rem] lg:text-[1rem] xl:text-[1.2rem]">
                SHUTTLE SERVICE
              </p>
              <p className="mt-[5px] text-white text-[.9rem] sm:text-[.9rem] lg:text-[.8rem] xl:text-[.9rem]">
                Drop off to {shuttleService.destination}
                <br />
                {shuttleService.schedule}
              </p>

              {/* PDF Links */}
              <ul className="mt-[20px] mb-[40px]">
                {pdfLinks.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white text-[.9rem] lg:text-[.8rem] xl:text-[.9rem] underline transition-all duration-300 hover:text-secondary hover:no-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Resort Map Button */}
              <a
                href={resortMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[10px] font-primary text-primary text-[.7rem] sm:text-[.7rem] lg:text-[.8rem] xl:text-[.9rem] bg-white border-[1px] border-[#eee] px-[25px] py-[15px] uppercase rounded-full hover:text-secondary hover:border-secondary transition-all duration-300 inline-block"
              >
                RESORT MAP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
