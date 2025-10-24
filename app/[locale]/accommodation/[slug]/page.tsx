import { DynamicPageParams, Accommodation } from '@/app/lib/types'
import { accommodations } from '@/app/lib/data/accommodations'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return accommodations.map((acc) => ({
    locale: params.locale,
    slug: acc.slug,
  }))
}

export default async function AccommodationDetailPage({
  params,
}: DynamicPageParams) {
  const { slug } = await params
  const accommodation = accommodations.find((acc) => acc.slug === slug)

  if (!accommodation) {
    return <div>Accommodation not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">Image Gallery</h1>
      </section>

      {/* Accommodation Details */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h1 className="text-3xl font-bold mb-4">{accommodation.name}</h1>

            {/* Key Specs */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-600">Size</p>
                  <p className="font-bold">{accommodation.sizeInSqm} SQM / {accommodation.sizeInSqft} SQFT</p>
                </div>
                <div>
                  <p className="text-gray-600">Bed Configuration</p>
                  <p className="font-bold">{accommodation.bedConfiguration}</p>
                </div>
                <div>
                  <p className="text-gray-600">View</p>
                  <p className="font-bold">{accommodation.viewType}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About This {accommodation.type}</h2>
              <p className="text-gray-700 mb-4">{accommodation.description}</p>
              <p className="text-gray-700">{accommodation.longDescription}</p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Features</h2>
              <div className="grid grid-cols-2 gap-4">
                {accommodation.features.map((feature) => (
                  <div key={feature.id} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{feature.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bath Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Bath Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {accommodation.bathAmenities.map((amenity) => (
                  <div key={amenity.id} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Technology</h2>
              <div className="grid grid-cols-2 gap-4">
                {accommodation.techAmenities.map((tech) => (
                  <div key={tech.id} className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Villa Features */}
            {accommodation.type === 'villa' && 'hasPrivatePool' in accommodation && (
              <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg mb-8">
                <h3 className="font-bold mb-4 text-lg">Villa Highlights</h3>
                <ul className="space-y-2">
                  {accommodation.hasPrivatePool && <li>✓ Private Pool with Jetted Tub</li>}
                  {accommodation.hasPrivateKitchen && <li>✓ Private Kitchen</li>}
                  {accommodation.butlerService && <li>✓ 24-hour Butler Service</li>}
                </ul>
              </div>
            )}

            {/* Suite Features */}
            {accommodation.type === 'suite' && 'hasLivingArea' in accommodation && (
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mb-8">
                <h3 className="font-bold mb-4 text-lg">Suite Features</h3>
                <ul className="space-y-2">
                  {accommodation.hasLivingArea && <li>✓ Separate Living Area</li>}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            {/* Pricing */}
            {accommodation.pricing && (
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <p className="text-gray-600 mb-2">Starting from</p>
                <p className="text-3xl font-bold text-blue-600 mb-4">
                  ${accommodation.pricing.basePrice}
                </p>
                <p className="text-sm text-gray-500 mb-6">per night</p>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700">
                  Book Now
                </button>
              </div>
            )}

            {/* Occupancy */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="font-bold mb-4">Occupancy</h3>
              <p className="text-gray-700">
                Max {accommodation.maxOccupancy} {accommodation.maxOccupancy === 1 ? 'guest' : 'guests'}
              </p>
            </div>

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
