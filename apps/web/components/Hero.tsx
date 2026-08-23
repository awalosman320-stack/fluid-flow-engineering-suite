export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-white py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-primary-700">Everything You Need, Delivered.</h1>
            <p className="mt-4 text-gray-700">Shop groceries, order food, find pharmacies, discover hostels and get errands done — all in one place.</p>

            <div className="mt-6 flex gap-2">
              <input aria-label="Location" placeholder="Enter your location or use current location" className="px-4 py-2 rounded-md border w-full max-w-md" />
              <button className="px-4 py-2 rounded-md bg-primary-700 text-white">Explore Nearby</button>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="rounded-lg bg-white shadow-md p-4">
              <h3 className="font-semibold mb-2">Popular searches</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-green-100 text-sm">Fruits</span>
                <span className="px-3 py-1 rounded-full bg-green-100 text-sm">Fast Food</span>
                <span className="px-3 py-1 rounded-full bg-green-100 text-sm">Medicine</span>
                <span className="px-3 py-1 rounded-full bg-green-100 text-sm">Hostel</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
