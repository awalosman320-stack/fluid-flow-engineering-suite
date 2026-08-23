import Link from 'next/link'

const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || 'Janet Stores'

export default function Navbar() {
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt={BRAND} className="h-8 w-8" />
              <span className="font-semibold text-lg text-primary-600">{BRAND}</span>
            </Link>
            <div className="hidden sm:block">
              <form className="flex items-center bg-gray-100 rounded-md px-2 py-1">
                <input aria-label="Search" className="bg-transparent outline-none px-2 w-72" placeholder="Search for products, restaurants, services..." />
                <button className="text-sm text-primary-700 font-medium">Search</button>
              </form>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <button className="hidden sm:inline-block text-sm text-gray-700">Location</button>
            <Link href="/login" className="text-sm text-gray-700">Login</Link>
            <Link href="/cart" className="text-sm text-gray-700">Cart</Link>
            <button className="p-2 rounded-full bg-primary-600 text-white">Menu</button>
          </nav>
        </div>
      </div>
    </header>
  )
}
