import { useContext } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Store } from '../App'
import { categories } from '../data'
import Grid from '../components/Grid'

export default function Ads() {
  const { ads } = useContext(Store)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || '', cat = params.get('kategoriya') || '', status = params.get('status') || ''
  const set = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }
  const list = ads.filter(a => (!cat || a.category === cat) && (!status || a.status === status) &&
    `${a.title} ${a.place}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <section className="wrap">
      <h1>E’lonlar</h1>
      <div className="filters">
        <input placeholder="Buyum yoki joy nomi" aria-label="Qidirish" value={q} onChange={e => set('q', e.target.value)} />
        <select aria-label="Kategoriya" value={cat} onChange={e => set('kategoriya', e.target.value)}>
          <option value="">Barcha kategoriyalar</option>
          {categories.map(c => <option key={c.name}>{c.name}</option>)}
        </select>
        <select aria-label="Holati" value={status} onChange={e => set('status', e.target.value)}>
          <option value="">Hammasi</option><option value="lost">Yo‘qolgan</option><option value="found">Topildi</option>
        </select>
      </div>
      <Grid ads={list} />
    </section>
  )
}
