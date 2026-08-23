import './styles/globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'

const BRAND = process.env.NEXT_PUBLIC_BRAND_NAME || 'Janet Stores'

export const metadata = {
  title: `${BRAND} — Everything You Need, Delivered.`,
  description: 'Shop groceries, order food, find pharmacies, discover hostels and get errands done — all in one place.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="mt-12 py-6 text-center text-sm text-gray-600">© {BRAND} Demo</footer>
      </body>
    </html>
  )
}
