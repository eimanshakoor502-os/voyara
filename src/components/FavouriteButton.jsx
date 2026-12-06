import { useNavigate } from 'react-router-dom'
import { useFavourites } from '../hooks/useFavourites'

export default function FavouriteButton({ code }) {
  const { user, favourites, toggle } = useFavourites()
  const navigate = useNavigate()
  const saved = favourites.includes(code)

  return (
    <button
      onClick={() => (user ? toggle(code).catch((err) => alert(err.message)) : navigate('/login'))}
      className="rounded-full bg-white px-5 py-2 font-semibold shadow"
    >
      {saved ? '❤️ Saved' : '🤍 Add to favourites'}
    </button>
  )
}