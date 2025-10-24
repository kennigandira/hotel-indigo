import { DynamicPageParams } from '@/app/lib/types'
import { offers } from '@/app/lib/data/offers'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return offers.map((offer) => ({
    locale: params.locale,
    slug: offer.slug,
  }))
}

export default async function OfferDetailPage({ params }: DynamicPageParams) {
  const { slug } = await params
  const offer = offers.find((o) => o.slug === slug)

  if (!offer) {
    return <div>Offer not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">{offer.title}</h1>
      </section>

      {/* Offer Details */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm text-gray-500 mb-2 uppercase">{offer.category}</p>
              <h1 className="text-4xl font-bold">{offer.title}</h1>
            </div>
            {offer.discount && (
              <div className="bg-red-100 border-2 border-red-600 text-red-600 px-6 py-4 rounded-lg font-bold text-center">
                <p className="text-3xl">
                  {offer.discount.percentage ? `${offer.discount.percentage}%` : `$${offer.discount.amount}`}
                </p>
                <p className="text-sm">DISCOUNT</p>
              </div>
            )}
          </div>

          <p className="text-xl text-gray-700 mb-4">{offer.description}</p>
          <p className="text-gray-700 mb-6">{offer.longDescription}</p>

          {/* Validity */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-2">Valid From</p>
            <p className="font-bold">
              {new Date(offer.validFrom).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
              {offer.validUntil &&
                ` to ${new Date(offer.validUntil).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}`}
            </p>
          </div>

          {/* Terms */}
          {offer.terms && (
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-6">
              <h3 className="font-bold mb-2">Terms & Conditions</h3>
              <p className="text-gray-700 text-sm">{offer.terms}</p>
            </div>
          )}

          {/* CTA */}
          <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 mb-4">
            Claim This Offer
          </button>
          <button className="w-full border-2 border-blue-600 text-blue-600 py-4 rounded-lg font-bold hover:bg-blue-50">
            Share This Offer
          </button>
        </div>
      </section>
    </div>
  )
}
