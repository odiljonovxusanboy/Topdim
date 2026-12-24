import { FaMapMarkerAlt, FaHome, FaPlus } from 'react-icons/fa'

export default function Header({ onAdd, onReset }) {
  return (
    <header className="header">
      <a className="logo" href="#top" onClick={onReset}>
        <FaMapMarkerAlt />
        <span><b>Topdim</b><small>Yo‘qolgan buyumlar platformasi</small></span>
      </a>
      <nav>
        <a className="active" href="#top"><FaHome /> Bosh sahifa</a>
        <a href="#elonlar" onClick={onReset}>E’lonlar</a>
        <a href="#kategoriya">Kategoriya</a>
        <a href="#footer">Biz haqimizda</a>
        <a href="#footer">Yordam</a>
      </nav>
      <button className="btn" onClick={() => onAdd()}><FaPlus /> E’lon joylash</button>
    </header>
  )
}
