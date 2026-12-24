import { useState } from 'react'
// Rasm topilmasa, o'rniga ikonka chiqadi
export default function Picture({ src, alt, icon: Icon, className }) {
  const [error, setError] = useState(false)
  if (!src || error) return <div className={`${className} placeholder`}><Icon /></div>
  return <img className={className} src={src} alt={alt} onError={() => setError(true)} />
}
