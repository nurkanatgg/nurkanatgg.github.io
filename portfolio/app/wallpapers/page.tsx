import { readdirSync } from "node:fs"
import { join } from "node:path"
import Gallery from "./gallery"

export const metadata = {
  title: "Wallpapers — Nurkanat Baisenkul",
  description: "Free abstract wallpapers for desktop and mobile, rendered by Nurkanat Baisenkul.",
}

function wallpapers(format: string) {
  return readdirSync(join(process.cwd(), "public", "wallpaper-files", format))
    .filter(file => file.endsWith(".png"))
    .map(file => file.slice(0, -4))
    .sort()
}

export default function WallpapersPage() {
  return <Gallery desktop={wallpapers("desktop")} mobile={wallpapers("mobile")} />
}
