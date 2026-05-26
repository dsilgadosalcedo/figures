import type { ReactNode } from "react"
import { ThemeToggle } from "./ThemeToggle"

export type AppRoute = "figures" | "lucide" | "hand-drawn"

type HeaderProps = {
  route: AppRoute
  title: string
  description: ReactNode
  toolbar?: ReactNode
}

export function Header({ route, title, description, toolbar }: HeaderProps) {
  return (
    <header className="header">
      <nav className="nav" aria-label="Gallery sections">
        <a
          href="#/"
          className={`nav-link${route === "figures" ? " nav-link--active" : ""}`}
          aria-current={route === "figures" ? "page" : undefined}
        >
          Hand-drawn figures
        </a>
        <a
          href="#/lucide"
          className={`nav-link${route === "lucide" ? " nav-link--active" : ""}`}
          aria-current={route === "lucide" ? "page" : undefined}
        >
          Lucide animated
        </a>
        <a
          href="#/hand-drawn"
          className={`nav-link${route === "hand-drawn" ? " nav-link--active" : ""}`}
          aria-current={route === "hand-drawn" ? "page" : undefined}
        >
          Hand-drawn animated
        </a>
      </nav>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="toolbar">
        {toolbar}
        <ThemeToggle />
      </div>
    </header>
  )
}
