import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Cleaning Chemicals | Zealand Chemicals & Tradings Ltd',
}

const products = [
  { name: 'Moss and Mould Remover', img: '/images/prod-mould.jpg', desc: 'Effective removal of moss and mould from surfaces.' },
  { name: 'Spray & Wipe', img: '/images/prod-disinfectant.jpg', desc: 'Multi-purpose spray and wipe cleaner for all surfaces.' },
  { name: 'Odour Removers', img: '/images/prod-airfresh.jpg', desc: 'Neutralises and eliminates unpleasant odours.' },
  { name: 'ZWIPE (Perfumed)', img: '/images/prod-wipes.jpg', desc: 'Perfumed cleaning wipes for everyday use.' },
  { name: 'Formula T35 – Vehicle & Machinery Cleaner', img: '/images/prod-vehicle.jpg', desc: 'Heavy-duty cleaner for vehicles and machinery.' },
  { name: 'Mystic – Reodorant Spray', img: '/images/prod-spray-bottle.jpg', desc: 'Pleasant reodorant spray for fresh environments.' },
  { name: 'Lime Dishwashing Detergent', img: '/images/prod-dishwash.jpg', desc: 'Lime-scented dishwashing detergent.' },
  { name: 'Pine Disinfectant', img: '/images/prod-pine2.jpg', desc: 'Pine-scented disinfectant for floors and surfaces.' },
  { name: 'StarBright – Automatic Dishwasher Powder', img: '/images/prod-laundry.jpg', desc: 'Automatic dishwasher powder for sparkling results.' },
  { name: 'SUPACLEAN', img: '/images/prod-disinfectant.jpg', desc: 'Powerful all-purpose cleaner.' },
  { name: 'Chlorine', img: '/images/prod-pool-chem.jpg', desc: 'Chlorine for disinfection and sanitisation.' },
  { name: 'Dishwasher Detergent', img: '/images/prod-dishwash.jpg', desc: 'Dishwasher detergent for commercial use.' },
  { name: 'Lemon Grit Hand Cleaner', img: '/images/prod-gloves.jpg', desc: 'Heavy-duty grit hand cleaner with lemon scent.' },
  { name: 'Ever-Shine Automatic Dishwasher Powder', img: '/images/prod-laundry.jpg', desc: 'Premium automatic dishwasher powder.' },
  { name: 'Flowing Hand Soap', img: '/images/prod-handsoap.jpg', desc: 'Liquid hand soap for everyday handwashing.' },
]

export default function CleaningChemicalsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header with high-quality banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
        <Image src="/images/banner-cleaning.jpg" alt="Cleaning Chemicals" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-amber-900/70 flex items-center px-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Cleaning Chemicals</h1>
            <p className="text-white/90 text-base">
              We supply domestic and commercial cleaning chemicals manufactured in New Zealand.
            </p>
          </div>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {products.map((product) => (
          <div key={product.name} className="card group">
            <div className="relative h-40 overflow-hidden">
              <Image
                src={product.img}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{product.desc}</p>
              <span className="inline-block bg-amber-50 text-amber-700 text-xs font-semibold px-2 py-1 rounded-full border border-amber-200">
                Price: Contact Supplier
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
        <p className="text-gray-700 mb-4">
          Please do try our products. Contact us by phone call or email or visit our office to make a purchase.
        </p>
        <Link href="/contact" className="btn-orange inline-block">
          Contact Us →
        </Link>
      </div>
    </div>
  )
}
