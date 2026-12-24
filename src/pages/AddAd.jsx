import { useContext, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Store } from '../App'
import { categories } from '../data'

// Rasmni kichraytiradi, localStorage to'lib qolmasligi uchun
async function shrink(file) {
  const img = await createImageBitmap(file)
  const k = Math.min(1, 800 / img.width)
  const c = document.createElement('canvas')
  c.width = img.width * k; c.height = img.height * k
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.75)
}

export default function AddAd() {
  const { addAd } = useContext(Store)
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [image, setImage] = useState('')

  const submit = e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const id = Date.now()
    addAd({ ...data, id, image, own: true, time: new Date().toLocaleDateString('ru-RU') })
    navigate(`/elon/${id}`)
  }
  return (
    <section className="wrap narrow">
      <h1>E’lon joylash</h1>
      <form onSubmit={submit} key={params.get('status')}>
        <label>Nima bo‘ldi?<select name="status" defaultValue={params.get('status') || 'lost'}><option value="lost">Buyumim yo‘qoldi</option><option value="found">Buyum topdim</option></select></label>
        <label>Kategoriya<select name="category">{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
        <label>Sarlavha<input name="title" required maxLength="60" placeholder="Masalan: qora hamyon topildi" /></label>
        <label>Joy<input name="place" required placeholder="Qayerda?" /></label>
        <label>Telefon<input name="phone" type="tel" required pattern="[+0-9 ]{7,17}" placeholder="+998 90 123 45 67" /></label>
        <label>Izoh<textarea name="info" rows="3" /></label>
        <label>Rasm<input type="file" accept="image/*" onChange={async e => e.target.files[0] && setImage(await shrink(e.target.files[0]).catch(() => ''))} /></label>
        {image && <img className="detail-img" src={image} alt="Tanlangan rasm" />}
        <button className="btn">E’lonni joylash</button>
      </form>
    </section>
  )
}
