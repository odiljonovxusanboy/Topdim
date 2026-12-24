import { FaShieldAlt, FaCheckCircle, FaHandshake } from 'react-icons/fa'

export default function WhyUs() {
  return (
    <aside className="why">
      <h3><FaShieldAlt /> Nega aynan Topdim?</h3>
      {['Tez va qulay xizmat', 'Ishonchli platforma', 'Barcha uchun ochiq'].map(t => <p key={t}><FaCheckCircle /> {t}</p>)}
      <FaHandshake className="hand" />
      <em>Bir-birimizga yordam beraylik!</em>
    </aside>
  )
}
