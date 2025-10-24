import { PageParams } from '@/app/lib/types'

export default async function EventsPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Events & Celebrations</h1>
          <p className="text-xl mb-8">Make your special events unforgettable</p>
          <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
            Plan Your Event
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 gap-8">
          <div className="border rounded-lg overflow-hidden hover:shadow-lg transition">
            <div className="bg-gray-200 h-64"></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">Weddings</h3>
              <p className="text-gray-700 mb-4">Make your dream wedding a reality on our beachfront</p>
              <a href={`/${locale}/wedding`} className="text-blue-600 font-bold hover:underline">
                Explore Wedding Services →
              </a>
            </div>
          </div>
          <div className="border rounded-lg overflow-hidden hover:shadow-lg transition">
            <div className="bg-gray-200 h-64"></div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">Meetings & Corporate Events</h3>
              <p className="text-gray-700 mb-4">Professional spaces for your business events</p>
              <a href={`/${locale}/meeting`} className="text-blue-600 font-bold hover:underline">
                Explore Meeting Facilities →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
