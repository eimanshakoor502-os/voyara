import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { auth, db } from '../services/firebase'

export function useFavourites() {
  const [user, setUser] = useState(auth.currentUser)
  const [saved, setSaved] = useState({ uid: null, list: [] })

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  useEffect(() => {
    if (!user) return
    return onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => setSaved({ uid: user.uid, list: snap.data()?.favourites || [] }),
      (err) => console.error(err)
    )
  }, [user])

  const favourites = user && saved.uid === user.uid ? saved.list : []

  function toggle(code) {
    const change = favourites.includes(code) ? arrayRemove(code) : arrayUnion(code)
    return setDoc(doc(db, 'users', user.uid), { favourites: change }, { merge: true })
  }

  return { user, favourites, toggle }
}