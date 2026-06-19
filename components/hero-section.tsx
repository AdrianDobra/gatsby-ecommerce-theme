"use client"

import { useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isImageHovered, setIsImageHovered] = useState(false)

  return (
    <section id="hero" className="mb-20 grid grid-cols-1 gap-8 md:mb-40 lg:grid-cols-12 lg:gap-8">
      <div
        className="group relative lg:col-span-7"
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
      >
        <div className="overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&q=80&w=1400"
            alt="Skateboarding in Bistrita"
            width={1400}
            height={1000}
            className={`h-[60vh] w-full object-cover grayscale transition-all duration-1000 md:h-[80vh] ${
              isImageHovered ? "scale-110" : "scale-100"
            }`}
          />
        </div>
        <div className="relative -bottom-4 left-4 right-4 z-10 mt-4 border border-zinc-200 bg-white p-8 shadow-2xl md:absolute md:-bottom-10 md:-right-10 md:left-auto md:mt-0 md:max-w-md md:p-12 lg:-right-[5%]">
          <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.5em] text-amber-600">
            Urban Sports
          </span>
          <h2 className="mb-6 font-serif text-4xl font-bold leading-none md:text-5xl">Mecanica libertății pe asfalt</h2>
          <p className="text-sm italic text-zinc-500">
            O incursiune în subcultura skate-ului bistrițean, acolo unde arhitectura orașului devine obstacol și
            partener de dans.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center pt-8 lg:col-span-4 lg:col-start-9 lg:pt-0">
        <div className="mb-8 hidden text-[10px] font-black uppercase tracking-[1em] text-zinc-300 lg:block [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          Fragment de Oraș
        </div>
        <div className="border-l border-black pl-6 md:pl-8">
          <h3 className="mb-6 text-lg italic font-light md:mb-8 md:text-xl">
            "Orașul nu ne aparține nouă, noi aparținem mișcărilor pe care le facem în el."
          </h3>
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-black"></div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Editoriale 2025</span>
          </div>
        </div>
      </div>
    </section>
  )
}
