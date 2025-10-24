import { PageParams } from '@/app/lib/types'
import { offers } from '@/app/lib/data/offers'

export default async function OffersPage({ params }: PageParams) {
  const { locale } = await params
  const categories = ['All', 'accommodation', 'dining', 'spa', 'health-club', 'event']

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Exclusive Offers & Deals</h1>
          <p className="text-xl">
            Experience our neighborhood cultural heartland, where several exclusive offers invite guests to enjoy an
            unforgettable experience
          </p>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        {/* Filter Bar */}
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition ${
                category === 'All'
                  ? 'bg-yellow-600 text-white'
                  : 'border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div key={offer.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="bg-gray-200 h-48 relative">
                {offer.discount && (
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold">
                    {offer.discount.percentage ? `${offer.discount.percentage}%` : `$${offer.discount.amount}`} OFF
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-gray-500 mb-2 uppercase">{offer.category}</p>
                <h3 className="font-bold text-lg mb-2">{offer.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{offer.description}</p>
                <a href={`/${locale}/offers/${offer.slug}`} className="text-blue-600 font-bold hover:underline">
                  Explore →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
