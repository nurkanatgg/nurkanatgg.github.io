"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { ChevronLeft, ChevronRight, Download, Github, Maximize2, Monitor, Moon, Server, Smartphone, Sun, X } from "lucide-react"

const formats = {
  desktop: { title: "Desktop", Icon: Monitor, size: "3840 × 2160" },
  mobile: { title: "Mobile", Icon: Smartphone, size: "1440 × 3120" },
}
type Format = keyof typeof formats

const title = (slug: string) => slug.split("-").map(word => word[0].toUpperCase() + word.slice(1)).join(" ")
const hover = "hover:text-teal-700 dark:hover:text-teal-300 transition-colors"

export default function Gallery(collection: Record<Format, string[]>) {
  const { resolvedTheme, setTheme } = useTheme()
  const [format, setFormat] = useState<Format>("desktop")
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const images = collection[format]
  const current = images[index]
  const directory = `/wallpaper-files/${format}`
  const move = (by: number) => setIndex(i => (i + by + images.length) % images.length)

  useEffect(() => {
    if (window.matchMedia("(max-width: 639px)").matches) setFormat("mobile")
  }, [])

  function download(slug: string) {
    return (
      <a href={`${directory}/${slug}.png`} download={`${slug}-${format}.png`}
        aria-label={`Download ${title(slug)} for ${format}`}
        className="inline-flex items-center gap-1.5 py-2.5 px-1 text-sm font-medium text-teal-700 hover:underline dark:text-teal-300">
        <Download size={16} /> PNG
      </a>
    )
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <header className="border-b border-gray-200 dark:border-gray-700">
        <nav className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-4 sm:px-8">
          <a href="/" className="mr-auto flex items-center gap-2 font-bold sm:text-xl">
            <Server className="text-teal-600 dark:text-teal-400" /> Nurkanat Baisenkul
          </a>
          <a href="/" className={`hidden text-sm sm:block ${hover}`}>Portfolio</a>
          <a href="/blog/" className={`text-sm ${hover}`}>Blog</a>
          <button aria-label="Toggle theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-full bg-gray-100 p-2.5 dark:bg-gray-800">
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
          </button>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 pt-10 pb-7 sm:pt-14 sm:pb-9">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Wallpapers</h1>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Free to use and adapt under{" "}
              <a className="text-teal-700 underline underline-offset-4 dark:text-teal-300"
                href="https://creativecommons.org/licenses/by/4.0/" rel="license">CC BY 4.0</a>.
              {" "}When sharing, credit Nurkanat Baisenkul and note any changes.
            </p>
          </div>
          <div className="flex rounded-xl bg-gray-100 p-1 dark:bg-gray-800" role="group" aria-label="Wallpaper format">
            {(Object.keys(formats) as Format[]).map(key => {
              const { Icon, title } = formats[key]
              return (
                <button key={key} aria-pressed={format === key} onClick={() => { setIndex(0); setFormat(key) }}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${format === key
                    ? "bg-white text-teal-700 shadow-sm dark:bg-gray-700 dark:text-teal-300"
                    : "text-gray-600 dark:text-gray-300"}`}>
                  <Icon size={17} /> {title}
                </button>
              )
            })}
          </div>
        </div>
        <ul className={`grid gap-x-4 gap-y-6 sm:gap-x-7 sm:gap-y-8 ${format === "desktop"
          ? "md:grid-cols-2" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"}`}>
          {images.map((slug, i) => (
            <li key={slug}>
              <button className="group relative block w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800"
                aria-label={`Preview ${title(slug)}`} onClick={() => { setIndex(i); dialog.current?.showModal() }}>
                <img className={`w-full object-contain ${format === "desktop" ? "aspect-video" : "aspect-[6/13]"}`}
                  src={`${directory}/${slug}.webp`} loading={i < 4 ? "eager" : "lazy"} alt="" />
                <span className="absolute right-3 bottom-3 rounded-full bg-black/50 p-2.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 size={17} />
                </span>
              </button>
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <h2 className="font-semibold">{title(slug)}</h2>
                {download(slug)}
              </div>
            </li>
          ))}
        </ul>
        <footer className="mt-10 flex flex-wrap justify-between gap-3 border-t border-gray-200 py-7 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-300">
          <span>
            Wallpapers © 2026 Nurkanat Baisenkul ·{" "}
            <a className={`underline underline-offset-4 ${hover}`} href="/wallpaper-files/LICENSE.txt">
              License and attribution
            </a>
          </span>
          <a className={`flex items-center gap-2 ${hover}`} href="https://github.com/nurkanatgg/wallpapers">
            <Github size={17} /> Wallpapers on GitHub
          </a>
        </footer>
      </main>
      <dialog ref={dialog} aria-label="Wallpaper preview"
        className="m-auto max-h-[96dvh] max-w-[95vw] rounded-xl bg-white text-gray-900 backdrop:bg-black/80 dark:bg-gray-900 dark:text-white"
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1)
          if (event.key === "ArrowRight") move(1)
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div>
          <div className="flex items-center justify-between gap-2 px-4 py-2">
            <h2 className="font-semibold" aria-live="polite">{title(current)}</h2>
            <button className="p-2" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <img src={`${directory}/${current}.webp`} alt={title(current)}
            className="mx-auto max-h-[calc(96dvh-7.5rem)] max-w-full object-contain" />
          <div className="flex items-center justify-between gap-2 px-3 py-1">
            <button className="p-2" aria-label="Previous wallpaper" onClick={() => move(-1)}><ChevronLeft /></button>
            <span className="text-sm">{formats[format].size}</span>
            {download(current)}
            <button className="p-2" aria-label="Next wallpaper" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </div>
  )
}
