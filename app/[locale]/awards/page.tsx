import { PageParams } from '@/app/lib/types'
import { awards } from '@/app/lib/data/misc'

export default async function AwardsPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      <section className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Our Awards & Recognition</h1>
          <p className="text-xl">Excellence recognized by industry leaders</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-3 gap-6">
          {awards.map((award) => (
            <div key={award.id} className="border rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="bg-gray-200 h-24 mb-4 flex items-center justify-center rounded">
                <p className="text-gray-600">Award Badge</p>
              </div>
              <h3 className="font-bold text-lg mb-2">{award.name}</h3>
              <p className="text-gray-600 mb-2">{award.organization}</p>
              <p className="text-yellow-600 font-bold">{award.year}</p>
              {award.category && <p className="text-sm text-gray-500 mt-2">{award.category}</p>}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
