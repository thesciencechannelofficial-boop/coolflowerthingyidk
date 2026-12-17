// Names live after the "#", which browsers never send to the server.
const clean = (s) => [...(s || '').normalize('NFC').replace(/[\p{Cc}\u202A-\u202E\u2066-\u2069]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 24).join('')

export const readLink = () => {
  const q = new URLSearchParams(window.location.hash.slice(1))
  return { to: clean(q.get('to')), from: clean(q.get('from')) }
}

export const makeLink = (to, from) => {
  const q = new URLSearchParams({ to: clean(to) })
  if (clean(from)) q.set('from', clean(from))
  return `${window.location.origin}${window.location.pathname}#${q}`
}
