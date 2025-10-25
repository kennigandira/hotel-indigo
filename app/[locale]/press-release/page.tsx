import { PageParams } from '@/app/lib/types'
import { pressReleases } from '@/app/lib/data/press-releases'
import { PostGrid } from './components/PostGrid'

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

      {/* Press Releases Grid */}
      <PostGrid pressReleases={pressReleases} locale={locale} />
    </div>
  )
}
