import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaMapMarkerAlt, FaPlus, FaBars, FaTimes, FaRegHeart } from 'react-icons/fa'

const links = [['/', 'Bosh sahifa'], ['/elonlar', 'E’lonlar'], ['/kategoriya', 'Kategoriya'], ['/biz-haqimizda', 'Biz haqimizda'], ['/yordam', 'Yordam']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <Link className="logo" to="/" onClick={close}>
        <FaMapMarkerAlt />
        <span><b>Topdim</b><small>Yo‘qolgan buyumlar platformasi</small></span>
      </Link>
      <button className="burger" aria-label="Menyu" onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button>
      <div className={`menu ${open ? 'open' : ''}`}>
        <nav>{links.map(([to, t]) => <NavLink key={to} to={to} onClick={close}>{t}</NavLink>)}</nav>
        <Link className="btn outline" to="/saqlangan" onClick={close}><FaRegHeart /> Saqlangan</Link>
        <Link className="btn" to="/joylash" onClick={close}><FaPlus /> E’lon joylash</Link>
      </div>
    </header>
  )
}
