import { useMemo, useState } from "react"
import { Header } from "../components/Header"
import manifest from "../lucide-icons/manifest.json"
import type { LucideIconComponent, LucideIconManifestEntry } from "../lucide-icons/types"

const iconModules = import.meta.glob("../lucide-icons/*.tsx", {
  eager: true
}) as Record<string, Record<string, LucideIconComponent>>

const entries = manifest as LucideIconManifestEntry[]

function getIconComponent(entry: LucideIconManifestEntry): LucideIconComponent | null {
  const mod = iconModules[`../lucide-icons/${entry.slug}.tsx`]
  if (!mod) return null
  return mod[entry.exportName] ?? null
}

const icons = entries
  .map((entry) => ({
    entry,
    Component: getIconComponent(entry)
  }))
  .filter((item): item is { entry: LucideIconManifestEntry; Component: LucideIconComponent } =>
    Boolean(item.Component)
  )

export function LucidePage() {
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
        route="lucide"
        title="Lucide animated icons"
        description={
          <>
            {icons.length} hover-animated icons from{" "}
            <a href="https://lucide-animated.com/" target="_blank" rel="noreferrer">
              lucide-animated.com
            </a>{" "}
            (MIT, pqoqubbw/icons)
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
              className="card card--lucide"
              data-name={entry.slug}
            >
              <div className="preview preview--lucide">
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
