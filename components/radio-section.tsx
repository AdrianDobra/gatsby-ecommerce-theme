"use client"

import { Play } from "lucide-react"
import { useState } from "react"

const podcasts = [
  { id: 1, title: "Podcast: Arta de a fi local", duration: "42:12" },
  { id: 2, title: "Urban Beat: Selecție Vinyl", duration: "58:00" },
]

export function RadioSection() {
  const [hoveredPodcast, setHoveredPodcast] = useState<number | null>(null)
  const [isPlayHovered, setIsPlayHovered] = useState(false)

  return (
    <section
      id="radio"
      className="relative grid grid-cols-1 gap-8 overflow-hidden bg-zinc-900 p-8 text-white md:grid-cols-12 md:p-24"
    >
      <div className="absolute right-0 top-0 h-full w-1/2 -skew-x-12 translate-x-32 bg-zinc-800/50"></div>

      <div className="z-10 md:col-span-12 lg:col-span-5">
        <div className="mb-8 flex items-center gap-4 md:mb-12">
          <span className="h-px w-12 bg-amber-600"></span>
          <span className="text-xs font-bold uppercase tracking-[0.5em]">Radio Live</span>
        </div>
        <h2 className="mb-6 font-serif text-4xl font-bold italic md:mb-8 md:text-6xl">
          Frecvența <br />
          Orașului.
        </h2>
        <div
          className="group inline-flex cursor-pointer items-center gap-4 border border-white/20 p-4 transition-all duration-500 hover:bg-white hover:text-black md:gap-6 md:p-6"
          onMouseEnter={() => setIsPlayHovered(true)}
          onMouseLeave={() => setIsPlayHovered(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-current md:h-12 md:w-12">
            <Play className="h-4 w-4 fill-current" />
          </div>
          <div>
            <p className="text-[10px] uppercase opacity-50">Ascultă acum</p>
            <p className="font-bold uppercase tracking-widest">104.2 FM / Online</p>
          </div>
        </div>
      </div>

      <div className="z-10 mt-12 flex items-center md:col-span-12 md:mt-0 lg:col-span-6 lg:col-start-7">
        <div className="w-full space-y-6 md:space-y-8">
          {podcasts.map((podcast) => (
            <div
              key={podcast.id}
              className="flex cursor-pointer items-end justify-between border-b border-white/10 pb-4 opacity-50 transition-opacity hover:opacity-100"
              onMouseEnter={() => setHoveredPodcast(podcast.id)}
              onMouseLeave={() => setHoveredPodcast(null)}
            >
              <span className="font-serif text-3xl md:text-4xl">0{podcast.id}</span>
              <span className="flex-1 px-4 text-xs font-bold uppercase italic md:text-sm">{podcast.title}</span>
              <span className="font-mono text-xs">{podcast.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
