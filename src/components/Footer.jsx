import { FaTelegramPlane, FaInstagram, FaGithub, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer id="footer">
      <div className="cols">
        <div><h3><FaMapMarkerAlt /> Topdim</h3><p>Yo‘qotilgan buyumni egasiga qaytarishga yordam beramiz.</p></div>
        <div><h4>Sahifalar</h4><a href="#top">Bosh sahifa</a><a href="#elonlar">E’lonlar</a><a href="#kategoriya">Kategoriyalar</a></div>
        <div><h4>Yordam</h4><p>Topilgan buyumni berishdan oldin egasidan uning belgilarini so‘rang.</p></div>
        <div><h4>Ijtimoiy tarmoqlar</h4><div className="social"><FaTelegramPlane /><FaInstagram /><FaGithub /></div></div>
      </div>
      <p className="created">© 2026 Topdim. Created by <b>Xusanboy</b></p>
    </footer>
  )
}
