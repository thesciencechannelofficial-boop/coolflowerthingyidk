import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import languages from './utils/languageData.json'
import { loadFonts } from './utils/fonts'
import { buildAtlas } from './utils/textAtlas'
import { buildFlower } from './utils/petalCoordinates'
import Experience from './components/Experience'
import Rosette from './Rosette'

export default function Letter({ to, from }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [playId, setPlayId] = useState(0)
  const replay = () => { setDone(false); setPlayId((n) => n + 1) }

  useEffect(() => {
    document.title = `For ${to}`
    let live = true, atlas
    Promise.all([loadFonts(), document.fonts.load('600 80px "Cormorant Garamond"', to)])
      .then(([stacks]) => {
        if (!live) return
        atlas = buildAtlas(languages, stacks, to)
        const small = Math.min(window.innerWidth, window.innerHeight) < 700
        setData({ atlas, flower: buildFlower(atlas.entries, { density: small ? 0.75 : 1 }) })
      })
      .catch((e) => { console.error(e); setError(true) })
    return () => { live = false; atlas?.texture.dispose() }
  }, [to])

  useEffect(() => {
    const onKey = (e) => open && e.key.toLowerCase() === 'r' && replay()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open)
    return (
      <main className="screen">
        <Rosette />
        <div className="card">
          <h1>For {to}</h1>
          <p role="status">
            {error ? 'The flower could not load. Refresh the page to try again.' : data ? 'Your flower is ready.' : 'Gathering “I love you” from around the world…'}
          </p>
          {!data && !error && <div className="bar" />}
          {data && <button autoFocus onClick={() => setOpen(true)}>Open it</button>}
        </div>
      </main>
    )

  return (
    <>
      <Canvas dpr={[1, 2]} gl={{ antialias: false, powerPreference: 'high-performance' }} camera={{ fov: 38, near: 0.05, far: 250, position: [3, 2, 4] }}>
        <Experience key={playId} atlas={data.atlas} flower={data.flower} playId={playId} onDone={() => setDone(true)} />
      </Canvas>
      {done && (
        <footer className="ending">
          <h2>I love you, {to}</h2>
          {from && <p>From {from}</p>}
          <button onClick={replay}>Watch again</button>
          <a href="#">Make one for someone</a>
        </footer>
      )}
    </>
  )
}
