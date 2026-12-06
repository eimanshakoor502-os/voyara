import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Budget from './pages/Budget'
import Country from './pages/Country'
import Login from './pages/Login'
import Favourites from './pages/Favourites'
import City from './pages/City'
import NotFound from './pages/NotFound'
import BackToTop from './components/BackToTop'
import Planner from './pages/Planner'
import PlanMyTrip from './pages/PlanMyTrip'
import Admin from './pages/Admin'

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-white to-orange-50 text-slate-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/country/:code" element={<Country />} />
        <Route path="/login" element={<Login />} />
<Route path="/favourites" element={<Favourites />} />
<Route path="/country/:code/city/:name" element={<City />} />
<Route path="/planner" element={<Planner />} />
<Route path="*" element={<NotFound />} />
<Route path="/plan-my-trip" element={<PlanMyTrip />} />
<Route path="/admin" element={<Admin />} />
      </Routes>
      <BackToTop />
    </div>
  )
}