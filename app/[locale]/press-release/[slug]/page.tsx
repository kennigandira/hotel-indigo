import { DynamicPageParams } from '@/app/lib/types'
import { pressReleases } from '@/app/lib/data/press-releases'

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return pressReleases.map((pr) => ({
    locale: params.locale,
    slug: pr.slug,
  }))
}

export default async function PressReleaseDetailPage({ params }: DynamicPageParams) {
  const { slug } = await params
  const pressRelease = pressReleases.find((pr) => pr.slug === slug)

  if (!pressRelease) {
    return <div>Press release not found</div>
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-200 h-96 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-600">Featured Image</h1>
      </section>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 py-16">
        <header className="mb-8">
          <p className="text-sm text-gray-500 mb-4">
            Published{' '}
            {new Date(pressRelease.publishedDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
            {pressRelease.author && ` by ${pressRelease.author}`}
          </p>
          <h1 className="text-4xl font-bold mb-4">{pressRelease.title}</h1>
          <p className="text-xl text-gray-600">{pressRelease.description}</p>
        </header>

        {/* Tags */}
        <div className="flex gap-2 mb-8">
          {pressRelease.tags.map((tag) => (
            <span key={tag} className="inline-block bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <p>{pressRelease.content}</p>
        </div>

        {/* Share Section */}
        <div className="border-t pt-8">
          <h3 className="font-bold mb-4">Share This Article</h3>
          <div className="flex gap-4">
            <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">Facebook</button>
            <button className="bg-blue-400 text-white px-6 py-2 rounded hover:bg-blue-500">Twitter</button>
            <button className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700">Email</button>
          </div>
        </div>
      </article>
    </div>
  )
}
