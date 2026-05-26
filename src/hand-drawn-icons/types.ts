import type { ComponentType, HTMLAttributes } from "react"

export type HandDrawnIconManifestEntry = {
  slug: string
  label: string
  exportName: string
}

export type HandDrawnIconComponent = ComponentType<
  HTMLAttributes<HTMLDivElement> & { size?: number }
>
