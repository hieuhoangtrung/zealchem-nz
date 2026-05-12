import Link from 'next/link'
import Image from 'next/image'
import HeroCarousel from '@/components/HeroCarousel'

const productCategories = [
  {
    title: 'Cleaning Chemicals',
    description: 'Domestic and commercial cleaning chemicals manufactured in New Zealand and overseas.',
    img: '/images/hero-cleaning.jpg',
    href: '/cleaning-chemicals',
  },
  {
    title: 'Pool Chemicals',
    description: 'All types of swimming pool cleaning products including chlorine and algaecides.',
    img: '/images/hero-pool.jpg',
    href: '/pool-chemicals',
  },
  {
    title: 'Packaging Products',
    description: 'Packaging solutions for restaurants, takeaways, retailers and butcheries.',
    img: '/images/hero-industrial.jpg',
    href: '/packaging',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Welcome Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-md p-8 mb-10">
          <h2 className="text-2xl font-bold text-amber-700 mb-4">Welcome</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Zealand Chemicals &amp; Tradings Limited</strong> is selling all types of cleaning chemicals
            which is manufactured in New Zealand and overseas. It also sells the swimming pool chemicals as
            well as other car cleaning products. There is another company called Zeal Packaging Solutions
            which is operating under the Zealand Chemicals &amp; Tradings Limited.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The company is importing from China the number one perforated clothes and wholesales at a very
            competitive prices. You will see on our website the cleaning chemicals and swimming pool chemicals
            as well as other products which we are selling.
          </p>
        </div>

        {/* Product Categories */}
        <h2 className="text-2xl font-bold text-amber-700 mb-6 text-center">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {productCategories.map((cat) => (
            <Link key={cat.href} href={cat.href} className="card group">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={cat.img}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{cat.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{cat.description}</p>
                <span className="mt-3 inline-block text-amber-600 font-semibold text-sm group-hover:underline">
                  View Products →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
