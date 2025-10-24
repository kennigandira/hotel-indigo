import { PageParams } from '@/app/lib/types'
import { accommodations } from '@/app/lib/data/accommodations'

export default async function SuitesListingPage({ params }: PageParams) {
  const { locale } = await params
  const suites = accommodations.filter((acc) => acc.type === 'suite')

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-64 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">Our Suites</h1>
      </section>

      {/* Suites Listing */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-4">Luxurious Suites</h1>
        <p className="text-gray-700 mb-12">
          Experience elevated comfort with our premium suites, featuring separate living areas, spa-inspired bathrooms,
          and exclusive amenities for the discerning traveler.
        </p>

        <div className="space-y-8">
          {suites.map((suite) => (
            <div key={suite.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-gray-200 h-64"></div>
                <div className="col-span-2 p-6">
                  <h2 className="text-2xl font-bold mb-2">{suite.name}</h2>
                  <p className="text-gray-600 mb-4">{suite.description}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded">
                    <div>
                      <p className="text-sm text-gray-600">Size</p>
                      <p className="font-bold">{suite.sizeInSqm} SQM</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Beds</p>
                      <p className="font-bold">{suite.bedConfiguration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">View</p>
                      <p className="font-bold">{suite.viewType}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="font-bold mb-2">Suite Highlights:</h3>
                    <ul className="grid grid-cols-2 gap-2">
                      {suite.features.slice(0, 4).map((feature) => (
                        <li key={feature.id} className="flex items-center gap-2 text-sm">
                          <span className="text-blue-600">✓</span>
                          {feature.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing & Button */}
                  <div className="flex justify-between items-center">
                    {suite.pricing && (
                      <div>
                        <p className="text-sm text-gray-600">Starting from</p>
                        <p className="text-2xl font-bold text-blue-600">${suite.pricing.basePrice}</p>
                      </div>
                    )}
                    <a
                      href={`/${locale}/accommodation/${suite.slug}`}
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
  )
}
