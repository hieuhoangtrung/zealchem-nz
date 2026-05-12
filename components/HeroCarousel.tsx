'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    img: '/images/hero-cleaning.jpg',
    title: 'Cleaning Chemicals',
    subtitle: 'We supply all types of domestic and commercial cleaning chemicals. Importers and Distributors.',
    cta: { label: 'View Products', href: '/cleaning-chemicals' },
    accent: 'from-amber-900/80',
  },
  {
    img: '/images/hero-pool.jpg',
    title: 'Pool Chemicals',
    subtitle: 'Keep your swimming pool clean, safe and crystal clear with our range of pool chemicals.',
    cta: { label: 'View Pool Products', href: '/pool-chemicals' },
    accent: 'from-blue-900/80',
  },
  {
    img: '/images/hero-products.jpg',
    title: 'Commercial Products',
    subtitle: 'A full range of professional cleaning solutions for businesses across New Zealand.',
    cta: { label: 'Contact Us', href: '/contact' },
    accent: 'from-amber-900/80',
  },
  {
    img: '/images/hero-industrial.jpg',
    title: 'Packaging Solutions',
    subtitle: 'Packaging products for restaurants, fast food takeaways, retailers and butcheries.',
    cta: { label: 'View Packaging', href: '/packaging' },
    accent: 'from-green-900/80',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goTo = useCallback((index: number) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent(index)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length), [current, goTo])

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="relative overflow-hidden h-[420px] md:h-[500px]">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <Image
            src={slide.img}
            alt={slide.title}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          {/* Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent} to-transparent`} />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-6xl mx-auto px-8 w-full">
              <div
                className={`max-w-xl transition-all duration-700 ${i === current ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg text-white/90 mb-7 leading-relaxed drop-shadow">
                  {slide.subtitle}
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Link
                    href={slide.cta.href}
                    className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-7 py-3 rounded-lg transition-colors shadow-lg"
                  >
                    {slide.cta.label}
                  </Link>
                  <Link
                    href="/contact"
                    className="border-2 border-white/80 text-white font-semibold px-7 py-3 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 backdrop-blur-sm transition-colors"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 backdrop-blur-sm transition-colors"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? 'bg-amber-400 w-8 h-3'
                : 'bg-white/50 hover:bg-white/80 w-3 h-3'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute top-5 right-6 z-20 text-white/70 text-sm font-medium">
        {current + 1} / {slides.length}
      </div>
    </section>
  )
}
