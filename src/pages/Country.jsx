import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { countries } from '../data/countries'
import { cities } from '../data/cities'
import { foods } from '../data/foods'
import About from '../components/About'
import CityCard from '../components/CityCard'
import FavouriteButton from '../components/FavouriteButton'
import FoodCard from '../components/FoodCard'
import PhotoGrid from '../components/PhotoGrid'
import Weather from '../components/Weather'
import { usePexelsImage } from '../hooks/usePexelsImage'

const wikiTitles = { GE: 'Georgia (country)', IE: 'Republic of Ireland', FM: 'Federated States of Micronesia' }

export default function Country() {
  const { code } = useParams()
  const country = countries.find((c) => c.code === code)
  const background = usePexelsImage(`${country?.name} scenic landscape aerial`)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [code])

  if (!country) return <p className="p-6">Country not found.</p>

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8">
  
      <Link to="/explore" className="text-teal-600">← Back</Link>
      <div
  className="relative flex h-80 items-end overflow-hidden rounded-3xl bg-slate-600 bg-cover bg-center p-6 text-white shadow-lg md:h-96"
  style={background ? { backgroundImage: `url(${background.src})` } : undefined}
>
  <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
  <div className="relative flex items-center gap-4">
    <img src={country.flag} alt={`${country.name} flag`} className="h-14 rounded-lg shadow" />
    <div>
      <h1 className="font-display text-5xl font-black md:text-7xl">{country.name}</h1>
      <p>📍 {country.capital} · {country.region}</p>
    </div>
  </div>
</div>
      <div className="flex flex-wrap gap-3">
        <FavouriteButton code={code} />
        <Link to={`/budget?country=${code}`} className="rounded-full bg-orange-500 px-6 py-2 font-semibold text-white">💰 Plan budget</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
  {[
    ['🪙 Currency', country.currency],
    ['🗣️ Languages', country.languages],
    ['📐 Area', `${country.area.toLocaleString()} km²`],
  ].map(([label, value]) => (
    <div key={label} className="rounded-2xl bg-white p-4 shadow-md">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  ))}
</div>

      <About title={wikiTitles[code] || country.name} />
      <Weather city={country.capital} code={code} />

      <h2 className="text-2xl font-semibold">🌿 Natural Beauty</h2>
      <PhotoGrid queries={[`${country.name} nature`, `${country.name} mountains`, `${country.name} waterfall lake`, `${country.name} beach coast`]} />

      <h2 className="text-2xl font-semibold">🗺️ Famous Cities & Places</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cities[code].map((item) => (
          <CityCard key={item.city} city={item.city} place={item.place} country={country.name} code={code} />
        ))}
      </div>

      <h2 className="text-2xl font-semibold">🍽️ Famous Foods</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {foods[code].map((dish) => (
          <FoodCard key={dish} name={dish} />
        ))}
      </div>
      <h2 className="text-2xl font-semibold">🎭 Traditional Culture</h2>
<About search={`Culture of ${country.name}`} />
<PhotoGrid
  queries={[
    `${country.name} traditional dress`,
    `${country.name} traditional dance festival`,
    `${country.name} handicraft art`,
    `${country.name} heritage architecture`,
  ]}
/>
    </section>
  )
}