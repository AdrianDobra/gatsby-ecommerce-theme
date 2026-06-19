const navigation = {
  main: [
    { name: "Urban Sports", href: "#hero" },
    { name: "7 Arte", href: "#arts" },
    { name: "Radio & Podcast", href: "#radio" },
  ],
  social: [
    { name: "Instagram", href: "#" },
    { name: "Youtube", href: "#" },
    { name: "Spotify", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 p-8 md:p-24">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="mb-6 font-serif text-6xl font-black italic tracking-tighter md:mb-8 md:text-8xl">UB</div>
          <p className="max-w-xs text-xs uppercase leading-loose text-zinc-400">
            Jurnal independent de explorare urbană. Bistrița prin lentila creativității neîntrerupte.
          </p>
        </div>
        <div className="md:col-span-2 md:col-start-7">
          <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600 md:mb-8">Navigare</h5>
          <ul className="space-y-4 text-sm font-light">
            {navigation.main.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="transition-all hover:pl-2 hover:italic">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h5 className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600 md:mb-8">Social</h5>
          <ul className="space-y-4 text-sm font-light">
            {navigation.social.map((item) => (
              <li key={item.name}>
                <a href={item.href} className="transition-all hover:pl-2 hover:italic">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-16 flex flex-col items-center justify-between border-t border-zinc-100 pt-8 text-[9px] font-bold uppercase tracking-[0.5em] text-zinc-300 md:mt-32 md:flex-row">
        <span>&copy; 2025 URBAN BISTRIȚA</span>
        <span>Est. 2024</span>
      </div>
    </footer>
  )
}
