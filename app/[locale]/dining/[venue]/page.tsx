import { DynamicPageParams } from '@/app/lib/types'
import { diningVenues } from '@/app/lib/data/dining'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return diningVenues.map((v) => ({
    locale: params.locale,
    venue: v.slug,
  }))
}

export default async function DiningVenuePage({ params }: DynamicPageParams) {
  const { venue } = await params
  const venueData = diningVenues.find((v) => v.slug === venue)

  if (!venueData) {
    return <div>Venue not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">{venueData.name}</h1>
      </section>

      {/* Venue Details */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h1 className="text-3xl font-bold mb-2">{venueData.name}</h1>
            <p className="text-xl text-gray-600 mb-4 italic">{venueData.tagline}</p>
            <p className="text-gray-700 text-lg mb-6">{venueData.cuisine}</p>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-700 mb-4">{venueData.description}</p>
              <p className="text-gray-700">{venueData.longDescription}</p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Highlights</h2>
              <div className="grid grid-cols-2 gap-4">
                {venueData.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Menus */}
            {venueData.menus.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Menus</h2>
                <div className="space-y-2">
                  {venueData.menus.map((menu, index) => (
                    <a
                      key={index}
                      href={menu.url}
                      className="block bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition"
                    >
                      <p className="font-bold text-blue-600">{menu.name} (PDF)</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Video */}
            {venueData.videoUrl && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Experience</h2>
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-600">Video Player</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Contact & Hours */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="font-bold mb-4 text-lg">Contact & Hours</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Operating Hours</p>
                  <p className="font-bold">
                    {venueData.operatingHours.open} - {venueData.operatingHours.close}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-bold">{venueData.phone}</p>
                </div>
              </div>
            </div>

            {/* Booking Button */}
            {venueData.bookingUrl && (
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 mb-6">
                Make a Reservation
              </button>
            )}

            {/* Share */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="font-bold mb-4">Share</h3>
              <div className="flex gap-4">
                <button className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                  Facebook
                </button>
                <button className="flex-1 bg-blue-400 text-white py-2 rounded hover:bg-blue-500">
                  Twitter
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
