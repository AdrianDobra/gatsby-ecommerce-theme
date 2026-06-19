"use client"

import { useState } from "react"
import Image from "next/image"

export function ArtsSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section id="arts" className="mb-20 md:mb-40">
      <div className="mb-12 flex flex-col items-baseline justify-between md:mb-20 md:flex-row">
        <h2 className="font-serif text-6xl font-black italic leading-none tracking-tighter opacity-10 md:text-8xl">
          7 ARTE
        </h2>
        <div className="mt-4 md:mt-0 md:-translate-x-20">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em]">Curatoriat Local</p>
          <div className="h-1 w-20 bg-amber-600"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
        {/* Architecture & Sculpture */}
        <div className="mb-12 md:col-span-5 md:mb-0">
          <div className="relative mb-8 md:mb-12">
            <Image
              src="https://images.unsplash.com/photo-1518005020480-1097c0207814?auto=format&fit=crop&q=80&w=800"
              alt="Architecture"
              width={800}
              height={1066}
              className="aspect-[3/4] w-full object-cover grayscale"
            />
            <div className="relative mt-4 bg-zinc-900 p-6 text-white md:absolute md:right-[-3rem] md:top-1/2 md:mt-0 md:-translate-y-1/2 md:p-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-50">III. Arhitectura</span>
              <h4 className="mt-2 font-serif text-xl italic md:text-2xl">Umbra Sugăletelor</h4>
            </div>
          </div>
          <p className="max-w-xs text-sm text-zinc-400">
            Analizăm modul în care spațiile medievale supraviețuiesc într-o eră a sticlei și oțelului.
          </p>
        </div>

        {/* Music & Poetry */}
        <div className="flex flex-col justify-end md:col-span-6 md:col-start-7">
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2">
            <div className="space-y-8">
              <div className="border border-zinc-200 bg-white p-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600">V. Poezia</span>
                <h4 className="text-lg font-bold">Versuri mute</h4>
                <p className="mt-2 text-[10px] leading-relaxed">Slam poetry în gangurile cetății.</p>
              </div>
              <Image
                src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400"
                alt="Poetry"
                width={400}
                height={400}
                className="w-full grayscale"
              />
            </div>
            <div
              className="group relative"
              onMouseEnter={() => setHoveredCard("music")}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1514525253361-bee8718a74a2?auto=format&fit=crop&q=80&w=600"
                  alt="Music"
                  width={600}
                  height={900}
                  className="aspect-[2/3] w-full object-cover grayscale"
                />
                <div
                  className={`absolute inset-0 bg-amber-600/20 transition-opacity ${
                    hoveredCard === "music" ? "opacity-100" : "opacity-0"
                  }`}
                ></div>
              </div>
              <div className="mt-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600">IV. Muzica</span>
                <h4 className="font-bold">Ecouri Subterane</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
