import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaRegClock } from 'react-icons/fa'
import { Store } from '../App'
import { categories } from '../data'
import Picture from './Picture'

export default function AdCard({ ad }) {
  const { saved, toggle } = useContext(Store)
  const liked = saved.includes(ad.id)
  return (
    <article className="card">
      <div className="media">
        <Picture className="card-img" src={ad.image} alt={ad.title} icon={categories.find(c => c.name === ad.category).icon} />
        <button className="like" aria-label="Saqlash" onClick={() => toggle(ad.id)}>{liked ? <FaHeart /> : <FaRegHeart />}</button>
        <span className={`badge ${ad.status}`}>{ad.status === 'lost' ? 'Yo‘qolgan' : 'Topildi'}</span>
      </div>
      <div className="body">
        <h3>{ad.title}</h3>
        <p><FaMapMarkerAlt /> {ad.place}</p>
        <p><FaRegClock /> {ad.time}</p>
        <Link className="btn outline small" to={`/elon/${ad.id}`}>Batafsil</Link>
      </div>
    </article>
  )
}
