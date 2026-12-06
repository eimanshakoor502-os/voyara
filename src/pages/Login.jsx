import { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../services/firebase'
import { useFavourites } from '../hooks/useFavourites'

const input = 'w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-400'

export default function Login() {
  const { user } = useFavourites()
  const [isNew, setIsNew] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.target)
    const action = isNew ? createUserWithEmailAndPassword : signInWithEmailAndPassword
    try {
      await action(auth, form.get('email'), form.get('password'))
    } catch (err) {
      setError(err.code)
    }
  }

  if (user)
    return (
      <section className="mx-auto max-w-md px-4 py-16 text-center">
        <p>Signed in as: <b>{user.email}</b></p>
        <button onClick={() => signOut(auth)} className="mt-4 rounded-full bg-orange-500 px-6 py-2 text-white">Logout</button>
      </section>
    )

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-lg">
        <h1 className="text-2xl font-extrabold">{isNew ? 'Sign Up' : 'Login'}</h1>
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="password" type="password" required minLength="6" placeholder="Password" className={input} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="w-full rounded-full bg-teal-500 py-3 font-semibold text-white">{isNew ? 'Create account' : 'Login'}</button>
        <button type="button" onClick={() => setIsNew(!isNew)} className="w-full text-sm text-teal-600">
          {isNew ? 'Already have an account? Login' : 'Create a new account'}
        </button>
      </form>
    </section>
  )
}