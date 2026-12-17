import { useEffect, useRef } from 'react'
import languages from './utils/languageData.json'

// Backdrop: "I love you" in many scripts, unfurling on a golden-angle spiral.
export default function Rosette() {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf, start
    const draw = (now) => {
      start ??= now
      const t = still ? 20 : (now - start) / 1000
      const d = Math.min(2, window.devicePixelRatio), w = c.clientWidth, h = c.clientHeight
      if (c.width !== Math.round(w * d)) c.width = Math.round(w * d)
      if (c.height !== Math.round(h * d)) c.height = Math.round(h * d)
      g.setTransform(d, 0, 0, d, 0, 0)
      g.clearRect(0, 0, w, h)
      g.translate(w / 2, h / 2)
      g.textAlign = 'center'
      const R = Math.hypot(w, h) * 0.5, N = 150
      for (let i = 0; i < N; i++) {
        const k = i / N, born = Math.min(1, Math.max(0, t * 0.6 - k * 2))
        const a = i * 2.39996 + t * 0.025, r = 24 + R * Math.sqrt(k) * (0.6 + 0.4 * born)
        g.save()
        g.rotate(a)
        g.translate(r, 0)
        g.rotate(Math.PI / 2)
        g.font = `${9 + k * 13}px "Cormorant Garamond", serif`
        g.fillStyle = `hsla(${338 + k * 14}, 80%, ${52 + 30 * k}%, ${born * (0.75 - 0.35 * k)})`
        g.fillText(languages[i % languages.length].text, 0, 0)
        g.restore()
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="rosette" aria-hidden="true" />
}
