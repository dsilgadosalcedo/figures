import { readdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const svgDir = path.join(__dirname, "../svg")

/** Light artboard backing from Figma export — not part of the illustration. */
const PAPER_FILLS = new Set(["#f0fbff"])

function normalizeSvg(source) {
  const openTagMatch = source.match(/<svg([^>]*)>/i)
  if (!openTagMatch) return source

  const viewBoxMatch = openTagMatch[1].match(
    /viewBox=["']([^"']+)["']/i
  )
  if (!viewBoxMatch) return source

  const [minX, minY, width, height] = viewBoxMatch[1]
    .trim()
    .split(/[\s,]+/)
    .map(Number)

  if (![minX, minY, width, height].every(Number.isFinite)) {
    return source
  }

  let inner = source
    .replace(/<svg[^>]*>/i, "")
    .replace(/<\/svg>\s*$/i, "")

  inner = inner
    .replace(/<mask[\s\S]*?<\/mask>/gi, "")
    .replace(/\s+mask="[^"]*"/gi, "")

  inner = inner.replace(
    /fill="(#(?:[0-9a-f]{3,8}))"/gi,
    (match, color) => {
      if (PAPER_FILLS.has(color.toLowerCase())) {
        return 'fill="none"'
      }
      return match
    }
  )

  if (minX !== 0 || minY !== 0) {
    inner = `<g transform="translate(${-minX} ${-minY})">${inner}</g>`
  }

  const roundedWidth = Math.round(width * 100) / 100
  const roundedHeight = Math.round(height * 100) / 100

  return `<svg width="${roundedWidth}" height="${roundedHeight}" viewBox="0 0 ${roundedWidth} ${roundedHeight}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${inner}\n</svg>\n`
}

const files = (await readdir(svgDir)).filter((name) => name.endsWith(".svg"))

for (const file of files) {
  const filePath = path.join(svgDir, file)
  const source = await readFile(filePath, "utf8")
  const normalized = normalizeSvg(source)
  await writeFile(filePath, normalized)
  console.log(`normalized ${file}`)
}
