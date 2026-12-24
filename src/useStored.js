import { useEffect, useState } from 'react'
// localStorage'da saqlanadigan state
export default function useStored(key, start) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? start } catch { return start }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* xotira to'lgan */ } }, [key, value])
  return [value, setValue]
}
