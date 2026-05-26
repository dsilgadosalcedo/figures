#!/usr/bin/env node
/**
 * Sync animated icon components from https://github.com/pqoqubbw/icons
 * (https://lucide-animated.com). MIT licensed.
 */

import { mkdir, writeFile, readFile } from "node:fs/promises"
import { existsSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")
const OUT_DIR = path.join(ROOT, "src", "lucide-icons")
const MANIFEST_PATH = path.join(OUT_DIR, "manifest.json")
const TREE_URL =
  "https://api.github.com/repos/pqoqubbw/icons/git/trees/main?recursive=1"
const RAW_BASE =
  "https://raw.githubusercontent.com/pqoqubbw/icons/main/icons"

function kebabToExportName(slug) {
  return (
    slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("") + "Icon"
  )
}

function formatLabel(slug) {
  return slug.replace(/-/g, " ")
}

async function listIconSlugs() {
  const res = await fetch(TREE_URL, {
    headers: { Accept: "application/vnd.github+json", "User-Agent": "figures-gallery" }
  })
  if (!res.ok) throw new Error(`GET ${TREE_URL} → ${res.status}`)
  const data = await res.json()
  const slugs = data.tree
    .filter(
      (entry) =>
        entry.type === "blob" &&
        entry.path.startsWith("icons/") &&
        entry.path.endsWith(".tsx")
    )
    .map((entry) => entry.path.replace(/^icons\//, "").replace(/\.tsx$/, ""))
  return [...new Set(slugs)].sort((a, b) => a.localeCompare(b))
}

function patchIconSource(source) {
  return source.replace(/^"use client";\s*\n/m, "")
}

async function sync() {
  console.log("Reading icon list from pqoqubbw/icons (GitHub tree)…")
  const slugs = await listIconSlugs()
  console.log(`Found ${slugs.length} icons`)

  await mkdir(OUT_DIR, { recursive: true })

  const manifest = []
  let done = 0

  for (const slug of slugs) {
    const url = `${RAW_BASE}/${slug}.tsx`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Failed to download ${slug}: ${res.status}`)
    const source = patchIconSource(await res.text())
    await writeFile(path.join(OUT_DIR, `${slug}.tsx`), source, "utf8")
    manifest.push({
      slug,
      label: formatLabel(slug),
      exportName: kebabToExportName(slug)
    })
    done += 1
    if (done % 50 === 0) console.log(`  ${done}/${slugs.length}`)
  }

  await writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8")
  console.log(`Wrote ${manifest.length} icons to src/lucide-icons/`)
}

const force = process.argv.includes("--force")
if (!force && existsSync(MANIFEST_PATH)) {
  const existing = JSON.parse(await readFile(MANIFEST_PATH, "utf8"))
  if (existing.length > 0) {
    console.log(
      `manifest already has ${existing.length} icons — run with --force to re-sync`
    )
    process.exit(0)
  }
}

await sync()
