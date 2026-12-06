import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase'
import { countries } from '../data/countries'

const WHATSAPP = '923001234567'
const input = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400'

export default function PlanMyTrip() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const formElement = e.target
    setStatus('Sending...')
    try {
      await addDoc(collection(db, 'requests'), {
        ...Object.fromEntries(new FormData(formElement)),
        status: 'New',
        createdAt: serverTimestamp(),
      })
      formElement.reset()
      setStatus('Thank you! Our team will contact you soon. ✅')
    } catch {
      setStatus('Something went wrong. Please try again.')
    }
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10">
      <h1 className="font-display text-4xl font-black">Plan My Trip ✈️</h1>
      <p className="mt-2 text-slate-500">Tell us where you want to go and the Voyara team will help you plan it.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-3xl bg-white p-6 shadow-lg">
        <input name="name" required maxLength="80" placeholder="Full name" className={input} />
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="phone" type="tel" required placeholder="Phone / WhatsApp number" className={input} />
        <select name="country" defaultValue={params.get('country') || 'Pakistan'} className={input}>
          {countries.map((c) => (
            <option key={c.code}>{c.name}</option>
          ))}
        </select>
        <label className="block text-sm">
          Travel date
          <input name="date" type="date" required className={input} />
        </label>
        <input name="travelers" type="number" min="1" required placeholder="Number of travelers" className={input} />
        <input name="budget" placeholder="Your budget (e.g. Rs 100,000)" className={input} />
        <textarea name="message" rows="4" maxLength="900" placeholder="Anything else?" className={input} />
        <p className="text-xs text-slate-400">Your details are used only to contact you about this trip. This is a request, not a confirmed booking.</p>
        <button disabled={status === 'Sending...'} className="w-full rounded-full bg-linear-to-r from-orange-500 to-pink-500 py-3 font-semibold text-white">
          Send Request
        </button>
        {status && <p className="text-center text-sm">{status}</p>}
      </form>

      <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Voyara, I want to plan a trip.')}`} target="_blank" rel="noreferrer" className="mt-4 block rounded-full bg-green-500 py-3 text-center font-semibold text-white">
        💬 Chat on WhatsApp
      </a>
    </section>
  )
}