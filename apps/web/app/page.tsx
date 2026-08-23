import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'

const categories = [
  { id: 'groceries', title: 'Groceries', subtitle: 'Fruits, veg, pantry', color: 'bg-green-50' },
  { id: 'food', title: 'Food', subtitle: 'Restaurants & fast food', color: 'bg-green-100' },
  { id: 'pharmacy', title: 'Pharmacy', subtitle: 'Nearby medicines', color: 'bg-green-50' },
  { id: 'hostels', title: 'Hostels', subtitle: 'Find a place to stay', color: 'bg-green-100' },
  { id: 'errands', title: 'Errands', subtitle: 'Get something done', color: 'bg-green-50' }
]

export default function Page() {
  return (
    <div className="container mx-auto px-4 sm:px-6">
      <Hero />

      <section className="my-8">
        <h2 className="text-2xl font-semibold mb-4">Browse categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((c) => (
            <CategoryCard key={c.id} title={c.title} subtitle={c.subtitle} />
          ))}
        </div>
      </section>

      <section className="my-8">
        <h2 className="text-2xl font-semibold mb-4">Demo vendors</h2>
        <p className="text-sm text-gray-600">Sample demo vendors will appear here once backend is connected.</p>
      </section>
    </div>
  )
}
