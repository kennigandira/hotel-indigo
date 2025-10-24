import { PageParams } from '@/app/lib/types'

export default async function PrivacyPolicyPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

      <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
          <p>
            Hotel Indigo Bali Seminyak Beach ("we", "us", "our", or "Company") is committed to protecting your privacy.
            This Privacy Policy explains our privacy practices and how we collect, use, and safeguard your information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as when you make a booking, create an account, or
            contact us for support. This may include your name, email address, phone number, and payment information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
          <p>
            We use your information to process bookings, provide customer service, send promotional materials (with your
            consent), and improve our website and services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">4. Data Protection</h2>
          <p>
            We implement appropriate security measures to protect your personal information from unauthorized access,
            alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">5. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at hotelindigobali.reservations@ihg.com</p>
        </section>
      </div>
    </article>
  )
}
