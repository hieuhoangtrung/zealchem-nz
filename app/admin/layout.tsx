export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-amber-700 text-white text-center py-2 text-sm font-medium">
        🔒 Admin Area – Zealand Chemicals &amp; Tradings Ltd
      </div>
      {children}
    </div>
  )
}
