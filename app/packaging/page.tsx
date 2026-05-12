import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Packaging Solutions | Zealand Chemicals & Tradings Ltd',
}

const col1 = [
  'Chips / Wedges Cups', 'Coffee Cups', 'Cold Cups', 'Cutleries', 'Straws',
  'Foam Food Boxes', 'Plastic Food Boxes', 'Foam Trays', 'Round Plastic Containers',
  'Burger Food Containers', 'Sho Bowls', 'Sushi Containers', 'Bio Plates Round',
  'Bio Plates Oval', 'Poly Bags', 'Click Seal Bags', 'Stock Bags', 'Produce Bags',
  'Printed Bags', 'Rubbish Bags', 'Singlet Bags',
]

const col2 = [
  'Coffee Dreg Bags', 'Eftpos / CR Rolls', 'Packaging Tapes', 'Sellotapes',
  'Masking Tapes', 'Bag Neck Sealing Tape', 'Tape Dispensers', 'Labelopes',
  'Packaging Labels', 'Aluminium Foil', 'Food Wraps', 'Baking Paper',
  'Latex Gloves', 'Vinyl Gloves', 'Silverlined Gloves', 'Disposable Aprons / Hats',
  'Sleeve Protectors', 'Beard Covers', 'Boot Covers', 'Coveralls',
  'Serviettes', 'Toilet Rolls', 'White Paper Bags', 'Kitchen Wipes',
  'Facial Tissue', 'Thermal Rolls', 'Garbage Bags', 'Pet Cups',
  'Aluminium Platter Oval', '...and many more items!',
]

const featured = [
  { name: 'Chips & Wedges Cups', img: '/images/stock-foodbox.jpg' },
  { name: 'Hot & Cold Cups', img: '/images/stock-foodbox.jpg' },
  { name: 'Foam Food Boxes', img: '/images/Food1.jpg' },
  { name: 'Food Containers (PP Round, Rectangle & Square with lids)', img: '/images/stock-foodbox.jpg' },
  { name: 'Cutlery', img: '/images/stock-packaging.jpg' },
  { name: 'Bio Plates', img: '/images/stock-packaging.jpg' },
  { name: 'Plastic Plates', img: '/images/stock-packaging.jpg' },
  { name: 'Food Wrap & Aluminium Foil', img: '/images/stock-packaging.jpg' },
  { name: 'HDPE Roll Bags / Produce Bags', img: '/images/stock-packaging.jpg' },
  { name: 'Singlet Bags', img: '/images/stock-packaging.jpg' },
  { name: 'Vinyl Gloves', img: '/images/stock-cleaning-products.jpg' },
  { name: 'Eftpos & Cash Register Rolls', img: '/images/stock-packaging.jpg' },
]

export default function PackagingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header with high-quality packaging banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-40">
        <Image src="/images/banner-packaging.jpg" alt="Packaging Solutions" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-green-900/60 flex items-center px-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Zeal Packaging Solutions</h1>
            <p className="text-white/90 text-base">
              Packaging products for restaurants, fast food takeaways, retailers, butcheries and more.
            </p>
          </div>
        </div>
      </div>

      {/* Featured products grid */}
      <h2 className="text-xl font-bold text-gray-800 mb-5">Featured Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {featured.map((p) => (
          <div key={p.name} className="card group overflow-hidden">
            <div className="relative h-28 overflow-hidden">
              <Image src={p.img} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <p className="p-2 text-xs font-medium text-gray-700 text-center">{p.name}</p>
          </div>
        ))}
      </div>

      {/* Full product list */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
        <h2 className="text-xl font-bold text-amber-700 mb-5">Full Product List</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <ul className="space-y-1">
            {col1.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-amber-500">✓</span> {item}
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            {col2.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-amber-500">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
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
