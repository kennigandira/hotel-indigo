import { PageParams } from '@/app/lib/types'
import { eventVenues } from '@/app/lib/data/events'

export default async function MeetingPage({ params }: PageParams) {
  const { locale } = await params
  const meeting = eventVenues.find((v) => v.type === 'meeting')

  if (!meeting) {
    return <div>Meeting page not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Professional Meeting Spaces</h1>
          <p className="text-xl mb-8">Host your corporate events in style</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 mr-4">
            Request A Quote
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-600">
            Download Booklet
          </button>
        </div>
      </section>

      {/* Meeting Details */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-8 mb-16">
          <div className="col-span-2">
            <h2 className="text-3xl font-bold mb-6">Meeting Rooms</h2>
            <p className="text-gray-700 mb-4">{meeting.description}</p>
            <p className="text-gray-700 mb-8">{meeting.longDescription}</p>

            {/* Venues */}
            <h3 className="text-2xl font-bold mb-6">Available Venues</h3>
            <div className="space-y-6">
              {meeting.subVenues?.map((venue, index) => (
                <div key={index} className="border rounded-lg p-6 hover:shadow-lg transition">
                  <h4 className="text-xl font-bold mb-2">{venue.name}</h4>
                  <p className="text-gray-600 mb-4">{venue.description}</p>
                  <p className="text-sm font-bold text-blue-600">Capacity: up to {venue.capacity} guests</p>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-6">Amenities & Services</h3>
              <div className="grid grid-cols-2 gap-4">
                {meeting.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-bold text-lg mb-4">Meeting Packages</h3>
              <div className="space-y-4">
                {meeting.packages?.map((pkg) => (
                  <div key={pkg.id} className="border-b pb-4 last:border-b-0">
                    <p className="font-bold text-blue-600">{pkg.name}</p>
                    <p className="text-sm text-gray-600 mb-2">{pkg.description}</p>
                    {pkg.price && <p className="font-bold">${pkg.price}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
