import { FaBullhorn, FaCheckCircle, FaKey, FaMobileAlt, FaIdCard } from 'react-icons/fa'

export default function Hero({ onAdd }) {
  return (
    <section className="hero" id="top">
      <div>
        <h1><span>Topdim</span> —<br />yo‘qolgan buyumlaringizni topish endi oson!</h1>
        <p>Yo‘qolgan buyumingiz haqida e’lon bering yoki topgan buyum haqida xabar qoldiring.</p>
        <div className="actions">
          <button className="btn big" onClick={() => onAdd('lost')}><FaBullhorn /> Buyumim yo‘qoldi</button>
          <button className="btn big outline" onClick={() => onAdd('found')}><FaCheckCircle /> Buyum topdim</button>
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
