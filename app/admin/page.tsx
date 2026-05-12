'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

// ─── Types ────────────────────────────────────────────────────────────────────
type Product = {
  id: string
  name: string
  description: string
  img: string
  category: string
  priceNote: string
  active: boolean
}

type Category = {
  id: string
  name: string
  slug: string
  description: string
  img: string
  active: boolean
}

// ─── Default data ─────────────────────────────────────────────────────────────
const defaultCategories: Category[] = [
  { id: 'cleaning', name: 'Cleaning Chemicals', slug: 'cleaning-chemicals', description: 'Domestic and commercial cleaning chemicals manufactured in New Zealand and overseas.', img: '/images/banner-cleaning.jpg', active: true },
  { id: 'pool', name: 'Pool Chemicals', slug: 'pool-chemicals', description: 'All types of swimming pool cleaning products including chlorine and algaecides.', img: '/images/banner-pool.jpg', active: true },
  { id: 'packaging', name: 'Packaging Solutions', slug: 'packaging', description: 'Packaging solutions for restaurants, takeaways, retailers and butcheries.', img: '/images/banner-packaging.jpg', active: true },
]

const defaultProducts: Product[] = [
  { id: 'c1', name: 'Moss and Mould Remover', description: 'Effective removal of moss and mould from surfaces.', img: '/images/prod-mould.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c2', name: 'Spray & Wipe', description: 'Multi-purpose spray and wipe cleaner for all surfaces.', img: '/images/prod-spray-bottle.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c3', name: 'Odour Removers', description: 'Neutralises and eliminates unpleasant odours.', img: '/images/prod-airfresh.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c4', name: 'ZWIPE (Perfumed)', description: 'Perfumed cleaning wipes for everyday use.', img: '/images/prod-wipes.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c5', name: 'Formula T35 – Vehicle & Machinery Cleaner', description: 'Heavy-duty cleaner for vehicles and machinery.', img: '/images/prod-vehicle.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c6', name: 'Mystic – Reodorant Spray', description: 'Pleasant reodorant spray for fresh environments.', img: '/images/prod-airfresh.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c7', name: 'Lime Dishwashing Detergent', description: 'Lime-scented dishwashing detergent.', img: '/images/prod-dishwash.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c8', name: 'Pine Disinfectant', description: 'Pine-scented disinfectant for floors and surfaces.', img: '/images/prod-pine2.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c9', name: 'StarBright – Automatic Dishwasher Powder', description: 'Automatic dishwasher powder for sparkling results.', img: '/images/prod-powder.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c10', name: 'SUPACLEAN', description: 'Powerful all-purpose cleaner.', img: '/images/prod-disinfectant.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c11', name: 'Chlorine', description: 'Chlorine for disinfection and sanitisation.', img: '/images/prod-pool-chem.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c12', name: 'Dishwasher Detergent', description: 'Dishwasher detergent for commercial use.', img: '/images/prod-dishwash.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c13', name: 'Lemon Grit Hand Cleaner', description: 'Heavy-duty grit hand cleaner with lemon scent.', img: '/images/prod-gloves.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c14', name: 'Ever-Shine Automatic Dishwasher Powder', description: 'Premium automatic dishwasher powder.', img: '/images/prod-powder.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'c15', name: 'Flowing Hand Soap', description: 'Liquid hand soap for everyday handwashing.', img: '/images/prod-handsoap.jpg', category: 'cleaning', priceNote: 'Contact Supplier', active: true },
  { id: 'p1', name: 'Liquid Chlorine', description: 'Liquid chlorine for effective pool sanitisation.', img: '/images/prod-pool-chem.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p2', name: 'SkyBlue Algaecide', description: 'Prevents and eliminates algae growth in pools.', img: '/images/prod-pool-clear.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p3', name: 'Pool Flok', description: 'Flocculant to clear cloudy pool water.', img: '/images/prod-pool.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p4', name: 'Pool – Chlor', description: 'Granular chlorine for pool water treatment.', img: '/images/prod-pool-chem.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p5', name: 'PoolStar Chlortabs', description: 'Slow-dissolving chlorine tablets for pools.', img: '/images/prod-chlorine2.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p6', name: 'Handitabs', description: 'Convenient chlorine tablets for regular dosing.', img: '/images/prod-chlorine2.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p7', name: 'Trichlo – TABS', description: 'Trichloro tablets for long-lasting pool sanitation.', img: '/images/prod-pool-chem.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p8', name: 'Chlotablets', description: 'Chlorine tablets for pool water maintenance.', img: '/images/prod-pool-clear.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p9', name: 'Handichlor', description: 'Granular chlorine for easy pool treatment.', img: '/images/prod-pool-chem.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'p10', name: 'PoolStar Hichlor', description: 'High-strength chlorine for pools.', img: '/images/prod-pool.jpg', category: 'pool', priceNote: 'Contact Supplier', active: true },
  { id: 'pkg1', name: 'Chips / Wedges Cups', description: 'Disposable cups for chips and wedges.', img: '/images/prod-packaging.jpg', category: 'packaging', priceNote: 'Contact Supplier', active: true },
  { id: 'pkg2', name: 'Foam Food Boxes', description: 'Lightweight foam food boxes for takeaways.', img: '/images/prod-packaging.jpg', category: 'packaging', priceNote: 'Contact Supplier', active: true },
  { id: 'pkg3', name: 'Vinyl Gloves', description: 'Disposable vinyl gloves for food handling.', img: '/images/prod-gloves.jpg', category: 'packaging', priceNote: 'Contact Supplier', active: true },
  { id: 'pkg4', name: 'Singlet Bags', description: 'HDPE singlet carry bags for retail use.', img: '/images/prod-packaging.jpg', category: 'packaging', priceNote: 'Contact Supplier', active: true },
]

const availableImages = [
  '/images/prod-spray-bottle.jpg', '/images/prod-mould.jpg', '/images/prod-dishwash.jpg',
  '/images/prod-disinfectant.jpg', '/images/prod-handsoap.jpg', '/images/prod-vehicle.jpg',
  '/images/prod-pool-chem.jpg', '/images/prod-powder.jpg', '/images/prod-wipes.jpg',
  '/images/prod-cleaning.jpg', '/images/prod-pool.jpg', '/images/prod-packaging.jpg',
  '/images/prod-airfresh.jpg', '/images/prod-gloves.jpg', '/images/prod-pool-clear.jpg',
  '/images/prod-chlorine2.jpg', '/images/prod-pine2.jpg', '/images/prod-laundry.jpg',
  '/images/banner-cleaning.jpg', '/images/banner-pool.jpg', '/images/banner-packaging.jpg',
  '/images/hero-cleaning.jpg', '/images/hero-pool.jpg', '/images/hero-industrial.jpg',
]

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'home' | 'contact'>('products')

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('zc_admin') === 'true') setAuthed(true)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123')) {
      sessionStorage.setItem('zc_admin', 'true')
      setAuthed(true)
    } else setError('Incorrect password.')
  }

  if (!authed) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">🔐</div>
            <h1 className="text-2xl font-bold text-amber-700">Admin Login</h1>
            <p className="text-gray-500 text-sm">Zealand Chemicals &amp; Tradings Ltd</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="Enter admin password" required />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button type="submit" className="w-full btn-orange">Login</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-amber-700">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">Zealand Chemicals &amp; Tradings Ltd</p>
        </div>
        <button onClick={() => { sessionStorage.removeItem('zc_admin'); setAuthed(false) }}
          className="text-sm text-gray-400 hover:text-red-500 transition-colors">Logout →</button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-2">
        {[
          { key: 'products', label: '📦 Products' },
          { key: 'categories', label: '📂 Categories' },
          { key: 'home', label: '🏠 Home Page' },
          { key: 'contact', label: '📞 Contact' },
        ].map(({ key, label }) => (
          <button key={key} onClick={() => setActiveTab(key as any)}
            className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-colors ${activeTab === key ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-amber-100'}`}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'products' && <ProductsManager />}
      {activeTab === 'categories' && <CategoriesManager />}
      {activeTab === 'home' && <HomeEditor />}
      {activeTab === 'contact' && <ContactEditor />}
    </div>
  )
}

// ─── Products Manager ─────────────────────────────────────────────────────────
function ProductsManager() {
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('zc_products')
      return stored ? JSON.parse(stored) : defaultProducts
    }
    return defaultProducts
  })
  const [filterCat, setFilterCat] = useState<string>('all')
  const [editId, setEditId] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newProd, setNewProd] = useState<Partial<Product>>({ category: 'cleaning', priceNote: 'Contact Supplier', active: true, img: '/images/prod-spray-bottle.jpg' })

  const save = (prods: Product[]) => {
    setProducts(prods)
    localStorage.setItem('zc_products', JSON.stringify(prods))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    save(products.map(p => p.id === id ? { ...p, ...updates } : p))
  }

  const deleteProduct = (id: string) => {
    if (confirm('Delete this product?')) save(products.filter(p => p.id !== id))
  }

  const addProduct = () => {
    if (!newProd.name?.trim()) return
    const prod: Product = {
      id: `prod_${Date.now()}`,
      name: newProd.name || '',
      description: newProd.description || '',
      img: newProd.img || '/images/prod-spray-bottle.jpg',
      category: newProd.category || 'cleaning',
      priceNote: newProd.priceNote || 'Contact Supplier',
      active: true,
    }
    save([...products, prod])
    setNewProd({ category: 'cleaning', priceNote: 'Contact Supplier', active: true, img: '/images/prod-spray-bottle.jpg' })
    setShowAdd(false)
  }

  const filtered = filterCat === 'all' ? products : products.filter(p => p.category === filterCat)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex gap-2 flex-wrap">
          {['all', 'cleaning', 'pool', 'packaging'].map(cat => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors capitalize ${filterCat === cat ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-amber-100'}`}>
              {cat === 'all' ? 'All Products' : cat}
            </button>
          ))}
        </div>
        <div className="flex gap-2 items-center">
          {saved && <span className="text-green-600 text-sm font-semibold">✓ Saved!</span>}
          <button onClick={() => setShowAdd(!showAdd)} className="btn-orange text-sm">+ Add Product</button>
        </div>
      </div>

      {/* Add product form */}
      {showAdd && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-5">
          <h3 className="font-bold text-gray-800 mb-4">Add New Product</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Product Name *</label>
              <input value={newProd.name || ''} onChange={e => setNewProd({ ...newProd, name: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" placeholder="Product name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
              <select value={newProd.category || 'cleaning'} onChange={e => setNewProd({ ...newProd, category: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none">
                <option value="cleaning">Cleaning Chemicals</option>
                <option value="pool">Pool Chemicals</option>
                <option value="packaging">Packaging</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
              <input value={newProd.description || ''} onChange={e => setNewProd({ ...newProd, description: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" placeholder="Short description" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Price Note</label>
              <input value={newProd.priceNote || ''} onChange={e => setNewProd({ ...newProd, priceNote: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" placeholder="e.g. Contact Supplier" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Image</label>
              <select value={newProd.img || ''} onChange={e => setNewProd({ ...newProd, img: e.target.value })}
                className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none">
                {availableImages.map(img => (
                  <option key={img} value={img}>{img.split('/').pop()}</option>
                ))}
              </select>
            </div>
            {newProd.img && (
              <div className="sm:col-span-2">
                <p className="text-xs text-gray-500 mb-1">Image Preview:</p>
                <div className="relative h-24 w-40 rounded overflow-hidden">
                  <Image src={newProd.img} alt="preview" fill className="object-cover" />
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addProduct} className="btn-orange text-sm">Add Product</button>
            <button onClick={() => setShowAdd(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2">Cancel</button>
          </div>
        </div>
      )}

      {/* Products table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-amber-50 border-b border-amber-100">
            <tr>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold">Product</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold hidden md:table-cell">Category</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold hidden lg:table-cell">Description</th>
              <th className="text-left px-4 py-3 text-gray-600 font-semibold hidden md:table-cell">Price Note</th>
              <th className="text-center px-4 py-3 text-gray-600 font-semibold">Active</th>
              <th className="text-right px-4 py-3 text-gray-600 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(product => (
              <tr key={product.id} className={`hover:bg-gray-50 transition-colors ${!product.active ? 'opacity-50' : ''}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 rounded overflow-hidden flex-shrink-0">
                      <Image src={product.img} alt={product.name} fill className="object-cover" />
                    </div>
                    {editId === product.id ? (
                      <input
                        value={product.name}
                        onChange={e => updateProduct(product.id, { name: e.target.value })}
                        className="border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none w-48"
                      />
                    ) : (
                      <span className="font-medium text-gray-800">{product.name}</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  {editId === product.id ? (
                    <select value={product.category} onChange={e => updateProduct(product.id, { category: e.target.value })}
                      className="border rounded px-2 py-1 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none">
                      <option value="cleaning">Cleaning</option>
                      <option value="pool">Pool</option>
                      <option value="packaging">Packaging</option>
                    </select>
                  ) : (
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                      product.category === 'cleaning' ? 'bg-amber-100 text-amber-700' :
                      product.category === 'pool' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                    }`}>{product.category}</span>
                  )}
                </td>
                <td className="px-4 py-3 hidden lg:table-cell text-gray-500">
                  {editId === product.id ? (
                    <input value={product.description} onChange={e => updateProduct(product.id, { description: e.target.value })}
                      className="border rounded px-2 py-1 text-xs w-full focus:ring-2 focus:ring-amber-400 focus:outline-none" />
                  ) : (
                    <span className="text-xs line-clamp-2">{product.description}</span>
                  )}
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  {editId === product.id ? (
                    <input value={product.priceNote} onChange={e => updateProduct(product.id, { priceNote: e.target.value })}
                      className="border rounded px-2 py-1 text-xs w-28 focus:ring-2 focus:ring-amber-400 focus:outline-none" />
                  ) : (
                    <span className="text-xs text-amber-600">{product.priceNote}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => updateProduct(product.id, { active: !product.active })}
                    className={`w-10 h-5 rounded-full transition-colors relative ${product.active ? 'bg-green-400' : 'bg-gray-300'}`}>
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${product.active ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    {editId === product.id ? (
                      <>
                        <div className="flex flex-col gap-1">
                          <select value={product.img} onChange={e => updateProduct(product.id, { img: e.target.value })}
                            className="border rounded px-2 py-1 text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none max-w-[180px]">
                            {availableImages.map(img => (
                              <option key={img} value={img}>{img.split('/').pop()}</option>
                            ))}
                          </select>
                        </div>
                        <button onClick={() => setEditId(null)} className="text-xs text-green-600 hover:text-green-800 font-semibold px-2 py-1 bg-green-50 rounded">Done</button>
                      </>
                    ) : (
                      <button onClick={() => setEditId(product.id)} className="text-xs text-amber-600 hover:text-amber-800 font-semibold px-2 py-1 bg-amber-50 rounded">Edit</button>
                    )}
                    <button onClick={() => deleteProduct(product.id)} className="text-xs text-red-400 hover:text-red-600 font-semibold px-2 py-1 bg-red-50 rounded">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-8">No products in this category.</p>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-3">Changes are saved automatically. Connect Supabase to persist across devices.</p>
    </div>
  )
}

// ─── Categories Manager ───────────────────────────────────────────────────────
function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('zc_categories')
      return stored ? JSON.parse(stored) : defaultCategories
    }
    return defaultCategories
  })
  const [saved, setSaved] = useState(false)

  const save = (cats: Category[]) => {
    setCategories(cats)
    localStorage.setItem('zc_categories', JSON.stringify(cats))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const update = (id: string, updates: Partial<Category>) => save(categories.map(c => c.id === id ? { ...c, ...updates } : c))

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-lg font-bold text-gray-800">Product Categories</h2>
        {saved && <span className="text-green-600 text-sm font-semibold">✓ Saved!</span>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white rounded-xl shadow overflow-hidden">
            <div className="relative h-32">
              <Image src={cat.img} alt={cat.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-3">
                <span className="text-white font-bold text-sm">{cat.name}</span>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Category Name</label>
                <input value={cat.name} onChange={e => update(cat.id, { name: e.target.value })}
                  className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <textarea value={cat.description} onChange={e => update(cat.id, { description: e.target.value })}
                  rows={2} className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Banner Image</label>
                <select value={cat.img} onChange={e => update(cat.id, { img: e.target.value })}
                  className="w-full border rounded px-3 py-1.5 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none">
                  {availableImages.map(img => (
                    <option key={img} value={img}>{img.split('/').pop()}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => update(cat.id, { active: !cat.active })}
                  className={`w-10 h-5 rounded-full transition-colors relative ${cat.active ? 'bg-green-400' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${cat.active ? 'left-5' : 'left-0.5'}`} />
                </button>
                <span className="text-xs text-gray-500">{cat.active ? 'Visible' : 'Hidden'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-4">Changes are saved automatically. Connect Supabase to persist across devices.</p>
    </div>
  )
}

// ─── Home Editor ──────────────────────────────────────────────────────────────
function HomeEditor() {
  const [hero, setHero] = useState(localStorage?.getItem('zc_hero') || 'Cleaning Chemicals')
  const [subtext, setSubtext] = useState(localStorage?.getItem('zc_subtext') || 'We supply all type of domestic and commercial cleaning chemicals. Importers and Distributors.')
  const [welcome, setWelcome] = useState(localStorage?.getItem('zc_welcome') || 'Zealand Chemicals & Tradings Limited is selling all types of cleaning chemicals...')
  const [saved, setSaved] = useState(false)

  const save = () => {
    localStorage.setItem('zc_hero', hero)
    localStorage.setItem('zc_subtext', subtext)
    localStorage.setItem('zc_welcome', welcome)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-5 max-w-2xl">
      <h2 className="text-lg font-bold text-gray-800">Home Page Content</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Hero Slide 1 Title</label>
        <input value={hero} onChange={e => setHero(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Hero Slide 1 Subtitle</label>
        <textarea value={subtext} onChange={e => setSubtext(e.target.value)} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Welcome / About Text</label>
        <textarea value={welcome} onChange={e => setWelcome(e.target.value)} rows={5} className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
      </div>
      <button onClick={save} className="btn-orange">{saved ? '✓ Saved!' : 'Save Changes'}</button>
      <p className="text-xs text-gray-400">Note: Connect Supabase to persist changes across devices.</p>
    </div>
  )
}

// ─── Contact Editor ───────────────────────────────────────────────────────────
function ContactEditor() {
  const [info, setInfo] = useState(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('zc_contact') : null
    return stored ? JSON.parse(stored) : {
      director: 'Mohanan Morganan', city: 'Manukau City, Auckland',
      ph1: '09 279 0415', ph2: '09 277 5606', mob: '0211871456', email: 'zealchem@gmail.com',
    }
  })
  const [saved, setSaved] = useState(false)

  const labels: Record<string, string> = { director: 'Managing Director', city: 'Location', ph1: 'Phone 1', ph2: 'Phone 2', mob: 'Mobile', email: 'Email' }

  const save = () => {
    localStorage.setItem('zc_contact', JSON.stringify(info))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4 max-w-lg">
      <h2 className="text-lg font-bold text-gray-800">Contact Information</h2>
      {Object.entries(info).map(([k, v]) => (
        <div key={k}>
          <label className="block text-sm font-medium text-gray-700 mb-1">{labels[k] || k}</label>
          <input value={v as string} onChange={e => setInfo({ ...info, [k]: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none" />
        </div>
      ))}
      <button onClick={save} className="btn-orange">{saved ? '✓ Saved!' : 'Save Changes'}</button>
      <p className="text-xs text-gray-400">Note: Connect Supabase to persist changes across devices.</p>
    </div>
  )
}
