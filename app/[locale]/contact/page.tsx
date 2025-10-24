import { PageParams } from '@/app/lib/types'
import { contactInfo, faqs } from '@/app/lib/data/misc'

export default async function ContactPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Contact Us & FAQ</h1>
          <p className="text-xl">We're here to help and answer any questions you might have</p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
            <div className="space-y-6">
              <div>
                <p className="text-gray-600 mb-2">Email</p>
                <p className="text-lg font-bold">
                  <a href={`mailto:${contactInfo.email}`} className="text-blue-600 hover:underline">
                    {contactInfo.email}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Phone</p>
                <p className="text-lg font-bold">
                  <a href={`tel:${contactInfo.phone}`} className="text-blue-600 hover:underline">
                    {contactInfo.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Address</p>
                <p className="text-lg font-bold">{contactInfo.address}</p>
              </div>
            </div>

            {/* Department Contacts */}
            <div className="mt-10">
              <h3 className="text-xl font-bold mb-4">Department Contacts</h3>
              <div className="space-y-4">
                {contactInfo.departments.map((dept, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <p className="font-bold">{dept.name}</p>
                    <p className="text-gray-600 text-sm">{dept.contact}</p>
                    <a href={`mailto:${dept.email}`} className="text-blue-600 text-sm hover:underline">
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2">Name</label>
                <input
                  type="text"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your email"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Subject</label>
                <select className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option>General Inquiry</option>
                  <option>Booking Question</option>
                  <option>Feedback</option>
                  <option>Special Request</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-2">Message</label>
                <textarea
                  className="w-full border rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Your message"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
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
