import { useState } from 'react'
import Rosette from './Rosette'
import { makeLink } from './link'

export default function Composer() {
  const [to, setTo] = useState('')
  const [from, setFrom] = useState('')
  const [link, setLink] = useState('')
  const [note, setNote] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (to.trim()) { setLink(makeLink(to, from)); setNote('') }
  }
  const edit = (set) => (e) => { set(e.target.value); setLink('') }
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setNote('Link copied') }
    catch { setNote('Select the link above and copy it') }
  }

  return (
    <main className="screen">
      <Rosette />
      <form className="card" onSubmit={submit}>
        <h1>I love you, {to.trim() || '______'}</h1>
        <p>Make a flower out of those words in 117 languages, then send it to them.</p>
        <label>Their name<input value={to} onChange={edit(setTo)} maxLength={24} placeholder="Meenakshi" autoFocus required /></label>
        <label>Your name (optional)<input value={from} onChange={edit(setFrom)} maxLength={24} /></label>
        {!link && <button type="submit">Create the link</button>}
        {link && (
          <div className="result">
            <input readOnly value={link} aria-label="Your link" onFocus={(e) => e.target.select()} />
            <button type="button" onClick={copy}>Copy link</button>
            {navigator.share && <button type="button" onClick={() => navigator.share({ title: 'A flower for you', url: link }).catch(() => {})}>Share</button>}
            <a href={link}>Preview it</a>
            <span role="status">{note}</span>
          </div>
        )}
      </form>
    </main>
  )
}
