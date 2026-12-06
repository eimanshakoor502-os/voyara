import { Link } from 'react-router-dom'
import { usePexelsImage } from '../hooks/usePexelsImage'

export default function CityCard({ city, place, country, code }) {
  const photo = usePexelsImage(`${place} ${city} ${country}`)

  return (
    <Link to={`/country/${code}/city/${encodeURIComponent(city)}`} className="block overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="h-48 bg-linear-to-br from-violet-200 to-sky-200">
        {photo && <img src={photo.src} alt={place} loading="lazy" className="h-full w-full object-cover" />}
      </div>
      <div className="p-4">
        <h3 className="font-semibold">🏙️ {city}</h3>
        <p className="text-sm text-slate-500">📍 {place}</p>
        <p className="mt-2 text-sm text-teal-600">View details →</p>
      </div>
    </Link>
  )
}