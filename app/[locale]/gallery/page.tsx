import { PageParams } from '@/app/lib/types'
import { galleryCategories } from '@/app/lib/data/gallery'

export default async function GalleryPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Gallery</h1>
          <p className="text-xl">Explore the beauty of Hotel Indigo Bali Seminyak</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-12">
          <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
            <button className="px-6 py-2 rounded-full bg-purple-600 text-white font-bold whitespace-nowrap">
              All
            </button>
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                className="px-6 py-2 rounded-full border-2 border-purple-600 text-purple-600 font-bold whitespace-nowrap hover:bg-purple-100"
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-3 gap-6">
            {galleryCategories.flatMap((category) =>
              category.images.slice(0, 6).map((image) => (
                <div key={image.id} className="aspect-square bg-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group">
                  <div className="w-full h-full flex items-center justify-center relative bg-gradient-to-br from-gray-200 to-gray-300 group-hover:from-gray-300 group-hover:to-gray-400">
                    <p className="text-gray-600 text-center px-4">{image.title || 'Image'}</p>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition"></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
