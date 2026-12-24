import { categories } from '../data'

export default function Categories({ active, onSelect }) {
  return (
    <div className="categories" id="kategoriya">
      {categories.map(({ name, icon: Icon }) => (
        <button key={name} className={active === name ? 'on' : ''} onClick={() => onSelect(name)}>
          <Icon /> {name}
        </button>
      ))}
    </div>
  )
}
