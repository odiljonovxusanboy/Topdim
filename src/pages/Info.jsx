import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Store } from '../App'
import Categories from '../components/Categories'
import WhyUs from '../components/WhyUs'

export function CategoriesPage() {
  const { ads } = useContext(Store)
  return <section className="wrap"><h1>Kategoriyalar</h1><Categories ads={ads} /></section>
}

export function About() {
  return (
    <section className="wrap narrow">
      <h1>Biz haqimizda</h1>
      <p>Topdim yo‘qolgan buyumni egasi bilan topgan odamni bog‘lash uchun yaratilgan o‘quv loyihasi. Muallifi Xusanboy.</p>
      <h2>Qanday ishlaydi</h2>
      <ol><li>Yo‘qotgan yoki topgan buyumingiz haqida e’lon berasiz.</li><li>Boshqalar qidiruv orqali e’lonni topadi.</li><li>Telefon orqali bog‘lanib, buyumni qaytarasiz.</li></ol>
      <WhyUs />
    </section>
  )
}

const faq = [
  ['E’lon qanday joylanadi?', '“E’lon joylash” tugmasini bosib, maydonlarni to‘ldiring.'],
  ['E’lonimni qanday o‘chiraman?', 'E’loningizni oching va “E’lonni o‘chirish” tugmasini bosing.'],
  ['Mening e’lonimni boshqalar ko‘radimi?', 'Hozircha yo‘q. Bu namoyish versiyasi, e’lonlar faqat shu brauzerda saqlanadi.'],
  ['Buyumni egasiga qanday beraman?', 'Avval egasidan buyumning alohida belgilarini so‘rang.'],
]
export function Help() {
  return <section className="wrap narrow"><h1>Yordam</h1>{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
}

export function NotFound() {
  return <section className="wrap narrow"><h1>Sahifa topilmadi</h1><Link className="btn" to="/">Bosh sahifaga qaytish</Link></section>
}
