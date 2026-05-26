/// <reference types="vite/client" />

declare module "*.svg" {
  const url: string
  export default url
}

declare module "*.svg?raw" {
  const content: string
  export default content
}

declare module "*.json" {
  const value: unknown
  export default value
}
