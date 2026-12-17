import { execFileSync } from "node:child_process"
import { copyFile, mkdir, mkdtemp, readdir, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import sharp from "sharp"

const source = process.env.WALLPAPERS_DIR
const checkout = source || await mkdtemp(join(tmpdir(), "wallpapers-"))
const output = "public/wallpaper-files"

try {
  if (!source) {
    execFileSync("git", [
      "clone", "--depth=1", "--branch=main", "--single-branch",
      "https://github.com/nurkanatgg/wallpapers.git", checkout,
    ], { stdio: "inherit" })
  }

  await rm(output, { recursive: true, force: true })
  await mkdir(output, { recursive: true })
  await copyFile(join(checkout, "LICENSE"), join(output, "LICENSE.txt"))
  for (const format of ["desktop", "mobile"]) {
    const input = join(checkout, format)
    const dir = join(output, format)
    await mkdir(dir)
    const files = (await readdir(input, { withFileTypes: true }))
      .filter(file => file.isFile() && /^[a-z0-9][a-z0-9-]*\.png$/.test(file.name))
    if (!files.length) throw new Error(`No ${format} wallpapers found`)

    for (const { name } of files) {
      const path = join(input, name)
      await copyFile(path, join(dir, name))
      await sharp(path)
        .resize({ width: format === "desktop" ? 1280 : 600, withoutEnlargement: true })
        .webp({ quality: 88 })
        .toFile(join(dir, name.replace(/\.png$/, ".webp")))
    }
    console.log(`Prepared ${files.length} ${format} wallpapers`)
  }
} finally {
  if (!source) await rm(checkout, { recursive: true, force: true })
}
