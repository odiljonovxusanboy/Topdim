import { Link } from 'react-router-dom'
import { FaTelegramPlane, FaInstagram, FaGithub, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer id="footer">
      <div className="cols">
        <div><h3><FaMapMarkerAlt /> Topdim</h3><p>Yo‘qotilgan buyumni egasiga qaytarishga yordam beramiz.</p></div>
        <div><h4>Sahifalar</h4><Link to="/">Bosh sahifa</Link><Link to="/elonlar">E’lonlar</Link><Link to="/kategoriya">Kategoriyalar</Link><Link to="/biz-haqimizda">Biz haqimizda</Link><Link to="/yordam">Yordam</Link></div>
        <div><h4>Yordam</h4><p>Topilgan buyumni berishdan oldin egasidan uning belgilarini so‘rang.</p></div>
        <div><h4>Ijtimoiy tarmoqlar</h4><div className="social"><a href="https://t.me" aria-label="Telegram"><FaTelegramPlane /></a><a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a><a href="https://github.com/odiljonovxusanboy/Topdim" aria-label="GitHub"><FaGithub /></a></div></div>
      </div>
      <p className="created">© 2026 Topdim. Created by <b>Xusanboy</b></p>
    </footer>
  )
}
