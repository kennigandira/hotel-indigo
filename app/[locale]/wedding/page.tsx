import { PageParams } from '@/app/lib/types'
import { eventVenues } from '@/app/lib/data/events'

export default async function WeddingPage({ params }: PageParams) {
  const { locale } = await params
  const wedding = eventVenues.find((v) => v.type === 'wedding')

  if (!wedding) {
    return <div>Wedding page not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-600 to-pink-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Make Your Weddings at Seminyak Beachfront</h1>
          <p className="text-xl mb-8">Celebrate your love in paradise</p>
          <button className="bg-white text-pink-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 mr-4">
            Request A Quote
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-pink-600">
            Download Booklet
          </button>
        </div>
      </section>

      {/* Wedding Details */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-8 mb-16">
          <div className="col-span-2">
            <h2 className="text-3xl font-bold mb-6">Your Dream Wedding Awaits</h2>
            <p className="text-gray-700 mb-4">{wedding.longDescription}</p>

            {/* Venues */}
            <h3 className="text-2xl font-bold mb-6 mt-8">Wedding Venues</h3>
            <div className="space-y-6">
              {wedding.subVenues?.map((venue, index) => (
                <div key={index} className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold mb-2">{venue.name}</h4>
                  <p className="text-gray-600 mb-4">{venue.description}</p>
                  <p className="text-sm text-gray-500">Capacity: up to {venue.capacity} guests</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-pink-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-4">Wedding Packages</h3>
              <div className="space-y-4">
                {wedding.packages?.map((pkg) => (
                  <div key={pkg.id} className="border-b pb-4 last:border-b-0">
                    <p className="font-bold text-pink-600">{pkg.name}</p>
                    <p className="text-sm text-gray-600 mb-2">{pkg.description}</p>
                    {pkg.price && <p className="font-bold">${pkg.price}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Gallery</h3>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-200 h-48 rounded-lg hover:shadow-lg transition cursor-pointer">
                Image {i}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
