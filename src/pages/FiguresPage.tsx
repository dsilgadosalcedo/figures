import { useMemo, useState } from "react"
import { Header } from "../components/Header"

type FigureEntry = {
  name: string
  label: string
  url: string
  raw: string
}

const modules = import.meta.glob("../../svg/*.svg", {
  eager: true,
  query: "?raw",
  import: "default"
}) as Record<string, string>

const urlModules = import.meta.glob("../../svg/*.svg", {
  eager: true,
  query: "?url",
  import: "default"
}) as Record<string, string>

function formatLabel(fileName: string) {
  return fileName
    .replace(/\.svg$/i, "")
    .replace(/--/g, " · ")
    .replace(/-/g, " ")
}

const figures: FigureEntry[] = Object.keys(modules)
  .map((path) => {
    const name = path.split("/").pop() ?? path
    return {
      name,
      label: formatLabel(name),
      url: urlModules[path],
      raw: modules[path]
    }
  })
  .sort((a, b) => a.label.localeCompare(b.label))

export function FiguresPage() {
  const [query, setQuery] = useState("")
  const [inline, setInline] = useState(true)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return figures.filter(
      (f) =>
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.label.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <>
      <Header
        route="figures"
        title="Hand-drawn figures gallery"
        description={
          <>
            {figures.length} SVGs from <code>figures/svg</code> (extracted from
            draw sign-in)
          </>
        }
        toolbar={
          <>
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
            <label>
              <input
                type="checkbox"
                checked={inline}
                onChange={(e) => setInline(e.target.checked)}
              />
              Inline SVG
            </label>
          </>
        }
      />
      <main className="grid">
        {filtered.length === 0 ? (
          <p className="empty">No figures match “{query.trim()}”.</p>
        ) : (
          filtered.map((figure) => (
            <article
              key={figure.name}
              className="card"
              data-name={figure.name.toLowerCase()}
            >
              <div className="preview">
                {inline ? (
                  <div
                    className="inline-svg"
                    dangerouslySetInnerHTML={{ __html: figure.raw }}
                  />
                ) : (
                  <img
                    src={figure.url}
                    alt={figure.label}
                    loading="lazy"
                  />
                )}
              </div>
              <div className="meta">
                <strong>{figure.label}</strong>
              </div>
            </article>
          ))
        )}
      </main>
    </>
  )
}
