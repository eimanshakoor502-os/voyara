import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePexelsImage } from '../hooks/usePexelsImage'

const places = [
  { name: 'Santorini', country: 'Greece', code: 'GR', query: 'Santorini blue domes sunset', text: 'White villages and golden sunsets' },
  { name: 'Bora Bora', country: 'French Polynesia', query: 'Bora Bora lagoon bungalows', text: 'Turquoise lagoons and overwater villas' },
  { name: 'Swiss Alps', country: 'Switzerland', code: 'CH', query: 'Switzerland alps village lake', text: 'Snowy peaks and green valleys' },
  { name: 'Bali', country: 'Indonesia', code: 'ID', query: 'Bali rice terraces temple', text: 'Temples, rice terraces and beaches' },
  { name: 'Hunza', country: 'Pakistan', code: 'PK', query: 'Hunza valley Pakistan', text: 'Mountains, blossoms and blue lakes' },
  { name: 'Norwegian Fjords', country: 'Norway', code: 'NO', query: 'Norway fjord landscape', text: 'Deep blue water between giant cliffs' },
  { name: 'Iceland', country: 'Iceland', code: 'IS', query: 'Iceland waterfall landscape', text: 'Waterfalls, glaciers and northern lights' },
  { name: 'Amalfi Coast', country: 'Italy', code: 'IT', query: 'Amalfi Coast Positano', text: 'Colorful towns above the sea' },
  { name: 'Hallstatt', country: 'Austria', code: 'AT', query: 'Hallstatt Austria lake village', text: 'A fairytale village by the lake' },
]

const stats = [
  { value: '195', label: 'Countries' },
  { value: '580+', label: 'Places to visit' },
  { value: '580+', label: 'Local dishes' },
]

const steps = [
  { icon: '🔍', title: 'Discover', text: 'Search any country or capital city.' },
  { icon: '📸', title: 'Explore', text: 'See famous places, food and live weather.' },
  { icon: '💰', title: 'Plan', text: 'Estimate your trip budget in minutes.' },
]

function Slide({ place, active }) {
  const photo = usePexelsImage(place.query)
  if (!photo) return null
  return (
    <img src={photo.src} alt={place.name} className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${active ? 'scale-105 opacity-100' : 'opacity-0'}`} />
  )
}

function PlaceCard({ place }) {
  const photo = usePexelsImage(place.query)
  const card = (
    <div className="group relative h-80 overflow-hidden rounded-3xl bg-linear-to-br from-sky-400 to-teal-300 shadow-lg">
      {photo && <img src={photo.src} alt={place.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />}
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/80 via-black/10 to-transparent p-5 text-left text-white">
        <p className="text-xs uppercase tracking-widest">{place.country}</p>
        <h3 className="font-display text-3xl font-bold">{place.name}</h3>
        <p className="text-sm text-white/80">{place.text}</p>
      </div>
    </div>
  )
  return place.code ? <Link to={`/country/${place.code}`}>{card}</Link> : card
}

export default function Home() {
  const [index, setIndex] = useState(0)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % places.length), 5000)
    return () => clearInterval(timer)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    navigate(`/explore?q=${encodeURIComponent(search)}`)
  }

  return (
    <>
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-linear-to-br from-sky-600 to-emerald-400 px-4 text-center text-white">
        {places.map((place, i) => (
          <Slide key={place.name} place={place} active={i === index} />
        ))}
        <div className="absolute inset-0 bg-linear-to-b from-black/40 via-black/20 to-black/60" />

        <div className="relative w-full max-w-2xl">
          <p className="text-sm uppercase tracking-[0.4em]">Explore the world</p>
          <h1 className="font-display mt-3 text-7xl font-black drop-shadow-2xl md:text-9xl">Voyara</h1>
          <p className="mt-4 text-lg">Your next adventure starts here ✈️</p>

          <form onSubmit={handleSearch} className="mt-8 flex gap-2 rounded-full border border-white/30 bg-white/20 p-2 backdrop-blur-md">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Where do you want to go?" className="min-w-0 flex-1 bg-transparent px-4 text-white placeholder-white/80 outline-none" />
            <button className="rounded-full bg-linear-to-r from-orange-500 to-pink-500 px-6 py-3 font-semibold">Search</button>
          </form>
          <p className="mt-6 text-sm">📍 {places[index].name}, {places[index].country}</p>
        </div>
      </section>

      <section className="mx-auto -mt-10 grid max-w-4xl grid-cols-3 gap-2 rounded-3xl bg-white p-6 text-center shadow-xl relative">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl font-extrabold text-teal-500">{s.value}</p>
            <p className="text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="font-display text-4xl font-bold">Dream Destinations</h2>
        <p className="mt-2 text-slate-500">Places that belong on every bucket list</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <PlaceCard key={place.name} place={place} />
          ))}
        </div>
        <Link to="/explore" className="mt-10 inline-block rounded-full bg-teal-500 px-8 py-3 font-semibold text-white">See all countries →</Link>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 text-center">
        <h2 className="font-display text-4xl font-bold">How Voyara Works</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2">
              <div className="text-5xl">{s.icon}</div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 mb-16 rounded-3xl bg-linear-to-r from-violet-500 via-pink-500 to-orange-400 px-6 py-14 text-center text-white">
        <h2 className="font-display text-4xl font-bold">Ready for your next trip?</h2>
        <p className="mt-2">Plan your budget and start dreaming.</p>
        <Link to="/budget" className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-pink-600">Plan My Budget</Link>
      </section>

      <footer className="bg-slate-900 py-6 text-center text-sm text-slate-300">© 2026 Voyara · Photos from Pexels</footer>
    </>
  )
}