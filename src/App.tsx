import { lazy, Suspense, useEffect, useState } from "react"
import type { AppRoute } from "./components/Header"
import { FiguresPage } from "./pages/FiguresPage"
import { initTheme } from "./lib/theme"

const LucidePage = lazy(() =>
  import("./pages/LucidePage").then((m) => ({ default: m.LucidePage }))
)

function getRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0]
  return hash === "lucide" ? "lucide" : "figures"
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(getRoute)

  useEffect(() => {
    initTheme()
    const onHashChange = () => setRoute(getRoute())
    window.addEventListener("hashchange", onHashChange)
    if (!window.location.hash) window.location.hash = "/"
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  if (route === "lucide") {
    return (
      <Suspense fallback={<p className="page-loading">Loading animated icons…</p>}>
        <LucidePage />
      </Suspense>
    )
  }

  return <FiguresPage />
}
