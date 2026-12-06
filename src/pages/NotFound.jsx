import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <p className="text-7xl">🧭</p>
      <h1 className="font-display mt-4 text-4xl font-black">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-full bg-teal-500 px-8 py-3 text-white">Go Home</Link>
    </section>
  )
}