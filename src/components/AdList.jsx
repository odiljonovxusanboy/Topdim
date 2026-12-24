import AdCard from './AdCard'
import WhyUs from './WhyUs'

export default function AdList({ ads, status, onStatus, onReset, onOpen }) {
  return (
    <main className="list" id="elonlar">
      <div className="list-head">
        <h2>So‘nggi e’lonlar</h2>
        <div className="tabs">
          {[['', 'Hammasi'], ['lost', 'Yo‘qolgan'], ['found', 'Topildi']].map(([v, t]) => (
            <button key={t} className={status === v ? 'on' : ''} onClick={() => onStatus(v)}>{t}</button>
          ))}
        </div>
        <button className="link" onClick={onReset}>Barchasini ko‘rish →</button>
      </div>
      <div className="layout">
        <div className="grid">
          {ads.map(ad => <AdCard key={ad.id} ad={ad} onOpen={onOpen} />)}
          {!ads.length && <p>Bu bo‘limda hali e’lon yo‘q. “E’lon joylash” tugmasi orqali qo‘shing.</p>}
        </div>
        <WhyUs />
      </div>
    </main>
  )
}
