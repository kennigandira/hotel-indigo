import { Locale } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import { diningVenues } from '@/app/lib/data/dining';
import { facilities } from '@/app/lib/data/facilities';

interface SitemapContentProps {
  locale: Locale;
}

const EXTERNAL_LINKS = [
  { label: 'About IHG', href: 'https://www.ihg.com/content/gb/en/about/brands' },
  { label: 'IHG Global Brands', href: 'https://www.ihg.com/content/us/en/about/brands' },
  { label: 'Explore Hotels', href: 'https://www.ihg.com/hotelindigo/destinations/us/en/explore' },
];

export function SitemapContent({ locale }: SitemapContentProps) {
  const rooms = accommodations.filter((acc) => acc.type === 'room');
  const suites = accommodations.filter((acc) => acc.type === 'suite');
  const villas = accommodations.filter((acc) => acc.type === 'villa');
  const spas = facilities.filter((f) => f.type === 'spa');
  const gyms = facilities.filter((f) => f.type === 'gym');

  return (
    <section className="py-[3rem] sm:py-[5rem]">
      <div className="container mx-auto font-primary font-light">
        <h1 className="uppercase text-primary text-[1.5rem] sm:text-[2.5rem] mb-[30px]">
          Site Map
        </h1>

        <div>
          <ul className="uppercase list-disc text-[.9rem] ml-[20px]">
            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/about-us`}
              >
                About Us
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary mb-[10px] inline-block"
                href={`/${locale}/accommodation/rooms`}
              >
                Accommodations
              </a>
              <ul className="uppercase list-[circle] text-[.9rem] ml-[20px]">
                <li className="mb-[10px]">
                  <a
                    className="text-secondary transition-all duration-300 hover:text-primary"
                    href={`/${locale}/accommodation/rooms`}
                  >
                    Rooms
                  </a>
                  <ul className="list-[circle] ml-[20px] mt-[10px]">
                    {rooms.map((room) => (
                      <li key={room.id}>
                        <a
                          href={`/${locale}/accommodation/${room.slug}`}
                          className="text-secondary transition-all duration-300 hover:text-primary"
                        >
                          {room.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>

                <li className="mb-[10px]">
                  <a
                    className="text-secondary transition-all duration-300 hover:text-primary"
                    href={`/${locale}/accommodation/suites`}
                  >
                    Suites
                  </a>
                  <ul className="list-[circle] ml-[20px] mt-[10px]">
                    {suites.map((suite) => (
                      <li key={suite.id}>
                        <a
                          href={`/${locale}/accommodation/${suite.slug}`}
                          className="text-secondary transition-all duration-300 hover:text-primary"
                        >
                          {suite.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>

                {villas.map((villa) => (
                  <li key={villa.id} className="mb-[10px]">
                    <a
                      className="text-secondary transition-all duration-300 hover:text-primary"
                      href={`/${locale}/accommodation/${villa.slug}`}
                    >
                      {villa.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary mb-[10px] inline-block"
                href={`/${locale}/wellness`}
              >
                Wellness
              </a>
              <ul className="uppercase list-[circle] text-[.9rem] ml-[20px]">
                {spas.map((spa) => (
                  <li key={spa.id} className="mb-[10px]">
                    <a
                      className="text-secondary transition-all duration-300 hover:text-primary"
                      href={`/${locale}/wellness/${spa.slug}`}
                    >
                      {spa.name}
                    </a>
                  </li>
                ))}
                {gyms.map((gym) => (
                  <li key={gym.id} className="mb-[10px]">
                    <a
                      className="text-secondary transition-all duration-300 hover:text-primary"
                      href={`/${locale}/wellness/${gym.slug}`}
                    >
                      {gym.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary mb-[10px] inline-block"
                href={`/${locale}/dining`}
              >
                Dining
              </a>
              <ul className="uppercase list-[circle] text-[.9rem] ml-[20px]">
                {diningVenues.map((venue) => (
                  <li key={venue.id} className="mb-[10px]">
                    <a
                      className="text-secondary transition-all duration-300 hover:text-primary"
                      href={`/${locale}/dining/${venue.slug}`}
                    >
                      {venue.name}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/offers`}
              >
                Offers
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/press-release`}
              >
                Press Release
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/wedding`}
              >
                Wedding
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/events`}
              >
                Event
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/awards`}
              >
                Awards
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/gallery`}
              >
                Gallery
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/contact`}
              >
                FAQ & Contact
              </a>
            </li>

            {EXTERNAL_LINKS.map((link, index) => (
              <li key={`external-${index}`} className="mb-[10px]">
                <a
                  className="text-secondary transition-all duration-300 hover:text-primary"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/sitemap`}
              >
                Site Map
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/term-of-use`}
              >
                Term of Use
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/privacy-statement`}
              >
                Privacy Statement
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/privacy-policy`}
              >
                Privacy Policy
              </a>
            </li>

            <li className="mb-[10px]">
              <a
                className="text-secondary transition-all duration-300 hover:text-primary"
                href={`/${locale}/cookie-usage`}
              >
                Cookie Usage
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
