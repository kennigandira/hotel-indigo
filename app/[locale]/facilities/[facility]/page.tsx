import { DynamicPageParams } from '@/app/lib/types'
import { facilities } from '@/app/lib/data/facilities'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return facilities.map((f) => ({
    locale: params.locale,
    facility: f.slug,
  }))
}

export default async function FacilityDetailPage({ params }: DynamicPageParams) {
  const { facility } = await params
  const facilityData = facilities.find((f) => f.slug === facility)

  if (!facilityData) {
    return <div>Facility not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">{facilityData.name}</h1>
      </section>

      {/* Facility Details */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h1 className="text-3xl font-bold mb-4">{facilityData.name}</h1>
            <p className="text-gray-700 mb-6">{facilityData.description}</p>
            <p className="text-gray-700 mb-8">{facilityData.longDescription}</p>

            {/* Hours */}
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold mb-4">Hours of Operation</h2>
              {facilityData.operating24_7 ? (
                <p className="text-green-600 font-bold text-lg">Open 24/7</p>
              ) : (
                <div className="space-y-2">
                  <p>
                    <span className="font-bold">Monday - Friday:</span> {facilityData.operatingHours?.open} -{' '}
                    {facilityData.operatingHours?.close}
                  </p>
                  <p>
                    <span className="font-bold">Saturday - Sunday:</span> {facilityData.operatingHours?.open} -{' '}
                    {facilityData.operatingHours?.close}
                  </p>
                </div>
              )}
            </div>

            {/* Services */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Services & Offerings</h2>
              <div className="grid grid-cols-2 gap-4">
                {facilityData.services.map((service, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment (if applicable) */}
            {facilityData.equipment && facilityData.equipment.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Equipment</h2>
                <div className="grid grid-cols-2 gap-4">
                  {facilityData.equipment.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-green-600">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Premium Features</h2>
              <div className="grid grid-cols-2 gap-4">
                {facilityData.features.map((feature) => (
                  <div key={feature.id} className="border rounded-lg p-4">
                    <p className="font-bold">{feature.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-green-50 p-6 rounded-lg sticky top-4">
              <h3 className="font-bold text-lg mb-4">Book Now</h3>
              <p className="text-gray-700 mb-6">Reserve your session or class today</p>
              <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 mb-4">
                Make a Reservation
              </button>
              <button className="w-full border-2 border-green-600 text-green-600 py-3 rounded-lg font-bold hover:bg-green-50">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
