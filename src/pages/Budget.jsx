import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { countries } from '../data/countries'
import { useFetch } from '../hooks/useFetch'

// Sample values (USD per day), asli prices nahi
const base = {
  Budget: { hotel: 25, food: 12, transport: 6, activities: 8 },
  Standard: { hotel: 70, food: 30, transport: 15, activities: 20 },
  Luxury: { hotel: 200, food: 80, transport: 50, activities: 60 },
}
const regionFactor = { Asia: 0.8, Africa: 0.9, Americas: 1.1, Europe: 1.3, Oceania: 1.4 }
const labels = { hotel: '🏨 Hotel (per room)', food: '🍜 Food (per person)', transport: '🚕 Transport (per person)', activities: '🎟️ Activities (per person)' }
const input = 'mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-teal-400'

export default function Budget() {
  const [params] = useSearchParams()
  const [code, setCode] = useState(params.get('country') || 'PK')
  const [style, setStyle] = useState('Standard')
  const [days, setDays] = useState(5)
  const [people, setPeople] = useState(2)
  const [flight, setFlight] = useState(0)
  const [manualRate, setPkr] = useState(null)
const { data: fx } = useFetch('https://open.er-api.com/v6/latest/USD')
const pkr = manualRate ?? fx?.rates?.PKR?.toFixed(2) ?? 280
  const [custom, setCustom] = useState({})

  const country = countries.find((c) => c.code === code) || countries[0]
  const rate = (key) => custom[key] ?? Math.round(base[style][key] * regionFactor[country.region])

  const nights = Math.max(Number(days) || 0, 0)
  const persons = Math.max(Number(people) || 0, 0)
  const rooms = Math.ceil(persons / 2)

  const costs = {
    hotel: rate('hotel') * rooms * nights,
    food: rate('food') * persons * nights,
    transport: rate('transport') * persons * nights,
    activities: rate('activities') * persons * nights,
    flights: (Number(flight) || 0) * persons,
  }
  const total = Object.values(costs).reduce((sum, n) => sum + Number(n), 0)

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Trip Budget Calculator 💰</h1>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-3xl bg-white p-6 shadow-lg">
          <label className="block text-sm font-medium">
            Country
            <select value={code} onChange={(e) => { setCode(e.target.value); setCustom({}) }} className={input}>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            Travel style
            <select value={style} onChange={(e) => { setStyle(e.target.value); setCustom({}) }} className={input}>
              {Object.keys(base).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium">
              Days
              <input type="number" min="1" value={days} onChange={(e) => setDays(e.target.value)} className={input} />
            </label>
            <label className="block text-sm font-medium">
              Travelers
              <input type="number" min="1" value={people} onChange={(e) => setPeople(e.target.value)} className={input} />
            </label>
          </div>

          {Object.keys(labels).map((key) => (
            <label key={key} className="block text-sm font-medium">
              {labels[key]} / day (USD)
              <input type="number" min="0" value={rate(key)} onChange={(e) => setCustom({ ...custom, [key]: e.target.value })} className={input} />
            </label>
          ))}

          <label className="block text-sm font-medium">
            ✈️ Flight ticket per person (USD)
            <input type="number" min="0" value={flight} onChange={(e) => setFlight(e.target.value)} className={input} />
          </label>
          <label className="block text-sm font-medium">
            1 USD in PKR (enter today's rate)
            <input type="number" min="0" value={pkr} onChange={(e) => setPkr(e.target.value)} className={input} />
          </label>
        </div>

        <div className="h-fit rounded-3xl bg-linear-to-br from-teal-500 to-sky-500 p-6 text-white shadow-lg">
          <p className="text-sm opacity-80">Estimated total for {country.name}</p>
          <p className="mt-1 text-5xl font-extrabold">${total.toLocaleString()}</p>
          <p className="text-lg">Rs {Math.round(total * pkr).toLocaleString()}</p>
          {fx?.rates?.[country.currencyCode] && country.currencyCode !== 'PKR' && (
  <p>{country.currencyCode} {Math.round(total * fx.rates[country.currencyCode]).toLocaleString()}</p>
)}
<a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer" className="text-xs underline">
  Rates By Exchange Rate API
</a>

          <ul className="mt-6 space-y-2 border-t border-white/30 pt-4">
            {Object.entries(costs).map(([name, value]) => (
              <li key={name} className="flex justify-between capitalize">
                <span>{name}</span>
                <span>${Number(value).toLocaleString()}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs opacity-80">This is only an estimate. Assumes 2 people per room. Visa and shopping are not included.</p>
        </div>
      </div>
    </section>
  )
}