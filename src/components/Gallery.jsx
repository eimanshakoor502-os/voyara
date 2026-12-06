import { useFetch } from '../hooks/useFetch'

export default function Gallery({ query }) {
  const { data, error, loading } = useFetch(
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=9&orientation=landscape`,
    { Authorization: import.meta.env.VITE_PEXELS_API_KEY }
  )

  if (loading) return <p className="text-slate-500">Loading photos...</p>
  if (error) return <p className="text-red-500">Photos not available ({error})</p>

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.photos.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noreferrer">
            <img src={p.src.large} alt={p.alt} loading="lazy" className="h-52 w-full rounded-2xl object-cover shadow-md transition hover:scale-105" />
            <p className="mt-1 text-xs text-slate-400">Photo: {p.photographer}</p>
          </a>
        ))}
      </div>
      <a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-teal-600">
        Photos provided by Pexels
      </a>
    </>
  )
}