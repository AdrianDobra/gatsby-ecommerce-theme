import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ArtsSection } from "@/components/arts-section"
import { RadioSection } from "@/components/radio-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1600px] px-4 pb-32 sm:px-8">
        <HeroSection />
        <ArtsSection />
        <RadioSection />
      </main>
      <Footer />
    </>
  )
}
