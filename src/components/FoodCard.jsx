import { usePexelsImage } from '../hooks/usePexelsImage'

export default function FoodCard({ name }) {
  const photo = usePexelsImage(`${name} food dish`)

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <div className="h-44 bg-linear-to-br from-orange-200 to-pink-200">
        {photo && <img src={photo.src} alt={name} loading="lazy" className="h-full w-full object-cover" />}
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>
        {photo && (
          <a href={photo.url} target="_blank" rel="noreferrer" className="text-xs text-slate-400">
            Photo: {photo.by} / Pexels
          </a>
        )}
      </div>
    </div>
  )
}