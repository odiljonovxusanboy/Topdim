import { useState } from 'react'
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaRegClock, FaArrowRight } from 'react-icons/fa'
import { categories } from '../data'
import Picture from './Picture'

export default function AdCard({ ad, onOpen }) {
  const [liked, setLiked] = useState(false)
  const icon = categories.find(c => c.name === ad.category).icon
  return (
    <article className="card">
      <div className="media">
        <Picture className="card-img" src={ad.image} alt={ad.title} icon={icon} />
        <button className="like" aria-label="Saqlash" onClick={() => setLiked(!liked)}>{liked ? <FaHeart /> : <FaRegHeart />}</button>
        <span className={`badge ${ad.status}`}>{ad.status === 'lost' ? 'Yo‘qolgan' : 'Topildi'}</span>
      </div>
      <div className="body">
        <h3>{ad.title}</h3>
        <p><FaMapMarkerAlt /> {ad.place}</p>
        <p><FaRegClock /> {ad.time}</p>
        <button className="btn outline small" onClick={() => onOpen(ad)}>Batafsil <FaArrowRight /></button>
      </div>
    </article>
  )
}
