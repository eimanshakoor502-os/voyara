import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { addDoc, collection, deleteDoc, doc, onSnapshot } from 'firebase/firestore'
import { db } from '../services/firebase'
import { countries } from '../data/countries'
import { cities } from '../data/cities'
import { useFavourites } from '../hooks/useFavourites'

const input = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-teal-400'

export default function Planner() {
  const { user } = useFavourites()
  const [code, setCode] = useState('PK')
  const [date, setDate] = useState('')
  const [days, setDays] = useState(3)
  const [plan, setPlan] = useState({})
  const [saved, setSaved] = useState({ uid: null, trips: [] })
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!user) return
    return onSnapshot(
      collection(db, 'users', user.uid, 'trips'),
      (snap) => setSaved({ uid: user.uid, trips: snap.docs.map((d) => ({ id: d.id, ...d.data() })) }),
      (err) => setMessage(err.message)
    )
  }, [user])

  if (!user)
    return <p className="p-8">Please <Link to="/login" className="text-teal-600">login</Link> to plan a trip.</p>

  const options = cities[code]
  const count = Math.min(Math.max(Number(days) || 1, 1), 14)
  const itinerary = Array.from({ length: count }, (_, i) => {
    const city = plan[i]?.city || options[i % options.length].city
    return {
      city,
      place: options.find((o) => o.city === city).place,
      note: plan[i]?.note || '',
    }
  })
  const trips = saved.uid === user.uid ? saved.trips : []

  function update(i, field, value) {
    setPlan({ ...plan, [i]: { ...plan[i], [field]: value } })
  }

  async function saveTrip(e) {
    e.preventDefault()
    setMessage('')
    try {
      await addDoc(collection(db, 'users', user.uid, 'trips'), {
        country: countries.find((c) => c.code === code).name,
        date,
        itinerary,
      })
      setMessage('Trip saved ✅')
      setPlan({})
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Trip Planner 🗓️</h1>

      <form onSubmit={saveTrip} className="mt-6 space-y-4 rounded-3xl bg-white p-6 shadow-lg">
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm font-medium">
            Country
            <select value={code} onChange={(e) => { setCode(e.target.value); setPlan({}) }} className={input}>
              {countries.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Start date
            <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={input} />
          </label>
          <label className="text-sm font-medium">
            Days (max 14)
            <input type="number" min="1" max="14" value={days} onChange={(e) => setDays(e.target.value)} className={input} />
          </label>
        </div>

        {itinerary.map((day, i) => (
          <div key={i} className="rounded-2xl bg-sky-50 p-4">
            <p className="font-semibold">Day {i + 1}</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <select value={day.city} onChange={(e) => update(i, 'city', e.target.value)} className={input}>
                {options.map((o) => (
                  <option key={o.city}>{o.city}</option>
                ))}
              </select>
              <input value={day.note} onChange={(e) => update(i, 'note', e.target.value)} placeholder="Notes (optional)" className={input} />
            </div>
            <p className="mt-2 text-sm text-slate-500">📍 {day.place}</p>
          </div>
        ))}

        <button className="w-full rounded-full bg-linear-to-r from-teal-500 to-sky-500 py-3 font-semibold text-white">Save Trip</button>
        {message && <p className="text-center text-sm">{message}</p>}
      </form>

      <h2 className="mt-10 text-2xl font-semibold">My Trips ✈️</h2>
      {trips.length === 0 && <p className="mt-2 text-slate-500">No trips saved yet.</p>}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {trips.map((trip) => (
          <div key={trip.id} className="rounded-2xl bg-white p-5 shadow-md">
            <h3 className="font-semibold">{trip.country}</h3>
            <p className="text-sm text-slate-500">Starts {trip.date}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {trip.itinerary.map((d, i) => (
                <li key={i}>
                  <b>Day {i + 1}:</b> {d.city}, {d.place}
                  {d.note && <span className="text-slate-500"> ({d.note})</span>}
                </li>
              ))}
            </ul>
            <button onClick={() => deleteDoc(doc(db, 'users', user.uid, 'trips', trip.id))} className="mt-3 text-sm text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}