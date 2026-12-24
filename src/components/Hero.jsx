import { Link } from 'react-router-dom'
import { FaBullhorn, FaCheckCircle, FaKey, FaMobileAlt, FaIdCard } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div>
        <h1><span>Topdim</span> —<br />yo‘qolgan buyumlaringizni topish endi oson!</h1>
        <p>Yo‘qolgan buyumingiz haqida e’lon bering yoki topgan buyum haqida xabar qoldiring.</p>
        <div className="actions">
          <Link className="btn big" to="/joylash?status=lost"><FaBullhorn /> Buyumim yo‘qoldi</Link>
          <Link className="btn big outline" to="/joylash?status=found"><FaCheckCircle /> Buyum topdim</Link>
        </div>
      </div>
      <div className="art">
        <img className="bag" src="/images/hero.png" alt="Ko‘k ryukzak" />
        <img className="lens" src="/images/lupa.png" alt="Lupa" />
        <span className="float f1"><FaKey /></span>
        <span className="float f2"><FaMobileAlt /></span>
        <span className="float f3"><FaIdCard /></span>
      </div>
    </section>
  )
}
