import { useContext } from 'react'
import { Store } from '../App'
import Grid from '../components/Grid'

export default function Saved() {
  const { ads, saved } = useContext(Store)
  return <section className="wrap"><h1>Saqlangan e’lonlar</h1><Grid ads={ads.filter(a => saved.includes(a.id))} empty="E’londagi yurakchani bossangiz, u shu yerda chiqadi." /></section>
}
