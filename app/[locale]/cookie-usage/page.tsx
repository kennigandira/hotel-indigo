import { PageParams } from '@/app/lib/types'

export default async function CookieUsagePage({ params }: PageParams) {
  const { locale } = await params
  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Cookie Usage</h1>

      <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold mb-4">What are Cookies?</h2>
          <p>
            Cookies are small files that are stored on your browser or device when you visit our website. They help us
            remember your preferences and improve your browsing experience.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">How We Use Cookies</h2>
          <p>We use cookies to:</p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>Remember your login information</li>
            <li>Track your preferences and browsing history</li>
            <li>Analyze website traffic and performance</li>
            <li>Provide personalized recommendations</li>
            <li>Display relevant advertisements</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Types of Cookies</h2>
          <p>
            <strong>Essential Cookies:</strong> Required for basic website functionality
          </p>
          <p>
            <strong>Performance Cookies:</strong> Help us understand how visitors use our website
          </p>
          <p>
            <strong>Marketing Cookies:</strong> Used to deliver relevant advertisements
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Managing Cookies</h2>
          <p>
            You can control cookie settings in your browser. Most browsers allow you to refuse cookies or alert you
            when cookies are being sent.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
          <p>If you have questions about our cookie policy, please contact us at hotelindigobali.reservations@ihg.com</p>
        </section>
      </div>
    </article>
  )
}
