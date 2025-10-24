import { PageParams } from '@/app/lib/types'
import { facilities } from '@/app/lib/data/facilities'

export default async function WellnessPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Wellness & Relaxation</h1>
          <p className="text-xl">Rejuvenate your mind, body, and spirit</p>
        </div>
      </section>

      {/* Wellness Services */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {facilities.map((facility) => (
            <div key={facility.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-gray-200 h-64"></div>
                <div className="col-span-2 p-6">
                  <h2 className="text-2xl font-bold mb-2">{facility.name}</h2>
                  <p className="text-gray-600 mb-4">{facility.description}</p>
                  <p className="text-gray-700 mb-6">{facility.longDescription}</p>

                  {/* Hours */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-2">Operating Hours</h3>
                    {facility.operating24_7 ? (
                      <p className="text-green-600 font-bold">Open 24/7</p>
                    ) : (
                      <p className="font-bold">
                        {facility.operatingHours?.open} - {facility.operatingHours?.close}
                      </p>
                    )}
                  </div>

                  {/* Services */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-2">Services & Amenities:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {facility.services.slice(0, 4).map((service, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <span className="text-green-600">✓</span>
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Button */}
                  <a
                    href={`/${locale}/facilities/${facility.slug}`}
                    className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Relax?</h2>
          <p className="text-gray-700 mb-8 text-lg">Book your wellness experience today</p>
          <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700">
            Schedule Your Session
          </button>
        </div>
      </section>
    </div>
  )
}
