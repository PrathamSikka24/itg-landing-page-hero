import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PillarSection } from "@/components/pillar-section"
import { TrustSection } from "@/components/trust-section"
import { FooterCTA } from "@/components/footer-cta"

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <PillarSection />
      <TrustSection />
      <FooterCTA />
    </main>
  )
}
