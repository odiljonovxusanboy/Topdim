import { useContext } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaRegClock, FaPhone, FaTrash } from 'react-icons/fa'
import { Store } from '../App'
import { categories } from '../data'
import Picture from '../components/Picture'
import { NotFound } from './Info'

export default function AdDetail() {
  const { id } = useParams()
  const { ads, removeAd } = useContext(Store)
  const navigate = useNavigate()
  const ad = ads.find(a => String(a.id) === id)
  if (!ad) return <NotFound />
  return (
    <section className="wrap detail">
      <Picture key={ad.id} className="detail-img" src={ad.image} alt={ad.title} icon={categories.find(c => c.name === ad.category).icon} />
      <div>
        <span className={`tag ${ad.status}`}>{ad.status === 'lost' ? 'Yo‘qolgan' : 'Topildi'}</span>
        <h1>{ad.title}</h1>
        <p><FaMapMarkerAlt /> {ad.place}</p>
        <p><FaRegClock /> {ad.time}</p>
        {ad.info && <p>{ad.info}</p>}
        {ad.phone ? <a className="btn" href={`tel:${ad.phone}`}><FaPhone /> {ad.phone}</a> : <p>Bu namuna e’lon, telefon raqami yo‘q.</p>}
        {ad.own && <button className="btn outline" onClick={() => { removeAd(ad.id); navigate('/elonlar') }}><FaTrash /> E’lonni o‘chirish</button>}
        <Link className="link" to="/elonlar">Barcha e’lonlarga qaytish</Link>
      </div>
    </section>
  )
}
