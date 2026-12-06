import { useFetch } from '../hooks/useFetch'

export default function About({ title, search }) {
  const find = title
    ? `titles=${encodeURIComponent(title)}&redirects=1`
    : `generator=search&gsrlimit=1&gsrsearch=${encodeURIComponent(search)}`
  const { data, error, loading } = useFetch(
    `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=extracts&exintro=1&explaintext=1&${find}`
  )

  if (loading) return <p className="text-slate-500">Loading details...</p>
  const page = Object.values(data?.query?.pages || {})[0]
  if (error || !page?.extract) return <p className="text-slate-500">Details not available.</p>

  return (
    <div className="rounded-3xl bg-white p-6 shadow-md">
      <h3 className="text-xl font-semibold">{page.title}</h3>
      {page.extract.split('\n').filter(Boolean).slice(0, 3).map((text) => (
        <p key={text} className="mt-3 leading-relaxed text-slate-600">{text}</p>
      ))}
      <a href={`https://en.wikipedia.org/?curid=${page.pageid}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-teal-600">
        Source: Wikipedia (CC BY-SA)
      </a>
    </div>
  )
}