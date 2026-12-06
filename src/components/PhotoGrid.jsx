import { useEffect, useState } from 'react'

export default function PhotoGrid({ queries }) {
  const key = queries.join('|')
  const [result, setResult] = useState({ key: null, photos: [], error: false })

  useEffect(() => {
    let active = true
    Promise.all(
      key.split('|').map((q) =>
        fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=8&orientation=landscape`, {
          headers: { Authorization: import.meta.env.VITE_PEXELS_API_KEY },
        }).then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      )
    )
      .then((list) => {
        const seen = new Set()
        const photos = list.flatMap((data) => {
          const fresh = data.photos.filter((p) => !seen.has(p.id)).slice(0, 3)
          fresh.forEach((p) => seen.add(p.id))
          return fresh
        })
        if (active) setResult({ key, photos, error: false })
      })
      .catch(() => active && setResult({ key, photos: [], error: true }))
    return () => {
      active = false
    }
  }, [key])

  if (result.key !== key) return <p className="text-slate-500">Loading photos...</p>
  if (result.error) return <p className="text-red-500">Photos not available.</p>

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {result.photos.map((p) => (
        <a key={p.id} href={p.url} target="_blank" rel="noreferrer">
          <img src={p.src.large} alt={p.alt} loading="lazy" className="h-56 w-full rounded-2xl object-cover shadow-md transition hover:scale-105" />
          <p className="mt-1 text-xs text-slate-400">Photo: {p.photographer} / Pexels</p>
        </a>
      ))}
    </div>
  )
}