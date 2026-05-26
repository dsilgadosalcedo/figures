import { useMemo, useState } from "react"
import { Header } from "../components/Header"
import manifest from "../hand-drawn-icons/manifest.json"
import type { HandDrawnIconComponent, HandDrawnIconManifestEntry } from "../hand-drawn-icons/types"

const iconModules = import.meta.glob("../hand-drawn-icons/*.tsx", {
  eager: true
}) as Record<string, Record<string, HandDrawnIconComponent>>

const entries = manifest as HandDrawnIconManifestEntry[]

function getIconComponent(entry: HandDrawnIconManifestEntry): HandDrawnIconComponent | null {
  const mod = iconModules[`../hand-drawn-icons/${entry.slug}.tsx`]
  if (!mod) return null
  return mod[entry.exportName] ?? null
}

const icons = entries
  .map((entry) => ({
    entry,
    Component: getIconComponent(entry)
  }))
  .filter((item): item is { entry: HandDrawnIconManifestEntry; Component: HandDrawnIconComponent } =>
    Boolean(item.Component)
  )

export function HandDrawnPage() {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return icons.filter(
      ({ entry }) =>
        !q ||
        entry.slug.includes(q) ||
        entry.label.toLowerCase().includes(q) ||
        entry.exportName.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <>
      <Header
        route="hand-drawn"
        title="Hand-drawn animated"
        description={
          <>
            {icons.length} custom hover-animated hand-drawn figures
          </>
        }
        toolbar={
          <label>
            Search
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name…"
              autoComplete="off"
            />
          </label>
        }
      />
      <main className="grid">
        {filtered.length === 0 ? (
          <p className="empty">No icons match “{query.trim()}”.</p>
        ) : (
          filtered.map(({ entry, Component }) => (
            <article
              key={entry.slug}
              className="card card--hand-drawn"
              data-name={entry.slug}
            >
              <div className="preview preview--hand-drawn">
                <Component className="lucide-icon" size={128} />
              </div>
              <div className="meta">
                <strong>{entry.label}</strong>
                <span className="meta-slug">{entry.exportName}</span>
              </div>
            </article>
          ))
        )}
      </main>
    </>
  )
}
