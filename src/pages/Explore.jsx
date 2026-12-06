import { useState } from 'react'
import { countries } from '../data/countries'
import CountryCard from '../components/CountryCard'
import { useSearchParams } from 'react-router-dom'

const regions = ['All', 'Asia', 'Africa', 'Europe', 'Americas', 'Oceania']

export default function Explore() {
  const [params] = useSearchParams()
const [search, setSearch] = useState(params.get('q') || '')
  const [region, setRegion] = useState('All')
  const [visible, setVisible] = useState(12)

  const query = search.trim().toLowerCase()
  const filtered = countries.filter(
    (c) =>
      (region === 'All' || c.region === region) &&
      (c.name.toLowerCase().includes(query) || c.capital.toLowerCase().includes(query))
  )

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Explore Countries 🌎</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search country or capital..."
        className="mt-5 w-full rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm outline-none focus:ring-2 focus:ring-teal-400"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {regions.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              region === r ? 'bg-orange-500 text-white' : 'bg-white text-slate-600 shadow-sm'
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      {visible < filtered.length && (
  <button onClick={() => setVisible(visible + 12)} className="mx-auto mt-8 block rounded-full bg-teal-500 px-8 py-3 font-semibold text-white">
    Load more
  </button>
)}

      <p className="mt-4 text-sm text-slate-500">{filtered.length} countries</p>

      <div className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
         {filtered.slice(0, visible).map((c) => (
          <CountryCard key={c.code} country={c} />
        ))}
      </div>
    </section>
  )
}