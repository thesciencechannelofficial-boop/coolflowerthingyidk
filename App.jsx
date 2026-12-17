import { useEffect, useState } from 'react'
import { readLink } from './link'
import Composer from './Composer'
import Letter from './Letter'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const { to, from } = readLink()
  return to ? <Letter key={hash} to={to} from={from} /> : <Composer />
}
