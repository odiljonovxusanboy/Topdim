import { FaMobileAlt, FaIdCard, FaKey, FaWallet, FaShoppingBag, FaGlasses, FaEllipsisH } from 'react-icons/fa'

export const categories = [
  { name: 'Telefon', icon: FaMobileAlt }, { name: 'Hujjat', icon: FaIdCard },
  { name: 'Kalit', icon: FaKey }, { name: 'Hamyon', icon: FaWallet },
  { name: 'Sumka', icon: FaShoppingBag }, { name: 'Ko‘zoynak', icon: FaGlasses },
  { name: 'Boshqalar', icon: FaEllipsisH },
]

export const ads = [
  { id: 1, title: 'iPhone telefonim yo‘qoldi', place: 'Toshkent', time: 'Bugun, 14:20', status: 'lost', category: 'Telefon', image: '/images/iphone.jpg' },
  { id: 2, title: 'Qora hamyon topildi', place: 'Chilonzor', time: 'Bugun, 13:45', status: 'found', category: 'Hamyon', image: '/images/hamyon.jpg' },
  { id: 3, title: 'Kalitlar topildi', place: 'Samarqand', time: 'Bugun, 12:30', status: 'found', category: 'Kalit', image: '/images/kalit.jpg' },
  { id: 4, title: 'Ko‘k sumkam yo‘qoldi', place: 'Beshyog‘och', time: 'Bugun, 11:15', status: 'lost', category: 'Sumka', image: '/images/sumka.jpg' },
  { id: 5, title: 'Pasport topildi', place: 'Yunusobod', time: 'Kecha, 18:05', status: 'found', category: 'Hujjat' },
  { id: 6, title: 'Ko‘zoynagim yo‘qoldi', place: 'Buxoro', time: 'Kecha, 16:40', status: 'lost', category: 'Ko‘zoynak' },
]
