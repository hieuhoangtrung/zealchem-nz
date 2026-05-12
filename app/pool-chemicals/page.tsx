import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Pool Chemicals | Zealand Chemicals & Tradings Ltd',
}

const products = [
  { name: 'Liquid Chlorine', img: '/images/prod-pool-chem.jpg', desc: 'Liquid chlorine for effective pool sanitisation.' },
  { name: 'SkyBlue Algaecide', img: '/images/prod-pool-clear.jpg', desc: 'Prevents and eliminates algae growth in pools.' },
  { name: 'Pool Flok', img: '/images/prod-pool.jpg', desc: 'Flocculant to clear cloudy pool water.' },
  { name: 'Pool – Chlor', img: '/images/prod-pool-chem.jpg', desc: 'Granular chlorine for pool water treatment.' },
  { name: 'PoolStar Chlortabs', img: '/images/prod-chlorine2.jpg', desc: 'Slow-dissolving chlorine tablets for pools.' },
  { name: 'Handitabs', img: '/images/prod-chlorine2.jpg', desc: 'Convenient chlorine tablets for regular dosing.' },
  { name: 'Trichlo – TABS', img: '/images/prod-pool-chem.jpg', desc: 'Trichloro tablets for long-lasting pool sanitation.' },
  { name: 'Chlotablets', img: '/images/prod-pool-clear.jpg', desc: 'Chlorine tablets for pool water maintenance.' },
  { name: 'Handichlor', img: '/images/prod-pool-chem.jpg', desc: 'Granular chlorine for easy pool treatment.' },
  { name: 'PoolStar Hichlor', img: '/images/prod-pool.jpg', desc: 'High-strength chlorine for pools.' },
]

export default function PoolChemicalsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header with high-quality pool banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
        <Image src="/images/banner-pool.jpg" alt="Pool Chemicals" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-blue-900/70 flex items-center px-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Pool Chemicals</h1>
            <p className="text-white/90 text-base">
              All types of swimming pool cleaning products. Keep your pool clean, safe, and crystal clear.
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
              <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full border border-blue-200">
                Price: Contact Supplier
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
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
