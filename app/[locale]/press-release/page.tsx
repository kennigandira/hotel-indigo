import { PageParams } from '@/app/lib/types'
import { pressReleases } from '@/app/lib/data/press-releases'

export default async function PressReleasesPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Press Release</h1>
          <p className="text-xl">Let's explore our neighborhood stories for the latest news and releases</p>
        </div>
      </section>

      {/* Press Releases Listing */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="space-y-8">
          {pressReleases.map((pr) => (
            <div key={pr.id} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
              <div className="grid grid-cols-4 gap-6">
                <div className="bg-gray-200 h-48"></div>
                <div className="col-span-3 p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(pr.publishedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <h2 className="text-2xl font-bold mb-3">{pr.title}</h2>
                  <p className="text-gray-700 mb-4">{pr.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      {pr.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-block bg-gray-200 text-gray-800 text-xs px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={`/${locale}/press-release/${pr.slug}`}
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Read More →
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
