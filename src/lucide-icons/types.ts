import type { ComponentType, HTMLAttributes } from "react"

export type LucideIconManifestEntry = {
  slug: string
  label: string
  exportName: string
}

export type LucideIconComponent = ComponentType<
  HTMLAttributes<HTMLDivElement> & { size?: number }
>
