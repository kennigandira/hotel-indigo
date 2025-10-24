import { PageParams } from '@/app/lib/types';
import { accommodations } from '@/app/lib/data/accommodations';
import HeroImage from '@/app/components/HeroImage';
import PageTitle from '@/app/components/PageTitle';

export default async function RoomsListingPage({ params }: PageParams) {
  const { locale } = await params;
  const rooms = accommodations.filter((acc) => acc.type === 'room');

  return (
    <div>
      <HeroImage
        images={[
          {
            src: '	https://seminyak.hotelindigo.com/images/accommodation/hero-rooms.webp',
            alt: 'Hotel Rooms Hero Image',
          },
        ]}
        title=""
        subtitle=""
      />

      <PageTitle
        title="Rooms"
        subtitle="Our design-led concept room is infused with local stories and reflects the evocative culture of our surroundings. Striking geometric patterns, carved into the wood, create distinctive traditional accents throughout the property, inspired by Balinese Songket."
      />

      {/* Rooms Listing */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-4">Guest Rooms</h1>
        <p className="text-gray-700 mb-12">
          Discover our collection of thoughtfully designed rooms, each featuring striking geometric
          patterns inspired by Balinese songket weavings and modern amenities for your comfort.
        </p>

        <div className="space-y-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="border rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-gray-200 h-64"></div>
                <div className="col-span-2 p-6">
                  <h2 className="text-2xl font-bold mb-2">{room.name}</h2>
                  <p className="text-gray-600 mb-4">{room.description}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded">
                    <div>
                      <p className="text-sm text-gray-600">Size</p>
                      <p className="font-bold">{room.sizeInSqm} SQM</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Beds</p>
                      <p className="font-bold">{room.bedConfiguration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">View</p>
                      <p className="font-bold">{room.viewType}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-2">Key Features:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {room.features.slice(0, 4).map((feature) => (
                        <li key={feature.id} className="flex items-center gap-2 text-sm">
                          <span className="text-blue-600">✓</span>
                          {feature.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing & Button */}
                  <div className="flex justify-between items-center">
                    {room.pricing && (
                      <div>
                        <p className="text-sm text-gray-600">Starting from</p>
                        <p className="text-2xl font-bold text-blue-600">
                          ${room.pricing.basePrice}
                        </p>
                      </div>
                    )}
                    <a
                      href={`/${locale}/accommodation/${room.slug}`}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
