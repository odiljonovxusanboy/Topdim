import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Store } from '../App'
import Hero from '../components/Hero'
import Categories from '../components/Categories'
import Grid from '../components/Grid'
import WhyUs from '../components/WhyUs'

export default function Home() {
  const { ads } = useContext(Store)
  return (
    <>
      <Hero />
      <Categories />
      <section className="wrap">
        <div className="head"><h2>So‘nggi e’lonlar</h2><Link className="link" to="/elonlar">Barchasini ko‘rish</Link></div>
        <div className="layout"><Grid ads={ads.slice(0, 4)} /><WhyUs /></div>
      </section>
    </>
  )
}
