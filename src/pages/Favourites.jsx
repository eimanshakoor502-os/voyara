import { Link } from 'react-router-dom'
import { countries } from '../data/countries'
import CountryCard from '../components/CountryCard'
import { useFavourites } from '../hooks/useFavourites'

export default function Favourites() {
  const { user, favourites } = useFavourites()

  if (!user)
    return <p className="p-8">Please ... <Link to="/login" className="text-teal-600">login</Link> to see your favourites.</p>

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">My Favourites ❤️</h1>
      {favourites.length === 0 && <p className="mt-4 text-slate-500">No favourites yet.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {countries.filter((c) => favourites.includes(c.code)).map((c) => (
          <CountryCard key={c.code} country={c} />
        ))}
      </div>
    </section>
  )
}