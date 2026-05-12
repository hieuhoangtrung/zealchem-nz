import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-700 to-amber-600 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex justify-center mb-5">
          <Logo size={36} textColor="white" />
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-4 text-sm">
          <Link href="/" className="hover:text-amber-200 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-amber-200 transition-colors">About Us</Link>
          <Link href="/cleaning-chemicals" className="hover:text-amber-200 transition-colors">Cleaning Chemicals</Link>
          <Link href="/pool-chemicals" className="hover:text-amber-200 transition-colors">Pool Chemicals</Link>
          <Link href="/packaging" className="hover:text-amber-200 transition-colors">Packaging Solutions</Link>
          <Link href="/contact" className="hover:text-amber-200 transition-colors">Contact Us</Link>
          <Link href="/admin" className="hover:text-amber-200 transition-colors opacity-60">Admin</Link>
        </div>
        <p className="text-center text-sm opacity-80">
          Copyright ©{new Date().getFullYear()} Zealand Chemicals &amp; Tradings Ltd | All rights reserved.
        </p>
      </div>
    </footer>
  )
}
