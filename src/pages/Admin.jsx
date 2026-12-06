import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useFavourites } from '../hooks/useFavourites'

export default function Admin() {
  const { user } = useFavourites()
  const [result, setResult] = useState({ uid: null, list: [], denied: false })

  useEffect(() => {
    if (!user) return
    return onSnapshot(
      query(collection(db, 'requests'), orderBy('createdAt', 'desc')),
      (snap) => setResult({ uid: user.uid, list: snap.docs.map((d) => ({ id: d.id, ...d.data() })), denied: false }),
      () => setResult({ uid: user.uid, list: [], denied: true })
    )
  }, [user])

  if (!user) return <p className="p-8">Please <Link to="/login" className="text-teal-600">login</Link>.</p>
  if (result.uid !== user.uid) return <p className="p-8">Loading...</p>
  if (result.denied) return <p className="p-8">Admins only.</p>

  return (
    <section className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Trip Requests ({result.list.length})</h1>
      <div className="mt-6 space-y-4">
        {result.list.map((r) => (
          <div key={r.id} className="rounded-2xl bg-white p-5 shadow-md">
            <h2 className="font-semibold">{r.name} → {r.country} <span className="text-sm text-teal-600">({r.status})</span></h2>
            <p className="text-sm text-slate-500">{r.email} · {r.phone}</p>
            <p className="text-sm">Date: {r.date} · Travelers: {r.travelers} · Budget: {r.budget || 'Not given'}</p>
            {r.message && <p className="mt-2 text-sm">{r.message}</p>}
            <div className="mt-3 flex gap-4 text-sm">
              <button onClick={() => updateDoc(doc(db, 'requests', r.id), { status: 'Contacted' })} className="text-teal-600">Mark contacted</button>
              <button onClick={() => deleteDoc(doc(db, 'requests', r.id))} className="text-red-500">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}