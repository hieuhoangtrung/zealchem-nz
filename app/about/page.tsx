import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | Zealand Chemicals & Tradings Ltd',
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-amber-700 mb-6 pb-3 border-b-2 border-amber-200">
          About Our Company
        </h1>

        <div className="space-y-5 text-gray-700 leading-relaxed">
          <p>
            <strong className="text-amber-700">Zealand Chemicals &amp; Tradings Limited</strong> was founded
            in 2006 and has been serving customers since then. It has its head office in Manukau City. Zealand
            Chemicals &amp; Tradings Limited are wholesalers, distributors and importers of residential and
            commercial cleaning products. We also distribute and wholesale perforated cleaning cloths with
            multi-use, imported from China.
          </p>

          <p>
            Customer satisfaction is a guarantee and customer first is our motive. Consumers are our most
            valuable guests and we give a great experience to them. We provide all types of cleaning chemicals,
            detergents, sprays, odour removers, car cleaning products, chlorine, moss &amp; mould remover,
            spray &amp; go, cleaning clothes and more.
          </p>

          <p>
            We also provide all types of packaging products and plastic disposal plates, cups, knives, spoons,
            bowls, serviettes and much more at very competitive prices.
          </p>

          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
            <p className="font-semibold text-amber-800">
              Importers of goods from China, India, Malaysia, Taiwan and Japan.
            </p>
          </div>
        </div>

        {/* Key Facts */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Founded', value: '2006' },
            { label: 'Location', value: 'Manukau City, Auckland' },
            { label: 'Specialty', value: 'Cleaning & Packaging' },
          ].map((fact) => (
            <div key={fact.label} className="bg-amber-50 rounded-xl p-4 text-center">
              <p className="text-2xl font-bold text-amber-700">{fact.value}</p>
              <p className="text-sm text-gray-600 mt-1">{fact.label}</p>
            </div>
          ))}
        </div>

        {/* Managing Director */}
        <div className="mt-8 bg-gray-50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-amber-700 mb-3">Company Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <div><span className="font-semibold">Company:</span> Zealand Chemicals &amp; Tradings Ltd</div>
            <div><span className="font-semibold">Managing Director:</span> Mohanan Morganan</div>
            <div><span className="font-semibold">City:</span> Manukau City, Auckland</div>
            <div><span className="font-semibold">Email:</span> <a href="mailto:zealchem@gmail.com" className="text-amber-600 hover:underline">zealchem@gmail.com</a></div>
            <div><span className="font-semibold">Phone:</span> 09 279 0415 / 09 277 5606</div>
            <div><span className="font-semibold">Mobile:</span> 0211871456</div>
          </div>
        </div>
      </div>
    </div>
  )
}
