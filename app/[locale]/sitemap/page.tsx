import { PageParams } from '@/app/lib/types'

export default async function SitemapPage({ params }: PageParams) {
  const { locale } = await params

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-12">Sitemap</h1>

      <div className="grid grid-cols-4 gap-12">
        {/* Main */}
        <div>
          <h2 className="font-bold text-lg mb-4">Main</h2>
          <ul className="space-y-2">
            <li>
              <a href={`/${locale}`} className="text-blue-600 hover:underline">
                Homepage
              </a>
            </li>
            <li>
              <a href={`/${locale}/about-us`} className="text-blue-600 hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href={`/${locale}/contact`} className="text-blue-600 hover:underline">
                Contact & FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Accommodations */}
        <div>
          <h2 className="font-bold text-lg mb-4">Accommodations</h2>
          <ul className="space-y-2">
            <li>
              <a href={`/${locale}/accommodation/rooms`} className="text-blue-600 hover:underline">
                Rooms
              </a>
            </li>
            <li>
              <a href={`/${locale}/accommodation/suites`} className="text-blue-600 hover:underline">
                Suites
              </a>
            </li>
            <li>
              <a href={`/${locale}/accommodation/one-bedroom-villa`} className="text-blue-600 hover:underline">
                One Bedroom Villa
              </a>
            </li>
            <li>
              <a href={`/${locale}/accommodation/two-bedroom-villa`} className="text-blue-600 hover:underline">
                Two Bedroom Villa
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="font-bold text-lg mb-4">Services</h2>
          <ul className="space-y-2">
            <li>
              <a href={`/${locale}/wellness`} className="text-blue-600 hover:underline">
                Wellness
              </a>
            </li>
            <li>
              <a href={`/${locale}/facilities/sava-spa`} className="text-blue-600 hover:underline">
                Sava Spa
              </a>
            </li>
            <li>
              <a href={`/${locale}/facilities/health-club`} className="text-blue-600 hover:underline">
                Health Club
              </a>
            </li>
            <li>
              <a href={`/${locale}/gallery`} className="text-blue-600 hover:underline">
                Gallery
              </a>
            </li>
          </ul>
        </div>

        {/* Events & More */}
        <div>
          <h2 className="font-bold text-lg mb-4">Events & More</h2>
          <ul className="space-y-2">
            <li>
              <a href={`/${locale}/wedding`} className="text-blue-600 hover:underline">
                Weddings
              </a>
            </li>
            <li>
              <a href={`/${locale}/meeting`} className="text-blue-600 hover:underline">
                Meetings
              </a>
            </li>
            <li>
              <a href={`/${locale}/offers`} className="text-blue-600 hover:underline">
                Offers
              </a>
            </li>
            <li>
              <a href={`/${locale}/press-release`} className="text-blue-600 hover:underline">
                Press Releases
              </a>
            </li>
            <li>
              <a href={`/${locale}/awards`} className="text-blue-600 hover:underline">
                Awards
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal */}
      <div className="mt-12 pt-12 border-t">
        <h2 className="font-bold text-lg mb-4">Legal</h2>
        <div className="space-y-2 inline-block">
          <a href={`/${locale}/privacy-policy`} className="text-blue-600 hover:underline block">
            Privacy Policy
          </a>
          <a href={`/${locale}/term-of-use`} className="text-blue-600 hover:underline block">
            Terms of Use
          </a>
          <a href={`/${locale}/cookie-usage`} className="text-blue-600 hover:underline block">
            Cookie Usage
          </a>
        </div>
      </div>
    </div>
  )
}
