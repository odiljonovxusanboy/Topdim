import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import AdList from './components/AdList'
import AdModal from './components/AdModal'
import Footer from './components/Footer'
import { ads as startAds } from './data'

export default function App() {
  const [ads, setAds] = useState(startAds)
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('')
  const [modal, setModal] = useState(null) // {type:'add'|'info', ...}

  const visible = ads.filter(a => (!category || a.category === category) && (!status || a.status === status))
  const openAdd = (s = 'lost') => setModal({ type: 'add', status: s })
  const reset = () => { setCategory(''); setStatus('') }

  return (
    <>
      <Header onAdd={openAdd} onReset={reset} />
      <Hero onAdd={openAdd} />
      <Categories active={category} onSelect={c => setCategory(c === category ? '' : c)} />
      <AdList ads={visible} status={status} onStatus={setStatus} onReset={reset}
        onOpen={ad => setModal({ type: 'info', ad })} />
      <Footer />
      {modal && <AdModal modal={modal} onClose={() => setModal(null)}
        onSave={ad => { setAds([ad, ...ads]); reset(); setModal(null) }} />}
    </>
  )
}
