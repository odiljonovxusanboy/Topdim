import AdCard from './AdCard'
export default function Grid({ ads, empty = 'Hech narsa topilmadi. Boshqa so‘z yoki bo‘limni tanlang.' }) {
  if (!ads.length) return <p className="empty">{empty}</p>
  return <div className="grid">{ads.map(a => <AdCard key={a.id} ad={a} />)}</div>
}
