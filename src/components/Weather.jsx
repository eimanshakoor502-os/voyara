import { useFetch } from '../hooks/useFetch'

export default function Weather({ city, code }) {
  const key = import.meta.env.VITE_WEATHER_API_KEY
  const { data, error, loading } = useFetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},${code}&units=metric&appid=${key}`
  )

  if (loading) return <p className="text-slate-500">Loading weather...</p>
  if (error) return <p className="text-red-500">Weather not available ({error})</p>

  return (
    <div className="flex items-center gap-4 rounded-3xl bg-linear-to-r from-sky-400 to-teal-400 p-5 text-white shadow-lg">
      <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt="" className="h-20 w-20" />
      <div>
        <p className="text-4xl font-extrabold">{Math.round(data.main.temp)}°C</p>
        <p className="capitalize">{data.weather[0].description} in {city}</p>
      </div>
    </div>
  )
}