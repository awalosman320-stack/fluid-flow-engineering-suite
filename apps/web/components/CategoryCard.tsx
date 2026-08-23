export default function CategoryCard({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="rounded-lg p-4 shadow-sm border bg-white hover:shadow-md transition">
      <div className="text-primary-700 font-semibold">{title}</div>
      <div className="text-sm text-gray-600">{subtitle}</div>
    </div>
  )
}
