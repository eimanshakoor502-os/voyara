import { useEffect, useState } from 'react'

function readCache(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

export function usePexelsImage(query) {
  const key = `pexels:${query}`
  const [result, setResult] = useState({ key: null, photo: null })
  const cached = readCache(key)

  useEffect(() => {
    if (readCache(key)) return
    fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`, {
      headers: { Authorization: import.meta.env.VITE_PEXELS_API_KEY },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        const p = data.photos[0]
        if (!p) return
        const photo = { src: p.src.large2x, by: p.photographer, url: p.url }
        try {
          localStorage.setItem(key, JSON.stringify(photo))
        } catch {
          // cache na ho to bhi image chalegi
        }
        setResult({ key, photo })
      })
      .catch((err) => console.error('Pexels error', err))
  }, [key, query])

  return cached || (result.key === key ? result.photo : null)
}