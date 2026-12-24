import { createContext, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import useStored from './useStored'
import { ads as startAds } from './data'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Ads from './pages/Ads'
import AdDetail from './pages/AdDetail'
import AddAd from './pages/AddAd'
import Saved from './pages/Saved'
import { CategoriesPage, About, Help, NotFound } from './pages/Info'

export const Store = createContext()

export default function App() {
  const [mine, setMine] = useStored('topdim-ads', [])
  const [saved, setSaved] = useStored('topdim-saved', [])
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  const store = {
    ads: [...mine, ...startAds], saved,
    addAd: ad => setMine([ad, ...mine]),
    removeAd: id => setMine(mine.filter(a => a.id !== id)),
    toggle: id => setSaved(saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]),
  }
  return (
    <Store.Provider value={store}>
      <Header />
      <div className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/elonlar" element={<Ads />} />
          <Route path="/elon/:id" element={<AdDetail />} />
          <Route path="/joylash" element={<AddAd />} />
          <Route path="/kategoriya" element={<CategoriesPage />} />
          <Route path="/saqlangan" element={<Saved />} />
          <Route path="/biz-haqimizda" element={<About />} />
          <Route path="/yordam" element={<Help />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </Store.Provider>
  )
}
