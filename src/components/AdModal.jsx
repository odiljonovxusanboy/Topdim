import { categories } from '../data'

export default function AdModal({ modal, onClose, onSave }) {
  const submit = e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    onSave({ ...data, id: Date.now(), time: 'Hozirgina' })
  }
  const { ad } = modal
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        {modal.type === 'info' ? (
          <>
            <h3>{ad.title}</h3>
            <p>Holati: {ad.status === 'lost' ? 'Yo‘qolgan' : 'Topildi'}</p>
            <p>Joy: {ad.place}</p>
            <p>Vaqt: {ad.time}</p>
            {ad.phone && <p>Telefon: {ad.phone}</p>}
          </>
        ) : (
          <form onSubmit={submit}>
            <h3>E’lon joylash</h3>
            <select name="status" defaultValue={modal.status}>
              <option value="lost">Buyumim yo‘qoldi</option>
              <option value="found">Buyum topdim</option>
            </select>
            <select name="category">{categories.map(c => <option key={c.name}>{c.name}</option>)}</select>
            <input name="title" placeholder="Sarlavha" required />
            <input name="place" placeholder="Qayerda?" required />
            <input name="phone" type="tel" placeholder="Telefon raqamingiz" required />
            <button className="btn">Joylash</button>
          </form>
        )}
        <button className="link" onClick={onClose}>Yopish</button>
      </div>
    </div>
  )
}
