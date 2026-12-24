import { Link } from 'react-router-dom'
import { categories } from '../data'

export default function Categories({ ads }) {
  return (
    <div className={ads ? 'cat-grid' : 'categories'}>
      {categories.map(({ name, icon: Icon }) => (
        <Link key={name} to={`/elonlar?kategoriya=${encodeURIComponent(name)}`}>
          <Icon /> {name}{ads && <small>{ads.filter(a => a.category === name).length} ta e’lon</small>}
        </Link>
      ))}
    </div>
  )
}
