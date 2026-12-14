import { KIND_NAME, type Module } from '../course/types'

/** "Author (year)" linked to the opened page. */
export function SourceRef({ m, id, sep }: { m: Module; id: string; sep?: boolean }) {
  const s = m.sources.find((x) => x.id === id)
  if (!s) return null
  return (
    <>
      {sep ? '; ' : ''}
      <a href={s.url} target="_blank" rel="noopener noreferrer">{s.author.replace(/,\s*$/, '')} ({s.year})</a>
    </>
  )
}

export function SourceList({ m }: { m: Module }) {
  return (
    <ul className="sources">
      {[...m.sources].sort((a, b) => a.author.localeCompare(b.author)).map((s) => (
        <li key={s.id}>
          {s.author} ({s.year}). <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
          {s.publisher ? `. ${s.publisher}.` : '.'} <span className={`kind k-${s.kind ?? 'article'}`}>{KIND_NAME[s.kind ?? 'article']}</span> <span className="muted small">Opened {s.opened}.</span>
        </li>
      ))}
    </ul>
  )
}
