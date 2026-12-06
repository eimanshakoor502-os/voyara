import { Link } from 'react-router-dom'
import { landmarks } from '../data/landmarks'
import { usePexelsImage } from '../hooks/usePexelsImage'

export default function CountryCard({ country }) {
  const place = landmarks[country.code]
  const photo = usePexelsImage(`${place} ${country.name}`)

  return (
    <Link to={`/country/${country.code}`} className="block overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-40 bg-linear-to-br from-teal-200 to-sky-200">
        {photo && <img src={photo.src} alt={place} loading="lazy" className="h-full w-full object-cover" />}
        <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
          📍 {place}
        </span>
      </div>
      <div className="p-4">
        <h3 className="flex items-center gap-2 font-semibold">
          <img src={country.flag} alt="" className="h-4 rounded-sm" />
          {country.name}
        </h3>
        <p className="text-sm text-slate-500">{country.capital} · {country.region}</p>
      </div>
    </Link>
  )
}