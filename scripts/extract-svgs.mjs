import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, "..")
const srcPath = path.join(
  __dirname,
  "../../draw/components/sign-in/components/figures.tsx"
)
const outDir = path.join(root, "svg")

const VIEW_BOX = "0 0 753 213"

function findTagOpen(html, index) {
  const lt = html.lastIndexOf("<", index)
  if (lt === -1) return null
  const gt = html.indexOf(">", index)
  if (gt === -1) return null
  const tagSlice = html.slice(lt + 1, gt).trim()
  const name = tagSlice.split(/\s/)[0].replace(/\/$/, "")
  const selfClosing =
    tagSlice.endsWith("/") ||
    tagSlice.endsWith("/>") ||
    /^path$|^rect$|^mask$|^clipPath$/.test(name)
  return { name, start: lt, end: gt, selfClosing }
}

function findElementById(html, id) {
  const needle = `id="${id}"`
  const idIndex = html.indexOf(needle)
  if (idIndex === -1) return null

  const open = findTagOpen(html, idIndex)
  if (!open) return null

  if (open.selfClosing) {
    return html.slice(open.start, open.end + 1)
  }

  const tagName = open.name
  let depth = 1
  let i = open.end + 1
  const len = html.length

  while (i < len && depth > 0) {
    const nextOpen = html.indexOf("<", i)
    if (nextOpen === -1) break
    const nextClose = html.indexOf(">", nextOpen)
    if (nextClose === -1) break
    const slice = html.slice(nextOpen + 1, nextClose).trim()
    if (slice.startsWith("/")) {
      const closeName = slice.slice(1).split(/\s/)[0]
      if (closeName === tagName) depth--
      i = nextClose + 1
      continue
    }
    if (slice.endsWith("/") || slice.endsWith("/>")) {
      i = nextClose + 1
      continue
    }
    const name = slice.split(/\s/)[0]
    if (name === tagName) depth++
    i = nextClose + 1
  }

  return html.slice(open.start, i)
}

function slugify(id) {
  return id
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "")
}

function wrapSvg(inner, defs = "") {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="753" height="213" viewBox="${VIEW_BOX}" fill="none" xmlns="http://www.w3.org/2000/svg">
${inner}
${defs}
</svg>
`
}

const src = fs.readFileSync(srcPath, "utf8")
const svgMatch = src.match(/<svg[\s\S]*<\/svg>/)
if (!svgMatch) {
  console.error("Could not find <svg> in figures.tsx")
  process.exit(1)
}

const fullSvg = svgMatch[0]
const defsMatch = fullSvg.match(/<defs>[\s\S]*<\/defs>/)
const defs = defsMatch ? defsMatch[0] : ""

const group120 = findElementById(fullSvg, "Group 120")
if (!group120) {
  console.error("Could not find Group 120")
  process.exit(1)
}

const idRegex = /\bid="([^"]+)"/g
const topLevelIds = []
let match
while ((match = idRegex.exec(group120)) !== null) {
  topLevelIds.push(match[1])
}
// First id is Group 120 itself; direct children are the rest at shallow depth
const childIds = []
const openInner = group120.indexOf(">") + 1
const inner = group120.slice(openInner, group120.lastIndexOf("</g>"))
let depth = 0
let pos = 0
while (pos < inner.length) {
  const tagStart = inner.indexOf("<", pos)
  if (tagStart === -1) break
  const tagEnd = inner.indexOf(">", tagStart)
  if (tagEnd === -1) break
  const tagContent = inner.slice(tagStart + 1, tagEnd).trim()
  if (tagContent.startsWith("/")) {
    const closeName = tagContent.slice(1).split(/\s/)[0]
    if (closeName === "g") depth--
    pos = tagEnd + 1
    continue
  }
  const isSelfClosing = tagContent.endsWith("/")
  const tagName = tagContent.split(/\s/)[0]
  if (tagName === "g" && !isSelfClosing) {
    if (depth === 0) {
      const idM = tagContent.match(/\bid="([^"]+)"/)
      if (idM) childIds.push(idM[1])
    }
    depth++
  }
  if (!isSelfClosing && tagName === "g") {
    // already incremented
  } else if (isSelfClosing || tagName === "path") {
    if (depth === 0 && tagName === "path") {
      const idM = tagContent.match(/\bid="([^"]+)"/)
      if (idM) childIds.push(idM[1])
    }
  }
  pos = tagEnd + 1
}

fs.mkdirSync(outDir, { recursive: true })

const exported = []
for (const id of childIds) {
  const el = findElementById(fullSvg, id)
  if (!el) continue
  const needsDefs = /url\(#/.test(el)
  const file = path.join(outDir, `${slugify(id)}.svg`)
  fs.writeFileSync(file, wrapSvg(el, needsDefs ? defs : ""))
  exported.push(id)
}

// First-level groups inside Illustrations, Frame, and Group 80
for (const parentId of ["Illustrations", "Frame", "Group 80"]) {
  const parent = findElementById(fullSvg, parentId)
  if (!parent) continue
  const pInner = parent.slice(parent.indexOf(">") + 1, parent.lastIndexOf("</g>"))
  const subIds = []
  depth = 0
  pos = 0
  while (pos < pInner.length) {
    const tagStart = pInner.indexOf("<", pos)
    if (tagStart === -1) break
    const tagEnd = pInner.indexOf(">", tagStart)
    if (tagEnd === -1) break
    const tagContent = pInner.slice(tagStart + 1, tagEnd).trim()
    if (tagContent.startsWith("/")) {
      const closeName = tagContent.slice(1).split(/\s/)[0]
      if (closeName === "g") depth--
      pos = tagEnd + 1
      continue
    }
    const isSelfClosing = tagContent.endsWith("/")
    const tagName = tagContent.split(/\s/)[0]
    if (tagName === "g" && !isSelfClosing) {
      if (depth === 0) {
        const idM = tagContent.match(/\bid="([^"]+)"/)
        if (idM) subIds.push(idM[1])
      }
      depth++
    }
    pos = tagEnd + 1
  }

  for (const id of subIds) {
    const el = findElementById(fullSvg, id)
    if (!el) continue
    const needsDefs = /url\(#/.test(el)
    const file = path.join(outDir, `${slugify(parentId)}--${slugify(id)}.svg`)
    fs.writeFileSync(file, wrapSvg(el, needsDefs ? defs : ""))
    exported.push(`${parentId} / ${id}`)
  }
}

console.log(`Wrote ${exported.length} SVG files to ${outDir}`)
exported.forEach((id) => console.log(`  - ${id}`))
