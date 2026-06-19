"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="sticky top-0 z-50 flex items-start justify-between p-6 text-white mix-blend-difference transition-all duration-300 md:p-12">
      <div className="text-xs font-bold uppercase tracking-[0.4em]">BN / RO</div>
      <h1 className="font-serif text-3xl font-black italic tracking-tighter md:text-4xl">URBAN BISTRIȚA</h1>
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="flex flex-col space-y-1 text-right md:space-y-1.5"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <div className="h-px w-8 bg-current"></div>
            <div className="ml-auto h-px w-5 bg-current"></div>
          </>
        )}
      </button>

      <nav className="text-right">
        <ul className="flex flex-col space-y-2 text-sm font-light uppercase tracking-wider md:space-y-3 md:text-base">
          <li>
            <a
              href="#hero"
              className="inline-block transition-all duration-300 hover:mix-blend-difference hover:font-bold hover:italic"
            >
              Urban Sports
            </a>
          </li>
          <li>
            <a
              href="#arts"
              className="inline-block transition-all duration-300 hover:mix-blend-difference hover:font-bold hover:italic"
            >
              7 Arte
            </a>
          </li>
          <li>
            <a
              href="#radio"
              className="inline-block transition-all duration-300 hover:mix-blend-difference hover:font-bold hover:italic"
            >
              Radio & Podcast
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
