import { NavLink, Link } from 'react-router-dom'
import { useFavourites } from '../hooks/useFavourites'

const links = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/budget', label: 'Budget' },
  { to: '/planner', label: 'My Planner' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/plan-my-trip', label: 'Contact Us' },
  { to: '/login', label: 'Account' },
]

export default function Navbar() {
  const { user } = useFavourites()
  const isAdmin = user && user.uid === import.meta.env.VITE_ADMIN_UID
  const items = isAdmin ? [...links, { to: '/admin', label: 'Admin' }] : links

  return (
    <nav className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-white/80 px-6 py-4 shadow-sm backdrop-blur">
      <Link to="/" className="text-2xl font-extrabold text-teal-500">✈️ Voyara</Link>
      <div className="flex flex-wrap gap-1">
        {items.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-full px-3 py-1.5 text-sm font-medium transition ${
                isActive ? 'bg-teal-500 text-white' : 'text-slate-600 hover:bg-teal-50'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}