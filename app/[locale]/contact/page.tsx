import { PageParams } from '@/app/lib/types'
import { faqs } from '@/app/lib/data/misc'
import { ContactInfo } from './components/ContactInfo'
import { ContactForm } from './components/ContactForm'

export default async function ContactPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      {/* Contact Section */}
      <section className="py-[3rem]">
        <div className="container mx-auto font-primary font-light">
          <div className="flex flex-col sm:grid grid-cols-2">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="border rounded-lg">
                <details className="group cursor-pointer">
                  <summary className="flex justify-between items-center p-6 font-bold hover:bg-gray-50">
                    <span>{faq.question}</span>
                    <span className="group-open:rotate-180 transition">▼</span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-700 border-t">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
