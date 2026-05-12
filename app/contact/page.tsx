import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | Zealand Chemicals & Tradings Ltd',
}

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-amber-700 mb-6 pb-3 border-b-2 border-amber-200">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Details */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Head Office</h2>
            <div className="space-y-3 text-gray-700">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold">Zealand Chemicals &amp; Tradings Ltd</p>
                  <p>Manukau City, Auckland</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">👤</span>
                <div>
                  <p className="font-semibold">Managing Director</p>
                  <p>Mohanan Morganan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📞</span>
                <div>
                  <p>Ph: <a href="tel:0927904150" className="text-amber-600 hover:underline">09 279 0415</a></p>
                  <p>Ph: <a href="tel:0927756060" className="text-amber-600 hover:underline">09 277 5606</a></p>
                  <p>Mob: <a href="tel:0211871456" className="text-amber-600 hover:underline">0211871456</a></p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✉️</span>
                <div>
                  <a href="mailto:zealchem@gmail.com" className="text-amber-600 hover:underline">
                    zealchem@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-6 rounded-xl overflow-hidden shadow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3193.0!2d174.853842!3d-36.983285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x500ef6143a29917!2s79+Cambridge+Terrace%2C+Papatoetoe%2C+Auckland+2025!5e0!3m2!1sen!2snz!4v1"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zealand Chemicals Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Send Us a Message</h2>
            <form className="space-y-4" action="mailto:zealchem@gmail.com" method="post" encType="text/plain">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Email *</label>
                <input
                  type="email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="What is this about?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                <textarea
                  rows={5}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-orange"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
