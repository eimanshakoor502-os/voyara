import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { countries } from '../data/countries'
import { cities } from '../data/cities'
import About from '../components/About'
import PhotoGrid from '../components/PhotoGrid'
import Weather from '../components/Weather'

export default function City() {
  const { code, name } = useParams()
  const country = countries.find((c) => c.code === code)
  const item = cities[code]?.find((c) => c.city === name)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [name])

  if (!country || !item) return <p className="p-6">City not found.</p>

  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.place}, ${name}, ${country.name}`)}`

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Link to={`/country/${code}`} className="text-teal-600">← Back to {country.name}</Link>
      <h1 className="font-display text-5xl font-black">{name}</h1>
      <About search={`${name} ${country.name}`} />
      <Weather city={name} code={code} />
      <h2 className="text-2xl font-semibold">📍 Must visit: {item.place}</h2>
      <About search={`${item.place} ${name}`} />
      <a href={map} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-teal-500 px-6 py-2 text-white">View on map</a>
      <div className="flex flex-wrap gap-3">
  <a
    href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${name}, ${country.name}`)}`}
    target="_blank"
    rel="noreferrer"
    className="rounded-full bg-blue-600 px-6 py-2 font-semibold text-white"
  >
    🏨 Find hotels
  </a>
  <a
    href={`https://www.google.com/travel/flights?q=${encodeURIComponent(`flights to ${name}, ${country.name}`)}`}
    target="_blank"
    rel="noreferrer"
    className="rounded-full bg-orange-500 px-6 py-2 font-semibold text-white"
  >
    ✈️ Find flights
  </a>
</div>
      <h2 className="text-2xl font-semibold">📸 Photos</h2>
      <PhotoGrid queries={[`${item.place} ${name}`, `${name} ${country.name} city`, `${name} ${country.name} nature`, `${name} street market`]} />
    </section>
  )
}